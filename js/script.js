// Bank Sampah Digital - Main JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
    }
    
    // Highlight active navigation link
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || 
            (currentPage === '' && linkPage === 'index.html') ||
            (linkPage === 'index.html' && currentPage === '')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    // Program detail modal functionality
    const detailButtons = document.querySelectorAll('.btn-detail');
    const modalOverlay = document.getElementById('modalOverlay');
    const modalClose = document.getElementById('modalClose');
    const modalTutup = document.getElementById('modalTutup');
    const modalAjukan = document.getElementById('modalAjukan');
    
    // Program data
    const programData = {
        1: {
            title: "Bank Sampah Rumah Tangga",
            description: "Program khusus untuk rumah tangga dengan sistem penjemputan rutin setiap minggu. Dapatkan poin untuk setiap setoran.",
            details: "<p>Program ini dirancang khusus untuk keluarga dan rumah tangga yang ingin berkontribusi pada lingkungan yang lebih bersih sambil mendapatkan manfaat ekonomi.</p><h4>Fitur Utama:</h4><ul><li>Penjemputan rutin setiap minggu sesuai jadwal</li><li>Sistem poin yang dapat ditukar dengan uang atau sembako</li><li>Laporan bulanan tentang dampak lingkungan yang dihasilkan</li><li>Bimbingan tentang pemilahan sampah yang benar</li><li>Gratis biaya penjemputan untuk setoran minimal 5kg</li></ul><h4>Manfaat:</h4><ul><li>Rumah lebih bersih dan rapi</li><li>Pendapatan tambahan dari sampah</li><li>Kontribusi langsung untuk lingkungan</li><li>Edukasi untuk seluruh keluarga</li></ul>"
        },
        2: {
            title: "Bank Sampah Sekolah",
            description: "Edukasi dan praktik pengelolaan sampah untuk siswa. Sekolah dapat menukar sampah dengan alat pendidikan.",
            details: "<p>Program kolaborasi dengan sekolah untuk menciptakan generasi yang peduli lingkungan melalui edukasi dan praktik langsung pengelolaan sampah.</p><h4>Fitur Utama:</h4><ul><li>Workshop dan edukasi tentang daur ulang untuk siswa</li><li>Sistem pengumpulan sampah di lingkungan sekolah</li><li>Penukaran sampah dengan alat pendidikan atau poin untuk sekolah</li><li>Kompetisi kelas dengan hadiah menarik</li><li>Sertifikat penghargaan untuk sekolah dan siswa berprestasi</li></ul><h4>Manfaat:</h4><ul><li>Membangun karakter peduli lingkungan sejak dini</li><li>Sekolah menjadi lebih bersih dan hijau</li><li>Pendanaan tambahan untuk kegiatan sekolah</li><li>Pengalaman belajar yang aplikatif</li></ul>"
        },
        3: {
            title: "Bank Sampah Perkantoran",
            description: "Program untuk kantor dan perusahaan dengan sistem setor massal. Dapatkan sertifikat penghijauan perusahaan.",
            details: "<p>Solusi pengelolaan sampah untuk kantor dan perusahaan yang ingin menerapkan prinsip ramah lingkungan dan meningkatkan citra perusahaan.</p><h4>Fitur Utama:</h4><ul><li>Penjemputan sampah massal sesuai volume perusahaan</li><li>Sistem pelaporan terperinci untuk CSR perusahaan</li><li>Sertifikat penghijauan perusahaan</li><li>Konsultasi pengelolaan sampah perkantoran</li><li>Program khusus untuk kertas dan sampah elektronik</li></ul><h4>Manfaat:</h4><ul><li>Meningkatkan citra perusahaan yang ramah lingkungan</li><li>Memenuhi regulasi lingkungan perusahaan</li><li>Mengurangi biaya pembuangan sampah</li><li>Karyawan lebih sadar akan lingkungan</li></ul>"
        },
        4: {
            title: "Sampah Jadi Tabungan",
            description: "Setor sampah dapat ditabung dan dicairkan kapan saja. Bisa juga ditukar dengan sembako atau pulsa.",
            details: "<p>Program fleksibel yang memungkinkan masyarakat menabung hasil setoran sampah dan mencairkannya sesuai kebutuhan, atau menukarnya dengan barang kebutuhan sehari-hari.</p><h4>Fitur Utama:</h4><ul><li>Sistem tabungan dengan buku tabungan digital</li><li>Pencairan dana kapan saja melalui transfer bank</li><li>Penukaran poin dengan sembako di mitra toko</li><li>Penukaran dengan pulsa atau paket data</li><li>Sistem referensi dengan bonus tambahan</li></ul><h4>Manfaat:</h4><ul><li>Fleksibilitas dalam penggunaan hasil setoran</li><li>Pendapatan tambahan yang stabil</li><li>Akses mudah ke kebutuhan sehari-hari</li><li>Mendorong kebiasaan menabung</li></ul>"
        },
        5: {
            title: "Program Hijau Bersama",
            description: "Setiap 10kg sampah yang disetor, kami akan menanam 1 pohon atas nama Anda di area reboisasi kota.",
            details: "<p>Program yang menggabungkan pengelolaan sampah dengan reboisasi kota. Setiap setoran sampah berkontribusi pada penanaman pohon di area yang membutuhkan.</p><h4>Fitur Utama:</h4><ul><li>Setiap 10kg sampah = 1 pohon ditanam</li><li>Sertifikat penanaman pohon dengan nama penyetor</li><li>Update rutin tentang pertumbuhan pohon yang ditanam</li><li>Kunjungan ke lokasi penanaman pohon</li><li>Program khusus untuk perusahaan CSR</li></ul><h4>Manfaat:</h4><ul><li>Kontribusi langsung pada penghijauan kota</li><li>Dampak lingkungan ganda: kurangi sampah + tambah oksigen</li><li>Kepuasan personal melihat kontribusi nyata</li><li>Legacy hijau untuk generasi mendatang</li></ul>"
        },
        6: {
            title: "Kompetisi Lingkungan",
            description: "Kompetisi bulanan dengan hadiah menarik untuk penyetor sampah teraktif dan komunitas terbaik.",
            details: "<p>Program kompetisi untuk meningkatkan partisipasi masyarakat dalam pengelolaan sampah dengan hadiah menarik setiap bulannya.</p><h4>Fitur Utama:</h4><ul><li>Kompetisi perorangan dengan hadiah uang tunai</li><li>Kompetisi RT/RW dengan hadiah sarana lingkungan</li><li>Kompetisi sekolah dengan hadiah alat pendidikan</li><li>Pengumuman pemenang setiap akhir bulan</li><li>Sistem poin yang transparan dan terverifikasi</li></ul><h4>Manfaat:</h4><ul><li>Motivasi tambahan untuk aktif menyetor sampah</li><li>Membangun komunitas peduli lingkungan</li><li>Hadiah menarik yang bermanfaat</li><li>Suasana positif dan kompetitif yang sehat</li></ul>"
        }
    };
    
    // Open modal when detail button is clicked
    if (detailButtons.length > 0) {
        detailButtons.forEach(button => {
            button.addEventListener('click', function() {
                const programId = this.getAttribute('data-program');
                const program = programData[programId];
                
                if (program && modalOverlay) {
                    document.getElementById('modalTitle').textContent = program.title;
                    document.getElementById('modalBody').innerHTML = `
                        <p><strong>Deskripsi:</strong> ${program.description}</p>
                        ${program.details}
                    `;
                    
                    modalOverlay.classList.add('active');
                    document.body.style.overflow = 'hidden';
                }
            });
        });
    }
    
    // Close modal
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }
    
    if (modalTutup) {
        modalTutup.addEventListener('click', closeModal);
    }
    
    if (modalAjukan) {
        modalAjukan.addEventListener('click', function() {
            closeModal();
            // Scroll to setor sampah form
            const setorSection = document.getElementById('setor-sampah');
            if (setorSection) {
                setorSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
    
    // Close modal when clicking outside
    if (modalOverlay) {
        modalOverlay.addEventListener('click', function(e) {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });
    }
    
    function closeModal() {
        if (modalOverlay) {
            modalOverlay.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }
    
    // Newsletter form submission
    const newsletterForms = document.querySelectorAll('.newsletter-form');
    
    newsletterForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            
            if (emailInput && emailInput.value) {
                // Simpan ke localStorage
                const subscriptions = JSON.parse(localStorage.getItem('newsletterSubscriptions') || '[]');
                subscriptions.push({
                    email: emailInput.value,
                    date: new Date().toISOString()
                });
                localStorage.setItem('newsletterSubscriptions', JSON.stringify(subscriptions));
                
                // Tampilkan pesan sukses
                alert('Terima kasih! Anda telah berlangganan newsletter Bank Sampah Digital.');
                emailInput.value = '';
            }
        });
    });
    
    // Add animation on scroll
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.news-card, .service-card, .program-card, .goal-card, .team-card');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Set initial state for animation
    const animatedElements = document.querySelectorAll('.news-card, .service-card, .program-card, .goal-card, .team-card');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // Run animation on load and scroll
    window.addEventListener('load', animateOnScroll);
    window.addEventListener('scroll', animateOnScroll);
    
    // Update copyright year
    const copyrightElement = document.querySelector('.footer-bottom p');
    if (copyrightElement) {
        const currentYear = new Date().getFullYear();
        copyrightElement.innerHTML = copyrightElement.innerHTML.replace('2023', currentYear);
    }
});