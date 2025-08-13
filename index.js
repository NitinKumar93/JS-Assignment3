//question 1
var S1 = "AbaDd";
var B1 = [0, 0];
for (var i = 0; i < S1.length; i++) {
  if (S1[i] === 'A') {
    B1[0]++;
  } else if (S1[i] === 'D') {
    B1[1]++;
  }
}
console.log(B1[0], B1[1]); 


//question 2
var S2 = "prepbytes";
var freq2 = {};
var result2 = "";
for (var i = 0; i < S2.length; i++) {
  var ch2 = S2[i];
  if (freq2[ch2]) {
    freq2[ch2]++;
  } else {
    freq2[ch2] = 1;
  }
}
var keys2 = Object.keys(freq2).sort();
for (var i = 0; i < keys2.length; i++) {
  var ch2 = keys2[i];
  if (freq2[ch2] > 1) {
    result2 += ch2 + freq2[ch2];
  }
}
console.log(result2); 


//question 3
var S3 = "Prepbytes"; 
var countVowels = 0;
var vowelsList = "aeiouAEIOU";
for (var i = 0; i < S3.length; i++) {
  if (vowelsList.indexOf(S3[i]) !== -1) {
    countVowels++;
  }
}
console.log(countVowels); 


//question 4
var str1 = "Prep";
var str2 = "bytes";
var result = str1.concat(str2);
console.log(result); 


//question 5
var str = "CeDqe";
var length = str.length;
console.log(length); 


//question 6
var str_q6 = "ADDAAADDDDD"; 
var countA = 0;
var countD = 0;
for (var i = 0; i < str_q6.length; i++) {
  if (str_q6[i] === 'A') {
    countA++;
  } else if (str_q6[i] === 'D') {
    countD++;
  }
}
var winner = "";
if (countA > countD) {
  winner = "Aditya";
} else if (countD > countA) {
  winner = "Danish";
} else {
  winner = "Draw";
}
console.log(winner);


//question 7
var S = "PrepBytes";
var P = "Technologies";
var result_q7 = S.concat(P);
console.log(result_q7); 


//question 8
var str_q8 = "Naman"; 
var reversed = "";
var len = str_q8.length;

for (var i = len - 1; i >= 0; i--) {
  reversed += str_q8[i];
}
var isPalindrome = (str_q8 === reversed) ? "True" : "False";
console.log(isPalindrome); 


//question 9
var str_q9 = "Nitin Chauhan"; 
var reversed_q9 = "";
for (var i = str_q9.length - 1; i >= 0; i--) {
  reversed_q9 += str_q9[i];
}
console.log(reversed_q9);


//question 10
var S1 = "Prepbytes";
var S2 = "Prepbytes";
var result_q10 = (S1 === S2) ? "YES" : "NO";
console.log(result_q10); 


//question 11
var str_q11 = "Hi, I am You. You";      
var pattern = "You";                
var text = "Prepbytes";             
var result_q11 = str_q11.replace(pattern, text);
console.log(result_q11); 


//question 12
var str_q12 = "I an Nitin chauhan"; 
var result_q12 = str_q12.split(" ");
for (var i = 0; i < result_q12.length; i++) {
  console.log(result_q12[i]);
}


//question 13
var str_q13 = "Prepbytes";
var vowels = "aeiouAEIOU";
var countV = 0;
var countC = 0;
for (var i = 0; i < str_q13.length; i++) {
  var ch = str_q13[i];
  if (vowels.indexOf(ch) !== -1) {
    countV++;
  } else if ((ch >= 'A' && ch <= 'Z') || (ch >= 'a' && ch <= 'z')) {
    countC++;
  }
}
console.log(countV, countC);
