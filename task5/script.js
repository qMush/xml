const input = document.getElementById('userIdInput');
const button = document.getElementById('fetchTasksBtn');
const resultDiv = document.getElementById('result');

button.addEventListener('click', () => {
  const userId = input.value.trim();


  resultDiv.innerHTML = '';

  if (!userId || isNaN(userId) || userId <= 0) {
    resultDiv.innerHTML = '<p class="error">Пожалуйста, введите корректный id пользователя.</p>';
    return;
  }

  fetch(`https://jsonplaceholder.typicode.com/users/${userId}/todos`)
    .then(response => {
      if (!response.ok) {
        throw new Error('Пользователь не найден');
      }
      return response.json();
    })
    .then(tasks => {
      if (tasks.length === 0) {
        resultDiv.innerHTML = '<p class="error">Пользователь с указанным id не найден.</p>';
        return;
      }

      const ul = document.createElement('ul');

      tasks.forEach(task => {
        const li = document.createElement('li');
        li.textContent = task.title;

        if (task.completed) {
          li.classList.add('completed');
        }

        ul.appendChild(li);
      });

      resultDiv.appendChild(ul);
    })
    .catch(() => {
      resultDiv.innerHTML = '<p class="error">Пользователь с указанным id не найден.</p>';
    });
});
