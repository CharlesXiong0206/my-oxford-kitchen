(() => {
  const parameter = (setting, time, note) => ({ setting, time, note });

  window.KITCHEN_REFERENCE_EN = {
    sourceIntro: "Ingredient quantities are based on each recipe’s default serving or batch size. Tesco and Amazon are useful for everyday shopping, and you can look for Asian ingredients at Joybuy. Follow the pack instructions for frozen foods.",
    condimentsNote: "Start with olive oil, salt, black pepper, garlic granules, paprika and light soy sauce. These six essentials cover most everyday dishes.",
    parametersNote: "For boiling food in water or broth, use High Heat to bring it to or back to the boil, then try Low Heat to maintain a gentle boil. Return to High Heat if Low Heat cannot sustain the boil, and keep watching the pot. For these foods, guide times start when the pot returns to the boil after adding the ingredients. Follow packet instructions and check that food is cooked before serving. Keep the liquid below MAX after adding ingredients and leave room for foam and rising liquid. Cook in batches for extra servings. For spring onion oil noodles made with Tesco fine egg noodles, switch off and soak as directed on the packet. For mulled wine, follow the liquid temperature in the table below.",
    drinkShopping: [
      { retailer: "Tesco", items: "Red wine, oranges, apples, honey, cinnamon sticks and whole cloves" },
      { retailer: "Joybuy", items: "Whole star anise, cinnamon sticks, whole cloves and ginger" },
    ],
    storageNote: "Keep your fridge between 0 and 5°C.",
    weekNotes: [
      "Groceries are estimated at £50–70 per week, or about £217–303 per month, excluding meals out. These figures are from the original notes and UK supermarket prices may change.",
      "Start with Greek yoghurt and fruit, warm porridge, garlic chicken thighs with rice and roasted salmon. Make these regular meals during busy research weeks and rotate in other recipes for variety."
    ],
    condiments: {
      "olive-oil": "Meat, fish and potatoes",
      "sea-salt": "All-purpose seasoning",
      "black-pepper": "Steak, chicken and salmon",
      "garlic-granules": "Chicken thighs, chicken wings and potatoes",
      paprika: "Roast chicken and chips",
      "ground-cumin": "Chinese-style grilled meat",
      "chilli-powder": "Spicy grilled meat",
      rosemary: "Steak, potatoes and salmon",
      "light-soy-sauce": "Marinades for meat",
      "oyster-sauce": "Seasoning for Chinese-style meat dishes",
      honey: "Toast, porridge and honey-glazed chicken wings",
      mayonnaise: "Sandwiches",
      "sweet-chilli-sauce": "Chicken bites and chips",
      "tartare-sauce": "Fried fish",
      "katsu-curry-sauce": "Katsu curry rice",
      "bbq-sauce": "Chicken wings and thighs"
    },
    parameters: {
      "air|Pineapple Beef Skewers": parameter("200°C", "7 + 8 min", "Chill in the marinade for 15 minutes. Arrange short skewers in one layer, turn after 7 minutes and check the thickest piece."),
      "air|Shrimp and Egg Cups": parameter("160°C", "15 min", "One egg per cup. Leave space around each cup and check the egg is set and prawns are firm and opaque."),
      "air|Banana Oat Cake": parameter("160°C", "25 min", "Fill the dish to 70–80% and check for liquid egg in the centre. Cool briefly before turning out."),
      "air|Butter-Baked Apples": parameter("180°C", "20 min", "Keep cut-side up until a fork slides easily into the flesh."),
      "air|Sweet Corn Pancake": parameter("180°C", "Check at 15–20 min", "The original method takes 29 minutes. Check early and extend by 3–5 minutes at a time only if needed."),
      "air|Korean Sweet Chilli Fried Chicken": parameter("Follow the pack", "Time each stage", "Tutorial guide only, 200°C for 20 minutes total. Turn as directed and sauce after cooking. Cut a piece open to check there is no pink."),
      "air|Air Fryer Dumplings": parameter("180°C (tutorial)", "9 + 9 min", "Use only when packet directions match. Turn halfway and check the filling. Boil-only dumplings must be cooked first, then crisped briefly."),
      "air|Spring Onion Whites": parameter("160°C", "4–5 minutes", "For spring onion oil noodles, toss the whites with 5 ml of oil in a suitable foil dish or small baking dish."),
      "air|Spring Onion Greens": parameter("150°C", "4–6 minutes", "Add the greens and 5 ml of oil. Check at 3 minutes. Look for golden whites and lightly browned edges on the greens."),
      "air|Extra Roasting for Spring Onions": parameter("150°C", "1 minute at a time", "Only roast longer if the onions need more colour. Check each time and keep the oil."),
      "pot|Water for Spring Onion Oil Noodles": parameter("High Heat", "Until boiling", "Heat 800–900 ml of water per serving while the onions roast. Keep the water, noodles and foam below MAX."),
      "pot|Fine Wheat Noodles for Spring Onion Oil Noodles": parameter("Low Heat", "Follow the packet", "After it returns to the boil, adjust to maintain a gentle boil. Cook one serving at a time. Reserve 15 ml of hot noodle water before draining."),
      "pot|Tesco Fine Egg Noodles": parameter("OFF", "About 5 minutes, per packet", "Add the noodles to boiling water and switch off. Stir frequently while soaking. Reserve 15 ml of hot noodle water, then drain and rinse as directed."),
      "air|Tesco Frozen Chicken Bites": parameter("180°C", "12–14 minutes", "These timings are from the pack of the original product. Check the product, basket load and pack instructions. Turn after 6–7 minutes and leave to stand for 1 minute after cooking."),
      "air|Frozen Chips": parameter("190–200°C", "12–20 minutes", "Follow the pack instructions and shake halfway through."),
      "air|Frozen Hash Browns": parameter("180–200°C", "12–15 minutes", "Follow the instructions on your pack."),
      "air|Pork Sausages": parameter("180°C", "12–16 minutes", "Turn halfway through and cook thoroughly."),
      "air|Bacon": parameter("180°C", "5–8 minutes", "Cook thoroughly."),
      "air|Chicken Thighs": parameter("190°C", "20–30 minutes", "These times are for bone-in thighs. Boneless thighs usually cook faster. Turn halfway through. Cut into the thickest part to check for no pink and clear juices."),
      "air|Chicken Wings": parameter("190°C", "20–30 minutes", "Turn halfway through. Cut into the thickest part to check for no pink and clear juices."),
      "air|Salmon Fillet": parameter("180°C", "10–15 minutes", "Adjust for thickness and check that the salmon is cooked throughout."),
      "air|Steak": parameter("200°C", "5–15 minutes", "For a chilled whole-cut steak about 2–2.5 cm thick. See the recipe for timings by doneness, and check that the steak type is suitable."),
      "air|Baby Potatoes": parameter("190°C", "20–25 minutes", "Shake halfway through and cook until tender in the centre."),
      "air|Sweet Potato Chunks": parameter("190°C", "15–20 minutes", "Turn halfway through and cook until tender in the centre."),
      "micro|Mixed Steam Bag Vegetables": parameter("800 W", "3 minutes", "Follow your steam-bag instructions. The original notes specify a 1-minute standing time before opening."),
      "micro|Microwave Rice": parameter("800 W", "About 2 minutes", "Follow the pack instructions, including whether to open the vent."),
      "micro|Scrambled Eggs": parameter("800 W", "Cook in bursts until fully set", "The original guide starts with 30 seconds, then calls for stirring and further 20-second bursts until fully set."),
      "micro|Baked Beans": parameter("800 W", "1–2 minutes", "Stir halfway through and heat until piping hot throughout."),
      "micro|Porridge": parameter("800 W", "2–3 minutes", "Use a deep bowl and follow the pack instructions."),
      "micro|Tesco Beef Lasagne": parameter("800/900 W", "5 + 4 minutes", "The original notes describe an older pack with 1 minute of standing time after each stage. Check the instructions on your current pack."),
      "toast|Toast": parameter("Medium", "About 2–3 minutes", "Toast until golden, then remove from the toaster before adding toppings."),
      "pan|Scrambled Eggs": parameter("Use a compatible hob and a little oil over medium heat", "Cook until fully set", "Take the egg out of the pan once cooked. For noodle stir-fries, return it to the pan at the end."),
      "pan|Egg & Vegetable Stir-Fried Noodles": parameter("Start over medium heat and adjust as needed", "Toss for about 1–2 minutes after adding the noodles", "Cook the noodles separately as directed on the packet and drain them. Fry the vegetables first, then add the noodles and cooked egg and toss until piping hot. Make one serving per batch."),
      "pot|Wheat Noodles": parameter("Add to boiling water and maintain a gentle boil", "About 4–8 minutes", "Follow the packet and adjust for noodle thickness. Stir gently after adding. Noodles expand as they absorb water, so watch the level and foam."),
      "pot|Instant Noodles": parameter("Break up the noodle cake if needed, add to boiling broth and return to the boil", "About 3–5 minutes", "Follow the packet. For budae jjigae, take out the cooked ingredients and cook the noodles separately in the broth at the end."),
      "pot|Precooked Udon Noodles": parameter("Add to boiling broth and bring it back to the boil", "Follow the packet", "Heat precooked udon through as directed. Follow the respective packet instructions for uncooked or frozen udon."),
      "pot|Frozen Dumplings": parameter("Add a small batch to boiling water, then return to a gentle boil", "About 6–10 minutes", "Follow the packet and check that the filling of a larger dumpling is fully cooked in the centre."),
      "pot|Frozen Wontons": parameter("Add a small batch to boiling broth, then return to a gentle boil", "About 5–8 minutes", "Check the packet to see whether to defrost first. Check that the filling is cooked through to the centre."),
      "pot|Glass Noodles": parameter("Soak as directed, then return the broth to the boil after adding", "About 3–5 minutes", "Follow the packet for soaking and cooking times. Glass noodles expand, so cook them as a separate batch."),
      "pot|Thin Potato Slices": parameter("Slice about 3–5 mm thick and bring the broth back to the boil after adding", "Start checking after about 5 minutes", "Cook until a chopstick or fork goes through easily."),
      "pot|Fish Balls": parameter("Add a small batch to boiling broth, then return to a gentle boil", "About 5–8 minutes", "Follow the packet. Cut open a larger fish ball to check that it is piping hot in the centre."),
      "pot|Shrimp Paste for Hot Pot": parameter("Add in small portions and bring back to the boil", "About 3–5 minutes", "Follow the packet, adjust for portion size and check that the shrimp paste is fully cooked in the centre."),
      "pot|Raw Prawns": parameter("Add a small batch to boiling broth and bring it back to the boil", "Check by size and follow the packet", "Cook until the flesh is firm and opaque through the centre."),
      "pot|Sliced Beef Rolls": parameter("Unroll the slices, add them one at a time and return to the boil", "Start checking after about 1–2 minutes", "Adjust for thickness and follow any packet instructions. Cook each slice through. Use separate tongs for raw and cooked food."),
      "pot|Enoki Mushrooms": parameter("Wash and separate, then add a small batch and bring back to the boil", "Start checking after about 3–5 minutes", "Follow the packet instructions and cook thoroughly."),
      "pot|Korean Rice Cakes": parameter("Prepare as directed and bring the broth back to the boil after adding", "About 5–8 minutes", "Follow the packet and cook until tender. Stir gently to prevent sticking."),
      "pot|Leafy Greens (Pak Choi or Baby Chinese Cabbage)": parameter("Wash, add to boiling broth and bring back to the boil", "About 1–4 minutes", "Pak choi usually takes 1–2 minutes and baby Chinese cabbage about 2–4 minutes. Adjust for leaf and stalk size, and cook through."),
      "pot|Egg Ribbons": parameter("Drizzle the beaten egg into boiling broth", "Cook until fully set", "Maintain a gentle boil and serve once all the egg has set."),
      "pot|Classic Christmas Mulled Wine": parameter("Warm gently until steaming with tiny bubbles at the edge. Keep it below a boil.", "Infuse for about 15–20 minutes once the wine is steaming", "Add cinnamon for the final 5 minutes and stir in honey off the heat. A saucepan works for regular wine. Follow the appliance manual if using an electric pot.")
    },
    storage: [
      { food: "Frozen chicken bites, chips and hash browns", method: "Freezer at −18°C or below" },
      { food: "Frozen mixed vegetables", method: "Freezer at −18°C or below" },
      { food: "Frozen lasagne and frozen fish fillets", method: "Freezer" },
      { food: "Fresh chicken, steak and salmon", method: "Refrigerate and follow the use-by date" },
      { food: "Milk, yoghurt and cheese", method: "Refrigerate" },
      { food: "Eggs", method: "Refrigerate" },
      { food: "Unripe pears and avocados", method: "Keep at room temperature" },
      { food: "Ripe pears and avocados", method: "Refrigerate" },
      { food: "Honey, peanut butter and oats", method: "Keep in a cool, dry place" },
      { food: "Opened jam", method: "Refrigerate as directed on the pack" }
    ],
    safety: [
      {
        title: "Air fryer safety",
        text: "Leave room in the basket and spread the food in a single layer where possible. Cook raw chicken thoroughly. Cut into the thickest part. The meat should be steaming hot with no pink, and the juices should run clear. Follow the pack instructions for frozen prepared foods. Add baking paper only with food to weigh it down, after preheating. Wash any utensils that touched raw meat before using them again."
      },
      {
        title: "Microwave safety",
        text: "Use bowls and containers marked microwave-safe. Remove metal utensils and any foil containers that are not explicitly approved for microwave use. Avoid microwaving eggs in their shells. Vent ordinary containers and follow the pack instructions for purpose-made steam bags. Take care around hot steam to avoid scalds."
      },
      {
        title: "Toaster safety",
        text: "Use bread suitable for toasting. Add butter, honey, jam and peanut butter once the toast is out of the toaster. Clean the crumb tray regularly. If a strong smell of burning plastic persists, stop using the toaster and contact the retailer."
      },
      {
        title: "Cleaning the electric cooking pot",
        text: "Switch to OFF and unplug after use. Allow the body and glass lid to cool. Clean the inside and the lid with a soft sponge, wipe the outside with a well-wrung damp cloth, then dry it. Never immerse the pot body or any electrical part in water. Keep the plug and power connector dry."
      },
      {
        title: "Descaling the electric cooking pot",
        text: "Add a solution of citric acid or white vinegar, keeping the level below MAX. Bring it to the boil on High Heat and stay with the pot. Switch to OFF and unplug, then let the solution soak for 30–60 minutes with the power disconnected. Once cool, pour it away, rinse the inside with clean water 2–3 times, and dry it. Keep water away from the power connector and never immerse the pot body or electrical parts."
      }
    ]
  };
})();
