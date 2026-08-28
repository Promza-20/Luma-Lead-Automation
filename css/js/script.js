  // ========================================
// LEAD FORM
// ========================================

// Find the lead form and message elements
// from the HTML document.

const leadForm = document.getElementById("leadForm");

const formMessage = document.getElementById("formMessage");


// ========================================
// FORM SUBMISSION
// ========================================

// Listen for the user submitting the form.

leadForm.addEventListener("submit", function(event) {

    // Prevent the browser from refreshing the page.

    event.preventDefault();


    // Retrieve the information entered by the user.

    const name =
        document.getElementById("name").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const business =
        document.getElementById("business").value.trim();


    // Validate that all fields contain information.

    if (
        name === "" ||
        email === "" ||
        business === ""
    ) {

        formMessage.textContent =
            "Please complete all fields.";

        return;
    }


    // In a production application, this information
    // would be sent to a webhook or backend service.
    //
    // For this portfolio demonstration, we simulate
    // the successful first stage of the workflow.

    console.log("New Lead:");

    console.log({
        name: name,
        email: email,
        business: business
    });


    // Show confirmation to the user.

    formMessage.textContent =
        "Lead captured successfully!";


    // Clear the form after submission.

    leadForm.reset();

});