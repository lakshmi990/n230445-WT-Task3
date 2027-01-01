
// Brenny – Interactive JavaScript Lab

// GLOBAL VARIABLES
const typewriter = new Typewriter('#typewriter', {
  loop: true,
  delay: 75,
  deleteSpeed: 50
});
typewriter.typeString('Welcome to Brenny Campus Canteen!')
  .pauseFor(1500)
  .deleteAll()
  .typeString('Explore the Food Menu.')
  .pauseFor(1500)
  .deleteAll()
  .typeString('Taste the delicious meals.')
  .pauseFor(1500)
  .deleteAll()
  .typeString('Fresh juices and snacks await you.')
  .pauseFor(1500)
  .deleteAll()
  .start();
const canteenName = "Brenny Campus Canteen";
const gstRate = 5;
let cartItems = 0;

// IIFE - Immediately Invoked Function Expression
(function initializeApplication() {
  console.log("Brenny Application Initialized");
  setupFoodMenu();
  updateCart();
})();

// MODULE 1: VARIABLES AND SCOPE
function exploreVariableScope() {

  var oldStyle = "var can be reassigned";
  let quantity = 2;
  const fixedGST = 5;

  quantity = 3;

  function functionScopeExample() {
    let temporaryBill = 500;
    return `Function scope: ₹${temporaryBill}`;
  }

  let blockResult = "";

  if (true) {
    let discount = 50;
    const gst = 5;

    blockResult = `Block scope: discount = ${discount}, GST = ${gst}%`;
  }

  function cartScopeExample() {
    let total = 500;

    function displayTotal() {
      return `Lexical scope: ₹${total}`;
    }

    return displayTotal();
  }

  const result = [
    `Global scope: ${canteenName}`,
    `var example: ${oldStyle}`,
    `let example: quantity = ${quantity}`,
    `const example: GST = ${fixedGST}%`,
    functionScopeExample(),
    blockResult,
    cartScopeExample()
  ].join("\n");

  console.log(result);
  document.getElementById("scopeOutput").textContent = result;
}

document.getElementById("scopeBtn")
  .addEventListener("click", exploreVariableScope);

// MODULE 2: FUNCTIONS

function calculateTotal(price, quantity) {
  return price * quantity;
}

const calculateGST = function(amount) {
  return amount * 0.05;
};

const calculateDiscount = (amount) => amount * 0.10;

document.querySelectorAll(".demo-function").forEach(button => {

  button.addEventListener("click", function() {

    const demo = this.dataset.demo;
    let message = "";

    if (demo === "declaration") {
      message = `₹100 × 2 = ₹${calculateTotal(100, 2)}`;
    }

    else if (demo === "expression") {
      message = `GST on ₹500 = ₹${calculateGST(500)}`;
    }

    else if (demo === "arrow") {
      message = `Discount on ₹500 = ₹${calculateDiscount(500)}`;
    }

    else if (demo === "anonymous") {
      (function() {
        message = "Anonymous function executed!";
      })();
    }

    else if (demo === "iife") {
      message = (function() {
        return "IIFE executed immediately!";
      })();
    }

    console.log(message);
    document.getElementById("functionOutput").textContent = message;

  });

});

document.getElementById("parameterBtn")
  .addEventListener("click", function() {

    function addToCart(item, quantity) {
      return `${item}, quantity: ${quantity}`;
    }

    function welcome() {
      return "Welcome to Brenny Campus Canteen";
    }

    function calculateBill(price, quantity) {
      return price * quantity;
    }

    const result = `
With parameters: ${addToCart("Biryani", 2)}
Without parameters: ${welcome()}
With return value: ₹${calculateBill(100, 3)}
`;

    document.getElementById("functionOutput").textContent = result;
  });

// MODULE 3: EVENTS

const mouseDemo = document.getElementById("mouseDemo");

["click", "dblclick", "mouseover", "mouseout",
 "mousedown", "mouseup", "mousemove"].forEach(type => {

  mouseDemo.addEventListener(type, () => {
    mouseDemo.classList.toggle("active",
      type === "mouseover" || type === "mousedown");

    document.getElementById("eventOutput").textContent =
      `Mouse event detected: ${type}`;

    console.log(`Mouse event: ${type}`);
  });

});

const keyboardInput = document.getElementById("keyboardInput");

keyboardInput.addEventListener("keydown", event => {
  document.getElementById("keyboardResult").textContent =
    `keydown: ${event.key}`;
});

keyboardInput.addEventListener("keyup", event => {
  document.getElementById("keyboardResult").textContent =
    `keyup: ${event.key}`;
});

const eventName = document.getElementById("eventName");

eventName.addEventListener("input", () => {
  document.getElementById("formResult").textContent =
    `Input: ${eventName.value}`;
});

eventName.addEventListener("blur", () => {
  document.getElementById("formResult").textContent =
    "Blur event detected.";
});

document.getElementById("eventCategory")
  .addEventListener("change", event => {
    document.getElementById("formResult").textContent =
      `Category changed: ${event.target.value}`;
  });

document.getElementById("eventForm")
  .addEventListener("submit", event => {

    event.preventDefault();

    document.getElementById("formResult").textContent =
      `Hello ${eventName.value || "Student"}! Form submitted.`;
  });

document.addEventListener("DOMContentLoaded", () => {
  console.log("DOMContentLoaded event");
});

window.addEventListener("load", () => {
  console.log("Window load event");
});

window.addEventListener("resize", () => {
  document.getElementById("windowResult").textContent =
    `Window width: ${window.innerWidth}px`;
});

window.addEventListener("scroll", () => {
  document.getElementById("windowResult").textContent =
    "Scroll event detected.";
});

document.getElementById("eventTestBtn")
  .addEventListener("click", () => {
    document.getElementById("eventOutput").textContent =
      "Mouse, keyboard, form and window event listeners are active.";
  });

// MODULE 4: EVENT TRIGGERS

function inlineDemo() {
  document.getElementById("triggerOutput").textContent =
    "Inline event handler executed!";
}

window.inlineDemo = inlineDemo;

document.getElementById("domPropertyBtn").onclick = function() {
  document.getElementById("triggerOutput").textContent =
    "DOM onclick property executed!";
};

const listenerBtn = document.getElementById("listenerBtn");

function listenerMessage() {
  document.getElementById("triggerOutput").textContent =
    "addEventListener() executed!";
}

listenerBtn.addEventListener("click", listenerMessage);

document.getElementById("removeListenerBtn")
  .addEventListener("click", () => {

    listenerBtn.removeEventListener("click", listenerMessage);

    document.getElementById("triggerOutput").textContent =
      "Event listener removed!";
  });

document.getElementById("autoAddBtn")
  .addEventListener("click", () => {
    document.getElementById("addVegRice").click();
    document.getElementById("triggerOutput").textContent =
      "click() method triggered Add to Cart.";
  });

document.getElementById("dispatchBtn")
  .addEventListener("click", () => {
    document.getElementById("cart")
      .dispatchEvent(new Event("itemAdded"));
  });

document.getElementById("cart")
  .addEventListener("itemAdded", () => {
    document.getElementById("triggerOutput").textContent =
      "Custom itemAdded event received!";
  });

document.getElementById("customEventBtn")
  .addEventListener("click", () => {

    const orderEvent = new CustomEvent("orderPlaced", {
      detail: {
        orderId: Date.now(),
        status: "Success"
      }
    });

    document.dispatchEvent(orderEvent);
  });

document.addEventListener("orderPlaced", event => {
  document.getElementById("triggerOutput").textContent =
    `Custom event received. Order ID: ${event.detail.orderId}`;
});

// MODULE 5: POPUP BOXES

document.getElementById("alertBtn")
  .addEventListener("click", () => {

    alert("This is an alert box demonstration!");

    document.getElementById("popupOutput").textContent =
      "Alert box displayed successfully.";
  });

document.getElementById("confirmBtn")
  .addEventListener("click", () => {

    const result = confirm("Do you want to place a sample order?");

    document.getElementById("popupOutput").textContent =
      result ? "Order Confirmed!" : "Order Cancelled.";
  });

document.getElementById("promptBtn")
  .addEventListener("click", () => {

    const customerName = prompt("Enter your name:");

    document.getElementById("popupOutput").textContent =
      customerName === null
        ? "Prompt cancelled."
        : `Welcome, ${customerName}!`;
  });

// MINI APPLICATION: FOOD MENU & SHOPPING CART

const foods = [
  {
    id: "veg-rice",
    name: "Veg Fried Rice",
    price: 80,
    category: "meal",
    emoji: "🍚",
    description: "Fresh vegetables with rice."
  },
  {
    id: "chicken-biryani",
    name: "Chicken Biryani",
    price: 150,
    category: "meal",
    emoji: "🍛",
    description: "Delicious aromatic biryani."
  },
  {
    id: "masala-dosa",
    name: "Masala Dosa",
    price: 60,
    category: "breakfast",
    emoji: "🥞",
    description: "Crispy dosa with potato masala."
  },
  {
    id: "sandwich",
    name: "Sandwich",
    price: 50,
    category: "snack",
    emoji: "🥪",
    description: "Fresh toasted sandwich."
  },
  {
    id: "fresh-juice",
    name: "Fresh Juice",
    price: 40,
    category: "drink",
    emoji: "🥤",
    description: "Refreshing fruit juice."
  }
];

const cart = new Map();

function setupFoodMenu() {
  renderFoodMenu();

  document.getElementById("foodSearch")
    .addEventListener("input", renderFoodMenu);

  document.getElementById("foodCategory")
    .addEventListener("change", renderFoodMenu);
}

function renderFoodMenu() {

  const query = document.getElementById("foodSearch")
    .value.toLowerCase();

  const category = document.getElementById("foodCategory").value;

  const visibleFoods = foods.filter(food =>
    food.name.toLowerCase().includes(query) &&
    (category === "all" || food.category === category)
  );

  const grid = document.getElementById("foodGrid");

  grid.innerHTML = visibleFoods.map(food => `
    <article class="food-card">
      <div class="food-emoji">${food.emoji}</div>
      <h3>${food.name}</h3>
      <p>${food.description}</p>
      <div class="food-card-bottom">
        <span class="food-price">₹${food.price}</span>
        <button class="btn small primary add-food"
          data-id="${food.id}"
          id="${food.id === "veg-rice" ? "addVegRice" : ""}">
          Add to Cart
        </button>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll(".add-food").forEach(button => {
    button.addEventListener("click", () => {
      addToCart(button.dataset.id, 1);
    });
  });
}

function addToCart(id, quantity) {
  const current = cart.get(id) || 0;
  cart.set(id, current + quantity);
  updateCart();
}

function changeQuantity(id, delta) {
  const next = (cart.get(id) || 0) + delta;

  if (next <= 0) {
    cart.delete(id);
  } else {
    cart.set(id, next);
  }

  updateCart();
}

function removeItem(id) {
  cart.delete(id);
  updateCart();
}

function updateCart() {

  const container = document.getElementById("cartItems");

  let subtotal = 0;
  let count = 0;

  if (cart.size === 0) {
    container.innerHTML =
      '<p class="empty-cart">Your cart is empty.</p>';
  } else {

    container.innerHTML = [...cart.entries()].map(([id, qty]) => {

      const food = foods.find(item => item.id === id);
      const lineTotal = food.price * qty;

      subtotal += lineTotal;
      count += qty;

      return `
        <div class="cart-row">
          <div>
            <strong>${food.name}</strong>
            <small>₹${food.price} × ${qty} = ₹${lineTotal}</small>

            <div class="quantity-controls">
              <button data-action="minus" data-id="${id}">−</button>
              <b>${qty}</b>
              <button data-action="plus" data-id="${id}">+</button>
              <button class="remove-item"
                data-action="remove" data-id="${id}">
                Remove
              </button>
            </div>
          </div>
          <b>₹${lineTotal}</b>
        </div>
      `;
    }).join("");
  }

  container.querySelectorAll("button[data-action]")
    .forEach(button => {

      button.addEventListener("click", () => {

        const id = button.dataset.id;
        const action = button.dataset.action;

        if (action === "plus") changeQuantity(id, 1);
        if (action === "minus") changeQuantity(id, -1);
        if (action === "remove") removeItem(id);
      });
    });

  const discount = subtotal * 0.10;
  const taxableAmount = subtotal - discount;
  const gst = taxableAmount * 0.05;
  const finalTotal = taxableAmount + gst;

  document.getElementById("cartCount").textContent = count;

  document.getElementById("subtotal").textContent =
    `₹${subtotal.toFixed(2)}`;

  document.getElementById("discount").textContent =
    `−₹${discount.toFixed(2)}`;

  document.getElementById("gst").textContent =
    `₹${gst.toFixed(2)}`;

  document.getElementById("finalTotal").textContent =
    `₹${finalTotal.toFixed(2)}`;

  cartItems = count;
}

// CHECKOUT

document.getElementById("checkoutBtn")
  .addEventListener("click", () => {

    if (cart.size === 0) {
      alert("Your cart is empty. Add food items first.");
      return;
    }

    const confirmed = confirm("Do you want to place this order?");

    if (!confirmed) {
      document.getElementById("orderMessage").textContent =
        "Order cancelled.";
      return;
    }

    const customerName = prompt("Enter your name:");

    if (customerName === null || !customerName.trim()) {
      document.getElementById("orderMessage").textContent =
        "Customer name is required.";
      return;
    }

    const orderTotal =
      document.getElementById("finalTotal").textContent;

    document.getElementById("orderMessage").textContent =
      `Thank you, ${customerName}! Your order of ${orderTotal} has been placed.`;

    alert("Order placed successfully!");

    document.dispatchEvent(new CustomEvent("orderPlaced", {
      detail: {
        orderId: Date.now(),
        status: "Success"
      }
    }));

    cart.clear();
    updateCart();
  });

// MOBILE NAVIGATION

document.getElementById("menuToggle")
  .addEventListener("click", () => {
    document.getElementById("mainNav").classList.toggle("open");
  });

document.querySelectorAll("#mainNav a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("mainNav").classList.remove("open");
  });
});

/* Minimal Particles Background */

particlesJS("particles-js", {
    particles: {
        number: {
            value: 35,
            density: {
                enable: true,
                value_area: 1000
            }
        },

        color: {
            value: "#e58b43"
        },

        shape: {
            type: "circle"
        },

        opacity: {
            value: 0.35,
            random: true
        },

        size: {
            value: 2,
            random: true
        },

        line_linked: {
            enable: false
        },

        move: {
            enable: true,
            speed: 0.7,
            direction: "none",
            random: true,
            straight: false,
            out_mode: "out"
        }
    },

    interactivity: {
        detect_on: "canvas",
        events: {
            onhover: {
                enable: false
            },
            onclick: {
                enable: false
            },
            resize: true
        }
    },

    retina_detect: true
});