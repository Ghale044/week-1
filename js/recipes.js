/* js/recipes.js – recipe cards, search, cuisine filter and the recipe pop-up (recipes.html)
   All recipe details come from the RECIPES list in recipe-data.js */

$(function () {

  var currentCuisine = 'all';
  var currentRecipe = null;
  var modal = new bootstrap.Modal(document.getElementById('recipeModal'));

  // ---------- 1. Build one card ----------
  // Recipes with a photo show it; the rest show a coloured tile with the cuisine name.
  function makePicture(recipe) {
    if (recipe.image) {
      return $('<img>').attr({ src: recipe.image, alt: recipe.name });
    }
    return $('<div class="recipe-tile"></div>')
      .addClass('tile-' + recipe.cuisine.toLowerCase())
      .text(recipe.cuisine);
  }

  function makeCard(recipe) {
    var $col = $('<div class="col-sm-6 col-lg-4 recipe-item"></div>').attr('data-recipe', recipe.id);
    var $card = $('<article class="recipe-card"></article>');
    var $body = $('<div class="p-3"></div>');

    $body.append($('<span class="meal-type"></span>').text(recipe.type.toUpperCase() + ' · ' + recipe.cuisine.toUpperCase()));
    $body.append($('<h3></h3>').text(recipe.name));
    $body.append($('<small></small>').text('⏱ ' + recipe.time + ' min · Approx. ' + recipe.kcal + ' kcal'));
    $body.append($('<button type="button" class="btn btn-outline-dark btn-sm w-100 mt-3 view-recipe"></button>')
      .text('View recipe').attr('aria-label', 'View recipe for ' + recipe.name));

    $card.append(makePicture(recipe), $body);
    return $col.append($card);
  }

  // ---------- 2. Show the cards that match the search box and cuisine filter ----------
  function showRecipes() {
    var query = $('#recipeSearch').val().trim().toLowerCase();
    var $grid = $('#recipeGrid').empty();
    var count = 0;

    $.each(RECIPES, function (i, recipe) {
      var searchText = (recipe.name + ' ' + recipe.cuisine + ' ' + recipe.type + ' ' + recipe.ingredients.join(' ')).toLowerCase();
      var matchesSearch = searchText.indexOf(query) !== -1;
      var matchesCuisine = currentCuisine === 'all' || recipe.cuisine === currentCuisine;

      if (matchesSearch && matchesCuisine) {
        $grid.append(makeCard(recipe));
        count++;
      }
    });

    // Cards fade in one after another
    $grid.children().hide().each(function (i) {
      $(this).delay(i * 40).fadeIn(250);
    });

    $('#recipeCount').text(count + (count === 1 ? ' recipe' : ' recipes'));
    $('#noRecipes').toggleClass('d-none', count > 0);
  }

  $('#recipeSearch').on('input', showRecipes);

  $('.filter-btn').on('click', function () {
    currentCuisine = $(this).data('cuisine');
    $('.filter-btn').removeClass('active').attr('aria-pressed', 'false');
    $(this).addClass('active').attr('aria-pressed', 'true');
    showRecipes();
  });

  showRecipes();

  // ---------- 3. Recipe pop-up ----------
  function openRecipe(id) {
    var recipe = findRecipe(id);
    if (!recipe) return;
    currentRecipe = recipe;

    // Photo, or the coloured tile if there is no photo
    if (recipe.image) {
      $('#recipeImage').attr({ src: recipe.image, alt: recipe.name }).prop('hidden', false);
      $('#recipeImageTile').prop('hidden', true);
    } else {
      $('#recipeImage').prop('hidden', true);
      $('#recipeImageTile').prop('hidden', false)
        .attr('class', 'recipe-tile recipe-modal-img tile-' + recipe.cuisine.toLowerCase())
        .text(recipe.cuisine);
    }

    $('#recipeType').text(recipe.type.toUpperCase() + ' · ' + recipe.cuisine.toUpperCase());
    $('#recipeTitle').text(recipe.name);

    var facts = [
      '⏱ ' + recipe.time + ' min',
      '🍽 Serves ' + recipe.servings,
      '📊 ' + recipe.difficulty,
      '🔥 ' + recipe.kcal + ' kcal',
      'Protein ' + recipe.protein + ' g',
      'Carbs ' + recipe.carbs + ' g',
      'Fat ' + recipe.fat + ' g'
    ];
    var $facts = $('#recipeFacts').empty();
    $.each(facts, function (i, fact) {
      $facts.append($('<li></li>').text(fact));
    });

    var $ingredients = $('#recipeIngredients').empty();
    $.each(recipe.ingredients, function (i, item) {
      $ingredients.append($('<li></li>').text(item));
    });

    var $method = $('#recipeMethod').empty();
    $.each(recipe.method, function (i, step) {
      $method.append($('<li></li>').text(step));
    });

    $('#recipeTip').text('Tip: ' + recipe.tip);
    modal.show();
  }

  // Cards are created by JavaScript, so listen on the grid (event delegation)
  $('#recipeGrid').on('click', '.recipe-item', function () {
    openRecipe($(this).data('recipe'));
  });

  // Method steps appear one after another each time the pop-up opens
  $('#recipeModal').on('shown.bs.modal', function () {
    $('#recipeMethod li').hide().each(function (i) {
      $(this).delay(i * 150).fadeIn(300);
    });
  });

  // Links like recipes.html#dal-bhat (from the diet planner) open that recipe straight away
  var idFromLink = window.location.hash.replace('#', '');
  if (idFromLink && findRecipe(idFromLink)) {
    openRecipe(idFromLink);
  }

  // ---------- 4. Add the recipe to the food tracker's diary ----------
  $('#addToDiary').on('click', function () {
    if (!currentRecipe) return;
    var foods = [];
    try {
      foods = JSON.parse(localStorage.getItem('nutriplanFoodLog')) || [];
    } catch (e) { }

    foods.push({
      id: Date.now() + '-' + currentRecipe.id,
      name: currentRecipe.name,
      calories: currentRecipe.kcal,
      type: currentRecipe.type
    });

    try { localStorage.setItem('nutriplanFoodLog', JSON.stringify(foods)); } catch (e) { }
    modal.hide();
    showToast(currentRecipe.name + ' added to your food diary.');
  });

});
