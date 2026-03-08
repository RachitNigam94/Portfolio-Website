// DOM ready
window.addEventListener('DOMContentLoaded', () => {
  const button = document.getElementById('theme-toggle');
  const textElement = document.getElementById('animated-text');

  // 1. Restore theme from localStorage
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark');
    button.textContent = '☀️';
  } else {
    button.textContent = '🌙';
  }

  // 2. Theme toggle logic
  button.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    button.textContent = isDark ? '☀️' : '🌙';
  });

  // 3. Animate "Hello, World!" text
  const text = textElement.textContent;
  textElement.textContent = '';

  [...text].forEach((char, i) => {
    const span = document.createElement('span');
    span.textContent = char;
    span.style.animationDelay = `${i * 0.05}s`;
    textElement.appendChild(span);
  });
});
