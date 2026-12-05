
// Project information
const projects = [
    {
        title: "Everlasting",
        description: "A website about environmental awareness and protecting the Everglades.",
        link: "Projects/Everlasting/everlasting.html"
    },
    {
        title: "Study Buddy",
        description: "A flashcard tool that helps students study and practice.",
        link: "Projects/StudyBuddy/studybuddy.html"
    },
    {
        title: "Budget",
        description: "A simple tool that helps you tract your expenses",
        link: "Projects/Budget/p.html"
    }
];

// Display projects on the page
function displayProjects() {
    const gallery = document.getElementById("project-gallery");

    if (gallery) {
        gallery.innerHTML = "";

        projects.forEach(function(project) {
            const card = document.createElement("div");

            card.className = "project-card";

            card.innerHTML = `
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <a href="${project.link}">View Project</a>
            `;

            gallery.appendChild(card);
        });
    }
}

// Mobile navigation menu
const menuButton = document.getElementById("menu-button");
const navigation = document.getElementById("primary-navigation");

if (menuButton) {
    menuButton.addEventListener("click", function() {
        navigation.classList.toggle("open");
    });
}

// Dark and light theme
const themeButton = document.getElementById("theme-button");

if (themeButton) {
    themeButton.addEventListener("click", function() {
        document.body.classList.toggle("dark-theme");

        if (document.body.classList.contains("dark-theme")) {
            themeButton.textContent = "Light Mode";
        } else {
            themeButton.textContent = "Dark Mode";
        }
    });
}

// Contact form
const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        if (contactForm.checkValidity()) {
            alert("Thank you for contacting me!");
            contactForm.reset();
        } else {
            contactForm.reportValidity();
        }
    });
}

// Display the current year
const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}

// Save and load project information using JSON
const projectInfo = JSON.stringify(projects);
const loadedProjects = JSON.parse(projectInfo);

// Run the function when the page loads
document.addEventListener("DOMContentLoaded", displayProjects);
