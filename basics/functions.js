// function reusableCode() {
//     console.log("Hello, Francis the Developer!!!")
// }


// function ourFunctionWithArgs(a,b) {
//     console.log(a-b);
// }

// reusableCode();
// ourFunctionWithArgs(10,5);

// global scope(visibility of variables) & functoions
// variables defined outof the function have a global scope
// var myGlobal = 10;

// function fun1() {
//     oopsGlobal = 5;

// }

// function fun2() {
//     var output = "";
//     if (typeof myGlobal != "undefined") {
//         output += "myGlobal: " + myGlobal;
//     }
//     if (typeof oopsGlobal != "undefined") {
//         output += " oopsGlobal: " + oopsGlobal;
//     }
//     console.log(output)
// }

// fun1();
// fun2();

// function myLocalScope() {
//     var myVar = 5
//     console.log(myVar);

// }
// myLocalScope();

// console.log(myVar)

// var outerWear = "T-Shirt";

// function myOutfit() {

//     var outerWear = 'Sweater'

//     return outerWear;
// }

// console.log(myOutfit());
// console.log(outerWear);

// function minusSeven(num) {
//     return num - 8;

// }

// console.log(minusSeven(10));

// function timesFive(num) {
//     return num * 5;
// }

// console.log(timesFive(5));

// var sum = 0;
// function addThree() {
//     sum = sum + 3;
// }

// function addFive() {
//     sum += 5
// }

// console.log(sum)
// addThree();
// addFive();

// assignment with a returned value

// var changed = 0;

// function change(num) {
//     return (num + 5) / 3;

// }

// changed = change(10);

// var processed = 0;

// function processArg(num) {
//     return (num + 3) / 5;
// }

// processed = processArg(7);

// console.log(processed)

// function nextInLine(arr, item) {

//     arr.push(item);

//     return arr.shift();
// }

// var testArr = [1,2,3,4,5]

// console.log("Before: " + JSON.stringify(testArr));
// console.log(nextInLine(testArr, 6));
// console.log("After: " + JSON.stringify(testArr));

function welcomeToBooleans() {
    return false;
}


console.log(welcomeToBooleans());