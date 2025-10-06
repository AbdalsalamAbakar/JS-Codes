 console.log('Welcome to my first js code!');
 //let declaration

let name = 'Abdalsalam';

console.log(name);

//var declaration
var age = 28;
console.log('age is : ',age);
console.log(name);

//here is how to declare multiple variables in one line
console.log('my name is :',name,'and my age is :',age);

var city = "zalingie";
console.log('my name is :',name,'and my age is :',age,'and my city is :',city);

//const declaration
const math = 3.14;
console.log('age is :',age);
console.log(typeof name);
console.log(typeof math);

//boolean declaration
let option = true;
console.log(option);
console.log(typeof option);



let firstName = 'Abdallah';
console.log(firstName);
//they cannot be a reserved key words
//they should be meaningful
//cannot start with a number (1number)
//cannot contain a space or hyphen (-)
//they are case sensitive (firstname is different from firstName)
 
let Name = 'Slam'; //String literal
let Age = 30; //number literal
let isApproved = true; //boolean literal
let first_name = undefined; //undefined literal
let selectedColor = null; //null literal


let person = {
    $name : "Abakar",
    $age : 27
};
//dot notation
person.$name = "Abdalkareem";
console.log(person);
//bracket notation
person['$age'] = 29;


let selectedColors = ['red','green'];
selectedColors[2] = 'brown';
console.log(selectedColors);



//declare a function that perdorms a task
function greet() {
console.log('hello there');
}
greet();

function greet1(name, lastName) {
    console.log('hello ' + name + ' ' + lastName);
}
greet1('Abdalsalam', 'Abakar');
//delcare a function that calculates a value
function square(number) {
    return number * number;
}
let number = square(2);
console.log(number);

