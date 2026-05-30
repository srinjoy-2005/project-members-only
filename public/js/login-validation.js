(function () {
    const form = document.getElementById("login-form");
    const errorsBox = document.getElementById("validation-errors");
    const backButton = document.querySelector('.back-button')

    if (!form || !errorsBox) {
        return;
    }

    const username = document.getElementById("username");
    const password = document.getElementById("password");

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
        const userNameValue = username.value.trim();
        const passwordValue = password.value;

        if (!userNameValue || !passwordValue) {
            messages.push("Username and password are required.");
        }

        if (passwordValue && passwordValue.length < 6) {
            messages.push("Password must be at least 6 characters long.");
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
