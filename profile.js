// 1. Get IDs from storage
const employeeId = localStorage.getItem('employeeId');
const username = localStorage.getItem('username');

if (!employeeId) {
    window.location.href = "login.html";
}

// 2. Fetch Employee Details
async function loadProfile() {
    try {
        const res = await fetch(`http://localhost:8080/api/employees/${employeeId}`);
        if (!res.ok) throw new Error("Failed to load profile");

        const emp = await res.json();

        // Update UI - Backend returns snake_case
        document.getElementById('profileUsername').textContent = `${emp.first_name} ${emp.last_name}`;
        document.getElementById('profileId').textContent = emp.id;

        const infoContainer = document.querySelector('.profile-card');
        // Check if we already added them to avoid dupes if re-run
        if (!document.getElementById('deptInfo')) {
            const detailsHtml = `
                <p id="deptInfo" style="margin: 5px 0; color: #666;">${emp.department || 'N/A'}</p>
                <p id="emailInfo" style="margin: 5px 0; color: #666;">${emp.email || 'N/A'}</p>
                <p id="contactInfo" style="margin: 5px 0; color: #666;">${emp.contact_no || 'N/A'}</p>
            `;
            // Insert after ID
            document.getElementById('profileId').insertAdjacentHTML('afterend', detailsHtml);
        }

    } catch (err) {
        console.error(err);
    }
}

// 3. Load Stats
async function loadStats() {
    try {
        const res = await fetch(`http://localhost:8080/api/wellnesslogs?employee_id=${employeeId}`);
        if (!res.ok) return; // distinct fail silently or show 0

        const logs = await res.json();

        // Simple stats calculation
        let meals = 0;
        let workouts = 0;
        let meditations = 0;
        let totalSleep = 0;
        let sleepCount = 0;

        // For "this week" logic, we'd need date comparison. 
        // For now, let's show Total to be consistent with Dashboard, 
        // or we can filter if we want to be fancy. 
        // Let's do a simple "last 7 days" filter if possible, otherwise just total.

        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

        logs.forEach(log => {
            const logDate = new Date(log.log_date);
            const isRecent = logDate >= oneWeekAgo;

            if (isRecent) {
                if (log.meals_logged) meals += log.meals_logged;
                if (log.workouts) workouts += log.workouts;
            }

            // Count all time or recent? UI says "this week". Let's stick to recent for these.

            if (log.mood) meditations++; // All time or recent? Let's do all time for "Meditations" count

            if (log.sleep_hours) {
                totalSleep += log.sleep_hours;
                sleepCount++;
            }
        });

        const avgSleep = sleepCount > 0 ? (totalSleep / sleepCount).toFixed(1) : 0;

        // Update UI
        document.getElementById('recentMeals').textContent = `Meals this week: ${meals}`;
        document.getElementById('recentWorkouts').textContent = `Workouts this week: ${workouts}`;
        document.getElementById('recentMeditations').textContent = `Total Meditations: ${meditations}`;
        document.getElementById('recentSleep').textContent = `Sleep avg: ${avgSleep} hrs/night`;

    } catch (err) {
        console.error("Failed to load stats", err);
    }
}

loadStats();


// Change password form handler
document.getElementById('passwordForm').onsubmit = async function (e) {
    e.preventDefault();
    const newPw = document.getElementById('newPassword').value.trim();
    const msg = document.getElementById('pwMessage');

    if (newPw.length < 6) {
        msg.textContent = "New password must be at least 6 characters.";
        return;
    }
    msg.textContent = "Changing password...";

    try {
        const response = await fetch('http://localhost:8080/api/users/updatePassword', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: username, newPassword: newPw })
        });

        if (response.ok) {
            msg.style.color = "#080";
            msg.textContent = "Password updated!";
            document.getElementById('passwordForm').reset();
        } else {
            const data = await response.json();
            msg.textContent = data.message || "Update failed";
        }
    } catch (e) {
        msg.textContent = "Update failed";
    }
};

// Logout action
document.getElementById('logoutBtn').onclick = function () {
    localStorage.removeItem('username');
    localStorage.removeItem('employeeId');
    window.location.href = "login.html";
};
