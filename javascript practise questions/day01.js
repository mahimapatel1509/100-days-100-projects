// Part A — Basic problems 

 //01 Write a program to check whether a number is positive, negative, or zero. 

//  let number = prompt("Enter a number:");

//  if(number > 0){
//     alert("The number is positive.");
//  }else if(number < 0){
//     alert("The number is negative.");
//  }else{
//     alert("The number is zero.");
//  }

//  02 Check whether a number is even or odd. 

// let num = prompt("Enter a number:");

// if(num % 2 === 0){
//     alert("The number is even.");
// }else{
//     alert("The number is odd.");
// }

// 03 Find the largest of three numbers. 

// let num1 = prompt("Enter the first number:");
// let num2 = prompt("Enter the second number:");
// let num3 = prompt("Enter the third number:");

// if(num1 >= num2 && num1 >= num3){
//     alert(num1 + " is the largest number.");
// }else if(num2 >= num1 && num2 >= num3){
//     alert(num2 + " is the largest number.");
// }else{
//     alert(num3 + " is the largest number.");
// }

// 04 Swap two numbers without using a third variable.

// let num1 = 20;
// let num2 = 50;

// [num1, num2] = [num2, num1];
// console.log(num1, num2);

// 05 Calculate the sum of all numbers from 1 to n.

// let n = prompt("Enter a number:");
// let sum = 0;
// for(let i = 0; i <= n; i++){
//     sum += i;
    
// }
// console.log("the sum of n nums is", sum);

// 06 Find the factorial of a number. 

// let num = prompt("Enter a number:");
// let fact = 1;
// for(let i = 1; i <= num; i++){
//     fact *= i;
// }
// console.log("The factorial of", num, "is", fact);

// 07 Print the multiplication table of a given number. 

// let num = prompt("Enter a number:");
// for(let i = 1; i <= 10; i++){
//     console.log(num + " x " + i + " = " + (num * i));
// }


// 08 Count how many digits are present in a number. 

let num = prompt("Enter a number:");
let count = 0;
while(num != 0){
    num = Math.floor(num / 10);
    count++;
}
console.log("The number of digits is", count);