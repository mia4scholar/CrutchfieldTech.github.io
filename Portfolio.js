document.getElementById('toggleTheme').addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
});

// Optional: Add dark mode styles dynamically
const style = document.createElement('style');
style.innerHTML = `
  .dark-mode {
    background-color: #1e1e1e;
    color: #f0f0f0;
  }
  .dark-mode header,
  .dark-mode footer {
    background-color: #333;
    color: #f0f0f0;
  }
  .dark-mode button {
    background-color: #444;
  }
`;
document.head.appendChild(style);