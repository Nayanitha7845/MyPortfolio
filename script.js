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


// GitHub API - Load Repositories
async function loadRepos() {
    const container = document.getElementById("repoContainer");

    container.innerHTML = "<p>Loading...</p>";

    try {
        const response = await fetch(
            "https://api.github.com/users/Nayanitha7845/repos"
        );

        if (!response.ok) {
            throw new Error("Unable to fetch repositories");
        }

        const repos = await response.json();

        repos.sort((a, b) => {
    return b.stargazers_count - a.stargazers_count;
});
        

        container.innerHTML = "";

        repos.slice(0, 10).forEach(repo => {
            const card = document.createElement("div");
            card.className = "card";

            const name = document.createElement("h3");
            name.textContent = repo.name;

            const description = document.createElement("p");
            description.textContent =
                repo.description || "No description yet";

            const language = document.createElement("p");
            language.textContent =
                "Language: " + (repo.language || "Not specified");

            const stars = document.createElement("p");
            stars.textContent =
                "Stars: " + repo.stargazers_count;

            const link = document.createElement("a");
            link.textContent = "View Repository";
            link.href = repo.html_url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            card.appendChild(name);
            card.appendChild(description);
            card.appendChild(language);
            card.appendChild(stars);
            card.appendChild(link);

            container.appendChild(card);
        });

        if (repos.length === 0) {
            container.textContent = "No public repositories found.";
        }

    } catch (error) {
        container.innerHTML =
            "<p>Sorry! Unable to load repositories. Please try again later.</p>";
    }
}

// Load GitHub repositories
loadRepos();


// Dark Mode Toggle
const themeToggle = document.getElementById("themeToggle");

// Apply saved theme when page loads
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️ Light Mode";
}

// Change theme when button is clicked
themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️ Light Mode";
    } else {
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙 Dark Mode";
    }

});


// Contact Form Validation
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get input values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Error elements
    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const messageError = document.getElementById("messageError");
    const formStatus = document.getElementById("formStatus");

    // Clear old messages
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    formStatus.textContent = "";

    let isValid = true;

    // Name validation
    if (name === "") {
        nameError.textContent = "Please enter your name.";
        isValid = false;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        emailError.textContent = "Please enter your email.";
        isValid = false;
    } else if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email.";
        isValid = false;
    }

    // Message validation
    if (message === "") {
        messageError.textContent = "Please enter your message.";
        isValid = false;
    } else if (message.length < 20) {
        messageError.textContent =
            "Message must contain at least 20 characters.";
        isValid = false;
    }

    // Success message
    if (isValid) {
        formStatus.textContent =
            "Thank you! Your message has been submitted successfully.";

        contactForm.reset();
    }

});
