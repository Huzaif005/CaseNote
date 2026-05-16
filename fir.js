function addCaseWithCriminal() {
    const title = document.getElementById("title").value;
    const desc = document.getElementById("desc").value;
    const criminalName = document.getElementById("criminalName").value;
    const criminalAge = document.getElementById("criminalAge").value;
    const criminalAddress = document.getElementById("criminalAddress").value;
    const crimeHistory = document.getElementById("crimeHistory").value;
    const jailTime = document.getElementById("jailTime").value;

    if (!title || !criminalName) {
        alert("Case Title and Criminal Name are required!");
        return;
    }

    fetch("http://localhost:3000/cases/add", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ 
            title, 
            description: desc,
            criminalName,
            criminalAge,
            criminalAddress,
            crimeHistory,
            jailTime
        })
    })
    .then(res => res.text())
    .then(data => {
        alert(data);
        window.location.href = "view_cases.html";
    })
    .catch(err => alert(err));
}