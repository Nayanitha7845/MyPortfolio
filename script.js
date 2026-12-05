const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", function() {
    navMenu.classList.toggle("open");
});


// Project Details
const projects = [
    {
        title: "Personal Portfolio Website",
        description: "A personal website created using HTML, CSS and JavaScript.",
        tags: "HTML/CSS",
        link: "#"
    },
    {
        title: "Hospital Management System",
        description: "An academic project for managing patient details and hospital records.",
        tags: "JavaScript",
        link: "#"
    },
    {
        title: "Student Management System",
        description: "A project for maintaining student information and records.",
        tags: "JavaScript",
        link: "#"
    }
];

// Display Projects
function renderProjects(filter = "All") {
    const container = document.getElementById("projectContainer");

    container.innerHTML = "";

    const filteredProjects = filter === "All"
        ? projects
        : projects.filter(project => project.tags === filter);

    filteredProjects.forEach(project => {
        const card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <a href="${project.link}">View Project</a>
        `;

        container.appendChild(card);
    });
}

// Filter Buttons
document.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", function() {
        renderProjects(this.dataset.filter);
    });
});

// Show all projects initially
renderProjects();
