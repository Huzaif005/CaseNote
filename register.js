function register() {
    const station_name = document.getElementById("station_name").value;
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (!station_name || !username || !password) {
        alert("Please fill in all fields");
        return;
    }

    fetch("http://localhost:3000/auth/register", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ station_name, username, password })
    })
    .then(async res => {
        if (!res.ok) {
            const err = await res.text();
            throw new Error(err);
        }
        return res.json();
    })
    .then(data => {
        alert(data.message);
        if (data.message === "Registration successful") {
            window.location.href = "login.html";
        }
    })
    .catch(err => alert("Error: " + err.message));
}
