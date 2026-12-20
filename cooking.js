(() => {
  const kitchen = () => window.Kitchen;
  const escape = (value) => kitchen().esc(value ?? '');
  const t = (zh, en) => kitchen().t(zh, en);
  const timerLabel = (timer) => timer.labels ? t(timer.labels.zh, timer.labels.en) : timer.label;
  let wakeIntent = false;
  let wakePending = false;
  let wakeUnavailable = false;
  let wakeLock = null;
  let audio = null;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;

  function timeLeft(timer, now = Date.now()) {
    return timer.status === 'running' ? Math.max(0, timer.endAt - now) : timer.remaining;
  }

  function clock(milliseconds) {
    const total = Math.max(0, Math.ceil(milliseconds / 1000));
    const seconds = String(total % 60).padStart(2, '0');
    const minutes = String(Math.floor(total / 60)).padStart(2, '0');
    return `${minutes}:${seconds}`;
  }

  function durationText(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainder = seconds % 60;
    const minuteText = minutes ? t(`${minutes} 分钟`, `${minutes} min`) : '';
    const secondText = remainder ? t(`${remainder} 秒`, `${remainder} sec`) : '';
    return [minuteText, secondText].filter(Boolean).join(' ');
  }

  function addTimer(label, seconds, labels) {
    if (!Number.isInteger(seconds) || seconds <= 0) return;
    const { state, save, toast } = kitchen();
    const id = typeof window.crypto?.randomUUID === 'function' ? window.crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const duration = seconds * 1000;
    state.timers.push({ id, label, duration, remaining: duration, endAt: Date.now() + duration, status: 'running', ...(labels ? { labels } : {}) });
    save();
    refreshTimerPanels();
    toast(t(`已启动 ${label} · ${durationText(seconds)}`, `Started ${label} · ${durationText(seconds)}`));
    if (AudioContextClass && audio?.state !== 'running') void enableAudio(false);
  }

  function alarm() {
    if (audio?.state !== 'running') return;
    const firstNote = audio.currentTime;
    for (const [delay, frequency] of [[0, 660], [0.20, 880], [0.42, 990]]) {
      const oscillator = audio.createOscillator();
      const volume = audio.createGain();
      const start = firstNote + delay;
      oscillator.type = 'sine';
      oscillator.frequency.value = frequency;
      volume.gain.setValueAtTime(0.001, start);
      volume.gain.exponentialRampToValueAtTime(0.18, start + 0.03);
      volume.gain.exponentialRampToValueAtTime(0.001, start + 0.17);
      oscillator.connect(volume).connect(audio.destination);
      oscillator.start(start);
      oscillator.stop(start + 0.18);
    }
  }

  async function enableAudio(announce = true) {
    if (!AudioContextClass) return;
    try {
      audio ||= new AudioContextClass();
      await audio.resume();
      if (announce) kitchen().toast(audio.state === 'running' ? t('计时提示音已启用', 'Timer sound enabled') : t('计时结束时会显示屏幕提示', 'A message will appear when the timer ends'));
    } catch {
      if (announce) kitchen().toast(t('当前浏览器无法播放提示音。计时结束时会显示屏幕提示。', 'Sound is unavailable in this browser. A message will appear when the timer ends.'));
    }
    refreshTimerPanels();
  }

  function tick() {
    const { state, save, toast } = kitchen();
    const now = Date.now();
    const finished = [];
    for (const timer of state.timers) {
      if (timer.status === 'running' && now >= timer.endAt) {
        timer.status = 'done';
        timer.remaining = 0;
        timer.endAt = null;
        finished.push(timerLabel(timer));
      }
    }
    if (finished.length) {
      save();
      alarm();
      refreshTimerPanels();
      toast(t(`计时完成 · ${finished.join('、')}`, `Time’s up · ${finished.join(', ')}`));
    }
    const timers = new Map(state.timers.map((timer) => [timer.id, timer]));
    for (const element of document.querySelectorAll('[data-timer-clock]')) {
      const timer = timers.get(element.dataset.timerClock);
      if (!timer) continue;
      const next = clock(timeLeft(timer, now));
      if (element.textContent !== next) element.textContent = next;
    }
  }

  function wakeMarkup() {
    if (!window.isSecureContext || !navigator.wakeLock || wakeUnavailable) {
      return `<p class="muted cook-wake-note">${t('如需常亮，可在 iPad 或 iPhone 的「设置 → 显示与亮度 → 自动锁定」暂时延长锁屏时间。', 'To keep the screen on, temporarily change Auto-Lock under Settings → Display & Brightness on your iPad or iPhone.')}</p>`;
    }
    return `<button type="button" class="secondary-button" data-action="cook-wake" aria-pressed="${Boolean(wakeLock)}" ${wakePending ? 'disabled' : ''}>
      ${wakePending ? t('正在请求常亮', 'Requesting screen wake lock') : wakeLock ? t('关闭屏幕常亮', 'Allow screen to lock') : t('保持屏幕常亮', 'Keep screen on')}
    </button>`;
  }

  function refreshWakeControl() {
    const control = document.querySelector('[data-wake-control]');
    if (control) control.innerHTML = wakeMarkup();
  }

  async function reconcileWakeLock() {
    const cooking = kitchen().route().page === 'cook';
    if (!cooking) wakeIntent = false;
    if (!wakeIntent || document.visibilityState !== 'visible') {
      if (wakeLock) {
        const oldLock = wakeLock;
        wakeLock = null;
        await oldLock.release().catch(() => {});
      }
      refreshWakeControl();
      return;
    }
    if (wakeLock || wakePending || wakeUnavailable || !navigator.wakeLock) return;
    wakePending = true;
    refreshWakeControl();
    try {
      const acquired = await navigator.wakeLock.request('screen');
      if (!wakeIntent || kitchen().route().page !== 'cook' || document.visibilityState !== 'visible') {
        await acquired.release();
        return;
      }
      wakeLock = acquired;
      acquired.addEventListener('release', () => {
        if (wakeLock === acquired) wakeLock = null;
        refreshWakeControl();
      });
    } catch {
      if (wakeIntent && document.visibilityState === 'visible') {
        wakeIntent = false;
        wakeUnavailable = true;
        kitchen().toast(t('当前页面无法保持常亮，可在设备设置中调整自动锁定。', 'Screen wake lock is unavailable. You can adjust Auto-Lock in your device settings.'));
      }
    } finally {
      wakePending = false;
      refreshWakeControl();
    }
  }

  function sync() {
    tick();
    void reconcileWakeLock();
  }

  function timerRows(timers) {
    return `<ul class="timer-list">${timers.map((timer) => {
      const id = escape(timer.id);
      const label = escape(timerLabel(timer));
      const status = { running: t('计时中', 'Running'), paused: t('已暂停', 'Paused'), ready: t('已重置', 'Reset'), done: t('计时完成', 'Finished') }[timer.status];
      const control = (action, text) => `<button type="button" class="secondary-button timer-button" data-action="timer-${action}" data-timer-id="${id}" aria-label="${text}${t('：', ': ')}${label}">${text}</button>`;
      const toggle = timer.status === 'running' ? control('pause', t('暂停', 'Pause')) : timer.status === 'paused' ? control('resume', t('继续', 'Resume')) : control('resume', t('开始', 'Start'));
      return `<li class="timer-row timer-${escape(timer.status)}">
        <div class="timer-label"><strong>${label}</strong><span class="timer-status" ${timer.status === 'done' ? 'role="status"' : ''}>${status}</span></div>
        <output class="timer-clock" data-timer-clock="${id}" aria-label="${t('剩余时间', 'Time remaining')}" aria-live="off">${clock(timeLeft(timer))}</output>
        <div class="timer-controls">${toggle}${control('reset', t('重置', 'Reset'))}${control('remove', t('移除', 'Remove'))}</div>
      </li>`;
    }).join('')}</ul>`;
  }

  // For packet-specific timings, reuse the manual timer and suggest the next action.
  function packetCue() {
    const app = kitchen();
    const { page, id } = app.route();
    const recipe = page === 'cook' && app.recipe(id);
    return recipe ? recipe.steps[currentStep(recipe)].packetCue : null;
  }

  function timerContents(mode) {
    const timers = kitchen().state.timers;
    const cue = mode === 'full' && packetCue();
    if (mode === 'dock' && !timers.length) return '';
    const title = `${mode === 'dock' ? t('厨房计时器', 'Kitchen timers') : t('计时器', 'Timers')}${timers.length ? ` · ${timers.length}` : ''}`;
    const audioButton = AudioContextClass && audio?.state !== 'running'
      ? `<button type="button" class="secondary-button timer-button" data-action="timer-sound">${t('启用提示音', 'Enable timer sound')}</button>`
      : '';
    return `<section class="surface ${mode === 'dock' ? 'timer-dock' : 'cook-timers-card'}" aria-label="${t('厨房计时器', 'Kitchen timers')}">
      <div class="timer-heading"><h2>${title}</h2>${audioButton}</div>
      ${timers.length ? timerRows(timers) : `<p class="muted">${t('可启动步骤计时或手动设置。', 'Start a step timer or set your own.')}</p>`}
      ${mode === 'full' ? `<form class="custom-timer" data-form="cook-custom-timer">
        <label class="custom-timer-name">${t('计时名称（可选）', 'Timer name (optional)')}<input type="text" name="label" maxlength="48" placeholder="${cue ? escape(kitchen().name(cue)) : t('例如：薯条', 'e.g. chips')}"></label>
        <div class="custom-time-fields">
          <label>${t('分钟', 'Minutes')}<input type="number" name="minutes" inputmode="numeric" min="0" max="180" step="1" placeholder="0"></label>
          <label>${t('秒', 'Seconds')}<input type="number" name="seconds" inputmode="numeric" min="0" max="59" step="1" placeholder="0"></label>
          <button type="submit" class="secondary-button">${t('开始计时', 'Start timer')}</button>
        </div>
      </form>` : ''}
    </section>`;
  }

  function renderTimers(mode = 'dock') {
    return `<div class="cooking-timer-region" data-timers-region="${mode}">${timerContents(mode)}</div>`;
  }

  function refreshTimerPanels() {
    for (const region of document.querySelectorAll('[data-timers-region]')) {
      const form = region.querySelector('[data-form="cook-custom-timer"]');
      const active = region.contains(document.activeElement) ? document.activeElement : null;
      const action = active?.dataset.action;
      const timerId = active?.dataset.timerId;
      const activeField = active?.name;
      const fields = form ? Object.fromEntries(new FormData(form)) : null;
      region.innerHTML = timerContents(region.dataset.timersRegion);
      if (fields) {
        const newForm = region.querySelector('[data-form="cook-custom-timer"]');
        for (const [name, value] of Object.entries(fields)) {
          newForm.elements.namedItem(name).value = value;
        }
        if (activeField) newForm.elements.namedItem(activeField)?.focus({ preventScroll: true });
      }
      if (action) {
        const buttons = [...region.querySelectorAll('[data-action]')];
        const target = buttons.find((button) => button.dataset.action === action && button.dataset.timerId === timerId)
          || buttons.find((button) => timerId && button.dataset.timerId === timerId);
        target?.focus({ preventScroll: true });
      }
    }
  }

  function currentStep(recipe) {
    const progress = kitchen().state.cooking[recipe.id];
    return Math.max(0, Math.min(recipe.steps.length - 1, Number.isInteger(progress) ? progress : 0));
  }

  function stepInformation(recipe, stepIndex) {
    const step = kitchen().stepFor(recipe, recipe.steps[stepIndex]);
    if (recipe.id === 'beef-lasagne' && stepIndex < 2) {
      const instructions = stepIndex === 0
        ? t('查看手中千层面包装的微波炉说明。按照包装要求处理外盒、封膜及托盘，并设置对应的功率和第一段加热时间。', 'Check the microwave instructions on your lasagne packet. Follow the directions for the outer box, film and tray, then use the specified power and first heating time.')
        : t('按手中包装完成后续加热及静置，再确认千层面中心和边缘都热透。如果包装未提供第二段加热步骤，跳至下一步。', 'Follow the packet directions for the remaining heating and standing time. Check that the centre and edges are piping hot. If your packet gives a single heating stage, skip this step.');
      return { ...step, text: instructions, setting: t('依当前包装说明', 'Follow current packet instructions'), timers: [] };
    }
    if (recipe.id === 'chicken-sandwich' && stepIndex === 0) {
      const chosen = kitchen().ingredientsFor(recipe).find((ingredient) => ingredient.id === 'breaded-chicken-fillet' || (/breaded chicken/i.test(ingredient.en) && !/chicken bites/i.test(ingredient.en)));
      if (chosen) {
        return {
          ...step, timers: [],
          text: t('查看手中裹粉鸡排包装的空气炸锅说明，按该产品的温度、时长和翻面要求加热，确认鸡肉完全熟透。', 'Follow the air-fryer instructions on your breaded chicken fillet packet for temperature, time and turning. Check that the chicken is cooked through.'),
          setting: t('依当前鸡排包装说明', 'Follow the chicken fillet packet'),
        };
      }
      return { ...step, setting: t('Tesco 500g 冷冻鸡米花 · 核对现有包装后使用', 'Tesco frozen chicken bites, 500 g · check your packet first') };
    }
    if (recipe.id === 'steak-chips' && recipe.doneness?.length && stepIndex === 2 && !step.timers?.length) {
      return { ...step, timers: recipe.doneness.map((level) => ({
        label: t(`${level.zh} · ${level.en}`, level.en),
        labels: { zh: `${level.zh} · ${level.en}`, en: level.en },
        seconds: level.seconds, maxSeconds: level.maxSeconds,
      })) };
    }
    return step;
  }

  function presetButtons(recipe, stepIndex, timers = []) {
    const app = kitchen();
    const ingredients = app.ingredientsFor(recipe);
    const chinese = app.recipeInLanguage(recipe.id, 'zh').steps[stepIndex].timers;
    const english = app.recipeInLanguage(recipe.id, 'en').steps[stepIndex].timers;
    const presets = timers.map((timer, index) => {
      if (!Number.isFinite(timer.seconds) || timer.seconds <= 0) return '';
      if (timer.ingredient && !ingredients.some((item) => item.id === timer.ingredient)) return '';
      const labels = timer.labels || { zh: chinese[index]?.label ?? timer.label, en: english[index]?.label ?? timer.label };
      const interval = timer.maxSeconds && timer.maxSeconds > timer.seconds;
      const check = t('检查', 'check');
      const button = (seconds, ending) => `<button type="button" class="secondary-button" data-action="cook-preset" data-label="${escape(timer.label)}" data-label-zh="${escape(labels.zh)}" data-label-en="${escape(labels.en)}" data-seconds="${seconds}" ${recipe.drink?.timerCue ? 'disabled' : ''}>${durationText(seconds)}${t('', ' ')}${ending}</button>`;
      return `<div class="cook-preset"><strong>${escape(timer.label)}</strong><div class="cook-preset-buttons">${button(timer.seconds, interval ? check : t('计时', 'timer'))}${interval ? button(timer.maxSeconds, check) : ''}</div></div>`;
    }).join('');
    return presets ? `<div class="cook-presets">${presets}</div>` : '';
  }

  function contextItems(recipe, step) {
    const app = kitchen();
    const prepared = app.ingredientsFor(recipe, app.drinkBatchVolumeFor(recipe), step.amounts);
    const usesBatchEquipment = recipe.appliances.includes('pot') || Boolean(recipe.panBatch || recipe.airBatch);
    const servings = usesBatchEquipment ? 1 : app.servingsFor(recipe.id);
    const amounts = (step.ingredients || []).flatMap((id) => {
      const index = recipe.ingredients.findIndex((ingredient) => ingredient.id === id);
      const ingredient = prepared[index] || prepared.find((item) => item.id === id);
      if (!ingredient) return [];
      return step.choiceVersions?.[ingredient.id] && ingredient.components?.length ? ingredient.components : [ingredient];
    }).map((ingredient) => {
      const optional = usesBatchEquipment && ingredient.optional && (app.isEnglish() || !ingredient.zh.includes('可选'));
      const subtitle = app.isEnglish() ? '' : ` <small lang="en">${escape(ingredient.en)}</small>`;
      return `<li><span>${escape(app.name(ingredient))}${optional ? t('（可选）', ' (optional)') : ''}${subtitle}</span><strong>${escape(app.amount(ingredient, servings))}</strong></li>`;
    });
    const appliances = (step.appliances || []).map((id) => app.name(app.appliance[id])).filter(Boolean);
    const portion = recipe.drink
      ? t('所列为本批用量。', 'Amounts are for this batch.')
      : usesBatchEquipment
      ? t('所列为一人份用量。每次下锅的量按本步和分批提示取用。', 'Amounts are for one serving. Follow the step and batch instructions for each addition.')
      : t('用量按整道菜显示，分次使用时以步骤为准。', 'Amounts shown are for the whole recipe. Follow the step for how much to use at a time.');
    return `<section class="surface cook-context"><h2>${t('这一步要用到', 'What you’ll need')}</h2>
      ${appliances.length ? `<p class="cook-equipment">${appliances.map(escape).join(' · ')}</p>` : ''}
      ${amounts.length ? `<ul class="cook-ingredient-list">${amounts.join('')}</ul><p class="muted">${portion}</p>` : ''}
      ${!appliances.length && !amounts.length ? `<p class="muted">${t('这一环节无需额外食材或电器。', 'This step needs no additional ingredients or appliances.')}</p>` : ''}
    </section>`;
  }

  function batchMarkup(recipe) {
    const app = kitchen();
    if (recipe.drink) {
      return `<section class="surface cook-context">
        <h2>${t('单批用量', 'Batch size')}</h2>
        <p>${escape(app.drinkBatchNote(recipe))}</p>
      </section>`;
    }
    if (recipe.airBatch) {
      return `<section class="surface cook-context">
        <h2>${t('2 L 空气炸锅 · 分批', '2 L air fryer · batches')}</h2>
        <p>${escape(app.name(recipe.airBatch))}</p>
      </section>`;
    }
    if (recipe.panBatch) {
      return `<section class="surface cook-context">
        <h2>${t('小炒锅 · 分批', 'Small stir-fry pan · batches')}</h2>
        <p>${escape(app.name(recipe.panBatch))}</p>
      </section>`;
    }
    if (!recipe.potBatch) return '';
    const servings = app.servingsFor(recipe.id);
    return `<section class="surface cook-context">
      <h2>${t('电煮锅 · 火力与分批', 'Electric pot · heat and batches')}</h2>
      ${servings > 1 ? `<p class="prep-note">${t(`已选 ${servings} 人份。煮完一人份后重复，水量、单批投料和计时均按一人份操作。`, `${servings} servings selected. Complete one serving before starting the next. Use the one-serving starting quantity of water, batch loads and timing each time.`)}</p>` : ''}
      <p>${recipe.potHeat ? escape(app.name(recipe.potHeat)) : t('用 High Heat 煮沸或复沸。能维持适度沸腾时用 Low Heat。若停沸，切回 High Heat。', 'Use High Heat to bring the liquid to a boil or back to a boil. Switch to Low Heat while it maintains a gentle boil. If bubbling stops, return to High Heat.')}</p>
      <p>${escape(app.name(recipe.potBatch))}</p>
      <p class="muted">${t('食材和汤水始终低于 MAX，给泡沫留空间。泡沫快溢出时拨到 OFF，待泡沫回落。全程看管，禁止空锅干烧。用完转至 OFF 并拔插头。', 'Keep food and liquid below MAX with room for foam. If it is about to boil over, turn it OFF and let the foam subside. Stay with the pot and never heat it empty. Turn it OFF and unplug it after use.')}</p>
    </section>`;
  }

  function safetyMarkup(recipe, step, stepIndex) {
    const safety = kitchen().safety || {};
    const notes = (safety.recipes?.[recipe.id] || []).filter((note) => !note.step || note.step === stepIndex + 1);
    if (step.safety) notes.unshift({ title: t('本步安全提醒', 'Safety for this step'), text: step.safety, sourceIds: step.sourceIds });
    return notes.map((note) => {
      const links = (note.sourceIds || []).map((id) => safety.sources?.find((source) => source.id === id))
        .filter((source) => source && /^https:\/\//i.test(source.url))
        .map((source) => `<a href="${escape(source.url)}" target="_blank" rel="noopener noreferrer">${escape(source.title)}</a>`);
      return `<aside class="cook-safety"><h3>${escape(note.title)}</h3><p>${escape(note.text)}</p>${links.length ? `<div class="cook-source-links">${links.join(' · ')}</div>` : ''}</aside>`;
    }).join('');
  }

  function render(recipe) {
    const app = kitchen();
    const stepIndex = currentStep(recipe);
    const step = stepInformation(recipe, stepIndex);
    const total = recipe.steps.length;
    const done = stepIndex === total - 1;
    const presets = presetButtons(recipe, stepIndex, step.timers);
    return `<div class="page-wrap cooking-page">
      <div class="cook-topbar">
        <div><p class="eyebrow">${t('Cooking mode · 烹饪模式', 'Cooking mode')}</p><h1>${escape(app.name(recipe))}</h1>${app.isEnglish() ? '' : `<p class="muted" lang="en">${escape(recipe.en)}</p>`}</div>
        <div class="cook-top-actions"><a class="secondary-button" href="#/recipe/${escape(recipe.id)}">${t('退出烹饪模式', 'Exit cooking mode')}</a>${app.languageButton()}</div>
      </div>
      <div class="cook-progress"><span>${t(`第 ${stepIndex + 1} 步 / 共 ${total} 步`, `Step ${stepIndex + 1} of ${total}`)}</span><progress value="${stepIndex + 1}" max="${total}" aria-label="${t('烹饪步骤进度', 'Cooking progress')}"></progress></div>
      <div class="cook-layout">
        <div class="surface cook-step">
          <h2 data-cook-title tabindex="-1">${escape(step.title)}</h2>
          ${step.setting ? `<p class="cook-setting">${escape(step.setting)}</p>` : ''}
          <p class="cook-step-text">${escape(step.text)}</p>
          ${safetyMarkup(recipe, step, stepIndex)}
          ${presets && recipe.drink?.timerCue ? `<p class="muted" id="drink-timer-guidance">${escape(app.name(recipe.drink.timerCue))}</p>
            <label class="drink-timer-ready"><input type="checkbox" data-change="drink-timer-ready" aria-describedby="drink-timer-guidance">${t('我已实测酒液达到本步温度条件', 'I measured the drink at the temperature required for this step')}</label>` : ''}
          ${presets && !recipe.drink && step.appliances?.includes('pot') ? `<p class="muted">${step.timerCue ? escape(app.name(step.timerCue)) : t('汤达到本步所述的沸腾条件后再启动计时。计时结束时检查熟度，并以手中食品包装说明为准。', 'Start the timer once the broth reaches the boil described in this step. Check doneness when it ends and follow your food packet instructions.')}</p>` : ''}
          ${presets}
          <div class="cook-navigation">
            <button type="button" class="secondary-button" data-action="cook-previous" ${stepIndex === 0 ? 'disabled' : ''}>${t('上一步', 'Previous step')}</button>
            <button type="button" class="primary-button" data-action="${done ? 'cook-finish' : 'cook-next'}">${done ? t('完成烹饪', 'Finish cooking') : t('下一步', 'Next step')}</button>
          </div>
        </div>
        <div class="cook-sidebar">
          ${batchMarkup(recipe)}
          ${contextItems(recipe, step)}
          ${renderTimers('full')}
          <div class="cook-utility" data-wake-control>${wakeMarkup()}</div>
        </div>
      </div>
    </div>`;
  }

  function updateTimer(action, id) {
    const { state, save } = kitchen();
    const timer = state.timers.find((item) => item.id === id);
    if (!timer) return;
    if (action === 'timer-remove') {
      state.timers = state.timers.filter((item) => item.id !== id);
    } else if (action === 'timer-reset') {
      Object.assign(timer, { remaining: timer.duration, status: 'ready', endAt: null });
    } else if (action === 'timer-pause' && timer.status === 'running') {
      timer.remaining = timeLeft(timer);
      if (timer.remaining === 0) {
        tick();
        return;
      }
      Object.assign(timer, { status: 'paused', endAt: null });
    } else if (action === 'timer-resume' && timer.status !== 'running') {
      if (timer.status === 'done') timer.remaining = timer.duration;
      Object.assign(timer, { status: 'running', endAt: Date.now() + timer.remaining });
    }
    save();
    refreshTimerPanels();
  }

  function onClick(action, element) {
    if (['timer-pause', 'timer-resume', 'timer-reset', 'timer-remove'].includes(action)) {
      updateTimer(action, element.dataset.timerId);
      return true;
    }
    if (action === 'timer-sound') {
      void enableAudio();
      return true;
    }
    if (!action?.startsWith('cook-')) return false;
    const app = kitchen();
    const route = app.route();
    const recipe = route.page === 'cook' ? app.recipe(route.id) : null;
    if (!recipe) return false;
    if (action === 'cook-wake') {
      wakeIntent = !wakeIntent;
      void reconcileWakeLock();
      return true;
    }
    if (action === 'cook-preset') {
      if (recipe.drink?.timerCue && !document.querySelector('[data-change="drink-timer-ready"]')?.checked) return true;
      const seconds = Number(element.dataset.seconds);
      const labels = { zh: `${recipe.zh} · ${element.dataset.labelZh}`, en: `${recipe.en} · ${element.dataset.labelEn}` };
      addTimer(t(labels.zh, labels.en), seconds, labels);
      return true;
    }
    if (action === 'cook-finish') {
      delete app.state.cooking[recipe.id];
      app.save();
      app.go(`recipe/${recipe.id}`);
      app.toast(t('烹饪步骤已完成', 'Cooking complete'));
      return true;
    }
    if (action !== 'cook-next' && action !== 'cook-previous') return false;
    const step = currentStep(recipe);
    app.state.cooking[recipe.id] = Math.max(0, Math.min(recipe.steps.length - 1, step + (action === 'cook-next' ? 1 : -1)));
    app.save();
    app.render();
    requestAnimationFrame(() => document.querySelector('[data-cook-title]')?.focus());
    return true;
  }

  function onChange(element) {
    if (element.dataset.change !== 'drink-timer-ready') return false;
    for (const button of document.querySelectorAll('.cook-presets [data-action="cook-preset"]')) {
      button.disabled = !element.checked;
    }
    return true;
  }

  function onSubmit(form) {
    if (form.dataset.form !== 'cook-custom-timer') return false;
    const fields = new FormData(form);
    const duration = Number(fields.get('minutes')) * 60 + Number(fields.get('seconds'));
    if (!form.reportValidity() || !Number.isInteger(duration) || duration <= 0) {
      kitchen().toast(t('请输入大于零的计时时长', 'Enter a timer duration greater than zero'));
      return true;
    }
    const label = String(fields.get('label')).trim();
    form.reset();
    const labels = label ? undefined : packetCue() || { zh: '手动计时', en: 'Custom timer' };
    addTimer(label || kitchen().name(labels), duration, labels);
    return true;
  }

  window.KitchenCooking = { render, renderTimers, onClick, onChange, onSubmit, tick, sync };
})();
