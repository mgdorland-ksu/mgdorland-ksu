
// Project information stored as JSON.

const projectJSON = `[
    {
        "title": "Web Development",
        "description": "Creating websites using HTML, CSS, JavaScript, and other web technologies."
    },
    {
        "title": "Computer Science",
        "description": "Learning programming concepts, algorithms, data structures, and problem solving."
    },
    {
        "title": "Music",
        "description": "Playing upright bass and participating in the Kansas State University Symphony Orchestra."
    }
]`;

// Parse the JSON data into a JavaScript object.

const projects = JSON.parse(projectJSON);

// Generate project cards if the project container exists.

const projectContainer = document.getElementById("projectContainer");

if (projectContainer) {
    projects.forEach(function(project) {
        const column = document.createElement("div");
        column.className = "col-md-4";

        const card = document.createElement("div");
        card.className = "project-card";

        const heading = document.createElement("h3");
        heading.textContent = project.title;

        const description = document.createElement("p");
        description.textContent = project.description;

        card.appendChild(heading);
        card.appendChild(description);
        column.appendChild(card);

        projectContainer.appendChild(column);
    });
}


// Fun fact button.

const factButton = document.getElementById("factButton");

if (factButton) {
    factButton.addEventListener("click", function() {
        const fact = document.getElementById("funFact");

        if (fact.classList.contains("hidden-content")) {
            fact.textContent = "The upright bass is the largest and lowest-pitched instrument in the standard string family!";
            fact.classList.remove("hidden-content");
            factButton.textContent = "Hide fun fact";
            factButton.setAttribute("aria-expanded", "true");
        }
        else {
            fact.classList.add("hidden-content");
            factButton.textContent = "Show me a fun fact";
            factButton.setAttribute("aria-expanded", "false");
        }
    });
}


// Theme toggle button.

const themeButton = document.getElementById("themeButton");

if (themeButton) {
    themeButton.addEventListener("click", function() {
        document.body.classList.toggle("light-mode");

        const isLight = document.body.classList.contains("light-mode");

        themeButton.setAttribute("aria-pressed", isLight);

        if (isLight) {
            themeButton.textContent = "Dark Theme";
        }
        else {
            themeButton.textContent = "Light Theme";
        }
    });
}


// Contact form validation.

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("userName").value.trim();
        const email = document.getElementById("userEmail").value.trim();
        const message = document.getElementById("userMessage").value.trim();

        const formMessage = document.getElementById("formMessage");

        // Regular expression used to check email formatting.

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (name === "" || email === "" || message === "") {
            formMessage.textContent = "Please fill out every field.";
            formMessage.style.color = "#ffaaaa";
            return;
        }

        if (!emailPattern.test(email)) {
            formMessage.textContent = "Please enter a valid email address.";
            formMessage.style.color = "#ffaaaa";
            return;
        }

        formMessage.textContent = "Your form passed validation! This demonstration does not actually send messages.";
        formMessage.style.color = "#b8f0c0";

        contactForm.reset();
    });
}


// Scary button.

const scaryButton = document.getElementById("scaryButton");

if (scaryButton) {
    scaryButton.addEventListener("click", function() {
        const demon = document.getElementById("demon");

        demon.textContent = "YOU HAVE AWAKENED THE DEMON. :)";
        demon.style.color = "red";
        demon.style.fontWeight = "bold";
        demon.style.fontSize = "1.4rem";

        scaryButton.textContent = "You have been warned.";
    });
}
