const danhSachViec = [
  { ten: 'Đọc chương HTML5 cơ bản', xong: true },
  { ten: 'Làm bài tập CSS Grid', xong: false },
  { ten: 'Quay video OBS nộp bài', xong: false }
];

const formViec = document.getElementById('form-viec');
const oNhapViec = document.getElementById('o-nhap-viec');
const danhSachEl = document.getElementById('danh-sach');
const chanTrang = document.getElementById('chan-trang');

function taoDongViec(viec, viTri) {
  const li = document.createElement('li');
  li.dataset.viTri = String(viTri);
  if (viec.xong) {
    li.className = 'done';
  }

  const oKiem = document.createElement('span');
  oKiem.className = 'o-kiem';
  oKiem.setAttribute('role', 'checkbox');
  oKiem.setAttribute('tabindex', '0');
  oKiem.setAttribute('aria-checked', viec.xong ? 'true' : 'false');
  oKiem.setAttribute('aria-label', 'Đánh dấu hoàn thành: ' + viec.ten);

  const tenViec = document.createElement('span');
  tenViec.className = 'ten-viec';
  tenViec.textContent = viec.ten;

  const nutXoa = document.createElement('button');
  nutXoa.type = 'button';
  nutXoa.className = 'nut-xoa';
  nutXoa.textContent = 'Xoá';
  nutXoa.setAttribute('aria-label', 'Xoá việc: ' + viec.ten);

  li.appendChild(oKiem);
  li.appendChild(tenViec);
  li.appendChild(nutXoa);
  return li;
}

function veDanhSach() {
  danhSachEl.textContent = '';

  if (!danhSachViec.length) {
    const trong = document.createElement('li');
    trong.className = 'trong';
    trong.textContent = 'Danh sách trống — hãy thêm việc mới ở ô phía trên.';
    danhSachEl.appendChild(trong);
  } else {
    danhSachViec.forEach(function (viec, viTri) {
      danhSachEl.appendChild(taoDongViec(viec, viTri));
    });
  }

  const chuaXong = danhSachViec.filter(function (viec) {
    return !viec.xong;
  }).length;
  chanTrang.textContent = 'Còn ' + chuaXong + ' việc chưa hoàn thành';
}

formViec.addEventListener('submit', function (event) {
  event.preventDefault();

  const ten = oNhapViec.value.trim();
  if (!ten) {
    oNhapViec.focus();
    return;
  }

  danhSachViec.push({ ten: ten, xong: false });
  oNhapViec.value = '';
  oNhapViec.focus();
  veDanhSach();
});

danhSachEl.addEventListener('click', function (event) {
  if (event.target.closest('.nut-xoa')) {
    const li = event.target.closest('li');
    const viTri = parseInt(li.dataset.viTri, 10);
    danhSachViec.splice(viTri, 1);
    veDanhSach();
    return;
  }

  const li = event.target.closest('li');
  if (li && li.dataset.viTri !== undefined) {
    const viTri = parseInt(li.dataset.viTri, 10);
    danhSachViec[viTri].xong = !danhSachViec[viTri].xong;
    veDanhSach();
  }
});

danhSachEl.addEventListener('keydown', function (event) {
  const oKiem = event.target.closest('.o-kiem');
  if (!oKiem) {
    return;
  }
  if (event.key === ' ' || event.key === 'Enter') {
    event.preventDefault();
    oKiem.click();
  }
});

veDanhSach();
