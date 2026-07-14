function checkGrade() {

    let percentage = Number(document.getElementById("percentage").value);
    let result = document.getElementById("result");

    if (percentage >= 0 && percentage <= 100) {

        if (percentage >= 80) {
            result.innerHTML = "★ Grade: A+";
            result.style.color = "#22c55e";
        }
        else if (percentage >= 70) {
            result.innerHTML = "★ Grade: A";
            result.style.color = "#38bdf8";
        }
        else if (percentage >= 60) {
            result.innerHTML = "★ Grade: B";
            result.style.color = "#a855f7";
        }
        else if (percentage >= 50) {
            result.innerHTML = "★ Grade: C";
            result.style.color = "#f59e0b";
        }
        else {
            result.innerHTML = "✖ Grade: Fail";
            result.style.color = "#ef4444";
        }

    } else {
        result.innerHTML = "Please enter a valid percentage (0–100)";
        result.style.color = "#ffffff";
    }

}