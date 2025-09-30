// 1
// var num = prompt('enter your number');
// window.prompt( console.log ( num ) );

// ===============================================

// 2
// var number = prompt("enter your number");
// if (number % 3==0 && number % 4==0) {
//   console.log("true");
// }
// else{
// console.log("false");
// }

// ================================================

// 3
// var num1 = prompt('enter the first number');
// var num2 =  prompt('enter the second number');

// if(num1>num2){
//     console.log( 'the biger number is' + num1);
// }
//     else if(num2>num1)
//     {
//         console.log('the biger number is' + num2);
//     }
//     else
//     {
//         console.log('tow number is equal');
//     }

// ==================================================

// 4
// var num = prompt('enter the integer number');
// if (num<0){
//  console.log('the number is negative')
// }
// else{
//     console.log('the number is positive')
// }

// ===================================================

// 5
// var num1 =prompt('enter the first number');
// var num2 =prompt('enter the second number');
// var num3 =prompt('enter the third number');
// var maxNum , minNum;
// if (num1 >= num2 && num1 >= num3) {
//   maxNum = num1;
// } else if (num2 >= num1 && num2 >= num3) {
//   maxNum = num2;
// } else {
//   maxNum = num3;
// }

// if (num1 <= num2 && num1 <= num3) {
//   minNum = num1;
// } else if (num2 <= num1 && num2 <= num3) {
//   minNum = num2;
// } else {
//   minNum = num3;
// }

// console.log("the big num  = " + maxNum);
// console.log(" the min num = " + minNum);

// ======================================================

// 6
// var x = prompt("Enter a number:");
// if (x % 2 == 0) {
//     console.log("even");
// } else {
//     console.log("odd");
// }

// ===========================================================

// 8
// var letter = prompt("enter the letter");

// switch (letter) {
//   case "a":
//   case "i":
//   case "o":
//   case "u":
//   case "e":
//     console.log("viwel");
//     break;
//   default:
//     console.log("constant");
// }

// =================================================================

// 9
// var i;
// for( i=1; i<=5; i++ ){
//     console.log(i);
// }

// ==================================================================

// 10
// var num = prompt('enter the integer number')
// for(var x=1; x<=12; x++ ){
//     console.log(num*x);
// }

// ===================================================================

// 11
// var num = prompt("enter your number");
// for (var x = 2; x <= num; x += 2) {
//   console.log(x);
// }

// ===================================================================

// 12
// var num1 = prompt('enter the first number');
// var num2 = prompt ('enter the second number');
// var result = 1 ;
// for( x=1; x<=num2; x++ ){
//     result*=num1;
// }
// console.log(result);

// =====================================================================

// 12
// var total = 0;
// for (var i = 1; i <= 5; i++) {
//   var mark = (prompt("enter the mark" + i + ":"));
//   total += mark;
// }
// var average = total / 5;
// var percentage = (total / 500) * 100;
// console.log("Total Marks = " + total +
//       "\nAverage Marks = " + average +
//       "\nPercentage = " + Math.round(percentage));

// ========================================================================

// 13
// var month = prompt("enter the number of month (1-12):");
// var days = 0;
// for (var i = 1; i <= 12; i++) {
//   if (month == i) {
//     if (i == 1 || i == 3 || i == 5 || i == 7 || i == 8 || i == 10 || i == 12) {
//       days = 30;
//     } else if (i == 4 || i == 6 || i == 9 || i == 11) {
//       days = 30;
//     } else if (i == 2) {
//       days = 28;
//     }
//   }
// }

// if (days > 0) {
//   console.log("days in the month:", days);
// } else {
//   console.log(" the number of month is false ");
// }

// =======================================================================

// 14
// var physics = Number (prompt("Enter Physics marks:"));
// var chemistry = Number (prompt("Enter Chemistry marks:"));
// var biology = Number (prompt("Enter Biology marks:"));
// var math = Number (prompt("Enter Mathematics marks:"));
// var computer = Number (prompt("Enter Computer marks:"));

// var total = physics + chemistry + biology + math + computer;
// var percentage = (total / 500) * 100;

// var grade;

// switch (true) {
//   case percentage >= 90:
//     grade = "A";
//     break;
//   case percentage >= 80:
//     grade = "B";
//     break;
//   case percentage >= 70:
//     grade = "C";
//     break;
//   case percentage >= 60:
//     grade = "D";
//     break;
//   case percentage >= 40:
//     grade = "E";
//     break;
//   default:
//     grade = "F";
// }

// console.log("Percentage = " + percentage.toFixed(2) + "%\nGrade = " + grade);

// =================================================================================

// 15
// var month = Number( prompt(" enter the number of month "))
// switch (month) {
//   case 1:
//   case 3:
//   case 5:
//   case 7:
//   case 8:
//   case 10:
//   case 12:
//     console.log("number of day in the momth : 31 days");
//     break;

//   case 4:
//   case 6:
//   case 9:
//   case 11:
//     console.log("number of day in the momth : 30 days");
//     break;

//   case 2:
//     console.log(" number of day in the momth : 29 days ");
//     break;

//   default:
//     console.log(" invalid month ");
//     break;
// }

// =======================================================================

// 16
// var char = prompt(" enter the char ");

// switch (char) {
//   case "a":
//   case "e":
//   case "i":
//   case "o":
//   case "u":
//     console.log("Vowel");
//     break;

//   default:
//     console.log("Consonant");
//     break;
// }

// ================================================================================

// 17
// var num1 = Number(prompt("Enter the first number: "));
// var num2 = Number(prompt("Enter the second number: "));

// switch (true) {
//   case (num1 > num2):
//     console.log("The maximum number is: " + num1);
//     break;

//   case (num2 > num1):
//     console.log("The maximum number is: " + num2);
//     break;

//   default:
//     console.log("Both numbers are equal.");
//     break;
// }

// ==================================================================================

// 18
// var num = Number(prompt("Enter a number: "));

// switch ( true ) {
//   case num % 2==0:
//     console.log(num + " is Even.");
//     break;

//   case num % 2==1: // لو المستخدم دخل رقم سالب
//     console.log(num + " is Odd.");
//     break;

//   default:
//     console.log("Invalid input.");
//     break;
// }

// ================================================================================

// 19
// var num = Number(prompt("Enter a number: "));

// switch (true) {
//   case (num > 0):
//     console.log(num + " is Positive.");
//     break;

//   case (num < 0):
//     console.log(num + " is Negative.");
//     break;

//   case (num == 0):
//     console.log("The number is Zero.");
//     break;

//   default:
//     console.log("Invalid input.");
//     break;
// }

// ================================================================

// 20
// var num1 = Number(prompt("enter the first number"));
// var operator = prompt("enter the operator");
// var num2 = Number(prompt("enter the second number"));

// switch (operator) {
//   case "+":
//     console.log(num1 + "+" + num2 + "=" + (num1 + num2));
//     break;

//   case "*":
//     console.log(num1 + "*" + num2 + "=" + num1 * num2);
//     break;
//   case "-":
//     console.log(num1 + "-" + num2 + "=" + (num1 - num2));
//     break;
//   case "/":
//     console.log(num1 + "/" + num2 + "=" + num1 / num2);
//     break;
//   default:
//     console.log("invalid operator");
//     break;
// }
