const elGioChuc = document.getElementById('gio-chuc');
const elGioDonVi = document.getElementById('gio-don-vi');
const elPhutChuc = document.getElementById('phut-chuc');
const elPhutDonVi = document.getElementById('phut-don-vi');
const elGiayChuc = document.getElementById('giay-chuc');
const elGiayDonVi = document.getElementById('giay-don-vi');
const elLoiChao = document.getElementById('loi-chao');
const elDongHo = document.getElementById('dong-ho');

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
  const gio = bayGio.getHours();
  const phut = bayGio.getMinutes();
  const giay = bayGio.getSeconds();
  datHaiSo(gio, elGioChuc, elGioDonVi);
  datHaiSo(phut, elPhutChuc, elPhutDonVi);
  datHaiSo(giay, elGiayChuc, elGiayDonVi);
  elLoiChao.textContent = layLoiChao(gio);
  elDongHo.setAttribute(
    'aria-label',
    'Đồng hồ điện tử ' + String(gio).padStart(2, '0') + ' giờ ' +
      String(phut).padStart(2, '0') + ' phút ' + String(giay).padStart(2, '0') + ' giây'
  );
}

capNhat();
setInterval(capNhat, 1000);
