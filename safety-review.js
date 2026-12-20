(() => {
  const poultry = '用干净的食品温度计测量最厚处中心，避开骨头。75°C 持续至少 30 秒是英国食品标准局（FSA）认可的熟透条件之一。倒计时结束时仍需检查。'
  const vegetables = '原文的 800 W 3 分钟、静置 1 分钟适用于部分单份专用蒸汽袋。按手中包装核对袋数、功率、朝向、是否需开孔和静置时间。普通冷冻蔬菜应按包装取出并转入合适容器，煮透后食用。开袋时让热蒸汽远离脸和手。'
  const rice = '即食米饭以当前包装上的功率、时间和开口方式为准。若有未加热的剩余袋装米饭，按开封后的包装要求储存。袋装米饭加热后趁热吃，已经复热过的米饭避免再次加热。新煮的饭如有剩余，应尽快降温，理想为 1 小时内，冷藏后 24 小时内食用，且复热至多一次，须彻底热透。'
  const variedPack = '先按手中产品的空气炸锅说明操作。不同品牌、份量和厚度会影响加热时间。包装未提供空气炸锅用法时，使用包装列出的烹饪方式。'

  window.KITCHEN_SAFETY = {
    sources: [
      {
        id: 'cooking',
        title: 'FSA · Cooking your food',
        url: 'https://www.gov.uk/government/publications/cooking-your-food/cooking-your-food',
      },
      {
        id: 'chilling',
        title: 'FSA · How to chill, freeze and defrost food safely',
        url: 'https://www.gov.uk/government/publications/how-to-chill-freeze-and-defrost-food-safely/how-to-chill-freeze-and-defrost-food-safely',
      },
      {
        id: 'rice',
        title: 'FSA · Home food fact checker',
        url: 'https://www.gov.uk/government/publications/home-food-fact-checker/home-food-fact-checker#rice',
      },
      {
        id: 'listeria',
        title: 'FSA · Listeria and smoked fish',
        url: 'https://www.gov.uk/government/publications/listeria/listeria',
      },
      {
        id: 'steak',
        title: 'FSA · Beef cooking guidance, Annex 5',
        url: 'https://assets.publishing.service.gov.uk/media/69cd04c39b2e6e135502d072/Less_than_thoroughly_cooked_beef_burgers_guidance_for_food_businesses.pdf',
      },
      {
        id: 'steam',
        title: 'Birds Eye · Steamfresh Hearty Farmhouse Mix',
        url: 'https://www.birdseye.co.uk/range/veg/steamfresh-hearty-farmhouse-mix',
      },
      {
        id: 'bites',
        title: 'Tesco · Southern Fried Chicken Bites 500g',
        url: 'https://www.tesco.com/shop/en-GB/products/304795987',
      },
      {
        id: 'lasagne',
        title: 'Tesco · Beef Lasagne 400g',
        url: 'https://www.tesco.com/shop/en-GB/products/303182268',
      },
      {
        id: 'separating',
        title: 'FSA · Avoiding cross-contamination at home',
        url: 'https://www.gov.uk/government/publications/why-avoiding-cross-contamination-is-important/why-avoiding-cross-contamination-is-important',
      },
      {
        id: 'enoki',
        title: 'FSA · Enoki mushrooms risk assessment',
        url: 'https://science.food.gov.uk/article/122719-rapid-risk-assessment-of-the-detection-of-listeria-monocytogenes-in-enoki-mushrooms',
      },
      {
        id: 'electrical-kitchen',
        title: 'Electrical Safety First · Kitchen safety',
        url: 'https://www.electricalsafetyfirst.org.uk/safety-advice/home-and-people/kitchen/',
      },
      {
        id: 'hot-pot',
        title: 'Centre for Food Safety · Food safety in hot pot cooking',
        url: 'https://www.cfs.gov.hk/english/multimedia/multimedia_pub/files/food_safety_in_hotpot_cooking.pdf',
      },
      {
        id: 'mulled-wine-heat',
        title: 'Waitrose · Classic mulled wine',
        url: 'https://www.waitrose.com/ecom/recipe/classic-mulled-wine',
      },
      {
        id: 'mulled-wine-temperature',
        title: 'NEFF UK · Mulled wine recipe',
        url: 'https://www.neff-home.com/uk/en/c/recipe/blteebe6950bb689c61',
      },
      {
        id: 'alcohol-retention',
        title: 'University Hospitals Birmingham NHS · Alcohol in food',
        url: 'https://www.uhb.nhs.uk/media/0ycjyr3v/alcohol-free-foods-and-drinks-liver-unit-pi.pdf',
      },
    ],
    general: [
      {
        title: '包装上的功率、份量和静置时间优先',
        text: '原有空气炸锅和微波炉菜谱按单人份、单篮空气炸锅和 800 W 微波炉编写。买到不同规格或增加份量时，请核对手中包装，按需分批。微波加热请遵守包装上的开口、搅拌和静置步骤。经验时间用于提醒检查熟度。',
        sourceIds: ['cooking'],
      },
      {
        title: '电煮锅 · MAX 水位与安全操作',
        text: '先确认住处允许使用电煮锅。每次先加水或汤再通电。投料及补水后，液面必须低于锅内 MAX 线，沸腾和起泡时也不得越线。食材多时小批煮，先捞出熟食再下下一批。全程留在锅旁，严禁空锅干烧、煎炒及油炸。开玻璃盖时让蒸汽远离脸和手。用毕拨到 OFF 并拔掉插头。',
        sourceIds: ['electrical-kitchen'],
      },
      {
        title: '电煮锅 · 食品包装、经验时间与中心熟度',
        text: '以 High Heat 煮沸或复沸，再视实际沸腾状态用 Low Heat 维持适度沸腾。按包装保存、解冻和煮制冷冻食材。生肉、海鲜和带肉馅食品请分小批煮透，水饺和馄饨要检查馅料中心。用干净的食品温度计测量食材最厚处中心，FSA 给出的熟透条件包括 70°C 持续 2 分钟，或 75°C 持续 30 秒。温度用于检查食物中心。菜谱倒计时仅提醒检查，盛出前务必确认食物已熟透。',
        sourceIds: ['cooking', 'chilling'],
      },
      {
        title: '电煮锅 · 火锅分批、生熟分开与金针菇',
        text: '用不同的夹子和容器处理生食材与熟食材。补水后先煮沸，再小批下料。每次下料后等汤复沸，待这批食材全熟后再捞出食用。金针菇须冷藏并按包装充分煮熟，接触过生金针菇的器具、台面和双手都要洗净。',
        sourceIds: ['hot-pot', 'enoki', 'separating'],
      },
      {
        title: '热红酒 · 加热温度',
        text: '用温度计将酒液控制在约 60–70°C，避免煮沸。热红酒仍含酒精。无酒精版可用标注 0.0% 的红酒或红葡萄汁。',
        sourceIds: ['mulled-wine-heat', 'mulled-wine-temperature', 'alcohol-retention'],
      },
      {
        title: '冷冻蒸汽袋与普通包装',
        text: vegetables,
        sourceIds: ['cooking', 'steam'],
      },
      {
        title: '防止生熟交叉污染',
        text: '生肉和生鱼请密封放在冰箱下层，与即食食品分开。处理生肉、生鱼或生禽后洗手，接触过的刀、砧板和器具应彻底清洗。避免用水冲洗生肉和生禽，防止飞溅污染附近表面。',
        sourceIds: ['chilling', 'separating'],
      },
      {
        title: '冷藏、剩菜与米饭',
        text: '冷藏室维持 0–5°C，冷冻室约 −18°C，并遵守包装储存说明和 Use By 日期。一般剩菜尽快冷却并在 2 小时内冷藏，48 小时内吃完或冷冻，最多复热一次，且要从里到外热透。熟饭的冷藏时间更短，理想为 1 小时内降温冷藏，24 小时内食用。',
        sourceIds: ['chilling', 'cooking', 'rice'],
      },
    ],
    recipes: {
      'salmon-toast': [
        {
          step: 4,
          title: '冷熏三文鱼适用人群',
          text: '原文要求购买标注 Ready to Eat 的烟熏三文鱼。FSA 额外建议孕妇和免疫功能较弱者避免直接食用即食冷熏或腌制鱼，老年人也应留意风险。若选用冷熏鱼，应先单独彻底加热至整片热透冒蒸汽，或改用彻底熟透的鱼排。放在热炒蛋上无法替代这一步。',
          sourceIds: ['listeria'],
        },
      ],
      'chicken-sandwich': [
        {
          step: 1,
          title: '核对鸡米花的具体规格',
          text: '原文的冷冻 180°C、12–14 分钟、中途翻动和出锅后静置 1 分钟，与 Tesco Southern Fried Chicken Bites 500g 产品页一致。Tesco 还要求使用至少 3.8 L 的空气炸锅，把半袋平铺成一层，并在烤到一半时翻动。换成鸡排、其他鸡米花或不同规格，请按手中包装，确认中心熟透。',
          sourceIds: ['bites', 'cooking'],
        },
      ],
      'roasted-salmon': [
        {
          step: 2,
          title: '按鱼排厚度检查熟度',
          text: '原文的 180°C、10–15 分钟是参考值。FSA 建议检查鱼肉中心是否变为不透明并且可用叉子轻易拨开。',
          sourceIds: ['cooking'],
        },
        {
          step: 3,
          title: '确认使用可直接加热的蒸汽内袋',
          text: vegetables,
          sourceIds: ['cooking', 'steam'],
        },
      ],
      'steak-chips': [
        {
          step: 3,
          title: '偏生熟度只适用于完整牛排',
          text: '保留原文的空气炸锅熟度时间表。偏生熟度只适用于未经扎孔、机械嫩化或重组的完整牛排，并且正反面和边缘都必须充分高温煎封。若无法确认所有外表面均已充分受热，或无法确认牛排是完整切块，请彻底做熟。重组、扎孔或机械嫩化的牛排也须彻底做熟。',
          sourceIds: ['cooking', 'steak'],
        },
      ],
      'garlic-chicken': [
        {
          step: 2,
          title: '用温度计复核鸡腿中心',
          text: '保留原文的熟透条件。' + poultry,
          sourceIds: ['cooking'],
        },
        {
          step: 3,
          title: '按即食米饭包装加热',
          text: rice,
          sourceIds: ['cooking', 'rice'],
        },
      ],
      'fish-chips': [
        {
          step: 3,
          title: '冷冻豌豆需按包装煮熟',
          text: '按包装加水和加热，确认豌豆全熟再沥水。FSA 提醒豌豆等冷冻蔬菜可能带有细菌。',
          sourceIds: ['cooking'],
        },
      ],
      'katsu-curry': [
        {
          step: 1,
          title: '确认鸡排或猪排已经熟透',
          text: '用干净的食品温度计测量最厚处，中心达到 75°C 并保持 30 秒。未达温就继续烹饪。',
          sourceIds: ['cooking'],
        },
        {
          step: 2,
          title: '按即食米饭包装加热',
          text: rice,
          sourceIds: ['cooking', 'rice'],
        },
      ],
      'honey-wings': [
        {
          step: 3,
          title: '检查鸡翅熟度，刷蜜时保持器具干净',
          text: '保留原文的熟透条件。' + poultry + '刷蜂蜜时使用干净的刷子和容器，避免让生鸡肉接触过的器具或腌汁接触已烹饪的鸡翅。',
          sourceIds: ['cooking', 'separating'],
        },
      ],
      'beef-lasagne': [
        {
          step: 1,
          title: '原文与 Tesco 当前产品页有出入',
          text: 'Word 记录的旧包装是 800/900 W 先加热 5 分钟并静置 1 分钟，揭膜后再加热 4 分钟并静置 1 分钟。Tesco 当前 Beef Lasagne 400g 产品页列的是先拆外盒并在封膜上扎孔，800/900 W 全功率从冷冻加热 6 分钟，然后揭膜。操作前请核对手中包装和规格。',
          sourceIds: ['lasagne', 'cooking'],
        },
        {
          step: 2,
          title: '揭膜后按功率选择第二段时间',
          text: 'Tesco 当前 Beef Lasagne 400g 产品页列的是揭膜后，800 W 再加热 3 分钟，900 W 再加热 2 分钟，最后静置 1 分钟。实际操作按手中包装，确认中心也彻底热透。',
          sourceIds: ['lasagne', 'cooking'],
        },
        {
          step: 3,
          title: '确认使用可直接加热的蒸汽内袋',
          text: vegetables,
          sourceIds: ['cooking', 'steam'],
        },
      ],
    },
  }
})()
