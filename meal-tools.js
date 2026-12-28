(() => {
  'use strict';

  const weekdays = [
    ['周一', 'Monday'], ['周二', 'Tuesday'], ['周三', 'Wednesday'], ['周四', 'Thursday'],
    ['周五', 'Friday'], ['周六', 'Saturday'], ['周日', 'Sunday'],
  ];
  const meals = ['Brunch', 'Dinner'];
  const groups = {
    protein: ['肉类、鱼类与其他蛋白质', 'Meat, fish & other proteins'],
    dairy: ['蛋奶', 'Eggs & dairy'],
    staple: ['主食', 'Bread, grains & staples'],
    produce: ['蔬菜水果', 'Fruit & vegetables'],
    seasoning: ['调味品', 'Seasonings'],
    other: ['其他', 'Other'],
  };
  const referenceTabs = {
    parameters: ['烹饪参数', 'Cooking times'],
    condiments: ['调味品清单', 'Seasonings'],
    safety: ['食品安全', 'Food safety'],
  };
  const shops = [
    { retailer: 'Joybuy', url: 'https://www.joybuy.co.uk/', items: ['适合买亚洲食材：挂面、粉丝、冷冻水饺和馄饨、肥牛卷、鱼丸、虾滑、响铃卷、年糕、午餐肉、火锅底料、芝麻酱、紫菜和中式调味品。', 'Good for Asian ingredients: wheat and glass noodles, frozen dumplings and wontons, sliced beef rolls, fish balls, shrimp paste, bean curd rolls, rice cakes, luncheon meat, hot pot bases, sesame paste, dried seaweed and Chinese seasonings.'] },
    { retailer: 'Tesco', url: 'https://www.tesco.com/shop/en-GB', items: ['适合买日常生鲜：鸡蛋、牛奶、肉类、虾仁、豆腐、蔬菜水果、面包、芝士和常用调味料。', 'Good for everyday fresh food: eggs, milk, meat, prawns, tofu, fruit and vegetables, bread, cheese and common seasonings.'] },
    { retailer: 'Amazon', url: 'https://www.amazon.co.uk/', items: ['适合补买耐放的食材：黑芝麻、榨菜、炼乳、香料和大包装调味品。', 'Useful for foods that keep well: black sesame seeds, zha cai, condensed milk, spices and larger packs of seasonings.'] },
  ];
  const shoppingUnits = {
    g: ['g', 'gram', 'grams'],
    kg: ['kg', 'kilogram', 'kilograms'],
    ml: ['ml', 'millilitre', 'millilitres'],
    l: ['L', 'litre', 'litres'],
    个: ['item', 'items', 'each', 'count'],
    袋: ['bag', 'bags'],
    片: ['slice', 'slices'],
    块: ['piece', 'pieces'],
    根: ['stick', 'sticks', 'stalk', 'stalks'],
    盒: ['pack', 'packs', 'box', 'boxes'],
    瓣: ['clove', 'cloves'],
    包: ['packet', 'packets'],
    小勺: ['tsp', 'teaspoon', 'teaspoons'],
    大勺: ['tbsp', 'tablespoon', 'tablespoons'],
  };
  let copyFallback = false;
  let selectionOpen = false;

  const app = () => window.Kitchen;
  const escape = (value) => app().esc(value ?? '');
  const t = (zh, en) => app().t(zh, en);
  const isEnglish = () => app().isEnglish();
  const name = (item) => app().name(item);
  const shopping = () => app().state.shopping;
  const nameField = () => isEnglish() ? 'en' : 'zh';
  const portions = (value) => Math.min(4, Math.max(1, Math.trunc(Number(value) || 1)));
  const selected = (condition) => condition ? ' selected' : '';
  const checked = (condition) => condition ? ' checked' : '';
  const pressed = (condition) => condition ? 'true' : 'false';

  function changeSaved(message) {
    app().save();
    app().render();
    if (message) app().toast(message);
  }

  function portionOptions(value) {
    return [1, 2, 3, 4].map((count) => `<option value="${count}"${selected(value === count)}>${app().servingsLabel(count)}</option>`).join('');
  }

  function drinkVolume(recipe, value) {
    return recipe.drink.volumes.find(({ ml }) => ml === Number(value))?.ml ?? app().batchVolumeFor(recipe.id);
  }

  function renderPlan() {
    const { data, state } = app();
    const days = weekdays.map(([zh, en], index) => {
      const day = state.plan[index] ?? data.defaultPlan[index];
      const dayLabel = t(zh, en);
      return `<article class="surface day-card">
        <div class="day-heading"><h2>${dayLabel}</h2>${isEnglish() ? '' : `<span lang="en">${en}</span>`}</div>
        ${meals.map((meal) => {
          const slotRecipe = app().recipe(day[meal]);
          const options = data.recipes.filter((recipe) => app().appliesToMeal(recipe, meal)).map((recipe) => `
            <option value="${escape(recipe.id)}"${selected(recipe.id === day[meal])}>${escape(name(recipe))}</option>`).join('');
          return `<div class="meal-slot">
            <div class="meal-label"><span lang="en">${meal}</span>${slotRecipe ? `<a href="#/recipe/${escape(slotRecipe.id)}" aria-label="${t('查看', 'View ')}${escape(name(slotRecipe))}">${t('查看菜谱', 'View recipe')}</a>` : ''}</div>
            <div class="meal-select">
              <select data-change="plan-recipe" data-day="${index}" data-meal="${meal}" aria-label="${dayLabel} ${meal} ${t('菜谱', 'recipe')}">${!slotRecipe ? `<option value="">${t('选择菜谱', 'Choose a recipe')}</option>` : ''}${options}</select>
              <select class="meal-servings" data-change="plan-servings" data-day="${index}" data-meal="${meal}" aria-label="${dayLabel} ${meal} ${t('人数', 'servings')}">${portionOptions(portions(day[`${meal}Servings`]))}</select>
            </div>
          </div>`;
        }).join('')}
      </article>`;
    }).join('');
    return `<section class="page-wrap">
      <header class="page-heading">
        ${isEnglish() ? '' : '<p class="eyebrow" lang="en">MEAL PLAN</p>'}<h1>${t('一周饮食计划', 'Weekly meal plan')}</h1>
        <p>${t('每天可更换 Brunch、Dinner 和用餐人数。更改自动保存在当前浏览器。', 'Choose your brunch, dinner and servings for each day. Changes are saved in this browser.')}</p>
      </header>
      <div class="page-tools">
        <button type="button" class="primary-button" data-action="plan-groceries">${t('生成本周购物清单', 'Make this week’s shopping list')}</button>
        <button type="button" class="secondary-button" data-action="plan-mixed">${t('应用中西混合计划', 'Use the Chinese–Western menu')}</button>
        <button type="button" class="secondary-button" data-action="plan-reset">${t('恢复默认计划', 'Restore default plan')}</button>
      </div>
      <div class="plan-grid">${days}</div>
      <section class="surface plan-notes"><h2>${t('预算与安排', 'Budget and planning')}</h2>${data.weekNotes.map((note) => `<p>${escape(note)}</p>`).join('')}</section>
    </section>`;
  }

  function recipeCounts() {
    const { state } = app();
    if (Array.isArray(shopping().selected)) return shopping().selected;
    return state.plan.flatMap((day) => meals.map((meal) => ({
      id: day[meal],
      servings: portions(day[`${meal}Servings`]),
    })));
  }

  function normalizedName(value) {
    return String(value ?? '').normalize('NFKC').toLowerCase().trim().replace(/\s+/g, ' ');
  }

  function canonicalUnit(value, match) {
    const entered = normalizedName(value);
    if (!entered) return '';
    const matchUnit = match?.unit || '';
    if (matchUnit && [matchUnit, app().unit(matchUnit, 1), app().unit(matchUnit, 2)].some((unit) => normalizedName(unit) === entered)) return matchUnit;
    return Object.entries(shoppingUnits).find(([, labels]) => labels.some((label) => normalizedName(label) === entered))?.[0] ?? entered;
  }

  function ranges(amount) {
    return typeof amount === 'number' ? [amount, amount] : Array.isArray(amount) ? amount : null;
  }

  function listIngredients() {
    const settings = shopping();
    const rows = new Map();
    function add(ingredient, count, customId, recipeId) {
      if (!customId && (ingredient.shopping === false || (ingredient.optional && !settings.includeOptional))) return;
      if (ingredient.components?.length) {
        ingredient.components.forEach((part) => add({ ...ingredient, ...part, components: null }, count, customId, recipeId));
        return;
      }
      const key = `${ingredient.id}|${ingredient.unit || ''}`;
      if (!rows.has(key)) {
        rows.set(key, {
          key, id: ingredient.id, zh: ingredient.zh, en: ingredient.en, unit: ingredient.unit || '', category: ingredient.category,
          min: 0, max: 0, hasAmount: false, approx: null, notes: new Set(), customIds: new Set(), links: '',
        });
      }
      const row = rows.get(key);
      if (customId) row.customIds.add(customId);
      row.links ||= app().shoppingLinks(ingredient, recipeId);
      const interval = ranges(ingredient.amount);
      if (interval) {
        row.min += interval[0] * count;
        row.max += interval[1] * count;
        row.hasAmount = true;
      } else {
        row.notes.add(app().contentText(ingredient.original || ingredient.note || (ingredient.optional ? '可选' : '适量')));
      }
      const approx = ingredient.approx;
      if (approx && (!row.approx || row.approx.unit === approx.unit)) {
        row.approx = { unit: approx.unit, amount: (row.approx?.amount ?? 0) + approx.amount * count };
      }
    }
    recipeCounts().forEach(({ id, servings, volume }) => {
      const recipe = app().recipe(id);
      if (!recipe) return;
      const amount = recipe.drink ? drinkVolume(recipe, volume) : undefined;
      const count = recipe.drink ? 1 : portions(servings);
      app().ingredientsFor(recipe, amount).forEach((ingredient) => add(ingredient, count, undefined, id));
    });
    settings.custom.forEach((ingredient) => add(ingredient, 1, ingredient.customId));
    return [...rows.values()];
  }

  function shoppingRows() {
    const rows = listIngredients();
    const honey = rows.filter((row) => row.id === 'honey');
    if (honey.length < 2) return rows;
    // Retain each unit key for saved flags.
    return rows.flatMap((row) => {
      if (row === honey[0]) return [{ ...row, measures: honey, customIds: new Set(honey.flatMap((part) => [...part.customIds])) }];
      return row.id === 'honey' ? [] : [row];
    });
  }

  function shoppingFlag(row) {
    const { flags } = shopping();
    const flag = flags[row.key];
    return row.measures?.some((part) => flags[part.key] !== flag) ? undefined : flag;
  }

  function setShoppingFlag(row, flag, active) {
    const { flags } = shopping();
    for (const part of row.measures ?? [row]) {
      if (active) flags[part.key] = flag;
      else delete flags[part.key];
    }
  }

  function splitAtHome(rows) {
    const atHome = rows.filter((row) => shoppingFlag(row) === 'pantry');
    return [rows.filter((row) => !atHome.includes(row)), atHome];
  }

  function displayQuantity(row) {
    if (row.measures) return row.measures.map(displayQuantity).join(' + ');
    const formatter = new Intl.NumberFormat(t('zh-CN', 'en-GB'), { maximumFractionDigits: 3 });
    const asNumber = (value) => formatter.format(value);
    const parts = [];
    if (row.hasAmount) {
      const quantity = row.min === row.max ? asNumber(row.min) : `${asNumber(row.min)}–${asNumber(row.max)}`;
      parts.push([quantity, app().unit(row.unit, row.min === row.max ? row.min : 2)].filter(Boolean).join(' '));
    }
    if (row.approx) parts.push([t('约', 'about'), asNumber(row.approx.amount), app().unit(row.approx.unit, row.approx.amount)].filter(Boolean).join(' '));
    parts.push(...row.notes);
    return parts.join(' · ');
  }

  function renderShoppingRow(row) {
    const flag = shoppingFlag(row);
    const item = escape(name(row));
    const key = escape(row.key);
    return `<li class="shopping-row${flag === 'bought' ? ' is-bought' : ''}${flag === 'pantry' ? ' is-in-pantry' : ''}">
      <label class="shopping-row-label">
        <input type="checkbox" data-change="shopping-bought" data-key="${key}"${checked(flag === 'bought')} aria-label="${t(`${item}已购买`, `Mark ${item} as bought`)}">
        <span><strong>${item}</strong>${!isEnglish() && row.en && row.en !== row.zh ? `<small lang="en">${escape(row.en)}</small>` : ''}</span>
      </label>
      <span class="shopping-quantity">${escape(displayQuantity(row))}</span>
      <div class="shopping-actions">
        ${row.customIds.size ? `<button type="button" class="text-button" data-action="shopping-delete" data-key="${key}" aria-label="${t(`删除手动添加的${item}`, `Delete the ${item} you added`)}">${t('删除', 'Delete')}</button>` : ''}
        <button type="button" class="status-pill" data-action="shopping-pantry" data-key="${key}" aria-label="${t(`${flag === 'pantry' ? '取消' : '标记'}${item}家中已有`, flag === 'pantry' ? `Unmark ${item} as already at home` : `Mark ${item} as already at home`)}" aria-pressed="${pressed(flag === 'pantry')}">${t('家中已有', 'At home')}</button>
      </div>
      ${row.links ? `<div class="shopping-links">${row.links}</div>` : ''}
    </li>`;
  }

  function renderShoppingQuantity(recipe, entry) {
    const id = escape(recipe.id);
    const label = escape(name(recipe));
    if (!recipe.drink) return `<select data-change="shopping-portions" data-recipe="${id}" aria-label="${label}${t('人数', ' servings')}">${portionOptions(portions(entry.servings))}</select>`;
    const volume = drinkVolume(recipe, entry.volume);
    const options = recipe.drink.volumes.map(({ ml, label }) => `<option value="${ml}"${selected(ml === volume)} title="${escape(name(label))}">${ml} mL</option>`).join('');
    return `<select data-change="shopping-volume" data-recipe="${id}" aria-label="${label}${t('制作容量', ' batch volume')}">${options}</select>`;
  }

  function newSelection(recipe) {
    return recipe.drink ? { id: recipe.id, volume: app().batchVolumeFor(recipe.id) } : { id: recipe.id, servings: 1 };
  }

  function renderSelection() {
    const recipes = app().data.recipes;
    const entries = shopping().selected ?? [];
    return `<details class="surface shopping-selection"${selectionOpen ? ' open' : ''}>
      <summary>${t(`选择菜谱（已选 ${entries.length} 道）`, `Choose recipes (${entries.length} selected)`)}</summary>
      <div class="selection-tools">
        <button type="button" class="secondary-button" data-action="shopping-select-all"${entries.length === recipes.length ? ' disabled' : ''}>${t('全选', 'Select all')}</button>
        <button type="button" class="secondary-button" data-action="shopping-select-none"${entries.length ? '' : ' disabled'}>${t('全不选', 'Clear all')}</button>
      </div>
      <div class="selection-grid">${recipes.map((recipe) => {
        const entry = entries.find((item) => item.id === recipe.id);
        const id = escape(recipe.id);
        return `<div class="selection-item">
          <label><input type="checkbox" data-change="shopping-selection" data-recipe="${id}"${checked(entry)}><span>${escape(name(recipe))}</span></label>
          ${entry ? renderShoppingQuantity(recipe, entry) : ''}
        </div>`;
      }).join('')}</div>
    </details>`;
  }

  function renderManualForm() {
    const zhField = `<label>${t('中文名', 'Chinese name')}<input name="zh" autocomplete="off" maxlength="80" placeholder="${t('如 洋葱', 'e.g. 洋葱')}"></label>`;
    const enField = `<label>${t('英文名', 'English name')}<input name="en" autocomplete="off" maxlength="80" placeholder="e.g. Onion"></label>`;
    const units = Object.entries(shoppingUnits).map(([key, [label]]) => t(key === 'l' ? 'L' : key, label));
    return `<form class="surface shop-form" data-form="shopping-add">
      <h2>${t('添加食材', 'Add an ingredient')}</h2>
      <p>${t('填入中文或英文名称，至少填写一项。', 'Enter a name in English, Chinese or both.')}</p>
      ${t(zhField + enField, enField + zhField)}
      <div class="shop-form-quantity">
        <label>${t('用量', 'Quantity')}<input name="amount" maxlength="32" placeholder="${t('如 2 或 150–200', 'e.g. 2 or 150–200')}"></label>
        <label>${t('单位', 'Unit')}<input name="unit" list="shopping-units" autocomplete="off" maxlength="16" placeholder="${t('如 个 或 g', 'e.g. item or g')}"></label>
        <datalist id="shopping-units">${units.map((unit) => `<option value="${unit}"></option>`).join('')}</datalist>
      </div>
      <label>${t('分类', 'Category')}<select name="category"><option value="">${t('自动匹配', 'Match automatically')}</option>${Object.entries(groups).map(([key, labels]) => `<option value="${key}">${t(...labels)}</option>`).join('')}</select></label>
      <button type="submit" class="secondary-button">${t('添加到清单', 'Add to list')}</button>
      <p data-form-status class="form-status" role="status"></p>
    </form>`;
  }

  function renderShopping() {
    const settings = shopping();
    const usePlan = settings.selected === null;
    const rows = shoppingRows();
    const [needed, atHome] = splitAtHome(rows);
    const outstanding = rows.filter((row) => !shoppingFlag(row)).length;
    const drinkShopping = !usePlan && settings.selected.some(({ id }) => app().recipe(id)?.drink)
      ? app().data.drinkShopping ?? []
      : [];
    return `<section class="page-wrap">
      <header class="page-heading">${isEnglish() ? '' : '<p class="eyebrow" lang="en">SHOPPING LIST</p>'}<h1>${t('购物清单', 'Shopping list')}</h1>
        <p>${t('同一食材的相同单位会自动合计。量勺以小勺 5 ml、大勺 15 ml 为参考。勾选表示已购买。点“家中已有”，食材会划线并移到清单最下面，再点一次可恢复。', 'Amounts are added together when the ingredient and unit match. A teaspoon is 5 ml and a tablespoon is 15 ml. Tick off what you’ve bought. Items marked “At home” are crossed out and moved to the bottom. Tap again to bring them back.')}</p>
      </header>
      <div class="page-tools shopping-controls">
        <div class="segmented" aria-label="${t('购物清单来源', 'Shopping list source')}" role="group">
          <button type="button" data-action="shopping-mode" data-mode="plan" aria-pressed="${pressed(usePlan)}">${t('本周计划', 'This week’s plan')}</button>
          <button type="button" data-action="shopping-mode" data-mode="selection" aria-pressed="${pressed(!usePlan)}">${t('自选菜谱', 'Choose recipes')}</button>
        </div>
        <label class="option-toggle"><input type="checkbox" data-change="shopping-optional"${checked(settings.includeOptional)}>${t('包含可选食材', 'Include optional ingredients')}</label>
        <button type="button" class="secondary-button shopping-add-shortcut" data-action="shopping-add-focus">${t('添加食材', 'Add ingredient')}</button>
        <button type="button" class="primary-button" data-action="shopping-copy"${rows.length ? '' : ' disabled'}>${t('复制清单', 'Copy list')}</button>
      </div>
      ${usePlan ? '' : renderSelection()}
      ${copyFallback ? `<div class="surface copy-fallback">
        <label for="shopping-copy-text">${t('选中文本后，使用设备的复制功能。', 'Select the text and use your device’s copy command.')}</label>
        <textarea id="shopping-copy-text" rows="7" readonly>${escape(shoppingListText(rows))}</textarea>
        <button type="button" class="secondary-button" data-action="shopping-dismiss-copy">${t('关闭', 'Close')}</button>
      </div>` : ''}
      <div class="shopping-layout shop-grid">
        <div class="shopping-list">
          <p class="shopping-status" role="status">${t(`${rows.length} 项食材 · ${outstanding} 项待买`, `${rows.length} ${rows.length === 1 ? 'item' : 'items'} · ${outstanding} to buy`)}</p>
          ${Object.entries(groups).map(([group, [zh, en]]) => {
            const items = needed.filter((row) => (groups[row.category] ? row.category : 'other') === group);
            return items.length ? `<section class="surface shopping-group"><h2>${t(zh, en)}${isEnglish() ? '' : `<small lang="en">${en}</small>`}</h2><ul>${items.map(renderShoppingRow).join('')}</ul></section>` : '';
          }).join('')}
          ${rows.length ? '' : `<p class="surface empty-state">${t('清单暂时为空。选择菜谱或手动添加食材即可开始。', 'Your list is empty. Choose recipes or add an ingredient to get started.')}</p>`}
          ${atHome.length ? `<section class="surface shopping-group shopping-at-home"><h2>${t('家中已有', 'Already at home')}</h2><ul>${atHome.map(renderShoppingRow).join('')}</ul></section>` : ''}
        </div>
        ${renderManualForm()}
      </div>
      <section class="surface plan-notes">
        <h2>${t('采购渠道参考', 'Where to shop')}</h2>
        <ul class="shop-channels">${shops.map(({ retailer, url, items }) => {
          const drinks = drinkShopping.filter((entry) => entry.retailer === retailer).map((entry) => t(`所选饮品可找${entry.items}。`, `For your chosen drinks: ${entry.items}.`)).join('');
          return `<li><a href="${url}" target="_blank" rel="noopener noreferrer">${retailer}</a><p>${t(...items)}${drinks ? ` ${escape(drinks)}` : ''}</p></li>`;
        }).join('')}</ul>
        <p>${t('商品供应及价格以各平台当前页面为准。', 'Check each shop for current availability and prices.')}</p>
      </section>
    </section>`;
  }

  function safetySources(ids) {
    const sources = app().safety?.sources ?? [];
    const selectedSources = (ids ?? []).map((id) => sources.find((source) => source.id === id)).filter(Boolean);
    return selectedSources.length ? `<ul class="source-links">${selectedSources.map((source) => `<li><a href="${escape(source.url)}" target="_blank" rel="noopener noreferrer">${escape(source.title)}</a></li>`).join('')}</ul>` : '';
  }

  function referenceParameters() {
    const { appliance, data } = app();
    const parameterKinds = {
      package: ['产品包装记录', 'Packet instructions'],
      historical: ['历史包装记录', 'Older packet instructions'],
      reference: ['经验参考', 'Guideline'],
    };
    return `<p>${t('标有“产品包装记录”或“历史包装记录”的条目来自原菜谱写明的具体产品，使用前请核对同款当前包装。', 'Entries marked as packet instructions refer to the specific products named in the original recipes. Check the current instructions on your own packet before cooking.')}</p>
      ${['air', 'micro', 'toast', 'pot', 'pan'].map((id) => {
        const device = appliance[id];
        const items = data.parameters.filter((item) => item.appliance === id);
        return `<section class="surface reference-section"><h2>${escape(name(device))}${isEnglish() ? '' : ` <small lang="en">${escape(device.en)}</small>`}</h2>
          ${id === 'air' ? `<p>${t('用美的 2 L 空气炸锅做葱油拌面时，先烤葱白再加葱绿。按说明书选择适用的锡纸碗或小烤碟，四周留空，避免空碗预热。', 'For spring onion oil noodles in a Midea 2 L air fryer, roast the whites before adding the greens. Choose a foil dish or small baking dish permitted by the manual. Leave space around it and never preheat it empty.')}</p>` : ''}
          ${id === 'air' ? `<p>${t('小食与甜点按一人份分批烤，食材铺一层。蛋奶糊装七八分满，烘焙纸要用食物压住。以下时间是检查提示，冷冻炸鸡和饺子以包装标注的做法及适用容量为准。', 'Cook snacks in single layers, one serving at a time. Fill egg dishes only 70–80% full and weigh parchment down with food. Use the times as reminders to check. Follow packet directions and capacity limits for frozen chicken and dumplings.')}</p>` : ''}
          ${id === 'pot' ? `<div class="table-wrap"><table class="reference-table" aria-label="${t('电煮锅规格', 'Electric cooking pot specifications')}">
            <tbody>${data.potSpecifications.map((spec) => `<tr><th scope="row">${escape(name(spec))}</th><td>${escape(t(spec.value, spec.valueEn ?? spec.value))}</td></tr>`).join('')}</tbody>
          </table></div>
          <p>${escape(data.parametersNote)}</p>
          <p><a href="#/reference/safety">${t('电煮锅安全、清洁与除垢', 'Electric cooking pot safety, cleaning and descaling')}</a></p>` : ''}
          <div class="table-wrap"><table class="reference-table"><thead><tr><th scope="col">${t('食材', 'Ingredient')}</th><th scope="col">${id === 'pot' ? t('煮制条件', 'How to cook') : id === 'pan' ? t('火力', 'Heat') : t('温度或功率', 'Temperature or power')}</th><th scope="col">${t('时间', 'Time')}</th><th scope="col">${t('依据与注意事项', 'Sources and notes')}</th></tr></thead>
          <tbody>${items.map((item) => `<tr><th scope="row">${escape(name(item))}${!isEnglish() && item.en ? `<small lang="en">${escape(item.en)}</small>` : ''}</th><td>${escape(item.setting)}</td><td>${escape(item.time)}</td><td><span class="status-pill ${item.kind === 'reference' ? 'reference-label' : 'package-label'}">${t(...(parameterKinds[item.kind] ?? parameterKinds.reference))}</span>${item.note ? `<p>${escape(item.note)}</p>` : ''}</td></tr>`).join('')}</tbody></table></div>
        </section>`;
      }).join('')}`;
  }

  function referenceCondiments() {
    const { condiments, condimentsNote } = app().data;
    return `<p>${escape(condimentsNote)}</p>
      <section class="surface reference-section"><h2>${t('常用调味品', 'Everyday seasonings')}</h2>
        <div class="table-wrap"><table class="reference-table"><thead><tr><th scope="col">${t('中文名', 'English name')}</th><th scope="col">${t('English', 'Chinese name')}</th><th scope="col">${t('推荐用途', 'Suggested uses')}</th></tr></thead>
        <tbody>${condiments.map((item) => `<tr><th scope="row">${escape(name(item))}${item.priority ? ` <small class="status-pill">${t('优先', 'Core')}</small>` : ''}</th><td lang="${t('en', 'zh-Hans')}">${escape(t(item.en, item.zh))}</td><td>${escape(item.use)}</td></tr>`).join('')}</tbody></table></div>
      </section>`;
  }

  function referenceSafety() {
    const { data, safety } = app();
    return `<section class="surface reference-section"><h2>${t('食材储存', 'Food storage')}</h2><p>${escape(data.storageNote)}</p>
      <div class="table-wrap"><table class="reference-table"><thead><tr><th scope="col">${t('食材', 'Food')}</th><th scope="col">${t('储存方式', 'How to store it')}</th></tr></thead>
      <tbody>${data.storage.map((item) => `<tr><th scope="row">${escape(item.food)}</th><td>${escape(item.method)}</td></tr>`).join('')}</tbody></table></div>
    </section>
    <section class="reference-section"><h2>${t('设备使用提醒', 'Using appliances safely')}</h2><div class="safety-grid">
      ${data.safety.map((item) => `<article class="surface safety-card"><h3>${escape(item.title)}</h3><p>${escape(item.text)}</p></article>`).join('')}
    </div></section>
    ${safety?.general?.length ? `<section class="reference-section"><h2>${t('食品安全核对与依据', 'Food safety advice and sources')}</h2><div class="safety-grid">
      ${safety.general.map((item) => `<article class="surface safety-card"><h3>${escape(item.title)}</h3><p>${escape(item.text)}</p>${safetySources(item.sourceIds)}</article>`).join('')}
    </div></section>` : ''}`;
  }

  function renderReference() {
    const requested = app().route()?.id;
    const tab = Object.prototype.hasOwnProperty.call(referenceTabs, requested) ? requested : 'parameters';
    const section = { parameters: referenceParameters, condiments: referenceCondiments, safety: referenceSafety }[tab];
    return `<section class="page-wrap">
      <header class="page-heading">${isEnglish() ? '' : '<p class="eyebrow" lang="en">KITCHEN GUIDE</p>'}<h1>${t('厨房速查', 'Kitchen guide')}</h1></header>
      <nav class="reference-tabs segmented" aria-label="${t('厨房速查类别', 'Kitchen guide sections')}">
        ${Object.entries(referenceTabs).map(([id, labels]) => `<a href="#/reference/${id}"${tab === id ? ' aria-current="page"' : ''}>${t(...labels)}</a>`).join('')}
      </nav>
      <div class="reference-content">${section()}</div>
    </section>`;
  }

  function shoppingListText(rows) {
    const settings = shopping();
    const title = settings.selected === null
      ? t('本周购物清单', 'This week’s shopping list')
      : t('自选菜谱购物清单', 'Shopping list for selected recipes');
    const flags = { bought: t('[已买]', '[Bought]'), pantry: t('[家中已有]', '[At home]') };
    const [needed, atHome] = splitAtHome(rows);
    const line = (row) => {
      const label = isEnglish() ? name(row) : [row.zh, row.en].filter(Boolean).join(' / ');
      return `${flags[shoppingFlag(row)] || t('[待买]', '[To buy]')} ${label} · ${displayQuantity(row)}`;
    };
    const lines = Object.entries(groups).flatMap(([group, labels]) => {
      const items = needed.filter((row) => (groups[row.category] ? row.category : 'other') === group);
      if (!items.length) return [];
      return ['', t(...labels), ...items.map(line)];
    });
    return [`${name(app().brand)} · ${title}`, ...lines, ...(atHome.length ? ['', t('家中已有', 'Already at home'), ...atHome.map(line)] : [])].join('\n');
  }

  async function copyShoppingList() {
    const text = shoppingListText(shoppingRows());
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard API unavailable');
      await navigator.clipboard.writeText(text);
      app().toast(t('购物清单已复制', 'Shopping list copied.'));
      return;
    } catch {
      const input = document.createElement('textarea');
      input.value = text;
      input.style.position = 'fixed';
      input.style.opacity = '0';
      input.setAttribute('readonly', '');
      document.body.append(input);
      input.select();
      input.setSelectionRange(0, input.value.length);
      let copied = false;
      try { copied = document.execCommand('copy'); } catch { /* Show manual copy controls. */ }
      input.remove();
      if (copied) {
        app().toast(t('购物清单已复制', 'Shopping list copied.'));
        return;
      }
      copyFallback = true;
      app().render();
      const fallback = document.getElementById('shopping-copy-text');
      fallback?.focus();
      fallback?.select();
    }
  }

  function onClick(action, element) {
    const settings = shopping();
    const key = element.dataset.key;
    switch (action) {
      case 'plan-mixed':
        if (window.confirm(t('要将当前一周安排替换为中西混合计划吗？每餐从 1 人份开始。', 'Replace this week’s plan with the Chinese–Western menu? Each meal will start with one serving.'))) {
          app().state.plan = app().data.mixedPlan.map((day) => ({ ...day, BrunchServings: 1, DinnerServings: 1 }));
          changeSaved(t('已应用中西混合一周饮食计划', 'Mixed weekly menu applied.'));
          document.querySelector('[data-action="plan-mixed"]')?.focus({ preventScroll: true });
        }
        return true;
      case 'plan-reset':
        app().state.plan = app().planDefaults();
        changeSaved(t('已恢复默认饮食计划', 'Default meal plan restored.'));
        return true;
      case 'plan-groceries':
        if (settings.selected !== null) settings.lastSelected = settings.selected;
        settings.selected = null;
        app().save();
        app().go('shopping');
        app().toast(t('已按本周计划汇总食材', 'Shopping list updated from this week’s plan.'));
        return true;
      case 'shopping-mode':
        if (element.dataset.mode === 'plan') {
          if (settings.selected === null) return true;
          settings.lastSelected = settings.selected;
          settings.selected = null;
        } else {
          if (settings.selected !== null) return true;
          settings.selected = settings.lastSelected ?? [];
          selectionOpen = true;
        }
        copyFallback = false;
        changeSaved();
        return true;
      case 'shopping-pantry': {
        const row = shoppingRows().find((item) => item.key === key);
        if (!row) return false;
        setShoppingFlag(row, 'pantry', shoppingFlag(row) !== 'pantry');
        changeSaved();
        restoreShoppingFocus(action, key);
        return true;
      }
      case 'shopping-delete': {
        const row = shoppingRows().find((item) => item.key === key);
        if (!row) return true;
        settings.custom = settings.custom.filter((ingredient) => !row.customIds.has(ingredient.customId));
        changeSaved(t('已删除手动添加的食材', 'The ingredient you added was deleted.'));
        return true;
      }
      case 'shopping-select-all':
      case 'shopping-select-none': {
        if (!Array.isArray(settings.selected)) return true;
        const chosen = settings.selected;
        // Keep the portions already set for recipes that stay selected.
        settings.selected = action === 'shopping-select-none' ? [] : app().data.recipes.map((entry) => chosen.find(({ id }) => id === entry.id) ?? newSelection(entry));
        selectionOpen = true;
        changeSaved();
        document.querySelector(`[data-action="shopping-select-${action === 'shopping-select-none' ? 'all' : 'none'}"]`)?.focus({ preventScroll: true });
        return true;
      }
      case 'shopping-add-focus': {
        const form = document.querySelector('[data-form="shopping-add"]');
        form?.scrollIntoView({ block: 'center' });
        form?.elements.namedItem(nameField())?.focus({ preventScroll: true });
        return true;
      }
      case 'shopping-copy':
        copyShoppingList();
        return true;
      case 'shopping-dismiss-copy':
        copyFallback = false;
        app().render();
        return true;
      default:
        return false;
    }
  }

  function restoreShoppingFocus(action, key) {
    const controls = document.querySelectorAll(`[data-action="${action}"], [data-change="${action}"]`);
    [...controls].find((control) => control.dataset.key === key)?.focus({ preventScroll: true });
  }

  function onChange(element) {
    const { change, meal, key, recipe } = element.dataset;
    const settings = shopping();
    const dayIndex = Number(element.dataset.day);
    if (change === 'plan-recipe' || change === 'plan-servings') {
      const day = app().state.plan[dayIndex] ?? { ...app().data.defaultPlan[dayIndex] };
      if (change === 'plan-recipe') day[meal] = element.value;
      else day[`${meal}Servings`] = portions(element.value);
      app().state.plan[dayIndex] = day;
      changeSaved();
      document.querySelector(`[data-change="${change}"][data-day="${dayIndex}"][data-meal="${meal}"]`)?.focus({ preventScroll: true });
      return true;
    }
    switch (change) {
      case 'shopping-bought': {
        const row = shoppingRows().find((item) => item.key === key);
        if (!row) return false;
        setShoppingFlag(row, 'bought', element.checked);
        changeSaved();
        restoreShoppingFocus(change, key);
        return true;
      }
      case 'shopping-optional':
        settings.includeOptional = element.checked;
        changeSaved();
        document.querySelector('[data-change="shopping-optional"]')?.focus({ preventScroll: true });
        return true;
      case 'shopping-selection': {
        if (!Array.isArray(settings.selected)) return false;
        const entry = app().recipe(recipe);
        if (!entry) return false;
        settings.selected = settings.selected.filter((item) => item.id !== recipe);
        if (element.checked) settings.selected.push(newSelection(entry));
        selectionOpen = true;
        changeSaved();
        break;
      }
      case 'shopping-portions': {
        const entry = settings.selected?.find((item) => item.id === recipe);
        if (!entry) return false;
        entry.servings = portions(element.value);
        selectionOpen = true;
        changeSaved();
        break;
      }
      case 'shopping-volume': {
        const entry = settings.selected?.find((item) => item.id === recipe);
        const drink = app().recipe(recipe)?.drink;
        const volume = Number(element.value);
        if (!entry || !drink?.volumes.some(({ ml }) => ml === volume)) return false;
        entry.volume = volume;
        selectionOpen = true;
        changeSaved();
        break;
      }
      default:
        return false;
    }
    [...document.querySelectorAll(`[data-change="${change}"]`)].find((control) => control.dataset.recipe === recipe)?.focus({ preventScroll: true });
    return true;
  }

  function onSubmit(form) {
    if (form.dataset.form !== 'shopping-add') return false;
    const fields = new FormData(form);
    const get = (name) => String(fields.get(name) || '').trim();
    const zh = get('zh');
    const en = get('en');
    const names = [zh, en].filter(Boolean).map(normalizedName);
    const status = form.querySelector('[data-form-status]');
    if (!names.length) {
      status.textContent = t('请填写中文或英文食材名称。', 'Enter an ingredient name in English or Chinese.');
      form.elements.namedItem(nameField())?.focus();
      return true;
    }
    const candidates = app().data.recipes.flatMap((recipe) => recipe.ingredients.flatMap((ingredient) => [
      ingredient, ...(ingredient.components ?? []), ...(ingredient.choices ?? []),
    ])).filter((ingredient) => ingredient.shopping !== false);
    const existing = candidates.find((item) => names.includes(normalizedName(item.zh)) || names.includes(normalizedName(item.en)));
    const matchingManual = shopping().custom.find((item) => names.includes(normalizedName(item.zh)) || names.includes(normalizedName(item.en)));
    const match = existing ?? matchingManual;
    const enteredUnit = get('unit');
    const unit = canonicalUnit(enteredUnit, match);
    const raw = get('amount');
    const values = raw.match(/^(\d+(?:\.\d+)?)(?:\s*[–—\-~至]\s*(\d+(?:\.\d+)?))?$/);
    const start = values ? Number(values[1]) : null;
    const end = values?.[2] ? Number(values[2]) : null;
    if (values && (start <= 0 || !Number.isFinite(start) || (end !== null && (!Number.isFinite(end) || end < start)))) {
      status.textContent = t('用量应大于零，范围的上限应大于或等于下限。', 'Enter a quantity greater than zero. The end of a range must be at least as large as its start.');
      form.elements.amount.focus();
      return true;
    }
    const id = match?.id ?? `manual:${names[0]}`;
    const key = `${id}|${unit}`;
    const amount = end !== null ? [start, end] : start;
    shopping().custom.push({
      customId: window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random()}`,
      id, zh: zh || match?.zh || '', en: en || match?.en || '', amount, unit,
      category: get('category') || match?.category || 'other',
      note: amount === null ? [raw, enteredUnit].filter(Boolean).join(' ') : '',
    });
    if (shopping().flags[key] === 'pantry') delete shopping().flags[key];
    changeSaved(t('已添加到购物清单', 'Added to the shopping list.'));
    document.querySelector(`[data-form="shopping-add"] [name="${nameField()}"]`)?.focus({ preventScroll: true });
    return true;
  }

  window.KitchenTools = {
    render(route) {
      return { plan: renderPlan, shopping: renderShopping, reference: renderReference }[route]?.() ?? '';
    },
    onClick,
    onChange,
    onSubmit,
  };
})();
