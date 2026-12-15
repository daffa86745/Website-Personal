// 1. Menu Navigasi
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav-links');

if (menuButton && navigation) {
    menuButton.addEventListener('click', function () {
        navigation.classList.toggle('is-open');

        const menuAktif = navigation.classList.contains('is-open');

        menuButton.setAttribute('aria-expanded', menuAktif);
        
        menuButton.textContent = menuAktif ? '✕' : '☰';
    });
}

// Menutup menu setelah link dipilih
document.querySelectorAll('.nav-links a').forEach(function (link) {
    link.addEventListener('click', function () {
        navigation?.classList.remove('is-open');

        if (menuButton) {
            menuButton.setAttribute('aria-expanded', 'false');
            menuButton.textContent = '☰';
        }
    });
});


// 2. Kuis Database
const pilihanJawaban = document.querySelectorAll('.quiz-option');
const pesanKuis = document.querySelector('#quiz-feedback');

pilihanJawaban.forEach(function (pilihan) {
    pilihan.addEventListener('click', function () {

        const jawabanBenar = pilihan.dataset.answer === 'correct';

        if (jawabanBenar) {
            pesanKuis.textContent = 'Hebat! Jawaban kamu benar. Primary key berfungsi sebagai identitas unik setiap record.';
            pesanKuis.style.color = '#16a77b';
        } else {
            pesanKuis.textContent = 'Jawaban belum tepat. Coba pelajari kembali bagian primary key.';
            pesanKuis.style.color = '#e05252';
        }

        pilihanJawaban.forEach(function (item) {
            item.disabled = true;
        });
    });
});


// 3. Tombol Salin SQL
const tombolSalin = document.querySelector('#copy-query');

const kodeSQL = `SELECT nama, kelas
FROM siswa
WHERE kelas = '10-A';`;

if (tombolSalin) {
    tombolSalin.addEventListener('click', function () {

        navigator.clipboard.writeText(kodeSQL)
            .then(() => {
                tombolSalin.textContent = 'Kode Berhasil Disalin!';
                tombolSalin.style.background = '#16a77b';
            })
            .catch(() => {
                tombolSalin.textContent = 'Tidak Bisa Menyalin';
            });

    });
}


// 4. Animasi sederhana saat halaman digulir
const semuaBagian = document.querySelectorAll('section');

const pengamat = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add('section-active');
        }
    });
}, {
    threshold: 0.15
});

semuaBagian.forEach(function (bagian) {
    pengamat.observe(bagian);
});