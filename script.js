// Initialize EmailJS
emailjs.init({
    publicKey: "68kyYkfz-_7ez5Ru0"
});
const searchInput = document.getElementById("searchInput");
const domainFilter = document.getElementById("domainFilter");
const locationFilter = document.getElementById("locationFilter");
const searchBtn = document.getElementById("searchBtn");

const internshipCards = document.querySelectorAll(
    ".internship-card"
);

searchBtn.addEventListener("click", function () {

    const searchValue = searchInput.value.toLowerCase().trim();
    const selectedDomain = domainFilter.value;
    const selectedLocation = locationFilter.value;

    let visibleCount = 0;

    internshipCards.forEach(function (card) {

        const cardText = card.textContent.toLowerCase();

        const cardDomain = card.dataset.domain;

      const matchesName = cardText.includes(searchValue);

        const matchesDomain =
    selectedDomain.toLowerCase().trim() === "all" ||
    cardDomain.toLowerCase().trim() === selectedDomain.toLowerCase().trim();
    const cardLocation = card.querySelectorAll("p")[1].textContent.toLowerCase();

const matchesLocation =
    selectedLocation === "all" ||
    cardLocation.includes(selectedLocation);

       if (matchesName && matchesDomain && matchesLocation) {
            card.style.display = "block";
            visibleCount++;
        } else {
            card.style.display = "none";
        }

    });
    // Update Internship Count
document.getElementById("internshipCount").textContent =
    "Showing " + visibleCount + " internships";

    let message = document.getElementById("noResults");

    if (!message) {
        message = document.createElement("p");
        message.id = "noResults";
        message.textContent = "No internships found";
        document.querySelector(".internship-container")
            .after(message);
    }

    message.style.display =
        visibleCount === 0 ? "block" : "none";

});

// Search when Enter key is pressed

searchInput.addEventListener("keydown", function(event) { 
    if (event.key === "Enter") {
        searchBtn.click();
    }
});
// Live Search Feature
// Live Domain Filter

domainFilter.addEventListener("change", function() {
    searchBtn.click();
});
// Clear Search Feature
const clearBtn = document.getElementById("clearBtn");

clearBtn.addEventListener("click", function() {
    searchInput.value = "";
    domainFilter.value = "all";
    locationFilter.value = "all";

    searchBtn.click();
});
searchInput.addEventListener("input", function() {
    searchBtn.click();
});
// Internship Details Popup

const modal = document.getElementById("internshipModal");
const closeModal = document.getElementById("closeModal");

const modalTitle = document.getElementById("modalTitle");
const modalCompany = document.getElementById("modalCompany");
const modalLocation = document.getElementById("modalLocation");
const modalStipend = document.getElementById("modalStipend");
const modalSkills = document.getElementById("modalSkills");
const modalEligibility = document.getElementById("modalEligibility");

const detailButtons = document.querySelectorAll(".internship-card button");

detailButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const card = button.closest(".internship-card");

        modalTitle.textContent = card.querySelector("h3").textContent;
        modalCompany.textContent = card.querySelectorAll("p")[0].textContent;
        modalLocation.textContent = card.querySelectorAll("p")[1].textContent;
        modalStipend.textContent = card.querySelectorAll("p")[2].textContent;
        modalSkills.textContent = card.querySelectorAll("p")[3].textContent;

modalEligibility.textContent = card.querySelectorAll("p")[4].textContent;

        modal.style.display = "flex";

    });

});

// Close popup
closeModal.addEventListener("click", function() {
    modal.style.display = "none";
});

// Close when clicking outside popup
modal.addEventListener("click", function(event) {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});

// Close with Escape key
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        modal.style.display = "none";
    }
});
// Apply Now Button

// Application Form

const applicationForm = document.getElementById("applicationForm");

applyBtn.addEventListener("click", function() {

    applicationForm.style.display = "block";

});
const internshipForm = document.getElementById("internshipForm");

internshipForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const submitButton = internshipForm.querySelector('button[type="submit"]');

    if (submitButton.disabled) {
        return;
    }

    submitButton.disabled = true;

    try {
        const resumeFile = document.getElementById("appResume").files[0];

        if (!resumeFile) {
            submitButton.disabled = false;
            alert("Please upload your resume.");
            return;
        }

        const application = {
            name: document.getElementById("appName").value,
            email: document.getElementById("appEmail").value,
            phone: document.getElementById("appPhone").value,
            internship: modalTitle.textContent,
            resume: resumeFile.name,
            date: new Date().toLocaleDateString("en-IN")
        };

        let applications = JSON.parse(
            localStorage.getItem("applications") || "[]"
        );

        applications.push(application);

        localStorage.setItem(
            "applications",
            JSON.stringify(applications)
        );
        // Send application confirmation email
emailjs.send("service_lkyyol8", "template_ez0hhrq", {
    to_email: application.email,
    to_name: application.name,
    internship_name: application.internship
})
.then(function(response) {
    console.log("Confirmation email sent!", response.status);
})
.catch(function(error) {
    console.error("Email sending failed:", error);
});

        internshipForm.reset();
        applicationForm.style.display = "none";
        modal.style.display = "none";

        const successMessage = document.getElementById("successMessage");

        if (successMessage) {
            successMessage.textContent =
                "🎉 Congratulations! Your application has been submitted successfully!";

            successMessage.style.display = "block";

            setTimeout(function() {
                successMessage.style.display = "none";
            }, 3000);
        }

        updateApplicationCounter();

        setTimeout(function() {
            submitButton.disabled = false;
        }, 3000);

    } catch (error) {
        console.error("Application submission error:", error);
        submitButton.disabled = false;
        alert("Something went wrong. Please try again.");
    }

});
// Admin Dashboard

const viewApplicationsBtn = document.getElementById("viewApplicationsBtn");
const applicationsList = document.getElementById("applicationsList");

viewApplicationsBtn.addEventListener("click", function() {

    const applications = JSON.parse(
        localStorage.getItem("applications") || "[]"
    );
    document.getElementById("totalApplications").textContent =
    applications.length;

    applicationsList.innerHTML = "";

    if (applications.length === 0) {
        applicationsList.textContent = "No applications found.";
        return;
    }

    applications.forEach(function(app, index) {

        const card = document.createElement("div");
        card.className = "application-card";

        const heading = document.createElement("h3");
        heading.textContent = "Application " + (index + 1);

        const details = document.createElement("p");
        details.textContent =
            "Name: " + app.name +
            " | Email: " + app.email +
            " | Phone: " + app.phone +
            " | Internship: " + app.internship +
          " | Resume: " + app.resume +
" | Applied Date: " + (app.date || "Not Available");

       const deleteBtn = document.createElement("button");

deleteBtn.textContent = "Delete Application";

deleteBtn.addEventListener("click", function() {

    if (confirm("Are you sure you want to delete this application?")) {

        applications.splice(index, 1);

        localStorage.setItem(
            "applications",
            JSON.stringify(applications)
        );

        viewApplicationsBtn.click();
    }

});


card.appendChild(heading);
card.appendChild(details);
card.appendChild(deleteBtn);

applicationsList.appendChild(card);

    });

});
// Automatic Application Counter

function updateApplicationCounter() {
    const applications = JSON.parse(
        localStorage.getItem("applications") || "[]"
    );

    const totalApplications =
        document.getElementById("totalApplications");

    if (totalApplications) {
        totalApplications.textContent = applications.length;
    }
}

updateApplicationCounter();
// Back To Top Feature

const backToTop = document.getElementById("backToTop");

backToTop.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
// Show Back To Top Button on Scroll

window.addEventListener("scroll", function() {
    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});
// Sort Internships by Stipend

const sortInternships = document.getElementById("sortInternships");

const internshipContainer = document.querySelector(".internship-container");

const originalCardOrder = Array.from(internshipCards);

sortInternships.addEventListener("change", function() {

    let sortedCards = [...originalCardOrder];

    if (sortInternships.value === "high") {
        sortedCards.sort(function(a, b) {
            const stipendA = Number(
                a.querySelectorAll("p")[2].textContent.replace(/[^\d]/g, "")
            );

            const stipendB = Number(
                b.querySelectorAll("p")[2].textContent.replace(/[^\d]/g, "")
            );

            return stipendB - stipendA;
        });
    }

    else if (sortInternships.value === "low") {
        sortedCards.sort(function(a, b) {
            const stipendA = Number(
                a.querySelectorAll("p")[2].textContent.replace(/[^\d]/g, "")
            );

            const stipendB = Number(
                b.querySelectorAll("p")[2].textContent.replace(/[^\d]/g, "")
            );

            return stipendA - stipendB;
        });
    }

    sortedCards.forEach(function(card) {
        internshipContainer.appendChild(card);
    });

});

// Save Internship Feature

const saveButtons = document.querySelectorAll(".saveBtn");

saveButtons.forEach(function(button) {

    const card = button.closest(".internship-card");
    const internshipName = card.querySelector("h3").textContent;

    let savedInternships = JSON.parse(
        localStorage.getItem("savedInternships") || "[]"
    );

    if (savedInternships.includes(internshipName)) {
        button.textContent = "♥ Saved";
    }

    button.addEventListener("click", function() {

        let saved = JSON.parse(
            localStorage.getItem("savedInternships") || "[]"
        );

        if (saved.includes(internshipName)) {
            saved = saved.filter(function(name) {
                return name !== internshipName;
            });

            button.textContent = "♡ Save Internship";

        } else {
            saved.push(internshipName);
            button.textContent = "♥ Saved";
        }

        localStorage.setItem(
            "savedInternships",
            JSON.stringify(saved)
        );

    });

});