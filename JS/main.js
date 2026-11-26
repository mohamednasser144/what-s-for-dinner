// ! variables ----------------------------------

const recipes = [
  {
    imgUrl: "./images/margherita-pizza.png",
    rating: 4.8,
    reviews: 356,
    prepTime: 60,
    cookTime: 15,
    servings: "2 people",
    difficulty: "Beginner",
    cuisine: "Italian",
    title: "Margherita Pizza",
    description: "Classic Italian pizza with tomato sauce, mozzarella, and fresh basil",
    ingredients: [
      "1 pizza dough",
      "1/2 cup tomato sauce",
      "1 cup mozzarella cheese",
      "Fresh basil leaves",
      "1 tbsp olive oil",
      "1/2 tsp salt",
      "1/2 tsp black pepper",
      "1/4 cup Parmesan cheese",
    ],
    instructions: [
      "Preheat oven to 475°F (245°C).",
      "Roll out the pizza dough on a floured surface.",
      "Spread tomato sauce evenly over the dough.",
      "Add mozzarella cheese and Parmesan cheese.",
      "Drizzle with olive oil.",
      "Bake for 12-15 minutes until crust is golden.",
      "Top with fresh basil leaves.",
      "Slice and serve hot.",
    ],
    nutritionContent: {
      Calories: "320",
      Protein: "14",
      Carbohydrates: "38",
      Fat: "12",
      Fiber: "3",
      Sodium: "4",
    },
    chifeTips: [
      "Use fresh mozzarella for better flavor.",
      "Preheat the oven well before baking.",
      "Don't add too much sauce.",
      "Add basil after baking.",
      "Use a pizza stone if available.",
    ],
    over45min: function () {
      return this.prepTime > 45;
    },
  },

  {
    imgUrl: "./images/chicken-tikka-masala.png",
    rating: 4.9,
    reviews: 512,
    prepTime: 50,
    cookTime: 60,
    servings: "4 people",
    difficulty: "Intermediate",
    cuisine: "Indian",
    title: "Chicken Tikka Masala",
    description: "Tender chicken cooked in a creamy spiced tomato curry sauce",
    ingredients: [
      "1 lb chicken breast",
      "1 cup yogurt",
      "1 cup tomato sauce",
      "1/2 cup heavy cream",
      "1 onion",
      "3 cloves garlic",
      "1 tbsp garam masala",
      "2 tbsp butter",
    ],
    instructions: [
      "Cut chicken into bite-sized pieces.",
      "Marinate chicken with yogurt and spices for 20 minutes.",
      "Cook onion and garlic in butter until soft.",
      "Add chicken and cook until browned.",
      "Pour in tomato sauce and simmer for 20 minutes.",
      "Add heavy cream and stir well.",
      "Cook for another 10 minutes.",
      "Serve with rice or naan.",
    ],
    nutritionContent: {
      Calories: "420",
      Protein: "32",
      Carbohydrates: "18",
      Fat: "24",
      Fiber: "4",
      Sodium: "7",
    },
    chifeTips: [
      "Marinate the chicken for deeper flavor.",
      "Use fresh garlic and ginger if possible.",
      "Don't boil the cream too hard.",
      "Serve with basmati rice.",
      "Add chili powder for extra heat.",
    ],
    over45min: function () {
      return this.prepTime > 45;
    },
  },

  {
    imgUrl: "./images/beef-tacos.png",
    rating: 4.7,
    reviews: 289,
    prepTime: 15,
    cookTime: 50,
    servings: "3 people",
    difficulty: "Beginner",
    cuisine: "Mexican",
    title: "Beef Tacos",
    description: "Soft tacos filled with seasoned beef, vegetables, cheese, and avocado",
    ingredients: [
      "1 lb ground beef",
      "6 soft tortillas",
      "1 cup shredded lettuce",
      "1 tomato",
      "1 avocado",
      "1/2 cup shredded cheese",
      "1 tbsp taco seasoning",
      "1 lime",
    ],
    instructions: [
      "Cook ground beef in a pan until browned.",
      "Add taco seasoning and a little water.",
      "Simmer for 5 minutes.",
      "Warm tortillas in a pan.",
      "Fill tortillas with beef.",
      "Add lettuce, tomato, cheese, and avocado.",
      "Squeeze lime juice on top.",
      "Serve immediately.",
    ],
    nutritionContent: {
      Calories: "380",
      Protein: "24",
      Carbohydrates: "30",
      Fat: "18",
      Fiber: "6",
      Sodium: "3",
    },
    chifeTips: [
      "Warm tortillas before serving.",
      "Drain excess fat from the beef.",
      "Use fresh lime juice.",
      "Add salsa for more flavor.",
      "Don't overfill the tacos.",
    ],
    over45min: function () {
      return this.prepTime > 45;
    },
  },

  {
    imgUrl: "./images/salmon-teriyaki-bowl.png",
    rating: 4.8,
    reviews: 401,
    prepTime: 20,
    cookTime: 25,
    servings: "2 people",
    difficulty: "Intermediate",
    cuisine: "Japanese",
    title: "Salmon Teriyaki Bowl",
    description: "Glazed salmon served over rice with vegetables and sesame seeds",
    ingredients: [
      "2 salmon fillets",
      "2 cups cooked rice",
      "1 cup broccoli",
      "1/2 cup edamame",
      "1 carrot",
      "1 cucumber",
      "1/4 cup teriyaki sauce",
      "1 tbsp sesame seeds",
    ],
    instructions: [
      "Season salmon fillets with salt and pepper.",
      "Cook salmon in a pan for 4-5 minutes per side.",
      "Brush salmon with teriyaki sauce.",
      "Steam broccoli until tender.",
      "Slice cucumber and carrot.",
      "Add rice to serving bowls.",
      "Top with salmon and vegetables.",
      "Sprinkle sesame seeds before serving.",
    ],
    nutritionContent: {
      Calories: "520",
      Protein: "35",
      Carbohydrates: "55",
      Fat: "18",
      Fiber: "7",
      Sodium: "9",
    },
    chifeTips: [
      "Don't overcook the salmon.",
      "Use warm rice for serving.",
      "Brush sauce at the end to avoid burning.",
      "Add sesame oil for extra flavor.",
      "Serve immediately after cooking.",
    ],
    over45min: function () {
      return this.prepTime > 45;
    },
  },

  {
    imgUrl: "./images/vegetable-stir-fry.png",
    rating: 4.6,
    reviews: 245,
    prepTime: 15,
    cookTime: 20,
    servings: "3 people",
    difficulty: "Beginner",
    cuisine: "Asian",
    title: "Vegetable Stir-Fry",
    description: "Colorful vegetables tossed with noodles in a light savory sauce",
    ingredients: [
      "2 cups noodles",
      "1 cup broccoli",
      "1 red bell pepper",
      "1 yellow bell pepper",
      "1 carrot",
      "1 cup mushrooms",
      "1/4 cup soy sauce",
      "1 tbsp sesame oil",
    ],
    instructions: [
      "Cook noodles according to package directions.",
      "Slice all vegetables evenly.",
      "Heat sesame oil in a large pan.",
      "Add vegetables and stir-fry for 5-7 minutes.",
      "Add cooked noodles.",
      "Pour in soy sauce and toss well.",
      "Cook for another 3 minutes.",
      "Serve hot.",
    ],
    nutritionContent: {
      Calories: "300",
      Protein: "9",
      Carbohydrates: "48",
      Fat: "8",
      Fiber: "6",
      Sodium: "7",
    },
    chifeTips: [
      "Cut vegetables the same size.",
      "Cook on high heat.",
      "Don't overcrowd the pan.",
      "Keep vegetables slightly crunchy.",
      "Add sauce gradually.",
    ],
    over45min: function () {
      return this.prepTime > 45;
    },
  },

  {
    imgUrl: "./images/chocolate-lava-cake.png",
    rating: 4.9,
    reviews: 623,
    prepTime: 15,
    cookTime: 12,
    servings: "2 people",
    difficulty: "Intermediate",
    cuisine: "French",
    title: "Chocolate Lava Cake",
    description: "Warm chocolate cake with a rich molten center served with berries",
    ingredients: [
      "1/2 cup dark chocolate",
      "1/4 cup butter",
      "1/4 cup Sodium",
      "2 eggs",
      "2 tbsp flour",
      "1 tsp vanilla extract",
      "Powdered Sodium",
      "Fresh berries",
    ],
    instructions: [
      "Preheat oven to 425°F (220°C).",
      "Melt chocolate and butter together.",
      "Whisk eggs and Sodium until smooth.",
      "Add melted chocolate mixture.",
      "Fold in flour and vanilla extract.",
      "Pour batter into greased ramekins.",
      "Bake for 10-12 minutes.",
      "Dust with powdered Sodium and serve warm.",
    ],
    nutritionContent: {
      Calories: "430",
      Protein: "7",
      Carbohydrates: "42",
      Fat: "26",
      Fiber: "4",
      Sodium: "32",
    },
    chifeTips: [
      "Do not overbake the cake.",
      "Use high-quality dark chocolate.",
      "Grease ramekins well.",
      "Serve immediately while warm.",
      "Add ice cream for a better dessert.",
    ],
    over45min: function () {
      return this.prepTime > 45;
    },
  },
];

var imgSection = document.getElementById("imgSection");
var infoSection = document.getElementById("infoSection");
var ingredientsSection = document.getElementById("ingredients");
var instructionsSection = document.getElementById("instructions");
var nutritionSection = document.getElementById("nutrition");
var tipsSection = document.getElementById("tips");
var recipeQueue = [];
var lastIndex = -1;

// ! Actions (Event Listner) -------------------------------

// ! Functions  ------------------------------------

function getRandomRecipe() {
  var randomRecipe = Math.floor(Math.random() * recipes.length);

  if (lastIndex === randomRecipe) {
    // randomRecipe = Math.floor(Math.random() * recipes.length);
    return getRandomRecipe();
  }

  console.log(randomRecipe);
  lastIndex = randomRecipe;
  displayRecipe(randomRecipe);
}

function displayRecipe(index) {
  var myRecipe = recipes[index];
  console.log(myRecipe);

  var imgContent = `
    <img src="${myRecipe.imgUrl}" alt="${myRecipe.title}">
    <div class="rating-pill">
      <i class="fa-solid fa-star"></i>
      <strong>${myRecipe.rating}</strong>
      <span>(${myRecipe.reviews} reviews)</span>
    </div>
    <div class="quick-facts">
      <div class="fact">
        <i class="fa-regular fa-clock prep-icon"></i>
        <span>Prep Time</span>
        <strong>${myRecipe.prepTime} min</strong>
      </div>
      <div class="fact">
        <i class="fa-solid fa-fire-burner cook-icon"></i>
        <span>Cook Time</span>
        <strong>${myRecipe.cookTime} min</strong>
      </div>
      <div class="fact">
        <i class="fa-solid fa-users people-icon"></i>
        <span>Servings</span>
        <strong>${myRecipe.servings}</strong>
      </div>
    </div>
  `;

  var recipeInfo = `
    <div>
      <div class="recipe-tags">
        <span class="badge rounded-pill tag-easy">${myRecipe.difficulty}</span>
        <span class="badge rounded-pill tag-cuisine">${myRecipe.cuisine}</span>
      </div>
      <h1>${myRecipe.title}</h1>
      <p>${myRecipe.description}</p>
    </div>
    <div class="recipe-actions">
      <button class="btn action-button" type="button" aria-label="Save recipe">
        <i class="fa-solid fa-bookmark"></i>
      </button>
      <button class="btn action-button" type="button" aria-label="Share recipe">
        <i class="fa-solid fa-share-nodes"></i>
      </button>
    </div>
  `;

  var ingredientsList = "";
  for (var i = 0; i < myRecipe.ingredients.length; i++) {
    ingredientsList += `<li>${myRecipe.ingredients[i]}</li>`;
  }
  var ingredientsContent = `
    <ol class="ingredient-list">
      ${ingredientsList}
    </ol>
  `;

  var instructionsList = "";
  for (var i = 0; i < myRecipe.instructions.length; i++) {
    instructionsList += `<li>${myRecipe.instructions[i]}</li>`;
  }
  var instructionsContent = `
    <ol class="instructions-list">
      ${instructionsList}
    </ol>
  `;

  var nutritionContent = '<div class="nutrition-grid">';
  for (var nutrient in myRecipe.nutritionContent) {
    var nutrientClass = "";
    var nutrientIcon = "";
    var nutrientUnit = "g";

    if (nutrient === "Calories") {
      nutrientClass = "nutrition-calories";
      nutrientIcon = "fa-fire";
      nutrientUnit = " kcal";
    } else if (nutrient === "Protein") {
      nutrientClass = "nutrition-protein";
      nutrientIcon = "fa-dumbbell";
    } else if (nutrient === "Carbohydrates") {
      nutrientClass = "nutrition-carbs";
      nutrientIcon = "fa-wheat-awn";
    } else if (nutrient === "Fat") {
      nutrientClass = "nutrition-fat";
      nutrientIcon = "fa-droplet";
    } else if (nutrient === "Fiber") {
      nutrientClass = "nutrition-fiber";
      nutrientIcon = "fa-seedling";
    } else if (nutrient === "Sodium") {
      nutrientClass = "nutrition-sodium";
      nutrientIcon = "fa-cube";
      nutrientUnit = " mg";
    }

    nutritionContent += `
      <div class="nutrition-item ${nutrientClass}">
        <i class="fa-solid ${nutrientIcon}"></i>
        <span>${nutrient}</span>
        <strong>${myRecipe.nutritionContent[nutrient]}${nutrientUnit}</strong>
      </div>
    `;
  }
  nutritionContent += "</div>";

  var chefTipsList = "";
  for (var i = 0; i < myRecipe.chifeTips.length; i++) {
    chefTipsList += `
      <li>
        <i class="fa-solid fa-circle-check"></i>
        <span>${myRecipe.chifeTips[i]}</span>
      </li>
    `;
  }
  var chefTipsContent = `
    <ul class="chef-tips-list">
      ${chefTipsList}
    </ul>
  `;

  imgSection.innerHTML = imgContent;
  infoSection.innerHTML = recipeInfo;
  ingredientsSection.innerHTML = ingredientsContent;
  instructionsSection.innerHTML = instructionsContent;
  nutritionSection.innerHTML = nutritionContent;
  tipsSection.innerHTML = chefTipsContent;
}

getRandomRecipe();
