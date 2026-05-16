function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    fetch("http://localhost:3000/auth/login", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ username, password })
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
        if (data.message === "Login successful") {
            // Save station info to local storage
            localStorage.setItem('station_id', data.station_id);
            localStorage.setItem('station_name', data.station_name);
            window.location.href = "dashboard.html";
        }
    })
    .catch(err => alert("Error: " + err.message));
}