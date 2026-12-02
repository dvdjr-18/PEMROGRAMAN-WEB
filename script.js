document.addEventListener('DOMContentLoaded', () => {
  const form1 = document.getElementById('form-pesanan-1');
  if (form1) {
    form1.addEventListener('submit', (e) => {
      e.preventDefault();
      const file = document.getElementById('ktp').files[0];

      const simpanData = (base64Img) => {
        const current = JSON.parse(localStorage.getItem('rentalData')) || {};
        localStorage.setItem('rentalData', JSON.stringify({
          ...current,
          nama: document.getElementById('nama').value.trim(),
          wa: document.getElementById('wa').value.trim(),
          email: document.getElementById('email').value.trim(),
          alamat: document.getElementById('alamat').value.trim(),
          ktpImage: base64Img
        }));
        window.location.href = 'katalog.html';
      };

      if (file) {
        const reader = new FileReader();
        reader.onload = (ev) => simpanData(ev.target.result);
        reader.readAsDataURL(file);
      } else {
        simpanData(null);
      }
    });
  }
});