const alphabetsCharacters = [
  // 🔠 Alphabets (a-z)
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
];
const symbolsCharacters = [
  "!",
  "@",
  "#",
  "$",
  "%",
  "^",
  "&",
  "*",
  "(",
  ")",
  "-",
  "_",
  "+",
  "=",
  "{",
  "}",
  "[",
  "]",
  "|",
  ":",
  ";",
  "<",
  ">",
  "?",
  "/",
  "~",
];
const numbersCharacters = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

let btn = document.querySelector("#generateBtn");
let copyBtn = document.querySelector("#copyBtn");
let lengthValue = document.querySelector("#lengthValue");
let lengthRange = document.querySelector("#lengthRange");
let includeNumbers = document.getElementById("includeNumbers");
let includeSymbols = document.getElementById("includeSymbols");

let lengthRangeValue = lengthRange.value;

lengthRange.addEventListener("input", function () {
  lengthValue.innerText = lengthRange.value;
  lengthRangeValue = lengthRange.value;
});

btn.addEventListener("click", generatePassword);
let passwordText = document.querySelector("#password-text");
function generatePassword() {
  let includeNumbersValue = includeNumbers.checked;
  let includeSymbolsValue = includeSymbols.checked;
  let characters = [...alphabetsCharacters];
  if (includeNumbersValue == true) {
    characters = [...characters, ...numbersCharacters];
  }
  if (includeSymbolsValue == true) {
    characters = [...characters, ...symbolsCharacters];
  }
  let password = "";
  for (let i = 0; i < lengthRangeValue; i++) {
    let random = Math.floor(Math.random() * characters.length);
    password += characters[random];
  }
  passwordText.innerText = password;
}
copyBtn.addEventListener("click", function () {
  let password = passwordText.innerText;
  navigator.clipboard
    .writeText(password)
    .then(() => {
      alert("Copied to clipboard: " + password);
    })
    .catch((err) => {
      alert("Failed to copy: " + err);
    });
});
