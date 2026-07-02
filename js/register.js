$(document).ready(function () {

    // ==========================
    // Show / Hide Password
    // ==========================

    $("#togglePassword").click(function () {

        let password = $("#password");

        let icon = $(this).find("i");

        if (password.attr("type") === "password") {

            password.attr("type", "text");

            icon.removeClass("bi-eye");
            icon.addClass("bi-eye-slash");

        } else {

            password.attr("type", "password");

            icon.removeClass("bi-eye-slash");
            icon.addClass("bi-eye");

        }

    });

    // ==========================
    // Password Strength
    // ==========================

    $("#password").keyup(function () {

        let password = $(this).val();

        let strength = 0;

        if (password.length >= 8)
            strength++;

        if (/[A-Z]/.test(password))
            strength++;

        if (/[a-z]/.test(password))
            strength++;

        if (/[0-9]/.test(password))
            strength++;

        if (/[^A-Za-z0-9]/.test(password))
            strength++;

        let percent = (strength / 5) * 100;

        $("#strengthBar").css("width", percent + "%");

        if (strength <= 2) {

            $("#passwordStrength")
                .text("Weak Password")
                .css("color", "#ff4d4d");

        }
        else if (strength <= 4) {

            $("#passwordStrength")
                .text("Medium Password")
                .css("color", "#ffcc00");

        }
        else {

            $("#passwordStrength")
                .text("Strong Password")
                .css("color", "#22c55e");

        }

    });

    // ==========================
    // Register Form
    // ==========================

    $("#registerForm").submit(function (e) {

        e.preventDefault();

        $(".error").text("");

        let fullname = $("#fullname").val().trim();

        let email = $("#email").val().trim();

        let password = $("#password").val();

        let confirmPassword = $("#confirmPassword").val();

        let emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        let valid = true;

        // Name Validation

        if (fullname === "") {

            $("#nameError").text("Full name is required");

            valid = false;

        }

        // Email Validation

        if (!emailPattern.test(email)) {

            $("#emailError").text("Enter a valid email");

            valid = false;

        }

        // Password Validation

        if (password.length < 8) {

            $("#passwordStrength")
                .text("Minimum 8 characters")
                .css("color", "#ff4d4d");

            valid = false;

        }

        // Confirm Password

        if (password !== confirmPassword) {

            $("#confirmError")
                .text("Passwords do not match");

            valid = false;

        }

        if (!valid)
            return;

        // Loading State

        $(".register-btn")
            .html(`
            <span class="spinner-border spinner-border-sm"></span>
            Creating Account...
        `);

        $(".register-btn").prop("disabled", true);

        // ==========================
        // AJAX
        // ==========================

        $.ajax({

            url: "php/register.php",

            method: "POST",

            data: {

                fullname: fullname,

                email: email,

                password: password

            },

            success: function (response) {

                response = response.trim();

                if (response === "success") {

                    alert("Registration Successful 🎉");

                    window.location.href = "login.html";

                } else {

                    alert(response);

                }

            },

            error: function () {

                alert("Server Error");

            },

            complete: function () {

                $(".register-btn")
                    .html(`
                    <i class="bi bi-person-plus-fill"></i>
                    Create Account
                `);

                $(".register-btn").prop("disabled", false);

            }

        });

    });

});