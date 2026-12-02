document.addEventListener('DOMContentLoaded', () => {
  const form2 = document.getElementById('form-pesanan-2');
  if (form2) {
    const selectKendaraan = document.getElementById('pilih-kendaraan');
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('unit')) {
      selectKendaraan.value = urlParams.get('unit');
    }

    form2.addEventListener('submit', (e) => {
      e.preventDefault();
      const hargaUnit = parseInt(selectKendaraan.value) || 0;
      const namaUnit = selectKendaraan.options[selectKendaraan.selectedIndex].text.split(' (')[0];
      const durasi = parseInt(document.getElementById('lama-sewa').value) || 1;
      const pakaiHelm = document.getElementById('cek-helm').checked;
      const pakaiSupir = document.getElementById('cek-supir').checked;

      const totalBiaya = (hargaUnit * durasi) + (pakaiHelm ? 20000 : 0) + (pakaiSupir ? 150000 * durasi : 0);
      const tambahan = [];
      if (pakaiHelm) tambahan.push('Helm Tambahan');
      if (pakaiSupir) tambahan.push('Jasa Supir');

      const current = JSON.parse(localStorage.getItem('rentalData')) || {};
      localStorage.setItem('rentalData', JSON.stringify({
        ...current,
        kendaraan: namaUnit,
        durasi,
        tambahan: tambahan.length > 0 ? tambahan.join(', ') : 'Tidak ada',
        totalBiaya
      }));
      window.location.href = 'syarat.html';
    });
  }
});