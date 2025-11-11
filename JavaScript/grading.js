document.getElementById("gradeForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const marks = parseInt(document.getElementById("marks").value);
  const resultBox = document.getElementById("resultBox");
  const gradeOutput = document.getElementById("gradeOutput");
  const progressBar = document.getElementById("progressBar");
  const remarks = document.getElementById("remarks");

  let grade = "";
  let color = "";
  let remarkText = "";

  if (marks >= 50 && marks <= 65) {
    grade = "C";
    color = "#e67e22"; 
    remarkText = "Fair performance, keep working!";
  } else if (marks >= 66 && marks <= 80) {
    grade = "B";
    color = "#3498db"; 
    remarkText = "Good job, aim higher!";
  } else if (marks >= 81 && marks <= 90) {
    grade = "A";
    color = "#27ae60"; 
    remarkText = "Great work, well done!";
  } else if (marks > 90 && marks <= 100) {
    grade = "A+";
    color = "#2ecc71"; 
    remarkText = "Excellent! You're a star 🌟";
  } else if (marks < 50 && marks >= 0) {
    grade = "Fail";
    color = "#e74c3c"; 
    remarkText = "Don’t give up, keep practicing!";
  } else {
    grade = "Invalid Input ❌";
    color = "#7f8c8d";
    remarkText = "Please enter valid marks between 0 - 100.";
  }

  gradeOutput.textContent = grade;
  gradeOutput.style.color = color;
  remarks.textContent = remarkText;

  
  progressBar.style.width = marks + "%";
  progressBar.style.background = color;

  resultBox.style.display = "block";
});
