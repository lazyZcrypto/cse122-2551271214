const themeToggle = document.getElementById('themeToggle');
const statusText = document.getElementById('statusText');

themeToggle.addEventListener('click', function () {
  const isDark = document.body.classList.toggle('dark');

  themeToggle.setAttribute('aria-pressed', String(isDark));
  statusText.textContent = isDark
    ? 'Đây là giao diện ở chế độ TỐI (đang bật).'
    : 'Đây là giao diện ở chế độ SÁNG (đang bật).';
});
