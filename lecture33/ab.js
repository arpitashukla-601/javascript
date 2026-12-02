// let product1 = ["iPhone" , 34563 ]

// product1[0]
// // console.log(product1[0])


// let product2 = {
//     name: "Samsung",
//     price: 23456,
//     avgRating: 4.5,
//     discount: 0.1,
//     221: "Samsung Galaxy S21",
//     "product-name": "Samsung Galaxy",
//     productName: "Samsung Galaxy S21",
//     printProductName: function() {
//         console.log(this.productName) // This will print the value of the productName property of the product2 object.
// },
// printDiscount(){
//     console.log("100%")
// }
// }

// console.log(Object.keys(product2)) // This will return an array of all the keys of the product2 object.

// console.log(Object.values(product2)) // This will return an array of all the values of the product2 object.

//  console.log(Object.entries(product2)) // This will return an array of all the key-value pairs of the product2 object.

// let res = product2.printProductName() // This will call the printProductName method of the product2 object and print the value of the productName property.
// console.log(res) // This will print undefined because the printProductName method does not return anything.

//product2.product-name // This will throw an error because the property name has a hyphen in it, which is not a valid identifier in JavaScript.
//product2["product-name"] // This is how we can access the property of an object using a string as a key.

// product2.name
// console.log(product2.name) // This is how we can access the property of an object using a string as a key.

// console.log(product2[221]) // This is how we can access the property of an object using a number as a key.


// for(value of product1){
//     console.log(value) // This will print each value of the product1 array.
// }

// product1.forEach(function(value , index ){
//     console.log(value , index ) // This will print each value of the product1 array.
// })



// function b(num){
//     console.log(num)
//     console.log("World")
//     num()
// }
// b(function a(){
//     console.log("Hello")
// }) // This will print the function a and then print "World".

// for(value in product2){
//     console.log(value) // This will print each key of the product2 object.
// }
// for(value in product2){
//     console.log(product2[value])
// }

// let product3 = ["Google Pixel" , 23456 , 4.5 , 0.1]
// const [name,price,avgRating,discount]= product3
// console.log(name); //this is called destructuring assignment. It allows us to extract values from arrays or properties from objects into distinct variables.

// let product4 = {
//     name: "OnePlus",
//     price: 23456,
//     avgRating: 4.5,
//     discount: 0.1
// }
  
// let {name, price, avgRating, discount} = product4

// console.log(name , price , avgRating );

// let a=[1,2,3,4,5,6,7,8,9,10]
// let b=[2,4,6,8,10,12,14,16,18,20]
// let c=[...a,...b]
// console.log(c) // This will print the concatenated array of a and b using the spread operator.
// console.log(...c)// This will print each value of the concatenated array c using the spread operator.

// let a=[1,2,3,4,5,6,7,8,9,10]
// const [first,second,...rest]=a
// console.log(rest)// This will print the rest of the values of the array a after extracting the first and second values using destructuring assignment and the rest operator.


// function sum(num1, ...numbers){
//     let total = num1;
//     for(let num of numbers){
//         total += num;
// }
//     return total;
// }
// console.log(sum(1,2,3,4,5,6,7,8,9,10)) // This will print the sum of all the numbers passed as arguments to the sum function using the rest operator.