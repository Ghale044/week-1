/* js/plan-suggestions.js – recommended foods, recommended dishes and a
   7-day meal plan on the diet planner page.

   calculator.js calls showSuggestions(goal, diet, cuisine, calories)
   after the form passes validation. Recipes come from recipe-data.js. */

// ---------- Food ideas for each goal ----------
// "diet" marks the strictest diet each food fits.
var GOAL_FOODS = {
  lose: {
    title: 'Foods that help with gradual weight loss',
    intro: 'Choose filling foods that are high in fibre or protein but lower in calories, so you feel full for longer.',
    foods: [
      { name: 'Leafy greens', diet: 'vegan' },
      { name: 'Lentils and dal', diet: 'vegan' },
      { name: 'Berries', diet: 'vegan' },
      { name: 'Tofu', diet: 'vegan' },
      { name: 'Greek yoghurt', diet: 'vegetarian' },
      { name: 'Eggs', diet: 'vegetarian' },
      { name: 'Chicken breast', diet: 'all' },
      { name: 'White fish', diet: 'all' }
    ]
  },
  maintain: {
    title: 'Foods that help you maintain your weight',
    intro: 'Aim for a balanced plate: half vegetables and fruit, a quarter whole grains and a quarter protein.',
    foods: [
      { name: 'Whole grains and roti', diet: 'vegan' },
      { name: 'Fruit and vegetables', diet: 'vegan' },
      { name: 'Chickpeas', diet: 'vegan' },
      { name: 'Nuts and seeds', diet: 'vegan' },
      { name: 'Milk or dahi', diet: 'vegetarian' },
      { name: 'Eggs', diet: 'vegetarian' },
      { name: 'Salmon', diet: 'all' },
      { name: 'Lean meat', diet: 'all' }
    ]
  },
  gain: {
    title: 'Foods that help with gradual weight gain',
    intro: 'Add energy-rich foods with healthy fats and protein, and eat regular meals and snacks.',
    foods: [
      { name: 'Oats', diet: 'vegan' },
      { name: 'Peanut butter', diet: 'vegan' },
      { name: 'Rice and potatoes', diet: 'vegan' },
      { name: 'Bananas', diet: 'vegan' },
      { name: 'Paneer', diet: 'vegetarian' },
      { name: 'Whole milk and lassi', diet: 'vegetarian' },
      { name: 'Cheese', diet: 'vegetarian' },
      { name: 'Chicken and salmon', diet: 'all' }
    ]
  }
};

var DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
var MEALS = ['Breakfast', 'Lunch', 'Dinner', 'Snack'];
var PLAN_KEY = 'nutriplanWeekPlan';

// ---------- Helpers ----------

// vegan user → only vegan items; vegetarian → vegan or vegetarian; no preference → everything
function fitsDiet(itemDiet, userDiet) {
  if (userDiet === 'vegan') return itemDiet === 'vegan';
  if (userDiet === 'vegetarian') return itemDiet !== 'all';
  return true;
}

// Does the recipe suit the user's goal, diet and (if chosen) cuisine?
function recipeMatches(recipe, settings, useCuisine) {
  var goalOk = recipe.goals.indexOf(settings.goal) !== -1;
  var dietOk = fitsDiet(recipe.diet, settings.diet);
  var cuisineOk = !useCuisine || settings.cuisine === 'mix' || recipe.cuisine === settings.cuisine;
  return goalOk && dietOk && cuisineOk;
}

// Mix up a list in random order (Fisher–Yates shuffle)
function shuffle(list) {
  var copy = list.slice();
  for (var i = copy.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}

// ---------- 1. Recommended foods and dishes ----------
function showSuggestions(goal, diet, cuisine, calories) {
  var settings = { goal: goal, diet: diet, cuisine: cuisine, calories: calories };
  var plan = GOAL_FOODS[goal];
  if (!plan) return;

  $('#suggestTitle').text(plan.title);
  $('#suggestIntro').text(plan.intro);

  // Food "chips"
  var $foods = $('#suggestFoods').empty();
  $.each(plan.foods, function (i, food) {
    if (fitsDiet(food.diet, diet)) {
      $foods.append($('<li></li>').text(food.name));
    }
  });

  // Recommended dishes: favourite cuisine first, then others, up to 6
  var favourites = RECIPES.filter(function (r) { return recipeMatches(r, settings, true); });
  var others = RECIPES.filter(function (r) {
    return recipeMatches(r, settings, false) && favourites.indexOf(r) === -1;
  });
  var picks = favourites.concat(others).slice(0, 6);

  var $recipes = $('#suggestRecipes').empty();
  $.each(picks, function (i, recipe) {
    $recipes.append($('<div class="col-sm-6 col-md-4"></div>').append(makeRecipeLink(recipe)));
  });

  // Reveal with an animation: the card slides down, then the chips pop in one by one
  $('#planSuggestions').prop('hidden', false).hide().slideDown(400, function () {
    $('#suggestFoods li').hide().each(function (i) {
      $(this).delay(i * 80).fadeIn(250);
    });
  });

  // Build a fresh weekly plan for these settings
  var weekPlan = buildWeekPlan(settings);
  saveWeekPlan(weekPlan);
  showWeekPlan(weekPlan);
}

// A clickable recipe card – recipes.html#id opens that recipe's pop-up
function makeRecipeLink(recipe) {
  var $link = $('<a class="suggest-recipe"></a>').attr('href', 'recipes.html#' + recipe.id);
  if (recipe.image) {
    $link.append($('<img alt="">').attr('src', recipe.image));
  } else {
    $link.append($('<div class="recipe-tile"></div>').addClass('tile-' + recipe.cuisine.toLowerCase()).text(recipe.cuisine));
  }
  $link.append($('<strong></strong>').text(recipe.name));
  $link.append($('<small></small>').text(recipe.type + ' · ' + recipe.time + ' min · ' + recipe.kcal + ' kcal'));
  return $link;
}

// ---------- 2. Build the 7-day plan ----------
// For each meal (breakfast, lunch...) collect the recipes that suit the user,
// shuffle them, then give each day the next one in the list.
function buildWeekPlan(settings) {
  var choices = {};

  $.each(MEALS, function (i, meal) {
    var sameMeal = RECIPES.filter(function (r) { return r.type === meal; });

    // Best: matches goal, diet and cuisine
    var list = sameMeal.filter(function (r) { return recipeMatches(r, settings, true); });
    // Not enough? Allow any cuisine
    if (list.length < 2) {
      list = list.concat(sameMeal.filter(function (r) {
        return recipeMatches(r, settings, false) && list.indexOf(r) === -1;
      }));
    }
    // Still nothing? Just match the diet
    if (list.length === 0) {
      list = sameMeal.filter(function (r) { return fitsDiet(r.diet, settings.diet); });
    }
    choices[meal] = shuffle(list);
  });

  var days = [];
  $.each(DAYS, function (d, dayName) {
    var meals = {};
    $.each(MEALS, function (m, meal) {
      var list = choices[meal];
      meals[meal] = list[d % list.length].id;   // cycle through the list
    });
    days.push({ day: dayName, meals: meals });
  });

  return { settings: settings, days: days, created: new Date().toLocaleDateString('en-GB') };
}

function saveWeekPlan(weekPlan) {
  try { localStorage.setItem(PLAN_KEY, JSON.stringify(weekPlan)); } catch (e) { }
}

function loadWeekPlan() {
  try { return JSON.parse(localStorage.getItem(PLAN_KEY)); } catch (e) { return null; }
}

// ---------- 3. Show the plan ----------
function showWeekPlan(weekPlan) {
  var s = weekPlan.settings;
  var goalText = { lose: 'gradual weight loss', maintain: 'maintaining your weight', gain: 'gradual weight gain' }[s.goal];
  var cuisineText = s.cuisine === 'mix' ? 'a mix of cuisines' : s.cuisine + ' dishes';
  var user = (typeof getCurrentUser === 'function') ? getCurrentUser() : null;

  $('#weekTitle').text(user ? user.name.split(' ')[0] + "'s 7-day meal plan" : 'Your 7-day meal plan');
  $('#weekSummary').text('Planned for ' + goalText + ' with ' + cuisineText + '. Daily estimate: ' +
    Number(s.calories).toLocaleString() + ' kcal. Created ' + weekPlan.created + '.');

  var $days = $('#weekDays').empty();

  $.each(weekPlan.days, function (d, day) {
    var $day = $('<article class="week-day"></article>');
    $day.append($('<h4></h4>').text(day.day));
    var $list = $('<ul class="week-meals"></ul>');
    var total = 0;

    $.each(MEALS, function (m, meal) {
      var recipe = findRecipe(day.meals[meal]);
      if (!recipe) return;
      total += recipe.kcal;
      var $item = $('<li></li>');
      $item.append($('<span class="week-meal-type"></span>').text(meal));
      $item.append($('<a></a>').attr('href', 'recipes.html#' + recipe.id).text(recipe.name));
      $item.append($('<small></small>').text(recipe.cuisine + ' · ' + recipe.kcal + ' kcal'));
      $list.append($item);
    });

    // How close the day's meals get to the calorie estimate
    var percent = Math.min(100, Math.round(total / s.calories * 100));
    var $bar = $('<div class="week-bar" role="img"></div>')
      .attr('aria-label', total + ' of ' + s.calories + ' kcal')
      .append($('<span></span>').css('width', percent + '%'));
    var note = total < s.calories * 0.9
      ? 'Add a side (roti, rice, fruit) to reach your estimate.'
      : 'Close to your daily estimate.';

    $day.append($list);
    $day.append($('<p class="week-total"></p>').text(total.toLocaleString() + ' kcal of ' + Number(s.calories).toLocaleString()));
    $day.append($bar, $('<small class="week-note"></small>').text(note));
    $days.append($day);
  });

  // Days appear one after another
  $('#weekPlan').prop('hidden', false);
  $days.children().hide().each(function (i) {
    $(this).delay(i * 90).fadeIn(300);
  });
}

// ---------- 4. Buttons and page load ----------
$(function () {

  // Shuffle: same settings, new random choice of dishes
  $('#shuffleWeek').on('click', function () {
    var saved = loadWeekPlan();
    if (!saved) return;
    var weekPlan = buildWeekPlan(saved.settings);
    saveWeekPlan(weekPlan);
    showWeekPlan(weekPlan);
    showToast('New meals picked for your week.');
  });

  // A plan made earlier is still shown when the user comes back
  var saved = loadWeekPlan();
  if (saved && saved.days) {
    showWeekPlan(saved);
  }
});
