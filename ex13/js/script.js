const elGioChuc = document.getElementById('gio-chuc');
const elGioDonVi = document.getElementById('gio-don-vi');
const elPhutChuc = document.getElementById('phut-chuc');
const elPhutDonVi = document.getElementById('phut-don-vi');
const elGiayChuc = document.getElementById('giay-chuc');
const elGiayDonVi = document.getElementById('giay-don-vi');
const elLoiChao = document.getElementById('loi-chao');

function duongDanSo(n) {
  return 'images/' + (n < 10 ? '0' + n : String(n)) + '.gif';
}

function datHaiSo(so, elChuc, elDonVi) {
  const chuc = Math.floor(so / 10);
  const donVi = so % 10;
  elChuc.src = duongDanSo(chuc);
  elDonVi.src = duongDanSo(donVi);
}

function layLoiChao(gio) {
  if (gio < 12) {
    return 'Chào buổi sáng';
  }
  if (gio < 18) {
    return 'Chào buổi chiều';
  }
  return 'Chào buổi tối';
}

function capNhat() {
  const bayGio = new Date();
  datHaiSo(bayGio.getHours(), elGioChuc, elGioDonVi);
  datHaiSo(bayGio.getMinutes(), elPhutChuc, elPhutDonVi);
  datHaiSo(bayGio.getSeconds(), elGiayChuc, elGiayDonVi);
  elLoiChao.textContent = layLoiChao(bayGio.getHours());
}

capNhat();
setInterval(capNhat, 1000);
