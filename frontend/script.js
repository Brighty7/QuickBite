
// ==========================================
// QUICKBITE - COMPLETE WEBSITE JAVASCRIPT
// ==========================================

// FALLBACK IMAGE
const FALLBACK_IMG =
  "https://placehold.co/800x600/222222/ffffff?text=Image+Unavailable";

// ==========================================
// RESTAURANT DATABASE
// ==========================================

const restaurantInfo = {
  "Paradise Biryani": {
    city: "Hyderabad",
    type: "Biryani · Indian",
    rating: 4.9,
    hours: [11, 23],
    delivery: "25-30 min",
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=700&q=85"
  },
  "Burger Hub": {
    city: "Hyderabad",
    type: "Burgers · Fast Food",
    rating: 4.8,
    hours: [10, 23],
    delivery: "20-25 min",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=700&q=85"
  },
  "Pizza Paradise": {
    city: "Hyderabad",
    type: "Pizza · Italian",
    rating: 4.7,
    hours: [11, 23],
    delivery: "25-35 min",
    image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=700&q=85"
  },
  "Spice Garden": {
    city: "Hyderabad",
    type: "Indian · Vegetarian",
    rating: 4.8,
    hours: [11, 22],
    delivery: "25-30 min",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=700&q=85"
  },
  "Udupi Grand": {
    city: "Hyderabad",
    type: "South Indian",
    rating: 4.8,
    hours: [7, 22],
    delivery: "15-25 min",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=700&q=85"
  },
  "Royal Kitchen": {
    city: "Hyderabad",
    type: "North Indian · Chicken",
    rating: 4.9,
    hours: [12, 23],
    delivery: "30-35 min",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=700&q=85"
  },
  "Mumbai Chaat House": {
    city: "Hyderabad",
    type: "Street Food",
    rating: 4.7,
    hours: [12, 22],
    delivery: "20-30 min",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=700&q=85"
  },
  "Sweet Truth": {
    city: "Hyderabad",
    type: "Cakes · Desserts",
    rating: 4.8,
    hours: [9, 23],
    delivery: "20-30 min",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700&q=85"
  },
  "Fresh Sip": {
    city: "Hyderabad",
    type: "Juices · Beverages",
    rating: 4.6,
    hours: [9, 22],
    delivery: "15-25 min",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=700&q=85"
  }
};

// ==========================================
// FOOD DATABASE - 45 ITEMS
// ==========================================

const foods = [

  // BURGERS
  {
    id: 1, name: "Classic Cheese Burger",
    category: "Burgers", price: 179, rating: 4.8,
    restaurant: "Burger Hub",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=85",
    description: "Juicy burger with cheese and fresh vegetables.",
    model: "models/burger.glb"
  },
  {
    id: 2, name: "Double Patty Burger",
    category: "Burgers", price: 229, rating: 4.9,
    restaurant: "Burger Hub",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=85",
    description: "Double grilled patties with signature sauce."
  },
  {
    id: 3, name: "Crispy Chicken Burger",
    category: "Burgers", price: 199, rating: 4.7,
    restaurant: "Burger Hub",
    image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=800&q=85",
    description: "Crispy chicken with lettuce and creamy sauce."
  },
  {
    id: 4, name: "Veg Supreme Burger",
    category: "Burgers", price: 149, rating: 4.6,
    restaurant: "Burger Hub",
    image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=800&q=85",
    description: "Delicious vegetarian burger with fresh toppings."
  },
  {
    id: 5, name: "Smoky BBQ Burger",
    category: "Burgers", price: 249, rating: 4.8,
    restaurant: "Burger Hub",
    image: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=800&q=85",
    description: "Smoky flavour with a rich barbecue sauce."
  },

  // PIZZA
  {
    id: 6, name: "Margherita Pizza",
    category: "Pizza", price: 199, rating: 4.7,
    restaurant: "Pizza Paradise",
    image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=800&q=85",
    description: "Classic pizza with tomato and mozzarella.",
    model: "models/pizza.glb"
  },
  {
    id: 7, name: "Farmhouse Pizza",
    category: "Pizza", price: 299, rating: 4.8,
    restaurant: "Pizza Paradise",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=85",
    description: "Loaded with fresh vegetables and cheese."
  },
  {
    id: 8, name: "Cheese Burst Pizza",
    category: "Pizza", price: 349, rating: 4.9,
    restaurant: "Pizza Paradise",
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=800&q=85",
    description: "Extra cheese with a delicious golden crust."
  },
  {
    id: 9, name: "Paneer Tikka Pizza",
    category: "Pizza", price: 329, rating: 4.8,
    restaurant: "Pizza Paradise",
    image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=800&q=85",
    description: "Spicy paneer tikka with cheese."
  },
  {
    id: 10, name: "Chicken Supreme Pizza",
    category: "Pizza", price: 399, rating: 4.9,
    restaurant: "Pizza Paradise",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=85",
    description: "Loaded chicken pizza with rich toppings."
  },

  // BIRYANI
  {
    id: 11, name: "Hyderabadi Chicken Biryani",
    category: "Biryani", price: 249, rating: 4.9,
    restaurant: "Paradise Biryani",
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800&q=85",
    description: "Authentic Hyderabadi dum biryani.",
    model: "models/biryani.glb"
  },
  {
    id: 12, name: "Chicken Fry Piece Biryani",
    category: "Biryani", price: 279, rating: 4.8,
    restaurant: "Paradise Biryani",
    image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800&q=85",
    description: "Spicy chicken fry piece with aromatic rice."
  },
  {
    id: 13, name: "Mutton Dum Biryani",
    category: "Biryani", price: 349, rating: 4.9,
    restaurant: "Paradise Biryani",
    image: "https://images.unsplash.com/photo-1599043513900-ed6fe01d3833?w=800&q=85",
    description: "Traditional dum cooked mutton biryani."
  },
  {
    id: 14, name: "Paneer Biryani",
    category: "Biryani", price: 219, rating: 4.7,
    restaurant: "Paradise Biryani",
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800&q=85",
    description: "Flavourful rice with soft paneer pieces."
  },
  {
    id: 15, name: "Veg Dum Biryani",
    category: "Biryani", price: 179, rating: 4.6,
    restaurant: "Paradise Biryani",
    image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800&q=85",
    description: "Vegetable dum biryani with Indian spices."
  },

  // CHICKEN
  {
    id: 16, name: "Crispy Fried Chicken",
    category: "Chicken", price: 199, rating: 4.8,
    restaurant: "Royal Kitchen",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=800&q=85",
    description: "Golden crispy chicken with seasoned coating."
  },
  {
    id: 17, name: "Chicken Tikka",
    category: "Chicken", price: 249, rating: 4.9,
    restaurant: "Royal Kitchen",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800&q=85",
    description: "Smoky grilled chicken with Indian spices."
  },
  {
    id: 18, name: "Tandoori Chicken",
    category: "Chicken", price: 299, rating: 4.8,
    restaurant: "Royal Kitchen",
    image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=800&q=85",
    description: "Traditional tandoori-style chicken."
  },
  {
    id: 19, name: "Chicken Wings",
    category: "Chicken", price: 219, rating: 4.7,
    restaurant: "Royal Kitchen",
    image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=800&q=85",
    description: "Flavourful chicken wings with special seasoning."
  },
  {
    id: 20, name: "Chicken Kebab",
    category: "Chicken", price: 259, rating: 4.8,
    restaurant: "Royal Kitchen",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=85",
    description: "Juicy grilled kebab with mint chutney."
  },

  // SOUTH INDIAN
  {
    id: 21, name: "Masala Dosa",
    category: "South Indian", price: 99, rating: 4.8,
    restaurant: "Udupi Grand",
    hours: [7, 11],
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=800&q=85",
    description: "Crispy dosa filled with potato masala."
  },
  {
    id: 22, name: "Plain Dosa",
    category: "South Indian", price: 69, rating: 4.6,
    restaurant: "Udupi Grand",
    hours: [7, 12],
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&q=85",
    description: "Golden crispy dosa with fresh chutneys."
  },
  {
    id: 23, name: "Idli Sambar",
    category: "South Indian", price: 59, rating: 4.7,
    restaurant: "Udupi Grand",
    hours: [7, 11],
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&q=85",
    description: "Soft idlis served with delicious sambar."
  },
  {
    id: 24, name: "Mysore Masala Dosa",
    category: "South Indian", price: 119, rating: 4.8,
    restaurant: "Udupi Grand",
    hours: [7, 12],
    image: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=800&q=85",
    description: "Spicy Mysore chutney with potato filling."
  },
  {
    id: 25, name: "Medu Vada",
    category: "South Indian", price: 69, rating: 4.6,
    restaurant: "Udupi Grand",
    hours: [7, 12],
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&q=85",
    description: "Crispy vada served with coconut chutney."
  },

  // INDIAN MEALS
  {
    id: 26, name: "Paneer Butter Masala",
    category: "Indian Meals", price: 219, rating: 4.8,
    restaurant: "Spice Garden",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=800&q=85",
    description: "Soft paneer in creamy tomato gravy."
  },
  {
    id: 27, name: "North Indian Thali",
    category: "Indian Meals", price: 249, rating: 4.8,
    restaurant: "Spice Garden",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=85",
    description: "Complete Indian meal with multiple dishes."
  },
  {
    id: 28, name: "Dal Makhani",
    category: "Indian Meals", price: 179, rating: 4.7,
    restaurant: "Spice Garden",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&q=85",
    description: "Rich and creamy traditional dal."
  },
  {
    id: 29, name: "Butter Chicken",
    category: "Indian Meals", price: 279, rating: 4.9,
    restaurant: "Spice Garden",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&q=85",
    description: "Chicken in a rich buttery tomato gravy."
  },
  {
    id: 30, name: "Chole Bhature",
    category: "Indian Meals", price: 149, rating: 4.8,
    restaurant: "Spice Garden",
    image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=800&q=85",
    description: "Spicy chickpeas with fluffy bhature."
  },

  // STREET FOOD
  {
    id: 31, name: "Pani Puri",
    category: "Street Food", price: 60, rating: 4.7,
    restaurant: "Mumbai Chaat House",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&q=85",
    description: "Crispy puris with tangy flavoured water."
  },
  {
    id: 32, name: "Pav Bhaji",
    category: "Street Food", price: 99, rating: 4.8,
    restaurant: "Mumbai Chaat House",
    image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=800&q=85",
    description: "Mumbai-style spicy vegetable bhaji."
  },
  {
    id: 33, name: "Kathi Roll",
    category: "Street Food", price: 139, rating: 4.7,
    restaurant: "Mumbai Chaat House",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800&q=85",
    description: "Delicious roll with fresh fillings."
  },
  {
    id: 34, name: "Samosa",
    category: "Street Food", price: 40, rating: 4.6,
    restaurant: "Mumbai Chaat House",
    image: "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=800&q=85",
    description: "Crispy pastry filled with spiced potato."
  },
  {
    id: 35, name: "Dahi Puri",
    category: "Street Food", price: 79, rating: 4.7,
    restaurant: "Mumbai Chaat House",
    image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=800&q=85",
    description: "Sweet and spicy chaat with creamy curd."
  },

  // DESSERTS
  {
    id: 36, name: "Chocolate Cake",
    category: "Desserts", price: 149, rating: 4.8,
    restaurant: "Sweet Truth",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=85",
    description: "Rich chocolate cake with creamy layers."
  },
  {
    id: 37, name: "Chocolate Brownie",
    category: "Desserts", price: 119, rating: 4.7,
    restaurant: "Sweet Truth",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&q=85",
    description: "Soft and delicious chocolate brownie."
  },
  {
    id: 38, name: "Strawberry Cheesecake",
    category: "Desserts", price: 189, rating: 4.8,
    restaurant: "Sweet Truth",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=800&q=85",
    description: "Creamy cheesecake with strawberry topping."
  },
  {
    id: 39, name: "Ice Cream Sundae",
    category: "Desserts", price: 129, rating: 4.7,
    restaurant: "Sweet Truth",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800&q=85",
    description: "Creamy ice cream with delicious toppings."
  },
  {
    id: 40, name: "Fresh Fruit Dessert",
    category: "Desserts", price: 139, rating: 4.6,
    restaurant: "Sweet Truth",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&q=85",
    description: "Fresh fruits with a creamy finish."
  },

  // BEVERAGES
  {
    id: 41, name: "Chocolate Milkshake",
    category: "Beverages", price: 119, rating: 4.8,
    restaurant: "Fresh Sip",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&q=85",
    description: "Rich chocolate milkshake."
  },
  {
    id: 42, name: "Strawberry Milkshake",
    category: "Beverages", price: 129, rating: 4.7,
    restaurant: "Fresh Sip",
    image: "https://images.unsplash.com/photo-1553787499-6f9133860278?w=800&q=85",
    description: "Refreshing strawberry milkshake."
  },
  {
    id: 43, name: "Fresh Orange Juice",
    category: "Beverages", price: 89, rating: 4.6,
    restaurant: "Fresh Sip",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=800&q=85",
    description: "Fresh orange juice."
  },
  {
    id: 44, name: "Cold Coffee",
    category: "Beverages", price: 109, rating: 4.8,
    restaurant: "Fresh Sip",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=85",
    description: "Chilled coffee with creamy milk."
  },
  {
    id: 45, name: "Mango Smoothie",
    category: "Beverages", price: 139, rating: 4.7,
    restaurant: "Fresh Sip",
    image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=800&q=85",
    description: "Refreshing mango smoothie."
  }
];

// ==========================================
// SELECT HTML ELEMENTS
// ==========================================

const foodGrid = document.getElementById("foodGrid");
const restaurantGrid = document.getElementById("restaurantGrid");
const searchInput = document.getElementById("searchInput");
const cityFilter = document.getElementById("cityFilter");
const categoryGrid = document.getElementById("categoryGrid");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");

const cartButton = document.getElementById("cartButton");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const checkoutButton = document.getElementById("checkoutButton");

const foodModel = document.getElementById("foodModel");
const viewerFallback = document.getElementById("viewerFallback");
const viewerTitle = document.getElementById("viewerTitle");
const viewerNote = document.getElementById("viewerNote");

const toast = document.getElementById("toast");

// ==========================================
// APP STATE
// ==========================================

let selectedCategory = "All";
let cart = [];

// ==========================================
// TIME AND AVAILABILITY
// ==========================================

function isWithinHours(hours) {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  const start = hours[0] * 60;
  const end = hours[1] * 60;

  if (start <= end) {
    return currentMinutes >= start && currentMinutes < end;
  }

  return currentMinutes >= start || currentMinutes < end;
}

function formatHour(hour) {
  const date = new Date();
  date.setHours(hour, 0, 0, 0);

  return date.toLocaleTimeString("en-IN", {
    hour: "numeric",
    minute: "2-digit"
  });
}

function getAvailability(food) {
  const restaurant = restaurantInfo[food.restaurant];

  if (!restaurant) {
    return { available: false, text: "Restaurant unavailable" };
  }

  if (!isWithinHours(restaurant.hours)) {
    return {
      available: false,
      text: `Restaurant closed · Opens ${formatHour(restaurant.hours[0])}`
    };
  }

  if (food.hours && !isWithinHours(food.hours)) {
    return {
      available: false,
      text: `Available ${formatHour(food.hours[0])} – ${formatHour(food.hours[1])}`
    };
  }

  return {
    available: true,
    text: "✓ Available Now"
  };
}

// ==========================================
// TOAST MESSAGE
// ==========================================

let toastTimer;

function showToast(message) {
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

// ==========================================
// DISPLAY FOOD
// ==========================================

function displayFoods() {
  if (!foodGrid) return;

  const search = searchInput
    ? searchInput.value.toLowerCase().trim()
    : "";

  const city = cityFilter ? cityFilter.value : "all";

  const filteredFoods = foods.filter(food => {
    const restaurant = restaurantInfo[food.restaurant];

    const matchesSearch =
      food.name.toLowerCase().includes(search) ||
      food.restaurant.toLowerCase().includes(search) ||
      food.category.toLowerCase().includes(search);

    const matchesCity =
      city === "all" || (restaurant && restaurant.city === city);

    const matchesCategory =
      selectedCategory === "All" ||
      food.category === selectedCategory;

    return matchesSearch && matchesCity && matchesCategory;
  });

  foodGrid.innerHTML = "";

  if (resultCount) {
    resultCount.textContent = `${filteredFoods.length} dishes found`;
  }

  if (emptyState) {
    emptyState.hidden = filteredFoods.length !== 0;
  }

  filteredFoods.forEach(food => {
    const availability = getAvailability(food);

    const card = document.createElement("article");
    card.className = "food-card";

    card.innerHTML = `
      <div class="food-image-box">
        <img
          src="${food.image}"
          alt="${food.name}"
          loading="lazy"
          onerror="this.onerror=null;this.src='${FALLBACK_IMG}'"
        >
        <span class="rating">★ ${food.rating}</span>
      </div>

      <div class="food-details">
        <div class="food-top">
          <h3>${food.name}</h3>
          <span class="price">₹${food.price}</span>
        </div>

        <p class="food-description">${food.description}</p>

        <div class="food-meta">
          <span>📍 ${food.restaurant}</span>
          <span>🍽️ ${food.category}</span>
        </div>

        <span class="availability ${availability.available ? "available" : "unavailable"}">
          ${availability.text}
        </span>

        <div class="food-actions">
          <button class="view-3d" data-view="${food.id}">
            ◇ 3D View
          </button>

          <button
            class="add-button"
            data-add="${food.id}"
            ${availability.available ? "" : "disabled"}
          >
            ${availability.available ? "+ Add to Cart" : "Unavailable"}
          </button>
        </div>
      </div>
    `;

    foodGrid.appendChild(card);
  });
}

// ==========================================
// DISPLAY RESTAURANTS
// ==========================================

function displayRestaurants() {
  if (!restaurantGrid) return;

  const city = cityFilter ? cityFilter.value : "all";

  restaurantGrid.innerHTML = "";

  Object.entries(restaurantInfo).forEach(([name, restaurant]) => {
    if (city !== "all" && restaurant.city !== city) return;

    const isOpen = isWithinHours(restaurant.hours);

    const card = document.createElement("article");
    card.className = "restaurant-card";

    card.innerHTML = `
      <img
        src="${restaurant.image}"
        alt="${name}"
        loading="lazy"
        onerror="this.onerror=null;this.src='${FALLBACK_IMG}'"
      >

      <div class="restaurant-info">
        <h3>${name}</h3>

        <p>${restaurant.type}</p>

        <div class="restaurant-meta">
          <span>★ ${restaurant.rating}</span>
          <span>${restaurant.delivery}</span>
        </div>

        <p style="margin-top:12px">
          ${isOpen
            ? '<span class="available">● Open Now</span>'
            : '<span class="unavailable">● Closed · Opens ' +
              formatHour(restaurant.hours[0]) + '</span>'}
        </p>

        <button
          class="add-button restaurant-menu-button"
          data-menu="${name}"
          style="width:100%;padding:12px;border-radius:10px;border:0;margin-top:12px"
        >
          View Menu →
        </button>
      </div>
    `;

    restaurantGrid.appendChild(card);
  });
}

// ==========================================
// CATEGORY FILTER
// ==========================================

if (categoryGrid) {
  categoryGrid.addEventListener("click", event => {
    const button = event.target.closest(".category-card");

    if (!button) return;

    selectedCategory = button.dataset.category || "All";

    document.querySelectorAll(".category-card").forEach(card => {
      card.classList.remove("selected");
    });

    button.classList.add("selected");

    displayFoods();

    document.getElementById("popular")?.scrollIntoView({
      behavior: "smooth"
    });
  });
}

// ==========================================
// SEARCH
// ==========================================

if (searchInput) {
  searchInput.addEventListener("input", displayFoods);
}

// ==========================================
// CITY FILTER
// ==========================================

if (cityFilter) {
  cityFilter.addEventListener("change", () => {
    displayFoods();
    displayRestaurants();
  });
}

// ==========================================
// RESTAURANT MENU BUTTON
// ==========================================

if (restaurantGrid) {
  restaurantGrid.addEventListener("click", event => {
    const button = event.target.closest("[data-menu]");

    if (!button) return;

    const restaurantName = button.dataset.menu;

    selectedCategory = "All";

    if (searchInput) {
      searchInput.value = restaurantName;
    }

    document.querySelectorAll(".category-card").forEach(card => {
      card.classList.toggle(
        "selected",
        card.dataset.category === "All"
      );
    });

    displayFoods();

    document.getElementById("popular")?.scrollIntoView({
      behavior: "smooth"
    });
  });
}

// ==========================================
// ADD FOOD TO CART
// ==========================================

if (foodGrid) {
  foodGrid.addEventListener("click", event => {
    const button = event.target.closest("[data-add]");

    if (!button || button.disabled) return;

    const foodId = Number(button.dataset.add);
    const food = foods.find(item => item.id === foodId);

    if (!food) return;

    const availability = getAvailability(food);

    if (!availability.available) {
      showToast("This food is currently unavailable.");
      return;
    }

    const existingItem = cart.find(item => item.id === foodId);

    if (existingItem) {
      existingItem.quantity++;
    } else {
      cart.push({
        id: foodId,
        quantity: 1
      });
    }

    updateCart();
    showToast(food.name + " added to cart!");
  });
}

// ==========================================
// UPDATE CART
// ==========================================

function updateCart() {
  if (!cartItems || !cartCount || !cartTotal) return;

  cartItems.innerHTML = "";

  let total = 0;
  let totalQuantity = 0;

  if (cart.length === 0) {
    cartItems.innerHTML =
      "<p>Your cart is empty. Add your favourite food!</p>";
  }

  cart.forEach(item => {
    const food = foods.find(product => product.id === item.id);

    if (!food) return;

    const itemTotal = food.price * item.quantity;

    total += itemTotal;
    totalQuantity += item.quantity;

    const row = document.createElement("div");
    row.className = "cart-row";

    row.innerHTML = `
      <img
        src="${food.image}"
        alt="${food.name}"
        onerror="this.onerror=null;this.src='${FALLBACK_IMG}'"
      >

      <div class="cart-row-info">
        <h3>${food.name}</h3>
        <small>₹${food.price} each</small>

        <div class="quantity-controls">
          <button data-decrease="${food.id}">−</button>
          <span>${item.quantity}</span>
          <button data-increase="${food.id}">+</button>
        </div>

        <button class="remove-button" data-remove="${food.id}">
          Remove
        </button>
      </div>

      <strong>₹${itemTotal}</strong>
    `;

    cartItems.appendChild(row);
  });

  cartCount.textContent = totalQuantity;
  cartTotal.textContent = total;

  if (checkoutButton) {
    checkoutButton.disabled = cart.length === 0;
    checkoutButton.style.opacity = cart.length === 0 ? "0.5" : "1";
  }
}

// ==========================================
// CART QUANTITY AND REMOVE BUTTONS
// ==========================================

if (cartItems) {
  cartItems.addEventListener("click", event => {
    const increase = event.target.closest("[data-increase]");
    const decrease = event.target.closest("[data-decrease]");
    const remove = event.target.closest("[data-remove]");

    if (increase) {
      const id = Number(increase.dataset.increase);
      const item = cart.find(product => product.id === id);

      if (item) item.quantity++;
    }

    if (decrease) {
      const id = Number(decrease.dataset.decrease);
      const item = cart.find(product => product.id === id);

      if (item) {
        item.quantity--;

        if (item.quantity <= 0) {
          cart = cart.filter(product => product.id !== id);
        }
      }
    }

    if (remove) {
      const id = Number(remove.dataset.remove);
      cart = cart.filter(product => product.id !== id);
      showToast("Item removed from cart.");
    }

    updateCart();
  });
}

// ==========================================
// CART NAVIGATION
// ==========================================

if (cartButton) {
  cartButton.addEventListener("click", () => {
    document.getElementById("cartSection")?.scrollIntoView({
      behavior: "smooth"
    });
  });
}

// ==========================================
// 3D FOOD VIEWER
// ==========================================

function openFoodViewer(foodId) {
  const food = foods.find(item => item.id === foodId);

  if (!food || !foodModel || !viewerFallback) return;

  if (viewerTitle) {
    viewerTitle.textContent = food.name;
  }

  if (viewerNote) {
    viewerNote.textContent = food.description;
  }

  viewerFallback.src = food.image;
  viewerFallback.style.display = "block";

  foodModel.style.display = "none";

  if (food.model) {
    foodModel.style.display = "block";
    viewerFallback.style.display = "none";

    foodModel.src = food.model;

    if (viewerNote) {
      viewerNote.textContent =
        "Drag to rotate and scroll to zoom. If the 3D model file is missing, the food photo will be shown.";
    }
  } else {
    foodModel.removeAttribute("src");

    if (viewerNote) {
      viewerNote.textContent =
        "A 3D model is not available for this dish yet. Enjoy the food preview!";
    }
  }

  document.getElementById("experience")?.scrollIntoView({
    behavior: "smooth"
  });
}

if (foodGrid) {
  foodGrid.addEventListener("click", event => {
    const button = event.target.closest("[data-view]");

    if (!button) return;

    openFoodViewer(Number(button.dataset.view));
  });
}

// If a 3D model fails to load, show its food image.
if (foodModel) {
  foodModel.addEventListener("error", () => {
    foodModel.style.display = "none";

    if (viewerFallback) {
      viewerFallback.style.display = "block";
    }

    if (viewerNote) {
      viewerNote.textContent =
        "3D model file could not be loaded. Showing food image instead.";
    }
  });

  foodModel.addEventListener("load", () => {
    foodModel.style.display = "block";

    if (viewerFallback) {
      viewerFallback.style.display = "none";
    }
  });
}

// ==========================================
// CHECKOUT DEMO
// ==========================================


if (checkoutButton) {
  checkoutButton.addEventListener("click", async () => {
    if (cart.length === 0) {
      showToast("Your cart is empty!");
      return;
    }

    const orderItems = cart.map(item => {
      const food = foods.find(food => food.id === item.id);

      return {
        foodId: item.id,
        name: food.name,
        price: food.price,
        quantity: item.quantity
      };
    });

    const total = orderItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    try {
      const response = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          items: orderItems,
          total: total
        })
      });

      const data = await response.json();

      if (data.success) {
        showToast("Order placed successfully!");
        cart = [];
        updateCart();
        console.log("Order saved:", data.order);
      } else {
        showToast("Order failed. Please try again.");
      }

    } catch (error) {
      console.error("Order error:", error);
      showToast("Backend connection failed!");
    }
  });
}


// ==========================================
// INITIALIZE QUICKBITE
// ==========================================

displayFoods();
displayRestaurants();
updateCart();

console.log("QuickBite website loaded successfully!");
console.log("Total food items:", foods.length);
console.log("Total restaurants:", Object.keys(restaurantInfo).length);

// =============================================
// QUICKBITE - LOGIN, SIGNUP, PROFILE & ORDERS
// =============================================

const API_URL = "http://localhost:5000/api";

let qbToken = localStorage.getItem("qbToken") || "";
let qbUser = JSON.parse(localStorage.getItem("qbUser") || "null");
let qbAddress = JSON.parse(localStorage.getItem("qbAddress") || "null");

function qbMessage(id, message) {
  const element = document.getElementById(id);
  if (element) element.textContent = message;
}

function qbSaveUser(user, token) {
  qbToken = token;
  qbUser = user;

  localStorage.setItem("qbToken", token);
  localStorage.setItem("qbUser", JSON.stringify(user));

  updateAuthUI();
}

function updateAuthUI() {
  const loggedIn = Boolean(qbToken && qbUser);

  document.getElementById("loginNavBtn").hidden = loggedIn;
  document.getElementById("signupNavBtn").hidden = loggedIn;
  document.getElementById("profileNavBtn").hidden = !loggedIn;
  document.getElementById("logoutBtn").hidden = !loggedIn;

  if (loggedIn) {
    document.getElementById("profileNavBtn").textContent =
      "Hi, " + qbUser.name;
  }
}

// =============================================
// LOGIN & SIGNUP
// =============================================

function openAuth(mode) {
  document.getElementById("authModal").hidden = false;

  const register = mode === "register";

  document.getElementById("authTitle").textContent =
    register ? "Create Account" : "Welcome Back";

  document.getElementById("authSubmitBtn").textContent =
    register ? "Sign Up" : "Login";

  document.getElementById("registerFields").hidden = !register;

  document.getElementById("authSwitchText").innerHTML = register
    ? 'Already have an account? <button type="button" onclick="openAuth(\'login\')">Login</button>'
    : 'Don\'t have an account? <button type="button" onclick="openAuth(\'register\')">Sign Up</button>';

  document.getElementById("authMessage").textContent = "";
  document.getElementById("authForm").dataset.mode = mode;
}

function closeAuth() {
  document.getElementById("authModal").hidden = true;
}

document.getElementById("authForm").addEventListener("submit", async (event) => {
  event.preventDefault();

  const mode = event.currentTarget.dataset.mode;

  const payload = {
    email: document.getElementById("authEmail").value.trim(),
    password: document.getElementById("authPassword").value
  };

  if (mode === "register") {
    payload.name = document.getElementById("authName").value.trim();
    payload.phone = document.getElementById("authPhone").value.trim();

    if (!payload.name) {
      qbMessage("authMessage", "Please enter your name.");
      return;
    }
  }

  try {
    const response = await fetch(
      `${API_URL}/auth/${mode}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Authentication failed.");
    }

    qbSaveUser(data.user, data.token);

    if (data.user.address) {
      qbAddress = data.user.address;
      localStorage.setItem("qbAddress", JSON.stringify(qbAddress));
    }

    closeAuth();
    alert(data.message);

  } catch (error) {
    qbMessage("authMessage", error.message);
  }
});

// =============================================
// LOGOUT
// =============================================

function logoutUser() {
  localStorage.removeItem("qbToken");
  localStorage.removeItem("qbUser");
  qbToken = "";
  qbUser = null;

  updateAuthUI();
  alert("You have logged out successfully.");
}

// =============================================
// PROFILE
// =============================================

function closeProfile() {
  document.getElementById("profileModal").hidden = true;
}

async function showProfile() {
  if (!qbToken) {
    openAuth("login");
    return;
  }

  try {
    const response = await fetch(`${API_URL}/auth/me`, {
      headers: { Authorization: `Bearer ${qbToken}` }
    });

    const data = await response.json();

    if (!response.ok) throw new Error(data.message);

    qbUser = data.user;
    localStorage.setItem("qbUser", JSON.stringify(qbUser));

    document.getElementById("profileName").value = qbUser.name || "";
    document.getElementById("profilePhone").value = qbUser.phone || "";
    document.getElementById("profileStreet").value =
      qbUser.address?.street || "";
    document.getElementById("profileCity").value =
      qbUser.address?.city || "";
    document.getElementById("profilePincode").value =
      qbUser.address?.pincode || "";

    document.getElementById("profileModal").hidden = false;

  } catch (error) {
    alert(error.message || "Unable to load profile.");
  }
}

document.getElementById("profileForm").addEventListener("submit", async (event) => {
  event.preventDefault();

  const payload = {
    name: document.getElementById("profileName").value.trim(),
    phone: document.getElementById("profilePhone").value.trim(),
    address: {
      street: document.getElementById("profileStreet").value.trim(),
      city: document.getElementById("profileCity").value.trim(),
      pincode: document.getElementById("profilePincode").value.trim()
    }
  };

  try {
    const response = await fetch(`${API_URL}/auth/profile`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${qbToken}`
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (!response.ok) throw new Error(data.message);

    qbUser = data.user;
    qbAddress = data.user.address;

    localStorage.setItem("qbUser", JSON.stringify(qbUser));
    localStorage.setItem("qbAddress", JSON.stringify(qbAddress));

    updateAuthUI();
    qbMessage("profileMessage", "Profile updated successfully!");

  } catch (error) {
    qbMessage("profileMessage", error.message);
  }
});

// =============================================
// DELIVERY ADDRESS
// =============================================

document.getElementById("locationForm").addEventListener("submit", async (event) => {
  event.preventDefault();

  qbAddress = {
    street: document.getElementById("locationStreet").value.trim(),
    city: document.getElementById("locationCity").value.trim(),
    pincode: document.getElementById("locationPincode").value.trim()
  };

  if (!/^\d{6}$/.test(qbAddress.pincode)) {
    qbMessage("locationMessage", "Enter a valid 6-digit PIN code.");
    return;
  }

  localStorage.setItem("qbAddress", JSON.stringify(qbAddress));

  if (qbToken) {
    try {
      const response = await fetch(`${API_URL}/auth/profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${qbToken}`
        },
        body: JSON.stringify({ address: qbAddress })
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message);
      qbUser = data.user;
      localStorage.setItem("qbUser", JSON.stringify(qbUser));

    } catch (error) {
      qbMessage("locationMessage", error.message);
      return;
    }
  }

  qbMessage("locationMessage", "Delivery address saved successfully!");
});

document.getElementById("useLocationBtn").addEventListener("click", () => {
  if (!navigator.geolocation) {
    qbMessage("locationMessage", "Location is not supported by this browser.");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (position) => {
      qbMessage(
        "locationMessage",
        "Location detected. Please enter your street, city and PIN code manually."
      );
    },
    () => qbMessage("locationMessage", "Location permission was not granted.")
  );
});

// =============================================
// ORDER HISTORY
// =============================================

async function loadMyOrders() {
  if (!qbToken) {
    openAuth("login");
    return;
  }

  const container = document.getElementById("orderHistory");
  container.textContent = "Loading your orders...";

  try {
    const response = await fetch(`${API_URL}/orders/my`, {
      headers: { Authorization: `Bearer ${qbToken}` }
    });

    const data = await response.json();

    if (!response.ok) throw new Error(data.message);

    container.innerHTML = "";

    if (!data.orders.length) {
      container.textContent = "You haven't placed any orders yet.";
      return;
    }

    data.orders.forEach((order) => {
      const card = document.createElement("div");
      card.className = "order-card";

      const heading = document.createElement("h3");
      heading.textContent = `Order #${order._id}`;

      const status = document.createElement("p");
      status.textContent = `Status: ${order.status}`;

      const total = document.createElement("p");
      total.textContent = `Total: ₹${order.total}`;

      const address = document.createElement("p");
      address.textContent =
        `Delivery: ${order.deliveryAddress.street}, ${order.deliveryAddress.city} - ${order.deliveryAddress.pincode}`;

      const items = document.createElement("p");
      items.textContent = "Items: " + order.items.map(
        item => `${item.name} x ${item.quantity}`
      ).join(", ");

      const date = document.createElement("p");
      date.textContent = "Date: " + new Date(order.date).toLocaleString();

      card.append(heading, status, total, address, items, date);
      container.appendChild(card);
    });

  } catch (error) {
    container.textContent = error.message || "Unable to load orders.";
  }
}

// =============================================
// SECURE CHECKOUT
// =============================================

// Intercepts the old checkout button so the old
// public order request cannot run as well.

document.addEventListener("click", async (event) => {
  const button = event.target.closest("#checkoutButton");
  if (!button) return;

  event.preventDefault();
  event.stopImmediatePropagation();

  if (!qbToken) {
    openAuth("login");
    qbMessage("authMessage", "Please login before checkout.");
    return;
  }

  if (!Array.isArray(cart) || cart.length === 0) {
    alert("Your cart is empty.");
    return;
  }

  if (!qbAddress?.street || !qbAddress?.city || !qbAddress?.pincode) {
    document.getElementById("delivery").scrollIntoView({ behavior: "smooth" });
    qbMessage("locationMessage", "Please save your delivery address first.");
    return;
  }

  const items = cart.map(item => ({
    id: item.id,
    quantity: item.quantity || 1
  }));

  button.disabled = true;
  button.textContent = "Placing Order...";

  try {
    const response = await fetch(`${API_URL}/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${qbToken}`
      },
      body: JSON.stringify({
        items,
        customer: qbUser.name,
        phone: qbUser.phone || "",
        deliveryAddress: qbAddress
      })
    });

    const data = await response.json();

    if (!response.ok) throw new Error(data.message);

    cart.length = 0;
    updateCart();

    alert("Order placed successfully! Your order ID: " + data.order._id);

    await loadMyOrders();

    document.getElementById("orders").scrollIntoView({
      behavior: "smooth"
    });

  } catch (error) {
    alert(error.message || "Unable to place order.");
  } finally {
    button.disabled = false;
    button.textContent = "Proceed to Checkout";
  }

}, true);

// =============================================
// INITIALIZE
// =============================================

updateAuthUI();

if (qbAddress) {
  document.getElementById("locationStreet").value = qbAddress.street || "";
  document.getElementById("locationCity").value = qbAddress.city || "";
  document.getElementById("locationPincode").value = qbAddress.pincode || "";
}