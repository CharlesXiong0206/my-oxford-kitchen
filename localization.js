(() => {
  'use strict';

  function recipeInEnglish(recipe, copy) {
    if (!copy) return recipe;
    return {
      ...recipe,
      intro: copy.intro || recipe.introEn || recipe.intro,
      timeNote: copy.timeNote ?? recipe.timeNote,
      notes: copy.notes ?? recipe.notes,
      steps: recipe.steps.map((step, index) => {
        const translated = copy.steps?.[index];
        if (!translated) return step;
        const { timers, ...wording } = translated;
        return {
          ...step,
          ...wording,
          timers: step.timers.map((timer, index) => ({
            ...timer, label: timers?.[index] ?? timer.label,
          })),
        };
      }),
      ...(recipe.doneness ? {
        doneness: recipe.doneness.map((row, index) => ({
          ...row, time: copy.donenessTimes?.[index] ?? row.time,
        })),
      } : {}),
    };
  }

  function englishDocuments(data, safety) {
    const recipes = { ...window.KITCHEN_LEGACY_EN, ...window.KITCHEN_POT_EN, ...window.KITCHEN_DRINKS_EN, ...window.KITCHEN_NOODLES_EN, ...window.KITCHEN_SANDWICHES_EN, ...window.KITCHEN_SNACKS_EN };
    const reference = window.KITCHEN_REFERENCE_EN || {};
    const safetyCopy = window.KITCHEN_SAFETY_EN || {};
    const mergeRows = (rows, translations) => rows.map((row, index) => ({
      ...row, ...translations?.[index],
    }));
    return {
      data: {
        ...data,
        recipes: data.recipes.map(recipe => recipeInEnglish(recipe, recipes[recipe.id])),
        sourceIntro: reference.sourceIntro ?? data.sourceIntro,
        condimentsNote: reference.condimentsNote ?? data.condimentsNote,
        parametersNote: reference.parametersNote ?? data.parametersNote,
        storageNote: reference.storageNote ?? data.storageNote,
        drinkShopping: reference.drinkShopping ?? data.drinkShopping,
        weekNotes: reference.weekNotes ?? data.weekNotes,
        condiments: data.condiments.map(row => ({
          ...row, use: reference.condiments?.[row.id] ?? row.use,
        })),
        parameters: data.parameters.map(row => ({
          ...row, ...reference.parameters?.[`${row.appliance}|${row.en}`],
        })),
        storage: mergeRows(data.storage, reference.storage),
        safety: mergeRows(data.safety, reference.safety),
      },
      safety: {
        ...safety,
        general: mergeRows(safety.general, safetyCopy.general),
        recipes: Object.fromEntries(Object.entries(safety.recipes).map(([id, rows]) => [
          id, mergeRows(rows, safetyCopy.recipes?.[id]),
        ])),
      },
    };
  }

  const ingredientWording = new Map(Object.entries({
    '少量': 'A small amount',
    '少许': 'A pinch',
    '适量': 'As needed',
    '按需': 'As needed',
    '可选': 'Optional',
    '或按包装比例': 'or follow the ratios on the packet',
    '视容量减量': 'reduce to suit your pot capacity',
  }));

  const units = {
    个: [''],
    只: [''],
    粒: [''],
    根: [''],
    片: ['slice', 'slices'],
    块: ['piece', 'pieces'],
    张: [''],
    小勺: ['tsp'],
    大勺: ['tbsp'],
    袋: ['bag', 'bags'],
    盒: ['pack', 'packs'],
    瓣: ['clove', 'cloves'],
    包: ['packet', 'packets'],
  };

  function englishUnit(unit, amount) {
    const labels = units[unit];
    return labels ? labels[amount === 1 ? 0 : 1] ?? labels[0] : unit;
  }

  window.KitchenLocalization = { englishDocuments, ingredientWording, englishUnit };
})();
