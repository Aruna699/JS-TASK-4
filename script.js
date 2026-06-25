//  Task 1:
//Employee Management System


let employees = [
    {
        name: "Naveen",
        id: 101,
        salary: 30000
    },
    {
        name: "John",
        id: 102,
        salary: 60000
    }
];

// Print all employees and check bonus eligibility

for (let emp of employees) {
    console.log("Name :", emp.name);
    console.log("ID :", emp.id);
    console.log("Salary :", emp.salary);

    if (emp.salary >= 50000) {
        console.log("Employee Eligible For Bonus");
    } else {
        console.log("Employee Not Eligible For Bonus");
    }

    console.log("--------------------");
}
// Task 2

let mark1 = 85;
let mark2 = 90;
let mark3 = 80;

let total = mark1 + mark2 + mark3;
let percentage = total / 3;

console.log("Total Marks :", total);
console.log("Percentage :", percentage);

if (percentage >= 90) {
    console.log("Grade : A+");
} else if (percentage >= 80) {
    console.log("Grade : A");
} else if (percentage >= 70) {
    console.log("Grade : B");
} else if (percentage >= 60) {
    console.log("Grade : C");
} else {
    console.log("Grade : Fail");
}
 // Task 3  E-Commerce Cart

 let products = [
    { name: "Laptop", price: 50000 },
    { name: "Mouse", price: 1000 },
    { name: "Keyboard", price: 2000 }
];

function calculateBill(items) {
    let total = 0;

    for (let product of items) {
        total += product.price;
    }

    if (total > 5000) {
        let discount = total * 0.10;
        total -= discount;
        console.log("10% Discount Applied");
    }

    console.log("Final Bill : ₹" + total);
}

calculateBill(products);

//Task 4: Login Authentication

let username = "admin";
let password = "12345";

let enteredUser = "admin";
let enteredPass = "12345";

let result =
    (username === enteredUser && password === enteredPass)
        ? "Login Success"
        : "Invalid Credentials";

console.log(result);

//Task 5: Traffic Signal System

let signal = "Red";

switch (signal) {
    case "Red":
        console.log("Stop");
        break;

    case "Yellow":
        console.log("Ready");
        break;

    case "Green":
        console.log("Go");
        break;

    default:
        console.log("Invalid Signal");
}
 
//Task 6: ATM Withdrawal System

let balance = 10000;
let withdrawAmount = 3000;

if (withdrawAmount <= balance) {
    balance -= withdrawAmount;
    console.log("Withdrawal Successful");
    console.log("Remaining Balance :", balance);
} else {
    console.log("Insufficient Balance");
}

//Task 7: Online Food Order (Callback Function)

function placeOrder(callback) {
    console.log("Order Received");
    callback();
}

function prepareFood(callback) {
    console.log("Food Preparing");
    callback();
}

function deliverFood() {
    console.log("Food Delivered");
}

placeOrder(() => {
    prepareFood(() => {
        deliverFood();
    });
});
//Task 8: Cashback Generator

function* cashbackOffers() {
    yield "10% Cashback";
    yield "20% Cashback";
    yield "50% Cashback";
    yield "Better Luck Next Time";
}

let offer = cashbackOffers();

console.log(offer.next().value);
console.log(offer.next().value);
console.log(offer.next().value);
console.log(offer.next().value);

//Task 9: Hospital Patient Check

let age = 25;
let weight = 60;

if (age > 18) {
    if (weight > 50) {
        console.log("Eligible For Treatment");
    } else {
        console.log("Not Eligible");
    }
} else {
    console.log("Not Eligible");
}
//Task 10: Mini Employee Portal

let employees = [
    { id: 101, name: "Naveen", salary: 30000 },
    { id: 102, name: "John", salary: 60000 }
];

// Add Employee
function addEmployee(emp) {
    employees.push(emp);
}

// View Employees
function viewEmployees() {
    employees.forEach(emp => console.log(emp));
}

// Calculate Bonus
function calculateBonus() {
    employees.forEach(emp => {
        if (emp.salary >= 50000) {
            console.log(emp.name + " Eligible For Bonus");
        } else {
            console.log(emp.name + " Not Eligible For Bonus");
        }
    });
}

// Search Employee
function searchEmployee(id) {
    let emp = employees.find(e => e.id === id);
    console.log(emp);
}

// Delete Employee
function deleteEmployee(id) {
    employees = employees.filter(emp => emp.id !== id);
}

// Total Employee Count
function totalEmployees() {
    console.log("Total Employees :", employees.length);
}

addEmployee({
    id: 103,
    name: "Aruna",
    salary: 45000
});

viewEmployees();
calculateBonus();
searchEmployee(102);
deleteEmployee(101);
totalEmployees();


