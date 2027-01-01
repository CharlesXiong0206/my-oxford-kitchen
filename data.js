(() => {
  "use strict";

  // Initial recipes transcribed from Oxford_Brunch_Dinner_Recipes.docx.
  // Ingredient IDs identify shopping items. Keep the source label in each recipe,
  // even where another recipe gives the same shopping item a shorter label.
  const ingredient = (id, zh, en, amount, unit, category, extra = {}) => ({
    id, zh, en, amount, unit, category, ...extra
  });
  const timer = (label, seconds, maxSeconds) => ({
    label, seconds, ...(maxSeconds === undefined ? {} : { maxSeconds })
  });
  const step = (title, text, ingredients, appliances = [], setting = "", timers = []) => ({
    title, text, ingredients, appliances, setting, timers
  });
  const salt = { id: "salt", zh: "盐", en: "Salt", category: "seasoning" };
  const blackPepper = { id: "black-pepper", zh: "黑胡椒", en: "Black Pepper", category: "seasoning" };
  const egg = () => ingredient("eggs", "鸡蛋", "Eggs", 2, "个", "dairy");
  const saltPepper = note => ingredient("salt-pepper", "盐、黑胡椒", "Salt & Black Pepper", null, "", "seasoning", {
    note, components: [salt, blackPepper]
  });
  const pepper = note => ingredient("black-pepper", "黑胡椒", "Black Pepper", null, "", "seasoning", { note });
  const plainSalt = note => ingredient("salt", "盐", "Salt", null, "", "seasoning", { note });
  const milk = amount => ingredient("milk", "牛奶", "Milk", amount, "ml", "dairy");
  const wholemeal = () => ingredient("wholemeal-bread", "全麦吐司", "Wholemeal Bread", 2, "片", "staple");
  const honey = () => ingredient("honey", "蜂蜜", "Honey", 1, "小勺", "seasoning");
  const oliveOil = amount => ingredient("olive-oil", "橄榄油", "Olive Oil", amount, "小勺", "seasoning");
  const lemon = amount => ingredient("lemon", "柠檬", "Lemon", amount, "个", "produce");
  const frozenVeg = (zh = "混合蔬菜") => ingredient("mixed-vegetables", zh, "Mixed Vegetables", 1, "袋", "produce");
  const garlic = () => ingredient("garlic-granules", "蒜粉", "Garlic Granules", 0.5, "小勺", "seasoning");
  const paprika = () => ingredient("paprika", "红椒粉", "Paprika", 0.5, "小勺", "seasoning");
  const soy = () => ingredient("light-soy-sauce", "生抽", "Light Soy Sauce", 1, "大勺", "seasoning");
  const rice = () => ingredient("microwave-rice", "即食米饭", "Microwave Rice", [150, 250], "g", "staple");

  const water = (amount, note, noteEn) => ingredient("water", "清水", "Water", amount, "ml", "other", { shopping: false, note, noteEn });
  const tomato = () => ingredient("tomato", "番茄", "Tomato", 1, "个", "produce", { approx: { amount: 160, unit: "g" } });
  const beefRolls = () => ingredient("sliced-beef-rolls", "肥牛卷", "Sliced Beef Rolls", 80, "g", "protein");
  const kingPrawns = amount => ingredient("king-prawns", "虾仁", "King Prawns", amount, "g", "protein");
  const tofu = (amount = 60) => ingredient("tofu", "豆腐", "Tofu", amount, "g", "protein");
  const glassNoodles = amount => ingredient("glass-noodles", "龙口粉丝", "Glass Noodles", amount, "g", "staple");
  const fishBalls = amount => ingredient("fish-balls", "鱼丸", "Fish Balls", amount, "g", "protein");
  const instantNoodles = () => ingredient("instant-noodles", "方便面", "Instant Noodles", [60, 75], "g", "staple", {
    note: "干面饼重量",
    noteEn: "dry noodle weight"
  });
  const wheatNoodles = () => ingredient("wheat-noodles", "挂面", "Wheat Noodles", 75, "g", "staple", {
    choices: [instantNoodles()]
  });
  const pakChoi = () => ingredient("pak-choi", "小白菜", "Pak Choi", 50, "g", "produce");
  const enoki = (amount, extra) => ingredient("enoki-mushrooms", "金针菇", "Enoki Mushrooms", amount, "g", "produce", extra);
  const springOnion = () => ingredient("spring-onion", "葱", "Spring Onion", 1, "根", "produce");
  const freshGarlic = () => ingredient("garlic-clove", "蒜", "Garlic", 1, "瓣", "produce");
  const soyTeaspoon = () => ingredient("light-soy-sauce", "生抽", "Light Soy Sauce", 1, "小勺", "seasoning");
  const sesameOil = (amount = 0.5) => ingredient("sesame-oil", "香油", "Sesame Oil", amount, amount === null ? "" : "小勺", "seasoning", { note: amount === null ? "少量" : undefined });
  const whitePepper = () => ingredient("white-pepper", "白胡椒粉", "White Pepper", null, "", "seasoning", { note: "少量" });
  const potTimer = (label, first, last = first) => timer(label, first * 60, last === first ? undefined : last * 60);
  const potStep = (title, text, ingredients, setting, timers = [], safety, sourceIds) => ({
    ...step(title, text, ingredients, ["pot"], setting, timers),
    ...(safety ? { safety } : {}),
    ...(sourceIds ? { sourceIds } : {})
  });

  const recipes = [
    {
      id: "english-breakfast",
      zh: "简易英式早餐",
      en: "English Breakfast",
      meal: "Brunch",
      minutes: [40, 40],
      appliances: ["air", "toast", "micro"],
      intro: "猪肉香肠、培根、薯饼、炒蛋、焗豆和金黄全麦吐司组成的周末早餐。",
      ingredients: [
        egg(),
        ingredient("pork-sausages", "猪肉香肠", "Pork Sausages", 2, "根", "protein"),
        ingredient("bacon", "培根", "Bacon", 2, "片", "protein"),
        ingredient("hash-browns", "薯饼", "Hash Browns", 2, "块", "staple"),
        ingredient("baked-beans", "茄汁焗豆", "Baked Beans", 150, "g", "protein"),
        wholemeal(),
        milk(15),
        saltPepper("少量")
      ],
      steps: [
        step("香肠、薯饼和培根", "空气炸锅预热至 180°C。香肠烤约 12–16 分钟，中途翻面。薯饼按包装说明（通常 12–15 分钟），培根通常 5–8 分钟。空间不足时分批制作，确保肉类完全熟透。", ["pork-sausages", "hash-browns", "bacon"], ["air"], "180°C · 薯饼按包装", [
          timer("香肠", 12 * 60, 16 * 60), timer("薯饼（经验时间）", 12 * 60, 15 * 60), timer("培根", 5 * 60, 8 * 60)
        ]),
        step("微波炉炒蛋", "将鸡蛋打入微波炉专用碗，加牛奶、盐和黑胡椒，充分搅拌。800W 加热 30 秒，取出搅拌，再每次加热 20 秒至完全凝固。", ["eggs", "milk", "salt-pepper"], ["micro"], "800W · 先 30 秒，再每次 20 秒", [
          timer("炒蛋 · 首次加热", 30), timer("炒蛋 · 每次续热", 20)
        ]),
        step("加热焗豆", "将焗豆倒入微波炉专用碗，盖上留有排气口的盖子，约 1–2 分钟，中途搅拌，确保热透。", ["baked-beans"], ["micro"], "800W · 1–2 分钟", [
          timer("茄汁焗豆", 60, 120)
        ]),
        step("吐司并装盘", "面包烤至金黄，取出后可涂少量黄油，与其他食材一起装盘。", ["wholemeal-bread"], ["toast"])
      ],
      notes: ["适合周末食用。平时可省略培根，减少加工肉类及盐分摄入。"]
    },
    {
      id: "salmon-toast",
      zh: "三文鱼牛油果鸡蛋吐司",
      en: "Smoked Salmon & Avocado Toast",
      meal: "Brunch",
      minutes: [10, 10],
      appliances: ["toast", "micro"],
      intro: "金黄酸种吐司上铺牛油果泥、炒蛋和即食烟熏三文鱼，最后挤上柠檬汁。",
      sourcePage: "3",
      ingredients: [
        ingredient("smoked-salmon", "即食烟熏三文鱼", "Smoked Salmon", [60, 80], "g", "protein"),
        ingredient("avocado", "牛油果", "Avocado", 0.5, "个", "produce"),
        egg(),
        ingredient("sourdough-bread", "酸种面包", "Sourdough Bread", 2, "片", "staple"),
        lemon(0.25),
        pepper("少量"),
        plainSalt("少量")
      ],
      steps: [
        step("制作吐司", "酸种面包用烤面包机中档烤至金黄酥脆。", ["sourdough-bread"], ["toast"], "中档"),
        step("牛油果泥", "牛油果去核去皮，用叉子压碎，加入少量柠檬汁、盐和黑胡椒，搅拌均匀。", ["avocado", "lemon", "salt", "black-pepper"]),
        step("制作炒蛋", "鸡蛋打入微波炉专用碗并充分打散，800W 加热 30 秒，取出搅拌，每次继续加热 20 秒至熟透。", ["eggs"], ["micro"], "800W · 先 30 秒，再每次 20 秒", [
          timer("炒蛋 · 首次加热", 30), timer("炒蛋 · 每次续热", 20)
        ]),
        step("组合", "吐司涂牛油果泥，放上炒蛋和即食烟熏三文鱼，撒黑胡椒、挤柠檬汁。", ["sourdough-bread", "avocado", "eggs", "smoked-salmon", "black-pepper", "lemon"])
      ],
      notes: ["购买包装注明 Ready to Eat 的烟熏三文鱼，普通生三文鱼不能直接用于此菜。"]
    },
    {
      id: "yoghurt-bowl",
      zh: "希腊酸奶水果碗与花生酱吐司",
      en: "Greek Yoghurt & Fruit Bowl",
      meal: "Brunch",
      minutes: [5, 5],
      appliances: ["toast"],
      intro: "希腊酸奶搭配梨、香蕉和格兰诺拉麦片，配一份花生酱吐司。",
      sourcePage: "4",
      ingredients: [
        ingredient("greek-yoghurt", "原味希腊酸奶", "Greek Yoghurt", 200, "g", "dairy"),
        ingredient("pear", "梨", "Pear", 1, "个", "produce"),
        ingredient("banana", "香蕉", "Banana", 1, "根", "produce"),
        ingredient("blueberries", "蓝莓", "Blueberries", 30, "g", "produce", { optional: true }),
        ingredient("granola", "格兰诺拉麦片", "Granola", [30, 40], "g", "staple"),
        honey(),
        wholemeal(),
        ingredient("peanut-butter", "花生酱", "Peanut Butter", [15, 20], "g", "seasoning")
      ],
      steps: [
        step("水果碗", "酸奶倒入碗中。梨洗净去核切块，香蕉去皮切片，加入水果和格兰诺拉麦片，淋少许蜂蜜。", ["greek-yoghurt", "pear", "banana", "blueberries", "granola", "honey"]),
        step("花生酱吐司", "面包烤至金黄后取出，均匀涂抹花生酱，也可用果酱替代。", ["wholemeal-bread", "peanut-butter"], ["toast"])
      ],
      notes: ["可利用现有的梨、蜂蜜、花生酱和果酱，搭配牛奶或咖啡。需要更多蛋白质时，可另做两个微波炉炒蛋。"]
    },
    {
      id: "chicken-sandwich",
      zh: "香脆鸡肉三明治",
      en: "Crispy Chicken Sandwich",
      meal: "Brunch",
      minutes: [15, 20],
      appliances: ["air", "toast"],
      intro: "烤吐司夹上香脆鸡肉、生菜、番茄和芝士，加入蛋黄酱调味。",
      sourcePage: "5",
      ingredients: [
        ingredient("breaded-chicken-choice", "冷冻鸡米花或鸡排", "Chicken Bites / Breaded Chicken", 150, "g", "protein", {
          choices: [
            { id: "chicken-bites", zh: "冷冻鸡米花", en: "Chicken Bites", category: "protein" },
            { id: "breaded-chicken-fillet", zh: "裹粉鸡排", en: "Breaded Chicken Fillet", category: "protein" }
          ]
        }),
        ingredient("bread", "吐司", "Bread", [2, 3], "片", "staple"),
        ingredient("lettuce", "生菜", "Lettuce", [2, 3], "片", "produce"),
        ingredient("tomato", "番茄", "Tomato", 0.5, "个", "produce"),
        ingredient("cheese-slices", "芝士片", "Cheese Slices", 1, "片", "dairy"),
        ingredient("mayonnaise", "蛋黄酱", "Mayonnaise", 1, "小勺", "seasoning"),
        ingredient("sweet-chilli-sauce", "甜辣酱", "Sweet Chilli Sauce", null, "", "seasoning", { optional: true, note: "少量" })
      ],
      steps: [
        step("烹饪鸡米花", "按已购 Tesco 产品说明，预热 180°C，冷冻鸡米花直接平铺，烤 12–14 分钟，中途 6–7 分钟翻动。确保鸡肉熟透后静置 1 分钟。", ["breaded-chicken-choice"], ["air"], "原文 Tesco 包装 · 180°C", [
          timer("鸡米花 · 翻动提醒（从开始烤计）", 6 * 60, 7 * 60),
          timer("鸡米花 · 总加热（从开始烤计）", 12 * 60, 14 * 60),
          timer("鸡米花 · 静置", 60)
        ]),
        step("准备面包和蔬菜", "吐司烤至金黄，生菜洗净沥水，番茄洗净切片。", ["bread", "lettuce", "tomato"], ["toast"]),
        step("组合", "依次放入吐司、蛋黄酱、生菜、番茄、芝士和鸡肉，盖上另一片吐司。", ["bread", "mayonnaise", "lettuce", "tomato", "cheese-slices", "breaded-chicken-choice"])
      ],
      notes: ["鸡米花可换成空气炸锅做的鸡胸肉、鸡腿肉或鱼排。喜欢辣味可用甜辣酱或辣味蛋黄酱。"]
    },
    {
      id: "fruit-porridge",
      zh: "热燕麦水果粥",
      en: "Porridge with Fruit",
      meal: "Brunch",
      minutes: [5, 5],
      appliances: ["micro"],
      intro: "微波炉煮燕麦牛奶粥，拌入水果、花生酱、蜂蜜和坚果。",
      sourcePage: "6",
      ingredients: [
        ingredient("porridge-oats", "燕麦片", "Porridge Oats", [50, 60], "g", "staple"),
        milk(250),
        ingredient("banana-or-pear", "香蕉或梨", "Banana / Pear", 1, "个", "produce", {
          choices: [
            { id: "banana", zh: "香蕉", en: "Banana", unit: "根", category: "produce" },
            { id: "pear", zh: "梨", en: "Pear", unit: "个", category: "produce" }
          ]
        }),
        ingredient("peanut-butter", "花生酱", "Peanut Butter", 15, "g", "seasoning"),
        honey(),
        ingredient("mixed-nuts", "混合坚果", "Mixed Nuts", 15, "g", "protein")
      ],
      steps: [
        step("混合", "燕麦倒入较深的微波炉专用大碗，加入牛奶并搅拌。", ["porridge-oats", "milk"]),
        step("加热", "800W 加热 2 分钟，取出搅拌，再加热 30–60 秒，具体按燕麦包装说明调整。", ["porridge-oats", "milk"], ["micro"], "800W · 先 2 分钟，再 30–60 秒", [
          timer("燕麦粥 · 首次加热", 120), timer("燕麦粥 · 续热", 30, 60)
        ]),
        step("装碗", "静置 1 分钟，加入切好的香蕉或梨、花生酱、蜂蜜及坚果，搅拌后食用。", ["banana-or-pear", "peanut-butter", "honey", "mixed-nuts"], [], "静置 1 分钟", [
          timer("燕麦粥 · 静置", 60)
        ])
      ],
      notes: ["深碗可防止沸腾溢出，太浓稠可加少量牛奶。适合英国冬季，也可作为运动前能量补充。"]
    },
    {
      id: "roasted-salmon",
      zh: "烤三文鱼配迷迭香土豆和蔬菜",
      en: "Roasted Salmon with Potatoes",
      meal: "Dinner",
      minutes: [35, 45],
      appliances: ["air", "micro"],
      intro: "空气炸锅烤三文鱼和迷迭香小土豆，搭配蒸蔬菜与鲜柠檬汁。",
      sourcePage: "7",
      ingredients: [
        ingredient("salmon-fillet", "新鲜三文鱼排", "Salmon Fillet", [150, 200], "g", "protein"),
        ingredient("baby-potatoes", "小土豆", "Baby Potatoes", [200, 250], "g", "produce"),
        frozenVeg("冷冻混合蔬菜"),
        oliveOil(2),
        lemon(0.5),
        ingredient("rosemary", "迷迭香", "Rosemary", null, "", "seasoning", { note: "少量" }),
        garlic(),
        saltPepper("适量")
      ],
      steps: [
        step("烤土豆", "小土豆洗净切半，加入橄榄油、盐、黑胡椒、蒜粉和迷迭香。空气炸锅预热 190°C，烤 20–25 分钟，中途摇晃，至内部软熟。", ["baby-potatoes", "olive-oil", "salt-pepper", "garlic-granules", "rosemary"], ["air"], "190°C · 20–25 分钟", [
          timer("小土豆", 20 * 60, 25 * 60)
        ]),
        step("烤三文鱼", "用厨房纸吸干表面水分，涂少许橄榄油、撒盐和黑胡椒。鱼皮朝下放入炸篮，180°C 烤 10–15 分钟，按厚度调整，确保熟透。出锅挤柠檬汁。", ["salmon-fillet", "olive-oil", "salt-pepper", "lemon"], ["air"], "180°C · 10–15 分钟", [
          timer("三文鱼", 10 * 60, 15 * 60)
        ]),
        step("蒸蔬菜", "先核对手中专用蒸汽袋的说明，按包装决定朝向、是否开孔和静置时间。原文记录的单份蒸汽袋为内袋密封、印字朝上，800W 加热 3 分钟，静置 1 分钟后撕开沥水。", ["mixed-vegetables"], ["micro"], "按包装 · 原文参考 800W 加热 3 分钟，静置 1 分钟", [
          timer("蒸汽袋蔬菜 · 加热（核对包装后）", 180), timer("蒸汽袋蔬菜 · 静置（核对包装后）", 60)
        ]),
        step("装盘", "三文鱼、土豆和蔬菜装盘，可加黑胡椒调味。", ["salmon-fillet", "baby-potatoes", "mixed-vegetables", "salt-pepper"])
      ],
      notes: ["适合长期食用，含蛋白质、Omega-3 脂肪酸及膳食纤维。"]
    },
    {
      id: "steak-chips",
      zh: "牛排配薯条和蔬菜",
      en: "Steak, Chips & Vegetables",
      meal: "Dinner",
      minutes: [25, 40],
      appliances: ["air", "micro"],
      intro: "西冷或肋眼牛排搭配金黄薯条与蔬菜，牛排出锅后加黄油静置。",
      sourcePage: "8–9",
      ingredients: [
        ingredient("steak-choice", "西冷或肋眼牛排", "Sirloin / Ribeye Steak", [200, 250], "g", "protein", {
          choices: [
            { id: "sirloin-steak", zh: "西冷牛排", en: "Sirloin Steak", category: "protein" },
            { id: "ribeye-steak", zh: "肋眼牛排", en: "Ribeye Steak", category: "protein" }
          ]
        }),
        ingredient("frozen-chips", "冷冻薯条", "Frozen Fries", [150, 200], "g", "staple"),
        frozenVeg(),
        ingredient("butter", "黄油", "Butter", 10, "g", "dairy"),
        oliveOil(1),
        pepper("适量"),
        ingredient("sea-salt", "海盐", "Sea Salt", null, "", "seasoning", { note: "适量" }),
        ingredient("rosemary", "迷迭香", "Rosemary", null, "", "seasoning", { optional: true })
      ],
      steps: [
        step("薯条", "按包装说明预热，通常 190–200°C 烤 12–20 分钟，中途摇晃，烤好取出。", ["frozen-chips"], ["air"], "190–200°C · 12–20 分钟（经验参考）", [
          timer("薯条", 12 * 60, 20 * 60)
        ]),
        step("处理牛排", "用厨房纸吸干水分，两面涂少量油、撒盐和黑胡椒。空气炸锅预热 200°C。", ["steak-choice", "olive-oil", "sea-salt", "black-pepper"], ["air"], "预热 200°C"),
        {
          ...step("烹饪牛排", "厚约 2–2.5cm 的冷藏完整牛排，中途翻面一次，参考时间见熟度表。实际熟度受厚度、初始温度和设备影响。非全熟完整牛排须确保所有外表面充分受热。重组或机械嫩化牛排必须彻底熟透。", ["steak-choice"], ["air"], "200°C · 厚约 2–2.5cm"),
          doneness: true
        },
        step("静置与配菜", "牛排出锅放黄油，静置 5 分钟，同时微波加热蔬菜。装盘。", ["steak-choice", "butter", "mixed-vegetables"], ["micro"], "牛排静置 5 分钟", [
          timer("牛排 · 静置", 5 * 60)
        ])
      ],
      doneness: [
        { zh: "三分熟", en: "Rare", time: "5–6 分钟", seconds: 300, maxSeconds: 360 },
        { zh: "三至五分熟", en: "Medium Rare", time: "6–8 分钟", seconds: 360, maxSeconds: 480 },
        { zh: "五分熟", en: "Medium", time: "8–10 分钟", seconds: 480, maxSeconds: 600 },
        { zh: "七分熟", en: "Medium Well", time: "10–12 分钟", seconds: 600, maxSeconds: 720 },
        { zh: "全熟", en: "Well Done", time: "12–15 分钟", seconds: 720, maxSeconds: 900 }
      ],
      notes: ["西冷脂肪相对较少，肋眼油脂较丰富。"]
    },
    {
      id: "garlic-chicken",
      zh: "蒜香烤鸡腿配米饭和蔬菜",
      en: "Garlic Chicken Thighs with Rice",
      meal: "Dinner",
      minutes: [25, 35],
      timeNote: "不含腌制",
      appliances: ["air", "micro"],
      intro: "蒜粉、生抽和红椒粉腌过的鸡腿，配即食米饭和混合蔬菜。",
      sourcePage: "10",
      ingredients: [
        ingredient("chicken-thighs", "鸡腿肉", "Chicken Thighs", 2, "块", "protein", {
          original: "2 块，约 300g", approx: { amount: 300, unit: "g" }
        }),
        rice(),
        frozenVeg(),
        soy(),
        garlic(),
        paprika(),
        oliveOil(1),
        pepper("少量")
      ],
      steps: [
        step("腌制", "鸡腿放碗中，加生抽、蒜粉、红椒粉、黑胡椒和油，搅匀，冷藏 15–30 分钟。", ["chicken-thighs", "light-soy-sauce", "garlic-granules", "paprika", "black-pepper", "olive-oil"], [], "冷藏腌制 15–30 分钟", [
          timer("鸡腿 · 冷藏腌制", 15 * 60, 30 * 60)
        ]),
        step("烤鸡腿", "预热 190°C，鸡腿平铺。带骨烤 20–30 分钟，去骨通常更短。中途翻面，到时间后切开最厚处，肉要滚烫冒热气、没有粉色，肉汁清澈。未熟就继续烤。", ["chicken-thighs"], ["air"], "190°C · 带骨 20–30 分钟 · 切开检查熟透", [
          timer("带骨鸡腿", 20 * 60, 30 * 60)
        ]),
        step("加热米饭", "按包装撕开排气口，微波加热（通常 2 分钟），用叉子拨松。", ["microwave-rice"], ["micro"], "按包装 · 通常约 2 分钟", [
          timer("即食米饭（经验时间）", 120)
        ]),
        step("加热蔬菜", "微波加热混合蔬菜，与烤鸡腿及米饭装盘。", ["mixed-vegetables", "chicken-thighs", "microwave-rice"], ["micro"])
      ],
      notes: [
        "性价比较高，可轮换以下腌料风味。",
        "蒜香（蒜粉、黑胡椒、橄榄油）；中式（生抽、蚝油、蒜粉）；孜然（孜然粉、辣椒粉、盐）；蜜汁（生抽、蒜粉、最后几分钟加蜂蜜）；烧烤（BBQ Sauce）。"
      ]
    },
    {
      id: "fish-chips",
      zh: "自制英式炸鱼薯条",
      en: "Fish & Chips",
      meal: "Dinner",
      minutes: [40, 50],
      appliances: ["air", "micro"],
      intro: "香脆裹粉鳕鱼配薯条、青豌豆、塔塔酱和柠檬。",
      ingredients: [
        ingredient("battered-cod", "冷冻裹粉鳕鱼", "Battered Cod Fillets", [1, 2], "块", "protein"),
        ingredient("frozen-chips", "冷冻薯条", "Frozen Chips", 200, "g", "staple"),
        ingredient("frozen-peas", "冷冻青豌豆", "Frozen Peas", [100, 150], "g", "produce"),
        ingredient("tartare-sauce", "塔塔酱", "Tartare Sauce", 1, "大勺", "seasoning"),
        lemon(0.5),
        plainSalt("少量")
      ],
      steps: [
        step("炸鱼", "按手中包装预热空气炸锅，将冷冻裹粉鳕鱼放入炸篮。实做约 20 分钟，从鱼排入锅开始计时。温度、时间和是否翻面以当前包装的空气炸锅说明为准，确认鱼排最厚处已完全热透。", ["battered-cod"], ["air"], "包装优先 · 实做约 20 分钟", [
          timer("冷冻裹粉鳕鱼 · 实做参考", 20 * 60)
        ]),
        step("薯条", "取出鱼，薯条通常 190–200°C 烤 12–20 分钟，中途摇晃，出锅撒少许盐。", ["frozen-chips", "salt"], ["air"], "190–200°C · 12–20 分钟（经验参考）", [
          timer("薯条", 12 * 60, 20 * 60)
        ]),
        step("豌豆", "放入微波炉专用碗，按包装加少量水，盖留排气口的盖子，按说明加热，沥水。", ["frozen-peas"], ["micro"], "按包装"),
        step("装盘", "炸鱼、薯条、豌豆及塔塔酱装盘，鱼肉挤柠檬汁。", ["battered-cod", "frozen-chips", "frozen-peas", "tartare-sauce", "lemon"])
      ],
      notes: ["可以买 Malt Vinegar（麦芽醋），少量淋在薯条上，复刻英国 Pub 风味。"]
    },
    {
      id: "katsu-curry",
      zh: "日式咖喱鸡排／猪排饭",
      en: "Chicken or Pork Katsu Curry Rice",
      aliases: ["咖喱鸡排饭", "咖喱猪排饭", "日式咖喱鸡排饭", "日式咖喱猪排饭", "Chicken Katsu Curry", "Pork Katsu Curry"],
      meal: "Dinner",
      minutes: [20, 25],
      timeNote: "鸡排版",
      appliances: ["air", "micro"],
      intro: "香脆鸡排或自制猪排，配米饭、混合蔬菜和日式咖喱酱。可在食材栏切换鸡排和猪排。",
      photoCaption: { zh: "鸡排版摆盘示意 · AI 生成", en: "Chicken version serving suggestion · AI-generated" },
      sourcePage: "12",
      ingredients: [
        ingredient("breaded-chicken-fillet", "裹粉鸡排", "Breaded Chicken Fillet", [1, 2], "块", "protein", {
          choiceLabel: { zh: "选择鸡排或猪排", en: "Choose chicken or pork" },
          choices: [
            ingredient("pork-katsu", "自制裹粉猪排", "Homemade Pork Katsu", 1, "块", "protein", {
              recipeTime: { minutes: [25, 30] },
              note: "无骨猪里脊排，每块约 130–160 g",
              noteEn: "boneless pork loin steak, about 130–160 g per steak",
              components: [
                ingredient("pork-loin-steak", "无骨猪里脊排", "Boneless Pork Loin Steak", 1, "块", "protein"),
                ingredient("plain-flour", "普通面粉", "Plain Flour", 15, "g", "staple"),
                ingredient("eggs", "鸡蛋", "Eggs", 1, "个", "dairy"),
                ingredient("panko-breadcrumbs", "日式面包糠", "Panko Breadcrumbs", 25, "g", "staple"),
                ingredient("vegetable-oil", "中性食用油", "Neutral Cooking Oil", 1, "小勺", "seasoning")
              ]
            })
          ]
        }),
        rice(),
        ingredient("katsu-curry-sauce", "日式咖喱酱", "Katsu Curry Sauce", [100, 150], "g", "seasoning"),
        frozenVeg(),
        ingredient("sesame-seeds", "白芝麻", "Sesame Seeds", null, "", "seasoning", { optional: true })
      ],
      steps: [
        {
          ...step("烤鸡排", "按手中包装的空气炸锅说明预热和加热。原菜谱参考为 180°C、15–20 分钟，中途翻面。用 2 L 小炸篮时保持单层，有重叠就分批。鸡排完全熟透后切成长条。", ["breaded-chicken-fillet"], ["air"], "按包装 · 原文参考 180°C、15–20 分钟", [
            { ...timer("鸡排（经验时间）", 15 * 60, 20 * 60), ingredient: "breaded-chicken-fillet" },
            { ...timer("猪排 · 翻面", 7 * 60), ingredient: "pork-katsu" },
            { ...timer("猪排 · 检查熟度（从入锅起计）", 14 * 60), ingredient: "pork-katsu" }
          ]),
          choiceVersions: {
            "pork-katsu": {
              title: { zh: "裹粉并空气炸猪排", en: "Bread and air-fry the pork steak" },
              text: {
                zh: "每份用 1 块约 130–160 g 的冷藏无骨猪里脊排，拍至约 1.3 cm 厚。准备约 15 g 普通面粉、1 个打散的鸡蛋、25 g 日式面包糠。猪排依次薄裹面粉、蘸蛋液、压上面包糠，两面合计薄刷约 1 小勺中性油。空气炸锅预热至 180°C。2 L 小炸篮每次放 1 块，约 7 分钟翻面，约 14 分钟时检查熟度。未熟就每次再炸 1–2 分钟并复测。熟后放到干净的砧板上，略静置后切条。",
                en: "For each serving, take one chilled boneless pork loin steak of about 130–160 g and pound it to about 1.3 cm thick. Prepare about 15 g plain flour, one beaten egg and 25 g panko. Coat the pork lightly in flour, dip it in the egg, then press on the panko. Brush both sides with about 1 teaspoon of neutral oil in total. Preheat the air fryer to 180°C. Cook one steak at a time in a 2 L basket. Turn it after about 7 minutes and check doneness at around 14 minutes. If it needs longer, cook in 1–2 minute bursts and check again. Once cooked through, rest briefly on a clean board before slicing."
              },
              setting: { zh: "180°C · 7 分钟翻面 · 总计约 14 分钟时检查", en: "180°C · turn at 7 minutes · check at about 14 minutes total" }
            }
          }
        },
        step("加热米饭和蔬菜", "用微波炉按各自包装加热米饭和混合蔬菜。米饭通常约 2 分钟。蔬菜如需加水，按包装加水，熟透后沥干。", ["microwave-rice", "mixed-vegetables"], ["micro"], "按各自包装 · 米饭通常约 2 分钟", [
          timer("即食米饭（经验时间）", 120)
        ]),
        step("加热咖喱酱", "倒入微波炉专用碗，盖留排气口的盖子，按包装加热，中途搅拌。", ["katsu-curry-sauce"], ["micro"], "按包装"),
        step("装盘", "把切好的鸡排或猪排和加热好的蔬菜放到米饭旁。淋上咖喱酱，喜欢的话撒一点白芝麻。", ["microwave-rice", "mixed-vegetables", "breaded-chicken-fillet", "katsu-curry-sauce", "sesame-seeds"])
      ],
      notes: [
        "现有 Tesco 冷冻鸡米花也可以代替鸡排，制作咖喱鸡米花饭。鸡米花按它自己的包装加热。",
        "猪排版可趁空气炸锅工作的时间准备米饭、配菜和咖喱酱。"
      ]
    },
    {
      id: "honey-wings",
      zh: "蜜汁蒜香鸡翅配烤红薯",
      en: "Honey Garlic Chicken Wings",
      meal: "Dinner",
      minutes: [40, 55],
      timeNote: "不含腌制",
      appliances: ["air", "micro"],
      intro: "蒜香鸡翅在烹饪末段刷上蜂蜜，配烤红薯和混合蔬菜。",
      sourcePage: "13",
      ingredients: [
        ingredient("chicken-wings", "鸡翅", "Chicken Wings", [300, 400], "g", "protein"),
        ingredient("sweet-potato", "红薯", "Sweet Potato", 1, "个", "produce"),
        frozenVeg(),
        honey(),
        soy(),
        garlic(),
        paprika(),
        pepper("少量"),
        oliveOil(2)
      ],
      steps: [
        step("腌制鸡翅", "鸡翅加入生抽、蒜粉、红椒粉和少量油，搅匀，冷藏 15–30 分钟。", ["chicken-wings", "light-soy-sauce", "garlic-granules", "paprika", "olive-oil"], [], "冷藏腌制 15–30 分钟", [
          timer("鸡翅 · 冷藏腌制", 15 * 60, 30 * 60)
        ]),
        step("烤红薯", "洗净切均匀小块，加油、少许盐和黑胡椒。预热 190°C，烤 15–20 分钟，中途翻动，内部软熟后取出。", ["sweet-potato", "olive-oil", "black-pepper"], ["air"], "190°C · 15–20 分钟", [
          timer("红薯", 15 * 60, 20 * 60)
        ]),
        step("烤鸡翅", "平铺炸篮，190°C 烤 20–30 分钟，中途翻面，最后 3 分钟刷少量蜂蜜。切开最厚处，肉要滚烫冒热气、没有粉色，肉汁清澈。未熟就继续烤。", ["chicken-wings", "honey"], ["air"], "190°C · 20–30 分钟 · 切开检查熟透", [
          timer("鸡翅 · 总加热", 20 * 60, 30 * 60), timer("鸡翅 · 刷蜂蜜后的最后一段", 180)
        ]),
        step("配菜", "微波加热混合蔬菜，与红薯和鸡翅装盘。", ["mixed-vegetables", "sweet-potato", "chicken-wings"], ["micro"])
      ],
      notes: ["蜂蜜不要过早加入，以免焦化。使用干净食品刷，接触过生鸡肉的器具应清洗后再使用。"]
    },
    {
      id: "beef-lasagne",
      zh: "牛肉千层面配蒸蔬菜",
      en: "Beef Lasagne & Vegetables",
      meal: "Dinner",
      minutes: [15, 15],
      appliances: ["micro"],
      intro: "微波加热冷冻牛肉千层面，搭配独立蒸汽袋蔬菜。",
      sourcePage: "15",
      ingredients: [
        ingredient("frozen-beef-lasagne", "冷冻牛肉千层面", "Frozen Beef Lasagne", 1, "盒", "protein"),
        frozenVeg("冷冻混合蔬菜"),
        pepper("少量"),
        ingredient("parmesan", "帕玛森奶酪", "Parmesan", null, "", "dairy", { optional: true, note: "少量" })
      ],
      steps: [
        step("第一次加热", "请先依手中产品包装操作。Word 原文记录的旧 Tesco 包装为从冷冻室取出，无需解冻，拆掉外纸盒，保留可微波原装托盘及封膜，800W 或 900W 全功率加热 5 分钟，静置 1 分钟。", ["frozen-beef-lasagne"], ["micro"], "按现包装 · 旧包装数值仅供核对"),
        step("第二次加热", "请依手中产品包装操作。Word 原文记录的旧 Tesco 包装为小心揭掉塑料封膜，再以全功率加热 4 分钟，取出静置 1 分钟，确认内部完全热透。", ["frozen-beef-lasagne"], ["micro"], "按现包装 · 旧包装数值仅供核对"),
        step("蒸蔬菜", "先按手中独立冷冻蒸汽袋包装说明加热。原文参考为 800W 加热 3 分钟，静置 1 分钟，拆袋后搭配千层面。", ["mixed-vegetables", "frozen-beef-lasagne"], ["micro"], "按包装 · 原文参考 800W 3 分钟并静置 1 分钟", [
          timer("蒸汽袋蔬菜 · 加热（原文参考）", 180), timer("蒸汽袋蔬菜 · 静置（原文参考）", 60)
        ])
      ],
      notes: ["Word 原文记录该款旧包装加热共 9 分钟，另需两次各 1 分钟静置。购买时按当前产品包装说明操作。"]
    },
    {
      id: "haidilao-hot-pot",
      zh: "海底捞单人小火锅",
      en: "Haidilao Hot Pot",
      meal: "Dinner",
      lunch: true,
      minutes: [30, 45],
      appliances: ["pot"],
      intro: "在小锅中分批涮煮肥牛、虾滑、鱼丸、豆腐和蔬菜，配龙口粉丝与蘸料。",
      introEn: "A single-serving hot pot with sliced beef, shrimp paste, fish balls, tofu, vegetables and glass noodles.",
      potBatch: {
        zh: "一人份从 500 mL 水起步。先煮鱼丸和豆腐，捞出后将虾滑、金针菇、肥牛、娃娃菜、粉丝、响铃卷分开逐轮煮。每轮约 120 g 食材以内，叶菜或泡发粉丝占空间时再减量。熟了先捞出，多人份重复这些轮次。",
        en: "Start with 500 mL of water for one serving. Cook and lift out the fish balls and tofu first. Then cook shrimp paste, enoki, beef, cabbage, noodles and bean curd rolls in separate rounds. Aim for about 120 g of food or less per round, using less for bulky greens or soaked noodles. Lift out cooked food before the next round and repeat for more servings."
      },
      ingredients: [
        ingredient("hot-pot-base", "火锅底料", "Hot Pot Soup Base", [20, 30], "g", "seasoning", { note: "或按包装比例" }),
        beefRolls(),
        ingredient("hot-pot-shrimp-paste", "虾滑", "Shrimp Paste for Hot Pot", 50, "g", "protein"),
        fishBalls(50),
        tofu(),
        ingredient("baby-chinese-cabbage", "娃娃菜", "Baby Chinese Cabbage", 70, "g", "produce"),
        enoki(40),
        ingredient("fried-bean-curd-rolls", "响铃卷", "Fried Bean Curd Rolls", 1, "个", "protein"),
        glassNoodles(25),
        water(500),
        ingredient("hot-pot-dipping-sauce", "火锅蘸料", "Hot Pot Dipping Sauce", null, "", "seasoning", { note: "适量" })
      ],
      steps: [
        step("洗切配料与泡粉丝", "娃娃菜洗净切段；金针菇去根洗净；豆腐切块，龙口粉丝按包装浸泡。肥牛卷、虾滑和鱼丸按各自包装准备。", ["baby-chinese-cabbage", "enoki-mushrooms", "tofu", "glass-noodles", "sliced-beef-rolls", "hot-pot-shrimp-paste", "fish-balls"], [], "粉丝按包装浸泡 · 冷冻食材按各自包装准备"),
        potStep("烧开汤底", "加入 500 mL 水，按这次实际水量和包装比例加底料。用 High Heat 煮沸并搅匀，转 Low Heat 保持适度沸腾。", ["water", "hot-pot-base"], "High Heat 煮沸 · Low Heat 维持适度沸腾", [], "汤和食材加入后都应低于 MAX，给泡沫留空间。全程看管。"),
        potStep("先煮鱼丸与豆腐", "下 50 g 鱼丸，复沸后参考煮 5–8 分钟。再加 60 g 豆腐，复沸后参考煮 3–5 分钟。按包装和熟透程度调整，煮好用干净餐具捞出。", ["fish-balls", "tofu"], "High Heat 复沸 · Low Heat 维持 · 复沸后计时", [
          potTimer("鱼丸 · 复沸后检查", 5, 8), potTimer("豆腐 · 复沸后检查", 3, 5)
        ], "切开较大鱼丸检查内部完全热透，冷冻产品按手中包装操作。", ["cooking"]),
        potStep("煮虾滑与金针菇", "用勺将虾滑分成小份下锅，复沸后参考煮 3–5 分钟，熟透先捞出。再下金针菇，复沸后参考煮 3–5 分钟并煮透，再捞出。", ["hot-pot-shrimp-paste", "enoki-mushrooms"], "High Heat 复沸 · Low Heat 维持 · 两样先后煮", [
          potTimer("虾滑 · 复沸后检查", 3, 5), potTimer("金针菇 · 复沸后检查", 3, 5)
        ], "虾滑内部要熟透，金针菇须充分煮熟。使用不同夹子与盘子处理生熟食物。", ["cooking", "enoki", "separating"]),
        potStep("分开煮肥牛与娃娃菜", "肥牛展开后逐片下锅，复沸后约 1–2 分钟开始检查，熟透即捞。再下娃娃菜，复沸后煮约 2–4 分钟，煮熟后捞出。", ["sliced-beef-rolls", "baby-chinese-cabbage"], "High Heat 复沸 · Low Heat 维持 · 分开煮", [
          potTimer("肥牛 · 复沸后检查", 1, 2), potTimer("娃娃菜 · 复沸后检查", 2, 4)
        ], "确保整片肥牛熟透，包括卷起的部分。用干净的夹子和盘子盛熟食。", ["cooking", "separating"]),
        potStep("煮粉丝与响铃卷", "捞空锅里的熟食后加入泡好的粉丝。复沸后参考煮 3–5 分钟，具体按包装。捞出粉丝，再按包装涮煮响铃卷。", ["glass-noodles", "fried-bean-curd-rolls"], "High Heat 复沸 · Low Heat 维持 · 包装优先", [
          potTimer("粉丝 · 复沸后检查", 3, 5)
        ]),
        potStep("调蘸料与盛碗", "最后一轮结束后拨到 OFF。取现成蘸料，也可用芝麻酱、生抽和少量温水，或用蒜蓉、香油和葱花，或用生抽、香醋和辣椒油。用干净餐具盛熟食。", ["hot-pot-dipping-sauce"], "OFF 后盛碗 · 蘸料按口味")
      ],
      notes: ["可轮换番茄、猪肚鸡或麻辣底料，用量按各自包装比例。单人煮制可分次使用一包底料。", "汤底盐油偏高，建议少喝汤。小锅分批涮煮，给汤沸腾留足空间。"]
    },
    {
      id: "tomato-beef-noodles",
      zh: "番茄肥牛面",
      en: "Tomato Beef Noodle Soup",
      aliases: ["番茄肥牛方便面", "Tomato Beef Instant Noodle Soup"],
      meal: "Dinner",
      lunch: true,
      minutes: [20, 25],
      appliances: ["pot"],
      intro: "把番茄煮成酸甜汤底，再加入挂面、肥牛和小白菜。",
      introEn: "Wheat noodles, tender beef slices and pak choi in a gently tangy tomato broth.",
      potBatch: {
        zh: "一人份从 450 mL 水起步。先煮面，再捞面煮肥牛和小白菜。加人就按一人份重复。",
        en: "Start with 450 mL of water for one serving. Cook and lift out the noodles before cooking the beef and pak choi. Repeat one serving at a time."
      },
      ingredients: [
        beefRolls(),
        wheatNoodles(),
        tomato(),
        ingredient("tomato-hot-pot-base", "番茄火锅底料", "Tomato Hot Pot Base", [15, 20], "g", "seasoning", { note: "或按包装比例" }),
        pakChoi(),
        enoki(25, { optional: true }),
        soyTeaspoon(),
        springOnion(),
        water(450)
      ],
      steps: [
        step("洗切食材", "番茄洗净切小块，小白菜洗净去根，葱切花。选用金针菇时，去根洗净并掰散。肥牛卷按包装要求准备。", ["tomato", "pak-choi", "spring-onion", "enoki-mushrooms", "sliced-beef-rolls"], [], "冷冻肥牛按包装准备"),
        potStep("煮番茄汤底", "加入 450 mL 水和切块番茄，用 High Heat 煮沸。按实际水量和包装比例加底料，复沸后用 Low Heat 维持适度沸腾，约 5–8 分钟后轻压番茄。", ["water", "tomato", "tomato-hot-pot-base"], "High Heat 煮沸及复沸 · Low Heat 维持", [
          potTimer("番茄汤底", 5, 8)
        ]),
        potStep("煮面与可选金针菇", "如加金针菇，先下锅并煮透。75 g 挂面复沸后按包装煮，通常约 4–8 分钟。也可用 60–75 g 干方便面饼，按它的包装时间煮。包装要求另煮沥水，或用水量使锅内难以留出 MAX 余量时，用容量合适的锅另煮面。把熟面和金针菇用干净夹子捞到碗中。", ["wheat-noodles", "enoki-mushrooms"], "High Heat 复沸 · Low Heat 维持 · 时间按所选面条包装", [
          { ...potTimer("挂面 · 复沸后检查", 4, 8), ingredient: "wheat-noodles" }
        ], "金针菇须彻底煮熟。", ["enoki"]),
        potStep("涮肥牛与小白菜", "捞出面条后，把肥牛展开逐片下锅，复沸并煮透。再加小白菜，复沸后煮约 1–2 分钟至熟。", ["sliced-beef-rolls", "pak-choi"], "High Heat 复沸 · Low Heat 维持 · 肉和菜分次下锅", [
          potTimer("小白菜 · 复沸后检查", 1, 2)
        ], "整片肥牛都应煮透，生肉餐具和盛熟食的餐具分开。", ["cooking", "separating"]),
        potStep("试味与盛碗", "用干净勺子尝汤，按口味加入少许生抽。拨到 OFF，将汤和配料加入面碗，撒葱花。", ["light-soy-sauce", "spring-onion"], "OFF 后盛碗")
      ],
      notes: ["肥牛可换成虾仁、鱼丸或豆腐。更换食材后按各自包装煮透。", "底料本身含盐。换用方便面时可省略调味包，或尝味后少量加入，并相应少放生抽。实际总用时随设备和食材而变。"]
    },
    {
      id: "malatang",
      zh: "自制麻辣烫",
      en: "Malatang",
      aliases: ["Chinese Spicy Hot Pot Bowl"],
      meal: "Dinner",
      lunch: true,
      minutes: [25, 35],
      appliances: ["pot"],
      intro: "鱼丸、虾仁、豆腐、蔬菜和粉丝在麻辣汤底里煮熟，淋上芝麻酱。",
      introEn: "A spicy hot pot bowl with fish balls, prawns, tofu, vegetables and glass noodles, finished with sesame paste.",
      potBatch: {
        zh: "一人份从 500 mL 水起步。土豆、鱼丸和豆腐、虾仁和金针菇、西兰花和粉丝分轮煮。每轮约 120 g 食材以内，食材较蓬松时再减量。熟食先捞入碗中，多人份重复分轮。",
        en: "Start with 500 mL of water for one serving. Cook the potato, fish balls and tofu, prawns and enoki, then broccoli and noodles in separate rounds. Aim for about 120 g of food or less per round, using less for bulky ingredients. Lift each cooked round into the serving bowl and repeat for more servings."
      },
      ingredients: [
        ingredient("spicy-hot-pot-base", "麻辣火锅底料", "Spicy Hot Pot Base", [15, 25], "g", "seasoning", { note: "或按包装比例" }),
        glassNoodles(30),
        fishBalls(60),
        kingPrawns(55),
        tofu(),
        ingredient("baby-potatoes", "小土豆", "Baby Potatoes", 65, "g", "produce"),
        ingredient("broccoli", "西兰花", "Broccoli", 50, "g", "produce"),
        enoki(30),
        ingredient("sesame-paste", "芝麻酱", "Sesame Paste", 1, "大勺", "seasoning"),
        freshGarlic(),
        water(500),
        ingredient("light-soy-sauce", "生抽", "Light Soy Sauce", null, "小勺", "seasoning", { optional: true, note: "少量" })
      ],
      steps: [
        step("切配与泡粉丝", "土豆去皮切 3–5mm 薄片；西兰花洗净切朵；豆腐切块；金针菇去根洗净。粉丝按包装泡发，蒜切末。根据包装准备鱼丸和虾仁。", ["baby-potatoes", "broccoli", "tofu", "enoki-mushrooms", "glass-noodles", "garlic-clove", "fish-balls", "king-prawns"], [], "粉丝按包装泡发 · 冷冻食品按包装准备"),
        potStep("煮麻辣汤底", "加入 500 mL 水，按实际水量和包装比例加麻辣底料。用 High Heat 煮沸并搅匀，转 Low Heat 维持适度沸腾。", ["water", "spicy-hot-pot-base"], "High Heat 煮沸 · Low Heat 维持适度沸腾", [], "每轮下料后汤和食材都应低于 MAX，并预留沸腾空间。"),
        potStep("先煮土豆片", "先下土豆薄片，复沸后约 5 分钟开始检查。煮软后用干净漏勺捞入碗中。", ["baby-potatoes"], "High Heat 复沸 · Low Heat 维持 · 煮软后捞出", [
          potTimer("土豆薄片 · 初次检查", 5)
        ]),
        potStep("煮鱼丸和豆腐", "下鱼丸，按包装将其煮透。豆腐可在鱼丸接近煮好时加入，复沸后煮热。捞出两样后再煮下一轮。", ["fish-balls", "tofu"], "High Heat 复沸 · Low Heat 维持 · 鱼丸按包装", [
          potTimer("鱼丸与豆腐 · 复沸后检查", 5)
        ], "较大的鱼丸切开检查内部完全热透。", ["cooking"]),
        potStep("分轮煮虾仁、金针菇、西兰花和粉丝", "先煮虾仁和金针菇，均煮透后捞入碗中。再煮西兰花和泡发粉丝。粉丝复沸后参考煮 3–5 分钟，具体按包装。锅内拥挤时把西兰花和粉丝再分开。", ["king-prawns", "enoki-mushrooms", "broccoli", "glass-noodles"], "High Heat 每轮复沸 · Low Heat 维持 · 分轮捞出", [
          potTimer("粉丝 · 复沸后检查", 3, 5)
        ], "虾仁煮至中心熟透，金针菇充分煮熟。盛食前一并检查土豆柔软、鱼丸内部热透。", ["cooking", "enoki"]),
        potStep("调芝麻酱与盛碗", "最后一轮熟透后拨到 OFF。用干净勺取少量新烧开的水，分次调开芝麻酱，再加蒜末和可选的少量生抽。碗中加入适量汤底和芝麻酱。", ["sesame-paste", "garlic-clove", "light-soy-sauce"], "OFF 后调味 · 小心热汤和热水")
      ],
      notes: ["腐竹、海带、木耳、午餐肉、莲藕、鹌鹑蛋或韩式年糕可替换等量食材，也可另起一轮煮。", "干货依包装泡发并充分煮熟。可少放加工丸子和底料，多选新鲜蔬菜与肉类。"]
    },
    {
      id: "prawn-wonton-soup",
      zh: "鲜虾馄饨汤",
      en: "Prawn Wonton Soup",
      meal: "Brunch",
      meals: ["Brunch", "Dinner"],
      minutes: [12, 20],
      appliances: ["pot"],
      intro: "鲜虾馄饨和小白菜配紫菜清汤，用葱花、香油和白胡椒提香。",
      introEn: "Prawn wontons and pak choi in a light seaweed broth scented with spring onions and sesame oil.",
      potBatch: {
        zh: "一人份从 500 mL 水起步，配 6–8 个小馄饨（约 120–160 g）。馄饨较大或煮时拥挤就分两轮。捞出馄饨后再煮菜，鸡蛋面也单独一轮煮。",
        en: "Start with 500 mL of water and 6–8 small wontons (about 120–160 g) for one serving. Cook in two rounds if the wontons are large or crowded. Lift them out before cooking the greens, and cook any egg noodles in a separate round."
      },
      ingredients: [
        ingredient("frozen-prawn-wontons", "冷冻鲜虾馄饨", "Frozen Prawn Wontons", [6, 8], "个", "staple"),
        ingredient("dried-seaweed", "紫菜", "Dried Seaweed", [2, 3], "g", "staple"),
        pakChoi(),
        springOnion(),
        soyTeaspoon(),
        sesameOil(),
        whitePepper(),
        ingredient("chicken-stock-cube", "鸡汤块", "Chicken Stock Cube", 0.25, "块", "seasoning", { optional: true }),
        water(500),
        ingredient("egg-noodles", "鸡蛋面", "Egg Noodles", [50, 60], "g", "staple", { optional: true })
      ],
      steps: [
        step("洗切与查看包装", "小白菜洗净，葱切花。核对馄饨包装是要求冷冻直接下锅还是先解冻，查看紫菜是否需要提前处理。", ["pak-choi", "spring-onion", "frozen-prawn-wontons", "dried-seaweed"], [], "冷冻馄饨和紫菜按包装准备"),
        potStep("烧开清汤", "加 500 mL 水和按包装配比使用的可选鸡汤块。用 High Heat 煮沸并搅匀，转 Low Heat 来维持适度沸腾。", ["water", "chicken-stock-cube"], "High Heat 煮沸 · Low Heat 维持 · 预留下馄饨空间"),
        potStep("煮馄饨", "按包装要求下馄饨，用勺轻推防粘。小馄饨可先下 6 个，空间有余再加到 8 个，较大的分两轮。复沸后按包装煮，参考约 5–8 分钟。熟透后捞入碗中。", ["frozen-prawn-wontons"], "High Heat 复沸 · Low Heat 维持 · 包装优先", [
          potTimer("馄饨 · 复沸后检查", 5, 8)
        ], "切开一只较大的馄饨检查内部，确认虾肉或肉馅完全熟透。", ["cooking"]),
        potStep("煮小白菜与紫菜", "捞出馄饨，再加洗净的小白菜，复沸后煮约 1–2 分钟。紫菜按包装要求加入煮制。", ["pak-choi", "dried-seaweed"], "High Heat 复沸 · Low Heat 维持 · 紫菜按包装", [
          potTimer("小白菜 · 复沸后检查", 1, 2)
        ]),
        potStep("调味与盛碗", "如做云吞面，把白菜和紫菜先捞出，再按包装单独煮 50–60 g 鸡蛋面。拨到 OFF，加生抽、白胡椒和少量香油，将汤和配料合到碗里，撒葱花。", ["light-soy-sauce", "white-pepper", "sesame-oil", "spring-onion", "egg-noodles"], "鸡蛋面单独煮 · OFF 后调味")
      ],
      notes: ["可加 50–60 g 鸡蛋面做鲜虾云吞面。先捞出馄饨和蔬菜，再按包装煮面。"]
    },
    {
      id: "boiled-dumplings",
      zh: "中式水煮饺子",
      en: "Chinese Boiled Dumplings",
      meal: "Brunch",
      meals: ["Brunch", "Dinner"],
      minutes: [20, 30],
      appliances: ["pot"],
      intro: "水煮饺子配生抽、香醋和蒜末蘸汁，也可加一份青菜。",
      introEn: "Juicy boiled dumplings with a soy, black vinegar and garlic dip and optional greens.",
      potBatch: {
        zh: "一人份从 550 mL 水起步，备 8–10 个小饺子，每轮下 4–5 个。较大的饺子从每轮 2–3 个起，熟后捞出再煮下一轮。青菜另烫。",
        en: "Start with 550 mL of water and 8–10 small dumplings for one serving. Cook 4–5 small dumplings per round, or start with 2–3 if they are large. Lift out the cooked dumplings before the next round. Blanch greens afterwards."
      },
      ingredients: [
        ingredient("frozen-dumplings", "冷冻水饺", "Frozen Dumplings", [8, 10], "个", "staple"),
        soy(),
        ingredient("chinese-black-vinegar", "香醋", "Chinese Black Vinegar", 1, "大勺", "seasoning"),
        ingredient("chilli-oil", "辣椒油", "Chilli Oil", 0.5, "小勺", "seasoning"),
        sesameOil(null),
        freshGarlic(),
        ingredient("green-vegetables", "青菜", "Green Vegetables", 50, "g", "produce", { optional: true }),
        water(550)
      ],
      steps: [
        potStep("烧开水", "先查看饺子包装。用 High Heat 将 550 mL 水煮沸，预留放饺子及起泡的空间。", ["water"], "High Heat 煮沸 · 预留沸腾空间", [], "饺子与水的总液面始终低于 MAX。若包装要求的水量无法在 MAX 以下容纳食材和泡沫，改用容量合适的锅。"),
        potStep("分批煮饺子", "每轮逐个下 4–5 个小饺子，较大饺子先下 2–3 个，用勺轻推防粘。复沸后按包装煮，参考约 6–10 分钟。熟后捞出，再煮下一轮。", ["frozen-dumplings"], "High Heat 每轮复沸 · Low Heat 维持 · 包装优先", [
          potTimer("水饺 · 复沸后检查", 6, 10)
        ], "饺子浮起后仍需确认馅料完全熟透。", ["cooking"]),
        step("调蘸汁", "蒜切末，在小碗内混合生抽、香醋、辣椒油、几滴香油和蒜末。", ["light-soy-sauce", "chinese-black-vinegar", "chilli-oil", "sesame-oil", "garlic-clove"], [], "调匀即可"),
        potStep("沥水盛盘，可配青菜", "用干净漏勺捞出饺子，沥水盛盘。可选青菜单独下锅，复沸后煮熟捞出。最后拨到 OFF，配蘸汁。", ["frozen-dumplings", "green-vegetables"], "熟饺子先捞出 · 青菜单独烫熟 · OFF 后盛盘")
      ],
      notes: ["猪肉白菜、猪肉韭菜、鲜虾或鸡肉蔬菜馅都可以。数量和时间按饺子大小及包装调整。"]
    },
    {
      id: "prawn-udon",
      zh: "日式鲜虾乌冬面",
      en: "Japanese Prawn Udon Noodle Soup",
      meal: "Dinner",
      lunch: true,
      minutes: [20, 25],
      appliances: ["pot"],
      intro: "味噌香菇汤里煮乌冬面，加入鲜虾、鸡蛋、小白菜与葱花。",
      introEn: "Udon noodles with prawns, egg, shiitake and pak choi in a miso broth.",
      potBatch: {
        zh: "一人份从共 450 mL 水或高汤起步。先煮香菇和乌冬，把面捞入碗中，再煮虾仁、鸡蛋和小白菜。多人份按一人份重复。",
        en: "Start with 450 mL total water or stock for one serving. Cook the mushrooms and udon first. Lift the noodles into a bowl before cooking the prawns, egg and pak choi. Repeat one serving at a time."
      },
      ingredients: [
        ingredient("udon-noodles", "预熟乌冬面", "Precooked Udon Noodles", 160, "g", "staple"),
        kingPrawns(90),
        ingredient("eggs", "鸡蛋", "Egg", 1, "个", "dairy"),
        ingredient("shiitake-mushrooms", "香菇", "Shiitake Mushrooms", 35, "g", "produce"),
        pakChoi(),
        ingredient("miso-paste", "日式味噌", "Miso Paste", 1, "大勺", "seasoning"),
        ingredient("dashi-stock", "日式高汤", "Dashi Stock", null, "", "seasoning", { optional: true, note: "适量" }),
        soyTeaspoon(),
        springOnion(),
        water(450, "含可选高汤", "including any stock")
      ],
      steps: [
        step("洗切食材与准备虾仁", "香菇洗净切片；小白菜洗净；虾仁按包装要求解冻或直接烹饪；葱切花。", ["shiitake-mushrooms", "pak-choi", "king-prawns", "spring-onion"], [], "按虾仁包装判断是否需要解冻"),
        potStep("煮香菇汤", "量取共 450 mL 水或高汤，用 High Heat 煮沸。加入香菇，复沸后转 Low Heat 维持适度沸腾，参考煮 3–5 分钟，再加少许生抽。", ["water", "dashi-stock", "shiitake-mushrooms", "light-soy-sauce"], "High Heat 煮沸及复沸 · Low Heat 维持", [
          potTimer("香菇 · 复沸后检查", 3, 5)
        ]),
        potStep("分开煮乌冬与虾仁", "按包装煮预熟乌冬，用干净夹子把熟面捞入碗中。再下虾仁，复沸后煮至中心熟透，捞入碗中。", ["udon-noodles", "king-prawns"], "High Heat 复沸 · Low Heat 维持 · 先捞面再煮虾", [], "虾仁中心应完全熟透。处理生虾和盛熟食的用具分开。", ["cooking", "separating"]),
        potStep("煮蛋与小白菜", "鸡蛋在小碗里打散，倒入适度沸腾的汤中。待蛋花完全凝固后加小白菜，复沸后约煮 1–2 分钟至熟。", ["eggs", "pak-choi"], "Low Heat 维持适度沸腾 · 加菜后 High Heat 复沸", [
          potTimer("小白菜 · 复沸后检查", 1, 2)
        ], "确保蛋花全部凝固。"),
        potStep("化开味噌与盛碗", "拨到 OFF，取少量热汤在小碗里化开味噌。将味噌拌回汤中，把汤和配料加入面碗，撒上葱花。", ["miso-paste", "spring-onion"], "OFF · 味噌用热汤化开")
      ],
      notes: ["味噌最后加入，长时间沸腾会影响香气。", "可另配一份空气炸锅鸡排，按鸡排包装烹调。"]
    },
    {
      id: "budae-jjigae",
      zh: "韩式部队锅",
      en: "Korean Army Stew",
      aliases: ["Budae Jjigae"],
      meal: "Dinner",
      minutes: [25, 35],
      appliances: ["pot"],
      intro: "泡菜和韩式辣酱煮成辣汤，配分轮煮的午餐肉、豆腐和方便面，最后加芝士。方便面也可换成韩式年糕。",
      introEn: "A kimchi and gochujang stew with luncheon meat, tofu and instant noodles, topped with cheese. Korean rice cakes can replace the noodles.",
      potBatch: {
        zh: "一人份从 450 mL 水起步。先煮配菜并捞出，再单独煮方便面，或换成韩式年糕。最后在碗里合并。多人份重复，锅里不叠加面饼和年糕。",
        en: "Start with 450 mL of water for one serving. Cook and lift out the toppings first. Cook the instant noodles in a separate round, or use Korean rice cakes instead. Combine everything in the bowl and repeat for more servings."
      },
      ingredients: [
        ingredient("kimchi", "韩式泡菜", "Kimchi", 60, "g", "produce"),
        ingredient("luncheon-meat", "午餐肉", "Luncheon Meat / Spam", 55, "g", "protein"),
        ingredient("korean-instant-noodles", "韩式方便面", "Korean Instant Noodles", [40, 50], "g", "staple", {
          choices: [ingredient("korean-rice-cakes", "韩式年糕", "Korean Rice Cakes", [50, 60], "g", "staple")]
        }),
        tofu(),
        enoki(30),
        ingredient("gochujang", "韩式辣酱", "Gochujang", 2, "小勺", "seasoning"),
        ingredient("cheese-slices", "芝士片", "Cheese Slice", 1, "片", "dairy"),
        garlic(),
        springOnion(),
        water(450)
      ],
      steps: [
        step("切配食材与准备主食", "午餐肉切片、豆腐切块，金针菇去根洗净，泡菜切小，葱切花。若以年糕替换方便面，按包装浸泡或解冻。", ["luncheon-meat", "tofu", "enoki-mushrooms", "korean-instant-noodles", "kimchi", "spring-onion"], [], "方便面或年糕择一 · 按包装准备"),
        potStep("烧开泡菜辣汤", "加 450 mL 水、韩式辣酱、泡菜和蒜粉，搅匀。用 High Heat 煮沸，转 Low Heat 维持适度沸腾。", ["water", "gochujang", "kimchi", "garlic-granules"], "High Heat 煮沸 · Low Heat 维持", [], "下料后汤和食材均低于 MAX，并预留沸腾空间。"),
        potStep("先煮豆腐、午餐肉与金针菇", "先煮午餐肉和豆腐，复沸并煮透后捞出。再煮金针菇，复沸后煮透，再连同泡菜捞入碗中，留汤煮主食。", ["luncheon-meat", "tofu", "enoki-mushrooms"], "High Heat 每轮复沸 · Low Heat 维持 · 捞出配菜", [], "确认金针菇充分煮熟、午餐肉完全热透。", ["enoki", "cooking"]),
        potStep("单独煮方便面或年糕", "捞出配菜后，单独煮 40–50 g 方便面，复沸后按包装煮约 3–5 分钟。换年糕时，用 50–60 g 年糕单独一轮煮，复沸后按包装煮至软熟，约 5–8 分钟。", ["korean-instant-noodles"], "High Heat 复沸 · Low Heat 维持 · 主食按包装", [
          potTimer("方便面 · 仅煮面时用", 3, 5), potTimer("年糕 · 仅煮年糕时用", 5, 8)
        ]),
        potStep("融化芝士与盛碗", "食材熟透后拨到 OFF。把主食和汤盛入有配菜的碗里，放上芝士片，用余热融化，最后撒葱花。", ["cheese-slices", "spring-onion"], "OFF 后合碗 · 余热融化芝士")
      ],
      notes: ["购物清单默认计入方便面。在食材清单选用年糕后，将改为计入年糕。", "午餐肉、泡菜、调味包和辣酱含盐较高。少放面饼调味包，尝味后再调味，适合偶尔食用。"]
    },
    {
      id: "tomato-egg-noodles",
      zh: "番茄鸡蛋汤面",
      en: "Tomato & Egg Noodle Soup",
      aliases: ["番茄鸡蛋方便面", "Tomato Egg Instant Noodle Soup"],
      meal: "Brunch",
      meals: ["Brunch", "Dinner"],
      minutes: [15, 25],
      appliances: ["pot"],
      intro: "番茄煮软后压成酸甜汤底，加入挂面、蛋花与小白菜。",
      introEn: "Wheat noodles with silky egg ribbons and pak choi in a bright tomato broth.",
      potBatch: {
        zh: "一人份从 450 mL 水起步。先煮面并捞出，再煮蛋花和菜，最后合碗。多人份按一人份重复。",
        en: "Start with 450 mL of water for one serving. Lift out the cooked noodles before making the egg ribbons and cooking the greens. Combine in the bowl and repeat one serving at a time."
      },
      ingredients: [
        tomato(),
        egg(),
        wheatNoodles(),
        pakChoi(),
        soyTeaspoon(),
        sesameOil(),
        springOnion(),
        whitePepper(),
        plainSalt("少量"),
        water(450)
      ],
      steps: [
        step("洗切蔬菜与打蛋", "番茄洗净切小块，也可先用热水烫番茄表皮再去皮切块。鸡蛋打入碗中充分打散，小白菜洗净，葱切花。", ["tomato", "eggs", "pak-choi", "spring-onion"], [], "番茄可用热水烫皮 · 留意烫伤"),
        potStep("煮软番茄", "加入 450 mL 水和番茄，用 High Heat 煮沸，再转 Low Heat 维持适度沸腾。约 5–8 分钟后检查是否煮软，压碎部分番茄，加少量生抽和盐。", ["water", "tomato", "light-soy-sauce", "salt"], "High Heat 煮沸 · Low Heat 维持", [
          potTimer("番茄汤底", 5, 8)
        ]),
        potStep("煮面", "75 g 挂面复沸后按包装煮，通常约 4–8 分钟。也可用 60–75 g 干方便面饼，按它的包装时间煮。包装要求另煮沥水，或用水量使锅内难以留出 MAX 余量时，用容量合适的锅另煮面。熟后用干净夹子捞入碗中。", ["wheat-noodles"], "High Heat 复沸 · Low Heat 维持 · 时间按所选面条包装", [
          { ...potTimer("挂面 · 复沸后检查", 4, 8), ingredient: "wheat-noodles" }
        ]),
        potStep("煮蛋花", "捞出熟面后，把蛋液缓慢倒入适度沸腾的汤中。稍凝固后轻搅，继续煮至蛋花全部凝固。", ["eggs"], "Low Heat 维持适度沸腾 · 蛋液完全凝固", [], "确认蛋液全部凝固再进行下一步。"),
        potStep("煮小白菜与调味", "加小白菜，复沸后再煮约 1–2 分钟至熟。拨到 OFF，加少量白胡椒和香油。将汤和配料加入面碗，再撒葱花。", ["pak-choi", "white-pepper", "sesame-oil", "spring-onion"], "High Heat 复沸 · Low Heat 维持 · OFF 后盛碗", [
          potTimer("小白菜 · 复沸后检查", 1, 2)
        ])
      ],
      notes: ["如果另配肥牛、虾仁或豆腐，单独一轮煮透，再加入面碗。", "制作时间包括分轮煮面、煮蛋花及煮菜。换用方便面时，调味包可省略或在试味后少量加入，并相应少放生抽和盐。"]
    },
    {
      id: "egg-vegetable-stir-fried-noodles",
      zh: "鸡蛋蔬菜炒面",
      en: "Egg & Vegetable Stir-Fried Noodles",
      aliases: ["泡面炒面", "方便面", "Instant Noodle Stir-Fry"],
      meal: "Brunch",
      meals: ["Brunch", "Dinner"],
      minutes: [15, 20],
      appliances: ["pan"],
      sourceCredit: false,
      intro: "将面饼煮熟沥干，用小炒锅分开炒蛋和蔬菜，再下熟面翻匀。",
      introEn: "Cook and drain the instant noodles, then toss them with scrambled egg, carrot and pak choi in a small frying pan.",
      panBatch: {
        zh: "小炒锅每次炒一人份。先炒蛋并盛出，再炒蔬菜，最后把沥干的面和熟蛋回锅。多人份分开炒。",
        en: "Stir-fry one serving at a time in the small pan. Cook and lift out the egg, fry the vegetables, then return the drained noodles and cooked egg. Repeat for more servings."
      },
      ingredients: [
        instantNoodles(),
        ingredient("eggs", "鸡蛋", "Egg", 1, "个", "dairy"),
        ingredient("carrot", "胡萝卜", "Carrot", 40, "g", "produce"),
        {
          ...pakChoi(),
          choices: [ingredient("cabbage", "卷心菜", "Cabbage", 50, "g", "produce")]
        },
        springOnion(),
        ingredient("vegetable-oil", "中性食用油", "Neutral Cooking Oil", 2, "小勺", "seasoning"),
        soyTeaspoon()
      ],
      steps: [
        step("切菜并打蛋", "胡萝卜洗净切细丝。小白菜洗净，菜梗切细条、叶子切段，分开放。换用卷心菜时，去硬芯切细丝。葱切花，鸡蛋在小碗里打散。", ["carrot", "pak-choi", "spring-onion", "eggs"]),
        step("煮方便面并沥干", "在有足够余量的煮锅里按面饼包装把面煮熟，用漏勺或滤网沥干。若用电煮锅煮面，按包装用水，水、面和起泡后的液面均须低于 MAX。", ["instant-noodles"], [], "面饼按包装煮 · 出锅后沥干"),
        step("用小炒锅炒鸡蛋", "在炉灶上的小炒锅中用中火加热 1 小勺油，倒入蛋液，轻推至完全凝固后盛入干净碗中。", ["eggs", "vegetable-oil"], ["pan"], "炉灶中火 · 鸡蛋完全凝固"),
        step("炒胡萝卜和小白菜", "加剩余 1 小勺油，中火先炒胡萝卜丝和菜梗约 2–3 分钟，再加叶子和葱花炒约 1 分钟，至菜梗熟透、菜叶软塌。若换用卷心菜，把它和胡萝卜同炒至熟，再加葱花。", ["carrot", "pak-choi", "spring-onion", "vegetable-oil"], ["pan"], "炉灶中火 · 根据切菜粗细调整", [
          timer("胡萝卜和菜梗 · 约 2–3 分钟检查", 2 * 60, 3 * 60)
        ]),
        step("面和鸡蛋回锅", "加入沥干的面、熟鸡蛋和生抽，翻炒约 1–2 分钟，至整体热透。偏干可加一小勺水。装盘前试味，方便面调味包可省略，或用少许替代生抽。", ["instant-noodles", "eggs", "light-soy-sauce"], ["pan"], "炉灶中火 · 翻炒至整份热透", [
          timer("面、蛋和菜 · 约 1–2 分钟检查", 60, 2 * 60)
        ])
      ],
      notes: ["小炒锅一次放一人份。煮面可用合适的煮锅，所有用油炒制的步骤都在炉灶上的小炒锅完成。", "可在食材清单中把小白菜换成 50 g 卷心菜；胡萝卜也可换成等量甜椒。"]
    },
    {
      id: "spring-onion-oil-noodles",
      zh: "葱油拌面",
      en: "Spring Onion Oil Noodles",
      aliases: ["上海葱油拌面", "本帮菜", "中式", "葱油面", "龙须面", "细面条", "Shanghai", "Scallion Oil Noodles", "Cong You Ban Mian", "Tesco Fine Egg Noodles", "Joybuy"],
      meal: "Brunch",
      meals: ["Brunch", "Dinner"],
      minutes: [15, 20],
      appliances: ["air", "pot"],
      sourceCredit: false,
      profile: {
        zh: "面食 · 中式 · 上海本帮菜 · 简单 · 准备 5 分钟 · 烹饪 10–15 分钟",
        en: "Noodles · Shanghai, China · Easy · 5 min prep · 10–15 min cooking"
      },
      intro: "这碗上海葱油拌面不用明火。空气炸锅先烤葱白，再加葱绿，把烤出的葱油拌进生抽、老抽和白糖调成的酱汁里。趁热拌匀细面，做简餐或夜宵都合适。",
      introEn: "Roast the spring onion whites first, then the greens. Toss the fragrant oil and golden onions with fine noodles, two soy sauces and a little sugar for a quick Shanghai-style meal.",
      portionAdvice: {
        zh: "第一行可切换 Tesco 细鸡蛋面和 Joybuy 中式细挂面，煮面步骤会随之更新。每锅仍用 800–900 ml 水，逐碗做。可选搭配的用量供参考，按喜好挑选。",
        en: "Choose Tesco fine egg noodles or Joybuy fine wheat noodles in the first row to update the method. Cook one serving at a time with 800–900 ml of water. Topping amounts are suggestions."
      },
      potBatch: {
        zh: "备好锡纸碗或小烤碟、餐碗和厨房纸。烤葱时烧水，等葱快烤好再下面。每次做一人份，锅里的水、面和泡沫都要低于 MAX。",
        en: "Have a foil dish or small baking dish, a serving bowl and kitchen paper ready. Heat the water while the onions roast and start the noodles as the onions finish. Keep water, noodles and foam below MAX. Cook one serving at a time."
      },
      potHeat: {
        zh: "用 High Heat 烧开水。细挂面用 Low Heat 维持适度沸腾，按实际情况调档。Tesco 细鸡蛋面下锅后拨到 OFF 浸泡。",
        en: "Bring water to the boil on High Heat. For wheat noodles, adjust from Low Heat to keep a gentle boil. For Tesco fine egg noodles, switch to OFF after adding the nests and let them soak."
      },
      ingredients: [
        ingredient("egg-noodles", "细鸡蛋面", "Fine Egg Noodles", [100, 125], "g", "staple", {
          group: { zh: "主要食材", en: "Main ingredients" },
          note: "干重", noteEn: "dry weight",
          choiceLabel: { zh: "选择细面条种类", en: "Choose the type of noodle" },
          choices: [ingredient("wheat-noodles", "中式细挂面", "Fine Wheat Noodles", [100, 125], "g", "staple")]
        }),
        ingredient("spring-onion", "小葱", "Spring Onions", [50, 70], "g", "produce"),
        ingredient("vegetable-oil", "食用油", "Vegetable Oil", [15, 20], "ml", "seasoning"),
        water([800, 900], "煮面用", "for cooking the noodles"),
        ingredient("light-soy-sauce", "生抽", "Light Soy Sauce", 15, "ml", "seasoning", {
          group: { zh: "调味料", en: "Sauce and garnish" },
          note: "每份 1 汤匙", noteEn: "1 tbsp per serving"
        }),
        ingredient("dark-soy-sauce", "老抽", "Dark Soy Sauce", 5, "ml", "seasoning", { note: "每份 1 茶匙", noteEn: "1 tsp per serving" }),
        ingredient("sugar", "白糖", "Granulated Sugar", [4, 5], "g", "seasoning", { note: "每份约 1 茶匙", noteEn: "about 1 tsp per serving" }),
        ingredient("noodle-water", "热面汤", "Hot Noodle Water", 15, "ml", "other", {
          shopping: false, note: "沥面前每份留 1 汤匙", noteEn: "reserve 1 tbsp per serving before draining"
        }),
        ingredient("oyster-sauce", "蚝油", "Oyster Sauce", 5, "ml", "seasoning", { optional: true }),
        ingredient("sesame-seeds", "白芝麻", "White Sesame Seeds", null, "", "seasoning", {
          optional: true, note: "少许", noteEn: "a pinch"
        }),
        ingredient("eggs", "鸡蛋", "Egg", 1, "个", "dairy", {
          optional: true, group: { zh: "可选搭配", en: "Optional toppings" }
        }),
        ingredient("bacon", "培根", "Bacon", 1, "片", "protein", { optional: true }),
        ingredient("pork-sausages", "烤肠", "Pork Sausage", 1, "根", "protein", { optional: true }),
        { ...beefRolls(), optional: true },
        { ...pakChoi(), zh: "小青菜", optional: true },
        ingredient("spinach", "菠菜", "Spinach", 50, "g", "produce", { optional: true })
      ],
      steps: [
        step("分开葱白和葱绿", "小葱洗净，去掉根须和黄叶。用厨房纸把表面水分擦干，切成 4–5 cm 长的段。葱白和葱绿分开放，较粗的葱白顺长剖开，烤时更容易出香。", ["spring-onion"], [], "准备约 3–5 分钟"),
        {
          ...step("先烤葱白", "按说明书选用适配的食品级锡纸碗或小烤碟。先把葱白和 5 ml 油放在碗里拌匀，勿空放锡纸碗预热。将碗放稳在美的 2 L 空气炸锅内，四周留出通风空隙，远离顶部加热管。160°C 烤 4–5 分钟。同时可在电煮锅里加 800–900 ml 水，用 High Heat 烧开，全程看管。", ["vegetable-oil"], ["air"], "160°C · 4–5 分钟", [
            timer("烤葱白", 240, 300)
          ]),
          amounts: { "vegetable-oil": 5 }
        },
        {
          ...step("加入葱绿，烤出葱香", "戴隔热手套，托稳碗底，加入葱绿和 5 ml 油，轻拌后降到 150°C，再烤 4–6 分钟。约第 3 分钟看一次，上色不足时每次续烤 1 分钟。葱白金黄、葱绿变软且边缘微褐、葱香明显就取出，避免烤黑发苦。留下全部葱段和碗里的葱油。", ["vegetable-oil"], ["air"], "150°C · 4–6 分钟 · 第 3 分钟检查", [
            timer("烤葱绿", 240, 360),
            timer("葱绿上色检查", 180),
            timer("按需续烤", 60)
          ]),
          amounts: { "vegetable-oil": 5 }
        },
        {
          ...potStep("关火浸泡细鸡蛋面", "用 MagicCook 1.5 L（600 W）电煮锅。若还没烧水，先加 800–900 ml 清水，用 High Heat 烧开。想配小青菜或菠菜，可先烫熟捞出。水沸后放入 100–125 g Tesco 细鸡蛋面，随即拨到 OFF。按包装浸泡约 5 分钟，期间常搅散。先舀出 15 ml 热面汤，再沥干、按包装用冷水冲一下，马上用温热的酱汁拌面。", ["water", "egg-noodles", "pak-choi", "spinach"], "High Heat 烧开 · OFF 浸泡约 5 分钟", [
            { ...timer("细鸡蛋面 · 关火后浸泡", 300), ingredient: "egg-noodles" }
          ]),
          timerCue: {
            zh: "细鸡蛋面下锅并拨到 OFF 后，手动开始浸泡计时。以手中包装为准。",
            en: "Start the soak timer after adding the egg noodles and switching to OFF. Follow your packet."
          },
          choiceVersions: {
            "wheat-noodles": {
              title: { zh: "煮中式细挂面", en: "Boil the fine wheat noodles" },
              setting: { zh: "High Heat 烧开 · Low Heat 维持 · 时间按包装", en: "High Heat to boil · Low Heat to maintain · follow the packet" },
              text: {
                zh: "用 MagicCook 1.5 L（600 W）电煮锅。若还没烧水，先加 800–900 ml 清水，用 High Heat 烧开。下 100–125 g 细挂面，搅散。复沸后转 Low Heat 维持适度沸腾，按实际情况调档，照包装时间煮熟。快熟时可加小青菜或菠菜，煮熟后拨到 OFF。先留 15 ml 热面汤，再把面和菜沥干。",
                en: "If you haven’t started the water, add 800–900 ml to the MagicCook 1.5 L (600 W) pot and bring to the boil on High Heat. Add 100–125 g of fine wheat noodles and stir to separate. When the water returns to the boil, use Low Heat and adjust to keep it gently bubbling. Follow the packet time. Add pak choi or spinach towards the end if you like. Once cooked, switch to OFF, reserve 15 ml of hot noodle water, then drain."
              }
            }
          }
        },
        {
          ...step("调葱油酱汁", "在餐碗中放入生抽 15 ml（1 汤匙）、老抽 5 ml（1 茶匙）、白糖 4–5 g（约 1 茶匙）和剩下的 5–10 ml 食用油。倒入预留的热面汤 15 ml（1 汤匙），喜欢的话再放 5 ml 蚝油。搅至糖溶化，倒入烤出的全部葱油和大部分葱段，留几根装盘。", ["light-soy-sauce", "dark-soy-sauce", "sugar", "vegetable-oil", "noodle-water", "oyster-sauce"]),
          amounts: { "vegetable-oil": [5, 10] }
        },
        step("拌匀装碗", "把刚沥干的面放进酱汁碗，反复挑起、翻拌，让每根面都裹上葱油。铺上预留的烤葱，可撒少许白芝麻。按喜好搭配煮鸡蛋、青菜，或另行做熟的培根、烤肠、肥牛卷，拌好就吃。", ["sesame-seeds", "eggs", "bacon", "pork-sausages", "sliced-beef-rolls"])
      ],
      notes: [
        "按说明书选择适合烤箱和空气炸锅的食品级锡纸碗。直径约 10–12 cm、深 3–4 cm 可作参考，以炸篮实际空间为准。也可用适配的小烤碟。",
        "别空放锡纸碗预热，也别往炸篮里直接倒油。让容器和葱段稳稳留在篮内，避免被热风吹向加热管。锡纸碗受力易变形，取出时托住碗底，防止热油溅出。",
        "首次做以葱段的颜色和香味为准。葱绿后放，边缘微褐就好。生抽和老抽已有咸味，一般不用另加盐，蚝油可省。",
        "用中式细挂面就趁热拌，换成 Tesco 细鸡蛋面则按手中包装浸泡、沥干后马上拌。15–20 分钟按烤葱与烧水同时进行估算，可选配菜单独准备。"
      ]
    },
    {
      id: "kimchi-tofu-noodle-soup",
      zh: "泡菜豆腐汤面",
      en: "Kimchi & Tofu Noodle Soup",
      aliases: ["泡菜方便面", "泡菜豆腐方便面", "Kimchi Instant Noodles", "Kimchi Ramen"],
      meal: "Dinner",
      lunch: true,
      minutes: [15, 25],
      appliances: ["pot"],
      sourceCredit: false,
      intro: "用泡菜煮一碗酸辣汤，加入豆腐和小白菜，配按包装煮熟的方便面。",
      introEn: "A tangy kimchi broth with tofu and pak choi, served with instant noodles cooked according to the packet.",
      potBatch: {
        zh: "一人份从 450 mL 水起步。先煮泡菜、豆腐和菜梗并捞出，再下方便面和菜叶。汤、食材和起泡后的液面都留在 MAX 以下，多人份重复煮。",
        en: "Start with 450 mL of water for one serving. Cook and lift out the kimchi, tofu and pak choi stems before adding the noodles and leaves. Leave room below MAX for all ingredients and foam. Repeat for more servings."
      },
      ingredients: [
        instantNoodles(),
        ingredient("kimchi", "韩式泡菜", "Kimchi", 60, "g", "produce"),
        tofu(75),
        pakChoi(),
        springOnion(),
        freshGarlic(),
        water(450)
      ],
      steps: [
        step("切配泡菜、豆腐和菜", "泡菜切小段，豆腐切块。小白菜洗净，把菜梗和菜叶切开分放。蒜切末，葱切花。", ["kimchi", "tofu", "pak-choi", "garlic-clove", "spring-onion"]),
        potStep("煮泡菜汤底", "加入 450 mL 水、泡菜和蒜末。用 High Heat 煮沸，再转 Low Heat 维持适度沸腾，约 3–5 分钟后查看汤的风味。", ["water", "kimchi", "garlic-clove"], "High Heat 煮沸 · Low Heat 维持适度沸腾", [
          potTimer("泡菜汤底 · 约 3–5 分钟检查", 3, 5)
        ], "全程看管，保持食材和汤低于 MAX 并给泡沫留空间。"),
        potStep("煮豆腐和菜梗", "加入豆腐和小白菜菜梗，用 High Heat 复沸，再用 Low Heat 保持适度沸腾，至豆腐热透、菜梗熟透。用干净漏勺把豆腐、菜梗和大部分泡菜盛入碗中，锅中留汤。", ["tofu", "pak-choi", "kimchi"], "High Heat 复沸 · Low Heat 维持 · 捞出熟配料"),
        potStep("煮面和菜叶", "加入方便面，复沸后按面饼包装煮，快熟时加入菜叶，煮至菜叶软、面饼熟透。如果包装要求另煮沥水，或所需用水加上面饼及泡沫会超过 MAX，用容量合适的锅单独按包装煮面。", ["instant-noodles", "pak-choi"], "High Heat 复沸 · Low Heat 维持 · 面饼按包装"),
        potStep("关火盛碗", "煮好拨到 OFF，拔电。用干净勺试味，泡菜已有盐味，可省略或少用调味包。把面、菜叶和热汤盛入装有配料的碗中，撒葱花。", ["instant-noodles", "pak-choi", "spring-onion"], "OFF 后盛碗 · 先试味再调味")
      ],
      notes: ["想做素食版时，查看泡菜和面饼的配料表，选择无鱼露、虾酱或肉类配料的产品。", "汤、面和配菜按一人份分批煮。泡菜已咸，可用少许泡菜原汁调酸味。"]
    },
    {
      id: "tuna-mayo-sandwich",
      zh: "金枪鱼蛋黄酱三明治",
      en: "Tuna Mayo Sandwich",
      aliases: ["金枪鱼三明治", "吞拿鱼三明治", "Tuna Sandwich"],
      meal: "Brunch",
      meals: ["Brunch", "Dinner"],
      minutes: [8, 12],
      appliances: ["toast"],
      intro: "罐头金枪鱼沥干后拌蛋黄酱和葱花，夹入生菜与吐司。可以冷夹，也可以先把面包轻轻烤脆。",
      portionAdvice: {
        zh: "备料按人数换算，每份用两片面包。食用前再夹入金枪鱼馅和生菜，口感更好。",
        en: "Scale the filling for the selected servings. Use two slices of bread per sandwich and assemble just before serving."
      },
      ingredients: [
        ingredient("tinned-tuna", "水浸金枪鱼罐头", "Tinned Tuna in Spring Water or Brine", 90, "g", "protein", {
          note: "沥干后称重",
          noteEn: "drained weight"
        }),
        ingredient("bread", "吐司", "Bread", 2, "片", "staple"),
        ingredient("lettuce", "生菜", "Lettuce", 2, "片", "produce"),
        ingredient("mayonnaise", "蛋黄酱", "Mayonnaise", 3, "小勺", "seasoning"),
        ingredient("spring-onion", "葱", "Spring Onion", 0.5, "根", "produce"),
        { ...lemon(0.25), optional: true },
        { ...pepper("少量"), optional: true }
      ],
      steps: [
        step("沥金枪鱼并切配生菜", "选可开罐即食的水浸或盐水浸金枪鱼，沥掉罐内汤汁。生菜和葱洗净，生菜擦干，葱切细。", ["tinned-tuna", "lettuce", "spring-onion"]),
        step("拌金枪鱼蛋黄酱馅", "用叉子将金枪鱼轻轻拨散，加入蛋黄酱和葱花拌匀。喜欢酸爽口味可挤几滴柠檬汁，也可加少量黑胡椒。", ["tinned-tuna", "mayonnaise", "spring-onion", "lemon", "black-pepper"]),
        step("准备面包并组合", "可以直接用软面包，或先把面包轻轻烤至金黄并稍放凉。每份用两片面包，先铺干爽的生菜，再均匀抹上金枪鱼馅，盖上另一片面包，对角切开。", ["bread", "lettuce", "tinned-tuna"], ["toast"], "烤面包机可选 · 也可直接冷夹")
      ],
      notes: ["生菜用小罗马生菜或冰山生菜都可以。将金枪鱼沥干和擦干生菜，有助于保持面包口感。", "罐头有剩余时，将鱼肉移到干净带盖容器里冷藏，并按包装上开封后的保存说明食用。"]
    },
    {
      id: "double-beef-burger",
      zh: "美式牛肉汉堡（巨无霸风格）",
      en: "Big Mac-Style Beef Burger",
      aliases: ["巨无霸", "自制巨无霸", "美式汉堡", "美式牛肉汉堡", "美式双层牛肉汉堡", "双层芝士牛肉汉堡", "Big Mac", "Big Mac-Style Double Beef Burger", "American Beef Burger", "Double Cheeseburger"],
      meal: "Dinner",
      minutes: [22, 30],
      appliances: ["air", "pan"],
      intro: "三层芝麻面包夹空气炸锅烤好的 Tesco 冷冻牛肉饼、芝士、生菜、洋葱和波纹酸黄瓜，加一层快手芥末蛋黄酱。",
      photoCaption: {
        zh: "双肉饼版摆盘示意 · AI 生成",
        en: "Double-patty serving suggestion · AI-generated"
      },
      portionAdvice: {
        zh: "每份默认一片牛肉饼，想做双肉饼版可多备一片。用美的 2 L 空气炸锅时，每次只炸一片，多人份分批做。",
        en: "Use one patty per burger, or allow an extra patty for the double version. In the Midea 2 L air fryer, cook one patty at a time and repeat for additional servings."
      },
      ingredients: [
        ingredient("sesame-burger-bun", "芝麻汉堡面包", "Sesame Burger Bun", 1, "个", "staple", {
          note: "选够高的整只圆面包，便于切成三层",
          noteEn: "choose a tall, unsliced bun to cut into three layers"
        }),
        ingredient("tesco-frozen-beef-quarter-pounder", "Tesco 冷冻四分之一磅牛肉饼", "Tesco 4 Beef Quarter Pounders 454g", 1, "片", "protein", {
          note: "每片约 114 g",
          noteEn: "about 114 g each",
          productUrl: "https://www.tesco.com/shop/en-GB/products/277759162"
        }),
        ingredient("cheese-slices", "芝士片", "Cheese Slices", 1, "片", "dairy"),
        ingredient("lettuce", "冰山生菜", "Iceberg Lettuce", 2, "片", "produce"),
        ingredient("onion", "洋葱", "Onion", 10, "g", "produce"),
        ingredient("dill-pickles", "Tesco 波纹酸黄瓜 340 g", "Tesco Crinkle Cut Gherkins 340g", 4, "片", "produce", {
          note: "留少许腌汁",
          noteEn: "reserve a little brine",
          productUrl: "https://www.tesco.com/shop/en-GB/products/280067475"
        }),
        ingredient("mayonnaise", "蛋黄酱", "Mayonnaise", 1, "大勺", "seasoning"),
        ingredient("yellow-mustard", "美式黄芥末酱", "American Yellow Mustard", 0.5, "小勺", "seasoning", {
          choiceLabel: { zh: "选择酱料调味", en: "Choose sauce flavouring" },
          choices: [ingredient("ketchup", "番茄酱", "Tomato Ketchup", 1, "小勺", "seasoning")]
        })
      ],
      steps: [
        step("切配蔬菜并拌简化版汉堡酱", "将生菜洗净擦干并切丝，洋葱切细丁。每份拌匀 1 大勺蛋黄酱、½ 小勺黄芥末酱和 ½ 小勺酸黄瓜腌汁。没有黄芥末酱时，改用 1 大勺蛋黄酱、1 小勺番茄酱和几滴腌汁。波纹酸黄瓜片沥一下，直接夹汉堡。", ["lettuce", "onion", "dill-pickles", "mayonnaise", "yellow-mustard"]),
        step("切三层并烘烤面包", "把整只面包横切为下层、中层和顶部。若买的是预切面包，可另取一片包底当中层。小炒锅开中小火，烘烤上下层的切面，再把中层两面烘至微金黄。", ["sesame-burger-bun"], ["pan"], "中小火 · 切面微金黄"),
        step("准备空气炸锅和冷冻肉饼", "Tesco 对这款肉饼列出的是烤箱和上火烧烤（grill）方法。若手上的包装有空气炸锅说明，以包装为准。否则可按同规格冷冻肉饼的空炸方法试做。取出一片牛肉饼，撕去包装，保持冷冻，无需解冻、加盐或刷油。", ["tesco-frozen-beef-quarter-pounder"], ["air"], "冷冻直接入锅 · 每批一片"),
        {
          ...step("180°C 空气炸牛肉饼", "把一片冷冻肉饼平放在美的 2 L 炸篮里，设 180°C。入锅时可同时启动翻面和首次检查两个计时。约 8 分钟翻面，入锅满 16 分钟首次检查中心熟度。未熟就继续烤 2 分钟再查，需要时重复。全部熟透后用干净夹子盛到干净盘中。", ["tesco-frozen-beef-quarter-pounder"], ["air"], "180°C · 约 8 分钟翻面 · 入锅满 16 分钟初查",
            [
              timer("翻面 · 从入锅起计", 8 * 60),
              timer("首次熟度检查 · 从入锅起计", 16 * 60),
              timer("需要加烤时 · 复查", 2 * 60)
            ]),
          safety: "切开最厚处，确认里面热气腾腾、肉无粉红且肉汁清澈。未熟就继续加热。",
          sourceIds: ["cooking", "separating"]
        },
        step("叠成三层汉堡", "下层面包涂一半酱，放洋葱丁、生菜、芝士片和一片热肉饼。盖上中层，涂余下的酱，放余下的洋葱、生菜和波纹酸黄瓜片。想做双肉饼版，可加第二片已分批炸熟的牛肉饼，最后盖上包顶。", ["sesame-burger-bun", "tesco-frozen-beef-quarter-pounder", "cheese-slices", "lettuce", "onion", "dill-pickles", "mayonnaise", "yellow-mustard"])
      ],
      notes: ["想让芝士更容易融化，可趁肉饼刚出锅时盖上芝士片。"]
    },
    {
      id: "bacon-egg-shou-zhua-bing",
      zh: "培根鸡蛋手抓饼",
      en: "Bacon & Egg Flaky Pancake",
      aliases: ["手抓饼", "蔥抓餅", "鸡蛋手抓饼", "烤肠手抓饼", "Shou Zhua Bing", "Taiwanese Pancake", "Scallion Pancake"],
      meal: "Brunch",
      meals: ["Brunch", "Dinner"],
      minutes: [10, 15],
      timeNote: "培根版",
      appliances: ["pan"],
      intro: "用小炒锅煎脆冷冻手抓饼皮，把鸡蛋贴在饼上，再夹入培根和生菜。食材栏可改选烤肠，或两样都加。",
      panBatch: {
        zh: "小炒锅每次做一张，饼皮要能在锅底平放。先煎熟肉类，再煎饼皮、贴鸡蛋。多人份分批做。",
        en: "Make one pancake at a time in the small pan and check that it fits flat. Cook the meat filling first, then fry the pancake and add the egg. Repeat for more servings."
      },
      ingredients: [
        ingredient("frozen-shou-zhua-bing", "冷冻手抓饼皮", "Frozen Taiwanese Flaky Pancake", 1, "张", "staple", {
          note: "原味或葱香味",
          noteEn: "plain or spring onion"
        }),
        ingredient("eggs", "鸡蛋", "Eggs", 1, "个", "dairy"),
        ingredient("bacon", "培根", "Bacon", [1, 2], "片", "protein", {
          choiceLabel: { zh: "选择肉类夹料", en: "Choose the meat filling" },
          choices: [
            ingredient("pork-sausages", "烤肠", "Pork Sausages", 1, "根", "protein"),
            ingredient("bacon-and-sausage", "培根＋烤肠", "Bacon and Sausage", null, "", "protein", {
              note: "用量见下方",
              noteEn: "see quantities below",
              components: [
                ingredient("bacon", "培根", "Bacon", [1, 2], "片", "protein"),
                ingredient("pork-sausages", "烤肠", "Pork Sausages", 1, "根", "protein")
              ]
            })
          ]
        }),
        ingredient("lettuce", "生菜", "Lettuce", 2, "片", "produce"),
        ingredient("cheese-slices", "芝士片", "Cheese Slices", 1, "片", "dairy", { optional: true }),
        ingredient("vegetable-oil", "中性食用油", "Neutral Cooking Oil", 0.5, "小勺", "seasoning", { optional: true })
      ],
      steps: [
        {
          ...step("先煎熟培根", "用小炒锅按包装煎熟培根，盛到干净盘里。锅里油多的话，留薄薄一层就够了。", ["bacon"], ["pan"], "培根按包装"),
          choiceVersions: {
            "pork-sausages": {
              title: { zh: "先煎烤肠", en: "Cook the sausage first" },
              text: {
                zh: "按包装用小炒锅煎烤肠，期间翻面。生烤肠须完全熟透，切开最厚处看，里面要滚烫、没有粉色。已熟烤肠按包装加热。盛到干净盘里，沿长度切半以便夹入饼里。",
                en: "Pan-fry the sausage according to the pack, turning it as directed. Cook raw sausages through. Cut into the thickest part and check that it is steaming hot with no pink. Heat precooked sausages as directed on the pack. Transfer to a clean plate, then halve it lengthways for wrapping."
              },
              setting: { zh: "烤肠按包装", en: "Follow the sausage packet" }
            },
            "bacon-and-sausage": {
              title: { zh: "先煎烤肠和培根", en: "Cook the sausage and bacon first" },
              text: {
                zh: "先按包装煎烤肠，再按包装煎熟培根。生烤肠须完全熟透，切开最厚处看，里面要滚烫、没有粉色。已熟烤肠按包装加热。盛到干净盘里，把烤肠沿长度切半。",
                en: "Pan-fry the sausage first, then the bacon, following each pack. Cook raw sausages through. Cut into the thickest part and check that it is steaming hot with no pink. Heat precooked sausages as directed on the pack. Set the cooked meat aside on a clean plate and halve the sausage lengthways."
              },
              setting: { zh: "烤肠和培根各按包装", en: "Follow each packet" }
            }
          }
        },
        step("煎熟手抓饼皮", "如果包装注明可直接煎冷冻饼皮，就不用解冻。取掉两面的隔膜。按包装用小炒锅煎制，需要时刷少许油。用中火煎到一面金黄再翻面，煎至两面金黄酥脆后夹出。禎祥蔥抓餅两面合计约 5–7 分钟，其他品牌以手上包装为准。", ["frozen-shou-zhua-bing", "vegetable-oil"], ["pan"], "中火 · 两面金黄 · 包装优先", [
          timer("饼皮 · 从下锅起检查两面", 5 * 60, 7 * 60)
        ]),
        step("把鸡蛋贴在饼上", "转中小火，锅底太干时再刷一点油。打入一个鸡蛋，用锅铲轻轻划开蛋黄、摊开。趁蛋液还没凝固，把煎好的饼皮盖上去并轻压。等鸡蛋完全凝固，再用锅铲翻至蛋面朝上。", ["frozen-shou-zhua-bing", "eggs", "vegetable-oil"], ["pan"], "中小火 · 待鸡蛋凝固后翻面"),
        step("加夹料并对折", "关火。想加芝士就先放一片，让余温把它融软。把煎好的培根、烤肠或两样一起放到蛋面上，再加洗净擦干的生菜，对折趁热吃。", ["bacon", "lettuce", "cheese-slices"], ["pan"], "关火后夹馅")
      ],
      notes: [
        "菜谱时间按一人份培根版估算。用烤肠时，按包装加热所需时间可能更长。",
        "按饼皮包装的用油建议操作。培根已经出油且锅底有薄油时，可以省去额外加油。"
      ]
    },
    {
      id: "beef-zha-cai-guokui",
      zh: "牛肉榨菜锅盔",
      en: "Beef & Zha Cai Guokui",
      aliases: ["手抓饼锅盔", "牛肉锅盔", "空气炸锅手抓饼", "牛肉馅饼", "Guokui", "Chinese beef flatbread", "Paratha beef pie"],
      meal: "Brunch",
      meals: ["Brunch", "Dinner"],
      minutes: [28, 32],
      appliances: ["air"],
      profile: {
        zh: "简单 · 准备 12 分钟 · 烘烤 16–20 分钟 · 做 2 个",
        en: "Easy · 12 min prep · 16–20 min cooking · makes 2"
      },
      intro: "手抓饼对折包住牛肉、榨菜和葱花，压薄后烤到酥脆。榨菜咸鲜爽脆，不用另外加盐。",
      introEn: "Flaky pancake folded around beef, spring onion and crunchy pickled mustard stem, then pressed flat and air-fried until crisp. The zha cai brings all the salt it needs.",
      airBatch: {
        zh: "2 L 炸篮单层摆放，两个锅盔之间留缝，放不下就分两批。烘焙纸要用食物压住，预热时别单独放纸。",
        en: "Lay the guokui in one layer in the 2 L basket with a gap between them, or cook one at a time. Weigh parchment down with food and never preheat with loose paper."
      },
      ingredients: [
        ingredient("frozen-shou-zhua-bing", "冷冻手抓饼皮", "Frozen Flaky Pancake or Plain Paratha", 1, "张", "staple", { note: "原味或葱香味", noteEn: "plain or spring onion" }),
        ingredient("beef-mince", "牛肉末", "Beef Mince", 120, "g", "protein"),
        ingredient("zha-cai", "榨菜", "Zha Cai (Pickled Mustard Stem)", 25, "g", "produce", { note: "切碎", noteEn: "chopped" }),
        ingredient("spring-onion", "小葱", "Spring Onion", 1, "根", "produce"),
        ingredient("light-soy-sauce", "生抽", "Light Soy Sauce", 1, "小勺", "seasoning"),
        ingredient("oyster-sauce", "蚝油", "Oyster Sauce", 1, "小勺", "seasoning"),
        ingredient("black-pepper", "黑胡椒", "Black Pepper", 0.25, "小勺", "seasoning"),
        water(15, "1 大勺，拌馅用", "1 tbsp, for the filling"),
        ingredient("sesame-seeds", "白芝麻", "White Sesame Seeds", null, "", "seasoning", { note: "少许", noteEn: "a pinch", optional: true })
      ],
      steps: [
        step("调牛肉榨菜馅", "榨菜冲洗后挤干切碎，小葱切葱花。牛肉末加生抽、蚝油、黑胡椒和清水，顺一个方向搅到发黏，再拌入榨菜和葱花。", ["beef-mince", "zha-cai", "spring-onion", "light-soy-sauce", "oyster-sauce", "black-pepper", "water"]),
        step("包馅，压薄", "饼皮室温放 3–5 分钟，能弯折就行。对半切开，每半放一半馅，边缘留 1.5 cm。对折成扇形并捏紧，放在烘焙纸上轻压到约 1.5 cm 厚。表面抹少许水，撒白芝麻。", ["frozen-shou-zhua-bing", "sesame-seeds"]),
        step("先烤一面", "空气炸锅 200°C 预热 3 分钟。连纸放入锅盔，烤 10 分钟。", [], ["air"], "200°C · 10 分钟", [timer("锅盔翻面", 600)]),
        step("翻面，检查肉馅", "翻面再烤 6–10 分钟，颜色太深就降到 180°C。切开最厚处看，肉馅要滚烫、没有粉色。未熟就继续烤。", [], ["air"], "200°C · 再烤 6–10 分钟", [timer("检查肉馅中心", 360, 600)])
      ],
      notes: [
        "馅别贪多。包得太厚，饼皮烤焦了里面还没熟。",
        "时间按 2 L 炸锅估算，第一次做从最短时间开始检查。"
      ]
    },
    {
      id: "vegetable-cheese-ring",
      zh: "蔬菜芝士杯子饼",
      en: "Vegetable & Cheese Pancake Ring",
      aliases: ["手抓饼花环", "芝士蔬菜饼", "杯子饼", "空气炸锅手抓饼", "爆浆芝士饼", "Paratha cheese ring"],
      meal: "Brunch",
      meals: ["Brunch", "Snacks"],
      minutes: [22, 25],
      appliances: ["air", "micro"],
      profile: {
        zh: "简单 · 准备 10 分钟 · 烘烤 12–15 分钟",
        en: "Easy · 10 min prep · 12–15 min cooking"
      },
      intro: "用杯子在手抓饼中间压出位置，围一圈蔬菜和芝士，再把切开的饼皮翻出来，做成一个会拉丝的花环。",
      introEn: "Use a cup as a guide to ring a flaky pancake with vegetables and mozzarella, then fold the cut centre outwards into a golden, stretchy wreath.",
      airBatch: {
        zh: "2 L 炸篮一次烤一个。外缘向内折，成品才放得进去。烘焙纸要用食物压住，预热时别单独放纸。",
        en: "Bake one ring at a time in the 2 L basket. Folding the outer edge inwards helps it fit. Weigh parchment down with food and never preheat with loose paper."
      },
      ingredients: [
        ingredient("frozen-shou-zhua-bing", "冷冻手抓饼皮", "Frozen Flaky Pancake or Plain Paratha", 1, "张", "staple", { note: "原味或葱香味", noteEn: "plain or spring onion" }),
        ingredient("mixed-vegetables", "冷冻混合蔬菜粒", "Frozen Mixed Vegetables", 50, "g", "produce"),
        ingredient("grated-mozzarella", "马苏里拉芝士碎", "Grated Mozzarella", 60, "g", "dairy"),
        ingredient("eggs", "鸡蛋", "Eggs", null, "", "dairy", { note: "打散，少许刷面", noteEn: "beaten, a little for brushing" }),
        ingredient("black-sesame-seeds", "黑芝麻", "Black Sesame Seeds", null, "", "seasoning", { note: "少许", noteEn: "a pinch", optional: true })
      ],
      steps: [
        step("煮熟蔬菜，吸干水分", "冷冻蔬菜按包装用微波炉彻底加热，取 50 g 沥水，再用厨房纸吸干。大块的切成小粒。", ["mixed-vegetables"], ["micro"], "微波按包装"),
        step("用杯子定位，铺馅", "饼皮室温放 3–5 分钟后铺在烘焙纸上。中央倒扣一个口径约 7 cm 的杯子，紧贴杯子铺一圈约 3 cm 宽的蔬菜，再盖上芝士碎。", ["frozen-shou-zhua-bing", "mixed-vegetables", "grated-mozzarella"]),
        step("拿走杯子，切八瓣翻折", "先把杯子拿走，不能放进炸锅。在中间空出的饼皮上切“米”字，得到八个小三角。逐个向外翻，盖住馅料，再把饼的外缘向内折，和尖角捏合。刷蛋液，撒黑芝麻。", ["eggs", "black-sesame-seeds"]),
        step("烤到金黄拉丝", "空气炸锅 180°C 预热 3 分钟。连纸放入，烤 12–15 分钟，不翻面。底部偏软就小心抽掉纸，再烤 2 分钟。稍凉再吃，芝士很烫。", [], ["air"], "180°C · 12–15 分钟", [timer("检查上色和饼底", 720, 900)])
      ],
      notes: [
        "蔬菜一定要吸干，不然饼底容易发软。",
        "时间按 2 L 炸锅估算，第一次做从最短时间开始检查。"
      ]
    },
    {
      id: "folded-pancake-sandwich",
      zh: "手抓饼三明治",
      en: "Folded Flaky Pancake Sandwich",
      aliases: ["折叠手抓饼", "手抓饼口袋三明治", "空气炸锅手抓饼", "火腿芝士手抓饼", "Paratha sandwich", "Folded wrap"],
      meal: "Brunch",
      meals: ["Brunch", "Dinner"],
      minutes: [26, 30],
      appliances: ["air", "micro"],
      profile: {
        zh: "简单 · 准备 10 分钟 · 烘烤 16–20 分钟",
        en: "Easy · 10 min prep · 16–20 min cooking"
      },
      intro: "在手抓饼上切一刀，四份馅料各占一格，再依次折成厚厚的扇形。外皮酥脆，鸡蛋、火腿和芝士层层分明。",
      introEn: "One cut and three folds turn a flaky pancake into a layered pocket of egg, ham, cheese and spinach with a crisp golden shell.",
      airBatch: {
        zh: "2 L 炸篮一次烤一个。饼皮叠了四层，多人份分批烤，不要叠放。",
        en: "Bake one sandwich at a time in the 2 L basket. The pancake is four layers thick, so cook extra portions in batches and do not stack them."
      },
      ingredients: [
        ingredient("frozen-shou-zhua-bing", "冷冻手抓饼皮", "Frozen Flaky Pancake or Plain Paratha", 1, "张", "staple", { note: "原味或葱香味", noteEn: "plain or spring onion" }),
        ingredient("eggs", "鸡蛋", "Eggs", 1, "个", "dairy", { note: "留少许蛋液刷面", noteEn: "save a little for brushing" }),
        ingredient("cooked-ham", "熟火腿", "Cooked Ham", 1, "片", "protein"),
        ingredient("mozzarella-slices", "马苏里拉芝士片", "Mozzarella Slices", 1, "片", "dairy"),
        ingredient("spinach", "嫩菠菜", "Baby Spinach", 10, "g", "produce"),
        ingredient("tomato", "番茄", "Tomato", 2, "片", "produce", { note: "切薄片，去籽", noteEn: "thinly sliced, seeds removed" }),
        ingredient("black-sesame-seeds", "黑芝麻", "Black Sesame Seeds", null, "", "seasoning", { note: "少许", noteEn: "a pinch", optional: true })
      ],
      steps: [
        step("做蛋皮，备好蔬菜", "鸡蛋打散，留 1 小勺刷面。其余倒进平底微波碗，每次加热 20–30 秒，直到完全凝固。菠菜和番茄用厨房纸吸干。", ["eggs", "spinach", "tomato"], ["micro"], "每次 20–30 秒 · 至全熟"),
        step("切一刀，四格铺料", "饼皮室温放 3–5 分钟。从圆心向正下方切一刀，只切到边缘。把饼看成四格，从左下开始顺时针放蛋皮、火腿、芝士，最后一格放菠菜和番茄，边缘留 1 cm。", ["frozen-shou-zhua-bing", "eggs", "cooked-ham", "mozzarella-slices", "spinach", "tomato"]),
        step("折三次，捏紧边缘", "左下格向上折，再向右折，最后向下折，叠成扇形。捏紧外缘，刷上留好的蛋液，撒黑芝麻。", ["eggs", "black-sesame-seeds"]),
        step("先烤一面", "空气炸锅 180°C 预热 3 分钟，放入三明治烤 10 分钟。", [], ["air"], "180°C · 10 分钟", [timer("三明治翻面", 600)]),
        step("翻面，检查夹层", "翻面再烤 6–10 分钟。拨开折边看一下，里层饼皮应该熟透、不发黏。还黏就每次加 2 分钟。", [], ["air"], "180°C · 再烤 6–10 分钟", [timer("检查里层饼皮", 360, 600)])
      ],
      notes: [
        "馅料可以换成熟鸡胸肉或沥干的罐头金枪鱼。不要放生肉，四层饼皮会让中心很难熟透。",
        "时间按 2 L 炸锅估算，第一次做从最短时间开始检查。"
      ]
    },
    {
      id: "yangzhou-fried-rice",
      zh: "扬州炒饭",
      en: "Yangzhou Fried Rice",
      aliases: ["虾仁火腿炒饭", "蛋炒饭", "Yang Chow Fried Rice", "Yeung Chow Fried Rice", "Prawn and Ham Fried Rice"],
      meal: "Dinner",
      minutes: [15, 20],
      appliances: ["pan", "micro"],
      intro: "小炒锅做的一人份扬州炒饭，用虾仁、鸡蛋、熟火腿、豌豆和胡萝卜。生抽从半小勺起加，保留米饭的浅色和虾仁的鲜味。",
      panBatch: {
        zh: "每锅做一人份。小炒锅不好翻动时用约 200 g 米饭。多人份分批炒，豌豆也可以按包装用炉灶煮熟。",
        en: "Cook one serving at a time. Use about 200 g of rice if a full pouch is hard to stir in the small pan. Make extra servings in batches. You can also cook the peas on the hob as directed on the packet."
      },
      ingredients: [
        ingredient("microwave-rice", "熟长粒米饭", "Cooked Long Grain Rice", [200, 250], "g", "staple", {
          note: "Tesco Microwave Long Grain Rice 250 g，一袋是一大份",
          noteEn: "Tesco Microwave Long Grain Rice 250 g, one pouch makes a generous serving",
          productUrl: "https://www.tesco.com/shop/en-GB/products/251679518"
        }),
        ingredient("king-prawns", "去壳生虾仁", "Raw Peeled King Prawns", [60, 80], "g", "protein", {
          note: "Tesco Raw King Prawns 165 g，约半盒",
          noteEn: "Tesco Raw King Prawns 165 g, about half a pack",
          productUrl: "https://www.tesco.com/shop/en-GB/products/264377040"
        }),
        ingredient("cooked-ham", "熟火腿", "Cooked Ham", [40, 50], "g", "protein", {
          note: "Tesco British Cooked Ham Slices 120 g",
          noteEn: "Tesco British Cooked Ham Slices 120 g",
          productUrl: "https://www.tesco.com/shop/en-GB/products/316177140"
        }),
        ingredient("eggs", "鸡蛋", "Eggs", 1, "个", "dairy"),
        ingredient("frozen-peas", "冷冻青豌豆", "Frozen Peas", 30, "g", "produce"),
        ingredient("carrot", "胡萝卜", "Carrot", 30, "g", "produce"),
        springOnion(),
        ingredient("light-soy-sauce", "生抽", "Light Soy Sauce", [0.5, 1], "小勺", "seasoning", {
          note: "Joybuy 李锦记特级鲜味生抽 150 mL",
          noteEn: "Lee Kum Kee Premium Light Soy Sauce 150 mL from Joybuy",
          productUrl: "https://m.joybuy.co.uk/dp/10003467?ref_sku=10557877&siteCode=UK-Site",
          productRetailer: "Joybuy"
        }),
        ingredient("vegetable-oil", "中性食用油", "Neutral Cooking Oil", 2, "小勺", "seasoning"),
        { ...plainSalt("少量"), optional: true },
        { ...whitePepper(), optional: true }
      ],
      steps: [
        step("拨散米饭并切配", "袋装饭开袋前轻捏几下，把饭团捏散。这款 Tesco 米饭可以直接下锅，不用先微波。虾仁用厨房纸吸干，大个的切成两段，另放在专门盛生虾的盘子里。火腿和胡萝卜切约 5 mm 小丁，葱白切末、葱绿切花，鸡蛋打散。冷冻豌豆按包装用微波炉或炉灶煮熟后沥干。", ["microwave-rice", "king-prawns", "cooked-ham", "carrot", "spring-onion", "eggs", "frozen-peas"], ["micro"], "微波炉可选 · 豌豆按包装"),
        {
          ...step("分别炒虾仁和鸡蛋", "虾仁用 1 小勺油按包装炒熟，中途翻动，全部熟透后盛到干净盘里。转中火，加 ½ 小勺油倒入蛋液，边缘开始凝固时用锅铲轻推，炒到凝固成小块后盛出。", ["king-prawns", "eggs", "vegetable-oil"], ["pan"], "虾仁按包装炒熟 · 鸡蛋中火炒至凝固"),
          safety: "生虾的餐具与熟食分开。虾仁应熟透，肉质完全不透明。",
          sourceIds: ["cooking", "separating"]
        },
        step("炒香火腿和配菜", "锅里加剩下的 ½ 小勺油，中火炒香葱白和火腿丁。放入胡萝卜丁炒至熟软，再加已煮熟、沥干的豌豆。", ["vegetable-oil", "spring-onion", "cooked-ham", "carrot", "frozen-peas"], ["pan"], "中火 · 胡萝卜炒至熟软"),
        step("下米饭拨散炒透", "倒入米饭，用锅铲背轻压饭团，再从锅底向上翻。用链接里的 Tesco 袋装饭时，按包装加一点水，翻炒约 3 分钟。用其他米饭时，根据包装或实际热透程度调整。", ["microwave-rice"], ["pan"], "仅上述 Tesco 袋装饭 · 加少量水炒约 3 分钟", [
          timer("Tesco 袋装米饭 · 翻炒检查", 3 * 60)
        ]),
        {
          ...step("虾和蛋回锅后调味", "虾仁和鸡蛋回锅，加 ½ 小勺生抽翻匀，炒到整锅热透。尝味后可再添一点生抽、盐或白胡椒粉。最后撒葱绿，翻两下就出锅。", ["king-prawns", "eggs", "light-soy-sauce", "salt", "white-pepper", "spring-onion"], ["pan"], "炒到整锅热透后出锅"),
          safety: "自煮剩饭应尽快冷却（最好在 1 小时内）、冷藏并在 24 小时内用掉，只复热一次。未加热的袋装饭有剩余时，按手上包装的开封后储存说明处理。",
          sourceIds: ["rice", "chilling"]
        }
      ],
      notes: [
        "虾仁擦干、豌豆沥干、米饭下锅前捏散，炒出来更容易粒粒分明。",
        "熟火腿有咸味，生抽先放半小勺。也可以把熟火腿换成等量熟叉烧。"
      ]
    },
    {
      id: "bacon-mushroom-chicken-rice",
      zh: "培根蘑菇鸡肉饭（KFC 风味）",
      en: "KFC-Style Bacon Mushroom Chicken Rice",
      aliases: ["肯德基", "KFC", "培根蘑菇饭", "蘑菇酱鸡排饭", "奶油蘑菇", "鸡排饭", "盖饭", "Creamy mushroom chicken rice"],
      meal: "Dinner",
      minutes: [30, 40],
      appliances: ["air", "pan", "micro"],
      profile: {
        zh: "简单 · 现成鸡排 · 蘑菇酱约 15 分钟",
        en: "Easy · ready-breaded chicken · sauce in about 15 min"
      },
      intro: "现成的脆皮鸡排配米饭，淋上用口蘑、培根和牛奶煮的浓蘑菇酱。复刻小时候在肯德基吃的那一份。",
      introEn: "Ready-breaded chicken and rice under a thick mushroom sauce made with bacon and milk. A home version of a much-missed KFC rice plate.",
      panBatch: {
        zh: "下方用量为一人份。2 L 炸篮一次烤一块鸡排，多人份分批。蘑菇酱可以一锅做两人份，煮稠的时间会长一点。",
        en: "Amounts are for one serving. Air-fry one fillet at a time in the 2 L basket. You can make two servings of sauce in one pan, allowing a little longer for it to thicken."
      },
      recipeLinks: [
        { zh: "小红书原视频 · 好菜（用量和做法有调整）", en: "Original Rednote video · 好菜 (adapted)", url: "https://www.xiaohongshu.com/discovery/item/6b2dd8d2000000000d03b279?xsec_token=ABYEZd1ZQ4Mr7lxZLqRSWsq4nOF7CqugWPcs12ajnZFtk=&xsec_source=pc_share" }
      ],
      ingredients: [
        ingredient("breaded-chicken-fillet", "冷冻裹粉鸡排", "Frozen Breaded Chicken Fillet", 1, "块", "protein"),
        ingredient("microwave-rice", "即食米饭", "Microwave Rice", [150, 200], "g", "staple"),
        ingredient("mushrooms", "口蘑", "White Mushrooms", 100, "g", "produce"),
        ingredient("bacon", "培根", "Bacon", 1, "片", "protein"),
        ingredient("onion", "洋葱", "Onion", 25, "g", "produce"),
        ingredient("butter", "黄油", "Butter", 10, "g", "dairy", { note: "分两次放", noteEn: "in two halves" }),
        ingredient("plain-flour", "普通面粉", "Plain Flour", 5, "g", "staple", { note: "约 2 小勺", noteEn: "about 2 tsp" }),
        ingredient("whole-milk", "常温全脂牛奶", "Whole Milk", 50, "ml", "dairy", { note: "提前拿出冰箱", noteEn: "at room temperature" }),
        water([25, 50], "温水，调稠度用", "warm, to thin the sauce"),
        ingredient("mixed-vegetables", "冷冻杂蔬粒", "Frozen Mixed Vegetables", 50, "g", "produce"),
        ingredient("vegetable-oil", "中性食用油", "Neutral Cooking Oil", 0.5, "小勺", "seasoning"),
        pepper("少许"),
        ingredient("sugar", "白糖", "Granulated Sugar", null, "", "seasoning", { note: "一小撮", noteEn: "a pinch" }),
        ingredient("salt", "盐", "Salt", null, "", "seasoning", { note: "最后尝味再加", noteEn: "to taste, at the end", optional: true }),
        ingredient("pickled-celtuce", "即食莴笋", "Pickled Celtuce", null, "", "produce", { note: "少许，还原原版配菜", noteEn: "a little, as in the original", optional: true })
      ],
      steps: [
        step("先烤鸡排", "按鸡排包装预热空气炸锅，单层放入，中途翻面。到时间后切开最厚处，肉要滚烫、没有粉色。没熟就继续烤。", ["breaded-chicken-fillet"], ["air"], "温度和时间按包装"),
        step("趁这时候备料", "口蘑去梗切片，培根和洋葱切小丁。牛奶放到不冰手，面粉称好。", ["mushrooms", "bacon", "onion", "whole-milk", "plain-flour"]),
        step("煎脆培根", "小炒锅放油，中火把培根丁煎到出油、边缘焦黄，盛出备用。锅里的油留着。", ["vegetable-oil", "bacon"], ["pan"], "中火 · 至焦黄"),
        step("炒洋葱和口蘑", "用培根油把洋葱炒到半透明。放一半黄油和全部口蘑，撒黑胡椒，炒到口蘑明显出汁、边缘微微上色。", ["onion", "butter", "mushrooms", "black-pepper"], ["pan"], "中火 · 约 5 分钟", [timer("口蘑 · 检查出汁上色", 300)]),
        step("炒面粉", "转小火，把口蘑拨到一边。空出的地方放剩下的黄油，化开后加面粉，炒约 1 分钟到没有干粉，再和口蘑拌匀。", ["butter", "plain-flour"], ["pan"], "小火 · 约 1 分钟"),
        step("少量多次加牛奶", "先倒一小口牛奶，搅匀再加下一口。牛奶加完后，同样分次加 25 ml 温水，搅到没有结块。小火煮 2–3 分钟，到酱能挂在勺子上。太稠就再补一点水。", ["whole-milk", "water"], ["pan"], "小火 · 2–3 分钟", [timer("蘑菇酱 · 检查稠度", 120, 180)]),
        step("热米饭和杂蔬", "米饭和杂蔬粒分别按包装用微波炉彻底加热，杂蔬沥干。", ["microwave-rice", "mixed-vegetables"], ["micro"], "按包装"),
        step("调味，装盘", "培根倒回酱里，加一小撮糖拌匀，尝过再决定放不放盐。盛饭，摆上切好的鸡排、杂蔬和莴笋，淋上蘑菇酱。", ["bacon", "sugar", "salt", "breaded-chicken-fillet", "microwave-rice", "mixed-vegetables", "pickled-celtuce"])
      ],
      notes: [
        "鸡排和培根都有咸味，盐最后再加，常常不用放。",
        "蘑菇酱放凉会变稠，重新加热时补一点温水。多做的酱夹面包也好吃，冷藏后 2 天内吃完。"
      ]
    },
    {
      id: "teriyaki-beef-rice",
      zh: "照烧肥牛饭（吉野家风味）",
      en: "Yoshinoya-Style Teriyaki Beef Rice",
      aliases: ["吉野家", "肥牛饭", "牛丼", "洋葱肥牛", "盖饭", "Gyudon", "Beef bowl", "Yoshinoya"],
      meal: "Dinner",
      minutes: [15, 20],
      appliances: ["pan", "micro"],
      profile: {
        zh: "简单 · 准备 5 分钟 · 烹饪 10–15 分钟",
        en: "Easy · 5 min prep · 10–15 min cooking"
      },
      intro: "肥牛先焯水去浮沫，再和炒香的洋葱一起裹上咸甜浓稠的照烧汁，盖在热米饭上。西兰花和煎蛋按喜好加。",
      introEn: "Thin beef and plenty of sweet onion in a thick, glossy teriyaki-style sauce, served over hot rice. Add broccoli or a fried egg if you like.",
      panBatch: {
        zh: "每锅做一人份。两人份可以一起焯水，再分两次裹汁，小炒锅太满不容易收浓。",
        en: "Cook one serving at a time. You can blanch beef for two together, then sauce it in two batches so the small pan is not too full to thicken."
      },
      recipeLinks: [
        { zh: "小红书原视频 · 民用午餐（用量和做法有调整）", en: "Original Rednote video · 民用午餐 (adapted)", url: "https://www.xiaohongshu.com/discovery/item/6af06d7e000000000e00dc3e?xsec_token=ABba-fj7fLBhlkPnZeBcBiMIvGQfpjN-2dchtX-LylqAk=&xsec_source=pc_share" }
      ],
      ingredients: [
        ingredient("sliced-beef-rolls", "肥牛卷", "Sliced Beef Rolls", 120, "g", "protein"),
        ingredient("onion", "洋葱", "Onion", 100, "g", "produce", { note: "约半个，多放更甜", noteEn: "about half, more is sweeter" }),
        ingredient("microwave-rice", "即食米饭", "Microwave Rice", [150, 250], "g", "staple"),
        ingredient("broccoli", "西兰花", "Broccoli", 50, "g", "produce", { note: "配菜", noteEn: "to serve", optional: true }),
        ingredient("eggs", "鸡蛋", "Egg", 1, "个", "dairy", { note: "煎蛋配菜", noteEn: "fried, to serve", optional: true }),
        ingredient("light-soy-sauce", "生抽", "Light Soy Sauce", 2, "小勺", "seasoning"),
        ingredient("dark-soy-sauce", "老抽", "Dark Soy Sauce", 1, "小勺", "seasoning"),
        ingredient("oyster-sauce", "蚝油", "Oyster Sauce", 1, "小勺", "seasoning"),
        ingredient("honey", "蜂蜜", "Honey", 1, "小勺", "seasoning"),
        ingredient("cornflour", "玉米淀粉", "Cornflour", 1, "小勺", "staple"),
        pepper("少许"),
        water(60, "4 大勺，调料汁用", "4 tbsp, for the sauce"),
        ingredient("fresh-ginger", "姜", "Fresh Ginger", 2, "片", "produce", { optional: true }),
        ingredient("vegetable-oil", "中性食用油", "Neutral Cooking Oil", 2, "小勺", "seasoning")
      ],
      steps: [
        step("调料汁，切配", "生抽、老抽、蚝油、蜂蜜、玉米淀粉、黑胡椒和 60 ml 清水搅匀。洋葱切丝，姜切片。要配西兰花的话，洗净切成小朵。", ["light-soy-sauce", "dark-soy-sauce", "oyster-sauce", "honey", "cornflour", "black-pepper", "water", "onion", "fresh-ginger", "broccoli"]),
        step("焯西兰花和肥牛", "小炒锅烧开半锅水。西兰花先下锅煮 2–3 分钟，能用叉子扎透就捞出，不放可跳过。同一锅水再放姜片，把肥牛抖散下锅。水再次沸腾后煮 1–2 分钟，到全部变色、没有粉色。撇去浮沫，捞出沥干，倒掉水并擦干锅。", ["broccoli", "fresh-ginger", "sliced-beef-rolls"], ["pan"], "西兰花 2–3 分钟 · 肥牛复沸后 1–2 分钟", [timer("西兰花 · 检查软度（可选）", 120, 180), timer("肥牛 · 复沸后检查", 60, 120)]),
        step("煎一个蛋（可选）", "不加蛋就跳过这步。锅里放 1 小勺油，中火煎蛋，煎到蛋白凝固，蛋黄按喜好决定生熟。盛出备用。", ["vegetable-oil", "eggs"], ["pan"], "中火"),
        step("炒香洋葱", "锅里放 1 小勺油，中火把洋葱炒软，边缘微微上色。", ["vegetable-oil", "onion"], ["pan"], "中火 · 约 4 分钟", [timer("洋葱 · 检查软度", 240)]),
        step("裹上照烧汁", "放回肥牛。料汁再搅一下倒入锅中，中火翻炒 1–2 分钟，到汤汁变稠、裹住牛肉。", ["sliced-beef-rolls"], ["pan"], "中火 · 1–2 分钟"),
        step("盖在米饭上", "米饭按包装加热后盛碗，铺上肥牛和洋葱。喜欢的话，旁边摆西兰花，或放上煎蛋。", ["microwave-rice", "broccoli", "eggs"], ["micro"], "米饭按包装")
      ],
      notes: [
        "玉米淀粉容易沉底，下锅前一定再搅一次。",
        "焯水也可以用电煮锅，水和食材要低于 MAX。",
        "孕妇、老人、小孩和免疫力较弱的人，蛋黄也要煎到全熟，或买有 British Lion 标志的鸡蛋。"
      ]
    },
    {
      id: "cheesy-tomato-beef-rice",
      zh: "芝士番茄肥牛饭",
      en: "Cheesy Tomato Beef Rice",
      aliases: ["番茄肥牛", "番茄肥牛饭", "芝士肥牛饭", "盖饭", "Tomato beef rice bowl", "Cheese beef rice"],
      meal: "Dinner",
      minutes: [20, 25],
      appliances: ["pan", "micro"],
      profile: {
        zh: "简单 · 准备 5 分钟 · 烹饪 15–20 分钟",
        en: "Easy · 5 min prep · 15–20 min cooking"
      },
      intro: "番茄炒到软烂出汁，煮成酸甜浓郁的酱，再裹上肥牛，铺一层融化的芝士。很下饭。",
      introEn: "Tomatoes cooked down to a rich, tangy sauce with thin slices of beef, finished with melted cheese over hot rice.",
      panBatch: {
        zh: "每锅做一人份，番茄更容易收浓。多人份分批做。",
        en: "Cook one serving at a time so the tomatoes reduce properly. Make extra servings in batches."
      },
      ingredients: [
        ingredient("sliced-beef-rolls", "肥牛卷", "Sliced Beef Rolls", 120, "g", "protein"),
        ingredient("tomato", "番茄", "Tomato", 2, "个", "produce", { approx: { amount: 300, unit: "g" } }),
        ingredient("onion", "洋葱", "Onion", 40, "g", "produce"),
        freshGarlic(),
        ingredient("grated-mozzarella", "马苏里拉芝士碎", "Grated Mozzarella", 30, "g", "dairy", {
          choices: [ingredient("cheese-slices", "芝士片", "Cheese Slices", 1, "片", "dairy")]
        }),
        ingredient("microwave-rice", "即食米饭", "Microwave Rice", [150, 250], "g", "staple"),
        ingredient("ketchup", "番茄酱", "Tomato Ketchup", 1, "大勺", "seasoning"),
        ingredient("light-soy-sauce", "生抽", "Light Soy Sauce", 2, "小勺", "seasoning"),
        ingredient("oyster-sauce", "蚝油", "Oyster Sauce", 1, "小勺", "seasoning"),
        ingredient("sugar", "白糖", "Granulated Sugar", 0.5, "小勺", "seasoning"),
        pepper("少许"),
        water(80, "煮酱用", "for the sauce"),
        ingredient("vegetable-oil", "中性食用油", "Neutral Cooking Oil", 1, "小勺", "seasoning")
      ],
      steps: [
        step("切配", "番茄切小块，洋葱切丝，蒜切末。", ["tomato", "onion", "garlic-clove"]),
        step("肥牛焯水", "小炒锅烧开半锅水，把肥牛抖散下锅。水再次沸腾后煮 1–2 分钟，到全部变色、没有粉色。捞出沥干，倒掉水并擦干锅。", ["sliced-beef-rolls"], ["pan"], "复沸后 1–2 分钟", [timer("肥牛 · 复沸后检查", 60, 120)]),
        step("把番茄炒出汁", "锅里放油，中火炒香洋葱和蒜。放入番茄炒 4–5 分钟，用锅铲压一压，到软烂出汁。", ["vegetable-oil", "onion", "garlic-clove", "tomato"], ["pan"], "中火 · 4–5 分钟", [timer("番茄 · 检查出汁", 240, 300)]),
        step("煮成浓酱", "加番茄酱、生抽、蚝油、糖和 80 ml 清水，煮 3–4 分钟到略微浓稠。", ["ketchup", "light-soy-sauce", "oyster-sauce", "sugar", "water"], ["pan"], "中小火 · 3–4 分钟", [timer("番茄酱汁 · 检查浓稠度", 180, 240)]),
        step("放肥牛，化芝士", "肥牛回锅煮约 1 分钟，撒黑胡椒，尝一下咸淡。芝士铺在表面，关火盖盖焖 1 分钟到融化。", ["sliced-beef-rolls", "black-pepper", "grated-mozzarella"], ["pan"], "关火焖 1 分钟", [timer("芝士 · 焖化", 60)]),
        step("盖在米饭上", "米饭按包装加热后盛碗，把芝士番茄肥牛连汁一起盖上去。", ["microwave-rice"], ["micro"], "米饭按包装")
      ],
      notes: [
        "想拉丝就用马苏里拉。芝士片化开后更像奶酱，也更咸，生抽先放 1 小勺。",
        "番茄不够熟、偏酸时，糖可以加到 1 小勺。"
      ]
    },
    {
      id: "tomato-egg-rice",
      zh: "番茄炒蛋盖饭",
      en: "Tomato & Egg Rice",
      aliases: ["西红柿炒鸡蛋", "西红柿炒蛋", "番茄炒鸡蛋", "西红柿鸡蛋盖饭", "盖饭", "家常菜", "Tomato egg stir-fry", "Chinese tomato and eggs"],
      meal: "Brunch",
      meals: ["Brunch", "Dinner"],
      minutes: [15, 20],
      appliances: ["pan", "micro"],
      profile: {
        zh: "简单 · 准备 5 分钟 · 烹饪 10–15 分钟",
        en: "Easy · 5 min prep · 10–15 min cooking"
      },
      intro: "鸡蛋炒得蓬松，番茄煮到软烂出汁，酸甜的汤汁连蛋一起盖在热米饭上。",
      introEn: "Fluffy scrambled eggs in a sweet and tangy tomato sauce, spooned over hot rice with all the juices.",
      panBatch: {
        zh: "每锅做一人份。多人份分批做，番茄才容易收浓，鸡蛋也不会炒碎。",
        en: "Cook one serving at a time so the tomatoes reduce properly and the eggs stay in large pieces. Make extra servings in batches."
      },
      ingredients: [
        ingredient("eggs", "鸡蛋", "Eggs", 2, "个", "dairy"),
        ingredient("tomato", "番茄", "Tomato", 2, "个", "produce", { approx: { amount: 300, unit: "g" } }),
        ingredient("microwave-rice", "即食米饭", "Microwave Rice", [150, 250], "g", "staple", { note: "也可以用自己煮的米饭", noteEn: "or freshly cooked rice" }),
        springOnion(),
        { ...freshGarlic(), optional: true },
        ingredient("vegetable-oil", "中性食用油", "Neutral Cooking Oil", 3, "小勺", "seasoning", { note: "分两次放", noteEn: "in two parts" }),
        ingredient("sugar", "白糖", "Granulated Sugar", 1, "小勺", "seasoning"),
        ingredient("light-soy-sauce", "生抽", "Light Soy Sauce", 1, "小勺", "seasoning"),
        ingredient("salt", "盐", "Salt", 0.25, "小勺", "seasoning", { note: "分两次放", noteEn: "in two parts" }),
        ingredient("ketchup", "番茄酱", "Tomato Ketchup", 1, "大勺", "seasoning", { note: "番茄不够红、不够酸时加", noteEn: "if the tomatoes lack colour or tang", optional: true }),
        ingredient("cornflour", "玉米淀粉", "Cornflour", 1, "小勺", "staple", { note: "让汤汁更稠", noteEn: "for a thicker sauce", optional: true }),
        water(80, "50 ml 煮汤汁，2 大勺调淀粉", "50 ml for the sauce, 2 tbsp for the cornflour")
      ],
      steps: [
        step("备料，打蛋", "番茄切小块，蒜切末，葱白和葱绿分开切。鸡蛋加一小撮盐打散。要勾芡的话，玉米淀粉加 2 大勺清水调匀。", ["tomato", "garlic-clove", "spring-onion", "eggs", "salt", "cornflour", "water"]),
        step("先炒鸡蛋", "锅里放 2 小勺油，中大火烧热，倒入蛋液。边缘凝固后轻轻推成大块，刚凝固就盛出。", ["vegetable-oil", "eggs"], ["pan"], "中大火 · 刚凝固就盛出"),
        step("把番茄炒出汁", "再放 1 小勺油，中火炒香葱白和蒜。倒入番茄炒 3–4 分钟，边炒边压，到软烂出汁。", ["vegetable-oil", "spring-onion", "garlic-clove", "tomato"], ["pan"], "中火 · 3–4 分钟", [timer("番茄 · 检查出汁", 180, 240)]),
        step("调味，煮汤汁", "加糖、生抽、番茄酱和 50 ml 清水，煮约 2 分钟。", ["sugar", "light-soy-sauce", "ketchup", "water"], ["pan"], "中火 · 约 2 分钟", [timer("番茄汤汁 · 检查浓稠度", 120)]),
        step("收汁，鸡蛋回锅", "淀粉水再搅一下倒入锅中，煮到汤汁能挂勺，不勾芡就多煮一会儿。倒回鸡蛋翻匀，再煮约 30 秒，让蛋吸汁并完全熟透。尝过再补盐。", ["cornflour", "eggs", "salt"], ["pan"], "中小火 · 鸡蛋回锅后约 30 秒"),
        step("盖在米饭上", "即食米饭按包装加热后盛碗，把番茄炒蛋连汤带汁盖上去，撒葱绿。", ["microwave-rice", "spring-onion"], ["micro"], "米饭按包装")
      ],
      notes: [
        "汤汁要比平时配菜吃的多一点，拌饭才香。",
        "番茄偏酸就多加半小勺糖。放了番茄酱的话，糖和盐都先少放，尝过再补。"
      ]
    },
    {
      id: "chilli-oil-roast-beef",
      zh: "红油凉拌牛肉",
      en: "Roast Beef with Chilli Oil",
      aliases: ["凉拌牛肉", "免开火凉拌牛肉", "Tesco 牛肉片", "Cold Roast Beef", "Chilli Oil Beef"],
      meal: "Dinner",
      minutes: [3, 5],
      timeNote: "免开火",
      appliances: [],
      intro: "把冷藏即食烤牛肉片撕开，拌上酸香的红油汁和香菜。一包 90 g 是一份，红油从一小勺起加。",
      portionAdvice: {
        zh: "每份用一包 90 g 牛肉片。多人份按比例加肉和调料，红油先少放，拌匀尝味后再添。",
        en: "Allow one 90 g pack of beef per serving. Scale the meat and dressing for more portions, and add extra chilli oil after tasting."
      },
      recipeLinks: [
        { zh: "小红书原视频 · 张鱼小婉子", en: "Original Rednote video · Zhangyu Xiaowanzi", url: "https://xhslink.cn/o/1GsTlcsY6zO" }
      ],
      ingredients: [
        ingredient("cooked-roast-beef-slices", "即食熟烤牛肉片", "Ready-to-Eat Roast Beef Slices", 90, "g", "protein", {
          note: "Tesco British Roast Beef Slices 90 g，一份一包",
          noteEn: "Tesco British Roast Beef Slices 90 g, one pack per serving",
          productUrl: "https://www.tesco.com/shop/en-GB/products/311807538"
        }),
        ingredient("coriander", "香菜", "Coriander", 8, "g", "produce", {
          note: "一小把",
          noteEn: "a small handful"
        }),
        soyTeaspoon(),
        ingredient("chinese-black-vinegar", "镇江香醋", "Chinkiang Black Vinegar", [1, 2], "小勺", "seasoning"),
        ingredient("sugar", "白砂糖", "Granulated Sugar", 0.25, "小勺", "seasoning"),
        ingredient("chilli-oil", "红油", "Chilli Oil", [1, 2], "小勺", "seasoning"),
        ingredient("garlic-clove", "蒜", "Garlic", 1, "瓣", "produce", { optional: true }),
        ingredient("sesame-seeds", "熟白芝麻", "Toasted White Sesame Seeds", 0.5, "小勺", "seasoning", { optional: true }),
        ingredient("fresh-red-chilli", "小米辣", "Fresh Red Chilli", 0.5, "根", "produce", { optional: true })
      ],
      steps: [
        {
          ...step("撕牛肉片并洗香菜", "把冷藏即食烤牛肉片撕成一口大小，放进干净的碗里。香菜洗净沥干，切成小段。", ["cooked-roast-beef-slices", "coriander"]),
          safety: "选冷藏的即食熟烤牛肉片，按包装冷藏并在食用期限内使用。开封后剩余牛肉片按包装说明保存。",
          sourceIds: ["chilling"]
        },
        step("调红油汁", "每 90 g 牛肉用 1 小勺生抽、1–2 小勺香醋和 ¼ 小勺白砂糖，搅至糖化开。先加 1 小勺红油，喜欢蒜香或更辣的话，加剁细的蒜或小米辣。", ["light-soy-sauce", "chinese-black-vinegar", "sugar", "chilli-oil", "garlic-clove", "fresh-red-chilli"]),
        step("拌匀装盘", "把红油汁淋到牛肉上拌匀，尝一口再决定要不要多加 1 小勺红油。最后加香菜和可选的熟白芝麻，轻拌后上桌。", ["cooked-roast-beef-slices", "chilli-oil", "coriander", "sesame-seeds"])
      ],
      notes: [
        "复刻视频风味可以选翠宏红油，也可以用手边的中式辣椒油。烤牛肉片本身带咸味，通常不用额外加盐。",
        "视频用了两包牛肉。这里的调味用量按一包 90 g 整理。"
      ]
    },
    {
      id: "pineapple-beef-skewers",
      zh: "菠萝牛肉串",
      en: "Pineapple Beef Skewers",
      aliases: ["凤梨牛肉串", "烧烤", "烤牛肉", "BBQ", "Beef kebabs"],
      meal: "Snacks",
      minutes: [40],
      appliances: ["air"],
      profile: {
        zh: "简单 · 准备 10 分钟 · 冷藏腌制 15 分钟 · 烘烤 15 分钟",
        en: "Easy · 10 min prep · 15 min marinating · 15 min cooking"
      },
      intro: "菠萝边缘烤得微焦，咬开还有果汁。牛肉用生抽和蚝油打底，跟酸甜的菠萝交替串起来，每一口都有两种滋味。",
      introEn: "Juicy pineapple caramelises at the edges and cuts through the savoury soy and oyster sauce on the beef. Alternate the two so you get a little of each in every bite.",
      airBatch: {
        zh: "美的 2 L 炸锅用短竹签，签头远离加热管。摆不下就分批，或把牛肉和菠萝直接铺成一层。",
        en: "Use short skewers in the 2 L Midea and keep the tips clear of the element. Cook in batches or lay the pieces flat in one layer without skewers."
      },
      ingredients: [
        ingredient("steak-choice", "牛排或牛肉块", "Beef Steak / Diced Beef", [150, 200], "g", "protein"),
        ingredient("pineapple", "菠萝块", "Pineapple Chunks", 100, "g", "produce"),
        ingredient("light-soy-sauce", "生抽", "Light Soy Sauce", 1, "大勺", "seasoning"),
        ingredient("oyster-sauce", "蚝油", "Oyster Sauce", 0.5, "大勺", "seasoning"),
        ingredient("sugar", "白糖", "Sugar", 0.5, "小勺", "seasoning"),
        ingredient("bbq-seasoning", "烧烤调味料", "BBQ Seasoning", null, "", "seasoning", { note: "适量", noteEn: "to taste" }),
        ingredient("vegetable-oil", "食用油", "Cooking Oil", null, "", "seasoning", { note: "少许", noteEn: "a little" })
      ],
      steps: [
        step("切块，拌入调味料", "先沥干菠萝，切成一口大小。用另一块砧板把牛排切成大小相近的方块。牛肉拌入生抽、蚝油、白糖和烧烤料，抓匀至表面均匀挂汁。", ["steak-choice", "pineapple", "light-soy-sauce", "oyster-sauce", "sugar", "bbq-seasoning"]),
        step("冷藏腌制", "盖好牛肉，放入冰箱腌 15 分钟。菠萝先放在一旁，等到穿串时再加。", ["steak-choice"], [], "冷藏 · 15 分钟", [timer("腌好后穿串", 900)]),
        step("穿串，先烤一面", "牛肉和菠萝交替穿上短竹签，表面薄薄刷油。串与串之间留出空隙，放进炸篮先烤 7 分钟。剩余的生肉腌汁丢弃。", ["steak-choice", "pineapple", "vegetable-oil"], ["air"], "200°C · 7 分钟", [timer("翻面", 420)]),
        step("翻面烤熟", "用夹子逐串翻面，散铺的就逐块翻动。继续烤约 8 分钟，留意菠萝上色。取最大一块牛肉切开检查。需彻底烹熟的牛肉，中心要滚烫、没有粉色。未熟就续烤再查，装入干净的盘子。", ["steak-choice", "pineapple"], ["air"], "200°C · 再烤 8 分钟", [timer("检查牛肉中心", 480)])
      ],
      notes: [
        "Tesco 可买西冷牛排和鲜切菠萝，Joybuy 可找生抽、蚝油和短竹签。烧烤料若含盐，先少放。"
      ]
    },
    {
      id: "shrimp-egg-cups",
      zh: "虾扯蛋（虾仁鸡蛋杯）",
      en: "Shrimp and Egg Cups",
      aliases: ["虾扯蛋", "虾仁鸡蛋杯", "虾仁烤蛋", "Prawn egg cups", "高蛋白"],
      meal: "Snacks",
      minutes: [20],
      appliances: ["air"],
      profile: {
        zh: "简单 · 准备 5 分钟 · 烘烤 15 分钟 · 不含解冻",
        en: "Easy · 5 min prep · 15 min cooking · plus defrosting"
      },
      intro: "一只小杯里有弹嫩的虾仁、咸香的火腿丁和一整颗鸡蛋。烤到蛋白刚好凝固，撒点葱花，配吐司就能当早餐。",
      introEn: "A whole egg bakes around plump prawns and little cubes of ham. Finish with spring onion and serve on toast for breakfast, or eat straight from the cup.",
      airBatch: {
        zh: "每个耐高温小锡纸碗打 1 个蛋，装到七八分满。用适合空炸的碗，在 2 L 炸篮中放稳，碗边留空，放不下就分次烤。",
        en: "Use one egg per small air-fryer-safe foil cup. Fill only 70–80% full. Stand the cups securely with space around them in the 2 L basket and cook in batches if needed."
      },
      ingredients: [
        ingredient("eggs", "鸡蛋", "Eggs", [1, 2], "个", "dairy"),
        ingredient("king-prawns", "去壳虾仁", "Peeled King Prawns", [3, 6], "只", "protein"),
        ingredient("cooked-ham", "熟火腿丁", "Diced Ham", 20, "g", "protein"),
        ingredient("spring-onion", "小葱", "Spring Onion", null, "", "produce", { note: "少许", noteEn: "a little" }),
        ingredient("light-soy-sauce", "生抽", "Light Soy Sauce", null, "", "seasoning", { note: "少许", noteEn: "a splash" })
      ],
      steps: [
        step("备好虾仁和配料", "火腿切小丁，小葱切葱花。冷冻虾仁提前按包装在冰箱里充分解冻，沥干后用厨房纸吸掉表面水分。", ["king-prawns", "cooked-ham", "spring-onion"]),
        step("每杯打一个蛋", "将锡纸碗放平，每碗打入一个鸡蛋。沿蛋黄周围摆上虾仁，分撒火腿丁和葱花，滴少许生抽。虾仁大就切成两段，避免叠在一起。", ["eggs", "king-prawns", "cooked-ham", "spring-onion", "light-soy-sauce"]),
        step("烤至蛋液凝固", "把装好的小碗单层放稳，160°C 烤约 15 分钟，无需翻面。杯子较深时，中心会比边缘慢熟。", [], ["air"], "160°C · 15 分钟", [timer("检查鸡蛋和虾仁", 900)]),
        step("检查中心再取出", "确认蛋白、蛋黄都已凝固，切开最厚的虾仁，虾肉应紧实、不透明。若还有流动蛋液或虾肉仍透亮，继续烤熟。戴隔热手套，托住碗底取出。", [])
      ],
      notes: [
        "Tesco 的去壳生虾仁和熟火腿片都合适。火腿本身有咸味，生抽点几滴就够。"
      ]
    },
    {
      id: "banana-oat-cake",
      zh: "香蕉燕麦蛋糕",
      en: "Banana Oat Cake",
      aliases: ["香蕉蛋糕", "烤燕麦", "香蕉燕麦糕", "Baked oats", "下午茶"],
      meal: "Snacks",
      minutes: [30],
      appliances: ["air"],
      profile: {
        zh: "简单 · 准备 5 分钟 · 烘烤 25 分钟",
        en: "Easy · 5 min prep · 25 min cooking"
      },
      intro: "熟香蕉压成泥就能给燕麦蛋糕添甜味，不用另加糖或面粉。表面有烤香的坚果，里面柔软湿润，适合早餐或运动后加餐。",
      introEn: "Ripe banana sweetens this soft, moist oat cake without added sugar or flour. Chopped nuts toast on top as it bakes. Try it for breakfast or after a workout.",
      airBatch: {
        zh: "用适合 2 L 炸篮的耐高温锡纸碗或小烤碟，四周留空。蛋奶糊装到容器的 70%–80% 即可，剩下的分碗烤。",
        en: "Choose an air-fryer-safe foil dish or ramekin that leaves space in the 2 L basket. Fill it only 70–80% full and bake any extra mixture separately."
      },
      ingredients: [
        ingredient("banana", "香蕉", "Banana", 1, "根", "produce"),
        ingredient("porridge-oats", "燕麦片", "Porridge Oats", 2, "大勺", "staple"),
        ingredient("eggs", "鸡蛋", "Egg", 1, "个", "dairy"),
        ingredient("milk", "牛奶", "Milk", 70, "ml", "dairy"),
        ingredient("mixed-nuts", "混合坚果", "Mixed Nuts", null, "", "protein", { note: "适量", noteEn: "to taste" }),
        ingredient("vegetable-oil", "食用油", "Cooking Oil", null, "", "seasoning", { note: "少许", noteEn: "a little" })
      ],
      steps: [
        step("压香蕉泥", "选表皮带褐色斑点的熟香蕉。去皮放进碗里，用叉背压成泥，留一点小果粒也可以。", ["banana"]),
        step("拌匀燕麦蛋奶糊", "加入燕麦片，打入鸡蛋，倒入牛奶。用叉子搅到看不见成团的蛋白，刮起碗底的燕麦拌匀。", ["porridge-oats", "eggs", "milk"]),
        step("刷油装碗，撒坚果", "在小烤碗底部和内壁薄薄刷油，倒入混合液。坚果切碎撒在表面，用勺背轻压，让坚果沾住蛋奶糊。", ["vegetable-oil", "mixed-nuts"]),
        step("烤到中心凝固", "将烤碗平稳放进炸篮，160°C 烤约 25 分钟。无需翻面。后段留意坚果颜色，避免烤焦。", [], ["air"], "160°C · 25 分钟", [timer("检查蛋糕中心", 1500)]),
        step("检查后稍微放凉", "在最厚处插入干净的小刀，中心可以湿润，但不能有流动的生蛋液。未凝固就续烤再查。戴隔热手套取出，稍凉后沿碗边划一圈再脱模。", [])
      ],
      notes: [
        "在 Tesco 找原味 Porridge Oats 和混合坚果。香蕉越熟，甜味越明显。用浅碗烤，中心更容易熟透。"
      ]
    },
    {
      id: "butter-baked-apples",
      zh: "黄油烤苹果",
      en: "Butter-Baked Apples",
      aliases: ["肉桂烤苹果", "烤苹果", "Baked apple", "甜品"],
      meal: "Snacks",
      minutes: [25],
      appliances: ["air"],
      profile: {
        zh: "简单 · 准备 5 分钟 · 烘烤 20 分钟",
        en: "Easy · 5 min prep · 20 min cooking"
      },
      intro: "把黄油放进挖去果核的小窝里，烤出的果汁和糖就成了热乎乎的酱汁。苹果边缘微焦，果肉柔软，用勺子挖着吃正合适。",
      introEn: "Butter melts into the hollow of each apple half, mixing with sugar and warm apple juices. Spoon the sauce over the soft fruit and lightly caramelised edges.",
      airBatch: {
        zh: "2 L 炸篮内把两半苹果切面朝上并排放稳。可用适合空炸的浅烤碟接住果汁，碟边留空。多人份分批烤。",
        en: "Set the halves side by side, cut-side up, in the 2 L basket. An air-fryer-safe shallow dish can catch the juices. Leave space around it and cook extra portions separately."
      },
      ingredients: [
        ingredient("apple", "苹果", "Apple", 1, "个", "produce"),
        ingredient("butter", "无盐黄油", "Unsalted Butter", [10, 15], "g", "dairy"),
        ingredient("sugar", "白糖", "Granulated Sugar", [1, 2], "小勺", "seasoning"),
        ingredient("ground-cinnamon", "肉桂粉", "Ground Cinnamon", null, "", "seasoning", { note: "少许", noteEn: "a pinch", optional: true })
      ],
      steps: [
        step("对半切开，挖去果核", "苹果洗净擦干，带皮纵向切成两半。用小勺挖去果核，留一个小窝，别挖穿底部。", ["apple"]),
        step("填入黄油，撒糖", "把黄油分成两块，各放进一半苹果的凹处。把白糖均匀撒在切面上，喜欢肉桂香就再撒一小撮肉桂粉。", ["butter", "sugar", "ground-cinnamon"]),
        step("切面朝上烘烤", "把苹果平稳放好，两半之间略留空隙。180°C 烤约 20 分钟，中途保持切面朝上，让黄油和果汁留在果肉里。", [], ["air"], "180°C · 20 分钟", [timer("用叉子试软硬", 1200)]),
        step("试软硬，淋回果汁", "黄油融化后，用叉子轻戳最厚的果肉，能轻松插入就好。若仍硬，继续烤一会儿。把烤碟里的果汁舀回苹果上，稍凉再吃。", [])
      ],
      notes: [
        "Tesco 的 Gala 苹果偏甜，白糖可从 1 茶匙开始。配一勺原味酸奶或香草冰淇淋，冷热口感都好。"
      ]
    },
    {
      id: "sweet-corn-pancake",
      zh: "香甜玉米烙",
      en: "Sweet Corn Pancake",
      aliases: ["黄金玉米烙", "玉米饼", "玉米烙", "sweetcorn pancake", "甜品"],
      meal: "Snacks",
      minutes: [20, 35],
      appliances: ["air"],
      profile: {
        zh: "简单 · 准备 5 分钟 · 烘烤约 15–30 分钟",
        en: "Easy · 5 min prep · about 15–30 min cooking"
      },
      intro: "玉米粒裹上薄薄的淀粉，压成一张小圆饼。边缘烤得焦脆，里面还能咬到一粒粒甜玉米，刚出锅时最香。",
      introEn: "A thin coating of cornflour holds the sweetcorn together. The edges turn crisp while the kernels stay juicy. Cut into wedges and eat warm.",
      airBatch: {
        zh: "2 L 炸锅用刷油的浅锡纸盘，盘边留出热风通道。一次薄铺一张，太厚就分两张烤。用适配的烘焙纸时务必压好，预热时别单放纸。",
        en: "Use a shallow, greased air-fryer-safe foil tray with space for airflow in the 2 L basket. Bake one thin disc at a time. If using suitable parchment, weigh it down with food and never preheat with loose paper."
      },
      ingredients: [
        ingredient("sweetcorn", "罐头甜玉米粒", "Tinned Sweetcorn", 150, "g", "produce", { note: "沥水后称重", noteEn: "drained weight" }),
        ingredient("cornflour", "玉米淀粉", "Cornflour", [20, 30], "g", "staple"),
        ingredient("sugar", "白糖", "Granulated Sugar", 10, "g", "seasoning"),
        ingredient("vegetable-oil", "食用油", "Cooking Oil", [5, 10], "ml", "seasoning")
      ],
      steps: [
        step("沥水，保留一点湿润", "将甜玉米倒进滤网，沥到不滴水再称重。表面留一点水分，淀粉才挂得住，不用厨房纸擦干。", ["sweetcorn"]),
        step("裹粉，薄铺压紧", "留一点糖最后撒，留少许油刷盘。玉米里加其余白糖和油，先拌入 20 g 玉米淀粉，再按湿度补到最多 30 g。拌到每粒薄薄挂粉，倒进刷油浅盘，铺平并用勺背轻压，尽量不留大缝。", ["sweetcorn", "cornflour", "sugar", "vegetable-oil"]),
        step("先烤至边缘上色", "180°C 开始烤。原教程烤 29 分钟，2 L 炸锅建议首次在第 15 分钟查看，最迟第 20 分钟检查。两个计时选一个，观察边缘有没有变深。", [], ["air"], "180°C · 15–20 分钟首查", [timer("检查上色和黏合度", 900, 1200)]),
        step("检查黏合度，按需续烤", "用薄铲轻推边缘。若还有白粉、玉米粒一碰就散，继续以 180°C 每次烤 3–5 分钟，每轮都检查。表面金黄、能连成一片就停，已经成饼可直接跳过续烤。", [], ["air"], "180°C · 按需每次 3–5 分钟", [timer("复查饼边，避免烤焦", 180, 300)]),
        step("稍放定形再切", "戴隔热手套取出浅盘，稍等片刻再用宽铲托起。撒上留好的糖，切块趁热吃。", [])
      ],
      notes: [
        "在 Tesco 买 Cornflour（玉米淀粉），选细白的淀粉。粗粒的玉米面很难把整粒甜玉米粘成饼。"
      ]
    },
    {
      id: "korean-sweet-chilli-fried-chicken",
      zh: "韩式甜辣炸鸡",
      en: "Korean Sweet Chilli Fried Chicken",
      aliases: ["必品阁", "韩式炸鸡", "韩式甜辣酱", "Bibigo Korean Style Fried Chicken", "Sweet & Spicy", "冷冻炸鸡", "Joybuy"],
      meal: "Snacks",
      minutes: [25],
      appliances: ["air"],
      profile: {
        zh: "简单 · 准备 5 分钟 · 教程烘烤 20 分钟 · 实际按包装",
        en: "Easy · 5 min prep · 20 min in the tutorial · follow the pack"
      },
      intro: "冷冻炸鸡烤到外壳酥脆，出锅再裹上甜辣酱。省去腌肉、裹粉和油炸，趁酱汁还没浸软脆皮就开吃。",
      introEn: "Air-fry the frozen chicken until crisp, then toss it in sweet chilli sauce just before serving. The ready-coated pieces need no marinating, breading or deep frying.",
      airBatch: {
        zh: "2 L 炸篮只铺一层，鸡块之间留缝。核对手中包装的空炸方法和适用容量。计时器按包装分两段手动设置，烤熟后再拌酱。",
        en: "Leave gaps in a single layer in the 2 L basket. Check the packet for air-fryer directions and appliance size. Set two manual timers using the packet time. Sauce only after cooking."
      },
      ingredients: [
        ingredient("bibigo-chicken", "必品阁韩式冷冻炸鸡", "Bibigo Korean Fried Chicken", [150, 200], "g", "protein", { note: "选有合适空炸说明的版本", noteEn: "choose a pack with suitable air-fryer directions" }),
        ingredient("korean-sweet-chilli-sauce", "配套韩式甜辣酱", "Korean Sweet Chilli Sauce", null, "", "seasoning", { note: "适量，随袋附送", noteEn: "to taste, included in the pack", shopping: false }),
        ingredient("sesame-seeds", "白芝麻", "White Sesame Seeds", null, "", "seasoning", { note: "少许", noteEn: "a pinch", optional: true }),
        ingredient("spring-onion", "小葱", "Spring Onion", null, "", "produce", { note: "少许", noteEn: "a little", optional: true })
      ],
      steps: [
        step("核对包装，取出酱包", "先看包装是否列出适用的空气炸锅做法。原教程用 200°C 共 20 分钟，实际以本袋温度、时间和预热要求为准。若没有适用说明，按包装列明的其他方法做，或换一款支持空炸的鸡块。把酱包取出，按说明解冻或加热。", ["bibigo-chicken", "korean-sweet-chilli-sauce"]),
        { ...step("单层摆放，先烤前半程", "按包装要求处理鸡块，在炸篮里摊开，暂不加酱。下方手动计时器填入包装指定的翻面时间。若要求中途翻面，填总时长的一半，例如总共 20 分钟就先计 10 分钟。", ["bibigo-chicken"], ["air"], "按包装 · 计时至翻面"), packetCue: { zh: "炸鸡 · 到时翻面", en: "Chicken · turn the pieces" } },
        { ...step("翻面，再烤剩余时间", "按包装提示用夹子逐块翻面，再手动设置剩余时长。鸡块烤好后，按包装要求静置。切开最大一块，肉心要滚烫冒热气、没有粉色，肉汁清澈。未熟就继续加热并复查。", [], ["air"], "按包装 · 计时至熟度检查"), packetCue: { zh: "炸鸡 · 检查熟度，熟透再拌酱", en: "Chicken · check doneness before saucing" } },
        step("趁热拌酱", "把熟透的鸡块放进干净大碗。先淋少量处理好的甜辣酱，轻轻翻拌，薄薄裹住脆皮即可。喜欢的话撒白芝麻和葱花，马上吃。", ["korean-sweet-chilli-sauce", "sesame-seeds", "spring-onion"])
      ],
      notes: [
        "在 Joybuy 或中超搜 Bibigo Korean Fried Chicken，认准 Sweet & Spicy 甜辣酱版。也可买有空炸说明的英国超市冷冻炸鸡，另配韩式甜辣酱。",
        "甜辣酱含糖，过早加入容易焦。喜欢脆一点就把酱装小碟蘸着吃。"
      ]
    },
    {
      id: "air-fryer-dumplings",
      zh: "空气炸锅烤饺子",
      en: "Air Fryer Dumplings",
      aliases: ["烤饺子", "脆皮煎饺", "锅贴", "速冻水饺", "Gyoza", "Crispy dumplings", "Joybuy", "Tesco"],
      meal: "Snacks",
      minutes: [23],
      appliances: ["air"],
      profile: {
        zh: "简单 · 准备 5 分钟 · 教程烘烤 18 分钟 · 实际按包装",
        en: "Easy · 5 min prep · 18 min in the tutorial · follow the pack"
      },
      intro: "饺子皮薄薄刷油，翻面烤到两侧金黄。褶边干脆，口感像脆皮煎饺，蘸上生抽、香醋和一点辣椒油，酸香开胃。",
      introEn: "A little oil gives the pleats a golden crunch, closer to crisp potstickers than soft boiled dumplings. Dip them in soy sauce and black vinegar with a few drops of chilli oil.",
      airBatch: {
        zh: "2 L 炸篮单层排开，饺子之间留缝。两段各 9 分钟仅供包装做法相符时使用。包装另有时间或容量要求时，以包装为准，分批手动计时。",
        en: "Leave gaps between dumplings in one layer in the 2 L basket. Use the two 9-minute timers only if your packet matches. Otherwise follow its timing and capacity guidance and set manual timers per batch."
      },
      ingredients: [
        ingredient("air-fryer-gyoza", "冷冻饺子", "Frozen Dumplings / Gyoza", [6, 8], "个", "staple", { note: "选包装标明可空炸的款式", noteEn: "look for air-fryer directions" }),
        ingredient("vegetable-oil", "食用油", "Cooking Oil", null, "", "seasoning", { note: "少许", noteEn: "a little" }),
        ingredient("light-soy-sauce", "生抽", "Light Soy Sauce", null, "", "seasoning", { note: "适量", noteEn: "to taste" }),
        ingredient("chinese-black-vinegar", "香醋", "Chinese Black Vinegar", null, "", "seasoning", { note: "适量", noteEn: "to taste" }),
        ingredient("chilli-oil", "辣椒油", "Chilli Oil", null, "", "seasoning", { note: "少许", noteEn: "a few drops", optional: true })
      ],
      steps: [
        step("先看包装，再选做法", "确认包装允许空气炸锅烹饪，按要求预热或处理饺子。教程是 180°C 共 18 分钟。若包装只写水煮，先按说明煮熟，沥干后薄刷油，再短时烤脆，跳过下面两个 9 分钟计时。", ["air-fryer-gyoza"]),
        { ...step("薄薄刷油，先烤一面", "在炸篮或适用的烘焙纸上薄薄刷油。把饺子平铺好，表面再喷或刷少许油。用纸时让饺子压住纸，切勿单独放纸预热。包装与教程一致时先烤 9 分钟，否则手动计时至包装要求的翻面时间。", ["air-fryer-gyoza", "vegetable-oil"], ["air"], "教程参考 · 180°C · 9 分钟", [timer("逐个翻面", 540)]), packetCue: { zh: "烤饺子 · 逐个翻面", en: "Dumplings · turn each one" } },
        { ...step("逐个翻面，烤另一面", "用夹子逐个翻面，按包装烤完剩余时间。若采用教程参数，再烤 9 分钟。留意饺子褶边的颜色，避免烤得太硬。", [], ["air"], "教程参考 · 180°C · 再烤 9 分钟", [timer("检查馅料中心", 540)]), packetCue: { zh: "烤饺子 · 检查馅料", en: "Dumplings · check the filling" } },
        step("检查馅料，调蘸汁", "按包装要求静置，切开最大的一只，确认馅料中心熟透、热气腾腾。肉馅不能有粉色。若未熟透，继续加热再查。小碟里调匀生抽和香醋，按喜好滴入辣椒油。", ["light-soy-sauce", "chinese-black-vinegar", "chilli-oil"])
      ],
      notes: [
        "Joybuy 可搜中式速冻水饺，Tesco 可搜 Gyoza 或 Frozen Dumplings。看清包装标的是总时长还是单面时间，只有水煮说明的饺子要先煮熟。",
        "直接烤的饺子皮偏干脆。喜欢软一点，先煮熟再短时烤脆更合适。"
      ]
    },
    {
      id: "cheese-sausage-rolls",
      zh: "芝士火腿棒",
      en: "Cheesy Sausage Pancake Rolls",
      aliases: ["芝士热狗棒", "手抓饼火腿肠卷", "手抓饼烤肠", "空气炸锅手抓饼", "Cheese hot dog rolls", "Paratha sausage rolls"],
      meal: "Snacks",
      meals: ["Snacks", "Brunch"],
      minutes: [18, 20],
      appliances: ["air"],
      profile: {
        zh: "简单 · 准备 8 分钟 · 烘烤 10–12 分钟 · 做 2 根",
        en: "Easy · 8 min prep · 10–12 min cooking · makes 2"
      },
      intro: "半张手抓饼卷一根火腿肠和一把芝士，烤到层层起酥。咸香酥脆，一口咬下去还能拉丝。",
      introEn: "Half a flaky pancake wrapped around a frankfurter and a handful of mozzarella. It bakes into crisp, buttery layers with a melting middle.",
      airBatch: {
        zh: "2 L 炸篮单层放 2 根，接缝朝下，中间留缝。肠太长就切短，两端别顶住篮壁。",
        en: "Lay two rolls seam-side down in the 2 L basket with a gap between them. Trim long sausages so the ends do not press against the sides."
      },
      ingredients: [
        ingredient("frozen-shou-zhua-bing", "冷冻手抓饼皮", "Frozen Flaky Pancake or Plain Paratha", 1, "张", "staple", { note: "原味或葱香味", noteEn: "plain or spring onion" }),
        ingredient("frankfurters", "熟火腿肠（Frankfurter）", "Cooked Frankfurters", 2, "根", "protein"),
        ingredient("grated-mozzarella", "马苏里拉芝士碎", "Grated Mozzarella", 40, "g", "dairy"),
        ingredient("eggs", "鸡蛋", "Eggs", null, "", "dairy", { note: "打散，少许刷面", noteEn: "beaten, a little for brushing" }),
        ingredient("sesame-seeds", "白芝麻", "White Sesame Seeds", null, "", "seasoning", { note: "少许", noteEn: "a pinch", optional: true })
      ],
      steps: [
        step("切饼，擦干火腿肠", "饼皮室温放 3–5 分钟，能弯折就行，对半切成两个半圆。火腿肠用厨房纸擦干。", ["frozen-shou-zhua-bing", "frankfurters"]),
        step("放芝士和肠，卷紧", "每个半圆沿直边放 20 g 芝士和 1 根火腿肠，两端各留约 2 cm。先把两端向内折，再从直边卷紧，捏牢接缝。", ["frozen-shou-zhua-bing", "frankfurters", "grated-mozzarella"]),
        step("刷蛋液，先烤一面", "空气炸锅 180°C 预热 3 分钟。接缝朝下放入炸篮，刷蛋液，撒白芝麻，烤 6 分钟。", ["eggs", "sesame-seeds"], ["air"], "180°C · 6 分钟", [timer("火腿棒翻面", 360)]),
        step("翻面烤到金黄", "翻面再烤 4–6 分钟，到表面金黄、接缝处没有生面感，中间的肠也要热透。稍凉再吃，芝士很烫。", [], ["air"], "180°C · 再烤 4–6 分钟", [timer("检查上色和接缝", 240, 360)])
      ],
      notes: [
        "要买熟的 Frankfurter。英国常见的 Pork Sausages 和 Chipolatas 是生的，得先彻底做熟再卷。",
        "时间按 2 L 炸锅估算，第一次做从最短时间开始检查。"
      ]
    },
    {
      id: "purple-sweet-potato-cheese-pies",
      zh: "紫薯芝士饼",
      en: "Purple Sweet Potato & Cheese Pies",
      aliases: ["紫薯手抓饼", "紫薯爆浆芝士饼", "芝士紫薯派", "空气炸锅手抓饼", "甜品", "Ube cheese paratha"],
      meal: "Snacks",
      meals: ["Snacks", "Brunch"],
      minutes: [25, 28],
      appliances: ["air", "micro"],
      profile: {
        zh: "简单 · 准备 10–13 分钟 · 烘烤 12–15 分钟 · 做 2 个",
        en: "Easy · 10–13 min prep · 12–15 min cooking · makes 2"
      },
      intro: "香甜的紫薯泥夹在两层芝士中间，外面是烤酥的手抓饼。用现成的即食紫薯，不用蒸也不用削皮。",
      introEn: "Sweet purple potato mash between two layers of mozzarella, baked in crisp flaky pancake. Ready-to-eat potatoes save the peeling and steaming.",
      airBatch: {
        zh: "2 L 炸篮单层放 2 个扇形小饼，中间留缝。两张整饼对盖的做法通常放不进小炸篮。",
        en: "Lay the two wedge-shaped pies in one layer in the 2 L basket with a gap between them. A full-size pie made from two whole pancakes is unlikely to fit."
      },
      ingredients: [
        ingredient("frozen-shou-zhua-bing", "冷冻手抓饼皮", "Frozen Flaky Pancake or Plain Paratha", 1, "张", "staple", { note: "选原味", noteEn: "choose plain" }),
        ingredient("purple-sweet-potato", "即食紫薯", "Ready-to-Eat Purple Sweet Potato", 100, "g", "produce"),
        ingredient("grated-mozzarella", "马苏里拉芝士碎", "Grated Mozzarella", 50, "g", "dairy"),
        ingredient("condensed-milk", "炼乳", "Condensed Milk", 2, "小勺", "seasoning"),
        ingredient("milk", "牛奶", "Milk", [15, 30], "ml", "dairy"),
        ingredient("eggs", "鸡蛋", "Eggs", null, "", "dairy", { note: "打散，少许刷面", noteEn: "beaten, a little for brushing" }),
        ingredient("sesame-seeds", "白芝麻", "White Sesame Seeds", null, "", "seasoning", { note: "少许", noteEn: "a pinch", optional: true })
      ],
      steps: [
        step("压紫薯泥", "紫薯放进微波碗，加热 20–30 秒，加炼乳压成泥。牛奶一点点加，调到能成团、不流动，放凉备用。", ["purple-sweet-potato", "condensed-milk", "milk"], ["micro"], "微波 20–30 秒"),
        step("铺馅，对折封口", "饼皮室温放 3–5 分钟，对半切开。每半的一侧依次铺芝士、紫薯泥、芝士，边缘留 1.5 cm。对折成扇形，用叉子压紧边缘，表面扎 2–3 个小孔。", ["frozen-shou-zhua-bing", "grated-mozzarella"]),
        step("刷蛋液，先烤一面", "空气炸锅 180°C 预热 3 分钟。放入小饼，刷蛋液，撒白芝麻，烤 8 分钟。", ["eggs", "sesame-seeds"], ["air"], "180°C · 8 分钟", [timer("紫薯饼翻面", 480)]),
        step("翻面烤酥，稍放再吃", "翻面再烤 4–7 分钟，到两面金黄。取出静置 3 分钟，里面的芝士和薯泥很烫。", [], ["air"], "180°C · 再烤 4–7 分钟", [timer("检查两面上色", 240, 420)])
      ],
      notes: [
        "即食紫薯通常已经加糖，所以没有另放白糖。先尝一口薯泥，再决定炼乳放多少。",
        "买不到紫薯，就用 Tesco 的普通红薯，切小块微波到软。红薯水分多，不要加牛奶。",
        "时间按 2 L 炸锅估算，第一次做从最短时间开始检查。"
      ]
    },
    {
      id: "chocolate-nut-yoghurt-sandwiches",
      zh: "巧克力坚果酸奶脆墩墩",
      en: "Frozen Chocolate Nut Yoghurt Sandwiches",
      aliases: ["脆墩墩", "坚果丑墩墩", "干噎酸奶", "酸奶夹心", "冷冻甜品", "甜品", "Frozen yoghurt sandwich", "Chocolate nut clusters"],
      meal: "Snacks",
      minutes: [20, 25],
      timeNote: "另需冷冻约 3 小时",
      appliances: ["air"],
      profile: {
        zh: "简单 · 只要 3 样食材 · 做 2 个",
        en: "Easy · just 3 ingredients · makes 2"
      },
      intro: "两片裹满巧克力的坚果脆片，中间夹一层厚厚的希腊酸奶，冻硬了直接啃。",
      introEn: "Thick Greek yoghurt between two crunchy chocolate-coated nut discs, frozen and eaten straight from the foil.",
      airBatch: {
        zh: "2 L 炸篮一次做 2 个的量。烘焙纸四边要翘起来，防止巧克力流进炸篮，也别让纸碰到发热管。纸要用坚果压住，预热时别单独放纸。",
        en: "The 2 L basket holds enough for 2. Use parchment with raised sides to keep the chocolate in, clear of the heating element. Weigh it down with the nuts and never preheat with loose paper."
      },
      recipeLinks: [
        { zh: "小红书原视频 · 胡仔一人食（用量和做法有调整）", en: "Original Rednote video · 胡仔一人食 (adapted)", url: "https://www.xiaohongshu.com/discovery/item/6b1d26ee000000000f02865f?xsec_token=ABOn6MRrHUUimeZTm7gmST14YOpG47z6gUDUJoa7XgBKo=&xsec_source=pc_share" }
      ],
      ingredients: [
        ingredient("fruit-nut-mix", "每日坚果（含果干）", "Fruit and Nut Mix", 100, "g", "protein"),
        ingredient("dark-chocolate", "黑巧克力", "Dark Chocolate", 100, "g", "other"),
        ingredient("strained-yoghurt", "浓稠希腊酸奶", "Strained Greek Yoghurt", 150, "g", "dairy", { note: "原味，越稠越好", noteEn: "plain, the thicker the better" })
      ],
      steps: [
        step("铺坚果和巧克力", "炸篮铺一张四边翘起的烘焙纸，放入坚果铺平，巧克力掰碎撒在上面。", ["fruit-nut-mix", "dark-chocolate"], ["air"]),
        step("低温化开巧克力", "空气炸锅调到 80°C，先加热 2 分钟，拿出来拌一拌。还有硬块就每次再加 1 分钟，每次都拌一下。巧克力一软就停，加热太久容易焦。", [], ["air"], "80°C · 先 2 分钟，不够每次加 1 分钟", [
          timer("巧克力 · 第一次检查", 120), timer("巧克力 · 没化再加", 60)
        ]),
        step("拌匀，压出圆片", "用勺子拌到坚果都裹上巧克力，铺平，再用杯口压出 4 个直径约 7 cm 的圆片，边上的碎坚果拨进圆里压实。", ["fruit-nut-mix", "dark-chocolate"]),
        step("冷冻定型", "连纸一起端出来，放进冷冻室约 30 分钟，摸着变硬就能取下。", [], [], "冷冻约 30 分钟", [timer("圆片 · 检查硬度", 1800)]),
        step("夹酸奶", "一片平面朝上，抹上一半酸奶，再盖一片，平面朝里。剩下两片同样做。", ["strained-yoghurt"]),
        step("包好再冻", "用锡纸包紧，冷冻 2–3 小时到酸奶变硬。吃之前在室温放 3–5 分钟，会更好咬。", [], [], "冷冻 2–3 小时", [timer("脆墩墩 · 检查硬度", 7200)])
      ],
      notes: [
        "酸奶要选 strained 的，Greek Style 通常更稀。想更厚实，用干净的厨房纸包住酸奶，放冰箱沥 1–2 小时。",
        "含坚果和牛奶，请客前先问过敏。冻硬的坚果很硬，小口咬。"
      ]
    },
    {
      id: "fermented-rice-mini-tangyuan",
      zh: "酒酿小圆子",
      en: "Mini Rice Balls in Sweet Fermented Rice Soup",
      aliases: ["醪糟小圆子", "醪糟小汤圆", "桂花酒酿圆子", "酒酿元宵", "Jiuniang", "Tangyuan", "甜品"],
      meal: "Snacks",
      minutes: [12, 15],
      appliances: ["pot"],
      sourceCredit: false,
      profile: {
        zh: "简单 · 现成小圆子 · 不加鸡蛋 · 含少量酒精",
        en: "Easy · ready-made rice balls · no egg · contains a little alcohol"
      },
      intro: "软糯的小圆子浮在清甜的酒酿汤里，带着米香和淡淡酒香。用现成的无馅小圆子，一刻钟就能吃上热乎乎的一碗。",
      introEn: "Small, chewy rice balls in a light, sweet soup of fermented glutinous rice. Ready-made unfilled rice balls get it on the table in about 15 minutes.",
      photoCaption: { zh: "成品示意 · 插画", en: "Serving suggestion · illustration" },
      potBatch: {
        zh: "一人份用 300 mL 水，小圆子一次下完。多人份逐份煮，水和食材始终低于 MAX。",
        en: "Use 300 mL of water and one batch of rice balls per serving. Cook extra servings one at a time and keep everything below MAX."
      },
      ingredients: [
        ingredient("mini-rice-balls", "无馅小圆子", "Unfilled Mini Glutinous Rice Balls", [50, 60], "g", "staple", { note: "现成冷冻或冷藏", noteEn: "ready-made, frozen or chilled" }),
        ingredient("fermented-rice", "酒酿", "Sweet Fermented Glutinous Rice", [70, 100], "g", "other", { note: "连米带汤", noteEn: "rice and liquid" }),
        ingredient("sugar", "白糖", "Granulated Sugar", [1, 2], "小勺", "seasoning", { note: "尝味后加", noteEn: "to taste" }),
        water(300),
        ingredient("dried-osmanthus", "干桂花", "Dried Osmanthus", null, "", "seasoning", { note: "少许", noteEn: "a pinch", optional: true }),
        ingredient("goji-berries", "枸杞", "Goji Berries", null, "", "seasoning", { note: "少许", noteEn: "a few", optional: true })
      ],
      steps: [
        potStep("烧开水", "电煮锅加入 300 mL 水，用 High Heat 煮沸。枸杞冲洗一下备用。", ["water", "goji-berries"], "High Heat 煮沸"),
        potStep("煮小圆子", "小圆子不用解冻，分散下锅，立刻用勺背贴着锅底轻推，防止粘底。复沸后转 Low Heat，等全部浮起再煮 1–2 分钟。包装时间不同就按包装。", ["mini-rice-balls"], "High Heat 复沸 · Low Heat 维持 · 包装优先", [
          potTimer("小圆子 · 复沸后检查", 3, 5)
        ], "水和小圆子都应低于 MAX，给泡沫留空间。"),
        potStep("最后加酒酿", "放入枸杞，倒入酒酿，用勺轻轻拨散米粒。看到汤刚刚重新冒泡就拨到 OFF，久煮会发酸，酒香也会变淡。", ["fermented-rice", "goji-berries"], "刚复沸就 OFF"),
        step("调甜，撒桂花", "先尝一口。不同牌子的酒酿甜度差得多，再决定加多少糖。盛碗后撒干桂花，稍凉再吃。", ["sugar", "dried-osmanthus"])
      ],
      notes: [
        "想喝浓稠一点，加酒酿前用 1 茶匙玉米淀粉兑 1 汤匙冷水，搅匀后倒入锅里煮到透亮。",
        "想自己搓小圆子，用糯米粉 50 g 加约 40 mL 温水，少量多次加水，揉到像耳垂一样软，再搓成 1 cm 的小球。要买 Glutinous Rice Flour，普通 Rice Flour 搓不成团。",
        "酒酿含少量酒精，加热后也不会完全挥发，请客前先说明。小圆子有黏性，小口吃，嚼透再咽，给小孩和老人吃时尤其留意。"
      ]
    },
    {
      id: "red-bean-mini-tangyuan",
      zh: "赤豆元宵",
      en: "Red Bean Soup with Mini Rice Balls",
      aliases: ["赤豆小圆子", "红豆小圆子", "红豆元宵", "红豆汤圆", "Adzuki Bean Soup", "Tangyuan", "甜品"],
      meal: "Snacks",
      minutes: [80, 110],
      timeNote: "另需浸泡一夜",
      appliances: ["pot"],
      sourceCredit: false,
      profile: {
        zh: "简单 · 提前一晚泡豆 · 慢煮为主 · 现成小圆子",
        en: "Easy · soak the beans overnight · mostly hands-off · ready-made rice balls"
      },
      intro: "赤豆煮到开花起沙，勾上薄芡，裹住一颗颗软糯的小圆子。江苏街头常见的甜汤，撒一点桂花，冬天吃最舒服。",
      introEn: "Adzuki beans simmered until soft, lightly thickened and served with chewy little rice balls. A sweet soup often sold on the streets of Jiangsu, finished with a pinch of osmanthus.",
      photoCaption: { zh: "成品示意 · 插画", en: "Serving suggestion · illustration" },
      potBatch: {
        zh: "一人份用干赤豆 40 g、水 600 mL。慢煮时水会减少，随时补开水，水和食材始终低于 MAX。多人份逐份煮。",
        en: "Use 40 g of dried beans and 600 mL of water per serving. Top up with boiling water as it simmers down and keep everything below MAX. Cook extra servings one at a time."
      },
      ingredients: [
        ingredient("adzuki-beans", "干赤豆", "Dried Adzuki Beans", 40, "g", "staple", { note: "浸泡前重量", noteEn: "weight before soaking" }),
        ingredient("mini-rice-balls", "无馅小圆子", "Unfilled Mini Glutinous Rice Balls", [50, 60], "g", "staple", { note: "现成冷冻或冷藏", noteEn: "ready-made, frozen or chilled" }),
        ingredient("rock-sugar", "冰糖或红糖", "Rock Sugar or Brown Sugar", [15, 20], "g", "seasoning"),
        ingredient("cornflour", "玉米淀粉", "Cornflour", 2, "小勺", "seasoning", { note: "另兑 2 汤匙冷水", noteEn: "mixed with 2 tbsp cold water" }),
        water(600, "另备开水补锅", "plus extra boiling water to top up"),
        ingredient("dried-osmanthus", "干桂花", "Dried Osmanthus", null, "", "seasoning", { note: "少许", noteEn: "a pinch", optional: true })
      ],
      steps: [
        step("提前一晚泡豆", "赤豆挑去坏豆，洗净，加足量冷水没过，放冰箱浸泡一夜。第二天倒掉泡豆水，冲洗沥干。", ["adzuki-beans"], [], "冷藏浸泡一夜"),
        potStep("先大火煮沸", "赤豆和 600 mL 水入锅，用 High Heat 煮沸，保持沸腾 10 分钟。", ["adzuki-beans", "water"], "High Heat 煮沸 10 分钟", [
          potTimer("赤豆 · 沸腾后计时", 10)
        ], "水和赤豆都应低于 MAX，豆汤容易起沫，全程看管。"),
        potStep("转小火煮烂", "转 Low Heat 维持轻微沸腾，煮 60–90 分钟，每隔 15 分钟搅一次底。水面低于豆子就补开水。取几颗用手指或勺背压，一压就成泥才算好。", ["adzuki-beans"], "Low Heat 维持轻微沸腾", [
          potTimer("赤豆 · 检查软烂", 60, 90)
        ], "全程有人看管，别煮干。"),
        potStep("豆子软了再加糖", "加入冰糖或红糖，搅到融化。糖放早了，豆子不容易煮软。喜欢起沙，就用勺背压碎三分之一的豆子。", ["rock-sugar"], "Low Heat · 搅到糖融化"),
        potStep("下小圆子", "汤太稠就先补 100 mL 左右开水。用 High Heat 煮沸，下小圆子，贴着锅底轻推。全部浮起后再煮 1–2 分钟，包装时间不同就按包装。", ["mini-rice-balls"], "High Heat 复沸 · 包装优先", [
          potTimer("小圆子 · 复沸后检查", 3, 5)
        ], "补水和下料后仍须低于 MAX。"),
        potStep("勾芡，撒桂花", "玉米淀粉和冷水重新搅匀，边搅汤边慢慢倒入，煮约 1 分钟到浓稠透亮。拨到 OFF，盛碗撒桂花，稍凉再吃。", ["cornflour", "dried-osmanthus"], "Low Heat 煮到透亮 · 然后 OFF")
      ],
      notes: [
        "赶时间就用水浸罐头赤豆。取半罐沥干冲洗，加 250 mL 水煮 10 分钟，再从加糖那一步做，全程约 20 分钟。",
        "英文认准 Adzuki 或 Aduki Beans。Red Kidney Beans 是红腰豆，不能替换。",
        "玉米淀粉可以换成等量藕粉，口感更滑。想吃酒酿赤豆元宵，关火前加 2 汤匙酒酿。",
        "勾芡后的汤很烫，小圆子有黏性，小口吃，嚼透再咽，给小孩和老人吃时尤其留意。"
      ]
    },
    {
      id: "mulled-wine",
      zh: "经典圣诞热红酒",
      en: "Classic Christmas Mulled Wine",
      aliases: ["热红酒", "无酒精热红酒", "香料葡萄汁", "Glühwein", "Spiced Grape Juice"],
      meal: "Drinks",
      minutes: [15, 20],
      timeNote: "浸香 · 另需约 5 分钟备料和升温时间",
      appliances: ["pot"],
      intro: "干红用橙子、苹果、丁香和八角浸香，最后 5 分钟加肉桂，关火后用蜂蜜调甜。也可用 0.0% 红酒或红葡萄汁制作。",
      introEn: "Dry red wine infused with orange, apple, cloves and star anise. Add cinnamon for the final 5 minutes, and sweeten with honey off the heat. Try 0.0% red wine or red grape juice for an alcohol-free version.",
      drink: {
        defaultVolume: 375,
        volumes: [
          {
            ml: 250, label: { zh: "小份 · 约 1–2 小杯", en: "Small · about 1–2 small cups" },
            amounts: { "red-wine": 250, orange: 0.75, apple: 0.25, "cinnamon-stick": 1, "star-anise": 1, "whole-cloves": [2, 3], honey: [7, 10], "fresh-ginger": [1, 2] }
          },
          { ml: 375, label: { zh: "默认 · 约 2 小杯", en: "Default · about 2 small cups" } },
          {
            ml: 500, label: { zh: "中份 · 约 3 小杯", en: "Medium · about 3 small cups" },
            amounts: { "red-wine": 500, orange: 1.25, apple: 0.75, "cinnamon-stick": 1, "star-anise": 1, "whole-cloves": [4, 5], honey: [13, 20], "fresh-ginger": [2, 3] }
          },
          {
            ml: 750, label: { zh: "整瓶 · 分两批", en: "Full bottle · two batches" },
            batchVolume: 375,
            amounts: { "red-wine": 750, orange: 2, apple: 1, "cinnamon-stick": 2, "star-anise": 2, "whole-cloves": [6, 8], honey: [20, 30], "fresh-ginger": 4 }
          }
        ],
        tags: [{ zh: "欧式", en: "European" }, { zh: "圣诞", en: "Christmas" }, { zh: "冬季", en: "Winter" }],
        difficulty: { zh: "简单", en: "Easy" },
        alcohol: { zh: "经典版含酒精", en: "Classic version contains alcohol" },
        yield: {
          zh: "默认约 2 小杯",
          en: "About 2 small cups by default"
        },
        timerCue: {
          zh: "酒液冒热气、锅边刚出现细小气泡时，手动启动本步计时。",
          en: "Start this step’s timer once the wine is steaming and tiny bubbles appear at the edge."
        },
        timeline: {
          caption: {"zh": "酒液冒热气后计时，以浸香 20 分钟为例", "en": "When to add each spice in a 20-minute infusion. Start timing once it steams."},
          columns: [{"zh": "食材或操作", "en": "Ingredient or action"}, {"zh": "第 0–15 分钟", "en": "0–15 min"}, {"zh": "第 15–20 分钟", "en": "15–20 min"}, {"zh": "停止加热后", "en": "Off the heat"}],
          highlightRows: [4, 5],
          rows: [
            [{"zh": "干红或无酒精替代品", "en": "Red wine or alcohol-free substitute"}, {"zh": "温热浸香", "en": "Infuse gently"}, {"zh": "继续浸香", "en": "Keep infusing"}, {"zh": "过滤盛杯", "en": "Strain into mugs"}],
            [{"zh": "橙子和苹果", "en": "Orange and apple"}, {"zh": "随酒浸香", "en": "Infuse in the wine"}, {"zh": "继续浸香", "en": "Keep infusing"}, {"zh": "按需取出", "en": "Remove as desired"}],
            [{"zh": "整粒丁香", "en": "Whole cloves"}, {"zh": "随橙皮浸香", "en": "Infuse in the orange peel"}, {"zh": "继续浸香", "en": "Keep infusing"}, {"zh": "连橙皮一起取出", "en": "Lift out with the orange"}],
            [{"zh": "八角和可选姜片", "en": "Star anise and optional ginger"}, {"zh": "随酒浸香", "en": "Infuse in the wine"}, {"zh": "继续浸香", "en": "Keep infusing"}, {"zh": "滤出", "en": "Strain out"}],
            [{"zh": "肉桂棒", "en": "Cinnamon stick"}, {"zh": "留在锅外", "en": "Set aside"}, {"zh": "放入整根，浸香 5 分钟", "en": "Add whole for the final 5 min"}, {"zh": "取出", "en": "Remove"}],
            [{"zh": "蜂蜜", "en": "Honey"}, {"zh": "留在锅外", "en": "Set aside"}, {"zh": "留在锅外", "en": "Keep aside"}, {"zh": "加入并搅匀", "en": "Stir in to taste"}],
          ]
        },
        variants: [
          { title: { zh: "经典圣诞版", en: "Classic Christmas" }, text: { zh: "用干红、橙子、苹果、丁香和八角打底。肉桂在最后 5 分钟加，蜂蜜关火后按口味加。", en: "Start with dry red wine, orange, apple, cloves and star anise. Add cinnamon for the final 5 minutes and sweeten with honey off the heat." } },
          { title: { zh: "苹果橙香版", en: "Apple and orange" }, text: { zh: "每 375 mL 可多放约四分之一个苹果，把丁香减为 1–2 粒。水果占空间时少放或分批，仍须留足 MAX 余量。", en: "Per 375 mL, add about another quarter of an apple and use 1–2 cloves. Reduce the fruit or split the batch if needed to keep headroom below MAX." } },
          { title: { zh: "蜂蜜姜香版", en: "Honey and ginger" }, text: { zh: "每 375 mL 从一开始放 2–3 片薄姜，停止加热后再搅入蜂蜜，尝味后调整甜度。", en: "Per 375 mL, add 2–3 thin ginger slices at the start. Stir in the honey off the heat and adjust to taste." } },
          { title: { zh: "无酒精版", en: "Alcohol-free" }, text: { zh: "用等量 0.0% 红酒或红葡萄汁替换干红，沿用同一温度和加香顺序。用葡萄汁时先尝甜度，蜂蜜可少放或省略。", en: "Replace the wine with the same volume of 0.0% red wine or red grape juice. Keep the same temperature and infusion order. Taste grape juice before sweetening. You may need little or no honey." } }
        ]
      },
      ingredients: [
        ingredient("red-wine", "干红葡萄酒", "Dry Red Wine", 375, "ml", "other", {
          note: "普通 Merlot、Shiraz 或 Tempranillo", noteEn: "an everyday Merlot, Shiraz or Tempranillo",
          choices: [
            { id: "alcohol-free-red-wine", zh: "0.0% 无酒精红酒", en: "0.0% Alcohol-Free Red Wine", note: "等量替换", noteEn: "use the same volume" },
            { id: "red-grape-juice", zh: "红葡萄汁", en: "Red Grape Juice", note: "等量替换，蜂蜜可减量", noteEn: "use the same volume and reduce the honey to taste" }
          ]
        }),
        ingredient("orange", "橙子", "Orange", 1, "个", "produce"),
        ingredient("apple", "苹果", "Apple", 0.5, "个", "produce"),
        ingredient("cinnamon-stick", "肉桂棒", "Cinnamon Stick", 1, "根", "seasoning"),
        ingredient("star-anise", "八角", "Star Anise Pod", 1, "个", "seasoning"),
        ingredient("whole-cloves", "整粒丁香", "Whole Cloves", [3, 4], "粒", "seasoning"),
        ingredient("honey", "蜂蜜", "Honey", [10, 15], "g", "seasoning"),
        ingredient("fresh-ginger", "鲜姜", "Fresh Ginger", 2, "片", "produce", { optional: true })
      ],
      steps: [
        step("洗切水果并备香料", "用流动清水洗净橙皮和苹果，按所选批次备水果。默认用一个橙子对切，一半切约 5 mm 的片，另一半的橙皮扎入整粒丁香。调整份量时留一块带皮橙子扎丁香，其余切片。可留一片作装饰。苹果去核切片，备好八角、整根肉桂棒、蜂蜜和可选姜片。", ["orange", "apple", "whole-cloves", "star-anise", "cinnamon-stick", "honey", "fresh-ginger"], [], "备料约 5 分钟 · 肉桂和蜂蜜先放一旁"),
        potStep("加入红酒、水果和香料", "普通红酒可用炉灶锅加热。电煮锅说明书明确允许加热含酒精饮品时，也可用电煮锅。按单批用量加入干红或所选替代品、橙片、扎好丁香的橙子、苹果、八角和可选姜片。用电煮锅时，通电前投料，液体和水果低于 MAX。肉桂棒和蜂蜜留到后面。", ["red-wine", "orange", "apple", "whole-cloves", "star-anise", "fresh-ginger"], "按单批用量投料"),
        potStep("缓慢升温，先浸香 10–15 分钟", "小火缓慢加热，适用的电煮锅用 Low Heat。看到酒液冒热气、锅边刚出现细小气泡时，手动启动 10 或 15 分钟计时。若气泡变多、快要沸腾，就停止加热，用余温浸香，避免沸腾。", ["red-wine", "orange", "apple", "whole-cloves", "star-anise", "fresh-ginger"], "小火 · 冒热气、不煮沸", [
          timer("首段浸香 · 冒热气后手动启动 10 分钟", 600),
          timer("首段浸香 · 冒热气后手动启动 15 分钟", 900)
        ]),
        potStep("加入肉桂棒，浸香最后 5 分钟", "首段计时结束后，放入整根肉桂棒，再温热浸香 5 分钟。温度偏高时关火，用余温浸香。", ["cinnamon-stick"], "最后 5 分钟 · 保持冒热气 · 避免沸腾", [
          timer("肉桂 · 入锅后手动启动 5 分钟", 300)
        ]),
        potStep("关火、加蜂蜜并过滤", "停止加热。若用电煮锅，拨到 OFF 后拔电。按口味搅入蜂蜜，捞出水果和香料，过滤到耐热杯中。可用预留橙片装饰。稍放凉再喝。", ["honey", "orange"], "关火后加蜂蜜 · 稍凉后饮用")
      ],
      notes: ["15–20 分钟指酒液冒热气后的浸香时间。备料约 5 分钟，升温时间视初始液温和设备而定。", "普通干红可选 Merlot、Shiraz 或 Tempranillo。使用 0.0% 红酒或红葡萄汁时，按同样顺序浸香。葡萄汁通常可少加或不加蜂蜜。"]
    }
  ];

  const condiment = (id, zh, en, use, priority = false) => ({ id, zh, en, use, priority });
  const condiments = [
    condiment("olive-oil", "橄榄油", "Olive Oil", "肉类、鱼类、土豆", true),
    condiment("sea-salt", "海盐", "Sea Salt", "通用调味", true),
    condiment("black-pepper", "黑胡椒", "Black Pepper", "牛排、鸡肉、三文鱼", true),
    condiment("garlic-granules", "蒜粉", "Garlic Granules", "鸡腿、鸡翅、土豆", true),
    condiment("paprika", "红椒粉", "Paprika", "烤鸡、薯条", true),
    condiment("ground-cumin", "孜然粉", "Ground Cumin", "中式烤肉"),
    condiment("chilli-powder", "辣椒粉", "Chilli Powder", "辣味烤肉"),
    condiment("rosemary", "迷迭香", "Rosemary", "牛排、土豆、三文鱼"),
    condiment("light-soy-sauce", "生抽", "Light Soy Sauce", "腌制肉类", true),
    condiment("oyster-sauce", "蚝油", "Oyster Sauce", "中式肉类调味"),
    condiment("honey", "蜂蜜", "Honey", "吐司、燕麦、蜜汁鸡翅"),
    condiment("mayonnaise", "蛋黄酱", "Mayonnaise", "三明治"),
    condiment("sweet-chilli-sauce", "甜辣酱", "Sweet Chilli Sauce", "鸡米花、薯条"),
    condiment("tartare-sauce", "塔塔酱", "Tartare Sauce", "炸鱼"),
    condiment("katsu-curry-sauce", "日式咖喱酱", "Katsu Curry Sauce", "咖喱鸡排饭、咖喱猪排饭"),
    condiment("bbq-sauce", "烧烤酱", "BBQ Sauce", "鸡翅、鸡腿")
  ];

  const parameter = (zh, en, appliance, setting, time, note, kind = "reference") => ({
    zh, en, appliance, setting, time, kind, note
  });
  const potSpecifications = [
    { zh: "品牌", en: "Brand", value: "MagicCook（快手小厨）", valueEn: "MagicCook (快手小厨)" },
    { zh: "型号", en: "Model", value: "DHG-B182" },
    { zh: "额定容量", en: "Rated capacity", value: "1.5 L" },
    { zh: "额定功率", en: "Rated power", value: "600 W" },
    { zh: "额定电压与频率", en: "Rated voltage and frequency", value: "230 V / 50 Hz" },
    { zh: "插头标准", en: "Plug standard", value: "BS 1363" },
    { zh: "档位", en: "Heat settings", value: "Low Heat / OFF / High Heat" },
    { zh: "温控方式", en: "Temperature control", value: "内置恒温器", valueEn: "Built-in thermostat" },
    { zh: "锅盖", en: "Lid", value: "玻璃锅盖", valueEn: "Glass lid" },
  ];
  const parameters = [
    parameter("菠萝牛肉串", "Pineapple Beef Skewers", "air", "200°C", "7 + 8 分钟", "牛肉先冷藏腌 15 分钟。用短签单层摆放，第 7 分钟翻面，检查最厚一块。"),
    parameter("虾扯蛋（虾仁鸡蛋杯）", "Shrimp and Egg Cups", "air", "160°C", "15 分钟", "每杯 1 个蛋，留出空隙。蛋液凝固、虾仁紧实且不透明再出锅。"),
    parameter("香蕉燕麦蛋糕", "Banana Oat Cake", "air", "160°C", "25 分钟", "蛋奶糊只装七八分满。检查中心无生蛋液，稍凉再脱模。"),
    parameter("黄油烤苹果", "Butter-Baked Apples", "air", "180°C", "20 分钟", "切面朝上，不翻面。叉子能轻松插入果肉即可。"),
    parameter("香甜玉米烙", "Sweet Corn Pancake", "air", "180°C", "先烤 15–20 分钟", "原教程 29 分钟。首次提前检查，未成饼再每次续烤 3–5 分钟。"),
    parameter("韩式甜辣炸鸡", "Korean Sweet Chilli Fried Chicken", "air", "按包装", "按包装分段", "教程为 200°C 共 20 分钟。按包装翻面，鸡肉切开没有粉色、完全熟透再拌酱。"),
    parameter("空气炸锅烤饺子", "Air Fryer Dumplings", "air", "180°C（教程）", "9 + 9 分钟", "包装相符才用这两段时间，中途翻面，检查馅心。仅可水煮的先煮熟再短时烤脆。"),
    parameter("葱油拌面 · 烤葱白", "Spring Onion Whites", "air", "160°C", "4–5 分钟", "葱白拌 5 ml 油，放入适配的锡纸碗或小烤碟。"),
    parameter("葱油拌面 · 烤葱绿", "Spring Onion Greens", "air", "150°C", "4–6 分钟", "加葱绿和 5 ml 油。第 3 分钟检查，葱白金黄、葱绿边缘微褐即可。"),
    parameter("葱油拌面 · 追加烘烤", "Extra Roasting for Spring Onions", "air", "150°C", "每次 1 分钟", "仅在上色不足时续烤，每次检查，留住葱油。"),
    parameter("葱油拌面 · 烧水", "Water for Spring Onion Oil Noodles", "pot", "High Heat", "至沸腾", "每锅 800–900 ml 清水，可在烤葱时烧开。水、面和泡沫均低于 MAX。"),
    parameter("葱油拌面 · 煮细挂面", "Fine Wheat Noodles for Spring Onion Oil Noodles", "pot", "Low Heat", "按包装", "复沸后调档维持适度沸腾。每锅煮一人份，沥面前留 15 ml 热面汤。"),
    parameter("葱油拌面 · 浸泡细鸡蛋面", "Tesco Fine Egg Noodles", "pot", "OFF", "约 5 分钟，按包装", "Tesco 细鸡蛋面下沸水后关火，浸泡时常搅散。先留 15 ml 热面汤，再按包装沥干、冲水。", "package"),
    parameter("Tesco 冷冻鸡米花", "Tesco Frozen Chicken Bites", "air", "180°C", "12–14 分钟", "原文已购产品的包装参数。确认实际产品、炸篮装量及包装说明。中途 6–7 分钟翻动，出锅静置 1 分钟。", "package"),
    parameter("冷冻薯条", "Frozen Chips", "air", "190–200°C", "12–20 分钟", "包装优先，中途摇晃。"),
    parameter("冷冻薯饼", "Frozen Hash Browns", "air", "180–200°C", "12–15 分钟", "以当前产品包装说明为准。"),
    parameter("猪肉香肠", "Pork Sausages", "air", "180°C", "12–16 分钟", "中途翻面，完全熟透。"),
    parameter("培根", "Bacon", "air", "180°C", "5–8 分钟", "完全熟透。"),
    parameter("鸡腿", "Chicken Thighs", "air", "190°C", "20–30 分钟", "带骨参考，去骨通常更短。中途翻面，切开最厚处没有粉色、肉汁清澈。"),
    parameter("鸡翅", "Chicken Wings", "air", "190°C", "20–30 分钟", "中途翻面，切开最厚处没有粉色、肉汁清澈。"),
    parameter("三文鱼", "Salmon Fillet", "air", "180°C", "10–15 分钟", "按厚度调整，确认熟透。"),
    parameter("牛排", "Steak", "air", "200°C", "5–15 分钟", "厚约 2–2.5cm 的冷藏完整牛排。对应熟度时间见菜谱，须核实牛排类型与熟度。"),
    parameter("小土豆", "Baby Potatoes", "air", "190°C", "20–25 分钟", "中途摇晃，至内部软熟。"),
    parameter("红薯块", "Sweet Potato Chunks", "air", "190°C", "15–20 分钟", "中途翻动，烤至内部软熟。"),
    parameter("混合蒸汽袋蔬菜", "Mixed Steam Bag Vegetables", "micro", "800W", "3 分钟", "按当前蒸汽袋说明。原文静置 1 分钟再撕开。"),
    parameter("即食米饭", "Microwave Rice", "micro", "800W", "约 2 分钟", "按包装操作，包括是否开启排气口。"),
    parameter("炒蛋", "Scrambled Eggs", "micro", "800W", "分段加热至熟透", "原文先 30 秒，搅拌后每次续热 20 秒至完全凝固。"),
    parameter("茄汁焗豆", "Baked Beans", "micro", "800W", "1–2 分钟", "中途搅拌，确保热透。"),
    parameter("燕麦粥", "Porridge", "micro", "800W", "2–3 分钟", "使用深碗，包装优先。"),
    parameter("Tesco 牛肉千层面", "Tesco Beef Lasagne", "micro", "800/900W", "5＋4 分钟", "Word 原文记录的旧包装，两段各有 1 分钟静置。核对手中现包装。", "historical"),
    parameter("吐司", "Toast", "toast", "中档", "约 2–3 分钟", "烤至金黄，取出后再涂抹酱料。"),
    parameter("炒鸡蛋", "Scrambled Eggs", "pan", "用匹配的炉灶，中火加少量油", "炒至蛋液凝固", "鸡蛋炒好后先盛出，炒面时在最后放回。"),
    parameter("鸡蛋蔬菜炒面", "Egg & Vegetable Stir-Fried Noodles", "pan", "中火起步，视烹饪情况调火", "面条入锅后合炒约 1–2 分钟", "面条按包装另煮并沥干。先炒蔬菜，再加面条和炒好的鸡蛋，拌匀至热透。一次炒一人份。"),
    parameter("挂面", "Wheat Noodles", "pot", "沸水下锅，适度沸腾", "约 4–8 分钟", "按包装和粗细调整，入锅时轻搅。面条吸水膨胀，注意水位和泡沫。"),
    parameter("方便面", "Instant Noodles", "pot", "按需分块下入沸汤，等汤复沸", "约 3–5 分钟", "按包装煮熟。部队锅最后单独下面，先盛出已熟食材留出空间。"),
    parameter("预熟乌冬面", "Precooked Udon Noodles", "pot", "沸汤下锅，复沸后加热", "按包装", "按预熟乌冬的包装煮至热透。生乌冬和冷冻乌冬按各自包装操作。"),
    parameter("冷冻水饺", "Frozen Dumplings", "pot", "小批下入沸水，复沸后适度沸腾", "约 6–10 分钟", "包装优先。取一个较大的饺子，检查馅料中心熟透。"),
    parameter("冷冻馄饨", "Frozen Wontons", "pot", "小批下入沸汤，复沸后适度沸腾", "约 5–8 分钟", "按包装决定是否解冻，检查馅料中心熟透。"),
    parameter("龙口粉丝", "Glass Noodles", "pot", "按包装泡发，入汤后复沸", "约 3–5 分钟", "以包装上的泡发和煮制用时为准。粉丝会膨胀，与其他食材分批煮。"),
    parameter("土豆薄片", "Thin Potato Slices", "pot", "切成约 3–5 mm，入汤后复沸", "约 5 分钟起检查", "煮至能用筷子或叉子轻松穿透。"),
    parameter("鱼丸", "Fish Balls", "pot", "小批下入沸汤，复沸后适度沸腾", "约 5–8 分钟", "包装优先，切开较大的鱼丸检查中心是否热透。"),
    parameter("虾滑", "Shrimp Paste for Hot Pot", "pot", "分成小份下锅并复沸", "约 3–5 分钟", "按包装和大小调整，检查中心是否熟透。"),
    parameter("生虾仁", "Raw Prawns", "pot", "小批下入沸汤，等汤复沸", "按包装和大小检查", "虾肉煮至紧实且中心完全不透明。"),
    parameter("肥牛卷", "Sliced Beef Rolls", "pot", "逐片展开下锅，等汤复沸", "约 1–2 分钟起检查", "按厚度和包装调整，逐片煮透。生熟使用不同的夹子。"),
    parameter("金针菇", "Enoki Mushrooms", "pot", "洗净掰散，小批入汤后复沸", "约 3–5 分钟起检查", "按包装煮至完全熟透。"),
    parameter("韩式年糕", "Korean Rice Cakes", "pot", "按包装准备，入汤后复沸", "约 5–8 分钟", "按包装煮至软熟，轻搅防粘。"),
    parameter("青菜（小白菜或娃娃菜）", "Leafy Greens (Pak Choi or Baby Chinese Cabbage)", "pot", "洗净下入沸汤，等汤复沸", "约 1–4 分钟", "小白菜通常 1–2 分钟，娃娃菜约 2–4 分钟。按叶片和菜梗大小调整，煮至熟。"),
    parameter("蛋花", "Egg Ribbons", "pot", "将打散的蛋液沿沸汤细细倒入", "煮至完全凝固", "保持适度沸腾，蛋液完全凝固后再盛出。"),
    parameter("经典圣诞热红酒", "Classic Christmas Mulled Wine", "pot", "小火加热到冒热气、锅边刚有细小气泡，始终避免沸腾", "冒热气后温热浸香约 15–20 分钟", "最后 5 分钟放入整根肉桂棒，关火后搅入蜂蜜。普通红酒可用炉灶锅，使用电煮锅须按设备说明。")
  ];

  const day = (Brunch, Dinner) => ({ Brunch, Dinner });
  const defaultPlan = [
    day("yoghurt-bowl", "roasted-salmon"),
    day("fruit-porridge", "garlic-chicken"),
    day("salmon-toast", "steak-chips"),
    day("chicken-sandwich", "katsu-curry"),
    day("yoghurt-bowl", "fish-chips"),
    day("english-breakfast", "honey-wings"),
    day("salmon-toast", "beef-lasagne")
  ];
  const mixedPlan = [
    day("salmon-toast", "tomato-beef-noodles"),
    day("tomato-egg-noodles", "garlic-chicken"),
    day("yoghurt-bowl", "prawn-udon"),
    day("prawn-wonton-soup", "roasted-salmon"),
    day("fruit-porridge", "haidilao-hot-pot"),
    day("english-breakfast", "steak-chips"),
    day("boiled-dumplings", "budae-jjigae")
  ];

  const storage = [
    { food: "冷冻鸡米花、薯条、薯饼", method: "冷冻室，−18°C 或以下" },
    { food: "冷冻混合蔬菜", method: "冷冻室，−18°C 或以下" },
    { food: "冷冻千层面、冷冻鱼排", method: "冷冻室" },
    { food: "新鲜鸡肉、牛排、三文鱼", method: "冷藏室，遵循 Use By 日期" },
    { food: "牛奶、酸奶、芝士", method: "冷藏室" },
    { food: "鸡蛋", method: "冷藏室" },
    { food: "未成熟的梨、牛油果", method: "室温保存" },
    { food: "成熟的梨、牛油果", method: "冷藏室" },
    { food: "蜂蜜、花生酱、燕麦", method: "阴凉干燥处" },
    { food: "开封后的果酱", method: "按包装要求冷藏" }
  ];
  const safety = [
    {
      title: "空气炸锅使用注意事项",
      text: "炸篮应留足空间，食材尽量平铺。生鸡肉必须彻底熟透，切开最厚处，肉要滚烫冒热气、没有粉色，肉汁清澈。冷冻加工食品按包装说明操作。预热时应等食材能压住烘焙纸再放入。接触生肉的器具清洗后方可再次使用。"
    },
    {
      title: "微波炉使用注意事项",
      text: "使用标有 Microwave Safe 的碗或容器。金属餐具及未经明确许可的铝箔容器应取出。避免直接加热带壳鸡蛋。加热普通食品时给容器留排气口，专用蒸汽袋按产品说明操作。注意高温蒸汽，避免烫伤。"
    },
    {
      title: "烤面包机使用注意事项",
      text: "只放适合烘烤的面包。黄油、蜂蜜、果酱和花生酱应在烤好后涂抹。定期清理底部面包屑托盘。如果仍有强烈塑料烧焦气味，应停止使用并联系商家处理。"
    },
    {
      title: "电煮锅日常清洁",
      text: "使用完毕后拨到 OFF、拔掉插头，待锅体和玻璃锅盖冷却。用软海绵清洗锅内和锅盖，用拧干的湿布擦拭锅体外侧，再擦干。严禁将锅体或任何电气部件浸入水中。保持插头和电源接口干燥。"
    },
    {
      title: "电煮锅除垢",
      text: "在锅内加入柠檬酸溶液或白醋溶液，液面低于 MAX。用 High Heat 煮沸，全程看管。拨到 OFF 并拔掉插头，在断电状态下浸泡 30–60 分钟。待冷却后倒掉溶液，用清水冲洗锅内 2–3 次并擦干。避免水接触电源接口，严禁浸泡锅体或电气部件。"
    }
  ];

  window.KITCHEN_DATA = {
    sourceIntro: "食材用量以各食谱的默认份量为基础。日常食材可在 Tesco 和 Amazon 采购，亚洲食材可在 Joybuy 查找。冷冻食品优先遵循包装说明。",
    recipes,
    noodleRecipeIds: [
      "tomato-beef-noodles", "prawn-udon", "tomato-egg-noodles",
      "egg-vegetable-stir-fried-noodles", "spring-onion-oil-noodles", "kimchi-tofu-noodle-soup"
    ],
    condiments,
    condimentsNote: "优先购买橄榄油、盐、黑胡椒、蒜粉、红椒粉和生抽。六种基础调味料可覆盖大多数日常烹饪需求。",
    parameters,
    potSpecifications,
    parametersNote: "水煮和煮汤时，用 High Heat 煮沸或复沸，再尝试切到 Low Heat 维持适度沸腾。若 Low Heat 无法维持沸腾，切回 High Heat 并继续观察。此类煮制时间从下料后复沸起算，食品包装说明优先，盛出前确认熟透。加料后的总液面须低于 MAX，留出泡沫和液面上升的空间。人数增加时分批。葱油拌面的 Tesco 细鸡蛋面按包装关火浸泡。热红酒另按下表的酒液温度操作。",
    drinkShopping: [
      { retailer: "Tesco", items: "红酒、橙子、苹果、蜂蜜、肉桂棒、整粒丁香" },
      { retailer: "Joybuy", items: "整颗八角、肉桂棒、整粒丁香、生姜" },
    ],
    defaultPlan,
    mixedPlan,
    weekNotes: [
      "每周食材支出约 £50–70，每月约 £217–303，不含外出就餐。为原文估算，英国超市实际价格可能变动。",
      "优先掌握希腊酸奶水果碗、热燕麦粥、蒜香烤鸡腿饭及烤三文鱼，将其作为科研期间的常规饮食，其他菜谱轮换口味。"
    ],
    storage,
    storageNote: "冷藏室建议维持在 0–5°C。",
    safety
  };
})();
