// 1-Ask user for their name and age, then display a personalized message using console.log()

// var name= window.prompt("Enter your name");
// var age = Number(window.prompt("Enter your age"));

// var yearOfBirth= 2026 - age ;

// console.log("Hello "+ name +"! you are " + age + " years old and you were born around " + yearOfBirth);


// 2- Currency converter: get amount in EGP, convert to USD, EUR, GBP. USD=47.22, EUR=54.35, GBP=61.95

// var amount=Number(window.prompt("Enter the amount"));

// var usd = amount / 47.22;
// var eur = amount / 54.35;
// var gbp = amount / 61.95;
// "1000 EGP = $21.18 USD, €18.40 EUR, £16.14 GBP"
// console.log(amount + "EGP" + " = $"+ usd + "USD, €"
//     + eur + "EUR, £" + gbp +"GBP"
// );


// 3-Get a number from user, check if it's even or odd, display result

// var num = Number(window.prompt("Enter a number"));

// if(num%2==0){
//     console.log(num + " is an even number");

// } else{
//     console.log(num + " is an odd number");

// }


// 4- Declare a variable hour and assign it a number between 0 and 23. Use an if-else if-else statement to log "Good morning!" (0-11), "Good
// afternoon!" (12-17), or "Good evening!" (18-23)

// var hour = Number(window.prompt("Enter a hour"));

// if(hour>=0 && hour<=11){
//     console.log("Good Morning!");

// } else if (hour>=12 && hour<=17){
//     console.log("Good afternoon!");

// }else if (hour>=18 && hour<=23){
//     console.log("Good evening!");
// } else{
//     console.log("Invalid hour");

// }


// 5-Ask for three subject scores, calculate average and display pass/fail status (pass >= 50)

// var score1 = Number(window.prompt("Enter your score1"));
// var score2 = Number(window.prompt("Enter your score2"));
// var score3 = Number(window.prompt("Enter your score3"));

// var total = score1+ score2 + score3;
// var avg =(total/300)*100;

// if(avg>=50){
//     console.log("Average:  "+ avg +"%  ,  Status: Pass"  );

// }else{
//     console.log("Average:  "+ avg +"%  ,  Status: Fail"  );

// }


// 6-Get two numbers and an operator (+,-,*,/), perform calculation and display result

// var num1 = Number(window.prompt("Enter a num1"));
// var num2 = Number(window.prompt("Enter a num2"));
// var opr = window.prompt("Enter an operator (+,-,*,/)")

// var sum = num1 + num2;
// var sub = num1 - num2;
// var multi = num1 * num2;
// var divi = num1 / num2;


// switch (opr) {
//     case "+":
//         console.log(num1 + "+" + num2 + "=" + sum);
//         break;

//     case "-":
//         console.log(num1 + "-" + num2 + "=" + sub);
//         break;

//     case "*":
//         console.log(num1 + "*" + num2 + "=" + multi);
//         break;
//     case "/":
//         console.log(num1 + "/" + num2 + "=" + divi);
//         break;

//     default:
//         console.log("Invalid Operator");

//         break;
// }

// 7-Get a number, print its multiplication table from 1 to 10 with formatting

// var num = Number(window.prompt("Enter a number"));

// for(i=1 ; i<=10; i++){
// console.log(num +"*" + i +"=" + num*i);

// }

// 8-Use a for loop to print even numbers from 2 to 10

// for(i=2; i<=10;i++){
//     if(i%2==0){
//         console.log(i)
//     }
// }

// 9-Use a for loop to calculate the factorial of 5 (5*4*3*2*1). Log the final result, not the intermediate steps

// var factorial = 1;

// for (i = 5; i >= 1; i--) {
//     factorial *= i;
// }

// console.log(factorial);


// 10-Use a while loop to find the smallest integer n such that n * n is greater than 50. Log n

// var n=1;

// while(n*n<=50){
//     n++;
// }

//  console.log(n);

// 11-Get two numbers from user, swap their values without using a third variable, display them after swapping

// var num1 = Number(window.prompt("Enter a num1"));
// var num2 = Number(window.prompt("Enter a num2"));

// console.log("After Swapping: num1= " + num2 + "  num2= " + num1 );


// 12-Get user age and ticket status, determine if can enter movie (age >= 18 OR hasTicket)


// var age = Number(window.prompt("Enter your age"));
// var ticket = window.prompt("Do you have a ticket? (yes or no) ")

// if(age>=18 || ticket==="yes"){
// console.log("Access granted: true");
// }else{
//     console.log("Access granted: false");

// }

// 13-Get three numbers, find and display the largest using nested if statements

// var num1 = Number(window.prompt("Enter the first number"));
// var num2 = Number(window.prompt("Enter the second number"));
// var num3 = Number(window.prompt("Enter the third number"));

// if(num1>num2 && num1>num3){
//     console.log("Largest number is: " + num1);

// } else if(num2>num1 && num2>num3){
//     console.log("Largest number is: " + num2);

// }else {
//     console.log("Largest number is: " + num3);

// }

// 14-Ask for hours worked and hourly rate, calculate salary with overtime (>40 hrs = 1.5x rate)

// var workedHoures = Number(window.prompt("Enter your worked hours"));
// var rate = Number(window.prompt("Enter your hourly rate"));


// if (workedHoures > 40) {
//     var regular = 40 * rate
//     var overtime =(workedHoures-40) * rate * 1.5
//     var total = regular + overtime
// } else {
//     var regular = workedHoures * rate
//     var overtime = 0
//     var total = regular
// }

// console.log("Regular: " + regular + ", Overtime: " + overtime + ", Total: " + total );

// 15-BMI Calculator: get weight(kg) and height(m), calculate BMI, categorize. Categories: Underweight(<18.5), Normal(18.5-24.9), Overweight(25-
// 29.9), Obese(30+)


// var weight = Number(window.prompt("Enter your weight(kg)"));
// var height = Number(window.prompt("Enter your height(m)"));

// var bmi= weight/(height**2);

// if(bmi<18.5){
//     console.log("BMI: "+ bmi + "- underweight");

// }else if (bmi>18.5 && bmi<24.9){
//     console.log("BMI: "+ bmi + "- normalweight");

// }else if (bmi>25 && bmi<29.9){
//     console.log("BMI: "+ bmi + "- overweight");

// }else{
//     console.log("BMI: "+ bmi + "- obese");

// }


// 16-Get purchase amount, calculate tax (10%), discount if > $100 (5% off), final price

// var purchaseAmount = Number(window.prompt("Enter a purchase amount"));

// var tax =purchaseAmount*0.1;
// var total= purchaseAmount + tax;

// if(purchaseAmount>100){
//     var discount = total* 0.05;
//     var finalAmount= total - discount;
// }else{    
//     var discount = 0;
//     var finalAmount= total;
// }

// console.log("Subtotal: " + purchaseAmount + ", Tax:" + tax + ", Discount: " + discount + ", Final: " + finalAmount);


// 17-Create a simple ATM: get operation (1:Balance, 2:Withdraw, 3:Deposit) and amount, process it

// var operation = window.prompt("Enter (1:Balance, 2:Withdraw, 3:Deposit) ");
// var amount = Number(window.prompt("Enter an amount"));
// var currentBalance = Number(window.prompt("Enter your current balance"));


// switch (operation) {
//     case "1":
//         console.log("Your balance is: $ " + currentBalance);
//         break;

//     case "2":
//         console.log("Withdrew " + amount + "New balance: " + (currentBalance - amount));
//         break;

//     case "3":
//         console.log("Deposited " + amount + "New balance: " + (currentBalance + amount));
//         break;
//     default:
//         console.log("Invalid operation");
        
//         break;
// }

// 18-Print numbers 1-100, but for multiples of 3 print 'Fizz', for 5 print 'Buzz', for both print 'FizzBuzz'

// for(i=1; i<=100 ; i++){
//     if(i%3==0 && i%5==0){
//         console.log("FizzBuzz");
      
//     }else if(i%3==0){
//         console.log("Fizz");
        
//     } else if( i%5==0){
//         console.log("Buzz");
        
//     }else{
//         console.log(i);
        
//     }
// }


// 19-The Left Triangular Star Pattern involves printing a series of stars in a left-aligned triangular shape. As you progress through the pattern, the
// number of stars per line increases incrementally, forming a triangular structure.

// for (var i = 1; i <= 5; i++) {

//     var stars = "";

//     for (var j = 1; j <= i; j++) {
//         stars += "*";
//     }

//     console.log(stars);
// }

// 20-Get a number from the user and add up all of its digits.
// Use a loop to take the digits one by one, convert each to a number, keep a running total, then display the sum.

// var num = window.prompt("Enter a number");
// var sum = 0;

// for (var i = 0; i < num.length; i++) {
//     sum += Number(num[i]);
// }

// console.log("Sum of digits: " + sum);

