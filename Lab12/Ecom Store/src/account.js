import { api } from './api'

for (const form of document.forms) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const status = form.querySelector('[role="status"]');
    const data = Object.fromEntries(new FormData(form));

    try {
      const result = await api(form.getAttribute('action'), 'POST', data);
      status.textContent = result.message + ' — ' + result.user.name;
      status.className = 'mt-3 text-center text-success';
      form.reset();
    } catch (error) {
      status.textContent = error.message;
      status.className = 'mt-3 text-center text-danger';
    }
  });
}
