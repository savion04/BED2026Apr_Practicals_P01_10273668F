const API_URL = '/students';
const params = new URLSearchParams(window.location.search);
const studentId = params.get('id');

async function loadStudent() {
  if (!studentId) {
    document.getElementById('message').textContent = 'No student ID provided.';
    return;
  }

  try {
    const response = await fetch(`${API_URL}/${studentId}`);
    if (!response.ok) throw new Error('Student not found');

    const student = await response.json();
    document.getElementById('name').value = student.name;
    document.getElementById('email').value = student.email;
    document.getElementById('course').value = student.course;
  } catch (err) {
    document.getElementById('message').textContent = `Error: ${err.message}`;
  }
}

document.getElementById('editStudentForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const updatedStudent = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    course: document.getElementById('course').value
  };

  try {
    const response = await fetch(`${API_URL}/${studentId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedStudent)
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to update student');
    }

    document.getElementById('message').textContent = 'Student updated successfully!';
    setTimeout(() => window.location.href = 'students.html', 800);
  } catch (err) {
    document.getElementById('message').textContent = `Error: ${err.message}`;
  }
});

document.addEventListener('DOMContentLoaded', loadStudent);