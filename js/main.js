// 1.Personalized Greeting

// var name = window.prompt("Please enter your name");
// var age = window.prompt("Please enter your age");
// var birthYear = new Date().getFullYear() - Number(age);

// console.log(
//   "Hello " +
//     name +
//     "! " +
//     "You are " +
//     age +
//     " years old and your were born around " +
//     birthYear,
// );

// ---------------------------------------------------------

// 2.Currency Converter

// var egp = window.prompt("Enter EGP");

// console.log(
//   Number(egp) +
//     " EGP = " +
//     "$" +
//     Number(egp / 47.22) +
//     " USD, " +
//     "€" +
//     Number(egp / 54.35) +
//     " EUR, " +
//     "£" +
//     Number(egp / 61.95) +
//     " GBP",
// );

// ---------------------------------------------------------

// 3. Even or Odd Checker

// var number = window.prompt("Enter a number");

// if (Number(number) % 2 == 0) {
//   console.log(number + " is an even number");
// } else {
//   console.log(number + " is an odd numer");
// }

// ---------------------------------------------------------

// 4. Time of Day Greeting

// var time = window.prompt("Enter an hour");

// if (Number(time) < 0 || Number(time) > 23) {
//   console.log("Invalid hour, please enter a number between 0 and 23");
// } else if (Number(time) <= 11) {
//   console.log("Good morning!");
// } else if (Number(time) <= 17) {
//   console.log("Good afternoon!");
// } else if (Number(time) <= 23) {
//   console.log("Good evening!");
// }

// ---------------------------------------------------------

// 5. Average Score Calculator

// var num1 = window.prompt("Enter first number");
// var num2 = window.prompt("Enter second number");
// var num3 = window.prompt("Enter third number");
// var avg = (Number(num1) + Number(num2) + Number(num3)) / 3;

// if (avg >= 50) {
//   console.log("Average: " + avg + ", " + "Status: Pass");
// } else {
//   console.log("Average: " + avg + ", " + "Status: Fail");
// }

// ---------------------------------------------------------

// 6. Simple Calculator

// var num1 = window.prompt("Enter first number");
// var num2 = window.prompt("Enter second number");
// var operator = window.prompt("Enter an operator +, -, *, /");

// switch (operator) {
//   case "+":
//     console.log(`${num1} ${operator} ${num2} = ${Number(num1) + Number(num2)}`);
//     break;
//   case "-":
//     console.log(`${num1} ${operator} ${num2} = ${Number(num1) - Number(num2)}`);
//     break;
//   case "*":
//     console.log(`${num1} ${operator} ${num2} = ${Number(num1) * Number(num2)}`);
//     break;
//   case "/":
//     console.log(`${num1} ${operator} ${num2} = ${Number(num1) / Number(num2)}`);
//     break;
// }

// ---------------------------------------------------------

// 7. Multiplication Table

// var num = window.prompt("Enter a number");

// for (var i = 1; i <= 10; i++) {
//   console.log(`${Number(num)} x ${i} = ${Number(num * i)}`);
// }

// ---------------------------------------------------------

// 8. Even Numbers Printer

// for (var i = 2; i <= 10; i++) {
//   if (i % 2 === 0) {
//     console.log(i);
//   }
// }

// ---------------------------------------------------------

// 9. Factorial Calculator

// var total = 1;

// for (var i = 1; i <= 5; i++) {
//   total = total * i;
//   console.log(total);
// }

// ---------------------------------------------------------

// 10. Smallest Integer Finder

// var n = 0;

// while (n * n <= 50) {
//   n++;
// }
// console.log(n);

// ---------------------------------------------------------

// var num1 = Number(window.prompt("Enter first number"));
// var num2 = Number(window.prompt("Enter second number"));

// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;

// console.log(`After Swapping: num1=${num1}, num2=${num2}`);

// ---------------------------------------------------------

// 12. Movie Access Checker

// var age = Number(window.prompt("Enter your age"));
// var hasTicket = Boolean(
//   Number(window.prompt("Do you have a ticket? 1 = yes, 0 = no")),
// );

// if (age >= 18 || hasTicket) {
//   console.log("Access granted: true");
// } else {
//   console.log("Access granted: false");
// }

// ---------------------------------------------------------

// 13. Largest Number Finder

// var num1 = Number(window.prompt("Enter first number"));
// var num2 = Number(window.prompt("Enter second number"));
// var num3 = Number(window.prompt("Enter third number"));

// if (num1 >= num2) {
//   if (num1 >= num3) {
//     console.log(`Largest number is: ${num1}`);
//   } else {
//     console.log(`Largest number is: ${num3}`);
//   }
// } else {
//   if (num2 >= num3) {
//     console.log(`Largest number is: ${num2}`);
//   } else {
//     console.log(`Largest number is: ${num3}`);
//   }
// }

// ---------------------------------------------------------

// 14. Salary Calculator

// var hoursWorked = Number(window.prompt(`Enter Hours Worked`));
// var hourRate = Number(window.prompt(`Enter Hour Rate`));

// var regular;
// var overtime = 0;
// var overtimePay = 0;
// var salary;

// if (hoursWorked > 40) {
//   regular = 40 * hourRate;
//   overtime = hoursWorked - 40;
//   overtimePay = overtime * hourRate * 1.5;
//   salary = regular + overtimePay;
// } else {
//   regular = hoursWorked * hourRate;
//   salary = regular;
// }

// console.log(`Regular: ${regular}, Overtime: ${overtimePay}, Total: ${salary}`);

// ---------------------------------------------------------

// 15. BMI Calculator

// var weight = Number(window.prompt("Enter your weight"));
// var height = Number(window.prompt("Enter your height"));

// var bmi = weight / height ** 2;

// if (bmi < 18.5) {
//   console.log(`BMI: ${bmi.toFixed(2)} - Underweight`);
// } else if (bmi >= 18.5 && bmi <= 24.9) {
//   console.log(`BMI: ${bmi.toFixed(2)} - Normal`);
// } else if (bmi >= 25 && bmi <= 29.9) {
//   console.log(`BMI: ${bmi.toFixed(2)} - Overweight`);
// } else {
//   console.log(`BMI: ${bmi.toFixed(2)} - Obese`);
// }

// ---------------------------------------------------------

// 16. Shopping Cart Total

// var amount = Number(window.prompt("Enter amount"));
// var tax = amount * 0.1;
// var discount = 0;

// if (amount > 100) {
//   discount = amount * 0.05;
// }

// var finalPrice = amount + tax - discount;

// console.log(
//   `Subtotal: $${amount}, Tax: $${tax}, Discount: $${discount}, Final: $${finalPrice}`,
// );

// ---------------------------------------------------------

// 17. ATM Simulator

// var balance = 1000;
// var operation = Number(
//   window.prompt("Enter operation: 1 Balance, 2 Withdraw, 3 Deposit"),
// );
// var amount;

// switch (operation) {
//   case 1:
//     console.log("Your balance is: " + "$" + balance);
//     break;
//   case 2:
//     amount = Number(window.prompt("Enter amount"));
//     if (amount > 0 && amount <= balance) {
//       balance = balance - amount;
//       console.log("Withdraw successful. Balance: " + "$" + balance);
//     } else {
//       console.log("Invalid amount or insufficient balance");
//     }
//     break;
//   case 3:
//     amount = Number(window.prompt("Enter amount"));
//     if (amount > 0) {
//       balance = balance + amount;
//       console.log("Deposit successful. Balance: " + "$" + balance);
//     } else {
//       console.log("Invalid amount");
//     }
//     break;
//   default:
//     console.log("Invalid operation");
// }

// ---------------------------------------------------------

// 18. FizzBuzz

// for (var i = 1; i <= 100; i++) {
//   if (i % 3 === 0 && i % 5 === 0) {
//     console.log("FizzBuzz");
//   } else if (i % 3 === 0) {
//     console.log("Fizz");
//   } else if (i % 5 === 0) {
//     console.log("Buzz");
//   } else {
//     console.log(i);
//   }
// }
