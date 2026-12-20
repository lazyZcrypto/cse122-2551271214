const KY_QUAN = [
  {
    thuTu: 1,
    ten: 'Vịnh Hạ Long',
    anh: 'images/1-vinh-ha-long.jpg',
    moTa: 'Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.'
  },
  {
    thuTu: 2,
    ten: 'Hang Sơn Đoòng',
    anh: 'images/2-son-doong.jpg',
    moTa: 'Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.'
  },
  {
    thuTu: 3,
    ten: 'Thác Bản Giốc',
    anh: 'images/3-thac-ban-gioc.jpg',
    moTa: 'Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.'
  },
  {
    thuTu: 4,
    ten: 'Fansipan',
    anh: 'images/4-fansipan.jpg',
    moTa: '“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.'
  },
  {
    thuTu: 5,
    ten: 'Đồng bằng sông Cửu Long',
    anh: 'images/5-mekong.jpg',
    moTa: 'Vựa lúa, miệt vườn sông nước trù phú miền Nam.'
  },
  {
    thuTu: 6,
    ten: 'Động Phong Nha',
    anh: 'images/6-phong-nha.jpg',
    moTa: 'Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.'
  }
];

const luoiKyQuan = document.getElementById('luoi-ky-quan');

function taoTheKyQuan(kyQuan, viTri) {
  const the = document.createElement('article');
  the.className = 'the';
  the.setAttribute('role', 'listitem');
  the.style.setProperty('--do-tre', viTri * 70 + 'ms');

  const anh = document.createElement('img');
  anh.src = kyQuan.anh;
  anh.alt = kyQuan.ten;
  anh.width = 800;
  anh.height = 440;

  const tieuDe = document.createElement('h2');
  tieuDe.textContent = kyQuan.thuTu + '. ' + kyQuan.ten;

  const moTa = document.createElement('p');
  moTa.textContent = kyQuan.moTa;

  the.appendChild(anh);
  the.appendChild(tieuDe);
  the.appendChild(moTa);
  return the;
}

KY_QUAN.forEach(function (kyQuan, viTri) {
  luoiKyQuan.appendChild(taoTheKyQuan(kyQuan, viTri));
});
