function wordBlanks(myNoun, myADjective, myVerb, myAdverb) {
    var result = "";
    result += "The " + myADjective + " " + myNoun + " " + myVerb + " to the store "
        + myAdverb
    return result;
}


console.log(wordBlanks("dog", "big", "ran", "quickly"))
console.log(wordBlanks("bike", "slow", "flew", "slowly"))