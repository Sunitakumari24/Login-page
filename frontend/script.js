function signup() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    // 🔥 Empty Check
    if (name === "" || email === "" || password === "" || confirmPassword === "") {
        document.getElementById("message").innerText = "Please fill all fields";
        return;
    }

    // 🔥 Password Match Check
    if (password !== confirmPassword) {
        document.getElementById("message").innerText = "Passwords do not match";
        return;
    }

    // 🔥 Agar sab sahi hai
    fetch("http://localhost:5000/signup", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: name,
            email: email,
            password: password
        })
    })
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        document.getElementById("message").innerText = data.message;
    });
}
