// Get employee ID from localStorage (save it during login/register)
const employeeId = localStorage.getItem('employeeId');

// 1. Fetch all logs for this employee and display them in the table
async function loadLogs() {
  try {
    const res = await fetch(`http://localhost:8080/api/wellnesslogs?employee_id=${employeeId}`);
    if (!res.ok) throw new Error("No logs found");
    const logs = await res.json();
    const tbody = document.querySelector('#logTable tbody');
    tbody.innerHTML = "";
    logs.forEach(log => {
      const tr = document.createElement('tr');
      tr.innerHTML =
        `<td>${log.log_date}</td>
         <td>${log.mood}</td>
         <td>${log.stress_level}</td>
         <td>${log.sleep_hours}</td>
         <td>${log.notes || ""}</td>`;
      tbody.appendChild(tr);
    });
  } catch (err) {
    const tbody = document.querySelector('#logTable tbody');
    tbody.innerHTML = "<tr><td colspan='5'>No logs found.</td></tr>";
  }
}

// 2. Add new log and reload the log list on submission
document.getElementById('addLogForm').onsubmit = async function(e) {
  e.preventDefault();
  const logDate = document.getElementById('logDate').value;
  const mood = document.getElementById('mood').value.trim();
  const stress = parseInt(document.getElementById('stress').value, 10);
  const sleep = parseFloat(document.getElementById('sleep').value);
  const notes = document.getElementById('notes').value.trim();
  const msg = document.getElementById('logMessage');

  if (!logDate || !mood || !stress || isNaN(sleep)) {
    msg.textContent = "All required fields must be filled.";
    return;
  }
  msg.textContent = "Adding log...";

  try {
    const res = await fetch('http://localhost:8080/api/wellnesslogs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        employee_id: employeeId,
        log_date: logDate,
        mood: mood,
        stress_level: stress,
        sleep_hours: sleep,
        notes: notes
      })
    });
    if (!res.ok) throw new Error("Failed to add log");
    msg.style.color = "#080";
    msg.textContent = "Log added!";
    loadLogs();
    document.getElementById('addLogForm').reset();
  } catch (err) {
    msg.style.color = "#d33";
    msg.textContent = "Could not add log.";
  }
};

// 3. Initial load of logs when page is ready
window.onload = loadLogs;
