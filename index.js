//ex-1
// var name1 =  prompt("Enter your name:");
// var age =  prompt("Enter your age:");
// var birthYear = prompt("Enter your birth year:");
// var country =  prompt("Enter your country:");
// console.log(" name= " + name1  + ", age= " + age + ", country= " + country + ", console= "+ "Hello " + name1 + "! You are " + age + " years old and you were born around " + birthYear + " in " + country);
 //ex-2
// var egp = prompt("Enter amount in EGP:");
// egp = Number(egp);
// var usdRate = 47.22;
// var eurRate = 54.35;
// var gbpRate = 61.95;
// var usd = egp / usdRate;
// var eur = egp / eurRate;
// var gbp = egp / gbpRate;
// console.log(egp + " EGP = $" + usd.toFixed(2) + " USD, €" + eur.toFixed(2) +" EUR, £" + gbp.toFixed(2) + " GBP");
//ex-3
//  var i = prompt("Enter the number:");
//  if(i%2==0){
//      console.log(i+" is an even number");
//     }else{
//      console.log(i+" is an odd number");
//     }
//ex=-4
// var i = prompt("Enter the number of hours:");
// if(i>=0 && i<=11){
//     console.log("Good morning");
// }
// else if(i>=12 && i<=17){
//     console.log("Good afternoon");
// }
// else if(i>=18 && i<=23){
//     console.log("Good evening");
// }
//ex-5
//     var score1 = prompt("Enter the first score1:");
//     var score2 = prompt("Enter the second score2:");
//     var score3 = prompt("Enter the third score3:");
//     var average = (Number(score1) + Number(score2) + Number(score3)) / 3;
//     if(average>=50){
//         console.log("average: " + average.toFixed(2) + " pass ");
//     } else {
//         console.log("average: " + average.toFixed(2) + " fail ");
// }
//ex-6
// var num1 = prompt("Enter the first number:");
// var num2 = prompt("Enter the second number:");
//  var operator = prompt("Enter the operator (+, -, *, /):");
// var result;
//  switch(operator) {
//     case "+":
//      result = Number(num1) + Number(num2);
//         break;
//     case "-":
//         result = Number(num1) - Number(num2);
//         break;
//     case "*":
//         result = Number(num1) * Number(num2);
//         break;
//     case "/":
//         result = Number(num1) / Number(num2);
//         break;  
//  }
//  console.log( num1+operator+num2+" = "+result);
 //ex-7
//  var num1 = prompt("Enter the first number:");
//  for (var i = 1; i <= 10; i++) {
//     console.log(num1 + " * " + i + " = " + (num1 * i));
//  }
    //ex-8
    
    // for (var i = 2; i <= 10; i++) {
    //     if (i % 2 === 0) {
    //         console.log(i);
    //     }
    // }
    //ex-9
    // var N=1;
    // for (var i = 1; i <= 5; i++) {
    //   N *=i;  
    // }
    // console.log(N);
    //ex-10
    // var n=1;
    // while( n*n <=50){  
    //     n++; 
    // }
    // console.log(n);
//ex-11
// var num1=Number(prompt("Enter the first number:"));
// var num2=Number(prompt("Enter the second number:"));
// num1 =num1+ num2;
// num2 =num1- num2;
// num1 =num1- num2;

// console.log("After Swapping: num1=" + num1 + ", num2=" + num2);
// ex-12
// var age = prompt("Enter your age:");
// var ticket= prompt("Do you have a ticket? (yes/no):");
// if(age>=18 || ticket.toLocaleLowerCase() === "yes"){
//     console.log("Access granted: true");
    
// }else{
//     console.log("Access granted: false");
// }
//EX-13
// var a = Number(prompt("Enter the first number:"));
// var b = Number(prompt("Enter the second number:"));
// var c = Number(prompt("Enter the third number:")) ;
// var largest;    
// if(a >= b ){
//     if(a >= c){
//     largest = a;   
// }
// else {
//     largest = c;
//   }
// }
// else{
//     if(b >= c){
//         largest = b;    
//     }
//     else{
//     largest = c;
// }
// }
// console.log("The largest number is: " + largest);
// ex-14
// var hours = prompt("Enter the number of hours worked:");
// var rate = prompt("Enter the hourly rate:");
// var regular ;
// var overtimeRate = 0;
// if (hours > 40) {
//     regular = 40 * rate;
//     overtimeRate = (hours - 40) * rate * 1.5
// }
// else {
//   regular = hours * rate;
// }
// console.log("Regular: $" + regular + ", Overtime: $" + overtimeRate + ", Total: $" + (regular + overtimeRate));
// ex-15
// var weight = Number(prompt("Enter your weight in kilograms:"));
// var height = Number(prompt("Enter your height in meters:")) ;
// var BMi = weight / (height * height);
// var category;
// if (BMi < 18.5) {
//     category = "Underweight";
// }
// else if (BMi > 18.5 && BMi < 24.9) {
//     category = "Normal weight";
// }
// else if (BMi > 25 && BMi < 29.9) {
//     category = "Overweight";
// }
// else {
//     category = "Obese";
// }

// console.log("BMi: "+BMi.toFixed(2)+" - "+category);
// ex-16
// var amount = Number(prompt("Enter the amount:"));
// var tax = 10/100 * amount;
// var Discount = 5/100 * amount;
// var Final = amount + tax - Discount;
// if(amount > 100){
//     Discount = 5/100 * amount;
//    
// }
 
// console.log("subtotal:$"+amount.toFixed(2)+", Tax:$"+tax.toFixed(2)+", discount:$"+Discount.toFixed(2)+", final amount:$"+Final.toFixed(2));
// EX-17
// var currentBalance = Number(prompt("Enter your current balance:"));
// var  operation = prompt("Choose operation (1: Balance, 2: Withdraw, 3: Deposit):");
// switch (operation) {
//     case "1":
//         console.log("New balance: $" + currentBalance.toFixed(2));
//         break;
//     case "2":
//         var withdrawAmount = Number(prompt("Enter the amount to withdraw:"));
//         if (withdrawAmount <= currentBalance) {
//             currentBalance -= withdrawAmount;
//             console.log("Withdrawal: $" + withdrawAmount.toFixed(2) + "  , New balance: $" + currentBalance.toFixed(2));
//         } else {
//             console.log("Insufficient funds.");
//         }
//         break;
//     case "3":
//         var depositAmount = Number(prompt("Enter the amount to deposit:"));
//         currentBalance += depositAmount;
//         console.log("Deposit: $" + depositAmount.toFixed(2) + "  , New balance: $" + currentBalance.toFixed(2));
//         break;
//     default:
//         console.log("Invalid operation.");
// }
// ex-18
// for (var i = 1; i <= 100; i++) {
//         if(i%3==0 && i%5==0){
//         console.log(" FizzBuzz");
//     }
//     else if(i%3==0){
//         console.log( " Fizz");
//     }else if(i%5==0){
//         console.log(" Buzz");
//     }
//     else{
//         console.log(i);
//     }
// }
// ex-19
// var rows = Number(prompt("Enter number of rows:"));
// for (var i = 1; i <= rows; i++) {
//   var line = "";
//   for (var j = 1; j <= i; j++) {
//     line += "*";
//   }
//   console.log(line);
// }
// // ex-20
// var num1 =  prompt("Enter the first number:");
// var num1sum = 0;
// for(var i = 0; i < num1.length; i++){
//      num1sum += Number(num1[i]); 
// }
// console.log(" Sum of Digits: " +  num1sum);
