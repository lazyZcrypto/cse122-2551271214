const congGat = document.getElementById('congGat');
const trangThai = document.getElementById('trangThai');

congGat.addEventListener('click', function () {
  const dangToi = document.body.classList.toggle('toi');

  congGat.setAttribute('aria-pressed', String(dangToi));
  trangThai.textContent = dangToi
    ? 'Đây là giao diện ở chế độ TỐI (đang bật).'
    : 'Đây là giao diện ở chế độ SÁNG (đang bật).';
});
