
const students = [
  {
    name: "Student 1",
    img: "https://www.shutterstock.com/image-photo/outdoor-photo-indian-college-student-260nw-2500411537.jpg",
    about: "Java Developer | DSA Enthusiast | AI Projects"
  },
  {
    name: "Student 2",
    img: "https://www.shutterstock.com/image-photo/portrait-adult-thai-student-university-260nw-2250012013.jpg",
    about: "Web Designer | Creative Soul | UI/UX lover"
  },
  {
    name: "Student 3",
    img: "https://img.freepik.com/premium-photo/indian-student-uniform_6751-20.jpg",
    about: "ML Learner | Python Developer | Tech Blogger"
  },
  {
    name: "Student 4",
    img: "https://t4.ftcdn.net/jpg/00/35/30/85/360_F_35308534_WGRVXlymcjQqoRXzeWEfVCOfBHBq9YdW.jpg",
    about: "Cloud Computing | Backend Developer"
  }
];

const container = document.getElementById('studentGrid');

students.forEach(student => {
  const card = document.createElement('div');
  card.className = 'student-card';
  card.innerHTML = `
    <img src="${student.img}" alt="${student.name}">
    <h4>${student.name}</h4>
    <p>${student.about}</p>
  `;
  container.appendChild(card);
});


let slideIndex = 0;
showSlides();

function showSlides() {
  const slides = document.querySelectorAll(".slide");
  slides.forEach(s => s.style.display = "none");
  slideIndex++;
  if (slideIndex > slides.length) slideIndex = 1;
  slides[slideIndex - 1].style.display = "block";
  setTimeout(showSlides, 3000); 
}
