
// let numbers = [5,12,3,8,1,9]

// const analyzeNumbers = (numbers)=>{
//  let sum = 0;
//  let minimum = numbers[0]
//  let maximum =  numbers[0]
 

//  for (let i = 0; i < numbers.length; i++){
//     let current  =  numbers[i];
//     sum = sum + current 

// //ternary instead of if else

//     minimum = current < minimum ? current : minimum;
//     maximum = current > maximum ? current : maximum;
//  }  
//  let average = sum / numbers.length;

//  return{
//     smallest: minimum,
//     largest: maximum,
//     sum: sum,
//     average: average
//  };

// }

let result = analyzeNumbers(numbers);

console.log(result)


MULTIPLiCATION


let number = prompt("Enter a number to generate its multiplication table:")
// convert the input from string to number
number = Number(number)

 for (let i = 1; i <=12; i++){
        console.log(`${number} x ${i} = ${number * i}`)
    } 


function generatePassword() {
    const length = Number(document.getElementById("lengthInput").value);
    const output = document.getElementById("output");
    
    if (!length || length <= 0) {
        output.innerText = "Please enter a valid password length.";
        return;
    }
    
    const letters = "ABCDE-FGHIJ-KLMNO-PQRST-UVWXYZ";
    const numbers = "0123456789";
    // const symbols = "!@#$%^&*()_+-=[]{}|;:,.<>?";
    const allChars = letters + numbers;
    let password = "";
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * allChars.length);
        password += allChars[randomIndex];
    }
    
    output.innerText = "Generated Password: " + password;
   
}


function generateActivationKey() {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let key = '';
  let blockSize = 5;
  let numberOfBlocks = 5;

  for (let i = 0; i < numberOfBlocks; i++) {
    let block = '';
    for (let j = 0; j < blockSize; j++) {
      let randomIndex = Math.floor(Math.random() * characters.length);
      block += characters[randomIndex];
    }

    key += block;

    // Add dash after each block except the last one
    if (i < numberOfBlocks - 1) {
      key += '-';
    }
  }

  return key;
}

console.log(generateActivationKey());
// Example output: "3D7AK-X9FQ2-BN1RT-5LMZP-W0XY6"


function generatePassword() {
    const length = Number(document.getElementById("lengthInput").value);
    const output = document.getElementById("output");

    if (!length || length <= 0 || length % 5 !== 0) {
        output.innerText = "Please enter a valid password length (e.g. 15, 20, 25, etc.).";
        return;
    }

    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let rawPassword = "";

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        rawPassword += characters[randomIndex];
    }

    // Format with dashes every 5 characters
    let formattedPassword = '';
    for (let i = 0; i < rawPassword.length; i++) {
        if (i > 0 && i % 5 === 0) {
            formattedPassword += '-';
        }
        formattedPassword += rawPassword[i];
    }

    output.innerText = "Generated Key: " + formattedPassword;
}

// array of products with prices
let products = [
    { name: "Laptop", price: 4500 },
    { name: "Headphones", price: 300 },
    { name: "Mouse", price: 150 },
    { name: "Keyboard", price: 250 }
];

// empty shopping cart
let cart = [];

// Function to add items to the cart
function addToCart(productName) {
    // Find the product in the products array
    let product = products.find(item => item.name.toLowerCase() === productName.toLowerCase());

    if (product) {
        cart.push(product);
        console.log(`${product.name} added to cart.`);
    } else {
        console.log(`Sorry, ${productName} is not available.`);
    }
}

// Function to calculate the total price
function calculateTotal() {
    let total = 0;
    for (let i = 0; i < cart.length; i++) {
        total += cart[i].price;
    }
    return total;
}

// Example usage:
addToCart("Laptop");
addToCart("Mouse");
addToCart("Keyboard");

console.log("Items in cart:", cart);
console.log("Total Price:", calculateTotal());


 function reverseArray(arr) {
    let reversed = [];

    // Loop from the end to the start
    for (let i = arr.length - 1; i >= 0; i--) {
        reversed.push(arr[i]);
    }

    return reversed;
}

// Example usage
let numbers = [1, 2, 3, 4, 5];
let reversedNumbers = reverseArray(numbers);

console.log("Original:", numbers);
console.log("Reversed:", reversedNumbers);







