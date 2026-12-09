/* js/recipe-data.js – all recipe details in one place.
   Used by recipes.js (the pop-up) and plan-suggestions.js (the diet planner).

   goals: which plan the recipe suits  → 'lose', 'maintain', 'gain'
   diet:  the strictest diet it fits   → 'vegan', 'vegetarian' or 'all'
   cuisine: 'Everyday', 'English', 'Indian' or 'Nepali'
   image: the recipe's photo, saved as images/recipes/<id>.jpg
   (if the photo is missing, a coloured tile is shown instead).
   Calories and macros are approximate, per serving. */

var RECIPES = [
  {
    id: 'avocado-toast',
    name: 'Avocado toast',
    cuisine: 'Everyday',
    type: 'Breakfast',
    image: 'images/recipes/avocado-toast.jpg',
    time: 10, servings: 1, difficulty: 'Easy',
    kcal: 280, protein: 13, carbs: 24, fat: 15,
    goals: ['lose', 'maintain'], diet: 'vegetarian',
    ingredients: ['1 slice wholegrain bread', '½ ripe avocado', '1 egg', 'Squeeze of lemon juice', 'Pinch of chilli flakes, salt and pepper'],
    method: [
      'Toast the bread until golden.',
      'Poach or boil the egg for about 6 minutes.',
      'Mash the avocado with the lemon juice, salt and pepper.',
      'Spread the avocado on the toast, top with the egg and sprinkle with chilli flakes.'
    ],
    tip: 'Swap the egg for cherry tomatoes to make it vegan.'
  },
  {
    id: 'chickpea-salad',
    name: 'Rainbow chickpea salad',
    cuisine: 'Everyday',
    type: 'Lunch',
    image: 'images/recipes/chickpea-salad.jpg',
    time: 15, servings: 2, difficulty: 'Easy',
    kcal: 410, protein: 15, carbs: 45, fat: 18,
    goals: ['lose', 'maintain'], diet: 'vegan',
    ingredients: ['1 tin chickpeas, drained', '1 red pepper, diced', '½ cucumber, diced', '10 cherry tomatoes, halved', '1 small red onion, sliced', '2 tbsp olive oil', 'Juice of 1 lemon', 'Handful of parsley'],
    method: [
      'Rinse and drain the chickpeas.',
      'Chop all the vegetables into bite-sized pieces.',
      'Whisk the olive oil, lemon juice, salt and pepper together.',
      'Toss everything in a large bowl with the dressing and parsley.'
    ],
    tip: 'Keeps well in the fridge for 2 days – great for packed lunches.'
  },
  {
    id: 'garden-pasta',
    name: 'Garden pasta',
    cuisine: 'Everyday',
    type: 'Dinner',
    image: 'images/recipes/garden-pasta.jpg',
    time: 25, servings: 2, difficulty: 'Easy',
    kcal: 460, protein: 16, carbs: 72, fat: 12,
    goals: ['maintain', 'gain'], diet: 'vegan',
    ingredients: ['160 g wholewheat pasta', '200 g cherry tomatoes', '2 handfuls spinach', '1 courgette, sliced', '2 garlic cloves', '1 tbsp olive oil', 'Fresh basil'],
    method: [
      'Cook the pasta in salted boiling water for 10–12 minutes.',
      'Meanwhile, fry the garlic and courgette in the oil for 5 minutes.',
      'Add the tomatoes and cook until they soften.',
      'Stir in the spinach until wilted, then mix with the drained pasta and basil.'
    ],
    tip: 'Add a tin of white beans for extra protein.'
  },
  {
    id: 'berry-yoghurt',
    name: 'Berry yoghurt pot',
    cuisine: 'Everyday',
    type: 'Snack',
    image: 'images/recipes/berry-yoghurt.jpg',
    time: 5, servings: 1, difficulty: 'Easy',
    kcal: 200, protein: 14, carbs: 22, fat: 6,
    goals: ['lose', 'maintain'], diet: 'vegetarian',
    ingredients: ['150 g Greek yoghurt', 'Handful of mixed berries', '1 tbsp mixed seeds', '1 tsp honey (optional)'],
    method: [
      'Spoon the yoghurt into a glass or bowl.',
      'Top with the berries and seeds.',
      'Drizzle with honey if you like.'
    ],
    tip: 'Use frozen berries – they are cheaper and just as nutritious.'
  },
  {
    id: 'salmon-greens',
    name: 'Salmon & greens',
    cuisine: 'Everyday',
    type: 'Dinner',
    image: 'images/recipes/salmon-greens.jpg',
    time: 25, servings: 1, difficulty: 'Medium',
    kcal: 520, protein: 35, carbs: 45, fat: 20,
    goals: ['maintain', 'gain'], diet: 'all',
    ingredients: ['1 salmon fillet', '75 g brown rice', 'Handful of green beans', '1 head broccoli (a few florets)', '1 tsp soy sauce', 'Lemon wedge'],
    method: [
      'Heat the oven to 200°C (180°C fan).',
      'Cook the rice following the packet instructions.',
      'Bake the salmon on a lined tray for 12–15 minutes.',
      'Steam the green beans and broccoli for 4–5 minutes.',
      'Serve everything together with soy sauce and lemon.'
    ],
    tip: 'Salmon is rich in omega-3 fats, which support heart health.'
  },
  {
    id: 'banana-oats',
    name: 'Banana oat bowl',
    cuisine: 'Everyday',
    type: 'Breakfast',
    image: 'images/recipes/banana-oats.jpg',
    time: 10, servings: 1, difficulty: 'Easy',
    kcal: 350, protein: 11, carbs: 55, fat: 10,
    goals: ['maintain', 'gain'], diet: 'vegan',
    ingredients: ['50 g porridge oats', '250 ml milk or oat drink', '1 banana', '½ tsp cinnamon', '1 tbsp chopped nuts'],
    method: [
      'Put the oats and milk in a pan over a medium heat.',
      'Stir for 4–5 minutes until thick and creamy.',
      'Slice the banana on top.',
      'Finish with cinnamon and nuts.'
    ],
    tip: 'For weight gain, stir in a spoon of peanut butter.'
  },

  /* ---------- ENGLISH ---------- */
  {
    id: 'scrambled-eggs',
    name: 'Scrambled eggs on toast',
    cuisine: 'English', type: 'Breakfast',
    image: 'images/recipes/scrambled-eggs.jpg',
    time: 10, servings: 1, difficulty: 'Easy',
    kcal: 330, protein: 20, carbs: 26, fat: 15,
    goals: ['lose', 'maintain'], diet: 'vegetarian',
    ingredients: ['2 eggs', '1 slice wholemeal bread', '1 tbsp milk', '1 tsp butter', 'Handful of cherry tomatoes', 'Salt and pepper'],
    method: [
      'Whisk the eggs with the milk, salt and pepper.',
      'Melt the butter in a pan over a low heat.',
      'Add the eggs and stir slowly until softly set.',
      'Serve on the toast with the tomatoes on the side.'
    ],
    tip: 'Cook the eggs low and slow so they stay soft and creamy.'
  },
  {
    id: 'beans-on-toast',
    name: 'Beans on toast',
    cuisine: 'English', type: 'Breakfast',
    image: 'images/recipes/beans-on-toast.jpg',
    time: 8, servings: 1, difficulty: 'Easy',
    kcal: 380, protein: 17, carbs: 62, fat: 6,
    goals: ['maintain', 'gain'], diet: 'vegan',
    ingredients: ['½ tin reduced-sugar baked beans', '2 slices wholemeal bread', 'Pinch of black pepper', 'Handful of spinach (optional)'],
    method: [
      'Warm the beans in a small pan for 3–4 minutes.',
      'Stir in the spinach until it wilts, if using.',
      'Toast the bread.',
      'Pour the beans over the toast and season with pepper.'
    ],
    tip: 'Choose reduced-salt, reduced-sugar beans.'
  },
  {
    id: 'jacket-potato',
    name: 'Jacket potato with tuna',
    cuisine: 'English', type: 'Lunch',
    image: 'images/recipes/jacket-potato.jpg',
    time: 60, servings: 1, difficulty: 'Easy',
    kcal: 420, protein: 30, carbs: 58, fat: 7,
    goals: ['lose', 'maintain'], diet: 'all',
    ingredients: ['1 medium baking potato', '1 small tin tuna in water, drained', '2 tbsp sweetcorn', '1 tbsp low-fat yoghurt', 'Side salad'],
    method: [
      'Heat the oven to 200°C (180°C fan).',
      'Prick the potato with a fork and bake for about 1 hour until soft inside.',
      'Mix the tuna, sweetcorn and yoghurt.',
      'Split the potato open, fill it and serve with the salad.'
    ],
    tip: 'Short on time? Microwave the potato for 8 minutes, then crisp it in the oven for 10.'
  },
  {
    id: 'chicken-veg-soup',
    name: 'Chicken & vegetable soup',
    cuisine: 'English', type: 'Lunch',
    image: 'images/recipes/chicken-veg-soup.jpg',
    time: 35, servings: 4, difficulty: 'Easy',
    kcal: 300, protein: 26, carbs: 30, fat: 7,
    goals: ['lose', 'maintain'], diet: 'all',
    ingredients: ['2 chicken breasts, diced', '2 carrots, diced', '2 celery sticks, sliced', '1 leek, sliced', '1 litre low-salt chicken stock', '100 g pearl barley', 'Fresh parsley'],
    method: [
      'Soften the leek, carrots and celery in a little oil for 5 minutes.',
      'Add the chicken and cook until it is no longer pink.',
      'Pour in the stock and barley and simmer for 25 minutes.',
      'Season and stir in the parsley before serving.'
    ],
    tip: 'Freezes well – make a batch for the week.'
  },
  {
    id: 'lentil-shepherds-pie',
    name: "Lentil shepherd's pie",
    cuisine: 'English', type: 'Dinner',
    image: 'images/recipes/lentil-shepherds-pie.jpg',
    time: 50, servings: 4, difficulty: 'Medium',
    kcal: 480, protein: 19, carbs: 75, fat: 10,
    goals: ['maintain', 'gain'], diet: 'vegan',
    ingredients: ['200 g green lentils', '1 onion, 2 carrots, 2 celery sticks, chopped', '1 tin chopped tomatoes', '500 ml vegetable stock', '800 g potatoes', '2 tbsp olive oil', 'Fresh thyme'],
    method: [
      'Boil the potatoes for 15 minutes, then mash with 1 tbsp oil.',
      'Fry the onion, carrots and celery in the rest of the oil for 5 minutes.',
      'Add the lentils, tomatoes, stock and thyme and simmer for 20 minutes until thick.',
      'Spoon into a dish, top with the mash and bake at 200°C for 20 minutes.'
    ],
    tip: 'Use half sweet potato in the mash for extra vitamins.'
  },
  {
    id: 'roast-chicken',
    name: 'Roast chicken & vegetables',
    cuisine: 'English', type: 'Dinner',
    image: 'images/recipes/roast-chicken.jpg',
    time: 45, servings: 2, difficulty: 'Medium',
    kcal: 450, protein: 38, carbs: 35, fat: 16,
    goals: ['lose', 'maintain'], diet: 'all',
    ingredients: ['2 chicken breasts', '300 g new potatoes, halved', '2 carrots and 1 parsnip, chopped', 'Handful of broccoli', '1 tbsp olive oil', 'Rosemary and garlic'],
    method: [
      'Heat the oven to 200°C (180°C fan).',
      'Toss the potatoes, carrots and parsnip in oil, rosemary and garlic and roast for 15 minutes.',
      'Add the chicken to the tray and roast for 25 minutes more.',
      'Steam the broccoli and serve everything together.'
    ],
    tip: 'Make extra chicken and use it in tomorrow\'s lunch.'
  },
  {
    id: 'cheese-oatcakes',
    name: 'Cheese & apple oatcakes',
    cuisine: 'English', type: 'Snack',
    image: 'images/recipes/cheese-oatcakes.jpg',
    time: 5, servings: 1, difficulty: 'Easy',
    kcal: 220, protein: 9, carbs: 22, fat: 11,
    goals: ['maintain', 'gain'], diet: 'vegetarian',
    ingredients: ['3 oatcakes', '30 g mature cheddar, sliced', '½ apple, sliced'],
    method: [
      'Top each oatcake with a slice of cheese.',
      'Add the apple slices and serve.'
    ],
    tip: 'Mature cheddar has more flavour, so a little goes a long way.'
  },

  /* ---------- INDIAN ---------- */
  {
    id: 'veg-poha',
    name: 'Vegetable poha',
    cuisine: 'Indian', type: 'Breakfast',
    image: 'images/recipes/veg-poha.jpg',
    time: 15, servings: 2, difficulty: 'Easy',
    kcal: 300, protein: 7, carbs: 50, fat: 8,
    goals: ['lose', 'maintain'], diet: 'vegan',
    ingredients: ['100 g thick poha (flattened rice)', '1 onion, chopped', '½ cup peas', '1 tsp mustard seeds', '8 curry leaves', '½ tsp turmeric', '1 tbsp oil', 'Lemon and coriander to serve'],
    method: [
      'Rinse the poha in a sieve and leave it to soften for 5 minutes.',
      'Heat the oil, add the mustard seeds and curry leaves until they pop.',
      'Add the onion and peas and cook for 4 minutes, then stir in the turmeric.',
      'Fold in the poha, heat through for 2 minutes and finish with lemon and coriander.'
    ],
    tip: 'Add a handful of peanuts for extra protein and crunch.'
  },
  {
    id: 'masala-omelette',
    name: 'Masala omelette',
    cuisine: 'Indian', type: 'Breakfast',
    image: 'images/recipes/masala-omelette.jpg',
    time: 10, servings: 1, difficulty: 'Easy',
    kcal: 260, protein: 18, carbs: 8, fat: 17,
    goals: ['lose', 'maintain'], diet: 'vegetarian',
    ingredients: ['2 eggs', '½ onion, finely chopped', '1 small tomato, chopped', '1 green chilli (optional)', 'Pinch of turmeric', 'Coriander leaves', '1 tsp oil'],
    method: [
      'Beat the eggs with the onion, tomato, chilli, turmeric and coriander.',
      'Heat the oil in a frying pan.',
      'Pour in the mixture and cook for 2–3 minutes.',
      'Fold in half and cook for 1 more minute.'
    ],
    tip: 'Serve with a wholewheat roti if you need more energy.'
  },
  {
    id: 'chana-masala',
    name: 'Chana masala with brown rice',
    cuisine: 'Indian', type: 'Lunch',
    image: 'images/recipes/chana-masala.jpg',
    time: 30, servings: 2, difficulty: 'Easy',
    kcal: 520, protein: 18, carbs: 85, fat: 11,
    goals: ['maintain', 'gain'], diet: 'vegan',
    ingredients: ['1 tin chickpeas, drained', '1 onion, chopped', '1 tin chopped tomatoes', '2 garlic cloves and 1 tsp ginger', '1 tsp cumin seeds', '2 tsp garam masala', '1 tbsp oil', '120 g brown rice'],
    method: [
      'Cook the rice following the packet instructions.',
      'Fry the cumin seeds in the oil, then add the onion, garlic and ginger for 5 minutes.',
      'Stir in the garam masala and tomatoes and simmer for 10 minutes.',
      'Add the chickpeas and cook for 10 minutes more. Serve with the rice.'
    ],
    tip: 'Mash a few chickpeas into the sauce to make it thicker.'
  },
  {
    id: 'dal-tadka',
    name: 'Dal tadka with roti',
    cuisine: 'Indian', type: 'Lunch',
    image: 'images/recipes/dal-tadka.jpg',
    time: 35, servings: 3, difficulty: 'Easy',
    kcal: 430, protein: 18, carbs: 65, fat: 10,
    goals: ['lose', 'maintain'], diet: 'vegan',
    ingredients: ['150 g yellow lentils (toor or moong dal)', '½ tsp turmeric', '1 tomato, chopped', '1 tsp cumin seeds', '2 garlic cloves, sliced', '1 dried red chilli', '1 tbsp oil', '2 wholewheat roti per person'],
    method: [
      'Rinse the lentils and boil with turmeric in 600 ml water for 20 minutes until soft.',
      'Stir in the tomato and simmer for 5 minutes.',
      'For the tadka, heat the oil and fry the cumin, garlic and chilli until golden.',
      'Pour the tadka over the dal and serve with the roti.'
    ],
    tip: 'Dal is rich in protein and fibre, which keeps you full.'
  },
  {
    id: 'tandoori-chicken',
    name: 'Tandoori chicken & salad',
    cuisine: 'Indian', type: 'Dinner',
    image: 'images/recipes/tandoori-chicken.jpg',
    time: 40, servings: 2, difficulty: 'Medium',
    kcal: 380, protein: 42, carbs: 14, fat: 15,
    goals: ['lose', 'maintain'], diet: 'all',
    ingredients: ['4 chicken thighs, skinless', '150 g plain yoghurt', '2 tsp tandoori spice', '1 tsp ginger-garlic paste', 'Juice of ½ lemon', 'Cucumber, tomato and onion salad'],
    method: [
      'Mix the yoghurt, spice, ginger-garlic paste and lemon juice.',
      'Coat the chicken and leave it in the fridge for at least 30 minutes.',
      'Bake at 220°C (200°C fan) for 25 minutes until cooked through.',
      'Serve with the fresh salad.'
    ],
    tip: 'Marinate overnight for the best flavour.'
  },
  {
    id: 'palak-paneer',
    name: 'Palak paneer with roti',
    cuisine: 'Indian', type: 'Dinner',
    image: 'images/recipes/palak-paneer.jpg',
    time: 30, servings: 2, difficulty: 'Medium',
    kcal: 540, protein: 25, carbs: 40, fat: 30,
    goals: ['maintain', 'gain'], diet: 'vegetarian',
    ingredients: ['200 g spinach', '150 g paneer, cubed', '1 onion, chopped', '2 garlic cloves and 1 tsp ginger', '1 tsp cumin seeds', '1 tsp garam masala', '1 tbsp oil', '2 wholewheat roti per person'],
    method: [
      'Blanch the spinach in boiling water for 1 minute, then blend it smooth.',
      'Fry the cumin, onion, garlic and ginger in the oil for 5 minutes.',
      'Add the spinach purée and garam masala and simmer for 5 minutes.',
      'Stir in the paneer, heat through and serve with roti.'
    ],
    tip: 'Use tofu instead of paneer to make it vegan.'
  },
  {
    id: 'aloo-gobi',
    name: 'Aloo gobi with roti',
    cuisine: 'Indian', type: 'Dinner',
    image: 'images/recipes/aloo-gobi.jpg',
    time: 30, servings: 2, difficulty: 'Easy',
    kcal: 400, protein: 11, carbs: 62, fat: 12,
    goals: ['lose', 'maintain'], diet: 'vegan',
    ingredients: ['½ cauliflower, in florets', '2 potatoes, cubed', '1 onion, chopped', '1 tsp cumin seeds', '½ tsp turmeric', '1 tsp ground coriander', '1 tbsp oil', '1 wholewheat roti per person'],
    method: [
      'Fry the cumin seeds in the oil, then add the onion for 4 minutes.',
      'Add the potatoes and spices with a splash of water, cover and cook for 10 minutes.',
      'Add the cauliflower, cover and cook for 10–12 minutes until tender.',
      'Garnish with coriander and serve with roti.'
    ],
    tip: 'Add peas for extra colour and fibre.'
  },
  {
    id: 'roasted-chana',
    name: 'Roasted masala chickpeas',
    cuisine: 'Indian', type: 'Snack',
    image: 'images/recipes/roasted-chana.jpg',
    time: 30, servings: 3, difficulty: 'Easy',
    kcal: 180, protein: 8, carbs: 24, fat: 6,
    goals: ['lose', 'maintain'], diet: 'vegan',
    ingredients: ['1 tin chickpeas, drained and dried', '1 tsp oil', '1 tsp chaat masala', '½ tsp chilli powder'],
    method: [
      'Heat the oven to 200°C (180°C fan).',
      'Toss the chickpeas with the oil and spices.',
      'Roast for 25 minutes, shaking halfway, until crunchy.'
    ],
    tip: 'Let them cool fully so they stay crisp.'
  },
  {
    id: 'mango-lassi',
    name: 'Mango lassi',
    cuisine: 'Indian', type: 'Snack',
    image: 'images/recipes/mango-lassi.jpg',
    time: 5, servings: 1, difficulty: 'Easy',
    kcal: 260, protein: 9, carbs: 45, fat: 5,
    goals: ['gain', 'maintain'], diet: 'vegetarian',
    ingredients: ['150 g plain yoghurt', '½ ripe mango (or 100 g mango pulp)', '100 ml milk', 'Pinch of cardamom'],
    method: [
      'Put everything in a blender.',
      'Blend until smooth and serve chilled.'
    ],
    tip: 'Use whole milk for weight gain, or semi-skimmed to keep it lighter.'
  },

  /* ---------- NEPALI ---------- */
  {
    id: 'bara',
    name: 'Bara (lentil pancakes)',
    cuisine: 'Nepali', type: 'Breakfast',
    image: 'images/recipes/bara.jpg',
    time: 25, servings: 2, difficulty: 'Medium',
    kcal: 290, protein: 15, carbs: 38, fat: 8,
    goals: ['lose', 'maintain'], diet: 'vegan',
    ingredients: ['100 g split black lentils (maas dal), soaked overnight', '1 tsp ginger, grated', '½ tsp cumin powder', 'Pinch of salt', '1 tbsp oil'],
    method: [
      'Drain the lentils and blend with the ginger and a little water to a thick batter.',
      'Stir in the cumin and salt.',
      'Heat a little oil in a frying pan and spoon in small rounds of batter.',
      'Cook for 2–3 minutes each side until golden.'
    ],
    tip: 'A Newari favourite – top with an egg for extra protein.'
  },
  {
    id: 'chiura-dahi',
    name: 'Chiura with dahi',
    cuisine: 'Nepali', type: 'Breakfast',
    image: 'images/recipes/chiura-dahi.jpg',
    time: 5, servings: 1, difficulty: 'Easy',
    kcal: 340, protein: 12, carbs: 58, fat: 6,
    goals: ['maintain', 'gain'], diet: 'vegetarian',
    ingredients: ['50 g chiura (beaten rice)', '150 g dahi (plain yoghurt)', '1 banana, sliced', '1 tsp honey or jaggery'],
    method: [
      'Put the chiura in a bowl.',
      'Spoon over the dahi and leave for 2 minutes to soften slightly.',
      'Top with banana and honey.'
    ],
    tip: 'Add a handful of nuts for extra energy.'
  },
  {
    id: 'dal-bhat',
    name: 'Dal bhat tarkari',
    cuisine: 'Nepali', type: 'Lunch',
    image: 'images/recipes/dal-bhat.jpg',
    time: 45, servings: 3, difficulty: 'Medium',
    kcal: 550, protein: 20, carbs: 95, fat: 10,
    goals: ['maintain', 'gain'], diet: 'vegan',
    ingredients: ['150 g mixed lentils (masoor or moong)', '180 g rice', '2 potatoes and ½ cauliflower for tarkari', '1 onion, 1 tomato', '1 tsp jimbu or cumin', '½ tsp turmeric', '1 tbsp mustard oil', 'Cucumber or radish achar'],
    method: [
      'Boil the lentils with turmeric for 20 minutes, then season with fried cumin or jimbu.',
      'Cook the rice (bhat).',
      'For the tarkari, fry the onion and tomato, add the vegetables and spices and cook until tender.',
      'Serve the dal, bhat and tarkari together with achar on the side.'
    ],
    tip: 'Nepal\'s everyday meal – a balanced plate of carbs, protein and vegetables.'
  },
  {
    id: 'veg-momo',
    name: 'Steamed veg momo',
    cuisine: 'Nepali', type: 'Lunch',
    image: 'images/recipes/veg-momo.jpg',
    time: 60, servings: 3, difficulty: 'Hard',
    kcal: 380, protein: 12, carbs: 62, fat: 8,
    goals: ['lose', 'maintain'], diet: 'vegan',
    ingredients: ['200 g plain flour', '½ cabbage, finely chopped', '1 carrot, grated', '1 onion, finely chopped', '1 tsp ginger and 2 garlic cloves', '1 tbsp oil', 'Tomato achar to serve'],
    method: [
      'Mix the flour with water to a firm dough and rest for 20 minutes.',
      'Mix the vegetables, ginger, garlic, oil and salt for the filling.',
      'Roll small circles of dough, add a spoon of filling and pleat to close.',
      'Steam for 10–12 minutes and serve with tomato achar.'
    ],
    tip: 'Steamed momo are much lighter than fried ones.'
  },
  {
    id: 'gundruk-soup',
    name: 'Gundruk soup with soybeans',
    cuisine: 'Nepali', type: 'Lunch',
    image: 'images/recipes/gundruk-soup.jpg',
    time: 25, servings: 2, difficulty: 'Easy',
    kcal: 220, protein: 14, carbs: 20, fat: 9,
    goals: ['lose', 'maintain'], diet: 'vegan',
    ingredients: ['30 g gundruk (fermented leafy greens)', '50 g roasted soybeans', '1 onion and 1 tomato, chopped', '1 green chilli', 'Pinch of turmeric', '1 tsp mustard oil'],
    method: [
      'Soak the gundruk in warm water for 10 minutes, then squeeze dry.',
      'Fry the onion, chilli and tomato in the oil.',
      'Add the gundruk, soybeans, turmeric and 600 ml water.',
      'Simmer for 10 minutes and serve hot.'
    ],
    tip: 'Fermented gundruk adds a tangy flavour and is a traditional winter dish.'
  },
  {
    id: 'chicken-momo',
    name: 'Steamed chicken momo',
    cuisine: 'Nepali', type: 'Dinner',
    image: 'images/recipes/chicken-momo.jpg',
    time: 60, servings: 3, difficulty: 'Hard',
    kcal: 480, protein: 32, carbs: 58, fat: 12,
    goals: ['maintain', 'gain'], diet: 'all',
    ingredients: ['200 g plain flour', '300 g chicken mince', '1 onion, finely chopped', '2 spring onions', '1 tsp ginger and 2 garlic cloves', '½ tsp timur (Sichuan pepper) or black pepper', 'Tomato achar to serve'],
    method: [
      'Make a firm dough with flour and water and rest for 20 minutes.',
      'Mix the chicken with the onion, spring onion, ginger, garlic and spices.',
      'Roll small circles, fill and pleat to close.',
      'Steam for 12–15 minutes until the filling is cooked through.'
    ],
    tip: 'Make a big batch and freeze them before steaming.'
  },
  {
    id: 'veg-thukpa',
    name: 'Vegetable thukpa',
    cuisine: 'Nepali', type: 'Dinner',
    image: 'images/recipes/veg-thukpa.jpg',
    time: 30, servings: 2, difficulty: 'Easy',
    kcal: 360, protein: 12, carbs: 58, fat: 8,
    goals: ['lose', 'maintain'], diet: 'vegan',
    ingredients: ['120 g noodles', '1 litre vegetable stock', '1 carrot, ½ cabbage, handful of spinach', '1 onion, 2 garlic cloves, 1 tsp ginger', '1 tomato', '1 tbsp soy sauce', '1 tsp oil'],
    method: [
      'Fry the onion, garlic and ginger in the oil for 3 minutes.',
      'Add the tomato, carrot and cabbage and cook for 3 minutes.',
      'Pour in the stock and soy sauce and simmer for 10 minutes.',
      'Add the noodles and spinach and cook until the noodles are soft.'
    ],
    tip: 'Add shredded chicken if you eat meat.'
  },
  {
    id: 'choila',
    name: 'Chicken choila',
    cuisine: 'Nepali', type: 'Dinner',
    image: 'images/recipes/choila.jpg',
    time: 35, servings: 2, difficulty: 'Medium',
    kcal: 350, protein: 40, carbs: 10, fat: 16,
    goals: ['lose', 'maintain'], diet: 'all',
    ingredients: ['2 chicken breasts', '1 tsp chilli powder', '½ tsp turmeric', '1 tsp ginger-garlic paste', '½ tsp timur or black pepper', '1 tbsp mustard oil', 'Red onion, coriander and lemon'],
    method: [
      'Grill or pan-fry the chicken until cooked through, then cut into small pieces.',
      'Mix in the chilli, turmeric, ginger-garlic paste and timur.',
      'Heat the mustard oil until it smokes lightly and pour it over the chicken.',
      'Toss with onion, coriander and lemon. Serve with a small portion of chiura or rice.'
    ],
    tip: 'A Newari dish – spicy, smoky and high in protein.'
  },
  {
    id: 'aloo-sadeko',
    name: 'Aloo sadeko',
    cuisine: 'Nepali', type: 'Snack',
    image: 'images/recipes/aloo-sadeko.jpg',
    time: 25, servings: 2, difficulty: 'Easy',
    kcal: 210, protein: 4, carbs: 32, fat: 8,
    goals: ['maintain', 'gain'], diet: 'vegan',
    ingredients: ['2 potatoes, boiled and cubed', '1 tbsp sesame seeds, toasted and ground', '½ red onion, sliced', '1 green chilli', 'Juice of ½ lemon', '1 tsp mustard oil', 'Pinch of turmeric and fenugreek seeds'],
    method: [
      'Put the potatoes, sesame, onion, chilli and lemon juice in a bowl.',
      'Heat the mustard oil, fry the fenugreek seeds until dark, then add the turmeric.',
      'Pour the hot oil over the potatoes and mix well.'
    ],
    tip: 'A spicy Nepali potato salad – great cold.'
  }
];


// Small helper: find one recipe by its id
function findRecipe(id) {
  for (var i = 0; i < RECIPES.length; i++) {
    if (RECIPES[i].id === id) return RECIPES[i];
  }
  return null;
}
