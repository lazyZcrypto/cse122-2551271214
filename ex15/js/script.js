const elPhepTinh = document.getElementById('phep-tinh');
const elKetQua = document.getElementById('ket-qua');
const banPhim = document.getElementById('ban-phim');

const CAC_PHEP_TOAN = ['+', '−', '×', '÷'];
let bieuThuc = '';
let vuaTinh = false;

function laChuSo(c) {
  return c >= '0' && c <= '9';
}

function laPhepToan(c) {
  return CAC_PHEP_TOAN.indexOf(c) !== -1;
}

function dinhDangBieuThuc(expr) {
  return expr.replace(/([+−×÷])/g, ' $1 ').replace(/\s+/g, ' ').trim();
}

function dinhDangKetQua(so) {
  if (!isFinite(so)) {
    throw new Error('Khong hop le');
  }
  const lamTron = Math.round(so * 1e10) / 1e10;
  const ketQua = Object.is(lamTron, -0) ? 0 : lamTron;
  if (Math.abs(ketQua) >= 1e12 || (ketQua !== 0 && Math.abs(ketQua) < 1e-9)) {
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

function capNhatManHinh(chayXemTruoc) {
  elKetQua.classList.remove('loi');
  elPhepTinh.textContent = dinhDangBieuThuc(bieuThuc);
  if (!bieuThuc) {
    elKetQua.textContent = '0';
    return;
  }
  if (chayXemTruoc) {
    try {
      elKetQua.textContent = dinhDangKetQua(tinhGiaTri(bieuThuc));
    } catch (loi) {
      // giữ nguyên kết quả hợp lệ gần nhất khi biểu thức còn đang nhập dở
    }
  }
}

function demNgoacMo() {
  let dem = 0;
  for (let i = 0; i < bieuThuc.length; i++) {
    if (bieuThuc[i] === '(') {
      dem++;
    } else if (bieuThuc[i] === ')') {
      dem--;
    }
  }
  return dem;
}

function kyTuCuoi() {
  return bieuThuc.charAt(bieuThuc.length - 1);
}

function bamPhim(phim) {
  if (phim === 'clear') {
    bieuThuc = '';
    vuaTinh = false;
    elKetQua.classList.remove('loi');
    elPhepTinh.textContent = '';
    elKetQua.textContent = '0';
    return;
  }

  if (phim === '=') {
    if (!bieuThuc) {
      return;
    }
    try {
      const ketQua = tinhGiaTri(bieuThuc);
      const ketQuaText = dinhDangKetQua(ketQua);
      elPhepTinh.textContent = dinhDangBieuThuc(bieuThuc) + ' =';
      elKetQua.classList.remove('loi');
      elKetQua.textContent = ketQuaText;
      bieuThuc = ketQuaText;
      vuaTinh = true;
    } catch (loi) {
      elPhepTinh.textContent = dinhDangBieuThuc(bieuThuc) + ' =';
      elKetQua.textContent = 'Lỗi';
      elKetQua.classList.add('loi');
      bieuThuc = '';
      vuaTinh = false;
    }
    return;
  }

  if (laChuSo(phim) || phim === '.') {
    if (vuaTinh) {
      bieuThuc = '';
      vuaTinh = false;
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
    } else {
      bieuThuc += phim;
    }
    capNhatManHinh(true);
    return;
  }

  if (phim === '()') {
    if (vuaTinh) {
      vuaTinh = false;
    }
    const cuoi = kyTuCuoi();
    if (demNgoacMo() > 0 && (laChuSo(cuoi) || cuoi === ')' || cuoi === '%')) {
      bieuThuc += ')';
    } else if (!bieuThuc || laPhepToan(cuoi) || cuoi === '(') {
      bieuThuc += '(';
    } else if (laChuSo(cuoi) || cuoi === ')' || cuoi === '%') {
      bieuThuc += '×(';
    } else {
      bieuThuc += '(';
    }
    capNhatManHinh(true);
    return;
  }

  if (phim === '(' || phim === ')') {
    bamPhim('()');
    return;
  }

  if (laPhepToan(phim)) {
    if (vuaTinh) {
      vuaTinh = false;
    }
    if (!bieuThuc) {
      if (phim === '−') {
        bieuThuc = '−';
        capNhatManHinh(true);
      }
      return;
    }
    const cuoi = kyTuCuoi();
    if (cuoi === '.') {
      bieuThuc = bieuThuc.slice(0, -1);
    }
    if (laPhepToan(kyTuCuoi())) {
      bieuThuc = bieuThuc.slice(0, -1) + phim;
    } else if (kyTuCuoi() === '(') {
      if (phim === '−') {
        bieuThuc += phim;
      } else {
        return;
      }
    } else {
      bieuThuc += phim;
    }
    capNhatManHinh(false);
    return;
  }

  if (phim === '%') {
    if (vuaTinh) {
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
  bamPhim(nut.dataset.phim);
});

document.addEventListener('keydown', function (event) {
  if (event.ctrlKey || event.metaKey || event.altKey) {
    return;
  }
  const phim = event.key;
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
  } else if (phim === '(' || phim === ')') {
    bamPhim('()');
  } else if (phim === 'Enter' || phim === '=') {
    event.preventDefault();
    bamPhim('=');
  } else if (phim === 'Escape' || phim === 'c' || phim === 'C') {
    bamPhim('clear');
  } else if (phim === 'Backspace') {
    event.preventDefault();
    if (vuaTinh) {
      bieuThuc = '';
      vuaTinh = false;
      elPhepTinh.textContent = '';
      elKetQua.textContent = '0';
    } else {
      bieuThuc = bieuThuc.slice(0, -1);
      capNhatManHinh(true);
    }
  }
});
