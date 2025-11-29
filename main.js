// =======    A. Part 1: Coding Questions    ======= 

// Q1:
// let sum = Number("123") + 7
// console.log(sum);



// Q2:
// let variable = 0;
// if(!variable) {
//     console.log("Invalid");
// }



// Q3:
// for (let i = 0 ; i < 10 ; i++) {
//     if (i % 2 == 0){
//         continue;
//     }
//     console.log(i);
// }



// Q4:
// let data = [ 1, 2, 3, 4, 5];
// let even = data.filter((ele, index, arr) => {
//     return ele % 2 == 0;
// })
// console.log(even);



// Q5:
// let data1 = [1, 2, 3];
// let data2 = [4, 5, 6];
// let merged_data = [...data1 , ...data2];

// console.log(data1);
// console.log(data2);
// console.log(merged_data);



// Q6:
// let number = 2;
// switch(number) {
//     case 1:
//         console.log("Sunday");
//         break;
    
//     case 2:
//         console.log("Monday");
//         break;
    
//     case 3:
//         console.log("Tuesday");
//         break;
    
//     case 4:
//         console.log("Wednesday");
//         break;
    
//     case 5:
//         console.log("Thursday");
//         break;
    
//     case 6:
//         console.log("Friday");
//         break;
    
//     case 7:
//         console.log("Saturday");
//         break;
// }



// Q7:
// let data = ["a", "ab" , "abc"]
// let data_length = data.map((ele , index , arr)=>{
//     return ele.length;
// })
// console.log(data_length);



// Q8:
// function divideBoth(n) {
//     if(n%3 == 0 && n%5 == 0) {
//         console.log("Divisible by both");
//     } else {
//         console.log("Not divisible by both");
//     }
// }
// divideBoth(1);



// Q9:
// let power2 = number => number**2;
// console.log(power2(5));



// Q10:
// const person = {
//     name: "John",
//     age: "25",
// }

// function destruct(person) {
//     const{name , age} = person;
//     console.log(name , "is" , age , "years old." );
// }
// destruct(person);



// Q11:
// function sum(...data) {
//     // console.log(data);
//     let sum = 0;
//     for(let i = 0 ; i < data.length ; i++) {
//         sum += data[i];
//     }
//     console.log(sum);
// }
// sum(1,2,3,4,5);



// Q12:
// function waitForSuccess() {
//     return new Promise((resolve) => {
//     setTimeout(() => {
//         resolve("Success");
//     }, 3000);
//     });
// }
// waitForSuccess().then(message => console.log(message));




// Q13:
// let data = [1, 3, 7, 2, 4];
// function max(data) {
//     let max = 0;
//     for(let i = 0; i < data.length; i++) {
//         if(data[i] > max) {
//             max = data[i]
//         }
//     }
//     console.log(max);
// }
// max(data);



// Q14:
// const user = {
//     name: "John", 
//     age: 30,
// }
// function keys(user) {
//     console.log(Object.keys(user));
// }
// keys(user);



// Q15:
// let data = "The quick brown fox";
// function spaceSplit(data) {
//     console.log(data.split(" "));
// }
// spaceSplit(data);



// =======    B. Part 2: Essay Questions    ======= 

// Q1:
// foreach: ملهاش break لانها async يعني كلها في نفس اللحظه و مقدرش انتظر فيها يعني مقدرش استخدم ال async و ال await 
// forof: هنا اقدر اطبق ال async و ال await عادي



// Q2: 
// Hoisting: برفع ال decleartion اعلي ال scope اللي انا فيه من غير ال assign 
// var --> undefined , let & const --> cannot access variable before initialization 
//
//TDZ: هي المنطقه ما بين ال decleration and assign 
// var --> ملهوش  , let & const --> ليهم



// Q3:
// == --> must equal in value only 5 == "5" true
// === --> must be equal in value and data type 5 === "5" false



// Q4:
// بيبقي عندي جوا try كود لو نجح بنفذه طب لو منجحش بروح انفذ اللي في catch 
// ال await ممكن يغلط فجأة، وده بيرفض Promise كمان 



// Q5:
// conversion: بحولها ل datatype تانيه و بتشتغل علي اي arithmetic operators معادا ال جمع 
// 10 / "5" --> 2 
//   
// coercion: بتشتغل مع ال + تعمل conatenation اول ما تلمح +
// 10 + "5" --> 105




// =======    C. Part3: Bonus    ======= 

// var createCounter = function(init) {
//     let num = init;
    
//     return {
//         increment: function() { return ++num },
//         decrement: function() { return --num },
//         reset: function() { return num = init },
//     }
// };
