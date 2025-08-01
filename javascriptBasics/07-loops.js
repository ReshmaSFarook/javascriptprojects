const names = ['Alice', 'Bob', 'Charlie', 'Diana'];
for(let i=0;i<names.length;i++) {
    console.log(names[i]);
}
const numbers = [1, 2, 3, 4, 5];
for(let i=0;i<numbers.length;i++) {
    console.log(numbers[i]*3);
}

let password = "tomorrow";
let guess = "";

while(password!== guess){
    guess=prompt("Enter your guess for the password:");
}
alert("You guessed the password!");

let factorial = 1;
let number = 5;
let originalNumber = number; // Store the original number for output
do{
    factorial = factorial*number;
    number--;
}while(number>0);
console.log(originalNumber+" Factorial is: " + factorial); // Output: Factorial is: 120