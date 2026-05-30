(function () {
    const form = document.getElementById("signup-form");
    const errorsBox = document.getElementById("validation-errors");
    const backButton = document.querySelector('.back-button')

    if (!form || !errorsBox) {
        return;
    }

    const fullname = document.getElementById("fullname");
    const username = document.getElementById("username");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirm-password");

    function renderErrors(messages) {
        if (!messages.length) {
            errorsBox.classList.remove("is-visible");
            errorsBox.innerHTML = "";
            return;
        }

        const listItems = messages.map((msg) => "<li>" + msg + "</li>").join("");
        errorsBox.innerHTML = "<ul>" + listItems + "</ul>";
        errorsBox.classList.add("is-visible");
    }

    function getClientErrors() {
        const messages = [];
        const fullNameValue = fullname.value.trim();
        const userNameValue = username.value.trim();
        const passwordValue = password.value;
        const confirmPasswordValue = confirmPassword.value;

        if (!fullNameValue || !userNameValue || !passwordValue || !confirmPasswordValue) {
            messages.push("All standard fields are required.");
        }

        if (passwordValue && passwordValue.length < 6) {
            messages.push("Password must be at least 6 characters long.");
        }

        if (passwordValue && confirmPasswordValue && passwordValue !== confirmPasswordValue) {
            messages.push("Passwords do not match.");
        }

        return messages;
    }

    form.addEventListener("submit", function (event) {
        const messages = getClientErrors();
        if (messages.length > 0) {
            event.preventDefault();
            renderErrors(messages);
        }
    });

    form.addEventListener("input", function () {
        if (errorsBox.classList.contains("is-visible")) {
            renderErrors(getClientErrors());
        }
    });

    form.addEventListener("keydown", function (event) {
        if (event.key === "Enter" && event.ctrlKey) {
            form.requestSubmit();
        }
    });

    backButton.addEventListener('click', (e)=>{
        window.location.href='/';
    })
})();
