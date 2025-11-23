// User info
const userName = localStorage.getItem('username') || "Employee";
const employeeId = localStorage.getItem('employeeId'); // Must be set during login
document.getElementById('welcomeMsg').textContent = `Welcome, ${userName}`;

if (!employeeId) {
  console.error("No employee ID found. Please login again.");
  // Optional: Redirect to login if critical
}

// State variables
let mealsLogged = 0, caloriesToday = 0;
let workouts = 0, stepsToday = 0;
let meditations = 0, lastMood = "-";
let lastNightSleep = 0, weeklyAvgSleep = 0;

// Initialize dashboard
async function initDashboard() {
  if (!employeeId) return;
  try {
    const res = await fetch(`http://localhost:8080/api/wellnesslogs?employee_id=${employeeId}`);
    if (res.ok) {
      const logs = await res.json();
      processLogs(logs);
    }
  } catch (err) {
    console.error("Failed to load logs", err);
  }
  updateUI();
}

function processLogs(logs) {
  // Reset counters
  mealsLogged = 0; caloriesToday = 0;
  workouts = 0; stepsToday = 0;
  meditations = 0;
  let totalSleep = 0;
  let sleepCount = 0;

  // Get today's date string for comparison
  const today = new Date().toISOString().split('T')[0];

  logs.forEach(log => {
    // Backend returns snake_case keys
    const isToday = log.log_date === today;

    if (log.meals_logged) mealsLogged += log.meals_logged;
    if (log.calories && isToday) caloriesToday += log.calories;

    if (log.workouts) workouts += log.workouts;
    if (log.steps && isToday) stepsToday += log.steps;

    if (log.mood) {
      meditations += 1;
      lastMood = log.mood;
    }

    if (log.sleep_hours) {
      lastNightSleep = log.sleep_hours;
      totalSleep += log.sleep_hours;
      sleepCount++;
    }
  });

  if (sleepCount > 0) {
    weeklyAvgSleep = totalSleep / sleepCount;
  }
}

function updateUI() {
  document.getElementById('nutritionSummary').innerHTML =
    `Meals logged: ${mealsLogged}<br>Calories today: ${caloriesToday}`;

  document.getElementById('fitnessSummary').innerHTML =
    `Workouts: ${workouts}<br>Steps today: ${stepsToday}`;

  document.getElementById('mentalSummary').innerHTML =
    `Meditations: ${meditations}<br>Last mood: ${lastMood}`;

  document.getElementById('sleepSummary').innerHTML =
    `Last Night: ${lastNightSleep} hrs<br>Avg Sleep: ${weeklyAvgSleep.toFixed(1)} hrs`;
}

// Call init
initDashboard();


// Modal open handlers
document.getElementById('logMealBtn').onclick = () => showModal('logMealModal');
document.getElementById('logWorkoutBtn').onclick = () => showModal('logWorkoutModal');
document.getElementById('logMoodBtn').onclick = () => showModal('logMoodModal');
document.getElementById('logSleepBtn').onclick = () => showModal('logSleepModal');

// Modal close handlers
document.getElementById('closeMealModal').onclick = () => closeModal('logMealModal', 'mealMessage');
document.getElementById('closeWorkoutModal').onclick = () => closeModal('logWorkoutModal', 'workoutMessage');
document.getElementById('closeMoodModal').onclick = () => closeModal('logMoodModal', 'moodMessage');
document.getElementById('closeSleepModal').onclick = () => closeModal('logSleepModal', 'sleepMessage');

// Unified window click handler
window.onclick = function (event) {
  ['logMealModal', 'logWorkoutModal', 'logMoodModal', 'logSleepModal'].forEach(modalId => {
    const modal = document.getElementById(modalId);
    if (event.target === modal) closeModal(modalId, getMessageId(modalId));
  });
};

// Helpers
function showModal(modalId) {
  document.getElementById(modalId).style.display = 'flex';
}
function closeModal(modalId, messageId) {
  document.getElementById(modalId).style.display = 'none';
  const msg = document.getElementById(messageId);
  if (msg) msg.textContent = "";
}
function getMessageId(modalId) {
  return modalId.replace('Modal', 'Message').replace('log', '').toLowerCase() + 'Message';
}

// Generic Log Saver
async function saveLog(data, messageElement, modalId) {
  messageElement.textContent = "Saving...";
  const today = new Date().toISOString().split('T')[0];

  // Send snake_case keys to backend
  const payload = {
    employee_id: parseInt(employeeId),
    log_date: today,
    ...data
  };

  try {
    const res = await fetch('http://localhost:8080/api/wellnesslogs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (res.ok) {
      messageElement.style.color = "#080";
      messageElement.textContent = "Saved!";
      // Reload data to update UI
      await initDashboard();
      setTimeout(() => closeModal(modalId, messageElement.id), 1000);
    } else {
      throw new Error("Failed to save");
    }
  } catch (err) {
    messageElement.style.color = "red";
    messageElement.textContent = "Error saving log.";
  }
}

// Form Handlers

document.getElementById('mealForm').onsubmit = function (e) {
  e.preventDefault();
  const meal = document.getElementById('meal').value.trim();
  const calories = parseInt(document.getElementById('calories').value.trim(), 10);
  const msg = document.getElementById('mealMessage');

  if (!meal || isNaN(calories)) {
    msg.textContent = "Please enter meal and calories.";
    return;
  }

  saveLog({
    notes: `Meal: ${meal}`,
    calories: calories,
    meals_logged: 1
  }, msg, 'logMealModal');
};

document.getElementById('workoutForm').onsubmit = function (e) {
  e.preventDefault();
  const type = document.getElementById('type').value.trim();
  const duration = parseInt(document.getElementById('duration').value.trim(), 10);
  const msg = document.getElementById('workoutMessage');

  if (!type || isNaN(duration)) {
    msg.textContent = "Enter type and duration.";
    return;
  }

  // Estimate steps: 100 steps per min?
  const steps = duration * 100;

  saveLog({
    notes: `Workout: ${type}`,
    workouts: 1,
    steps: steps
  }, msg, 'logWorkoutModal');
};

document.getElementById('moodForm').onsubmit = function (e) {
  e.preventDefault();
  const mood = document.getElementById('mood').value.trim();
  const msg = document.getElementById('moodMessage');

  if (!mood) {
    msg.textContent = "Enter mood.";
    return;
  }

  saveLog({
    mood: mood,
    stress_level: 5 // Default or add input
  }, msg, 'logMoodModal');
};

document.getElementById('sleepForm').onsubmit = function (e) {
  e.preventDefault();
  const hours = parseFloat(document.getElementById('hours').value.trim());
  const msg = document.getElementById('sleepMessage');

  if (isNaN(hours)) {
    msg.textContent = "Enter hours.";
    return;
  }

  saveLog({
    sleep_hours: hours
  }, msg, 'logSleepModal');
};

document.getElementById('logoutBtn').onclick = function () {
  localStorage.removeItem('username');
  localStorage.removeItem('employeeId');
  window.location.href = "login.html";
};
