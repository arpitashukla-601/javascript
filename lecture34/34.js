let students = {
    name: "John",
    age: 20,
    grade: "A",
    subjects: ["Math", "Science", "History"],
}

//how to rename key 
let { subjects: courses, totalNumbers = 500, ...values } = students;
// console.log(courses) 
// console.log(totalNumbers)



//object merging
let obj1 = {
    name: "John",
    age: 20
}

let obj2 = {
    name: "Jane",
    grade: "A",
    number: 10
}

let obj3 = { ...obj1, ...obj2 }
// console.log(obj3) // This will print the merged object of obj1 and obj2 using the spread operator. The properties of obj2 will overwrite the properties of obj1 if they have the same key.


//array and object update
const obj4 = {
    name: "John",
    age: 20,
    grade: "A",
    subjects: ["Math", "Science", "History"],
}

obj4['name'] = "appu"
obj4.age = 21

delete obj4.grade
// console.log(obj4) // This will print the updated object obj4 with the new name "appu".


//array splice method
// let arr = [1, 2, 3, 4, 5]
// arr.splice(2, 3)
//  console.log(arr) // This will print the original array arr with the elements at index 2, 3, and 4 removed. The splice method modifies the original array.

// arr.splice(2, 0, 6)
// console.log(arr) // This will print the original array arr with the new element 6 inserted at index 2. The splice method modifies the original array.

// arr.splice(2, 1, ["hello"])
// console.log(arr) // This will print the original array arr with the element at index 2 replaced by the new element ["hello"]. The splice method modifies the original array.


//array slice method
let arr = [1, 2, 3, 4, 5]
// arr.slice(2, 4)
// console.log(arr) // This will print the original array arr without any modifications. The slice method does not modify the original array, it returns a new array containing the selected elements.
// let newArr = arr.slice(2, 4)
// console.log(newArr) // This will print the new array newArr containing the elements at index 2 and 3 of the original array arr. The slice method does not modify the original array.


//array indexOf method
// console.log(arr.indexOf(3)) // This will print the index of the first occurrence of the element 3 in the array arr. If the element is not found, it will return -1.


//array find method
// let result = arr.find((value) => {
//     return value === 5;
// });
// console.log(result) // This will print the first element in the array arr that satisfies the condition in the callback function. If no element satisfies the condition, it will return undefined.


//flattening an array

// let arr1 = [1, 2, [3, 4], [5, 6]];
// // console.log(arr1.flat()) // This will print a new array with the nested arrays flattened to a single level. The flat method does not modify the original array.

// const arr2 = [1, 2, [3, 4, [5, 6]]];
//  console.log(arr2.flat(infinity)) 
// This will print a new array with all nested arrays flattened to a single level. The flat method does not modify the original array. The argument "infinity" specifies that all levels of nesting should be flattened.

//mutablility
//mutability refers to the ability of an object or data structure to be changed after it has been created. In JavaScript, objects and arrays are mutable, meaning their properties or elements can be modified. However, primitive data types like numbers, strings, and booleans are immutable, meaning they cannot be changed once created.


let arr3 = [1234, 5678, 91011];
let disArr = []
for (value of arr3) {
    disArr.push(value * 0.4)
}
// console.log(disArr) 
// console.log(arr3)


//map method
// The map method creates a new array populated with the results of calling a provided function on every element in the calling array. It does not modify the original array.
const discount = arr3.map((value) => {
    return value * 0.4;
});
// console.log(discount);


students = [
    {
        name: "John",
        age: 20,
        grade: "A",
    },
    {
        name: "Jane",
        age: 22,
        grade: "B",
    },
    {
        name: "Bob",
        age: 21,
        grade: "C",
    },
    {
        name: "Alice",
        age: 23,
        grade: "A",
    }
]

let studentNames = []
students.forEach((student) => {
    studentNames.push(student.name)
})
// console.log(studentNames) // This will print an array containing the names of all students in the students array. The forEach method iterates over each element in the array and executes the provided callback function for each element.

const studentName = students.map((student) => student.name);
// console.log(studentName);

const studentAge = students.map((student) => student.age + 10);
// console.log(studentAge) // This will print an array containing the ages of all students in the students array, with 10 added to each age. The map method creates a new array populated with the results of calling the provided function on every element in the calling array.


//filter method
const studentGrade = students.filter((student) => student.grade === "A");
// console.log(studentGrade) // This will print an array containing all students in the students array who have a grade of "A". The filter method creates a new array with all elements that pass the test implemented by the provided function.

//chainning methods
//the chainning methods allow you to combine multiple array methods together in a single statement. In this case, we are using the filter method to select only those students who have a grade of "A", and then using the map method to extract their names.

const studentNamesWithGradeA = students
    .filter((student) => student.grade === "A")
    .map((student) => student.name);
    // console.log(studentNamesWithGradeA) // This will print an array containing the names of all students in the students array who have a grade of "A". The filter method is used to select only those students, and then the map method is used to extract their names.

    //reduce method
    // The reduce method executes a reducer function on each element of the array, resulting in a single output value. It takes two arguments: a callback function and an initial value. The callback function takes four arguments: accumulator, currentValue, currentIndex, and array. The accumulator accumulates the callback's return values; it is the accumulated value previously returned in the last invocation of the callback, or initialValue, if supplied.

    const totalAge = students.reduce((accumulator, currentValue) => {
        return accumulator + currentValue.age;
    }, 0);
//    console.log(totalAge) 

const attendance = [present, present, absent, present, absent, present];
// let obj = {}
// attendance.forEach((value) => {
//     if (obj[value]) {
//         obj[value] += 1;
//     } else {
//         obj[value] = 1;
//     }
// });
// console.log(obj)

//by using reduce method
const obj = attendance.reduce((acc, Value) => {
    // if (acc[Value]) {
    //     acc[Value] += 1;
    // } else {
    //     acc[Value] = 1;
    // }
    // return accumulator;
    acc[Value] = (acc[Value] || 0) + 1;
}, {});
console.log(obj)