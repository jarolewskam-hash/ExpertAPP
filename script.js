const recipes = [
{
  title: "Truffle Mushroom Pasta",
  ingredients: [
    "makaron",
    "grzyby",
    "śmietana",
    "parmezan",
    "czosnek",
    "oliwa truflowa"
  ],
  instructions:
    "Podsmaż czosnek i grzyby na oliwie. Dodaj śmietanę oraz parmezan. Wymieszaj z makaronem i skrop oliwą truflową."
},

{
  title: "Creamy Tuscan Chicken",
  ingredients: [
    "kurczak",
    "śmietana",
    "szpinak",
    "suszone pomidory",
    "parmezan",
    "czosnek"
  ],
  instructions:
    "Podsmaż kurczaka. Dodaj czosnek, suszone pomidory i śmietanę. Wrzuć szpinak i gotuj do zgęstnienia sosu."
},

{
  title: "Mango Sticky Rice",
  ingredients: [
    "mango",
    "ryż",
    "mleko kokosowe",
    "cukier",
    "sezam"
  ],
  instructions:
    "Ugotuj ryż w mleku kokosowym. Podawaj z mango i sezamem."
},

{
  title: "Spicy Vodka Pasta",
  ingredients: [
    "makaron",
    "śmietana",
    "pomidor",
    "wódka",
    "parmezan",
    "czosnek"
  ],
  instructions:
    "Podsmaż czosnek z pomidorami, dodaj odrobinę wódki i śmietanę. Wymieszaj z makaronem i parmezanem."
},

{
  title: "French Onion Soup",
  ingredients: [
    "cebula",
    "masło",
    "bulion",
    "ser",
    "bagietka",
    "tymianek"
  ],
  instructions:
    "Powoli karmelizuj cebulę przez 30 minut. Dodaj bulion i podawaj z zapieczoną bagietką oraz serem."
},

{
  title: "Salmon Teriyaki Bowl",
  ingredients: [
    "łosoś",
    "ryż",
    "sos sojowy",
    "miód",
    "brokuły",
    "sezam"
  ],
  instructions:
    "Upiecz łososia w sosie teriyaki i podawaj z ryżem oraz brokułami."
},

{
  title: "Shrimp Alfredo",
  ingredients: [
    "krewetki",
    "makaron",
    "śmietana",
    "parmezan",
    "czosnek",
    "masło"
  ],
  instructions:
    "Podsmaż krewetki na maśle. Dodaj śmietanę i parmezan. Wymieszaj z makaronem."
},

{
  title: "Eggs Benedict",
  ingredients: [
    "jajka",
    "bułka",
    "bekon",
    "masło",
    "cytryna"
  ],
  instructions:
    "Przygotuj jajka w koszulce i podawaj z bekonem oraz sosem holenderskim."
},

{
  title: "Baked Feta Pasta",
  ingredients: [
    "makaron",
    "ser feta",
    "pomidorki",
    "czosnek",
    "oliwa",
    "bazylia"
  ],
  instructions:
    "Zapiecz fetę z pomidorkami i czosnkiem. Wymieszaj z makaronem."
},

{
  title: "Korean Fried Chicken",
  ingredients: [
    "kurczak",
    "mąka",
    "sos sojowy",
    "miód",
    "papryczka chili",
    "czosnek"
  ],
  instructions:
    "Usmaż chrupiącego kurczaka i obtocz w ostrym koreańskim sosie."
},

{
  title: "Matcha Pancakes",
  ingredients: [
    "mąka",
    "mleko",
    "jajka",
    "matcha",
    "cukier"
  ],
  instructions:
    "Przygotuj zielone pancakes z dodatkiem matchy."
},

{
  title: "Lobster Roll",
  ingredients: [
    "bułka",
    "homar",
    "masło",
    "cytryna",
    "majonez"
  ],
  instructions:
    "Wymieszaj mięso homara z majonezem i podawaj w maślanej bułce."
},

{
  title: "Tiramisu Pancakes",
  ingredients: [
    "mąka",
    "kawa",
    "mascarpone",
    "jajka",
    "cukier"
  ],
  instructions:
    "Przełóż pancakes kremem mascarpone i polej kawowym sosem."
},

{
  title: "Garlic Butter Steak",
  ingredients: [
    "wołowina",
    "masło",
    "czosnek",
    "rozmaryn",
    "ziemniaki"
  ],
  instructions:
    "Smaż steka na maśle z czosnkiem i rozmarynem."
},

{
  title: "Thai Coconut Soup",
  ingredients: [
    "mleko kokosowe",
    "krewetki",
    "papryczka chili",
    "imbir",
    "kolendra"
  ],
  instructions:
    "Gotuj mleko kokosowe z przyprawami i dodaj krewetki."
},

{
  title: "Dubai Chocolate Strawberry Cup",
  ingredients: [
    "truskawki",
    "czekolada",
    "krem pistacjowy",
    "ciasto kataifi"
  ],
  instructions:
    "Układaj warstwami truskawki, pistację i chrupiące kataifi z czekoladą."
},

{
  title: "Mac and Cheese",
  ingredients: ["makaron", "ser", "mleko", "masło"],
  instructions: "Ugotuj makaron i dodaj roztopiony ser."
},

{
  title: "Omlet",
  ingredients: ["jajka", "ser", "masło"],
  instructions: "Rozbij jajka i usmaż na patelni."
},

{
  title: "Tosty",
  ingredients: ["chleb", "ser", "masło"],
  instructions: "Podsmaż chleb z serem."
},

{
  title: "Naleśniki",
  ingredients: ["mąka", "mleko", "jajka"],
  instructions: "Wymieszaj składniki i smaż naleśniki."
},

{
  title: "Carbonara",
  ingredients: ["makaron", "jajka", "boczek", "ser"],
  instructions: "Wymieszaj makaron z boczkiem i jajkami."
},

{
  title: "Pizza Toast",
  ingredients: ["chleb", "ser", "ketchup"],
  instructions: "Dodaj składniki na chleb i zapiecz."
},

{
  title: "Burger",
    ingredients: ["bułka", "mięso", "ser"],
    instructions: "Usmaż mięso i złóż burgera."
  },

  {
    title: "Hot Dog",
    ingredients: ["bułka", "parówka", "ketchup"],
    instructions: "Podgrzej parówkę i włóż do bułki."
  },

  {
    title: "Zapiekanka",
    ingredients: ["bagietka", "ser", "pieczarki"],
    instructions: "Dodaj składniki na bagietkę i zapiecz."
  },

  {
    title: "Owsianka",
    ingredients: ["płatki owsiane", "mleko", "banan"],
    instructions: "Ugotuj płatki i dodaj banana."
  },

  {
    title: "Smoothie Truskawkowe",
    ingredients: ["truskawki", "mleko", "banan"],
    instructions: "Zblenduj wszystkie składniki."
  },

  {
    title: "Sałatka Grecka",
    ingredients: ["pomidor", "ogórek", "ser feta"],
    instructions: "Pokrój składniki i wymieszaj."
  },

  {
    title: "Kanapka z Szynką",
    ingredients: ["chleb", "szynka", "masło"],
    instructions: "Posmaruj chleb i dodaj szynkę."
  },

  {
    title: "Makaron Pomidorowy",
    ingredients: ["makaron", "pomidor", "ser"],
    instructions: "Dodaj pomidory do makaronu."
  },

  {
    title: "Jajecznica",
    ingredients: ["jajka", "masło"],
    instructions: "Usmaż jajka na maśle."
  },

  {
    title: "Kurczak z Ryżem",
    ingredients: ["kurczak", "ryż", "przyprawy"],
    instructions: "Usmaż kurczaka i podaj z ryżem."
  },

  {
    title: "Taco",
    ingredients: ["tortilla", "mięso", "ser"],
    instructions: "Dodaj składniki do tortilli."
  },

  {
    title: "Quesadilla",
    ingredients: ["tortilla", "ser", "kurczak"],
    instructions: "Podsmaż tortillę z serem."
  },

  {
    title: "Spaghetti Bolognese",
    ingredients: ["makaron", "mięso", "pomidor"],
    instructions: "Przygotuj sos i wymieszaj z makaronem."
  },

  {
    title: "Rosół",
    ingredients: ["kurczak", "marchew", "makaron"],
    instructions: "Gotuj składniki przez 2 godziny."
  },

  {
    title: "Zupa Pomidorowa",
    ingredients: ["pomidor", "śmietana", "makaron"],
    instructions: "Ugotuj pomidory i dodaj śmietanę."
  },

  {
    title: "Frytki",
    ingredients: ["ziemniaki", "olej", "sól"],
    instructions: "Pokrój ziemniaki i usmaż."
  },

  {
    title: "Puree Ziemniaczane",
    ingredients: ["ziemniaki", "mleko", "masło"],
    instructions: "Ugnieć ziemniaki z mlekiem."
  },

  {
    title: "Ryż z Warzywami",
    ingredients: ["ryż", "papryka", "marchew"],
    instructions: "Podsmaż warzywa i dodaj ryż."
  },

  {
    title: "Kurczak Curry",
    ingredients: ["kurczak", "ryż", "curry"],
    instructions: "Dodaj curry do kurczaka."
  },

  {
    title: "Placuszki Bananowe",
    ingredients: ["banan", "jajka", "mąka"],
    instructions: "Wymieszaj i smaż placuszki."
  },

  {
    title: "Gofry",
    ingredients: ["mąka", "mleko", "jajka"],
    instructions: "Wlej ciasto do gofrownicy."
  },

  {
    title: "Tiramisu",
    ingredients: ["kawa", "mascarpone", "biszkopty"],
    instructions: "Układaj warstwy i schłodź."
  },

  {
    title: "Brownie",
    ingredients: ["czekolada", "mąka", "jajka"],
    instructions: "Upiecz ciasto czekoladowe."
  },

  {
    title: "Muffiny",
    ingredients: ["mąka", "mleko", "cukier"],
    instructions: "Piecz muffiny 25 minut."
  },

  {
    title: "Lody Bananowe",
    ingredients: ["banan", "mleko"],
    instructions: "Zblenduj zamrożone banany."
  },

  {
    title: "Koktajl Mango",
    ingredients: ["mango", "mleko", "banan"],
    instructions: "Zblenduj składniki."
  },

  {
    title: "Sałatka Cezar",
    ingredients: ["kurczak", "sałata", "ser"],
    instructions: "Wymieszaj wszystkie składniki."
  },

  {
    title: "Wrap z Kurczakiem",
    ingredients: ["tortilla", "kurczak", "sałata"],
    instructions: "Zawiń składniki w tortillę."
  },

  {
    title: "Pieczony Łosoś",
    ingredients: ["łosoś", "cytryna", "przyprawy"],
    instructions: "Piecz łososia 20 minut."
  },

  {
    title: "Sushi Bowl",
    ingredients: ["ryż", "łosoś", "ogórek"],
    instructions: "Ułóż składniki w misce."
  },

  {
    title: "Jogurt z Owocami",
    ingredients: ["jogurt", "banan", "truskawki"],
    instructions: "Dodaj owoce do jogurtu."
  },

  {
    title: "Grzanki Czosnkowe",
    ingredients: ["chleb", "czosnek", "masło"],
    instructions: "Podsmaż chleb z czosnkiem."
  }
,
{
  title: "Burrito",
  ingredients: ["tortilla", "ryż", "fasola", "mięso", "ser"],
  instructions: "Zawiń składniki w tortilli."
},

{
  title: "Focaccia",
  ingredients: ["mąka", "oliwa", "drożdże", "rozmaryn"],
  instructions: "Piecz chleb z oliwą i rozmarynem."
},

{
  title: "Ratatouille",
  ingredients: ["bakłażan", "cukinia", "pomidor", "cebula"],
  instructions: "Piecz warzywa w sosie pomidorowym."
},

{
  title: "Moussaka",
  ingredients: ["bakłażan", "mięso", "ser", "ziemniaki"],
  instructions: "Układaj warstwy i zapiekaj."
},

{
  title: "Kebab",
  ingredients: ["mięso", "tortilla", "sałata", "sos czosnkowy"],
  instructions: "Podsmaż mięso i zwiń kebaba."
},

{
  title: "Butter Naan",
  ingredients: ["mąka", "jogurt", "masło", "drożdże"],
  instructions: "Usmaż naan na suchej patelni."
},

{
  title: "Sernik Oreo",
  ingredients: ["oreo", "ser", "cukier", "masło"],
  instructions: "Piecz sernik z oreo."
},

{
  title: "Milkshake Czekoladowy",
  ingredients: ["mleko", "lody", "czekolada", "bita śmietana"],
  instructions: "Zmiksuj wszystkie składniki."
},

{
  title: "Bubble Tea",
  ingredients: ["herbata", "mleko", "kulki tapioki", "cukier"],
  instructions: "Dodaj tapiokę do herbaty."
},

{
  title: "Ice Matcha Latte",
  ingredients: ["matcha", "mleko", "lód", "cukier"],
  instructions: "Wymieszaj matchę z mlekiem."
},

{
  title: "Kawa Dalgona",
  ingredients: ["kawa", "cukier", "mleko", "lód"],
  instructions: "Ubij kawę i dodaj mleko."
},

{
  title: "Jogurt Bowl",
  ingredients: ["jogurt", "granola", "banan", "truskawki"],
  instructions: "Dodaj owoce i granolę do jogurtu."
},

{
  title: "Tteokbokki",
  ingredients: ["ryżowe kluski", "papryczka chili", "sos sojowy"],
  instructions: "Gotuj kluski w ostrym sosie."
},

{
  title: "Kimchi Fried Rice",
  ingredients: ["ryż", "kimchi", "jajka", "cebula"],
  instructions: "Podsmaż ryż z kimchi."
},

{
  title: "Poke Bowl",
  ingredients: ["ryż", "tuńczyk", "ogórek", "awokado"],
  instructions: "Dodaj świeże składniki do ryżu."
},

{
  title: "Greek Bowl",
  ingredients: ["ogórek", "pomidor", "ser feta", "oliwki"],
  instructions: "Pokrój warzywa i dodaj fetę."
},

{
  title: "Caprese",
  ingredients: ["pomidor", "mozzarella", "bazylia", "oliwa"],
  instructions: "Ułóż składniki na talerzu."
},

{
  title: "Bruschetta",
  ingredients: ["chleb", "pomidor", "czosnek", "oliwa"],
  instructions: "Podsmaż pieczywo i dodaj pomidory."
},

{
  title: "Nachosy",
  ingredients: ["chipsy", "ser", "jalapeno", "salsa"],
  instructions: "Zapiecz nachosy z serem."
},

{
  title: "Onion Rings",
  ingredients: ["cebula", "mąka", "olej", "jajka"],
  instructions: "Usmaż panierowaną cebulę."
},

{
  title: "Falafel",
  ingredients: ["ciecierzyca", "czosnek", "cebula", "pietruszka"],
  instructions: "Zmiksuj składniki i usmaż kulki."
},

{
  title: "Hummus",
  ingredients: ["ciecierzyca", "oliwa", "czosnek", "tahini"],
  instructions: "Zmiksuj wszystkie składniki."
},

{
  title: "Paella",
  ingredients: ["ryż", "krewetki", "kurczak", "papryka"],
  instructions: "Gotuj wszystkie składniki razem."
},

{
  title: "Apple Pie",
  ingredients: ["jabłka", "mąka", "cukier", "masło"],
  instructions: "Piecz szarlotkę przez godzinę."
},

{
  title: "Donuty",
  ingredients: ["mąka", "cukier", "drożdże", "mleko"],
  instructions: "Usmaż donuty w oleju."
},

{
  title: "Cynamonki",
  ingredients: ["mąka", "cynamon", "cukier", "masło"],
  instructions: "Zwiń ciasto i piecz."
},

{
  title: "Lody Truskawkowe",
  ingredients: ["truskawki", "śmietana", "cukier", "mleko"],
  instructions: "Zblenduj składniki i zamroź."
},

{
  title: "Smoothie Mango",
  ingredients: ["mango", "banan", "mleko", "jogurt"],
  instructions: "Zblenduj wszystkie składniki."
},

{
  title: "Sałatka Cezar",
  ingredients: ["kurczak", "sałata", "parmezan", "grzanki"],
  instructions: "Wymieszaj wszystkie składniki."
},

{
  title: "Wrap z Kurczakiem",
  ingredients: ["tortilla", "kurczak", "sałata", "sos"],
  instructions: "Zawiń składniki w tortillę."
}
];

const searchBtn = document.getElementById("searchBtn");

const recipesContainer = document.getElementById("recipesContainer");

const modal = document.getElementById("recipeModal");

const closeModal = document.getElementById("closeModal");

const modalTitle = document.getElementById("modalTitle");

const modalIngredients = document.getElementById("modalIngredients");

const modalInstructions = document.getElementById("modalInstructions");

searchBtn.onclick = function () {

  const userInput = document
    .getElementById("ingredientsInput")
    .value
    .toLowerCase();

  const userIngredients = userInput
    .split(",")
    .map(item => item.trim());

  recipesContainer.innerHTML = "";

  recipes.forEach(recipe => {

    const matchingIngredients = recipe.ingredients.filter(
      ingredient => userIngredients.includes(ingredient)
    );

    if (matchingIngredients.length >= recipe.ingredients.length - 1) {

      const missingIngredients = recipe.ingredients.filter(
        ingredient => !userIngredients.includes(ingredient)
      );

      const recipeCard = document.createElement("div");

      recipeCard.className = "recipe-card";

      recipeCard.innerHTML = `
        <h2>${recipe.title}</h2>

        <p>
          Dopasowanie:
          ${matchingIngredients.length}/${recipe.ingredients.length}
        </p>

        <p>
          Brakuje:
          ${missingIngredients.join(", ") || "Nic 😍"}
        </p>

        <button>
          Zobacz przepis
        </button>
      `;

      const button = recipeCard.querySelector("button");

      button.onclick = function () {

        modal.style.display = "flex";

        modalTitle.innerText = recipe.title;

        modalIngredients.innerHTML = "";

        recipe.ingredients.forEach(ingredient => {

          modalIngredients.innerHTML += `
            <li>${ingredient}</li>
          `;

        });

        modalInstructions.innerText = recipe.instructions;

      };

      recipesContainer.appendChild(recipeCard);

    }

  });

};

closeModal.onclick = function () {

  modal.style.display = "none";

};

window.onclick = function (e) {

  if (e.target === modal) {

    modal.style.display = "none";

  }

};