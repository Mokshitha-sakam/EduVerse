document.addEventListener("DOMContentLoaded", function () {

    /* =========================
       CONTACT FORM VALIDATION
    ========================== */

    const form = document.querySelector("form");

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            let inputs = form.querySelectorAll("input, textarea");
            let isEmpty = false;

            inputs.forEach(input => {
                if (input.value.trim() === "") {
                    isEmpty = true;
                }
            });

            if (isEmpty) {
                alert("⚠ Please fill all fields!");
            } else {
                alert("✅ Message sent successfully!");
                form.reset();
            }
        });
    }


    /* =========================
       COURSE ENROLL BUTTONS
    ========================== */

    let buttons = document.querySelectorAll(".enroll-btn");

    buttons.forEach(btn => {
        btn.addEventListener("click", function () {

            if (btn.innerText === "Enroll Now") {
                btn.innerText = "Enrolled ✔";
                btn.style.background = "green";
                alert("Successfully Enrolled!");
            } 
            else {
                alert("You are already enrolled!");
            }

        });
    });

});