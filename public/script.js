
/* =========================================
   CET138 FULL STACK DEVELOPMENT
   Assignment 1 - Portfolio
   JavaScript File
========================================= */


/* 1. Interactive Message Demonstration */

function changeMessage() {

    const message = document.getElementById("message");

    message.textContent =
        "Great! JavaScript successfully changed this webpage content.";

    message.style.color = "#2563eb";

    message.style.fontWeight = "bold";
}


/* 2. Simple Addition Calculator */

function calculateSum() {

    const number1 = document.getElementById("number1").value;

    const number2 = document.getElementById("number2").value;

    const result = document.getElementById("result");

    if (number1.trim() === "" || number2.trim() === "") {

        result.textContent = "Please enter both numbers.";

        result.style.color = "red";

        return;
    }

    const firstNumber = Number(number1);

    const secondNumber = Number(number2);

    if (!Number.isFinite(firstNumber) ||
        !Number.isFinite(secondNumber)) {

        result.textContent = "Please enter valid numbers.";

        result.style.color = "red";

        return;
    }

    const sum = firstNumber + secondNumber;

    result.textContent = "Result: " + sum;

    result.style.color = "green";
}


/* 3. Current Date and Time */

function showDateTime() {

    const dateTime = document.getElementById("dateTime");

    const now = new Date();

    dateTime.textContent =
        now.toLocaleString();

}


/* 4. Contact Form - Backend Integration */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const status =
            document.getElementById("contactStatus");

        const submitButton =
            contactForm.querySelector('button[type="submit"]');

        const formData = {

            name: document.getElementById("name").value.trim(),

            email: document.getElementById("email").value.trim(),

            message: document.getElementById("contactMessage").value.trim()

        };


        /* Basic Form Validation */

        if (!formData.name ||
            !formData.email ||
            !formData.message) {

            status.textContent =
                "Please complete all fields.";

            status.style.color = "red";

            return;
        }


        /* Send Request to Backend */

        try {

            submitButton.disabled = true;

            submitButton.textContent = "Sending...";

            status.textContent = "Sending your message...";

            status.style.color = "#2563eb";


            const response = await fetch("/api/contact", {

                method: "POST",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify(formData)

            });


            const data = await response.json();


            if (!response.ok) {

                throw new Error(
                    data.message || "Unable to send your message."
                );

            }


            status.textContent =
                data.message || "Your message was sent successfully!";

            status.style.color = "green";

            contactForm.reset();


        } catch (error) {

            console.error("Contact form error:", error);

            status.textContent =
                error.message ||
                "Something went wrong. Please try again.";

            status.style.color = "red";


        } finally {

            submitButton.disabled = false;

            submitButton.textContent = "Send Message";

        }

    });

}
