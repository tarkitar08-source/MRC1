// Fungsi untuk merubah layar ke form pendaftaran
function bukaPendaftaran() {
    // Sembunyikan layar awal dan konten utama
    document.getElementById('hero').classList.add('hidden');
    document.getElementById('konten-utama').classList.add('hidden');
    
    // Tampilkan form pendaftaran
    document.getElementById('pendaftaran').classList.remove('hidden');
    
    // Scroll otomatis ke atas agar rapi
    window.scrollTo(0, 0);
}

// Fungsi untuk kembali ke tampilan utama
function kembaliKeUtama() {
    // Sembunyikan form pendaftaran
    document.getElementById('pendaftaran').classList.add('hidden');
    
    // Tampilkan kembali layar utama
    document.getElementById('hero').classList.remove('hidden');
    document.getElementById('konten-utama').classList.remove('hidden');
}

// Fungsi untuk memproses data dan mengirim ke WhatsApp
function kirimKeWhatsApp(event) {
    event.preventDefault(); // Mencegah reload halaman

    // Mengambil data dari input form
    const namaInput = document.getElementById('nama').value;
    const kontakInput = document.getElementById('kontak').value;

    // GANTI NOMOR INI dengan nomor WhatsApp admin organisasi kamu (gunakan kode negara, misal 62)
    const nomorAdmin = "6285947530899"; 

    // Menyusun template teks pesan pesan
    const teksPesan = `Halo Admin, saya ingin bergabung dengan Organisasi Robotik.\n\n` +
                      `*Data Pendaftar:*\n` +
                      `• Nama: ${namaInput}\n` +
                      `• No.WA/Email: ${kontakInput}`;

    // Encode teks agar aman untuk URL web
    const pesanUrl = encodeURIComponent(teksPesan);

    // Membuat link tujuan WhatsApp resmi
    const urlWhatsApp = `https://api.whatsapp.com/send?phone=${nomorAdmin}&text=${pesanUrl}`;

    // Membuka tab baru menuju WhatsApp dengan data tersebut
    window.open(urlWhatsApp, '_blank');
}