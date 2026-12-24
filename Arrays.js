
// ==========================================
// JAVASCRIPT STRING PRACTICE - 25 PROGRAMS
// ==========================================


// 1. Reverse a string
let str1 = "hello";
let reverse = "";
for (let i = str1.length - 1; i >= 0; i--) {
    reverse += str1[i];
}
console.log("1. Reverse:", reverse);


// 2. Check palindrome
let str2 = "madam";
let rev2 = "";
for (let i = str2.length - 1; i >= 0; i--) {
    rev2 += str2[i];
}
console.log("2. Palindrome:", str2 === rev2);


// 3. Count vowels
let str3 = "javascript";
let vowels = 0;
for (let ch of str3.toLowerCase()) {
    if ("aeiou".includes(ch)) {
        vowels++;
    }
}
console.log("3. Vowels:", vowels);


// 4. Count vowels and consonants
let str4 = "hello world";
let v = 0, c = 0;
for (let ch of str4.toLowerCase()) {
    if (ch >= "a" && ch <= "z") {
        if ("aeiou".includes(ch)) v++;
        else c++;
    }
}
console.log("4. Vowels:", v, "Consonants:", c);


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


// 7. Remove all spaces
let str7 = "hello world javascript";
let result7 = "";
for (let ch of str7) {
    if (ch !== " ") result7 += ch;
}
console.log("7. Remove spaces:", result7);


// 8. Count occurrence of a character
let str8 = "programming";
let target8 = "m";
let count8 = 0;
for (let ch of str8) {
    if (ch === target8) count8++;
}
console.log("8. Character occurrence:", count8);


// 9. Replace all occurrences of a character
let str9 = "banana";
let result9 = "";
for (let ch of str9) {
    if (ch === "a") result9 += "o";
    else result9 += ch;
}
console.log("9. Replace character:", result9);


// 10. Find first character
let str10 = "javascript";
console.log("10. First character:", str10[0]);


// 11. Find first non-repeating character
let str11 = "swiss";
let answer11 = "";
for (let i = 0; i < str11.length; i++) {
    let count = 0;
    for (let j = 0; j < str11.length; j++) {
        if (str11[i] === str11[j]) count++;
    }
    if (count === 1) {
        answer11 = str11[i];
        break;
    }
}
console.log("11. First non-repeating:", answer11);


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
let str19 = "I love JavaScript";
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


// 21. Longest substring without repeating characters
let str21 = "abcabcbb";
let longest21 = "";
let current21 = "";
for (let ch of str21) {
    if (current21.includes(ch)) {
        current21 = current21.slice(current21.indexOf(ch) + 1);
    }
    current21 += ch;
    if (current21.length > longest21.length) {
        longest21 = current21;
    }
}
console.log("21. Longest unique substring:", longest21);


// 22. Check string rotation
let str22a = "abcd";
let str22b = "cdab";
let rotation22 = str22a.length === str22b.length &&
    (str22a + str22a).includes(str22b);
console.log("22. String rotation:", rotation22);


// 23. Find longest palindromic substring
let str23 = "babad";
let longest23 = "";
for (let i = 0; i < str23.length; i++) {
    for (let j = i; j < str23.length; j++) {
        let part = str23.slice(i, j + 1);
        if (part === part.split("").reverse().join("") &&
            part.length > longest23.length) {
            longest23 = part;
        }
    }
}
console.log("23. Longest palindrome:", longest23);


// 24. Check whether string contains only digits
let str24 = "123456";
let onlyDigits24 = str24.length > 0;
for (let ch of str24) {
    if (ch < "0" || ch > "9") {
        onlyDigits24 = false;
        break;
    }
}
console.log("24. Only digits:", onlyDigits24);


// 25. String compression
let str25 = "aaabbccccd";
let result25 = "";
let count25 = 1;
for (let i = 0; i < str25.length; i++) {
    if (str25[i] === str25[i + 1]) {
        count25++;
    } else {
        result25 += str25[i] + count25;
        count25 = 1;
    }
}
console.log("25. String compression:", result25);
