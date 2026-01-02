// [cite: 14] JavaScript

// Contoh 1: Menambahkan fungsionalitas validasi/aksi pada form
document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Mencegah form dikirim secara default

    // Ambil nilai dari input
    const nama = document.getElementById('nama').value;
    const email = document.getElementById('email').value;
    const pesan = document.getElementById('pesan').value;
    
    // Logika validasi/aksi
    if (nama && email && pesan) {
        alert('Terima kasih, ' + nama + '! Pesan Anda telah kami terima.');
        // Anda bisa tambahkan AJAX di sini untuk mengirim data ke server
        
        // Mengosongkan form
        this.reset();
    } else {
        alert('Mohon lengkapi semua field!');
    }
});

// Contoh 2: Efek sederhana pada elemen header saat halaman dimuat
document.addEventListener('DOMContentLoaded', (event) => {
    const header = document.querySelector('.main-header');
    if(header) {
        // Contoh: Mengganti warna background setelah 3 detik (simulasi animasi)
        setTimeout(() => {
            header.style.backgroundColor = '#555';
        }, 3000);
    }
});