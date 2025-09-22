document.addEventListener("DOMContentLoaded", function () {
    const searchInput = document.getElementById("search");
    const categoryFilter = document.getElementById("category");
    const recipeCards = document.querySelectorAll(".recipe-card");

    // Modal elements
    const modal = document.getElementById("recipe-modal");
    const modalTitle = document.getElementById("modal-title");
    const modalImage = document.getElementById("modal-image");
    const modalIngredients = document.getElementById("modal-ingredients");
    const modalSteps = document.getElementById("modal-steps");
    const modalNutrition = document.getElementById("modal-nutrition");
    const closeBtn = modal.querySelector(".close");

    // Newsletter elements
    const subscribeBtn = document.getElementById("subscribe-btn");
    const emailInput = document.getElementById("newsletter-email");
    const subscribeMsg = document.getElementById("subscribe-msg");

    // Recipe data
    const recipeData = {
        // --- Breakfast ---
        "Avocado Toast": {
            ingredients: ["2 slices whole grain bread", "1 avocado", "Salt", "Pepper", "Lemon juice"],
            steps: ["Toast bread", "Mash avocado with salt, pepper, and lemon", "Spread on toast"],
            nutrition: { Calories: "250", Protein: "6g", Carbs: "30g", Fat: "12g" }
        },
        "Oatmeal with Berries": {
            ingredients: ["1/2 cup oats", "1 cup milk or water", "1/2 cup mixed berries", "Honey to taste"],
            steps: ["Cook oats in milk or water", "Top with fresh berries", "Drizzle with honey"],
            nutrition: { Calories: "280", Protein: "8g", Carbs: "50g", Fat: "5g" }
        },
        "Greek Yogurt Parfait": {
            ingredients: ["1 cup Greek yogurt", "1/2 cup granola", "1/2 cup mixed fruits"],
            steps: ["Layer yogurt in a glass", "Add fruits", "Top with granola"],
            nutrition: { Calories: "300", Protein: "15g", Carbs: "35g", Fat: "7g" }
        },

        // --- Lunch ---
        "Grilled Chicken Salad": {
            ingredients: ["1 grilled chicken breast", "Mixed greens", "Cherry tomatoes", "Cucumber", "Olive oil & lemon dressing"],
            steps: ["Grill chicken breast", "Chop vegetables", "Mix with greens and dressing"],
            nutrition: { Calories: "350", Protein: "30g", Carbs: "10g", Fat: "20g" }
        },
        "Quinoa Veggie Bowl": {
            ingredients: ["1 cup cooked quinoa", "Steamed broccoli", "Carrots", "Chickpeas", "Tahini sauce"],
            steps: ["Cook quinoa", "Steam vegetables", "Assemble bowl with chickpeas and drizzle with tahini"],
            nutrition: { Calories: "400", Protein: "14g", Carbs: "60g", Fat: "10g" }
        },
        "Turkey Sandwich": {
            ingredients: ["2 slices whole grain bread", "Turkey slices", "Lettuce", "Tomato", "Mustard"],
            steps: ["Toast bread", "Layer turkey, lettuce, and tomato", "Spread mustard and serve"],
            nutrition: { Calories: "320", Protein: "20g", Carbs: "35g", Fat: "9g" }
        },

        // --- Dinner ---
        "Baked Salmon": {
            ingredients: ["1 salmon fillet", "Olive oil", "Garlic", "Lemon slices", "Herbs"],
            steps: ["Preheat oven to 375°F (190°C)", "Season salmon with oil, garlic, and herbs", "Bake for 20 minutes"],
            nutrition: { Calories: "420", Protein: "40g", Carbs: "0g", Fat: "25g" }
        },
        "Vegetable Stir Fry": {
            ingredients: ["Mixed vegetables (broccoli, bell peppers, carrots)", "Soy sauce", "Garlic", "Olive oil", "Rice (optional)"],
            steps: ["Chop vegetables", "Stir fry in oil with garlic", "Add soy sauce and serve with rice"],
            nutrition: { Calories: "300", Protein: "10g", Carbs: "40g", Fat: "10g" }
        },
        "Spaghetti with Tomato Sauce": {
            ingredients: ["200g spaghetti", "Tomato sauce", "Garlic", "Basil", "Parmesan cheese"],
            steps: ["Cook spaghetti", "Heat tomato sauce with garlic and basil", "Combine and top with Parmesan"],
            nutrition: { Calories: "450", Protein: "12g", Carbs: "75g", Fat: "10g" }
        },

        // --- Snacks ---
        "Fruit Smoothie": {
            ingredients: ["1 banana", "1/2 cup strawberries", "1/2 cup yogurt", "1/2 cup milk"],
            steps: ["Blend all ingredients until smooth", "Pour into a glass and serve"],
            nutrition: { Calories: "200", Protein: "6g", Carbs: "40g", Fat: "2g" }
        },
        "Hummus & Veggies": {
            ingredients: ["1/2 cup hummus", "Carrot sticks", "Cucumber slices", "Bell pepper strips"],
            steps: ["Prepare vegetables", "Serve with hummus for dipping"],
            nutrition: { Calories: "180", Protein: "5g", Carbs: "20g", Fat: "8g" }
        },
        "Energy Balls": {
            ingredients: ["1 cup oats", "1/2 cup peanut butter", "1/4 cup honey", "Chocolate chips"],
            steps: ["Mix all ingredients", "Form into small balls", "Chill in fridge for 30 minutes"],
            nutrition: { Calories: "150 (per ball)", Protein: "4g", Carbs: "18g", Fat: "7g" }
        }
    };

    // Filtering function
    function filterRecipes() {
        const searchText = searchInput.value.toLowerCase();
        const selectedCategory = categoryFilter.value.toLowerCase();

        recipeCards.forEach(card => {
            const title = card.querySelector("h3").textContent.toLowerCase();
            const cardCategory = card.querySelector(".category").textContent.toLowerCase();

            if (
                title.includes(searchText) &&
                (selectedCategory === "" || cardCategory === selectedCategory)
            ) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    }

    searchInput.addEventListener("input", filterRecipes);
    categoryFilter.addEventListener("change", filterRecipes);

    // Recipe modal
    document.querySelectorAll(".view-recipe").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const card = e.target.closest(".recipe-card");
            const title = card.querySelector("h3").textContent;
            const imgSrc = card.querySelector("img").src;

            modalTitle.textContent = title;
            modalImage.src = imgSrc;

            // Reset old content
            modalIngredients.innerHTML = "";
            modalSteps.innerHTML = "";
            modalNutrition.innerHTML = "<tr><th>Nutrient</th><th>Amount</th></tr>";

            if (recipeData[title]) {
                recipeData[title].ingredients.forEach(ing => {
                    const li = document.createElement("li");
                    li.textContent = ing;
                    modalIngredients.appendChild(li);
                });

                recipeData[title].steps.forEach(step => {
                    const li = document.createElement("li");
                    li.textContent = step;
                    modalSteps.appendChild(li);
                });

                for (const nutrient in recipeData[title].nutrition) {
                    const tr = document.createElement("tr");
                    tr.innerHTML = `<td>${nutrient}</td><td>${recipeData[title].nutrition[nutrient]}</td>`;
                    modalNutrition.appendChild(tr);
                }
            } else {
                const li = document.createElement("li");
                li.textContent = "Details coming soon!";
                modalIngredients.appendChild(li);
            }

            modal.style.display = "block";
        });
    });

    // Close modal
    closeBtn.addEventListener("click", () => {
        modal.style.display = "none";
    });

    window.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.style.display = "none";
        }
    });

    // Newsletter subscription
    subscribeBtn.addEventListener("click", () => {
        const email = emailInput.value.trim();

        if (email === "") {
            subscribeMsg.textContent = "Please enter a valid email!";
            subscribeMsg.style.color = "red";
        } else {
            subscribeMsg.textContent = `Thanks for subscribing, ${email}!`;
            subscribeMsg.style.color = "green";
            emailInput.value = "";
        }
    });
});

