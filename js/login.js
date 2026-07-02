$(document).ready(function () {

    // ==========================
    // Show / Hide Password
    // ==========================

    $("#togglePassword").click(function () {

        let password = $("#password");
        let icon = $(this).find("i");

        if (password.attr("type") === "password") {

            password.attr("type", "text");
            icon.removeClass("bi-eye").addClass("bi-eye-slash");

        } else {

            password.attr("type", "password");
            icon.removeClass("bi-eye-slash").addClass("bi-eye");

        }

    });

    // ==========================
    // Login Form
    // ==========================

    $("#loginForm").submit(function (e) {

        e.preventDefault();

        $(".error").text("");

        let email = $("#email").val().trim();
        let password = $("#password").val();

        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        let valid = true;

        // Email Validation

        if (!emailPattern.test(email)) {

            $("#emailError").text("Please enter a valid email.");
            valid = false;

        }

        // Password Validation

        if (password.length < 8) {

            $("#passwordError").text("Password must be at least 8 characters.");
            valid = false;

        }

        if (!valid) return;

        // Loading Button

        $(".login-btn")
            .prop("disabled", true)
            .html(`
                <span class="spinner-border spinner-border-sm"></span>
                Signing In...
            `);

        // ==========================
        // AJAX LOGIN
        // ==========================

        $.ajax({

            url: "php/login.php",

            type: "POST",

            dataType: "json",

            data: {
                email: email,
                password: password
            },

            success: function (response) {

                if (response.status === "success") {

                    // Store Login Information

                    localStorage.setItem("isLoggedIn", "true");
                    localStorage.setItem("token", response.token);
                    localStorage.setItem("userId", response.user.id);
                    localStorage.setItem("fullname", response.user.fullname);
                    localStorage.setItem("userEmail", response.user.email);

                    // Remember Me

                    if ($("#remember").is(":checked")) {

                        localStorage.setItem("rememberMe", "true");

                    } else {

                        localStorage.removeItem("rememberMe");

                    }

                    // Success Message

                    alert(response.message);

                    // Redirect

                    window.location.href = "profile.html";

                } else {

                    alert(response.message);

                }

            },

            error: function (xhr) {

                console.log(xhr.responseText);

                alert("Unable to connect to the server.");

            },

            complete: function () {

                $(".login-btn")
                    .prop("disabled", false)
                    .html(`
                        <i class="bi bi-box-arrow-in-right"></i>
                        Login
                    `);

            }

        });

    });

});