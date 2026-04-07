const buttons = document.querySelectorAll('.nav-btn');
const screens = document.querySelectorAll('.screen');

function activateScreen(id) {
  screens.forEach((screen) => {
    screen.classList.toggle('active', screen.id === id);
  });

  buttons.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.target === id);
  });
}

buttons.forEach((button) => {
  button.addEventListener('click', () => activateScreen(button.dataset.target));
});
