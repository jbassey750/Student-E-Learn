window.addEventListener("DOMContentLoaded", () => {
  console.log("test DOMContent");
  const cardContainer = document.querySelector(".card-container");

  fetch("../json/course.json")
    .then((res) => {
      return res.json();
    })
    .then((data) => {
      console.log(data);
      data.forEach((value, key) => {
        console.log(value.title);
        const courseCard = document.createElement("div");
        courseCard.classList.add("course-card")
        courseCard.innerHTML = `
            <img
                src="${value.image}"
                alt="Course Image"
                class="course-image"
              />
              <div class="course-content">
                <h3>${value.details}</h3>
                <p>${value.description}</p>
                <button><a class="" href="http://localhost:4000/access/?course=${value.title}">Take Lesson</a></button>
              </div>
        `;
        cardContainer.append(courseCard);
        
      });
    })
    .catch((err) => {
      console.log("error:", err);
    });
});

// http://localhost:4000/course/?user=${value.title}