// function ourIf(isTrue) {
//     if(isTrue) {
//         return "Yes, it`s true";

//     }
//     return "No, it`s false";
// }

// console.log(ourIf())

// function toorFalse(wasThatTrue) {

//     if(wasThatTrue) {
//         return "Yes, that was True"
//     }
//     return "No that was false";
// }

// console.log(toorFalse(true))

// function testEqual(val) {
//     if(val == 12) {
//         return "Equal";

//     }
//     return "Not Equal"
// }

// console.log(testEqual(10))

// function testStrict(val) {
//     if(val === 4) {
//         return "Equal";

//     }
//     return "Not Equal"
// }

// console.log(testStrict(10))

// function compareEquality(a, b) {
//     if (a === b)  {
//         return "Equal";
//     }
//     return "Not Equal"
// }

// console.log(compareEquality(10, "10"));

// function testNotEqual(val) {
//     if (val != 99) {
//         return "Not Equal"
//     }
//     return "Equal"
// }

// console.log(testNotEqual(10));

// function testStrictNotEqual(val) {

//     if (val !== 17) {

//         return "Not Equal";
//     }
//     return "Equal";
// }

// console.log(testStrictNotEqual("17"));

// function testGreaterThan(val) {
//     if (val >100) {
//         return "Over 100"
//     }
//     if (val >10) {
//         return "Over 10";

//     }

//     return "10 or Under";
// }

// console.log(testGreaterThan(105));

// function testGreaterOrEqual(val) {
//     if (val >= 20) {
//         return "20 or over";
//     }

//     if (val >= 10) {
//         return "10 or Over";
//     }

//     return "Less than 10";
// }

// console.log(testGreaterOrEqual(55));

// function testLogicalAnd(val) {

//     if (val <= 50 && val >=25 ) {
//             return "Yes";
//     }

//     return "No";
// }

// console.log(testLogicalAnd(35))

// function testLogicOr(val) {
//     if (val < 10  || val > 20 ) {
//         return "Outside";
//     }

//     // if (val > 20) {
//     //     return "Outside";
//     // }

//     return "Inside"
// }

// console.log(testLogicOr(20))

// else statements

// function testElse(val) {
//     var result = '';

//     if (val > 5) {
//         result = 'Bigger than 5';
//     } else

//     // if (val <= 5)
//      {
//         result = '5 or Smaller than 5'
//     }

//     return result;
// }
// console.log(testElse(2));

//Else If statements
// function testElseIf(val) {
//     if (val > 40) {
//         return 'Greater than 40';
//     } else if (val > 25) {
//         return 'Greater than 25';
//     } else if  (val > 15){
//         return 'Greater than 15'

//     } else if (val > 10) {
//         return 'Greater than 10'
//     } else {
//         return " Less than 10"
//     }

// }

// console.log(testElseIf(44));

// Order of logic in if else statements

// function orderMyLogic(val) {
//     if (val > 50) {
//         return "Greater than 50";
//     } else if (val >35) {
//         return "Greater than 35";
//     } else if (val > 15) {

//         return "Greater than 15";
//     } else {
//         return "Less than 0 & less than 15"
//     }
// }

// console.log(orderMyLogic(22));

// function testSize(num) {
//     if (num < 5) {
//         return 'Tiny';
//     } else if (num <10) {
//         return 'Small';
//     } else if (num < 15) {
//         return 'Medium' ;
//     } else if (num < 20) {
//         return 'Large' ;
//     } else {
//         return 'Huge'
//     }
// }

// console.log(testSize(20));


//Golf code
// var names = [
//     "Hole-in-one!",
//     "Eagle",
//     "Birdie",
//     "Pair",
//     "Bogey",
//     "Double Bogey",
//     "Go Home",
// ];
// function golfScore(par, strokes) {
//     if (strokes == 1) {
//         return names[0]
//     } else if (strokes <= par - 2) {
//         return names[1]
//     } else if (strokes == par - 1) {
//         return names[2]
//     } else if (strokes == par) {
//         return names[3]
//     } else if (strokes == par + 1) {
//         return names[4]
//     } else if (strokes == par + 2) {
//         return names[5]
//     } else if (strokes >= par + 3) {
//         return names[6]
//     }
// }


// console.log(golfScore(5, 8));

// Switch statements

// function caseInSwitch(val) {
//     var answer = '';
//     switch (val) {
//         case 1:
//             answer = 'Alpha';
//             break;
//         case 2:
//             answer = "Beta";
//             break;
//         case 3:
//             answer = 'Gamma';
//             break;
//         case 4:
//             answer = 'Delta';
//             break;

//     }


//     return answer;
// }

// console.log(caseInSwitch(4));

// Default options in switch statements
// function switchOfStaff(val) {
//     var answer = '';
//     switch (val) {
//         case 'a':
//             answer = 'Apple';
//             break;
//         case 'b':
//             answer = "Bird";
//             break;
//         case 'c':
//             answer = 'Cat';
//             break;
//         // case 4:
//         //     answer = 'Delta';
//         //     break;
//         default:
//             answer = 'stuff';
//             break;

//     }


//     return answer;
// }

// console.log(switchOfStaff(5));

// Multiples switch to return the same value

// function sequentialSizes(val) {
//     var answer = '';
//     switch(val) {
//         case 1:
//         case 2:
//         case 3:
//             answer = 'Low';
//             break;
//         case 4:
//         case 5:
//         case 6:
//             answer = 'Middle';
//             break;
//         case 7:
//         case 8:
//         case 9:
//             answer = 'High';
//             break;
//     }

//     return answer;
// }

// console.log(sequentialSizes(7));

// function chainToSwitch(val) {
//     var answer = '';

//     switch (val) {
//         case 'bob':
//             answer = 'Marley'
//             break;
//         case 42:
//             answer ='The answer';
//             break;
//         case 1:
//             answer = 'There is no #1';
//             break;
//         case 99:
//             answer = 'Missed me by this much!';
//             break;
//         case 7:
//             answer = 'Ate nine';
//             break;






//     }
//     // if (val === 'bob') {
//     // } else if (val === 42 ) {
//     //     
//     // } else if (val === 1 ) {
//     //     
//     // } else if (val === 99) {
//     //     
//     // } else if (val === 7) {
//     //     
//     // }

//     // return answer
// }

// console.log(chainToSwitch())

// function isLess(a,b) {
//    return a < b; 


// }
// console.log(isLess(20,15));

// function abTest(a, b) {
//     if (a < 0 || b < 0) {
//         return undefined;
//     }



//     return Math.round(Math.pow(Math.sqrt(a) + Math.sqrt(b), 2));
// }

// console.log(abTest(-2,2));


// var count = 0;

// function cc(card) {

//     switch (card) {
//         case 2 :
//         case 3 :
//         case 4 :
//         case 5 :
//         case 6 :
//             count++;
//             break;
//         case 10:
//         case 'J':
//         case 'Q':
//         case 'K':
//         case 'A':
//             count--;
//             break;
//     }

//     var holdbet =  'Hold'
//     if (count > 0) {
//         holdbet ='Bet'
//     }


//     return count + ' ' + holdbet;
// }

// cc(2); cc(3); cc(7); cc('K'); cc('A');
// console.log(cc(10));


// Objects in js
// var ourDog = {
//     'Name': 'Camper',
//     'Legs': 4,
//     'Tails': 1,
//     'Friends': ['Everything!!!'],
//     'His house No': 45,
//     'His Puppies': 5
// }
// ourDog.Friends = 'Those who are polite!!!!!'
// delete ourDog["His house No"];
// // dot notation
// var tailValue = ourDog.Tails;
// // bracket notation
// var puppies = ourDog['His Puppies'];
// // dot  notaion
// var friendsDetails = ourDog.Friends;
// // bracket Notation
// var houseDetais = ourDog['His house No'];

// console.log(friendsDetails)
// console.log(puppies)
// console.log(houseDetais)
// // console('The Dog has ' + ' ' + tailValue + 'tail(s) and his friends are' + friendsDetails);

// var testObj = {
//     12: 'Francis',
//     13: 'Equity Bank',
//     14: 'Unaitas'

// };

// var playerNumber = 13;
// var player = testObj[playerNumber];

// console.log(testObj)


// function phoneticLookup(val) {
//     var result = '';

//     var lookup = {
//         'Alpha': 'Adams',
//         'Bravo': 'Boston',
//         'Charlie': 'Chicago',
//         'Delta': 'Denver',
//         'Echo': 'Easy',
//         'Foxtrot': 'Frank'


//     };
//     result = lookup[val]

//     // switch (val) {
//     //     case 'Alpha':
//     //         result = 'Adams'
//     //         break;
//     //     case 'Bravo':
//     //         result = 'Boston';
//     //         break;
//     //     case 'Charlie':
//     //         result = 'Chicago';
//     //         break;
//     //     case 'Delta':
//     //         result = 'Denver';
//     //         break;
//     //     case 'Echo':
//     //         result = 'Easy';
//     //         break;
//     //     case 'Foxtrot':
//     //         result = 'Frank';

//     // }
//     return result;
// }


// console.log(phoneticLookup('Foxtrot'))

// var myObj = {
//     gift : 'pony',
//     pet : 'kitten',
//     bed: 'sleigh'

// };

// function checkObj(chechProp) {
//    if (myObj.hasOwnProperty(chechProp)) {
//     return myObj[chechProp]
//    } else {
//     return 'Not Found'
//    }


// }

// console.log(checkObj('gift'));

// manipulating complex objects

// var myMusic = [
//     {
//         'artist': 'Billy Joel',
//         'title': 'Piano Man',
//         'release_year': 1973,
//         'formats': [
//             'CD',
//             '8T',
//            ' LP'
//         ],
//         'gold': true

//     },
//     {
//         'artist': 'Shiru Wa GP',
//         'tittle': 'cereal man',
//         'release_year': 2003,
//         'formats': [
//             'YouTube video'
//         ]

//     }
// ];


// var myStorage = {
//     'car': {
//         'inside': {
//             'glove box': 'maps',
//             'passenger seat': 'crumbs'
//         },
//         'outside': {
//             'trunk': 'jack'
//         }
//     }
// };

// var gloveBoxContents = myStorage.car.inside['glove box']

// console.log(gloveBoxContents)

// var myPlants = [
//     {
//         type: 'flowers',
//         list: [
//             'rose',
//             'tulip',
//             'dendelion'
//         ]
//     },
//     {
//         type: 'trees',
//         list: [
//             'fir',
//             'pine',
//             'birch'
//         ]
//     },
//     {
//         type: 'maize',
//         list: [
//             'yellow maize',
//             '614H',
//             'DUMA'
//         ]
//     },
//     {
//             type: 'coffe',
//             list: [
//                 'Ruiru coffe',
//                 'Robusta',
//                 'Arabica'
//             ]
//     }
// ];

// var secondTree = myPlants[1].list[1];
// var secondFlower = myPlants[0].list[1];

// console.log(secondTree)
// console.log(secondFlower)

var collections = {
    '2548': {
        'album': 'Slippery When Wet',
        'artist': 'Bon Jovi',
        'tracks': [
            'Lets It Rock',
            'You Give Love a Bad Name'
        ]
    },

    '2468': {
        'album': '1999',
        'artist': 'Prince',
        'tracks': [
            '1999',
            'Little Red Corvette'
        ]

    },
    '1245': {
        'artist': 'Robert Palmer',
        'tracks': [
           
        ]

    },
    '5439': {
        'album': 'ABBA Gold'
    },
    
}

var collectionCopy = JSON.parse(JSON.stringify(collections))

function updateRecords(id , prop, value) {


    return collection;
}

// 2:03:41