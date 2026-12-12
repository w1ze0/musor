// // function print (message) {
// //     console.log(message);
    
// // }

// // function alertMessage (message) {
// //     alert(message)
// // }


// // function highFunction (cb) {
// //     const tratata = "1000-7"
// //     cb(tratata)
// // }

// // highFunction(alertMessage)
// // highFunction(print)



// // function reapet (n, action) {
// //     for (let index = 0; index < n; index++) {
// //         action(index)
// //     }
// // }

// // // const printValue = function(value) {
// // //     console.log(value);
// // // }

// // // const prettyPrint = function(value) {
// // //     console.log("Logging value:", value);
// // // }

// // // reapet(7, prettyPrint)

// // const writeNumber = function () {
// //     const number = prompt("Введи число")
// //     return number
// // }

// // reapet(1, writeNumber)

// function filter (array, fun) {
//     const filterElements = []
//     for(const item of array) {
//         const pas = fun(item)
//         if(pas) {
//             filterElements.push(item)
//         }
//     }
//     return filterElements
// }

// const fruits = [
//     { name: "apples", quantity: 200, isFresh: true },
//     { name: "grapes", quantity: 150, isFresh: false },
//     { name: "bananas", quantity: 100, isFresh: true }
// ];

// function isFresh (item) {
//     return item.isFresh
// }

// console.log(filter(fruits, isFresh));



// // const numbers = [1, 5, 8, 12, 15, 20];



// // function isEven (num) {
// //     return num % 2 === 0
// // }

// // console.log(filter(numbers, isEven));


// Напишіть функцію, яка приймає масив чисел
//  і повертає новий масив, у якому кожен елемент 
//  є квадратом відповідного числа.


const arr = [1, 2, 3, 4, 5];



function sqrArray(arr, callback) {
    const newArray = []
    for(const item of arr) {
        newArray.push(callback(item))
    }
    return newArray
}

function sqr (item) {
    return item**2
}


console.log(sqrArray(arr, sqr));
