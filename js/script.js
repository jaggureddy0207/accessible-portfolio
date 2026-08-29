/* =========================================================
   JAGADEESWARI BATHENA — ACCESSIBLE PORTFOLIO
   JavaScript
   ========================================================= */

"use strict";


/* =========================================================
   CONTACT FORM
   ========================================================= */

const contactForm = document.getElementById("contact-form");

const formStatus = document.getElementById("form-status");


if (contactForm) {

    const nameInput = document.getElementById("name");

    const emailInput = document.getElementById("email");

    const subjectInput = document.getElementById("subject");

    const messageInput = document.getElementById("message");

    const consentInput = document.getElementById("consent");


    /* =====================================================
       ERROR ELEMENTS
       ===================================================== */

    const nameError = document.getElementById("name-error");

    const emailError = document.getElementById("email-error");

    const subjectError = document.getElementById("subject-error");

    const messageError = document.getElementById("message-error");

    const consentError = document.getElementById("consent-error");


    /* =====================================================
       CLEAR ALL ERRORS
       ===================================================== */

    function clearErrors() {

        nameError.textContent = "";

        emailError.textContent = "";

        subjectError.textContent = "";

        messageError.textContent = "";

        consentError.textContent = "";


        nameInput.removeAttribute("aria-invalid");

        emailInput.removeAttribute("aria-invalid");

        subjectInput.removeAttribute("aria-invalid");

        messageInput.removeAttribute("aria-invalid");

        consentInput.removeAttribute("aria-invalid");


        formStatus.textContent = "";

        formStatus.className = "form-status";

    }


    /* =====================================================
       SHOW ERROR
       ===================================================== */

    function showError(input, errorElement, message) {

        input.setAttribute(
            "aria-invalid",
            "true"
        );

        errorElement.textContent = message;

    }


    /* =====================================================
       EMAIL VALIDATION
       ===================================================== */

    function isValidEmail(email) {

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        return emailPattern.test(email);

    }


    /* =====================================================
       FORM SUBMIT
       ===================================================== */

    contactForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            clearErrors();


            const name =
                nameInput.value.trim();

            const email =
                emailInput.value.trim();

            const subject =
                subjectInput.value.trim();

            const message =
                messageInput.value.trim();

            const consent =
                consentInput.checked;


            let isValid = true;

            let firstInvalidField = null;


            /* =============================================
               NAME
               ============================================= */

            if (name.length < 2) {

                showError(
                    nameInput,
                    nameError,
                    "Please enter your full name."
                );

                isValid = false;

                firstInvalidField =
                    firstInvalidField || nameInput;

            }


            /* =============================================
               EMAIL
               ============================================= */

            if (!isValidEmail(email)) {

                showError(
                    emailInput,
                    emailError,
                    "Please enter a valid email address."
                );

                isValid = false;

                firstInvalidField =
                    firstInvalidField || emailInput;

            }


            /* =============================================
               SUBJECT
               ============================================= */

            if (subject.length < 3) {

                showError(
                    subjectInput,
                    subjectError,
                    "Please enter a subject."
                );

                isValid = false;

                firstInvalidField =
                    firstInvalidField || subjectInput;

            }


            /* =============================================
               MESSAGE
               ============================================= */

            if (message.length < 10) {

                showError(
                    messageInput,
                    messageError,
                    "Please enter a message with at least 10 characters."
                );

                isValid = false;

                firstInvalidField =
                    firstInvalidField || messageInput;

            }


            /* =============================================
               CONSENT
               ============================================= */

            if (!consent) {

                showError(
                    consentInput,
                    consentError,
                    "Please confirm the information before submitting."
                );

                isValid = false;

                firstInvalidField =
                    firstInvalidField || consentInput;

            }


            /* =============================================
               INVALID FORM
               ============================================= */

            if (!isValid) {

                formStatus.textContent =
                    "Please correct the errors in the form.";

                formStatus.className =
                    "form-status error";


                if (firstInvalidField) {

                    firstInvalidField.focus();

                }

                return;

            }


            /* =============================================
               SUCCESS
               ============================================= */

            formStatus.textContent =
                "Thank you! Your message has been submitted successfully.";

            formStatus.className =
                "form-status success";


            /*

                NOTE:

                This is a front-end portfolio form.
                It does not send an actual email yet.

                Later we can connect it to:
                - Formspree
                - EmailJS
                - Netlify Forms
                - Your own backend

            */


            contactForm.reset();

        }
    );


    /* =====================================================
       LIVE VALIDATION
       ===================================================== */

    nameInput.addEventListener(
        "input",
        function () {

            if (this.value.trim().length >= 2) {

                this.removeAttribute("aria-invalid");

                nameError.textContent = "";

            }

        }
    );


    emailInput.addEventListener(
        "input",
        function () {

            if (isValidEmail(this.value.trim())) {

                this.removeAttribute("aria-invalid");

                emailError.textContent = "";

            }

        }
    );


    subjectInput.addEventListener(
        "input",
        function () {

            if (this.value.trim().length >= 3) {

                this.removeAttribute("aria-invalid");

                subjectError.textContent = "";

            }

        }
    );


    messageInput.addEventListener(
        "input",
        function () {

            if (this.value.trim().length >= 10) {

                this.removeAttribute("aria-invalid");

                messageError.textContent = "";

            }

        }
    );


    consentInput.addEventListener(
        "change",
        function () {

            if (this.checked) {

                this.removeAttribute("aria-invalid");

                consentError.textContent = "";

            }

        }
    );

}


/* =========================================================
   CURRENT YEAR
   ========================================================= */

const copyrightYear =
    document.querySelector(".copyright p");


if (copyrightYear) {

    const currentYear =
        new Date().getFullYear();

    copyrightYear.innerHTML =
        `&copy; ${currentYear} Jagadeeswari Bathena. All rights reserved.`;

}


/* =========================================================
   KEYBOARD ACCESSIBILITY
   ========================================================= */

/*
   Keyboard users can navigate naturally using:

   TAB       → Move forward
   SHIFT+TAB → Move backward
   ENTER     → Activate links/buttons
   SPACE     → Activate buttons/checkboxes
*/


document.addEventListener(
    "keydown",
    function (event) {

        /*
           Escape key can remove focus from
           elements when needed.
        */

        if (event.key === "Escape") {

            const activeElement =
                document.activeElement;

            if (
                activeElement &&
                typeof activeElement.blur === "function"
            ) {

                activeElement.blur();

            }

        }

    }
);