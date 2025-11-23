document.getElementById('loginForm').addEventListener('submit', async function (e) {
  e.preventDefault();

  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();
  const message = document.getElementById('loginMessage');

  if (!username || !password) {
    message.textContent = "Username & password are required.";
    message.style.color = "red";
    return;
  }

  try {
    // Fetch all users and validate credentials on frontend
    const usersRes = await fetch('http://localhost:8080/api/users');
    const users = await usersRes.json();
    console.log("Users:", users);
    console.log('Input username:', username, 'Input password:', password);

    const user = users.find(u => u.username === username && u.password === password);
    console.log("Matched user:", user);

    if (!user) {
      message.textContent = "Invalid username or password.";
      message.style.color = "red";
      return;
    }

    message.textContent = "Login successful! Loading...";
    message.style.color = "green";

    // Fetch all employees from correct endpoint
    const employeesRes = await fetch('http://localhost:8080/api/employees');
    const employees = await employeesRes.json();
    console.log("Employees:", employees);

    // Safer employee matching
    const myEmployee = employees.find(emp =>
      emp.first_name &&
      emp.first_name.toLowerCase() === username.toLowerCase()
    );
    console.log("Matched employee:", myEmployee);

    if (myEmployee) {
      localStorage.setItem('employeeId', myEmployee.id);
    }
    localStorage.setItem('username', username);

    window.location.href = "dashboard.html";
  } catch (err) {
    message.textContent = "Unable to connect to server, try again later.";
    message.style.color = "red";
    console.error(err);
  }
});
