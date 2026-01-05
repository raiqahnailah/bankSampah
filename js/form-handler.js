// Form Handler untuk Setor Sampah
document.addEventListener('DOMContentLoaded', function() {
    const setorForm = document.getElementById('setorForm');
    const alertOverlay = document.getElementById('alertOverlay');
    const alertClose = document.getElementById('alertClose');
    
    // Initialize data storage if not exists
    if (!localStorage.getItem('setorSampahData')) {
        localStorage.setItem('setorSampahData', JSON.stringify([]));
    }
    
    // Form validation and submission
    if (setorForm) {
        setorForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Reset error messages
            clearErrors();
            
            // Validate form
            if (validateForm()) {
                // Get form data
                const formData = {
                    id: Date.now(),
                    nama: document.getElementById('nama').value.trim(),
                    telepon: document.getElementById('telepon').value.trim(),
                    email: document.getElementById('email').value.trim(),
                    alamat: document.getElementById('alamat').value.trim(),
                    jenisSampah: document.getElementById('jenisSampah').value,
                    berat: parseInt(document.getElementById('berat').value),
                    catatan: document.getElementById('catatan').value.trim(),
                    tanggal: new Date().toISOString(),
                    status: 'menunggu'
                };
                
                // Save to localStorage
                saveToLocalStorage(formData);
                
                // Show success alert
                showAlert(formData);
                
                // Reset form
                setorForm.reset();
            }
        });
    }
    
    // Form validation function
    function validateForm() {
        let isValid = true;
        
        // Validate nama
        const nama = document.getElementById('nama');
        if (!nama.value.trim()) {
            showError('namaError', 'Nama lengkap harus diisi');
            isValid = false;
        } else if (nama.value.trim().length < 3) {
            showError('namaError', 'Nama minimal 3 karakter');
            isValid = false;
        }
        
        // Validate telepon
        const telepon = document.getElementById('telepon');
        const teleponRegex = /^[0-9]{10,13}$/;
        if (!telepon.value.trim()) {
            showError('teleponError', 'Nomor HP harus diisi');
            isValid = false;
        } else if (!teleponRegex.test(telepon.value.trim())) {
            showError('teleponError', 'Nomor HP harus 10-13 digit angka');
            isValid = false;
        }
        
        // Validate email
        const email = document.getElementById('email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.value.trim()) {
            showError('emailError', 'Email harus diisi');
            isValid = false;
        } else if (!emailRegex.test(email.value.trim())) {
            showError('emailError', 'Format email tidak valid');
            isValid = false;
        }
        
        // Validate alamat
        const alamat = document.getElementById('alamat');
        if (!alamat.value.trim()) {
            showError('alamatError', 'Alamat lengkap harus diisi');
            isValid = false;
        } else if (alamat.value.trim().length < 10) {
            showError('alamatError', 'Alamat terlalu pendek');
            isValid = false;
        }
        
        // Validate jenis sampah
        const jenisSampah = document.getElementById('jenisSampah');
        if (!jenisSampah.value) {
            showError('jenisSampahError', 'Pilih jenis sampah');
            isValid = false;
        }
        
        // Validate berat
        const berat = document.getElementById('berat');
        if (!berat.value) {
            showError('beratError', 'Perkiraan berat harus diisi');
            isValid = false;
        } else if (parseInt(berat.value) < 1) {
            showError('beratError', 'Berat minimal 1 kg');
            isValid = false;
        } else if (parseInt(berat.value) > 1000) {
            showError('beratError', 'Berat maksimal 1000 kg');
            isValid = false;
        }
        
        return isValid;
    }
    
    // Show error message
    function showError(elementId, message) {
        const errorElement = document.getElementById(elementId);
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.style.display = 'block';
            
            // Highlight input field
            const inputId = elementId.replace('Error', '');
            const inputElement = document.getElementById(inputId);
            if (inputElement) {
                inputElement.style.borderColor = '#e74c3c';
            }
        }
    }
    
    // Clear all error messages
    function clearErrors() {
        const errorElements = document.querySelectorAll('.error-message');
        errorElements.forEach(element => {
            element.textContent = '';
            element.style.display = 'none';
        });
        
        // Reset input borders
        const inputs = document.querySelectorAll('#setorForm input, #setorForm select, #setorForm textarea');
        inputs.forEach(input => {
            input.style.borderColor = '#dadce0';
        });
    }
    
    // Save data to localStorage
    function saveToLocalStorage(data) {
        try {
            const existingData = JSON.parse(localStorage.getItem('setorSampahData') || '[]');
            existingData.push(data);
            localStorage.setItem('setorSampahData', JSON.stringify(existingData));
            
            // Also save to a backup in sessionStorage
            sessionStorage.setItem('lastSubmission', JSON.stringify(data));
            
            return true;
        } catch (error) {
            console.error('Error saving data:', error);
            return false;
        }
    }
    
    // Show success alert
    function showAlert(formData) {
        if (alertOverlay) {
            const alertMessage = document.getElementById('alertMessage');
            if (alertMessage) {
                alertMessage.innerHTML = `
                    Terima kasih <strong>${formData.nama}</strong>! Pengajuan setor sampah Anda telah berhasil.<br><br>
                    <strong>Detail Pengajuan:</strong><br>
                    • Jenis Sampah: ${formData.jenisSampah}<br>
                    • Perkiraan Berat: ${formData.berat} kg<br>
                    • Nomor Referensi: #${formData.id}<br><br>
                    Tim kami akan menghubungi Anda di nomor <strong>${formData.telepon}</strong> dalam 1-2 hari kerja.
                `;
            }
            
            alertOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }
    
    // Close alert
    if (alertClose) {
        alertClose.addEventListener('click', function() {
            if (alertOverlay) {
                alertOverlay.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }
    
    // Close alert when clicking outside
    if (alertOverlay) {
        alertOverlay.addEventListener('click', function(e) {
            if (e.target === alertOverlay) {
                alertOverlay.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }
    
    // Input real-time validation
    const inputs = document.querySelectorAll('#setorForm input, #setorForm select, #setorForm textarea');
    
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            const inputId = this.id;
            const errorElementId = inputId + 'Error';
            
            // Clear previous error
            const errorElement = document.getElementById(errorElementId);
            if (errorElement) {
                errorElement.textContent = '';
                this.style.borderColor = '#dadce0';
            }
            
            // Validate based on input type
            if (this.value.trim() && this.hasAttribute('required')) {
                switch(inputId) {
                    case 'nama':
                        if (this.value.trim().length < 3) {
                            showError(errorElementId, 'Nama minimal 3 karakter');
                        }
                        break;
                    case 'telepon':
                        const teleponRegex = /^[0-9]{10,13}$/;
                        if (!teleponRegex.test(this.value.trim())) {
                            showError(errorElementId, 'Nomor HP harus 10-13 digit angka');
                        }
                        break;
                    case 'email':
                        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                        if (!emailRegex.test(this.value.trim())) {
                            showError(errorElementId, 'Format email tidak valid');
                        }
                        break;
                    case 'alamat':
                        if (this.value.trim().length < 10) {
                            showError(errorElementId, 'Alamat terlalu pendek');
                        }
                        break;
                    case 'berat':
                        const beratValue = parseInt(this.value);
                        if (beratValue < 1) {
                            showError(errorElementId, 'Berat minimal 1 kg');
                        } else if (beratValue > 1000) {
                            showError(errorElementId, 'Berat maksimal 1000 kg');
                        }
                        break;
                }
            }
        });
        
        // Remove error on focus
        input.addEventListener('focus', function() {
            const inputId = this.id;
            const errorElementId = inputId + 'Error';
            const errorElement = document.getElementById(errorElementId);
            
            if (errorElement) {
                errorElement.textContent = '';
            }
            
            this.style.borderColor = '#dadce0';
        });
    });
    
    // Format telepon input
    const teleponInput = document.getElementById('telepon');
    if (teleponInput) {
        teleponInput.addEventListener('input', function() {
            // Remove non-numeric characters
            this.value = this.value.replace(/[^0-9]/g, '');
        });
    }
    
    // Prevent negative values in berat input
    const beratInput = document.getElementById('berat');
    if (beratInput) {
        beratInput.addEventListener('input', function() {
            if (this.value < 1) {
                this.value = 1;
            }
        });
    }
});