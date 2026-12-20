(() => {
  'use strict';

  const poultry = 'Use a clean food thermometer to check the centre of the thickest part, avoiding the bone. The UK Food Standards Agency (FSA) lists 75°C for at least 30 seconds as one safe cooking combination. Check the temperature when the timer ends.';
  const vegetables = 'The original guide of 3 minutes at 800 W plus 1 minute standing applies to some purpose-made single-portion steam bags. Check your packet for the number of bags, microwave power, which side faces up, whether to pierce it and the standing time. Remove ordinary frozen vegetables from their packaging and cook them thoroughly in a suitable container, following the packet instructions. Keep hot steam away from your face and hands when opening the bag.';
  const rice = 'Follow the current rice packet for microwave power, timing and how to open the packet. Store any unheated rice left in an opened packet as directed. Eat microwaved packet rice while hot and avoid reheating it again. Cool leftover freshly cooked rice as quickly as possible, ideally within 1 hour. Refrigerate it and eat it within 24 hours. Reheat only once and make sure it is piping hot throughout.';
  const variedPack = 'Follow the air-fryer directions on the packet you are using. Brand, portion size and thickness affect cooking time. If the packet gives no air-fryer directions, use one of the cooking methods it lists.';

  window.KITCHEN_SAFETY_EN = {
    general: [
      {
        title: 'Follow the packet for power, portions and standing time',
        text: 'The original air-fryer and microwave recipes were written for one person, a single-basket air fryer and an 800 W microwave. For a different pack size or more portions, follow your packet and cook in batches where needed. Follow the microwave instructions for venting, stirring and standing. Guide times tell you when to check whether food is cooked.',
      },
      {
        title: 'Electric cooking pot · MAX fill line and safe operation',
        text: 'Check that your accommodation permits the appliance. Add water or broth before switching it on. Keep the level below the MAX mark inside the pot after adding food or topping up, with room for bubbling and foam. Cook small batches and remove cooked food before adding more. Stay with the pot throughout. Never heat it empty, let it boil dry, or use it to pan-fry, stir-fry or deep-fry. Keep steam away from your face and hands when lifting the glass lid. Switch to OFF and unplug after use.',
      },
      {
        title: 'Electric cooking pot · packet instructions, guide times and doneness',
        text: 'Bring the liquid to the boil or back to the boil on High Heat, then use Low Heat if it maintains a gentle boil. Follow the packet for storing, defrosting and cooking frozen food. Cook raw meat, seafood and meat-filled foods through in small batches. Check the middle of the filling in dumplings and wontons. Use a clean food thermometer at the centre of the thickest part. The FSA gives 70°C for 2 minutes or 75°C for 30 seconds as safe temperature and time combinations for the centre of the food. Use the timer as a reminder to check doneness. Serve only once the food is cooked through.',
      },
      {
        title: 'Electric cooking pot · hot pot batches, separate utensils and enoki',
        text: 'Use separate tongs and containers for raw and cooked food. After topping up with water, bring the broth back to the boil before adding a small batch of ingredients. Let it return to the boil after each addition, and cook the batch through before lifting it out to serve. Keep enoki mushrooms refrigerated and cook them thoroughly as directed on the packet. Wash utensils, worktops and hands after contact with raw enoki.',
      },
      {
        title: 'Mulled wine · heating temperature',
        text: 'Use a thermometer to keep the wine at about 60–70°C. Avoid boiling. Mulled wine still contains alcohol. For an alcohol-free version, use red wine labelled 0.0% or red grape juice.',
      },
      { title: 'Frozen steam bags and ordinary packets', text: vegetables },
      {
        title: 'Prevent cross-contamination',
        text: 'Keep raw meat and fish sealed on a lower fridge shelf, separate from ready-to-eat food. Wash your hands after handling raw meat, fish or poultry. Wash knives, chopping boards and utensils thoroughly after contact. Avoid washing raw meat or poultry, as splashes can contaminate nearby surfaces.',
      },
      {
        title: 'Chilling, leftovers and rice',
        text: 'Keep the fridge at 0–5°C and the freezer at about −18°C. Follow storage instructions and use-by dates on the packet. Cool most leftovers quickly and refrigerate them within 2 hours. Eat or freeze them within 48 hours. Reheat them only once and until piping hot throughout. Cooked rice keeps for less time: ideally cool and refrigerate it within 1 hour, and eat it within 24 hours.',
      },
    ],
    recipes: {
      'salmon-toast': [
        {
          title: 'Who should take care with cold-smoked salmon?',
          text: 'The original recipe calls for smoked salmon labelled Ready to Eat. The FSA advises pregnant people and those with weakened immune systems to avoid eating ready-to-eat cold-smoked or cured fish without cooking it first. Older adults should also be aware of the risk. If using cold-smoked fish, heat it separately until steaming hot throughout or substitute a fully cooked fish fillet. Placing it on hot scrambled eggs does not heat it thoroughly.',
        },
      ],
      'chicken-sandwich': [
        {
          title: 'Check the pack size and type of chicken bites',
          text: 'The original guide for frozen chicken bites matches the Tesco Southern Fried Chicken Bites 500g product page: 180°C for 12–14 minutes, turning halfway, then standing for 1 minute. Tesco specifies an air fryer of at least 3.8 L and half a bag arranged in a single layer. For other bites, breaded chicken fillets or different pack sizes, follow the packet and check that the centre is cooked through.',
        },
      ],
      'roasted-salmon': [
        {
          title: 'Check doneness based on the thickness of the fillet',
          text: 'The original 180°C and 10–15 minutes are a guide. The FSA recommends checking that the centre of the fish is opaque and flakes easily with a fork.',
        },
        { title: 'Use only an inner bag intended for direct steaming', text: vegetables },
      ],
      'steak-chips': [
        {
          title: 'Cooking below well done is suitable only for whole-cut steak',
          text: 'The air-fryer doneness table comes from the original recipe. For a steak served less than well done, use a whole cut that has not been pierced, mechanically tenderised or restructured. Sear both sides and all edges thoroughly at a high temperature. Cook the steak through if you cannot confirm it is a whole cut or that every outer surface has been thoroughly cooked. Cook restructured, pierced or mechanically tenderised steak thoroughly.',
        },
      ],
      'garlic-chicken': [
        {
          title: 'Check the centre of the thighs with a thermometer',
          text: 'The doneness guidance comes from the original recipe. ' + poultry,
        },
        { title: 'Heat the microwave rice as directed on the packet', text: rice },
      ],
      'fish-chips': [
        {
          title: 'Cook frozen peas according to the packet',
          text: 'Use the amount of water and cooking time on the packet. Check that the peas are cooked through before draining. The FSA notes that frozen vegetables such as peas can carry bacteria.',
        },
      ],
      'katsu-curry': [
        {
          title: 'Check that the chicken or pork is cooked through',
          text: 'Use a clean food thermometer in the thickest part. The centre should reach 75°C for 30 seconds. Keep cooking if it is below that temperature.',
        },
        { title: 'Heat the microwave rice as directed on the packet', text: rice },
      ],
      'honey-wings': [
        {
          title: 'Check the wings are cooked and use a clean brush',
          text: 'The doneness guidance comes from the original recipe. ' + poultry + ' Use a clean brush and container for the honey. Keep utensils and marinade that have touched raw chicken away from the cooked wings.',
        },
      ],
      'beef-lasagne': [
        {
          title: 'The original instructions differ from the Tesco product page',
          text: 'The old packet described in the Word document called for 5 minutes at 800/900 W and 1 minute standing, then removing the film, heating for 4 more minutes and standing for 1 minute. The Tesco product page for the 400g Beef Lasagne says to remove the sleeve and pierce the film, microwave from frozen for 6 minutes at 800/900 W on full power, then remove the film. Before cooking, check the packet and pack size you have.',
        },
        {
          title: 'After removing the film, use the time for your microwave power',
          text: 'The Tesco product page for the 400g Beef Lasagne lists another 3 minutes at 800 W or 2 minutes at 900 W after removing the film, then 1 minute standing. Follow your packet and check that the centre is piping hot.',
        },
        { title: 'Use only an inner bag intended for direct steaming', text: vegetables },
      ],
    },
  };
})();
