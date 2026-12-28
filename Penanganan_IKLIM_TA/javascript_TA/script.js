document.addEventListener("DOMContentLoaded", function () {

    // 1. Manipulasi DOM: mengambil dan mengubah judul
    var judul = document.querySelector("main h2");

    if (judul) {
        judul.textContent = judul.textContent + " 🌍";
    }

    // 2. Animasi dasar: menampilkan konten utama
    var main = document.querySelector("main");

    if (main) {
        main.classList.add("muncul");
    }

    // 3. Mengambil formulir kontak
    var form = document.querySelector("form");

    if (form) {

        // 4. Event handling: dijalankan ketika tombol kirim ditekan
        form.addEventListener("submit", function (event) {

            // Mencegah halaman dimuat ulang secara otomatis
            event.preventDefault();

            // Mengambil elemen input berdasarkan ID
            var nama = document.querySelector("#nama");
            var email = document.querySelector("#email");
            var pesan = document.querySelector("#pesan");

            // 5. Validasi nama minimal 3 karakter
            if (nama.value.trim().length < 3) {
                alert("Nama minimal 3 karakter.");
                nama.focus();
                return;
            }

            // 6. Validasi format email sederhana
            if (!email.value.includes("@") || !email.value.includes(".")) {
                alert("Format email belum benar.");
                email.focus();
                return;
            }

            // 7. Validasi pesan minimal 10 karakter
            if (pesan.value.trim().length < 10) {
                alert("Pesan minimal 10 karakter.");
                pesan.focus();
                return;
            }

            // 8. Menampilkan pemberitahuan dan mengosongkan form
            alert("Pesan berhasil dikirim!");
            form.reset();
        });
    }
});
