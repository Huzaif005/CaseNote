document.addEventListener("DOMContentLoaded", fetchCases);

function fetchCases() {
    fetch("http://localhost:3000/cases")
    .then(res => res.json())
    .then(data => {
        const container = document.getElementById("cases-container");
        container.innerHTML = "";
        
        if (data.length === 0) {
            container.innerHTML = "<p>No cases found.</p>";
            return;
        }

        data.forEach(c => {
            const div = document.createElement("div");
            div.className = "case-card";
            div.innerHTML = `
                <div class="case-header">
                    <h3>Case #${c.case_id}: ${c.title}</h3>
                    <span class="status-badge">${c.status}</span>
                </div>
                <div class="grid-info">
                    <div class="info-block">
                        <strong>Case Description:</strong>
                        <p>${c.description || 'N/A'}</p>
                    </div>
                    <div class="info-block">
                        <strong>Assigned Officer:</strong>
                        <p>${c.assigned_officer || 'Unassigned'}</p>
                    </div>
                </div>
                <div class="grid-info" style="border-top: 1px solid rgba(255,255,255,0.05); padding-top: 1rem;">
                    <div class="info-block">
                        <strong>Criminal Profile:</strong>
                        <p>Name: ${c.criminal_name || 'Unknown'}</p>
                        <p>History: ${c.crime_history || 'None'}</p>
                    </div>
                    <div class="info-block">
                        <strong>Jail Time Assigned:</strong>
                        <p>${c.time_spent_in_jail || '0 days'}</p>
                    </div>
                </div>
                <div class="card-actions">
                    <button class="btn btn-edit">Edit Case</button>
                    <button class="btn btn-delete">Cancel Case</button>
                </div>
            `;
            
            const btnEdit = div.querySelector('.btn-edit');
            const btnDelete = div.querySelector('.btn-delete');
            
            btnEdit.onclick = () => editCase(c.case_id, c.title || '', c.status, c.description || '');
            btnDelete.onclick = () => deleteCase(c.case_id);
            
            container.appendChild(div);
        });
    });
}

function deleteCase(id) {
    if (confirm("Are you sure you want to completely remove this case?")) {
        fetch(`http://localhost:3000/cases/delete/${id}`, {
            method: "DELETE"
        })
        .then(res => res.text())
        .then(data => {
            alert(data);
            fetchCases(); // reload
        });
    }
}

function editCase(id, currentTitle, currentStatus, currentDesc) {
    document.getElementById('editCaseId').value = id;
    document.getElementById('editTitle').value = currentTitle;
    document.getElementById('editStatus').value = currentStatus;
    document.getElementById('editDesc').value = currentDesc;
    
    document.getElementById('modalTitle').innerText = 'Edit Case #' + id;
    document.getElementById('editModal').style.display = 'flex';
}

function closeEditModal() {
    document.getElementById('editModal').style.display = 'none';
}

function saveCaseEdit() {
    const id = document.getElementById('editCaseId').value;
    const title = document.getElementById('editTitle').value;
    const status = document.getElementById('editStatus').value;
    const desc = document.getElementById('editDesc').value;

    fetch(`http://localhost:3000/cases/update/${id}`, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ title: title, description: desc, status: status })
    })
    .then(res => res.text())
    .then(data => {
        alert(data);
        closeEditModal();
        fetchCases();
    });
}