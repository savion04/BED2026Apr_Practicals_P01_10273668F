const API_URL = '/students';

document.getElementById('createStudentForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const newStudent = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    course: document.getElementById('course').value
  };

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newStudent)
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to create student');
    }

    document.getElementById('message').textContent = 'Student created successfully!';
    document.getElementById('createStudentForm').reset();
    setTimeout(() => window.location.href = 'students.html', 800);
  } catch (err) {
    document.getElementById('message').textContent = `Error: ${err.message}`;
  }
});