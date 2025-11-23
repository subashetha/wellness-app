document.getElementById('registerForm').addEventListener('submit', async function (e) {
  e.preventDefault();

  const firstName = document.getElementById('firstName').value.trim();
  const lastName = document.getElementById('lastName').value.trim();
  const email = document.getElementById('email').value.trim();
  const department = document.getElementById('department').value.trim();
  const contactNo = document.getElementById('contactNo').value.trim();
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();
  const message = document.getElementById('registerMessage');

  if (!username || !password || !firstName || !email) {
    message.textContent = "All fields are required.";
    message.style.color = "red";
    return;
  }

  try {
    // 1. Create User (for login)
    const userRes = await fetch('http://localhost:8080/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });

    if (!userRes.ok) {
      const data = await userRes.json();
      throw new Error(data.message || "User registration failed (username might exist).");
    }

    // 2. Create Employee (for profile)
    // Backend expects snake_case keys due to property-naming-strategy=SNAKE_CASE
    const empRes = await fetch('http://localhost:8080/api/employees', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        first_name: firstName,
        last_name: lastName,
        email: email,
        department: department,
        contact_no: contactNo
      })
    });

    if (!empRes.ok) {
      throw new Error("Employee profile creation failed.");
    }

    message.textContent = "Registration successful! You can login now.";
    message.style.color = "green";

    setTimeout(() => {
      window.location.href = "login.html";
    }, 1500);

  } catch (err) {
    message.textContent = err.message || "Unable to connect to server.";
    message.style.color = "red";
    console.error(err);
  }
});
