// ----------------------------
// Part 1: Variables & Conditionals
// ----------------------------

// Variable declaration
let userName = "";
let userAge = 0;

// Function using conditionals and user input
function greetUser() {
  // Get user input from the DOM
  userName = document.getElementById("nameInput").value;

  // Check if the name is empty
  if (userName === "") {
    document.getElementById("greetingText").textContent = "Please enter your name!";
  } else {
    document.getElementById("greetingText").textContent = `Hello, ${userName}! 👋`;
  }
}

// ----------------------------
// Part 2: Functions
// ----------------------------

// Function 1: Calculate total price with tax
function calculateTotal(price, taxRate) {
  return price + price * taxRate;
}

// Function 2: Format a message
function formatMessage(name, total) {
  return `Hey ${name}, your total with tax is $${total.toFixed(2)}.`;
}

// Example usage of the above functions
let total = calculateTotal(100, 0.07);
console.log(formatMessage("Alex", total)); // Output to console

// ----------------------------
// Part 3: Loops
// ----------------------------

// Loop Example 1: Countdown
function countDown() {
  const list = document.getElementById("countdownList");
  list.innerHTML = ""; // Clear previous list

  for (let i = 10; i >= 1; i--) {
    let li = document.createElement("li");
    li.textContent = i;
    list.appendChild(li);
  }
}

// Loop Example 2: Loop through an array
const colors = ["red", "green", "blue", "yellow"];
colors.forEach((color, index) => {
  console.log(`Color ${index + 1}: ${color}`);
});

// ----------------------------
// Part 4: DOM Manipulation
// ----------------------------

// DOM Interaction 1: Changing text (see greetUser function)

// DOM Interaction 2: Creating and appending elements (see countDown function)

// DOM Interaction 3: Toggling a class
function toggleColor() {
  document.body.classList.toggle("dark-mode");
}

