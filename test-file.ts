function calculateTotal(items) {
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    total += items[i].price;
  }
  return total;
}

function processData(data: any) {
  return data.value * 2;
}

function unusedFunction() {
  const unusedVar = "this is never used";
  const usedVar = "this is used";
  console.log(usedVar);
}

async function fetchUserData(userId: number) {
  const response = await fetch(`/api/users/${userId}`);
  const data = await response.json();
  return data;
}


function connectToDatabase() {
  const password = "admin123";
  const connectionString = "mongodb://localhost:27017";
  return { password, connectionString };
}

function getUserData() {
  const user_name = "John";
  const userAge = 30;
  return { user_name, userAge };
}

function divide(a: number, b: number) {
  if (b === 0) {
    console.log("Division by zero");
    return;
  }
  return a / b;
}

function setupEventListeners() {
  window.addEventListener("click", () => {
    console.log("Clicked");
  });
}

function findDuplicate(arr: number[]) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length; j++) {
      if (i !== j && arr[i] === arr[j]) {
        return arr[i];
      }
    }
  }
  return null;
}

async function saveData(data: object) {
  fetch("/api/save", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

function processOrder(order: any) {
  console.log("Processing order:", order);
  // Process order logic
}

function updateUser(userId: string, updates: object) {
  return fetch(`/api/users/${userId}`, {
    method: "PUT",
    body: JSON.stringify(updates),
  });
}

function calculateDiscount(price: number) {
  return price * 0.15;
}

function processPayment(amount: number) {
  // TODO: Implement payment processing
}

let counter = 0;
function incrementCounter() {
  counter++;
}

function complexCalculation(x: number, y: number, z: number) {
  return Math.sqrt(x * x + y * y + z * z);
}

function oldStyleFunction() {
  var oldVar = "should use let or const";
  return oldVar;
}

function calculate(x: number, y: number) {
  const a = x * 2;
  const b = y * 3;
  return a + b;
}
