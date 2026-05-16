function assignCase() {
    const case_id = document.getElementById("case_id").value;
    const officer_id = document.getElementById("officer_id").value;

    fetch("http://localhost:3000/cases/assign", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ case_id, officer_id })
    })
    .then(res => res.text())
    .then(data => alert(data));
}