const formDk = document.getElementById('form-dk');
const thongBao = document.getElementById('thong-bao');

const oHoTen = document.getElementById('ho-ten');
const oEmail = document.getElementById('email');
const oMatKhau = document.getElementById('mat-khau');
const oXacNhan = document.getElementById('xac-nhan');

const tbHoTen = document.getElementById('tb-ho-ten');
const tbEmail = document.getElementById('tb-email');
const tbMatKhau = document.getElementById('tb-mat-khau');
const tbXacNhan = document.getElementById('tb-xac-nhan');

const REGEX_EMAIL = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

function kiemTraHoTen() {
  const giaTri = oHoTen.value.trim();
  if (!giaTri) {
    return { hopLe: false, thongDiep: 'Họ và tên không được để trống' };
  }
  if (giaTri.length < 2) {
    return { hopLe: false, thongDiep: 'Họ và tên phải có ít nhất 2 ký tự' };
  }
  return { hopLe: true, thongDiep: 'Hợp lệ' };
}

function kiemTraEmail() {
  const giaTri = oEmail.value.trim();
  if (!giaTri) {
    return { hopLe: false, thongDiep: 'Email không được để trống' };
  }
  if (!REGEX_EMAIL.test(giaTri)) {
    const viTriA = giaTri.indexOf('@');
    const phanTenMien = viTriA !== -1 ? giaTri.slice(viTriA + 1) : '';
    if (viTriA === -1) {
      return { hopLe: false, thongDiep: 'Email không hợp lệ (thiếu ký tự @)' };
    }
    if (!phanTenMien || !phanTenMien.includes('.') || phanTenMien.endsWith('.')) {
      return { hopLe: false, thongDiep: 'Email không hợp lệ (thiếu tên miền)' };
    }
    return { hopLe: false, thongDiep: 'Email không hợp lệ' };
  }
  return { hopLe: true, thongDiep: 'Hợp lệ' };
}

function kiemTraMatKhau() {
  const giaTri = oMatKhau.value;
  if (!giaTri) {
    return { hopLe: false, thongDiep: 'Mật khẩu không được để trống' };
  }
  if (giaTri.length < 6) {
    return { hopLe: false, thongDiep: 'Mật khẩu phải có ít nhất 6 ký tự' };
  }
  return { hopLe: true, thongDiep: 'Hợp lệ' };
}

function kiemTraXacNhan() {
  const giaTri = oXacNhan.value;
  if (!giaTri) {
    return { hopLe: false, thongDiep: 'Vui lòng xác nhận mật khẩu' };
  }
  if (giaTri !== oMatKhau.value) {
    return { hopLe: false, thongDiep: 'Xác nhận mật khẩu không khớp với mật khẩu' };
  }
  return { hopLe: true, thongDiep: 'Hợp lệ' };
}

function hienThiKetQua(oNhap, oThongBao, ketQua) {
  oNhap.classList.toggle('loi', !ketQua.hopLe);
  oNhap.classList.toggle('ok', ketQua.hopLe);
  oNhap.setAttribute('aria-invalid', ketQua.hopLe ? 'false' : 'true');
  oThongBao.classList.toggle('loi', !ketQua.hopLe);
  oThongBao.classList.toggle('ok', ketQua.hopLe);
  oThongBao.textContent = (ketQua.hopLe ? '✓ ' : '✗ ') + ketQua.thongDiep;
}

oHoTen.addEventListener('input', function () {
  thongBao.hidden = true;
  hienThiKetQua(oHoTen, tbHoTen, kiemTraHoTen());
});

oEmail.addEventListener('input', function () {
  thongBao.hidden = true;
  hienThiKetQua(oEmail, tbEmail, kiemTraEmail());
});

oMatKhau.addEventListener('input', function () {
  thongBao.hidden = true;
  hienThiKetQua(oMatKhau, tbMatKhau, kiemTraMatKhau());
  if (oXacNhan.value) {
    hienThiKetQua(oXacNhan, tbXacNhan, kiemTraXacNhan());
  }
});

oXacNhan.addEventListener('input', function () {
  thongBao.hidden = true;
  hienThiKetQua(oXacNhan, tbXacNhan, kiemTraXacNhan());
});

formDk.addEventListener('submit', function (event) {
  event.preventDefault();

  const kqHoTen = kiemTraHoTen();
  const kqEmail = kiemTraEmail();
  const kqMatKhau = kiemTraMatKhau();
  const kqXacNhan = kiemTraXacNhan();

  hienThiKetQua(oHoTen, tbHoTen, kqHoTen);
  hienThiKetQua(oEmail, tbEmail, kqEmail);
  hienThiKetQua(oMatKhau, tbMatKhau, kqMatKhau);
  hienThiKetQua(oXacNhan, tbXacNhan, kqXacNhan);

  const tatCaHopLe = kqHoTen.hopLe && kqEmail.hopLe && kqMatKhau.hopLe && kqXacNhan.hopLe;

  if (tatCaHopLe) {
    thongBao.hidden = false;
    thongBao.textContent = '✓ Đăng ký thành công! Thông tin đã vượt qua kiểm tra.';
    return;
  }

  thongBao.hidden = true;
  if (!kqHoTen.hopLe) {
    oHoTen.focus();
  } else if (!kqEmail.hopLe) {
    oEmail.focus();
  } else if (!kqMatKhau.hopLe) {
    oMatKhau.focus();
  } else {
    oXacNhan.focus();
  }
});
