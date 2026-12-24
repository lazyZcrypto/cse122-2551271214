const elPhepTinh = document.getElementById('phep-tinh');
const elKetQua = document.getElementById('ket-qua');
const banPhim = document.getElementById('ban-phim');

const CAC_PHEP_TOAN = ['+', '−', '×', '÷'];
const TOI_DA_CHU_SO = 15;

let bieuThuc = '';
let vuaTinh = false;
let ketQuaSo = null;
let ketQuaCuoi = '0';

function laChuSo(c) {
  return c >= '0' && c <= '9';
}

function laPhepToan(c) {
  return CAC_PHEP_TOAN.indexOf(c) !== -1;
}

function dinhDangBieuThuc(expr) {
  let chuoi = '';
  let truoc = null;

  for (let i = 0; i < expr.length; i++) {
    const c = expr[i];
    if (laChuSo(c) || c === '.') {
      chuoi += c;
      truoc = 'so';
    } else if (c === '(') {
      chuoi += '(';
      truoc = 'mo';
    } else if (c === ')') {
      chuoi += ')';
      truoc = 'dong';
    } else if (c === '%') {
      chuoi += '%';
      truoc = 'phantram';
    } else if (c === '−' && (truoc === null || truoc === 'toan' || truoc === 'mo')) {
      chuoi += '−';
      truoc = 'am';
    } else {
      chuoi = chuoi.replace(/ +$/, '') + ' ' + c + ' ';
      truoc = 'toan';
    }
  }

  return chuoi.trim();
}

// Chuyển kết quả (có thể ở dạng 9e+15, 1e-9) thành chuỗi số thập phân để tính tiếp.
function soDeTinh(so) {
  const am = so < 0;
  const chuoiGoc = String(Math.abs(so));
  let ketQua;

  if (!/e/i.test(chuoiGoc)) {
    ketQua = chuoiGoc;
  } else {
    const phan = chuoiGoc.toLowerCase().split('e');
    const mu = parseInt(phan[1], 10);
    const soPhan = phan[0].split('.');
    const nguyen = soPhan[0];
    const le = soPhan[1] || '';
    const chuSo = nguyen + le;
    const viTriCham = nguyen.length + mu;

    if (viTriCham <= 0) {
      ketQua = '0.' + '0'.repeat(-viTriCham) + chuSo;
    } else if (viTriCham >= chuSo.length) {
      ketQua = chuSo + '0'.repeat(viTriCham - chuSo.length);
    } else {
      ketQua = chuSo.slice(0, viTriCham) + '.' + chuSo.slice(viTriCham);
    }
  }

  return (am ? '−' : '') + ketQua;
}

function dinhDangKetQua(so) {
  if (!isFinite(so)) {
    throw new Error('Khong hop le');
  }
  let ketQua = so;
  if (Math.abs(so) < 1e12) {
    ketQua = Math.round(so * 1e10) / 1e10;
  }
  if (Object.is(ketQua, -0)) {
    ketQua = 0;
  }
  if (Math.abs(ketQua) >= 1e15 || (ketQua !== 0 && Math.abs(ketQua) < 1e-6)) {
    return ketQua.toExponential(6);
  }
  return String(ketQua);
}

function tachToken(chuoi) {
  const token = [];
  let i = 0;
  let truoc = null;

  while (i < chuoi.length) {
    const c = chuoi[i];
    if (c === ' ') {
      i++;
      continue;
    }
    if (laChuSo(c) || c === '.') {
      let so = '';
      let coCham = false;
      while (i < chuoi.length && (laChuSo(chuoi[i]) || chuoi[i] === '.')) {
        if (chuoi[i] === '.') {
          if (coCham) {
            throw new Error('So khong hop le');
          }
          coCham = true;
        }
        so += chuoi[i];
        i++;
      }
      if (so === '.') {
        throw new Error('So khong hop le');
      }
      token.push({ loai: 'so', giaTri: parseFloat(so) });
      truoc = 'so';
      continue;
    }
    if (c === '(') {
      token.push({ loai: 'mo' });
      truoc = 'mo';
    } else if (c === ')') {
      token.push({ loai: 'dong' });
      truoc = 'dong';
    } else if (c === '%') {
      token.push({ loai: 'phantram' });
      truoc = 'phantram';
    } else if (laPhepToan(c) || c === '-') {
      const kyHieu = (c === '−' || c === '-') ? '-' : c === '×' ? '*' : c === '÷' ? '/' : '+';
      if (kyHieu === '-' && (truoc === null || truoc === 'mo' || truoc === 'toan' || truoc === 'am')) {
        token.push({ loai: 'am' });
        truoc = 'am';
      } else {
        token.push({ loai: 'toan', kyHieu: kyHieu });
        truoc = 'toan';
      }
    } else {
      throw new Error('Ky tu khong hop le');
    }
    i++;
  }
  return token;
}

function uuTien(token) {
  if (token.loai === 'am') {
    return 3;
  }
  if (token.kyHieu === '*' || token.kyHieu === '/') {
    return 2;
  }
  return 1;
}

function sangHauTo(token) {
  const dauRa = [];
  const nganXep = [];

  token.forEach(function (tk) {
    if (tk.loai === 'so') {
      dauRa.push(tk);
    } else if (tk.loai === 'phantram') {
      dauRa.push(tk);
    } else if (tk.loai === 'am') {
      while (nganXep.length && nganXep[nganXep.length - 1].loai === 'am') {
        dauRa.push(nganXep.pop());
      }
      nganXep.push(tk);
    } else if (tk.loai === 'toan') {
      while (nganXep.length && nganXep[nganXep.length - 1].loai !== 'mo' &&
        uuTien(nganXep[nganXep.length - 1]) >= uuTien(tk)) {
        dauRa.push(nganXep.pop());
      }
      nganXep.push(tk);
    } else if (tk.loai === 'mo') {
      nganXep.push(tk);
    } else if (tk.loai === 'dong') {
      while (nganXep.length && nganXep[nganXep.length - 1].loai !== 'mo') {
        dauRa.push(nganXep.pop());
      }
      if (!nganXep.length) {
        throw new Error('Thieu dau ngoac');
      }
      nganXep.pop();
    }
  });

  while (nganXep.length) {
    const tk = nganXep.pop();
    if (tk.loai === 'mo') {
      throw new Error('Thieu dau ngoac');
    }
    dauRa.push(tk);
  }
  return dauRa;
}

function tinhHauTo(hauTo) {
  const nganXep = [];

  hauTo.forEach(function (tk) {
    if (tk.loai === 'so') {
      nganXep.push(tk.giaTri);
      return;
    }
    if (tk.loai === 'phantram') {
      if (!nganXep.length) {
        throw new Error('Bieu thuc khong hop le');
      }
      nganXep.push(nganXep.pop() / 100);
      return;
    }
    if (tk.loai === 'am') {
      if (!nganXep.length) {
        throw new Error('Bieu thuc khong hop le');
      }
      nganXep.push(-nganXep.pop());
      return;
    }
    if (nganXep.length < 2) {
      throw new Error('Bieu thuc khong hop le');
    }
    const b = nganXep.pop();
    const a = nganXep.pop();
    if (tk.kyHieu === '+') {
      nganXep.push(a + b);
    } else if (tk.kyHieu === '-') {
      nganXep.push(a - b);
    } else if (tk.kyHieu === '*') {
      nganXep.push(a * b);
    } else if (tk.kyHieu === '/') {
      if (b === 0) {
        throw new Error('Chia cho 0');
      }
      nganXep.push(a / b);
    }
  });

  if (nganXep.length !== 1) {
    throw new Error('Bieu thuc khong hop le');
  }
  return nganXep[0];
}

function tinhGiaTri(expr) {
  const token = tachToken(expr);
  if (!token.length) {
    throw new Error('Bieu thuc rong');
  }
  return tinhHauTo(sangHauTo(token));
}

function demNgoacMo(chuoi) {
  const s = chuoi === undefined ? bieuThuc : chuoi;
  let dem = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '(') {
      dem++;
    } else if (s[i] === ')') {
      dem--;
    }
  }
  return dem;
}

// Bỏ phép toán/dấu mở ngoặc còn treo ở cuối và tự đóng các ngoặc chưa đóng.
function chuanHoaBieuThuc(expr) {
  let s = expr;
  while (s.length) {
    const cuoi = s.charAt(s.length - 1);
    if (cuoi === '(' || cuoi === '.' || laPhepToan(cuoi)) {
      s = s.slice(0, -1);
      continue;
    }
    break;
  }
  if (!s) {
    return '';
  }
  const thieu = demNgoacMo(s);
  if (thieu > 0) {
    s += ')'.repeat(thieu);
  }
  return s;
}

function kyTuCuoiCua(chuoi) {
  return chuoi.charAt(chuoi.length - 1);
}

function kyTuCuoi() {
  return kyTuCuoiCua(bieuThuc);
}

function batDauMoi() {
  bieuThuc = '';
  vuaTinh = false;
  ketQuaSo = null;
  ketQuaCuoi = '0';
  elKetQua.classList.remove('loi');
  elKetQua.textContent = '0';
}

function capNhatManHinh(chayXemTruoc) {
  elKetQua.classList.remove('loi');
  elPhepTinh.textContent = dinhDangBieuThuc(bieuThuc);
  if (!bieuThuc) {
    ketQuaCuoi = '0';
    elKetQua.textContent = '0';
    return;
  }
  if (chayXemTruoc) {
    try {
      const chuan = chuanHoaBieuThuc(bieuThuc);
      if (chuan) {
        ketQuaCuoi = dinhDangKetQua(tinhGiaTri(chuan));
      }
      elKetQua.textContent = ketQuaCuoi;
    } catch (loi) {
      elKetQua.textContent = ketQuaCuoi;
    }
  }
}

function bamPhim(phim) {
  if (phim === 'clear') {
    batDauMoi();
    elPhepTinh.textContent = '';
    return;
  }

  if (phim === 'lui') {
    if (vuaTinh) {
      batDauMoi();
      elPhepTinh.textContent = '';
      return;
    }
    bieuThuc = bieuThuc.slice(0, -1);
    capNhatManHinh(true);
    return;
  }

  if (phim === '=') {
    const chuan = chuanHoaBieuThuc(bieuThuc);
    if (!chuan) {
      return;
    }
    try {
      const ketQua = tinhGiaTri(chuan);
      const ketQuaText = dinhDangKetQua(ketQua);
      elPhepTinh.textContent = dinhDangBieuThuc(chuan) + ' =';
      elKetQua.classList.remove('loi');
      elKetQua.textContent = ketQuaText;
      ketQuaSo = ketQua;
      ketQuaCuoi = ketQuaText;
      bieuThuc = '';
      vuaTinh = true;
    } catch (loi) {
      batDauMoi();
      elPhepTinh.textContent = dinhDangBieuThuc(chuan) + ' =';
      elKetQua.textContent = 'Lỗi';
      elKetQua.classList.add('loi');
    }
    return;
  }

  if (laChuSo(phim) || phim === '.') {
    if (vuaTinh) {
      batDauMoi();
    }
    if (phim === '.') {
      const manhCuoi = bieuThuc.split(/[+−×÷()%]/).pop();
      if (manhCuoi.indexOf('.') !== -1) {
        return;
      }
      if (!manhCuoi) {
        phim = '0.';
      }
    }
    const cuoi = kyTuCuoi();
    if (cuoi === ')' || cuoi === '%') {
      bieuThuc += '×';
    }
    const manhSo = bieuThuc.split(/[+−×÷()%]/).pop();
    if (manhSo === '0' && laChuSo(phim)) {
      bieuThuc = bieuThuc.slice(0, -1) + phim;
    } else if (laChuSo(phim) && manhSo.replace('.', '').length >= TOI_DA_CHU_SO) {
      return;
    } else {
      bieuThuc += phim;
    }
    capNhatManHinh(true);
    return;
  }

  if (phim === '(' || phim === '()') {
    if (phim === '()' && !vuaTinh) {
      const cuoiDong = kyTuCuoi();
      if (demNgoacMo() > 0 && (laChuSo(cuoiDong) || cuoiDong === ')' || cuoiDong === '%')) {
        bieuThuc += ')';
        capNhatManHinh(true);
        return;
      }
    }
    if (vuaTinh) {
      batDauMoi();
    }
    if (kyTuCuoi() === '.') {
      bieuThuc = bieuThuc.slice(0, -1);
    }
    const cuoi = kyTuCuoi();
    if (!bieuThuc || laPhepToan(cuoi) || cuoi === '(') {
      bieuThuc += '(';
    } else {
      bieuThuc += '×(';
    }
    capNhatManHinh(true);
    return;
  }

  if (phim === ')') {
    const cuoi = kyTuCuoi();
    if (demNgoacMo() > 0 && (laChuSo(cuoi) || cuoi === ')' || cuoi === '%')) {
      bieuThuc += ')';
      capNhatManHinh(true);
    }
    return;
  }

  if (laPhepToan(phim)) {
    if (vuaTinh) {
      bieuThuc = soDeTinh(ketQuaSo);
      vuaTinh = false;
    }
    if (!bieuThuc) {
      if (phim === '−') {
        bieuThuc = '−';
        capNhatManHinh(true);
      }
      return;
    }
    if (kyTuCuoi() === '.') {
      bieuThuc = bieuThuc.slice(0, -1);
    }
    const cuoi = kyTuCuoi();
    const haiCuoi = bieuThuc.slice(-2);
    if (!laPhepToan(cuoi)) {
      if (cuoi === '(') {
        if (phim === '−') {
          bieuThuc += '−';
        }
      } else {
        bieuThuc += phim;
      }
    } else if (phim === '−' && (cuoi === '×' || cuoi === '÷')) {
      bieuThuc += '−';
    } else if (phim === '−' && (haiCuoi === '×−' || haiCuoi === '÷−')) {
      return;
    } else {
      const moi = bieuThuc.replace(/[+−×÷]+$/, '');
      if (!moi) {
        if (phim === '−') {
          bieuThuc = '−';
        }
      } else if (kyTuCuoiCua(moi) === '(') {
        bieuThuc = phim === '−' ? moi + '−' : moi;
      } else {
        bieuThuc = moi + phim;
      }
    }
    capNhatManHinh(false);
    return;
  }

  if (phim === '%') {
    if (vuaTinh) {
      bieuThuc = soDeTinh(ketQuaSo);
      vuaTinh = false;
    }
    const cuoi = kyTuCuoi();
    if (laChuSo(cuoi) || cuoi === ')' || cuoi === '%') {
      bieuThuc += '%';
      capNhatManHinh(true);
    }
  }
}

banPhim.addEventListener('click', function (event) {
  const nut = event.target.closest('button[data-phim]');
  if (!nut) {
    return;
  }
  if (event.detail > 0) {
    nut.blur();
  }
  bamPhim(nut.dataset.phim);
});

document.addEventListener('keydown', function (event) {
  if (event.ctrlKey || event.metaKey || event.altKey) {
    return;
  }
  const phim = event.key;
  const trenNut = event.target instanceof Element ? event.target.closest('button') : null;
  if (trenNut && (phim === 'Enter' || phim === ' ')) {
    return;
  }
  if (/^[0-9.]$/.test(phim)) {
    bamPhim(phim);
  } else if (phim === '+') {
    bamPhim('+');
  } else if (phim === '-') {
    bamPhim('−');
  } else if (phim === '*') {
    bamPhim('×');
  } else if (phim === '/') {
    event.preventDefault();
    bamPhim('÷');
  } else if (phim === '%') {
    bamPhim('%');
  } else if (phim === '(') {
    bamPhim('(');
  } else if (phim === ')') {
    bamPhim(')');
  } else if (phim === 'Enter' || phim === '=') {
    event.preventDefault();
    bamPhim('=');
  } else if (phim === 'Escape' || phim === 'Delete' || phim === 'c' || phim === 'C') {
    bamPhim('clear');
  } else if (phim === 'Backspace') {
    event.preventDefault();
    bamPhim('lui');
  }
});
