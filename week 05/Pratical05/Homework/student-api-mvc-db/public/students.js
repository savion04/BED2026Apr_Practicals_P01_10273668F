const API_URL = '/students';

async function loadStudents() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error('Failed to fetch students');
    const students = await response.json();
    renderStudents(students);
  } catch (err) {
    document.getElementById('message').textContent = `Error: ${err.message}`;
  }
}

function renderStudents(students) {
  const tbody = document.getElementById('studentsBody');
  tbody.innerHTML = '';

  students.forEach(student => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${student.id}</td>
      <td>${student.name}</td>
      <td>${student.email}</td>
      <td>${student.course}</td>
      <td>
        <a href="edit-student.html?id=${student.id}">Edit</a>
        <button class="delete-btn" data-id="${student.id}">Delete</button>
      </td>
    `;
    tbody.appendChild(row);
  });

  document.querySelectorAll('.delete-btn').forEach(btn => {
    btn.addEventListener('click', handleDelete);
  });
}

async function handleDelete(e) {
  const id = e.target.dataset.id;
  if (!confirm(`Delete student ${id}?`)) return;

  try {
    const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    if (!response.ok) throw new Error('Delete failed');
    e.target.closest('tr').remove();
  } catch (err) {
    document.getElementById('message').textContent = `Error: ${err.message}`;
  }
}

document.addEventListener('DOMContentLoaded', loadStudents);