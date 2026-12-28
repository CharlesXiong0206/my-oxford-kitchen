(() => {
  'use strict';

  const originalData = window.KITCHEN_DATA;
  const productSources = window.KITCHEN_PRODUCT_SOURCES ?? {};
  const recipeProducts = window.KITCHEN_RECIPE_PRODUCTS ?? {};
  const noodleRecipes = new Set(originalData.noodleRecipeIds);
  const originalSafety = window.KITCHEN_SAFETY || { sources: [], general: [], recipes: {} };
  let data = originalData;
  let safety = originalSafety;
  const main = document.querySelector('#main');
  const header = document.querySelector('#site-header');
  const footer = document.querySelector('#site-footer');
  const timerHost = document.querySelector('#timer-host');
  const announcement = document.querySelector('#announcement');
  const preference = window.matchMedia('(prefers-color-scheme: dark)');
  const stateKey = 'oxford-kitchen-v1';
  const potCookingVersion = 2;
  const brand = { zh: '小熊的牛津厨房', en: 'Charles Oxford Kitchen' };
  const appliance = {
    air: { zh: '空气炸锅', en: 'Air Fryer', icon: 'air' },
    toast: { zh: '烤面包机', en: 'Toaster', icon: 'toast' },
    micro: { zh: '微波炉', en: 'Microwave', icon: 'micro' },
    pot: { zh: '电煮锅', en: 'Electric Cooking Pot', icon: 'pot' },
    pan: { zh: '小炒锅', en: 'Small Stir-Fry Pan', icon: 'pan' },
  };
  const symbols = {
    brand: '<path d="M3 14h18M5 14a7 7 0 0 1 14 0M12 7V5m-2 0h4M3 18h18"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5h2m4 0h2"/>',
    bag: '<rect x="4" y="7" width="16" height="14" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3"/>',
    book: '<path d="M12 7c-2-3-6-3-9-2v14c3-1 7-1 9 1 2-2 6-2 9-1V5c-3-1-7-1-9 2v13Z"/>',
    heart: '<path d="M20.8 8.6c0 4.3-8.8 9.4-8.8 9.4S3.2 13 3.2 8.6a4.4 4.4 0 0 1 8.8-1 4.4 4.4 0 0 1 8.8 1Z"/>',
    search: '<circle cx="10.8" cy="10.8" r="6.2"/><path d="m15.5 15.5 4 4"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>',
    timer: '<circle cx="12" cy="14" r="7.5"/><path d="M9 3h6m-3 0v3.5m0 3.5v4l2 1m4.3-7.5 1.3-1.3"/>',
    air: '<rect x="5" y="3" width="14" height="18" rx="4"/><path d="M5 10h14m-7 3v4m-2-10h4"/>',
    micro: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><rect x="6" y="8" width="9" height="8" rx="1"/><path d="M18 9h.1m-.1 4h.1m-.1 3h.1"/>',
    toast: '<path d="M4 10c0-4 2-5 5-5h6c3 0 5 1 5 5v6a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-6Zm4-1h8m-2 6h2"/>',
    pot: '<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-6Zm0 3H2m18 0h2M3 10h18M6 10V9a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v1m-6-4V3"/>',
    pan: '<path d="M3 11h14l-1.2 4.1a3 3 0 0 1-2.9 2.2H7.2a3 3 0 0 1-2.9-2.2L3 11Zm13.7 1 4.3-3"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
    moon: '<path d="M20.5 14.2A8.8 8.8 0 0 1 9.8 3.5 8.8 8.8 0 1 0 20.5 14.2Z"/>',
    device: '<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M9 21h6m-3-4v4"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    check: '<path d="m5 12 5 5L19 8"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.1M4 12h.1M4 18h.1"/>',
    spoon: '<path d="M13 11c-2-2-1-5 1-7s5-2 6-1c2 2 1 5-1 7s-4 2-6 1ZM5 19l8-8"/>',
    play: '<path d="m8 5 11 7-11 7Z"/>',
    pause: '<path d="M9 5v14m6-14v14"/>',
    reset: '<path d="M5 8a8 8 0 1 1-1 7m1-7V3m0 5h5"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    shield: '<path d="M12 22s7-3.5 7-10V5l-7-3-7 3v7c0 6.5 7 10 7 10Z"/><path d="m9 12 2 2 4-4"/>',
    alert: '<path d="M12 8v5m0 3h.1M3 19l8-14a1 1 0 0 1 2 0l8 14Z"/>',
    volume: '<path d="M11 5 6 9H3v6h3l5 4Zm4 4a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.1"/>',
  };
  symbols.oven = symbols.air;
  symbols.microwave = symbols.micro;
  symbols.toaster = symbols.toast;
  symbols.trash = '<path d="M4 7h16m-14 0 1 13h10l1-13M9 7V4h6v3m-5 4v5m4-5v5"/>';
  symbols.cart = symbols.bag;
  symbols.shieldCheck = symbols.shield;
  symbols.chevron = '<path d="m9 6 6 6-6 6"/>';
  symbols.chevronLeft = '<path d="m15 6-6 6 6 6"/>';

  const palettes = [
    { id: 'green', zh: '绿色', en: 'Green' },
    { id: 'orange', zh: '橙色', en: 'Orange' },
    { id: 'blue', zh: '蓝色', en: 'Blue' },
  ];
  const nav = [
    { page: 'recipes', zh: '菜谱', en: 'Recipes', symbol: 'grid' },
    { page: 'plan', zh: '每周计划', en: 'Meal plan', symbol: 'calendar' },
    { page: 'shopping', zh: '购物清单', en: 'Shopping', symbol: 'bag' },
    { page: 'reference', zh: '烹饪速查', en: 'Kitchen guide', symbol: 'book' },
  ];
  const filter = { search: '', meal: 'all', appliance: '', time: '' };
  let noticeTimeout;
  let themeMenu = false;

  function esc(value) {
    return String(value ?? '').replace(/[&<>"']/g, character => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    })[character]);
  }

  function icon(name, size = 20) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${symbols[name] || symbols.info}</svg>`;
  }

  function recipe(id) {
    return data.recipes.find(entry => entry.id === id);
  }

  function appliesToMeal(entry, meal) {
    return Boolean(entry && (entry.meals || [entry.meal]).includes(meal));
  }

  function planDefaults() {
    return data.defaultPlan.map(day => ({ ...day, BrunchServings: 1, DinnerServings: 1 }));
  }

  function savedShopping(saved) {
    const { excluded = [], ...rest } = saved || {};
    const shopping = { custom: [], flags: {}, selected: null, includeOptional: false, ...rest };
    // Removed items are now shown as already at home.
    shopping.flags = { ...Object.fromEntries(excluded.map(key => [key, 'pantry'])), ...shopping.flags };
    return shopping;
  }

  function load() {
    let saved = {};
    try {
      saved = JSON.parse(localStorage.getItem(stateKey) || '{}') || {};
    } catch { /* Recover with the original plan if stored data is unavailable. */ }
    const plan = planDefaults().map((day, index) => {
      const prior = saved.plan?.[index];
      if (!prior) return day;
      for (const meal of ['Brunch', 'Dinner']) {
        if (appliesToMeal(recipe(prior[meal]), meal)) day[meal] = prior[meal];
        if ([1, 2, 3, 4].includes(Number(prior[`${meal}Servings`]))) day[`${meal}Servings`] = Number(prior[`${meal}Servings`]);
      }
      return day;
    });
    const checks = { ...saved.checks };
    for (const entry of originalData.recipes) {
      if (Array.isArray(checks[entry.id])) {
        checks[entry.id] = checks[entry.id].filter(id => entry.ingredients.some(ingredient => ingredient.id === id));
      }
    }
    const cooking = { ...saved.cooking };
    // Old step indexes can point to the wrong batch in the updated methods.
    if (saved.potCookingVersion !== potCookingVersion) {
      for (const entry of originalData.recipes) {
        if (entry.appliances.includes('pot')) delete cooking[entry.id];
      }
    }
    return {
      theme: ['auto', 'light', 'dark'].includes(saved.theme) ? saved.theme : 'auto',
      palette: palettes.some(option => option.id === saved.palette) ? saved.palette : 'green',
      language: saved.language === 'en' ? 'en' : 'zh',
      favorites: Array.isArray(saved.favorites) ? saved.favorites.filter(recipe) : [],
      servings: saved.servings || {},
      volumes: saved.volumes || {},
      checks,
      alternatives: saved.alternatives || {},
      cooking,
      potCookingVersion,
      timers: Array.isArray(saved.timers) ? saved.timers : [],
      plan,
      shopping: savedShopping(saved.shopping),
    };
  }

  const state = load();
  const { englishDocuments, englishUnit, ingredientWording } = window.KitchenLocalization;
  const english = englishDocuments(originalData, originalSafety);
  const isEnglish = () => state.language === 'en';
  const t = (zh, en) => isEnglish() ? en : zh;
  const name = (item) => isEnglish() ? item?.en || item?.zh : item?.zh || item?.en;
  const unit = (raw, count) => isEnglish() ? englishUnit(raw, count) : raw;
  const contentText = (value) => isEnglish() ? ingredientWording.get(value) ?? value : value;
  const servingsLabel = (value) => t(`${value} 人`, `${value} ${value === 1 ? 'serving' : 'servings'}`);
  const prepProgress = (count, total) => t(`已准备 ${count} / ${total}`, `Prepared ${count} of ${total}`);
  const photoCredit = () => t('摆盘示意 · AI 生成', 'Serving suggestion · AI-generated');

  function applyLanguage() {
    ({ data, safety } = isEnglish() ? english : { data: originalData, safety: originalSafety });
    document.documentElement.lang = t('zh-Hans', 'en-GB');
    document.querySelector('.skip-link').textContent = t('跳至主要内容', 'Skip to main content');
    document.querySelector('meta[name="description"]').content = t(
      `${brand.zh}。共 ${data.recipes.length} 道菜谱与饮品，附中英文步骤、每周计划和购物清单。`,
      `${brand.en}. ${data.recipes.length} food and drink recipes with bilingual steps, a weekly planner and shopping lists.`,
    );
  }

  function languageButton() {
    const label = t('切换至英语', 'Switch to Simplified Chinese');
    return `<button type="button" class="icon-button language-toggle" data-action="set-language" aria-label="${label}" title="${label}"><span lang="${t('en', 'zh-Hans')}">${t('EN', '简中')}</span></button>`;
  }

  function save() {
    try {
      localStorage.setItem(stateKey, JSON.stringify(state));
    } catch {
      toast(t('浏览器暂时无法保存数据，本次会话仍可继续使用。', 'Your browser could not save changes. You can keep using the site in this session.'));
    }
  }

  function toast(message) {
    clearTimeout(noticeTimeout);
    announcement.textContent = message;
    announcement.classList.add('visible');
    noticeTimeout = setTimeout(() => announcement.classList.remove('visible'), 3900);
  }

  function route() {
    const [page, id] = location.hash.slice(1).replace(/^\//, '').split(/[/?]/);
    const routes = ['recipe', 'recipes', 'cook', 'plan', 'shopping', 'reference', 'favorites'];
    return { page: routes.includes(page) ? page : 'recipes', id: id || '' };
  }

  function go(target) {
    const hash = `#/${target}`;
    if (location.hash === hash) {
      render();
    } else {
      location.hash = hash;
    }
  }

  function servingsFor(id) {
    const value = Number(state.servings[id]);
    return [1, 2, 3, 4].includes(value) ? value : 1;
  }

  function batchVolumeFor(id) {
    const drink = recipe(id)?.drink;
    const volume = Number(state.volumes[id]);
    return drink?.volumes.some(option => option.ml === volume) ? volume : drink?.defaultVolume;
  }

  function drinkBatchVolumeFor(entry) {
    const volume = batchVolumeFor(entry.id);
    return entry.drink?.volumes.find(option => option.ml === volume)?.batchVolume ?? volume;
  }

  const fraction = new Map([[0.25, '¼'], [0.5, '½'], [0.75, '¾']]);

  function quantity(value, unit) {
    const rounded = Math.round(value * 100) / 100;
    const base = Math.floor(rounded);
    const mark = ['g', 'ml'].includes(unit) ? '' : fraction.get(rounded - base);
    return mark ? `${base || ''}${mark}` : String(rounded);
  }

  function ingredientMeasure(ingredient, servings) {
    const range = ingredient.amount;
    const rawUnit = ingredient.unit || '';
    const note = contentText(isEnglish() ? ingredient.noteEn ?? ingredient.note : ingredient.note);
    if (range === null || range === undefined) {
      return { value: contentText(ingredient.original) || note || unit(rawUnit, servings) || t(ingredient.optional ? '可选' : '按需', ingredient.optional ? 'Optional' : 'As needed') };
    }
    if (servings === 1 && ingredient.original && !isEnglish()) return { value: ingredient.original };
    const measured = Array.isArray(range)
      ? range.map(value => quantity(value * servings, rawUnit)).join('–')
      : quantity(range * servings, rawUnit);
    const displayUnit = unit(rawUnit, Array.isArray(range) ? range[1] * servings : range * servings);
    const separator = (isEnglish() ? displayUnit : ['小勺', '大勺', '袋', '盒', '块'].includes(rawUnit)) ? ' ' : '';
    const approximate = ingredient.approx
      ? t(`，约 ${quantity(ingredient.approx.amount * servings, ingredient.approx.unit)}${ingredient.approx.unit}`, ` (about ${quantity(ingredient.approx.amount * servings, ingredient.approx.unit)} ${ingredient.approx.unit})`)
      : '';
    return { value: `${measured}${separator}${displayUnit}${approximate}`, note };
  }

  function amount(ingredient, servings = 1) {
    const { value, note } = ingredientMeasure(ingredient, servings);
    return note ? `${value}${t('，', ', ')}${note}` : value;
  }

  function ingredientsFor(entry, volume = batchVolumeFor(entry.id), stepAmounts) {
    const selected = state.alternatives[entry.id] || {};
    const amounts = entry.drink?.volumes.find(option => option.ml === volume)?.amounts;
    return entry.ingredients.map(ingredient => {
      const choice = ingredient.choices?.find(item => item.id === selected[ingredient.id]);
      const item = choice ? { ...ingredient, ...choice, sourceId: ingredient.id, selectedChoice: choice.id } : ingredient;
      const adjustedAmount = stepAmounts?.[ingredient.id] ?? amounts?.[ingredient.id];
      return adjustedAmount === undefined ? item : { ...item, amount: adjustedAmount };
    });
  }

  function theme() {
    return state.theme === 'auto' ? (preference.matches ? 'dark' : 'light') : state.theme;
  }

  function setTheme() {
    const active = theme();
    const root = document.documentElement;
    root.dataset.theme = active;
    root.dataset.palette = state.palette;
    const background = window.getComputedStyle(root).getPropertyValue('--bg').trim();
    document.querySelector('meta[name="theme-color"]').content = background;
  }

  function renderHeader() {
    const current = route().page;
    const active = ['recipe', 'cook'].includes(current) ? 'recipes' : current;
    const themes = [['auto', t('跟随系统', 'System'), 'device'], ['light', t('浅色', 'Light'), 'sun'], ['dark', t('深色', 'Dark'), 'moon']];
    const favourites = t('我的收藏', 'Favourites');
    const appearance = t('外观与配色', 'Appearance and colour');
    header.innerHTML = `<div class="header-inner">
      <a class="brand" href="#/recipes" aria-label="${t(`${brand.zh}首页`, `${brand.en} home`)}"><span class="brand-icon">${icon('brand', 25)}</span><span>${name(brand)}</span></a>
      <nav class="main-nav" aria-label="${t('主要导航', 'Main navigation')}">${nav.map(tab => `<a class="nav-link ${active === tab.page ? 'active' : ''}" href="#/${tab.page}" ${active === tab.page ? 'aria-current="page"' : ''}>${icon(tab.symbol, 19)}<span>${name(tab)}</span></a>`).join('')}</nav>
      <div class="header-actions">
        <a class="icon-button ${current === 'favorites' ? 'active' : ''}" href="#/favorites" aria-label="${favourites}" title="${favourites}" ${current === 'favorites' ? 'aria-current="page"' : ''}>${icon('heart', 22)}</a>
        <button class="icon-button theme-toggle" data-action="theme-menu" aria-expanded="${themeMenu}" aria-controls="theme-options" aria-label="${appearance}" title="${appearance}">${icon(theme() === 'dark' ? 'moon' : 'sun', 22)}</button>
        ${languageButton()}
        <div class="theme-options surface" id="theme-options" ${themeMenu ? '' : 'hidden'}>
          <div class="appearance-group" role="group" aria-labelledby="appearance-mode-label">
            <p id="appearance-mode-label" class="appearance-label">${t('明暗模式', 'Display mode')}</p>
            ${themes.map(([id, label, symbol]) => `<button type="button" data-action="set-theme" data-theme="${id}" aria-pressed="${state.theme === id}">${icon(symbol, 18)}${label}${state.theme === id ? icon('check', 17) : ''}</button>`).join('')}
          </div>
          <div class="appearance-group" role="group" aria-labelledby="appearance-colour-label">
            <p id="appearance-colour-label" class="appearance-label">${t('配色', 'Colour palette')}</p>
            ${palettes.map(option => `<button type="button" data-action="set-palette" data-palette="${option.id}" aria-pressed="${state.palette === option.id}"><span class="palette-swatch" aria-hidden="true"></span>${name(option)}${state.palette === option.id ? icon('check', 17) : ''}</button>`).join('')}
          </div>
        </div>
      </div>
    </div>`;
  }

  function asset(name) {
    return window.KITCHEN_PREVIEW_IMAGES?.[name] || `./assets/${name}`;
  }

  function imageFor(entry, eager = false) {
    return `<img src="${asset(`${entry.id}.webp`)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" alt="${esc(t(`${entry.zh}的摆盘示意图`, `Serving suggestion for ${entry.en}`))}" width="750" height="500">`;
  }

  function mealLabel(entry, includeLunch = false) {
    const meals = entry.meals || [entry.meal];
    const label = includeLunch && entry.meal === 'Snacks' && meals.length === 1 ? t('Snacks · 小食与甜点', 'Snacks')
      : includeLunch && entry.lunch ? 'Lunch / Dinner' : meals.join(' / ');
    return `<span class="meal-label ${meals[0].toLowerCase()}">${esc(label)}</span>`;
  }

  function applianceLabel(key) {
    const device = appliance[key];
    return `<span class="device-label" title="${device.en}">${icon(device.icon, 17)}${name(device)}</span>`;
  }

  function recipeTime(entry) {
    if (!state.alternatives[entry.id]) return entry;
    return ingredientsFor(entry).find(item => item.recipeTime)?.recipeTime || entry;
  }

  function duration(entry) {
    const [minimum, maximum] = entry.minutes;
    const span = minimum === maximum || maximum === undefined ? minimum : `${minimum}–${maximum}`;
    return t(`约 ${span} 分钟`, `About ${span} min`);
  }

  function favoriteButton(entry, showText = false) {
    const saved = state.favorites.includes(entry.id);
    const label = saved ? t(`取消收藏${entry.zh}`, `Remove ${entry.en} from favourites`) : t(`收藏${entry.zh}`, `Add ${entry.en} to favourites`);
    return `<button type="button" class="${showText ? 'secondary-button' : 'card-favorite'} favorite-toggle ${saved ? 'saved' : ''}" data-action="favorite" data-id="${esc(entry.id)}" aria-pressed="${saved}" aria-label="${esc(label)}">${icon('heart', 22)}${showText ? (saved ? t('已收藏', 'Saved') : t('收藏', 'Favourite')) : ''}</button>`;
  }

  function card(entry) {
    const time = recipeTime(entry);
    return `<article class="recipe-card surface">
      <div class="card-photo">
        <a href="#/recipe/${esc(entry.id)}" tabindex="-1" aria-hidden="true">${imageFor(entry)}</a>
        ${mealLabel(entry)}
        ${favoriteButton(entry)}
      </div>
      <div class="card-body">
        <h3>${esc(name(entry))}</h3>
        ${isEnglish() ? '' : `<p class="english-name" lang="en">${esc(entry.en)}</p>`}
        <div class="card-meta"><span>${icon('clock', 18)}${duration(time)} ${time.timeNote ? `<small>${esc(time.timeNote)}</small>` : ''}</span></div>
        ${entry.appliances.length ? `<div class="device-list">${entry.appliances.map(applianceLabel).join('')}</div>` : ''}
        <a class="card-link" href="#/recipe/${esc(entry.id)}" aria-label="${esc(t(`查看${entry.zh}菜谱`, `View recipe for ${entry.en}`))}">${t('查看菜谱', 'View recipe')}</a>
      </div>
    </article>`;
  }

  function listRecipes(onlyFavorites) {
    const term = filter.search.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    return data.recipes.filter(entry => {
      if (onlyFavorites && !state.favorites.includes(entry.id)) return false;
      const noodles = noodleRecipes.has(entry.id);
      if (!onlyFavorites && filter.meal !== 'all') {
        if (!appliesToMeal(entry, filter.meal)) return false;
      }
      if (!onlyFavorites && filter.appliance) {
        const matchesEquipment = filter.appliance === 'no-cook'
          ? entry.appliances.length === 0
          : entry.appliances.includes(filter.appliance);
        if (!matchesEquipment) return false;
      }
      if (!onlyFavorites && filter.time) {
        const [minimum, maximum = minimum] = recipeTime(entry).minutes;
        if (maximum > Number(filter.time)) return false;
      }
      const devices = entry.appliances.flatMap(id => [appliance[id].zh, appliance[id].en]);
      const foods = entry.ingredients.flatMap(ingredient => [ingredient, ...ingredient.choices || [], ...ingredient.components || []]).flatMap(item => [item.zh, item.en]);
      const drinkTerms = entry.drink ? ['饮品', ...entry.drink.tags.flatMap(tag => [tag.zh, tag.en])] : [];
      const searchable = [entry.zh, entry.en, noodles ? '面食 Noodles' : '', appliesToMeal(entry, 'Snacks') ? '小食与甜点 小吃 加餐 夜宵 下午茶 snacks' : '', ...drinkTerms, ...(entry.aliases || []), ...(entry.meals || [entry.meal]), entry.lunch ? 'Lunch 午餐' : '',
        ...devices, ...foods, duration(entry), `${entry.minutes.join('–')} min minutes 分钟`].join(' ').toLocaleLowerCase();
      return onlyFavorites || term.every(part => searchable.includes(part));
    });
  }

  function renderResults() {
    const target = document.querySelector('#recipe-results');
    if (!target) return;
    const onlyFavorites = route().page === 'favorites';
    const entries = listRecipes(onlyFavorites);
    const query = filter.search.trim().toLocaleLowerCase();
    if (query && !onlyFavorites) {
      // A title can also match several recipes through the individual ingredient words.
      const exact = entries.findIndex(entry => [entry.zh, entry.en].some(title => title.toLocaleLowerCase() === query));
      if (exact > 0) entries.unshift(...entries.splice(exact, 1));
    }
    const heading = document.querySelector('#catalog-title');
    if (heading && !onlyFavorites) heading.textContent = filter.meal === 'Snacks'
      ? t('小食与甜点', 'Snacks') : t('菜谱库', 'Recipe collection');
    const count = document.querySelector('#result-count');
    if (count) count.textContent = t(`${entries.length} 道菜谱`, `${entries.length} ${entries.length === 1 ? 'recipe' : 'recipes'}`);
    const emptyTitle = onlyFavorites ? t('还没有收藏菜谱', 'No favourites yet') : t('没有找到符合条件的菜谱', 'No recipes found');
    const emptyText = onlyFavorites ? t('点按菜谱卡片上的爱心，就能在这里再次找到。', 'Tap the heart on a recipe to find it here later.') : t('可以换一个关键词，或清除当前筛选。', 'Try a different search or clear the filters.');
    const emptyAction = onlyFavorites
      ? `<a class="primary-button" href="#/recipes">${t('浏览菜谱', 'Browse recipes')}</a>`
      : `<button class="secondary-button" data-action="clear-filters">${t('清除筛选', 'Clear filters')}</button>`;
    target.innerHTML = entries.length ? entries.map(card).join('') : `<div class="surface empty-state">${icon(onlyFavorites ? 'heart' : 'search', 29)}<h3>${emptyTitle}</h3><p>${emptyText}</p>${emptyAction}</div>`;
  }

  function renderHome(onlyFavorites) {
    const hero = `<section class="hero" aria-labelledby="hero-title">
      <div class="hero-content">
        <h1 id="hero-title">${name(brand)}</h1>
        <p class="hero-description">${t('用空气炸锅、烤面包机、微波炉、电煮锅和小炒锅，做早午餐、晚餐、小食、甜点和饮品。', 'Make brunch, dinner, snacks and drinks with an air fryer, toaster, microwave, electric cooking pot or small stir-fry pan.')}</p>
        <div class="hero-actions"><button class="primary-button" data-action="browse">${t('浏览菜谱', 'Browse recipes')}</button><a class="secondary-button" href="#/plan">${icon('calendar', 19)}${t('查看每周计划', 'View meal plan')}</a></div>
      </div>
      <figure class="hero-photo"><img src="${asset('hero-great-hall.webp')}" alt="${t('烛光下的魔法学院食堂，长木桌摆着面包和水果', 'A candlelit wizarding school dining hall with bread and fruit on long oak tables')}" fetchpriority="high" width="1260" height="840"><figcaption>${t('AI 生成 · 魔法学院食堂', 'AI-generated hall')}</figcaption></figure>
    </section>`;
    const heading = onlyFavorites
      ? `<div class="page-heading">${isEnglish() ? '' : '<p class="eyebrow">FAVOURITES</p>'}<h1>${t('我的收藏', 'Favourites')}</h1></div>`
      : `<div class="catalog-heading"><div><p class="eyebrow">BRUNCH, DINNER, SNACKS & DRINKS</p><h2 id="catalog-title">${t('菜谱库', 'Recipe collection')}</h2></div><span class="catalog-count" id="result-count" aria-live="polite"></span></div>`;
    const searchLabel = t('搜索菜名、食材或厨电', 'Search recipes, ingredients or appliances');
    const controls = `<div class="catalog-controls" aria-label="${t('搜索和筛选菜谱', 'Search and filter recipes')}">
      <label class="search-field">${icon('search', 22)}<input id="recipe-search" type="search" autocomplete="off" placeholder="${searchLabel}" aria-label="${searchLabel}" value="${esc(filter.search)}"></label>
      <div class="filter-group">
        <label class="filter-select"><span class="sr-only">${t('按厨具筛选', 'Filter by equipment')}</span><select data-change="filter-appliance"><option value="">${t('全部厨具', 'All equipment')}</option><option value="no-cook" ${filter.appliance === 'no-cook' ? 'selected' : ''}>${t('无需加热', 'No cooking required')}</option>${Object.entries(appliance).map(([key, device]) => `<option value="${key}" ${key === filter.appliance ? 'selected' : ''}>${name(device)}</option>`).join('')}</select></label>
        <label class="filter-select"><span class="sr-only">${t('按制作时间筛选', 'Filter by time')}</span><select data-change="filter-time"><option value="">${t('全部用时', 'Any time')}</option>${[10, 20, 30, 45].map(minutes => `<option value="${minutes}" ${String(minutes) === filter.time ? 'selected' : ''}>${t(`${minutes} 分钟内`, `Up to ${minutes} min`)}</option>`).join('')}</select></label>
      </div>
    </div>
    <div class="catalog-tags" role="group" aria-label="${t('按餐别筛选', 'Filter by meal')}">${[['all', t('全部菜谱', 'All recipes')], ['Brunch', 'Brunch'], ['Dinner', 'Dinner'], ['Snacks', 'Snacks'], ['Drinks', 'Drinks']].map(([id, label]) => `<button class="filter-chip" data-action="meal-filter" data-meal="${id}" aria-pressed="${filter.meal === id}">${label}</button>`).join('')}</div>`;
    main.innerHTML = `<div class="page-wrap home-page ${onlyFavorites ? 'favorites-page' : ''}">${onlyFavorites ? '' : hero}<section id="catalog" class="catalog" tabindex="-1" ${onlyFavorites ? '' : 'aria-labelledby="catalog-title"'}>${heading}${onlyFavorites ? '' : controls}<div id="recipe-results" class="recipe-grid"></div><p class="image-credit">${t('菜谱图片为 AI 生成的摆盘示意。', 'Recipe photos are AI-generated serving suggestions. ')}${onlyFavorites ? '' : esc(data.sourceIntro)}</p></section></div>`;
    renderResults();
  }

  function selectedIngredient(entry, id) {
    return ingredientsFor(entry).find(item => (item.sourceId || item.id) === id);
  }

  function stepFor(entry, step) {
    if (!step.choiceVersions) return step;
    const selected = ingredientsFor(entry).find(item => step.choiceVersions[item.id]);
    if (!selected) return step;
    const version = step.choiceVersions[selected.id];
    return { ...step, title: name(version.title), text: name(version.text), setting: name(version.setting) };
  }

  function productSourceLink(ingredient, recipeId) {
    const found = recipeProducts[recipeId]?.[ingredient.id] ?? productSources[ingredient.id];
    // An ingredient can list several shops. An explicit productUrl still takes priority.
    const sources = ingredient.productUrl ? [null] : [found].flat();
    return sources.map(source => productLinkFor(ingredient, source)).join('');
  }

  // The shopping list combines recipes, so prefer the general product over one chosen for a single recipe.
  function shoppingLinks(ingredient, recipeId) {
    const general = productSources[ingredient.id] && { id: ingredient.id, zh: ingredient.zh, en: ingredient.en };
    return productSourceLink(general || ingredient, general ? undefined : recipeId);
  }

  function productLinkFor(ingredient, source) {
    const url = ingredient.productUrl ?? source?.url;
    if (!/^https:\/\//i.test(url ?? '')) return '';
    const retailer = (ingredient.productUrl ? ingredient.productRetailer : source?.retailer) ?? 'Tesco';
    const productName = ingredient.productUrl ? '' : name(source);
    const label = productName ? `${retailer} · ${productName}` : t(`在 ${retailer} 查看`, `View at ${retailer}`);
    const accessibleLabel = productName ? label : t(`在 ${retailer} 查看${ingredient.zh}`, `View ${ingredient.en} at ${retailer}`);
    const note = !ingredient.productUrl && source?.note ? `<small class="ingredient-product-note">${esc(name(source.note))}</small>` : '';
    return `<a class="ingredient-product" href="${esc(url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(accessibleLabel)}">${esc(label)}</a>${note}`;
  }

  function prepRows(entry) {
    const portion = servingsFor(entry.id);
    const checked = state.checks[entry.id] || [];
    return entry.ingredients.map(ingredient => {
      const chosen = selectedIngredient(entry, ingredient.id);
      const potWater = entry.appliances.includes('pot') && chosen.id === 'water';
      const checkId = `${entry.id}-ingredient-${ingredient.id}`;
      const subtitle = !isEnglish() && chosen.en ? `<span class="ingredient-en" lang="en">${esc(chosen.en)}</span>` : '';
      const select = ingredient.choices?.length ? `<label class="ingredient-choice"><span class="sr-only">${esc(name(ingredient.choiceLabel) || t(`选择${ingredient.zh}`, `Choose ${ingredient.en}`))}</span><select data-change="ingredient-choice" data-id="${esc(entry.id)}" data-ingredient="${esc(ingredient.id)}"><option value="">${esc(ingredient.choiceLabel ? name(ingredient) : t('保留原文选项', 'Keep original ingredient'))}</option>${ingredient.choices.map(choice => `<option value="${esc(choice.id)}" ${choice.id === chosen.selectedChoice ? 'selected' : ''}>${esc(t(`${choice.zh} · ${choice.en}`, choice.en))}</option>`).join('')}</select></label>` : '';
      const optional = chosen.optional && (isEnglish() || !chosen.zh.includes('可选'));
      const components = chosen.selectedChoice && chosen.components?.length
        ? `<ul class="prep-components">${chosen.components.map(item => `<li>${esc(name(item))} · ${esc(amount(item, portion))}${productSourceLink(item, entry.id)}</li>`).join('')}</ul>`
        : '';
      const productLink = productSourceLink(chosen, entry.id);
      const group = ingredient.group ? `<li class="prep-group"><h3>${esc(name(ingredient.group))}</h3></li>` : '';
      const { value, note } = ingredientMeasure(chosen, potWater ? 1 : portion);
      const ingredientNote = note ? `<small class="ingredient-note">${esc(note)}</small>` : '';
      const waterLabel = potWater ? `<small class="ingredient-optional">${t('单人份起始量', 'Starting amount per serving')}</small>` : '';
      return `${group}<li class="prep-row"><input type="checkbox" id="${esc(checkId)}" ${checked.includes(ingredient.id) ? 'checked' : ''} data-change="ingredient-check" data-id="${esc(entry.id)}" data-ingredient="${esc(ingredient.id)}"><label class="prep-label" for="${esc(checkId)}"><span><strong>${esc(name(chosen))}</strong>${optional ? `<small class="ingredient-optional">${t('可选', 'Optional')}</small>` : ''}${waterLabel}${subtitle}</span><b>${esc(value)}</b>${ingredientNote}</label>${select}${components}${productLink}</li>`;
    }).join('');
  }

  function sourceLinks(ids = []) {
    return ids.map(id => safety.sources.find(item => item.id === id)).filter(Boolean).map(item => `<a href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">${esc(item.title)}</a>`).join('');
  }

  function safetyCard(item) {
    const links = sourceLinks(item.sourceIds);
    return `<div class="recipe-warning"><strong>${icon('shield', 20)}${esc(item.title)}</strong><p>${esc(item.text)}</p>${links ? `<div class="source-links">${links}</div>` : ''}</div>`;
  }

  function donenessTable(entry) {
    return entry.doneness?.length ? `<div class="table-wrap"><table class="reference-table"><caption>${t('厚约 2–2.5 cm 冷藏完整牛排 · 200°C 经验时间', 'Chilled intact steak, 2–2.5 cm thick · approximate times at 200°C')}</caption><thead><tr><th scope="col">${t('熟度', 'Doneness')}</th>${isEnglish() ? '' : '<th scope="col">英文</th>'}<th scope="col">${t('参考时间', 'Approximate time')}</th></tr></thead><tbody>${entry.doneness.map(item => `<tr><td>${esc(name(item))}</td>${isEnglish() ? '' : `<td lang="en">${esc(item.en)}</td>`}<td>${esc(item.time)}</td></tr>`).join('')}</tbody></table></div>` : '';
  }

  function potStepDetails(entry, step) {
    const ingredients = ingredientsFor(entry, drinkBatchVolumeFor(entry), step.amounts).filter(item => step.ingredients.includes(item.sourceId || item.id));
    const context = ingredients.map(item => `${name(item)} ${amount(item)}${item.optional ? t('（可选）', ' (optional)') : ''}`).join(' · ');
    return `${step.appliances.length ? `<div class="device-list detail-step-devices">${step.appliances.map(applianceLabel).join('')}</div>` : ''}
      ${context ? `<p class="detail-step-ingredients">${esc(context)}</p>` : ''}`;
  }

  function detailSteps(entry, issues) {
    const usesBatchEquipment = entry.appliances.includes('pot') || Boolean(entry.panBatch || entry.airBatch);
    return entry.steps.map((baseStep, index) => {
      const step = stepFor(entry, baseStep);
      const historical = entry.id === 'beef-lasagne' && index < 2;
      const packAlternative = entry.id === 'chicken-sandwich' && index === 0 && ingredientsFor(entry).some(item => item.selectedChoice && item.selectedChoice !== 'chicken-bites');
      const current = issues.filter(item => item.step === index + 1);
      const packingNote = t('按手中产品包装的功率、封膜处理、加热和静置说明操作。', 'Follow your packet instructions for power, film, heating and standing time.');
      const packingCheck = index === 1 ? t('食用前确认中心和边缘均完全热透。', ' Check that the centre and edges are piping hot before serving.') : '';
      const titles = historical ? [t('第一次加热', 'First heating stage'), t('第二次加热', 'Second heating stage')][index] : step.title;
      return `<li class="detail-step"><div class="step-number" aria-hidden="true">${index + 1}</div><div class="step-body"><h3>${esc(titles)}</h3>
        ${historical ? `<p class="step-text">${packingNote}${packingCheck}</p><details class="historical-detail"><summary>${t('查看 Word 中的历史包装记录', 'See the older packet instructions in the source recipe')}</summary><p>${esc(step.text)}</p></details>` : packAlternative ? `<p class="step-text">${t('按所选裹粉鸡排包装的空气炸锅说明烹饪并确认完全熟透。', 'Follow the air-fryer instructions on your breaded chicken fillet packet and check that it is cooked through.')}</p><details class="historical-detail"><summary>${t('查看原菜谱的 Tesco 鸡米花说明', 'See the original instructions for Tesco chicken bites')}</summary><p>${esc(step.text)}</p></details>` : `${step.setting ? `<p class="detail-setting">${icon('timer', 20)}${esc(step.setting)}</p>` : ''}<p class="step-text">${esc(step.text)}</p>`}
        ${usesBatchEquipment ? potStepDetails(entry, step) : ''}${step.safety ? safetyCard({ title: t('操作提醒', 'Cooking reminder'), text: step.safety, sourceIds: step.sourceIds }) : ''}
        ${entry.id === 'steak-chips' && index === 2 ? donenessTable(entry) : ''}${current.map(safetyCard).join('')}
      </div></li>`;
    }).join('');
  }

  function drinkVolumeSelect(entry) {
    const volume = batchVolumeFor(entry.id);
    return `<label class="servings-label">${t('制作量', 'Batch size')}<select aria-label="${t('选择饮品制作量', 'Choose drink volume')}" data-change="drink-volume" data-id="${esc(entry.id)}">${entry.drink.volumes.map(option => `<option value="${option.ml}" ${option.ml === volume ? 'selected' : ''}>${option.ml} mL · ${esc(name(option.label))}</option>`).join('')}</select></label>`;
  }

  function drinkBatchNote(entry) {
    const total = batchVolumeFor(entry.id);
    const batch = drinkBatchVolumeFor(entry);
    return total > batch
      ? t(`${total} mL 请分成 ${total / batch} 批，每批 ${batch} mL。每批按同样的时间浸泡。`, `Divide ${total} mL into ${total / batch} batches of ${batch} mL. Use the same infusion times for each batch.`)
      : t('按所选制作量备料。若液体和水果接近 MAX 线，减量或分批。每批浸泡时间相同。', 'Measure the selected batch. Use a smaller batch if liquid and fruit approach MAX. Keep the same infusion times for each batch.');
  }

  function drinkTimeline(entry) {
    const timeline = entry.drink?.timeline;
    if (!timeline) return '';
    return `<section class="drink-timeline" aria-labelledby="drink-timeline-title">
      <h3 id="drink-timeline-title">${t('制作时间轴', 'Infusion timeline')}</h3>
      <div class="table-wrap"><table class="reference-table">
        <caption>${esc(name(timeline.caption))}</caption>
        <thead><tr>${timeline.columns.map(column => `<th scope="col">${esc(name(column))}</th>`).join('')}</tr></thead>
        <tbody>${timeline.rows.map(([label, ...cells], index) => `<tr${timeline.highlightRows?.includes(index) ? ' class="timeline-highlight"' : ''}>
          <th scope="row">${esc(name(label))}</th>${cells.map(cell => `<td>${esc(name(cell))}</td>`).join('')}
        </tr>`).join('')}</tbody>
      </table></div>
    </section>`;
  }

  function drinkVariants(entry) {
    const variants = entry.drink?.variants;
    if (!variants?.length) return '';
    return `<section class="drink-variants"><h4>${t('风味变体', 'Flavour variations')}</h4>
      <dl>${variants.map(variant => `<dt>${esc(name(variant.title))}</dt><dd>${esc(name(variant.text))}</dd>`).join('')}</dl>
    </section>`;
  }

  function recipeLinkList(entry) {
    const links = (entry.recipeLinks ?? []).filter(link => /^https:\/\//i.test(link.url));
    return links.length ? `<ul class="source-links">${links.map(link => `<li><a href="${esc(link.url)}" target="_blank" rel="noopener noreferrer">${esc(name(link))}</a></li>`).join('')}</ul>` : '';
  }

  function renderRecipe(entry) {
    if (!entry) {
      main.innerHTML = `<div class="page-wrap"><div class="empty-state surface"><h1>${t('找不到这道菜谱', 'Recipe not found')}</h1><a class="primary-button" href="#/recipes">${t('返回菜谱库', 'Back to recipes')}</a></div></div>`;
      return;
    }
    const portion = servingsFor(entry.id);
    const count = state.checks[entry.id]?.length || 0;
    const issues = safety.recipes[entry.id] || [];
    const isPot = entry.appliances.includes('pot');
    const drink = entry.drink;
    const profile = drink ? [drink.difficulty, drink.yield, drink.alcohol, ...drink.tags].filter(Boolean).map(name).join(' · ') : name(entry.profile);
    const recipeWarnings = issues.filter(item => !item.step);
    const time = recipeTime(entry);
    const customPortionAdvice = entry.portionAdvice || entry.panBatch || entry.airBatch;
    const portionAdvice = drink ? drinkBatchNote(entry) : customPortionAdvice ? esc(name(customPortionAdvice)) : isPot
      ? t('备料按人数换算，起始水量按一人份显示。多人份逐份煮。每次加料后，食材和汤水都须低于 MAX，并留出沸腾和起泡空间。', 'Prep quantities scale with servings. The starting water stays fixed for one serving. Cook one serving at a time. After adding ingredients, keep food and liquid below MAX with room for bubbling and foam.')
      : t('多人份按食材用量调整。空气炸锅保持单层，微波食品按包装分批加热，时间以单批和实际熟度为准。', 'Scale the ingredients to the number of servings. Air-fry in a single layer and microwave in batches according to the packet. Use the time as a guide for each batch and check doneness.');
    const methodPortions = drink
      ? t('步骤中的食材用量按单批显示。', 'Step quantities are for one batch.')
      : entry.airBatch
      ? t('下方用量为一人份。多人份分批烤，计时按单批计算。', 'The method is for one serving. Cook extra portions in batches and time each batch separately.')
      : isPot || entry.panBatch
      ? t('步骤中的食材用量对应一人份。每批按下方提示投料，煮完一人份再重复。', 'The method shows amounts for one serving. Follow the batch instructions and repeat for each additional serving.')
      : portion > 1 ? t(`当前查看 ${portion} 人份。请按换算后的食材用量准备，烹饪时间以单批和实际熟度为准。`, `Showing ${portion} servings. Use the scaled ingredient amounts. Treat cooking times as a guide for each batch and check doneness.`) : '';
    const sourceCredit = entry.sourcePage
      ? t(`来源为原始 Word 菜谱第 ${entry.sourcePage} 页。有标记的安全补充附核对来源。`, `From the original Word recipe, page ${entry.sourcePage}. Sources are linked alongside the safety notes.`)
      : isPot && !drink && entry.sourceCredit !== false
        ? t('菜谱依据《Oxford Kitchen V2 新增电煮锅菜谱》整理。计时用于提醒检查，冷冻食品按手中包装烹饪。', 'Adapted from the Oxford Kitchen V2 electric cooking pot recipes. Use timers as reminders to check doneness and follow the packet instructions for frozen food.')
        : '';
    main.innerHTML = `<article class="page-wrap recipe-page">
      <nav class="breadcrumb" aria-label="${t('当前位置', 'Breadcrumb')}"><a href="#/recipes">${t('菜谱库', 'Recipes')}</a><span aria-hidden="true">/</span><span>${esc(name(entry))}</span></nav>
      <div class="recipe-hero surface"><div class="detail-intro">${mealLabel(entry, true)}<h1>${esc(name(entry))}</h1>${isEnglish() ? '' : `<p class="detail-en" lang="en">${esc(entry.en)}</p>`}<p>${esc(entry.intro)}</p>${!isEnglish() && entry.introEn ? `<p class="detail-intro-en" lang="en">${esc(entry.introEn)}</p>` : ''}
      <div class="detail-meta"><span>${icon('clock', 20)}${duration(time)}${time.timeNote ? ` ${esc(time.timeNote)}` : ''}</span>${entry.appliances.map(applianceLabel).join('')}</div>
      ${profile ? `<p class="prep-note">${esc(profile)}</p>` : ''}
      <div class="detail-actions"><a class="primary-button" href="#/cook/${esc(entry.id)}">${icon('play', 20)}${t('开始烹饪', 'Start cooking')}</a>${favoriteButton(entry, true)}</div></div><figure class="detail-photo">${imageFor(entry, true)}<figcaption>${entry.photoCaption ? esc(name(entry.photoCaption)) : photoCredit()}</figcaption></figure></div>
      <div class="detail-layout"><section class="surface prep-panel" aria-labelledby="prep-title"><div class="prep-heading"><div>${isEnglish() ? '' : '<p class="eyebrow">INGREDIENTS</p>'}<h2 id="prep-title">${t('食材准备', 'Ingredients')}</h2></div>${drink ? drinkVolumeSelect(entry) : `<label class="servings-label">${t('份量', 'Servings')}<select aria-label="${t('选择用餐人数', 'Choose servings')}" data-change="servings" data-id="${esc(entry.id)}">${[1, 2, 3, 4].map(value => `<option value="${value}" ${portion === value ? 'selected' : ''}>${servingsLabel(value)}</option>`).join('')}</select></label>`}</div>
      <div class="prep-progress"><span id="prep-count" aria-live="polite">${prepProgress(count, entry.ingredients.length)}</span><button class="text-button" data-action="clear-prep" data-id="${esc(entry.id)}" ${count ? '' : 'disabled'}>${t('清空勾选', 'Clear checklist')}</button></div>
      <ul class="prep-list">${prepRows(entry)}</ul><p class="prep-note">${portionAdvice}</p>
      </section><section class="surface steps-panel" aria-labelledby="steps-title">${isEnglish() ? '' : '<p class="eyebrow">METHOD</p>'}<h2 id="steps-title">${t('制作步骤', 'Method')}</h2>${methodPortions ? `<p class="portion-note">${methodPortions}</p>` : ''}${entry.potBatch ? `<p class="prep-note">${esc(name(entry.potBatch))}</p>` : ''}${recipeWarnings.map(safetyCard).join('')}<ol class="step-list">${detailSteps(entry, issues)}</ol>${drinkTimeline(entry)}
      <div class="recipe-notes"><h3>${t('烹饪建议', 'Cooking tips')}</h3>${entry.notes.map(note => `<p>${esc(note)}</p>`).join('')}${drinkVariants(entry)}${recipeLinkList(entry)}<a href="#/reference/safety">${t('查看食品储存与安全指南', 'See food storage and safety guidance')}</a></div></section></div>
      ${sourceCredit ? `<p class="image-credit">${esc(sourceCredit)}</p>` : ''}
    </article>`;
  }

  function renderFooter() {
    footer.innerHTML = `<div class="footer-inner"><span class="footer-brand">${icon('brand', 20)} ${name(brand)}</span><p>${t('V2.17', 'Version 2.17')}</p><a href="#/reference/safety">${t('食品安全指南', 'Food safety guide')}</a>${window.KITCHEN_SOURCE_ARCHIVE ? `<a href="${window.KITCHEN_SOURCE_ARCHIVE}" download="Charles_Oxford_Kitchen_V2.17_Source.zip">${t('下载网站源文件', 'Download website source')}</a>` : ''}</div>`;
  }

  function render() {
    const current = route();
    if (current.page === 'recipes' && current.id === 'snacks') filter.meal = 'Snacks';
    renderHeader();
    const entry = recipe(current.id);
    document.body.classList.toggle('focus-mode', current.page === 'cook' && Boolean(entry));
    document.title = entry && ['recipe', 'cook'].includes(current.page) ? `${name(entry)} · ${name(brand)}` : name(brand);
    switch (current.page) {
      case 'recipe': renderRecipe(entry); break;
      case 'cook':
        if (entry && window.KitchenCooking) {
          main.innerHTML = window.KitchenCooking.render(entry);
        } else {
          renderRecipe(entry);
        }
        break;
      case 'plan':
      case 'shopping':
      case 'reference': main.innerHTML = window.KitchenTools.render(current.page); break;
      default: renderHome(current.page === 'favorites');
    }
    timerHost.innerHTML = current.page === 'cook' && entry ? '' : (window.KitchenCooking?.renderTimers() || '');
    window.KitchenCooking?.tick();
    renderFooter();
  }

  function updateFavorite(id) {
    const saved = state.favorites.includes(id);
    state.favorites = saved ? state.favorites.filter(key => key !== id) : [...state.favorites, id];
    save();
    if (route().page === 'favorites') {
      renderResults();
    } else {
      document.querySelectorAll('[data-action="favorite"]').forEach(element => {
        if (element.dataset.id !== id) return;
        const template = document.createElement('template');
        template.innerHTML = favoriteButton(recipe(id), element.classList.contains('secondary-button'));
        const replacement = template.content.firstElementChild;
        const hadFocus = document.activeElement === element;
        element.replaceWith(replacement);
        if (hadFocus) replacement.focus({ preventScroll: true });
      });
    }
    toast(saved ? t('已取消收藏', 'Removed from favourites') : t('已加入收藏', 'Added to favourites'));
  }

  function changeMeal(meal) {
    filter.meal = meal;
    if (meal === 'Snacks' || route().id === 'snacks') {
      history.replaceState(history.state, '', meal === 'Snacks' ? '#/recipes/snacks' : '#/recipes');
    }
    for (const button of document.querySelectorAll('[data-action="meal-filter"]')) {
      button.setAttribute('aria-pressed', String(button.dataset.meal === meal));
    }
    renderResults();
  }

  function toggleLanguage(element) {
    const form = main.querySelector('form[data-form]');
    const values = form ? new FormData(form) : [];
    const inCookingMode = main.contains(element);
    state.language = isEnglish() ? 'zh' : 'en';
    themeMenu = false;
    applyLanguage();
    save();
    render();
    const restoredForm = main.querySelector('form[data-form]');
    if (restoredForm && restoredForm.dataset.form === form?.dataset.form) {
      for (const [key, value] of values) {
        const field = restoredForm.elements.namedItem(key);
        if (field) field.value = value;
      }
    }
    (inCookingMode ? main : header).querySelector('.language-toggle')?.focus({ preventScroll: true });
  }

  function action(name, element) {
    switch (name) {
      case 'favorite': updateFavorite(element.dataset.id); return true;
      case 'browse': {
        const catalog = document.querySelector('#catalog');
        catalog.scrollIntoView({ behavior: 'smooth' });
        catalog.focus({ preventScroll: true });
        return true;
      }
      case 'skip-content': main.focus(); return true;
      case 'set-language': toggleLanguage(element); return true;
      case 'theme-menu': {
        themeMenu = !themeMenu;
        renderHeader();
        header.querySelector(themeMenu ? '[data-action="set-theme"][aria-pressed="true"]' : '.theme-toggle')?.focus();
        return true;
      }
      case 'set-theme':
      case 'set-palette':
        if (name === 'set-theme') state.theme = element.dataset.theme;
        else state.palette = element.dataset.palette;
        themeMenu = false;
        setTheme();
        save();
        renderHeader();
        header.querySelector('.theme-toggle')?.focus();
        return true;
      case 'meal-filter': changeMeal(element.dataset.meal); return true;
      case 'clear-filters':
        if (route().id === 'snacks') history.replaceState(history.state, '', '#/recipes');
        Object.assign(filter, { search: '', meal: 'all', appliance: '', time: '' });
        renderHome(false);
        document.querySelector('#recipe-search')?.focus({ preventScroll: true });
        return true;
      case 'clear-prep':
        state.checks[element.dataset.id] = [];
        save();
        renderRecipe(recipe(element.dataset.id));
        return true;
      default: return false;
    }
  }

  function change(element) {
    const { change: kind, id, ingredient } = element.dataset;
    switch (kind) {
      case 'filter-appliance': filter.appliance = element.value; renderResults(); return true;
      case 'filter-time': filter.time = element.value; renderResults(); return true;
      case 'servings':
        state.servings[id] = Number(element.value);
        save();
        renderRecipe(recipe(id));
        main.querySelector('[data-change="servings"]')?.focus({ preventScroll: true });
        return true;
      case 'drink-volume': {
        const entry = recipe(id);
        const volume = Number(element.value);
        if (!entry?.drink?.volumes.some(option => option.ml === volume) || volume === batchVolumeFor(id)) return true;
        state.volumes[id] = volume;
        delete state.cooking[id];
        save();
        renderRecipe(entry);
        main.querySelector('[data-change="drink-volume"]')?.focus({ preventScroll: true });
        return true;
      }
      case 'ingredient-choice':
        state.alternatives[id] ||= {};
        if (element.value) state.alternatives[id][ingredient] = element.value;
        else delete state.alternatives[id][ingredient];
        state.checks[id] = (state.checks[id] || []).filter(key => key !== ingredient);
        save();
        renderRecipe(recipe(id));
        [...main.querySelectorAll('[data-change="ingredient-choice"]')].find(select => select.dataset.ingredient === ingredient)?.focus({ preventScroll: true });
        return true;
      case 'ingredient-check': {
        const checked = new Set(state.checks[id] || []);
        if (element.checked) checked.add(ingredient);
        else checked.delete(ingredient);
        state.checks[id] = [...checked];
        save();
        main.querySelector('#prep-count').textContent = prepProgress(checked.size, recipe(id).ingredients.length);
        main.querySelector('[data-action="clear-prep"]').disabled = !checked.size;
        return true;
      }
      default: return false;
    }
  }

  window.Kitchen = {
    get data() { return data; },
    get safety() { return safety; },
    state, save, render, route, go, toast, esc, icon, amount, recipe, appliesToMeal, appliance, brand,
    ingredientsFor, stepFor, servingsFor, batchVolumeFor, drinkBatchVolumeFor, drinkBatchNote, planDefaults, sourceLinks, t, isEnglish, name, unit, contentText, servingsLabel, languageButton, shoppingLinks,
    recipeInLanguage: (id, lang) => (lang === 'en' ? english.data : originalData).recipes.find(entry => entry.id === id),
  };

  document.addEventListener('click', event => {
    const element = event.target.closest('[data-action]');
    if (themeMenu && !event.target.closest('.header-actions')) {
      themeMenu = false;
      renderHeader();
    }
    if (!element) return;
    const name = element.dataset.action;
    if (action(name, element) || window.KitchenCooking?.onClick(name, element) || window.KitchenTools?.onClick(name, element)) event.preventDefault();
  });

  document.addEventListener('change', event => {
    const element = event.target;
    if (element.dataset.change) change(element) || window.KitchenCooking?.onChange(element) || window.KitchenTools?.onChange(element);
  });

  document.addEventListener('submit', event => {
    const form = event.target;
    if (!form.dataset.form) return;
    event.preventDefault();
    if (!window.KitchenCooking?.onSubmit(form)) window.KitchenTools?.onSubmit(form);
  });

  document.addEventListener('input', event => {
    if (event.target.id === 'recipe-search') {
      filter.search = event.target.value;
      renderResults();
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && themeMenu) {
      themeMenu = false;
      renderHeader();
      header.querySelector('.theme-toggle')?.focus();
    }
  });

  // Remember where each recipe list was left, so closing a recipe returns to the same card.
  const listPages = ['recipes', 'favorites'];
  const scrollKey = 'oxford-kitchen-scroll';
  const listPositions = {};
  let shownPage = route().page;

  const cardFor = id => [...main.querySelectorAll('#recipe-results .card-link')].find(link => link.getAttribute('href') === `#/recipe/${id}`)?.closest('article');

  function rememberList(page, openedId) {
    const card = cardFor(openedId)?.getBoundingClientRect();
    const visible = card && card.bottom > 0 && card.top < window.innerHeight;
    listPositions[page] = { y: window.scrollY, ...(visible ? { id: openedId, top: card.top } : {}) };
  }

  function restoreList(page) {
    const position = listPositions[page];
    if (!position) return window.scrollTo(0, 0);
    // Align the opened card rather than the page offset: the layout may have changed since, e.g. after rotation.
    const card = position.id && cardFor(position.id);
    window.scrollTo(0, card ? window.scrollY + card.getBoundingClientRect().top - position.top : position.y);
  }

  function restoreAfterReload() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(scrollKey));
      if (!saved) return;
      Object.assign(listPositions, saved.lists);
      if (saved.hash === location.hash) window.scrollTo(0, saved.y);
    } catch { /* Storage may be unavailable; start at the top. */ }
  }

  // The page restores its own scroll position, so the browser must not also move it.
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.addEventListener('pagehide', () => {
    try {
      sessionStorage.setItem(scrollKey, JSON.stringify({ hash: location.hash, y: window.scrollY, lists: listPositions }));
    } catch { /* Storage may be unavailable. */ }
  });

  // The logo always leads to the top of the home page.
  header.addEventListener('click', event => {
    if (event.target.closest('.brand')) delete listPositions.recipes;
  });

  window.addEventListener('hashchange', () => {
    const current = route();
    if (listPages.includes(shownPage) && !listPages.includes(current.page)) rememberList(shownPage, current.id);
    const closedRecipe = ['recipe', 'cook'].includes(shownPage) && listPages.includes(current.page);
    shownPage = current.page;
    themeMenu = false;
    render();
    window.KitchenCooking?.sync();
    if (closedRecipe) restoreList(current.page);
    else window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  });

  document.addEventListener('visibilitychange', () => {
    window.KitchenCooking?.sync();
    window.KitchenCooking?.tick();
  });

  if (preference.addEventListener) preference.addEventListener('change', () => { setTheme(); renderHeader(); });
  else preference.addListener(() => { setTheme(); renderHeader(); });
  applyLanguage();
  setTheme();
  render();
  restoreAfterReload();
  window.KitchenCooking?.sync();
  setInterval(() => window.KitchenCooking?.tick(), 250);

  if ('serviceWorker' in navigator && window.isSecureContext && !window.KITCHEN_PREVIEW_IMAGES) {
    window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
  }
})();
