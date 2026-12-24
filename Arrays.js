
// ==========================================
// JAVASCRIPT STRING PRACTICE - 25 PROGRAMS
// ==========================================


// 1. Reverse a string
let str1 = "he";
let reverse = "";
for (let i = str1.length - 1; i >= 0; i--) {
    reverse += str1[i];
}
console.log("1. Reverse:", reverse);


// 5. Convert string to uppercase
let str5 = "hello world";
console.log("5. Uppercase:", str5.toUpperCase());


// 6. Count characters without using length
let str6 = "coding";
let count6 = 0;
for (let ch of str6) {
    count6++;
}
console.log("6. Character count:", count6);




// 12. Find first repeating character
let str12 = "programming";
let answer12 = "";
for (let i = 0; i < str12.length; i++) {
    for (let j = i + 1; j < str12.length; j++) {
        if (str12[i] === str12[j]) {
            answer12 = str12[i];
            break;
        }
    }
    if (answer12 !== "") break;
}
console.log("12. First repeating:", answer12);


// 13. Frequency of each character
let str13 = "hello";
let freq13 = {};
for (let ch of str13) {
    freq13[ch] = (freq13[ch] || 0) + 1;
}
console.log("13. Character frequency:", freq13);


// 14. Check anagram
let str14a = "listen";
let str14b = "silent";
let sorted14a = str14a.split("").sort().join("");
let sorted14b = str14b.split("").sort().join("");
console.log("14. Anagram:", sorted14a === sorted14b);


// 15. Remove duplicate characters
let str15 = "programming";
let result15 = "";
for (let ch of str15) {
    if (!result15.includes(ch)) result15 += ch;
}
console.log("15. Remove duplicates:", result15);


// 16. Find longest word
let str16 = "I love learning JavaScript programming";
let words16 = str16.split(" ");
let longest16 = "";
for (let word of words16) {
    if (word.length > longest16.length) {
        longest16 = word;
    }
}
console.log("16. Longest word:", longest16);


// 17. Count number of words
let str17 = "I love JavaScript programming";
let words17 = str17.trim().split(/\s+/);
console.log("17. Word count:", str17.trim() ? words17.length : 0);


// 18. Reverse each word
let str18 = "hello world";
let result18 = str18.split(" ").map(word => {
    let rev = "";
    for (let i = word.length - 1; i >= 0; i--) {
        rev += word[i];
    }
    return rev;
}).join(" ");
console.log("18. Reverse each word:", result18);


// 19. Reverse order of words
let str19 = "I love ";
console.log("19. Reverse word order:", str19.split(" ").reverse().join(" "));


// 20. Most frequently occurring character
let str20 = "success";
let freq20 = {};
for (let ch of str20) {
    freq20[ch] = (freq20[ch] || 0) + 1;
}
let maxChar20 = "";
let maxCount20 = 0;
for (let ch in freq20) {
    if (freq20[ch] > maxCount20) {
        maxCount20 = freq20[ch];
        maxChar20 = ch;
    }
}
console.log("20. Most frequent character:", maxChar20);


