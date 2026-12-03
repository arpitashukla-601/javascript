//1
// let productName = ["laptop", "mobile", "tablet", "desktop"]
// console.log(productName)
// let productName2 = productName.map(product => product.toUpperCase())
// console.log(productName2)


//2
// let productPrice = [1000, 2000, 3000, 4000]
// console.log(productPrice)
// let productPrice2 = productPrice.map(price => "₹" + price)
// console.log(productPrice2)


//3
// let students = [
//     { name: "tanvi", 
//         email: "tanvi@example.com"
//     },
//     { name: "shiv",
//         email: "shiv@example.com"
//     },
//     { name: "appu",
//         email: "appu@example.com"
//     },
//     { name: "ved",
//         email: "ved@example.com"
//     }
// ]
// let studentNames = students.map(student => student.name)
// console.log(studentNames) 


//4
// let productPrice = [1000, 2000, 3000, 4000]
// console.log(productPrice)
// let increasedPrice = productPrice.map(price => price * 1.1)
// console.log(increasedPrice)


//5
// let obj = [
//     {
//         name: "tanvi",
//         role: "user"
//     },
//     {
//         name: "nitya",
//         role: "user"
//     },
//     {
//         name: "kavya",
//         role: "user"
//     },
//     {
//         name: "abhi",
//         role: "user"
//     }
// ]
// console.log(obj)
// let newArr = obj.map(value => ({ ...value , role: "developer"}))
// console.log(newArr)  


//6
// let obj = [
//     {
//         name: "iphone",
//         price: 100000
//     },
//     {
//         name: "sumsung",
//         price: 49000
//     },
//     {
//         name: "oneplus",
//         price: 90000
//     },
//     {
//         name: "redmi",
//         price: 78000
//     }
// ]
// console.log(obj)
// let newArr = obj.map(value => ({...value , instock:true}))
// console.log(newArr)


//7
// let arr = ["javascript", "python", "java", "c", "c++"]
// let newArr = arr.forEach(value => console.log(value))


//8
// let arr = ["javascript", "python", "java", "c", "c++"]
// let newArr = arr.forEach((value) => console.log(value.toUpperCase()))


//9
// let names = ["tanvi", "shiv", "appu", "ved"]
// let newArr = names.map((value) => console.log("users:" + value))


//10
// let products = [
//     {
//         productName: "laptop",
//         instock: true
//     },
//     {
//         productName: "phone",
//         instock: false
//     },
//     {
//         productName: "copy",
//         instock: true
//     },
//     {
//         productName: "book",
//         instock: true
//     }
// ]
// let newArr = products.filter((value) => value.instock === true)
// console.log(newArr)


//11
// let users=[
//     { name: "tanvi",
//         role: "user"
//     },
//     { name: "kirti",
//         role: "developer"
//     },
//     { name: "tanya",
//         role: "user"
//     },
//     { name: "kavya",
//         role: "developer"
//     }
// ]
// let newArr = users.filter((value) => value.role === "developer")
// console.log(newArr)


//12
// let products = [
//     {
//         productName: "laptop",
//         price: 10000
//     },
//     {
//         productName: "phone",
//         price: 20000
//     },
//     {
//         productName: "copy",
//         price: 30000
//     },
//     {
//         productName: "book",
//         price: 40000
//     }
// ]
// let newArr = products.filter(values => (values.price > 25000))
// console.log(newArr)


//13