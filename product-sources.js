(() => {
  'use strict';

  const tesco = (id, en, note) => ({
    retailer: 'Tesco', url: `https://www.tesco.com/shop/en-GB/products/${id}`, en, note,
  });
  const joybuy = (path, zh, en) => ({
    retailer: 'Joybuy', url: `https://${path}`, zh, en,
  });
  const amazon = (path, zh, en) => ({
    retailer: 'Amazon', url: `https://www.amazon.co.uk/${path}`, zh, en,
  });
  // For items without a single suitable product page, link to the shop's own results.
  const browseTesco = (query, zh, en) => ({
    retailer: 'Tesco', url: `https://www.tesco.com/shop/en-GB/search?query=${encodeURIComponent(query)}`, zh, en,
  });
  const airFryerNote = {
    zh: '该商品的空炸参数以至少 3.8 L 的设备测试。2 L 炸锅的用时仍以实际熟度为准。',
    en: 'The air-fryer instructions were tested on a 3.8 L or larger appliance. For a 2 L air fryer, check doneness when adjusting the timing.',
  };
  const chickenBites = tesco('304795987', 'Southern Fried Chicken Bites 500 g', airFryerNote);
  const instantNoodles = joybuy('www.joybuy.co.uk/explore/instant-ramen/10tiVGrQ', '选购袋装方便面', 'Browse packet instant noodles');

  // Match the ingredient as used in the recipe. Links can be to a suitable
  // example or to a range, where the choice of product is flexible.
  const oil = tesco('254918067', 'Pure Vegetable Oil 1 L');
  const eggs = tesco('250802613', 'Free Range Eggs Medium 6 Pack');
  const springOnions = tesco('281035500', 'Bunched Spring Onions 100 g');
  const sugar = tesco('266386106', 'Granulated Sugar 1 kg');

  const whiteSesame = tesco('259652136', 'Sesame Seeds 100 g');
  const blackSesame = [
    tesco('309461833', 'Black Sesame Seeds 100 g'),
    amazon('black-sesame-seeds/s?k=black+sesame+seeds', '选购黑芝麻，如 Yutaka 100 g', 'Browse black sesame seeds, such as Yutaka 100 g'),
  ];
  const plainPancake = tesco('264594358', 'Shana Plain Paratha 5 Pack 400 g');
  // An array lists more than one shop, with the preferred one first.
  const pancakes = [
    plainPancake,
    joybuy('www.joybuy.co.uk/dp/synear-scallion-flavor-pancake-450g/10000007', '思念葱香手抓饼 450 g', 'Synear Scallion Flavor Pancake 450 g'),
  ];
  const mozzarella = tesco('257480267', 'Grated Mozzarella 250 g');
  const salt = tesco('251975227', 'Saxa Salt 750 g');
  const blackPepper = tesco('256146389', 'Ground Black Pepper 50 g');
  const banana = tesco('275280804', 'Bananas Loose');
  const pear = tesco('284475129', 'Ready to Eat Conference Pears 4 Pack');
  const sirloin = tesco('308495443', 'Finest Sirloin Steak 227 g');
  const ribeye = tesco('308458275', 'Finest Ribeye Steak 227 g');

  window.KITCHEN_RECIPE_PRODUCTS = {
    'cheese-sausage-rolls': {
      'frozen-shou-zhua-bing': pancakes,
      frankfurters: tesco('254273333', 'Herta Classic Frankfurters 10 Pack 350 g'),
      'grated-mozzarella': mozzarella,
      eggs,
      'sesame-seeds': whiteSesame,
    },
    'beef-zha-cai-guokui': {
      'frozen-shou-zhua-bing': pancakes,
      'beef-mince': {
        retailer: 'Tesco', url: 'https://www.tesco.com/shop/en-GB/search?query=beef+mince',
        zh: '选购 Lean Beef Steak Mince 5% Fat 250 g', en: 'Look for Lean Beef Steak Mince 5% Fat 250 g',
      },
      'zha-cai': [
        joybuy('www.joybuy.co.uk/dp/wu-jiang-crisp-refreshing-pickled-mustard/10001972', '乌江鲜脆榨菜 80 g', 'Wujiang Mustard Tuber Slices 80 g'),
        amazon('Wujiang-Chinese-Pickled-Vegetable-Assortment/dp/B0FBLJF8QB', '乌江榨菜 12 包组合装', 'Wujiang Zha Cai Assortment, 12 packs'),
      ],
      'spring-onion': springOnions,
      'oyster-sauce': tesco('276786384', 'Lee Kum Kee Premium Oyster Sauce 255 g'),
      'sesame-seeds': whiteSesame,
    },
    'purple-sweet-potato-cheese-pies': {
      'frozen-shou-zhua-bing': plainPancake,
      'purple-sweet-potato': joybuy('www.joybuy.co.uk/dp/perfect-gift-for-chinese-new-year/10002037', '良品铺子小紫薯 100 g', 'Bestore Mini Purple Sweet Potatoes 100 g'),
      'grated-mozzarella': mozzarella,
      'condensed-milk': [
        tesco('258050084', 'Carnation Sweetened Condensed Milk 397 g'),
        amazon('carnation-squeezy/s?k=carnation+squeezy', '选购 Carnation 炼乳 397 g', 'Browse Carnation condensed milk 397 g'),
      ],
      milk: tesco('251314095', 'British Skimmed Milk 568 ml'),
      eggs,
      'sesame-seeds': whiteSesame,
    },
    'vegetable-cheese-ring': {
      'frozen-shou-zhua-bing': pancakes,
      'grated-mozzarella': mozzarella,
      eggs,
      'black-sesame-seeds': blackSesame,
    },
    'folded-pancake-sandwich': {
      'frozen-shou-zhua-bing': pancakes,
      eggs,
      'cooked-ham': tesco('316177140', 'British Cooked Ham Slices 120 g'),
      'mozzarella-slices': tesco('309183540', 'Mozzarella Slices 250 g'),
      spinach: tesco('301219119', 'Baby Spinach 250 g'),
      tomato: tesco('282997799', 'Salad Tomatoes 6 Pack'),
      'black-sesame-seeds': blackSesame,
    },
    'pineapple-beef-skewers': {
      'steak-choice': tesco('308495443', 'Finest Sirloin Steak 227 g'),
      pineapple: tesco('311449005', 'Pineapple Chunks 300 g'),
      'oyster-sauce': tesco('276786384', 'Lee Kum Kee Premium Oyster Sauce 255 g'),
      sugar,
      'bbq-seasoning': tesco('254777561', 'Schwartz Classic BBQ Seasoning 44 g'),
      'vegetable-oil': oil,
    },
    'shrimp-egg-cups': {
      eggs,
      'cooked-ham': tesco('316177140', 'British Cooked Ham Slices 120 g'),
      'spring-onion': springOnions,
    },
    'banana-oat-cake': {
      banana: tesco('275280804', 'Bananas Loose'),
      'porridge-oats': tesco('254853776', 'Scottish Oats Porridge 1 kg'),
      eggs,
      milk: tesco('251314095', 'British Skimmed Milk 568 ml'),
      'mixed-nuts': tesco('266375033', 'Mixed Nuts 200 g'),
      'vegetable-oil': oil,
    },
    'butter-baked-apples': {
      apple: tesco('284475550', 'Gala Apples'),
      butter: tesco('290921181', 'British Unsalted Butter 250 g'),
      sugar,
      'ground-cinnamon': tesco('301392397', 'Schwartz Ground Cinnamon 39 g'),
    },
    'sweet-corn-pancake': {
      sweetcorn: tesco('321322762', 'Naturally Sweet Sweetcorn in Water 3 × 200 g', {
        zh: '每罐沥水后约 160 g，一人份取 150 g。', en: 'Each tin gives about 160 g drained. Use 150 g per serving.',
      }),
      cornflour: tesco('313514985', 'Brown & Polson Cornflour 500 g'),
      sugar,
      'vegetable-oil': oil,
    },
    'fermented-rice-mini-tangyuan': {
      'fermented-rice': joybuy('www.joybuy.co.uk/dp/mi-popo-sweet-glutinous-rice-wine/10001882', '米婆婆甜酒酿 900 g', 'Mi Popo Sweet Glutinous Rice Wine 900 g'),
      sugar,
    },
    'red-bean-mini-tangyuan': {
      'adzuki-beans': tesco('256530717', 'Wholefood Adzuki Beans 500 g'),
      cornflour: tesco('313514985', 'Brown & Polson Cornflour 500 g'),
    },
    'korean-sweet-chilli-fried-chicken': {
      'bibigo-chicken': joybuy('www.joybuy.co.uk/explore/frozen-chicken-karaage/uC3Wqx4J', '选购必品阁甜辣酱炸鸡 350 g，先核对空炸说明', 'Look for Bibigo Sweet & Spicy Chicken 350 g and check the air-fryer instructions'),
      'sesame-seeds': tesco('259652136', 'Sesame Seeds 100 g'),
      'spring-onion': springOnions,
    },
    'air-fryer-dumplings': {
      'air-fryer-gyoza': joybuy('www.joybuy.co.uk/explore/dumplings/4Qj0hTam', '筛选包装标明可空炸的饺子', 'Look for dumplings with air-fryer instructions'),
      'chilli-oil': tesco('276730911', 'Lee Kum Kee Chiu Chow Chilli Oil 170 g'),
      'vegetable-oil': oil,
    },
    'spring-onion-oil-noodles': {
      'egg-noodles': tesco('272640511', 'Fine Egg Noodles 250 g'),
      'wheat-noodles': joybuy('www.joybuy.co.uk/explore/dried-noodles-1kg/H8qdVTbS', '选购中式细挂面或龙须面', 'Browse fine wheat or Longxu noodles'),
      'spring-onion': tesco('281035500', 'Bunched Spring Onions 100 g'),
      'vegetable-oil': tesco('254918067', 'Pure Vegetable Oil 1 L'),
      eggs: tesco('250802613', 'Free Range Eggs Medium 6 Pack'),
      bacon: tesco('267991943', 'Unsmoked Back Bacon Rashers 300 g'),
      'pork-sausages': tesco('261879050', 'British Pork Sausages 8 Pack 454 g'),
      'pak-choi': tesco('330774641', 'Baby Pak Choi 90 g'),
      spinach: tesco('301219119', 'Baby Spinach 250 g'),
    },
  };

  window.KITCHEN_PRODUCT_SOURCES = {
    'hash-browns': tesco('282059931', 'Hash Browns 750 g', airFryerNote),
    'smoked-salmon': tesco('313853669', 'Finest Scottish Smoked Salmon 100 g'),
    'breaded-chicken-choice': chickenBites,
    'chicken-bites': chickenBites,
    'breaded-chicken-fillet': tesco('315761020', 'Crispy Chicken Breast Fillets 350 g', airFryerNote),
    'frozen-chips': tesco('278943040', 'Homestyle Straight Cut Chips', airFryerNote),
    'battered-cod': tesco('330747933', 'Battered Chunky Cod Fillets 250 g', airFryerNote),
    'mixed-vegetables': tesco('277221026', 'Birds Eye Steamfresh Mixed Vegetables Steam Bags 540 g'),
    'microwave-rice': tesco('251679518', 'Microwave Long Grain Rice 250 g'),
    'frozen-beef-lasagne': tesco('303182268', 'Frozen Beef Lasagne 400 g'),
    'tartare-sauce': tesco('256992930', 'Tartare Sauce 175 g'),
    'tinned-tuna': tesco('303887546', 'Tuna Chunks in Spring Water 145 g'),
    'panko-breadcrumbs': tesco('268582625', 'Panko Breadcrumbs 150 g'),
    'katsu-curry-sauce': tesco('390092281', 'Wasabi Katsu Curry Sauce 300 g'),
    'king-prawns': tesco('264377040', 'Raw King Prawns 165 g'),
    'hot-pot-base': joybuy('www.joybuy.co.uk/explore/hotpot-soup-base/5BE330mX', '选购火锅底料', 'Browse hot pot soup bases'),
    'tomato-hot-pot-base': joybuy('m.joybuy.co.uk/dp/10001554?ref_sku=10001552&requestIdentity=productDetailFrequentlyBought', '海底捞番茄火锅底料 200 g', 'Haidilao Tomato Hot Pot Base 200 g'),
    'spicy-hot-pot-base': joybuy('m.joybuy.co.uk/dp/haidilao-clear-oil-hot-pot-soup/10001552', '海底捞清油麻辣火锅底料 220 g', 'Haidilao Clear Oil Mala Soup Base 220 g'),
    'sliced-beef-rolls': joybuy('m.joybuy.co.uk/dp/10001855?ref_sku=10001853&requestIdentity=aiBotProductRecommend', 'Freshasia 火锅肥牛片 400 g', 'Freshasia Sliced Beef for Hot Pot 400 g'),
    'hot-pot-shrimp-paste': joybuy('m.joybuy.co.uk/dp/10001863?requestIdentity=cmsPage', 'Freshasia 冷冻火锅虾滑 150 g', 'Freshasia Frozen Hotpot Shrimp Paste 150 g'),
    'fish-balls': joybuy('www.joybuy.co.uk/explore/hotpot-balls/2Mr4fkn2', '选购鱼丸（如 Freshasia 丸江鱼丸）', 'Look for fish balls, such as Freshasia WanJiang Fish Balls'),
    'glass-noodles': joybuy('www.joybuy.co.uk/explore/longkou-glass-noodles/sXN9wsKQ', '选购龙口粉丝', 'Browse Longkou glass noodles'),
    'frozen-prawn-wontons': joybuy('www.joybuy.co.uk/explore/shrimp-wonton/QurhcWcQ', '选购冷冻鲜虾馄饨，部分产品含猪肉', 'Browse frozen prawn wontons, some containing pork'),
    'frozen-dumplings': joybuy('www.joybuy.co.uk/explore/pork-dumplings-400g/zO1bAbcn', '选购可水煮的冷冻饺子', 'Look for frozen dumplings with boiling instructions'),
    'udon-noodles': tesco('276056557', 'Straight To Wok Udon Noodles 300 g'),
    'miso-paste': tesco('304368111', 'Miso Paste 100 g'),
    kimchi: tesco('309163852', 'Sun Hee Kimchi 190 g'),
    gochujang: joybuy('m.joybuy.co.uk/dp/ofood-red-pepper-paste-gochujang-original/100010510153174?requestIdentity=productDetailFrequentlyBought', 'O’Food 韩式辣椒酱 170 g', 'O’Food Original Gochujang 170 g'),
    'instant-noodles': instantNoodles,
    'korean-instant-noodles': instantNoodles,
    'frozen-shou-zhua-bing': pancakes,
    'light-soy-sauce': joybuy('m.joybuy.co.uk/dp/10003467?ref_sku=10557877&siteCode=UK-Site', '李锦记特级生抽 150 mL', 'Lee Kum Kee Premium Light Soy Sauce 150 mL'),
    'chinese-black-vinegar': joybuy('m.joybuy.co.uk/dp/hengshun-zhenjiang-aromatic-vinegar-500ml/10001355', '恒顺镇江香醋 500 mL', 'Heng Shun Zhenjiang Aromatic Vinegar 500 mL'),
    'chilli-oil': joybuy('m.joybuy.co.uk/dp/cui-hong-mala-chili-oil-200g/10003510', '翠宏麻辣红油 200 g', 'Cui Hong Mala Chilli Oil 200 g'),
    'cinnamon-stick': tesco('254918672', 'Schwartz Cinnamon Sticks 13 g'),
    'whole-cloves': tesco('254918735', 'Schwartz Whole Cloves 22 g'),
    'star-anise': joybuy('www.joybuy.co.uk/explore/star-anise-spice/XO1Oa7KZ', '选购整颗八角', 'Browse whole star anise'),

    // Everyday ingredients shared by several recipes.
    eggs: eggs,
    milk: tesco('251314095', 'British Skimmed Milk 568 ml'),
    butter: tesco('290921181', 'British Unsalted Butter 250 g'),
    'greek-yoghurt': tesco('258170229', 'Greek Style Yogurt 500 g'),
    'cheese-slices': tesco('307760874', 'Creamfields Cheese Slices 15 Pack 255 g'),
    parmesan: tesco('255081368', 'Grated Parmigiano Reggiano 100 g'),
    'pork-sausages': tesco('261879050', 'British Pork Sausages 8 Pack 454 g'),
    bacon: tesco('267991943', 'Unsmoked Back Bacon Rashers 300 g'),
    'salmon-fillet': tesco('297186912', 'Boneless Salmon Fillet 130 g'),
    'steak-choice': [sirloin, ribeye],
    'sirloin-steak': sirloin,
    'ribeye-steak': ribeye,
    'chicken-thighs': tesco('288661225', 'British Chicken Thigh Fillets 600 g'),
    'chicken-wings': tesco('320685155', 'Chicken Wings 1 kg'),
    'pork-loin-steak': tesco('293249908', 'Pork Loin Steaks 2 Pack 270 g'),
    tofu: tesco('314834869', 'Plant Chef Organic Firm Tofu 399 g'),
    'baked-beans': tesco('258510116', 'Baked Beans in Tomato Sauce 420 g'),
    'wholemeal-bread': tesco('299425783', 'Wholemeal Medium Sliced Bread 800 g'),
    bread: tesco('299425748', 'White Toastie Bread Thick Sliced 800 g'),
    'sourdough-bread': tesco('303629450', 'Finest White Sourdough Loaf 400 g'),
    'sesame-burger-bun': tesco('308091765', 'Finest Brioche Sesame Seed Burger Buns 4 Pack'),
    'porridge-oats': tesco('254853776', 'Scottish Oats Porridge 1 kg'),
    granola: tesco('275944625', 'Superberry Granola 500 g'),
    'mixed-nuts': tesco('266375033', 'Mixed Nuts 200 g'),
    'egg-noodles': tesco('272640511', 'Fine Egg Noodles 250 g'),
    avocado: tesco('255903025', 'Ripe & Ready Avocado'),
    lemon: tesco('253556398', 'Lemons Each'),
    pear: pear,
    banana: banana,
    'banana-or-pear': [banana, pear],
    blueberries: tesco('287356888', 'Blueberries 150 g'),
    apple: tesco('284475550', 'Gala Apples'),
    orange: tesco('253554014', 'Oranges Each'),
    lettuce: tesco('253557495', 'Iceberg Lettuce Each'),
    tomato: tesco('282997799', 'Salad Tomatoes 6 Pack'),
    'baby-potatoes': tesco('266125635', 'Miniature Potatoes 750 g'),
    'sweet-potato': tesco('310190037', 'Sweet Potatoes 1 kg'),
    'frozen-peas': tesco('250172580', 'Garden Peas 1 kg'),
    broccoli: tesco('307344549', 'Broccoli 375 g'),
    carrot: tesco('305953125', 'Carrots 1 kg'),
    onion: tesco('253557034', 'Brown Onions Loose'),
    'garlic-clove': tesco('315384380', 'Garlic 4 Pack'),
    'spring-onion': springOnions,
    coriander: tesco('292686490', 'Fresh Cut Coriander 30 g'),
    'fresh-red-chilli': tesco('255737636', 'Bird Eye Chillies 25 g'),
    'fresh-ginger': tesco('253559297', 'Root Ginger Loose'),
    spinach: tesco('301219119', 'Baby Spinach 250 g'),
    'pak-choi': tesco('330774641', 'Baby Pak Choi 90 g'),
    'shiitake-mushrooms': tesco('318075390', 'Finest Shiitake Mushrooms 125 g'),
    salt: salt,
    'sea-salt': tesco('257410991', 'Maldon Sea Salt 250 g'),
    'black-pepper': blackPepper,
    'salt-pepper': [salt, blackPepper],
    'white-pepper': tesco('254804674', 'Saxa White Pepper 25 g'),
    'garlic-granules': tesco('287851797', 'Garlic Granules 56 g'),
    paprika: tesco('316297913', 'Paprika 50 g'),
    rosemary: tesco('256149680', 'Dried Rosemary 27 g'),
    'sesame-seeds': whiteSesame,
    sugar: sugar,
    honey: tesco('274088885', 'Squeezy Clear Honey 340 g'),
    'peanut-butter': tesco('264769626', 'Smooth Peanut Butter 340 g'),
    mayonnaise: tesco('309197604', 'Mayonnaise 500 ml'),
    'sweet-chilli-sauce': tesco('289661172', 'Sweet Chilli Dipping Sauce 290 g'),
    'yellow-mustard': tesco('256363765', 'French’s American Classic Yellow Squeezy Mustard 226 g'),
    ketchup: tesco('250167878', 'Heinz Tomato Ketchup 460 g'),
    'oyster-sauce': tesco('276786384', 'Lee Kum Kee Premium Oyster Sauce 255 g'),
    'chicken-stock-cube': tesco('264545711', 'Chicken Stock Cubes 10 Pack 100 g'),
    'olive-oil': tesco('254918424', 'Olive Oil 1 L'),
    'vegetable-oil': oil,
    'alcohol-free-red-wine': tesco('305972269', 'Eisberg Signature Alcohol Free Merlot 75 cl'),
    mushrooms: tesco('287571051', 'Sliced Mushrooms 250 g'),
    'whole-milk': tesco('251314233', 'British Whole Milk 568 ml'),
    'grated-mozzarella': mozzarella,
    cornflour: tesco('313514985', 'Brown & Polson Cornflour 500 g'),
    'fruit-nut-mix': tesco('266387520', 'Fruit and Nut Mix 200 g'),
    'dark-chocolate': tesco('300794885', 'Classic 74% Dark Chocolate 100 g'),
    'strained-yoghurt': tesco('311220949', 'Fage Total 5% Fat Greek Recipe Yogurt 450 g'),
    'plain-flour': browseTesco('plain flour', '选购普通面粉', 'Browse plain flour'),
    cabbage: browseTesco('white cabbage', '选购卷心菜', 'Browse white cabbage'),
    'red-wine': browseTesco('merlot red wine 75cl', '选购干红，如 Merlot 75 cl', 'Browse dry red wine, such as Merlot 75 cl'),
    'red-grape-juice': browseTesco('red grape juice', '选购红葡萄汁', 'Browse red grape juice'),

    // The closest fresh produce these shops sell when the exact item is not listed.
    'baby-chinese-cabbage': { ...tesco('253559988', 'Chinese Leaf Each, in place of baby Chinese cabbage'), zh: 'Chinese Leaf 大白菜，可代替娃娃菜' },
    'enoki-mushrooms': { ...tesco('313852682', 'Finest Exotic Mixed Mushrooms 150 g, in place of enoki'), zh: 'Finest Exotic Mixed Mushrooms 150 g，可代替金针菇' },
    'green-vegetables': { ...tesco('330774641', 'Baby Pak Choi 90 g, or any leafy greens'), zh: 'Baby Pak Choi 90 g，也可换其他绿叶菜' },

    // Chinese and Korean groceries.
    'wheat-noodles': joybuy('www.joybuy.co.uk/dp/jin-long-yu-active-fermented-round/100507751', '金龙鱼圆挂面 800 g', 'Jin Long Yu Round Dried Noodles 800 g'),
    'fried-bean-curd-rolls': joybuy('www.joybuy.co.uk/dp/hot-pot-gathering-huahaishunda-fried-bean/100757628', '火锅响铃卷 120 g', 'Huahaishunda Fried Bean Curd Rolls 120 g'),
    'hot-pot-dipping-sauce': joybuy('www.joybuy.co.uk/dp/hot-pot-gathering-haidilao-hotpot-dipping/10001560', '海底捞原味火锅蘸料 120 g', 'Haidilao Hotpot Dipping Sauce Original 120 g'),
    'sesame-paste': joybuy('www.joybuy.co.uk/dp/hot-pot-gathering-classic-hot-pot/10002275', '王致和芝麻酱 225 g', 'Wang Zhi He Sesame Paste 225 g'),
    'dried-seaweed': joybuy('www.joybuy.co.uk/dp/zhen-shi-shan-dried-seaweed-50g/10005763', '干紫菜 50 g', 'Zhen Shi Shan Dried Seaweed 50 g'),
    'sesame-oil': joybuy('www.joybuy.co.uk/dp/lee-kum-kee-pure-sesame-oil/10003458', '李锦记纯芝麻油 207 ml', 'Lee Kum Kee Pure Sesame Oil 207 ml'),
    'dark-soy-sauce': joybuy('www.joybuy.co.uk/dp/lee-kum-kee-premium-dark-soy/10003431', '李锦记特级老抽 150 ml', 'Lee Kum Kee Premium Dark Soy Sauce 150 ml'),
    'dashi-stock': joybuy('www.joybuy.co.uk/dp/shimaya-konbu-dashi-no-moto-granule/10003350', 'Shimaya 昆布高汤粉 128 g', 'Shimaya Konbu Dashi Granules 128 g'),
    'luncheon-meat': joybuy('www.joybuy.co.uk/dp/spam-chopped-pork-and-ham-340/10003772', 'SPAM 午餐肉 340 g', 'SPAM Chopped Pork and Ham 340 g'),
    'mini-rice-balls': joybuy('www.joybuy.co.uk/dp/spring-home-tyj-mini-rice-balls/10530080', 'Spring Home 原味小汤圆 300 g', 'Spring Home Plain Mini Rice Balls 300 g'),
    'dried-osmanthus': joybuy('www.joybuy.co.uk/dp/zf-osmanthus-blossoms-20g/100741265', '干桂花 20 g', 'ZF Osmanthus Blossoms 20 g'),
    'goji-berries': joybuy('www.joybuy.co.uk/dp/zheng-feng-ningxia-wolfberry-100g/10323851', '宁夏枸杞 100 g', 'Zheng Feng Ningxia Goji Berries 100 g'),
    'rock-sugar': joybuy('www.joybuy.co.uk/dp/7fresh-fine-small-yellow-rock-sugar/100010660061667', '7FRESH 小粒黄冰糖 400 g', '7FRESH Small Yellow Rock Sugar 400 g'),
    'pickled-celtuce': joybuy('www.joybuy.co.uk/s?k=pickled+lettuce+stem', '选购即食莴笋或贡菜', 'Browse pickled celtuce or lettuce stem'),
    'korean-rice-cakes': joybuy('www.joybuy.co.uk/s?k=korean+rice+cakes', '选购韩式年糕', 'Browse Korean rice cakes'),
  };
})();
