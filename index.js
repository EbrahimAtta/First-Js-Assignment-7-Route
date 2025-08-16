// function printnum(){
// let num=document.getElementById("demo").value
// document.getElementById("result").innerText="the number:"+ num
// }

// function checknum(){
// let num=document.getElementById("demo").value
// if(num%3==0&&num%4==0){
// document.getElementById("result").innerText=num+"output yes." 
// }
// else
//    document.getElementById("result").innerText=num+"output no."  

// }
// function maxnum(){
//     let num1=document.getElementById("demo").value
//     let num2=document.getElementById("y").value
//     if(num1>num2){
//         document.getElementById("result").innerHTML=num1 
//     }
// else if(num2>num1){
//    document.getElementById("result").innerHTML=num2  
// }
// else
//     document.getElementById("result").innerText=num2  
// }

// function statenum(){
//     let num=document.getElementById("demo").value
//     if(num>0){
//         document.getElementById("result").innerText=num+"output positive." 
//     }
//     else if(num<0)
//         document.getElementById("result").innerText=num+"output negative."  
// else if(num==0)
//     document.getElementById("result").innerText=num+"output zero."
// else
//     document.getElementById("result").innerText=num+"output invalid num."
// }

// function max_minnum(){
// let num1=document.getElementById("demo").value
// let num2=document.getElementById("y").value
// let num3=document.getElementById("x").value
// if(num1>num2&&num1>num3&&num2>num3){
// document.getElementById("result").innerHTML="max num = "+num1 
// document.getElementById("result").innerHTML="min num = "+num3 
// }
// else if(num1>num2&&num1>num3&&num3>num2){
//    document.getElementById("result").innerHTML="max num = "+ num1  
//    document.getElementById("result").innerHTML="min num = "+ num2  
// }
// else if(num2>num1&&num2>num3&&num3>num1){
//    document.getElementById("result").innerHTML="min num = "+ num1  
//    document.getElementById("result").innerHTML="max num = "+ num2  
// }
// else if(num2>num1&&num2>num3&&num1>num3){
//    document.getElementById("result").innerHTML="max num = "+ num2  
//    document.getElementById("result").innerHTML="min num = "+ num3  
// }
// else if(num3>num1&&num3>num3&&num1>num2){
//    document.getElementById("result").innerHTML="max num = "+ num3  
//    document.getElementById("result").innerHTML="min num = "+ num2  
// }
// else if(num3>num2&&num3>num1&&num1<num2){
//    document.getElementById("result").innerHTML="max num = "+ num3  
//    document.getElementById("result").innerHTML="min num = "+ num1  
// }

// else
//     document.getElementById("result").innerText="the number is equel" + num1
// }

// function even_oddnum(){
//     let num=document.getElementById("demo").value
//     if(num%2==0){
//     document.getElementById("result").innerText="number is even"+ num 
//     }
//     else if(num%2!=0)
//        document.getElementById("result").innerText="number is odd"+ num  
//     else 
//         document.getElementById("result").innerText="number is zero"  
        
//     }

// 7-Write a program that take character from user then if it is vowel chars (a,e,I,o,u) 
//     then print vowel otherwise print consonant
// let char1 = prompt("Enter a character:").toLowerCase();
// if ("aeiou".includes(char1)) {
//     alert("Vowel");
// } else {
//     alert("Consonant");
// }

// 8- Write a program that allows user to insert integer then print all numbers between 1 to 
// that’s number 
// let num = parseInt(prompt("Enter an integer:"))
// for (let i = 1; i <= num; i++) {
//     console.log(i);
// }
// 9- Write a program that allows user to insert integer then print a multiplication table up to 12. 
// let num = parseInt(prompt("Enter an integer:"))
// for (let i = 1; i <= 12; i++) {
//     console.log(`${num} x ${i}`)
// }
// 10-Write a program that allows to user to insert number then print all even numbers 
// between 1 to this number 
// let num = parseInt(prompt("Enter a number:"));
// for (let i = 2; i <= num; i += 2)
//      console.log(i);

// 11-Write a program that take two integers then print the power.
// let base = parseInt(prompt("Enter base:"))
// let exp = parseInt(prompt("Enter exponent:"))
// let result = Math.pow(base, exp);
// console.log(result);


// 12- Write a program to enter marks of five subjects and calculate total, average and 
// percentage.
// let s1 = parseFloat(prompt("Enter marks of subject 1:"));
// let s2 = parseFloat(prompt("Enter marks of subject 2:"));
// let s3 = parseFloat(prompt("Enter marks of subject 3:"));
// let s4 = parseFloat(prompt("Enter marks of subject 4:"));
// let s5 = parseFloat(prompt("Enter marks of subject 5:"));

// let total = s1 + s2 + s3 + s4 + s5;
// let average = total / 5;
// let percentage = (total / 500) * 100; //لو الماده =100 درجه 
// console.log("Total Marks: " + total);
// console.log("Average Marks: " + average);
// console.log("Percentage: " + percentage + "%");

// 13-Write a program to input month number and print number of days in that 
// month. 
// let month = parseInt(prompt("Enter month number (1-12):"));
// let days;
// if (month === 1 || month === 3 || month === 5 || month === 7 || month === 8 || month === 10 || month === 12) {
//     days = 31;
// } else if (month === 4 || month === 6 || month === 9 || month === 11) {
//     days = 30;
// } else if (month === 2) {
//     days = 28; 
// } else {
//     console.log("Invalid month number");
// }
// if (days) {
//     console.log("Days in Month: " + days);
// }

// 14- Write a program to input marks of five subjects 
// Physics, Chemistry, Biology, Mathematics and Computer , Find percentage and grade  

// Percentage >= 90%: Grad A 
// Percentage >= 80%: Grad B 
// Percentage >= 70%: Grad C 
// Percentage >= 60%: Grad D 
// Percentage >= 40%: Grad E 
// Percentage < 40%: Grad F

// let phy = parseFloat(prompt("Enter Physics marks:"));
// let chem = parseFloat(prompt("Enter Chemistry marks:"));
// let bio = parseFloat(prompt("Enter Biology marks:"));
// let math = parseFloat(prompt("Enter Mathematics marks:"));
// let comp = parseFloat(prompt("Enter Computer marks:"));

// let total = phy + chem + bio + math + comp;
// let percentage = (total / 500) * 100;

// let grade;
// if (percentage >= 90) {
//     grade = "A";
// } else if (percentage >= 80) {
//     grade = "B";
// } else if (percentage >= 70) {
//     grade = "C";
// } else if (percentage >= 60) {
//     grade = "D";
// } else if (percentage >= 40) {
//     grade = "E";
// } else {
//     grade = "F";
// }
// console.log("Percentage: " + percentage + "%");
// console.log("grade: " + grade);


// question switch case
// 15- Write a program to print total number of days in month  

// 16- Write a program to check whether an alphabet is vowel or consonant  
 
// 17- Write a program to find maximum between two numbers  
 
// 18- Write a program to check whether a number is even or odd  
 
// 19- Write a program to check whether a number is positive or negative or zero  
 
// 20- Write a program to create Simple Calculator  
// 15-
// let month = parseInt(prompt("Enter month number (1-12):"));
// let days;

// switch (month) {
//     case 1: case 3: case 5: case 7: case 8: case 10: case 12:
//         days = 31;
//         break;
//     case 4: case 6: case 9: case 11:
//         days = 30;
//         break;
//     case 2:
//         days = 28; 
//         break;
//     default:
//         console.log("Invalid month number!");
// }

// if (days !== undefined) {
//     console.log("Total days: " + days);
// }
// 16-

// let ch = prompt("Enter a single alphabet:").toLowerCase();

// switch (ch) {
//     case "a":
//     case "e":
//     case "i":
//     case "o":
//     case "u":
//         console.log("Vowel");
//         break;
//     default:
//         console.log("Consonant");
// }
// 17-
// let num1 = parseFloat(prompt("Enter first number:"));
// let num2 = parseFloat(prompt("Enter second number:"));

// switch (true) {
//     case (num1 > num2):
//         console.log("Maximum is: " + num1);
//         break;
//     case (num2 > num1):
//         console.log("Maximum is: " + num2);
//         break;
//     default:
//         console.log("Both numbers are equal.");
// }
// 18-
// let num = parseInt(prompt("Enter a number:"));

// switch (num % 2) {
//     case 0:
//         console.log("Even");
//         break;
//     default:
//         console.log("Odd");
// }
// 19-
// let n = parseFloat(prompt("Enter a number:"));

// switch (true) {
//     case (n > 0):
//         console.log("Positive");
//         break;
//     case (n < 0):
//         console.log("Negative");
//         break;
//     default:
//         console.log("Zero");
// }

// 20-
// let numA = parseFloat(prompt("Enter first number:"));
// let operator = prompt("Enter operator (+, -, *, /):");
// let numB = parseFloat(prompt("Enter second number:"));
// let result;

// switch (operator) {
//     case "+":
//         result = numA + numB;
//         break;
//     case "-":
//         result = numA - numB;
//         break;
//     case "*":
//         result = numA * numB;
//         break;
//     case "/":
//         if (numB !== 0) {
//             result = numA / numB;
//         } else {
//             console.log("Error: Division by zero!");
//         }
//         break;
//     default:
//         console.log("Invalid operator!");
// }

// if (result !== undefined) {
//     console.log("Result: " + result);
// }





