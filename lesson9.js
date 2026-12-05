// // // // // // function declaration
// // // // // // function avada (a) {
// // // // // //   5 + 5
// // // // // //     return  a * a * a
// // // // // // }


// // // // // // // function expresion
// // // // // // const avada = function (a) {
// // // // // //     return a * a  
// // // // // // }

// // // // // // function squere (radius) {
// // // // // //     return 3.14 * avada (radius)
// // // // // // }

// // // // // // console.log(squere(15))

// // // // // // function add (x = 1,y = 1,z = 1) {
// // // // // //     return x + y + z
// // // // // // }
// // // // // // console.log(add(1,3,5));

// // // // // function isEven (num) {
// // // // //     if (num % 2 === 0) {
// // // // //         return "parne"
// // // // //     } 
// // // // //     if (num % 2 !== 0) {
// // // // //         return "ne parne"
// // // // //     }
// // // // // }

// // // // // console.log(isEven(20))


// // // // function factorial (num) {
// // // //     let resault = 1
// // // //     for(let i = 1; i <= num; i += 1) {
// // // //         resault *= i
// // // //     }
// // // //     return resault
// // // // }

// // // // console.log(factorial(5));


// // // // function hello (name) {
// // // //     return "hi " + name 
// // // // }

// // // // console.log(hello("S"));

// // // //  Напиши функцію myAverageScore , яка у якості аргументу отримує масив з оцінками, і виводить користувачу його середній результат у наступному форматі:
// // // // Myaveragescore: A (якщо середня оцінка від 91 до 100)
// // // // My average score: B (якщо середня оцінка від 81 до 90)
// // // // My average score: C (якщо середня оцінка від 71 до 80)
// // // // My average score: D (якщо середня оцінка від 70 і менше)
// // // // Для перевірки:
// // // console.log(myAverageScore([100, 75, 81, 96]));
// // // console.log(myAverageScore([45, 63, 85, 70]));
// // // console.log(myAverageScore([77, 82, 60, 58]));
// // // console.log(myAverageScore([93, 99, 93, 96]));

// // // function myAverageScore (arr) {
// // //     let media = 0
// // //     for(let item of arr) {
// // //         media += item
// // //     }
// // //     media = media / arr.length
// // //     if(media <= 100 && media >= 91) {
// // //         return "A"
// // //     }
// // //     if(media <= 90 && media >= 81) {
// // //         return "B"
// // //     }
// // //     if(media <= 80 && media >= 71) {
// // //         return "C"
// // //     }
// // //     if(media <= 70) {
// // //         return "D"
// // //     }


// // // }

// // // logItems(['Mango', 'Kiwi', 'Poly', 'Ajax']);
// // //   logItems([1, 2, 3, 4, 5]);
// // //   logItems(['клавиатура', 'наvушники', 'годиник']);

// // //   function logItems (arr) {
// // //     for(let i of arr) {
// // //         console.log(i);
        
// // //     }
// // //   }

 
// // // Напиши скрипт пошуку логіна
// // // Якщо логіна немає, вивести повідомлення 'Користувач [логін] не знайдено.'
// // // Якщо знайшли логін, вивести повідомлення 'Користувач [логін] знайдено.'
// // // const logins = ['m4ngoDoge', 'k1widab3st', 'poly1scute', 'aj4xth3m4n'];
// // // const loginToFind = 'aj4xth3m4n';
// // // // Напиши функцию findSmallesNumber(numbers) пошуку самого маленького числа в масиві, при умові, що числа унікальні (не повторюються).
// // // // console.log(findSmallesNumber([3, 8, 12, -2, 15])); // -2
// // // // console.log(findSmallesNumber([100, 54, 8, 12, 47])); // 8
// // // // console.log(findSmallesNumber([7, 21, 84, 15, 4])); // 4

// // // function floginToFind () {
// // //     logins.includes(loginToFind)
// // //     if(logins.includes(loginToFind)) {
// // //     return  `Користувач ${loginToFind} знайдено.`
      
// // //     } else {
// // //       return `Користувач ${loginToFind} ne знайдено.`
// // //     }

    
// // // }

// // // console.log(floginToFind());
// // //Напиши функцию findSmallesNumber(numbers) пошуку самого 
// // // маленького числа в масиві, при умові, щo числа унікальні (не повторюються).

// // function findSmallesNumber (numbers) {
// //   let smallest = numbers[0]
// //   for(let num of numbers) {
// //     if(num < smallest) {
// //       smallest = num
// //     }
// //   }
// //   return smallest
// // }

// //   console.log(findSmallesNumber([100, 54, 8, 12, 47])); // 8
// //   console.log(findSmallesNumber([3, 8, 12, -2, 15])); // -2
// //   console.log(findSmallesNumber([7, 21, 84, 15, 4])); // 4



// // function changeCase (string) {
// //   let resault = ""
// //   for(let i of string) {
// //     if(i === i.toUpperCase() ) {
// //       resault += i.toLowerCase()
// //     } else {
// //       resault += i.toUpperCase()
// //     }
// //   }
// //   return resault
  
// // }


// // console.log(changeCase('qweRTY')); // QWErty
// // console.log(changeCase('mAnGo'));  // MaNgO
// // console.log(changeCase('AjAx'));   // aJaX


// // : створити функцію slugify(string), яка перетворює заголовок статті на URL-slug.
// // Наприклад:
// // Top 10 benefits of React framework
// // Перетворюється на:
// // top-10-benefits-of-react-framework

// function slugify (string) {
//   return string.toLowerCase().split(" ").join("-")
// }

// console.log(slugify('Top 10 benefits of React framework'));
// console.log(slugify('Azure Static Web Apps are Awesome'));
// console.log(slugify('Technical writing tips for non-native English speakers'));


