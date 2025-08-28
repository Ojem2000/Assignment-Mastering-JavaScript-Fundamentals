// ================================
// Part 1: JavaScript Basics
// ================================
let userName = prompt("Enter your name:"); // capture user input
if (userName) {
  document.getElementById("welcomeMessage").innerText = `Hello, ${userName}! Welcome to JavaScript mastery.`;
} else {
  document.getElementById("welcomeMessage").innerText = "Hello, Guest!";
}

// ================================
// Part 2: Functions
// ================================

// Function 1: Calculate total price
function calculateTotal(price, quantity) {
  return price * quantity;
}

function showTotal() {
  let total = calculateTotal(50, 3); // Example: price=50, qty=3
  document.getElementById("totalResult").innerText = `Total: $${total}`;
}

// Function 2: Format string
function formatName(name) {
  return name.trim().toUpperCase();
}
console.log("Formatted Name:", formatName(userName || "Guest"));

// ================================
// Part 3: Loops
// ================================

// Example 1: Countdown using for loop
function showCountdown() {
  let countdownList = document.getElementById("countdownList");
  countdownList.innerHTML = ""; // clear old results
  for (let i = 5; i >= 1; i--) {
    let li = document.createElement("li");
    li.innerText = i;
    countdownList.appendChild(li);
  }
}

// Example 2: Iterating an array with forEach
let fruits = ["Apple", "Banana", "Cherry"];
fruits.forEach(fruit => console.log("Fruit:", fruit));

// ================================
// Part 4: DOM Manipulation
// ================================

// Example 1: Toggle class
document.getElementById("toggleBtn").addEventListener("click", () => {
  document.getElementById("toggleText").classList.toggle("highlight");
});

// Example 2: Create new elements dynamically
function addItem() {
  let newItem = document.createElement("li");
  newItem.innerText = "New List Item " + (document.querySelectorAll("#dynamicList li").length + 1);
  document.getElementById("dynamicList").appendChild(newItem);
}

// Example 3: Respond to user action (mouseover event)
document.getElementById("toggleText").addEventListener("mouseover", () => {
  document.getElementById("toggleText").innerText = "You hovered over me!";
});
document.getElementById("toggleText").addEventListener("mouseout", () => {
  document.getElementById("toggleText").innerText = "Click the button to toggle my style!";
});
