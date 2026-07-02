$(document).ready(function () {

    // ===============================
    // Check Login
    // ===============================

    if (localStorage.getItem("isLoggedIn") !== "true") {

        alert("Please login first.");
        window.location.href = "login.html";
        return;
    }

    // ===============================
    // Display User Info
    // ===============================

    $("#displayName").text(localStorage.getItem("fullname"));
    $("#displayEmail").text(localStorage.getItem("userEmail"));

    $("#fullname").val(localStorage.getItem("fullname"));
    $("#email").val(localStorage.getItem("userEmail"));

    // ===============================
    // Load Profile
    // ===============================

    loadProfile();

    function loadProfile() {

        $.ajax({

            url: "php/profile.php",

            type: "POST",

            dataType: "json",

            timeout: 10000,

            data: {

                token: localStorage.getItem("token"),
                action: "fetch"

            },

            success: function (data) {

                console.log("Fetch Response:", data);

                if (data.status === "success") {

                    $("#fullname").val(data.fullname || "");
                    $("#email").val(data.email || "");
                    $("#dob").val(data.dob || "");
                    $("#age").val(data.age || "");
                    $("#phone").val(data.phone || "");
                    $("#profession").val(data.profession || "");
                    $("#address").val(data.address || "");

                } else {

                    alert(data.message || "Unable to load profile.");

                }

            },

            error: function (xhr, status, error) {

                console.error("Fetch Error");
                console.log("Status:", status);
                console.log("Error:", error);
                console.log("Response:", xhr.responseText);

                alert("Unable to load profile.");

            }

        });

    }

    // ===============================
    // Calculate Age
    // ===============================

    $("#dob").change(function () {

        let dob = new Date($(this).val());

        let today = new Date();

        let age = today.getFullYear() - dob.getFullYear();

        let month = today.getMonth() - dob.getMonth();

        if (month < 0 || (month === 0 && today.getDate() < dob.getDate())) {

            age--;

        }

        $("#age").val(age);

    });

    // ===============================
    // Update Profile
    // ===============================

    $("#profileForm").submit(function (e) {

        e.preventDefault();

        $(".save-btn")
            .prop("disabled", true)
            .html(`
                <span class="spinner-border spinner-border-sm"></span>
                Saving...
            `);

        $.ajax({

            url: "php/profile.php",

            type: "POST",

            dataType: "json",

            timeout: 10000,

            data: {

                token: localStorage.getItem("token"),

                action: "update",

                fullname: $("#fullname").val(),

                dob: $("#dob").val(),

                age: $("#age").val(),

                phone: $("#phone").val(),

                profession: $("#profession").val(),

                address: $("#address").val()

            },

            success: function (data) {

                console.log("Update Response:", data);

                if (data.status === "success") {

                    localStorage.setItem("fullname", $("#fullname").val());

                    $("#displayName").text($("#fullname").val());

                    alert("✅ Profile Updated Successfully");

                } else {

                    alert(data.message || "Profile update failed.");

                }

            },

            error: function (xhr, status, error) {

                console.error("Update Error");
                console.log("Status:", status);
                console.log("Error:", error);
                console.log("Response:", xhr.responseText);

                alert("Server Error.\n\nCheck Console (F12).");

            },

            complete: function () {

                $(".save-btn")
                    .prop("disabled", false)
                    .html(`
                        <i class="bi bi-floppy-fill"></i>
                        Update Profile
                    `);

            }

        });

    });

    // ===============================
    // Logout
    // ===============================

    $("#logoutBtn").click(function () {

        if (confirm("Are you sure you want to logout?")) {

            $.ajax({

                url: "php/logout.php",

                type: "POST",

                data: {

                    token: localStorage.getItem("token")

                },

                complete: function () {

                    localStorage.clear();

                    window.location.href = "login.html";

                }

            });

        }

    });

});