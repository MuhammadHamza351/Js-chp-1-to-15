// Assignments Ch:1 TO 15

// Chapter 1
// alert("Welcome to website")
//  alert("Error! Please enter a correct Password")
//  alert("Welcome to Js Land\nHappy coding")
//  alert("Welcome to Js Land")
//  alert("Happy Coding")

//  Chapter 2
// var username = "Hamza"
// var myName=  "Muhammad Hamza"
// var message;
// message = "Hello World";
// alert(message);

// var studentName = "Jhone Doe"
// var studentAge = "15 years old"
// var studentCourse = "Certified Mobile Application and Web Development"

// alert(studentName);
// alert(studentAge);
// alert(studentCourse);

// var pizz = "Pizza\nPizz\nPiz\nPi\nP"
// alert(pizz)

// var email = "hamzashaikh41241@gmail.com"
// alert("My email is" +email)

// var book = "A smarter way to \n learn java script"
// alert("I am trying to learn Java Script From" +book)

// var display= "Yeah I can write HTMLScript through Js"
// document.writeln(display +"<br>")

// let design ="▬▬▬▬▬▬▬▬▬ஜ۩۞۩ஜ▬▬▬▬▬▬▬▬▬" 
// alert(design)

// // Chapter 3

// var age = prompt("Enter your age:");
// alert("I am " + age + " years old");

// var visitCount = prompt("Enter number of times you have visited this site:");
// document.writeln("You have visited this site " + visitCount + " times");
// alert("You have visited this site " + visitCount + " times");


// var birthYear = prompt("Enter your birth year:");
// document.writeln("My birth year is " + birthYear + "<br>")
// document.writeln("Data type of my declared variable is " + typeof(birthYear))
// alert("Your birth year is " + birthYear)

// Chapter 4

// let a = 1, b = 2, c = 3;

// let name = "Alice";
// const age = 25;
// var $price = 100;
// let _count = 0;
// let user123 = "Bob";
// let 123name = "Alice";    
// let var = 10;              
// let user-name = "Bob";     
// let let = "something";     
// let my name = "Charlie";   

// document.writeln("<h1>Rules for naming JS variables</h1>")
// document.writeln("<p>Variable names can only contain letters, numbers, $ and _.<br>For example: <code>$my_1stVariable</code></p>");
// document.writeln("<p>Variables must begin with a letter, $ or _.<br>For example: <code>$name</code>, <code>_name</code> or <code>name</code></p>");
// document.writeln("<p>Variable names are case sensitive.</p>")
// document.writeln("<p>Variable names should not be JavaScript keywords.</p>")

// chapter 5

// var a = +prompt("Enter first number:");
// var b = +prompt("Enter second number:");
// var sum = a + b;
// document.writeln("Sum of "+ a +" and "+ b +" is = " + sum);

// var a = +prompt("Enter first number:");
// var b = +prompt("Enter second number:");
// var sub = a - b;
// document.writeln("Sub of "+ a +" and "+ b +" is = " + sub);

// var a = +prompt("Enter first number:");
// var b = +prompt("Enter second number:");
// var mul = a * b;
// document.writeln("Multiplication of "+ a +" and "+ b +" is = " + mul);

// var a = +prompt("Enter first number:");
// var b = +prompt("Enter second number:");
// var viv = a / b;
// document.writeln("DIVISION  of "+ a +" and "+ b +" is = " + viv);

// var a = +prompt("Enter first number:");
// var b = +prompt("Enter second number:");
// var mod = a % b;
// document.writeln("Remainder after division of "+ a +" and "+ b +" is = " + mod);

// var ticketPrice = 600;
// var totalCost = ticketPrice * 5;
// document.writeln("Cost of 5 tickets is = " + totalCost);

// var number = prompt("Enter a number:")
// var i = 1;
//   document.writeln(number + " x " + i + " = " + (number * i) + "<br>")
//   i = 2;
//   document.writeln(number + " x " + i + " = " + (number * i) + "<br>")
//   i = 3;
//   document.writeln(number + " x " + i + " = " + (number * i) + "<br>")
//   i = 4;
//   document.writeln(number + " x " + i + " = " + (number * i) + "<br>")
//   i = 5;
//   document.writeln(number + " x " + i + " = " + (number * i) + "<br>");
//   i = 6;
//   document.writeln(number + " x " + i + " = " + (number * i) + "<br>");
//   i = 7;
//   document.writeln(number + " x " + i + " = " + (number * i) + "<br>");
//   i = 8;
//   document.writeln(number + " x " + i + " = " + (number * i) + "<br>");
//   i = 9;
//   document.writeln(number + " x " + i + " = " + (number * i) + "<br>");
//   i = 10;
//   document.writeln(number + " x " + i + " = " + (number * i) + "<br>");

//   var celsius = +prompt("Enter a temperatue in celcius");
//   var fahrenheit = (celsius * 9 / 5) + 32;
//   document.writeln(celsius + "°C is " + fahrenheit + "°F<br>")

//   var fahrenheit2 = +prompt("Enter a temperature in fahrenheit")
//   var celsius2 = (fahrenheit2 - 32) * 5 / 9;
//   document.writeln(fahrenheit2 + "°F is " + celsius2 + "°C");

//   var item1= +prompt("Price of item 1")
//   var quantity1= +prompt("Quantity of item 1")
//   var item2= +prompt("Price of item 2")
//   var quantity2= +prompt("Quantity of item 2")
//   var shipping = 100

// document.writeln("Price of item 1 is" + item1 + "<br>" )
// document.writeln("quantity of item 1 is" + quantity1 + "<br>" )
// document.writeln("Price of item 2 is" + item2 + "<br>" )
// document.writeln("quantity of item 2 is" + quantity2 + "<br>" )
// var cost = (item1*quantity1)+(item2*quantity2)+shipping
// document.writeln("total cost of your order is " +cost)


// var x = 2; 
// var result = ((x + 5) * 10) / 2;
// document.writeln("The result is:", result)


// var currentYear = +prompt("Enter the current year:")
// var birthYear = +prompt("Enter your birth year:")
// var age = currentYear-birthYear
// document.writeln("Current Year is" + currentYear +"<br>")
// document.writeln("Birth Year is" + birthYear +"<br>")
// document.writeln("Your age is " + age + " years old.")


// var radius = +prompt("Enter the radius of the circle:");
// var pi = 3.142;
// var circumference = (2 * pi)* radius;
// var area = pi * radius * radius;
// document.writeln("The circumference is " + circumference + "<br>");
// document.writeln("The area is " + area);


// var snack = prompt("Enter your favorite snack:");
// var currentAge = +prompt("Enter your current age:");
// var maxAge = +prompt("Enter your expected maximum age:");
// var amountPerDay = +prompt("Enter how many you eat per day:")

// var totalNeeded = (maxAge - currentAge) * 365 * amountPerDay;

// document.writeln("You will need " + totalNeeded + " " + snack + " to last you until the ripe old age of " + maxAge + ".");


// chapter 6-9

// var a = 10;
// document.writeln("Result:<br>");
// document.writeln("The value of a is: " + a + "<br><br>");

// document.writeln("The value of ++a is: " + (++a) + "<br>");
// document.writeln("Now the value of a is: " + a + "<br><br>");

// document.writeln("The value of a++ is: " + (a++) + "<br>");
// document.writeln("Now the value of a is: " + a + "<br><br>");

// document.writeln("The value of --a is: " + (--a) + "<br>");
// document.writeln("Now the value of a is: " + a + "<br><br>");

// document.writeln("The value of a-- is: " + (a--) + "<br>");
// document.writeln("Now the value of a is: " + a + "<br>");

// var a = 2, b = 1;
// document.writeln("Initial values: a = " + a + ", b = " + b + "<br><br>");
// var result = --a - --b + ++b + b--;
            //   1 _ 0  2       
// document.writeln("After --a: a = " + a + "<br>");
// document.writeln("After --a - --b: a = " + a + ", b = " + b + "<br>");
// document.writeln("After ++b: b = " + b + "<br>");
// document.writeln("After b--: b (before decrement) = 1, b (after) = " + b + "<br><br>");

// document.writeln("Final values:<br>");
// document.writeln("a = " + a + "<br>");
// document.writeln("b = " + b + "<br>");
// document.writeln("result = " + result + "<br>");

// var userName = prompt("Enter your name:");
// document.writeln("Hello, " + userName + "! Welcome.");

// var number = prompt("Enter a number:")
// var i = 1;
//   document.writeln(number + " x " + i + " = " + (number * i) + "<br>")
//   i = 2;
//   document.writeln(number + " x " + i + " = " + (number * i) + "<br>")
//   i = 3;
//   document.writeln(number + " x " + i + " = " + (number * i) + "<br>")
//   i = 4;
//   document.writeln(number + " x " + i + " = " + (number * i) + "<br>")
//   i = 5;
//   document.writeln(number + " x " + i + " = " + (number * i) + "<br>");
//   i = 6;
//   document.writeln(number + " x " + i + " = " + (number * i) + "<br>");
//   i = 7;
//   document.writeln(number + " x " + i + " = " + (number * i) + "<br>");
//   i = 8;
//   document.writeln(number + " x " + i + " = " + (number * i) + "<br>");
//   i = 9;
//   document.writeln(number + " x " + i + " = " + (number * i) + "<br>");
//   i = 10;
//   document.writeln(number + " x " + i + " = " + (number * i) + "<br>");


// var obtMark1 = +prompt("Enter marks of maths")
// var obtMark2 = +prompt("Enter marks of English")
// var obtMark3 = +prompt("Enter marks of Urdu")
// var totalobt = obtMark1+obtMark2+obtMark3
// var total = 100
// var per1 = obtMark1/total*100
// var per2 = obtMark2/total*100
// var per3 = obtMark3/total*100
// var per = totalobt/300*100

// document.writeln(`<table border="1">
//         <tr><td>Subjects</td>
//             <td>Total</td>
//             <td>Obtained</td>
//             <td>Percentage</td>
//         </tr>
//         <tr> <td>Maths</td>
//         <td>100</td>
//         <td>${obtMark1}</td>
//         <td>${per1}</td>
//     </tr>
//         <tr> <td>English</td>
//         <td>100</td>
//            <td>${obtMark2}</td>
//            <td>${per2}</td>
//     </tr>
//         <tr> <td>Urdu</td>
//         <td>100</td>
//            <td>${obtMark3}</td>
//            <td>${per3}</td>
//     </tr>
//     <tr><td></td>
//     <td>300</td>
//     <td>${totalobt}</td>
//     <td>${per}</td></tr>
    
//     </table>`)

// chapter 9-12

// var city = prompt("Enter your city name:")
// if(city === "Karachi"){
//   document.writeln("Welcome to city of lights")
// }

// var gender = prompt("Enter your gender:")
// if(gender === "male"){
//   document.writeln("Good Morning Sir")
// }
// if(gender === "female"){
//   document.writeln("Good Morning Ma’am")
// }

// var signal = prompt("Enter traffic signal color:")
// if(signal === "Red"){
//   document.writeln("Must Stop")
// }
// if(signal === "Yellow"){
//   document.writeln("Ready to move")
// }
// if(signal === "Green"){
//   document.writeln("Move now")
// }

// var fuel = +prompt("Enter remaining fuel in liters:")
// if(fuel < 0.25){
//   alert("Please refill the fuel in your car")
// }

// var input = prompt("Enter a single character:");
// if (input.length !== 1) {
//   document.writeln("Please enter only ONE character.");
// } else {
//   // Check if it's a number
//   if (!isNaN(+input)) {
//     document.writeln("You entered a number.");
//   } 
//   else {
//     var ascii = input.charCodeAt(0);

//     if (ascii >= 65 && ascii <= 90) {
//       document.writeln("You entered an uppercase letter.");
//     } 
//     else if (ascii >= 97 && ascii <= 122) {
//       document.writeln("You entered a lowercase letter.");
//     } 
//     else {
//       document.writeln("You entered a special character or symbol.");
//     }
//   }
// }



// var num1 = +prompt("Enter the first integer:");
// var num2 = +prompt("Enter the second integer:");
// if(isNaN(num1) || isNaN(num2)){
//     alert("Enter only Number")
// }
// else if (num1 > num2) {
//   document.writeln("The larger number is: " + num1);
// } 
// else if (num2 > num1) {
//   document.writeln("The larger number is: " + num2);
// } 
// else {
//   document.writeln("Both numbers are equal: " + num1);
// }

// var num = +prompt("Enter a number:");
// if(isNaN(num)){
//     alert("Enter only Number")
// }
// else if (num > 0) {
//   document.writeln("The number is positive.");
// } 
// else if (num < 0) {
//   document.writeln("The number is negative.");
// } 
// else {
//   document.writeln("The number is zero.");
// }
// var char = prompt("Enter a single character:");
// if (char.length !== 1) {
//   document.writeln("Please enter only ONE character.");
// } 
// else {
//   var lowerChar = char.toLowerCase();

//   if (
//     lowerChar === "a" || 
//     lowerChar === "e" || 
//     lowerChar === "i" || 
//     lowerChar === "o" || 
//     lowerChar === "u"
//   ) {
//     document.writeln("True — it is a vowel.");
//   } 
//   else {
//     document.writeln("False — it is not a vowel.");
//   }
// }



// var correctPassword = "Sameed";
// var userPassword = prompt("Enter your password:");
// if (userPassword === correctPassword) {
//   document.writeln("Correct! The password you entered matches the original password.");
// } 
// else {
//   document.writeln("Incorrect password.");
// }

// This if/else statement does not work. Try to fix it: 
// var greeting; 
// var hour = 13; 
// if (hour < 18) { 
// greeting = "Good day"; 
// }
// else {
// greeting = "Good evening"; 
// }


// var hour = +prompt("Enter The Hour 0-23")
// if(isNaN(hour) || hour=='') {
//     alert("Please Enter Correct Time")
//  }
//  else if(hour>=0 && hour<12)
//  {
//     alert("Good Morning")
//  }
//  else if(hour>=12 && hour<17)
//  {
//     alert("Good Afternoon")
//  }
//  else if(hour>=18 && hour<=19)
//  {
//     alert("Good Evening")
//  }
// else if ((hour >= 20 && hour <= 23) || (hour >= 0 && hour <= 4)) {
//     alert("Good Night");
// }
//  else {
//     alert("Please enter a number between 0 and 23")
//  }

//  The End chapter 1 to 15