const form = document.getElementById('frmClb');
const ketQua = document.getElementById('ketQua');

function kyNangDangChon() {
  const radio = form.querySelector('input[name="kn"]:checked');
  return radio ? radio.value : 'Chưa chọn';
}

function anKetQua() {
  ketQua.classList.add('d-none');
  ketQua.textContent = '';
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const hoTen = document.getElementById('hoTen').value.trim();
  const maSv = document.getElementById('maSv').value.trim();
  const lop = document.getElementById('lop').value;

  ketQua.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNangDangChon()}`;
  ketQua.classList.remove('d-none');
});

form.addEventListener('reset', anKetQua);
