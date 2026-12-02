document.addEventListener('DOMContentLoaded', () => {
  const savedData = JSON.parse(localStorage.getItem('rentalData')) || {};
  const form3 = document.getElementById('form-pesanan-3');
  if (!form3) return;

  const totalAwal = Number(savedData.totalBiaya || 0);
  const totalRupiah = 'Rp ' + totalAwal.toLocaleString('id-ID');
  document.getElementById('total-biaya').textContent = totalRupiah;

  form3.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!savedData.nama || !savedData.kendaraan) {
      alert('Data diri atau kendaraan belum diisi! Silakan lengkapi dulu.');
      window.location.href = 'data-diri.html';
      return;
    }


    document.getElementById('inv-nama').textContent = savedData.nama;
    document.getElementById('inv-kontak').textContent = `${savedData.wa} / ${savedData.email}`;
    document.getElementById('inv-alamat').textContent = savedData.alamat;
    document.getElementById('inv-unit').textContent = `${savedData.kendaraan} (${savedData.durasi} Hari)`;
    document.getElementById('inv-tambahan').textContent = savedData.tambahan;
    document.getElementById('inv-metode').textContent = document.getElementById('metode').value;
    document.getElementById('inv-total').textContent = totalRupiah;

    const imgKtp = document.getElementById('inv-ktp');
    if (savedData.ktpImage) {
      imgKtp.src = savedData.ktpImage;
    } else {
      imgKtp.style.display = 'none';
    }

    document.getElementById('box-form-bayar').style.display = 'none';
    document.getElementById('box-struk').style.display = 'block';
    localStorage.removeItem('rentalData');
  });
});