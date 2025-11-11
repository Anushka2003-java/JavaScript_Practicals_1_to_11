
function reverseNumber(num) {
  let reversed = 0;
  while (num > 0) {
    let digit = num % 10;
    reversed = reversed * 10 + digit;
    num = Math.floor(num / 10);
  }
  return reversed;
}


const isPalindrome = function(num) {
  return num === reverseNumber(num);
};


const displayResult = (num, reversed, palindrome) => {
  const resultDiv = document.getElementById("output");
  resultDiv.className = "result"; // reset styles

  if (isNaN(num)) {
    resultDiv.textContent = "⚠️ Please enter a valid number";
    return;
  }

  if (palindrome) {
    resultDiv.innerHTML = `
      ${num} = ${reversed} <br>
      ✅ It's a Palindrome
    `;
    resultDiv.classList.add("success");
  } else {
    resultDiv.innerHTML = `
      ${num} ≠ ${reversed} <br>
      ❌ Not a Palindrome
    `;
    resultDiv.classList.add("fail");
  }
};


function checkPalindrome() {
  let num = parseInt(document.getElementById("numInput").value);

  function process() { 
    let reversed = reverseNumber(num);
    let palindrome = isPalindrome(num);
    displayResult(num, reversed, palindrome);
  }

  process();
}


function resetForm() {
  document.getElementById("numInput").value = "";
  const resultDiv = document.getElementById("output");
  resultDiv.innerHTML = "";
  resultDiv.className = "result";
}
