const formLich = document.getElementById('form-lich');

const elNam = document.getElementById('nam');
const elThang = document.getElementById('thang');
const elNgay = document.getElementById('ngay');
const elThu = document.getElementById('thu');
const elChao = document.getElementById('loi-chao');
const elToLich = document.getElementById('ket-qua');

const dinhDangThu = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });

function docSo(id) {
  const giaTri = document.getElementById(id).value.trim();
  return giaTri === '' ? NaN : Number(giaTri);
}

function nhayLich() {
  elToLich.classList.remove('cap-nhat');
  void elToLich.offsetWidth;
  elToLich.classList.add('cap-nhat');
}

function capNhatLoiChao() {
  const gio = new Date().getHours();
  let loiChao = 'Chào buổi tối!';
  if (gio < 12) {
    loiChao = 'Chào buổi sáng!';
  } else if (gio < 18) {
    loiChao = 'Chào buổi chiều!';
  }
  elChao.textContent = loiChao;
}

function inLich(ngay, thang, nam) {
  if (!Number.isInteger(ngay) || !Number.isInteger(thang) || !Number.isInteger(nam)) {
    return false;
  }

  const ngayDate = new Date(nam, thang - 1, ngay);
  const hopLe =
    ngayDate.getFullYear() === nam &&
    ngayDate.getMonth() === thang - 1 &&
    ngayDate.getDate() === ngay;

  if (!hopLe) {
    return false;
  }

  elNam.textContent = ngayDate.getFullYear();
  elThang.textContent = 'Tháng ' + (ngayDate.getMonth() + 1);
  elNgay.textContent = ngayDate.getDate();

  const thu = dinhDangThu.format(ngayDate);
  elThu.textContent = thu.charAt(0).toUpperCase() + thu.slice(1);
  return true;
}

formLich.addEventListener('submit', function (event) {
  event.preventDefault();

  const ngay = docSo('ngay-nhap');
  const thang = docSo('thang-nhap');
  const nam = docSo('nam-nhap');

  const hopLe =
    Number.isInteger(ngay) &&
    Number.isInteger(thang) &&
    Number.isInteger(nam) &&
    nam >= 1900 && nam <= 2100 &&
    thang >= 1 && thang <= 12 &&
    ngay >= 1 && ngay <= 31;
  if (!hopLe) {
    alert('Vui lòng nhập Ngày (1–31), Tháng (1–12), Năm (1900–2100) hợp lệ.');
    return;
  }

  if (!inLich(ngay, thang, nam)) {
    alert('Ngày ' + ngay + '/' + thang + '/' + nam + ' không tồn tại trong lịch.');
    return;
  }

  nhayLich();
});

capNhatLoiChao();
inLich(24, 12, 2026);
setInterval(capNhatLoiChao, 60000);
