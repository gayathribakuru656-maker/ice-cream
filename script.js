```javascript
/* =========================================
   ANVISHA ICE CREAM PARLOUR
   MAIN JAVASCRIPT
========================================= */


/* =========================================
   MOBILE NAVIGATION
========================================= */

const navLinks = document.querySelector(".nav-links");

if (navLinks) {
    const navToggle = document.createElement("button");

    navToggle.innerHTML = "☰";
    navToggle.className = "menu-toggle";

    const navbar = document.querySelector(".navbar");

    if (navbar) {
        navbar.insertBefore(navToggle, navLinks);

        navToggle.addEventListener("click", function () {
            navLinks.classList.toggle("show");
        });
    }
}


/* =========================================
   ORDER BUTTONS
========================================= */

const orderButtons = document.querySelectorAll(
    ".order-btn, .card-content button, .item-bottom button"
);

orderButtons.forEach(function (button) {

    button.addEventListener("click", function (event) {

        event.preventDefault();

        const card = button.closest(
            ".icecream-card, .menu-card"
        );

        let productName = "your favourite ice cream";

        if (card) {

            const productTitle = card.querySelector("h3");

            if (productTitle) {
                productName = productTitle.textContent;
            }
        }

        showMessage(
            "🍦 " + productName +
            " added to your order!"
        );

    });

});


/* =========================================
   SUCCESS MESSAGE
========================================= */

function showMessage(message) {

    const oldMessage = document.querySelector(".success-message");

    if (oldMessage) {
        oldMessage.remove();
    }

    const messageBox = document.createElement("div");

    messageBox.className = "success-message";

    messageBox.textContent = message;

    document.body.appendChild(messageBox);

    setTimeout(function () {

        messageBox.classList.add("hide");

        setTimeout(function () {
            messageBox.remove();
        }, 400);

    }, 2500);
}


/* =========================================
   LOGIN FORM
========================================= */

const loginForm = document.querySelector(
    "#login-email"
);

if (loginForm) {

    const form = loginForm.closest("form");

    if (form) {

        form.addEventListener("submit", function (event) {

            event.preventDefault();

            const email =
                document.querySelector("#login-email").value.trim();

            const password =
                document.querySelector("#login-password").value.trim();


            if (email === "" || password === "") {

                showMessage(
                    "⚠️ Please enter email and password."
                );

                return;
            }


            if (!email.includes("@")) {

                showMessage(
                    "⚠️ Please enter a valid email address."
                );

                return;
            }


            if (password.length < 6) {

                showMessage(
                    "⚠️ Password must contain at least 6 characters."
                );

                return;
            }


            showMessage(
                "✅ Login successful! Welcome to Anvisha."
            );

        });

    }
}


/* =========================================
   SIGN UP BUTTON
========================================= */

const signupButton =
    document.querySelector(".signup-btn");

if (signupButton) {

    signupButton.addEventListener("click", function () {

        showMessage(
            "🎉 Your account registration page is ready!"
        );

    });

}


/* =========================================
   ORDER FORM VALIDATION
========================================= */

const orderForm =
    document.querySelector(".order-form");

if (orderForm) {

    orderForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name =
            document.querySelector("#name").value.trim();

        const phone =
            document.querySelector("#phone").value.trim();

        const flavour =
            document.querySelector("#flavour").value;

        const quantity =
            document.querySelector("#quantity").value;


        if (name === "") {

            showMessage(
                "⚠️ Please enter your name."
            );

            return;
        }


        if (phone.length < 10) {

            showMessage(
                "⚠️ Please enter a valid phone number."
            );

            return;
        }


        if (flavour === "") {

            showMessage(
                "🍨 Please select an ice cream."
            );

            return;
        }


        if (quantity < 1) {

            showMessage(
                "⚠️ Quantity must be at least 1."
            );

            return;
        }


        showMessage(
            "🎉 Order placed successfully!"
        );

        orderForm.reset();

    });

}


/* =========================================
   GALLERY IMAGE EFFECT
========================================= */

const galleryImages =
    document.querySelectorAll(".gallery-item img");

galleryImages.forEach(function (image) {

    image.addEventListener("click", function () {

        const lightbox =
            document.createElement("div");

        lightbox.className = "lightbox";

        const largeImage =
            document.createElement("img");

        largeImage.src = image.src;

        largeImage.alt = image.alt;

        lightbox.appendChild(largeImage);

        document.body.appendChild(lightbox);


        lightbox.addEventListener("click", function () {

            lightbox.remove();

        });

    });

});


/* =========================================
   NEWSLETTER / STAY CONNECTED
========================================= */

const emailInputs =
    document.querySelectorAll(
        'input[type="email"]'
    );

emailInputs.forEach(function (input) {

    input.addEventListener("blur", function () {

        if (
            input.value !== "" &&
            !input.value.includes("@")
        ) {

            input.style.borderColor = "#e75480";

        } else {

            input.style.borderColor = "";

        }

    });

});


/* =========================================
   SCROLL ANIMATION
========================================= */

const animatedElements =
    document.querySelectorAll(
        ".icecream-card, .menu-card, .gallery-item, .feature"
    );

const observer =
    new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "show-animation"
                    );

                }

            });

        },
        {
            threshold: 0.15
        }
    );


animatedElements.forEach(function (element) {

    observer.observe(element);

});


/* =========================================
   CURRENT YEAR
========================================= */

const yearElements =
    document.querySelectorAll(".current-year");

yearElements.forEach(function (element) {

    element.textContent =
        new Date().getFullYear();

});
```
