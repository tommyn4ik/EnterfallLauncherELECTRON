document.addEventListener('DOMContentLoaded', () => {
  const minimizeBtn = document.querySelector('.minimize-btn');
  const closeBtn = document.querySelector('.close-btn');
  const navBtns = document.querySelectorAll('.nav-btn');
  const accountBtn = document.querySelector('.account-btn');
  const contentSections = document.querySelectorAll('.section');
  const mainContent = document.querySelector('.main-content');

  // Кнопки окна
  minimizeBtn.addEventListener('click', () => window.electronAPI.minimizeWindow());
  closeBtn.addEventListener('click', () => window.electronAPI.closeWindow());

  // Переключение вкладок
  navBtns.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      navBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      contentSections.forEach(s => s.classList.remove('active'));
      contentSections[index].classList.add('active');
    });
  });

  // Кнопка профиля
  accountBtn.addEventListener('click', () => {
    navBtns.forEach(b => b.classList.remove('active'));
    contentSections.forEach(s => s.classList.remove('active'));
    document.querySelector('.account-section').classList.add('active');
  });

  // Кнопка "Назад" в профиле
  document.querySelector('.back-btn').addEventListener('click', () => {
    document.querySelector('.account-section').classList.remove('active');
    document.querySelector('.nav-btn').classList.add('active');
    document.querySelector('.section').classList.add('active');
  });
});