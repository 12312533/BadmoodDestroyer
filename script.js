document.addEventListener('DOMContentLoaded', function() {
    // --- AMBIL ELEMEN DARI DOM ---
    const rescueButton = document.getElementById('rescue-button');
    const initialScene = document.getElementById('initialScene');
    const rescueScene = document.getElementById('rescueScene');
    const coolPoseScene = document.getElementById('coolPoseScene'); // NEW: Adegan Pose Keren
    const finalVictoryScene = document.getElementById('finalVictoryScene'); // NEW: Adegan Kemenangan Akhir
    const failureScene = document.getElementById('failureScene');
    const badMoodBubble = document.getElementById('bad-mood-bubble');
    const badMoodTarget = document.getElementById('bad-mood-target');
    const rescuerPunch = document.getElementById('rescuer-punch');
    const badMoodBurst = document.getElementById('bad-mood-burst');
    // const backgroundMusic = document.getElementById('background-music'); // AUDIO DIHAPUS
    const retryButton = document.getElementById('retry-button');
    const finalButton = document.getElementById('final-button');

    // --- ELEMENT GALERI ---
    const poseImages = document.querySelectorAll('#coolPosesGallery .pose-image');
    let currentPoseIndex = 0;

    // --- KONSTANTA TIMING ---
    const failureTimeoutDuration = 5000; // 5 Detik waktu Bad Mood datang
    const punchAnimationDuration = 3000; // 3 Detik momen menangkis
    const galleryTransitionDuration = 2000; // 2 Detik fade antar foto di galeri
    const totalGalleryShowTime = galleryTransitionDuration * poseImages.length; // Total 6 detik untuk 3 foto
    let failureTimer;

    // --- FUNGSI GALERI TRANSISI POSE KEREN ---
    function startGalleryTransition() {
        // Reset Galeri ke Foto 1
        poseImages.forEach((img, index) => {
            img.classList.remove('active');
            if (index === 0) img.classList.add('active');
        });
        
        currentPoseIndex = 0;
        
        function nextImage() {
            // Jika sudah di foto terakhir, berhenti
            if (currentPoseIndex >= poseImages.length - 1) {
                return; 
            }
            poseImages[currentPoseIndex].classList.remove('active');
            currentPoseIndex = (currentPoseIndex + 1);
            poseImages[currentPoseIndex].classList.add('active');
        }

        // Transisi 1 ke 2 (setelah 2 detik)
        setTimeout(() => nextImage(), galleryTransitionDuration);
        
        // Transisi 2 ke 3 (setelah 4 detik dari awal)
        setTimeout(() => nextImage(), galleryTransitionDuration * 2);
        
        // Setelah semua foto pose keren ditampilkan, pindah ke adegan kemenangan akhir
        setTimeout(() => {
            coolPoseScene.classList.add('hidden');
            finalVictoryScene.classList.remove('hidden'); // Tampilkan adegan kemenangan akhir
        }, totalGalleryShowTime + 500); // Beri sedikit jeda setelah galeri selesai
    }


    // --- LOGIKA TIMER KEGAGALAN ---
    function startFailureTimer() {
        clearTimeout(failureTimer);
        
        // Pastikan animasi CSS berjalan (moveBadMood 5s linear forwards)
        badMoodBubble.classList.remove('hidden'); 
        badMoodBubble.style.animation = 'moveBadMood 5s linear forwards';
        
        failureTimer = setTimeout(() => {
            // Aksi saat GAGAL (setelah 5 detik)
            initialScene.classList.add('hidden');
            badMoodBubble.classList.add('hidden');
            failureScene.classList.remove('hidden');
        }, failureTimeoutDuration);
    }
    
    // Panggil di awal agar animasi dan timer 5 detik berjalan saat halaman dimuat
    startFailureTimer();

    
    // --- EVENT: TOMBOL SELAMATKAN DIKLIK (MISI SUKSES) ---
    rescueButton.addEventListener('click', function() {
        clearTimeout(failureTimer); // Hentikan timer kegagalan!
        
        // 1. Pindah ke Rescue Scene
        initialScene.classList.add('hidden');
        badMoodBubble.style.animation = 'none'; // Stop animasi Bad Mood
        badMoodBubble.classList.add('hidden'); 

        rescueScene.classList.remove('hidden');
        badMoodTarget.classList.remove('hidden');
        
        // 2. PICU KEDATANGAN TIBA-TIBA COWOK
        rescuerPunch.classList.remove('hidden');
        rescuerPunch.style.animation = 'none'; 
        rescuerPunch.style.right = '-300px'; 
        rescuerPunch.style.opacity = '0'; 
        
        setTimeout(() => {
            rescuerPunch.style.right = '20%'; // Posisi Akhir
            rescuerPunch.style.animation = `rescuerEnterPunch 0.5s ease-out forwards`; // Animasi masuk
            badMoodTarget.style.animation = 'shakeAttack 0.1s infinite'; // Bad mood bergetar ditangkis
        }, 50); 
        

        // 3. Jeda 3 detik untuk momen menangkis, lalu ledakan
        setTimeout(() => {
            badMoodTarget.style.animation = 'none'; // Stop Shake

            // Efek Ledakan (0.7 detik)
            badMoodBurst.classList.remove('hidden');
            badMoodBurst.style.animation = 'burstEffect 0.7s forwards'; 
            badMoodTarget.classList.add('hidden'); // Sembunyikan bubble yang ditangkis
            
            // 4. Pindah ke Adegan Pose Keren
            setTimeout(function() {
                rescueScene.classList.add('hidden');
                coolPoseScene.classList.remove('hidden'); // Tampilkan adegan pose keren
                
                // MULAI GALERI TRANSISI
                startGalleryTransition(); 

            }, 700); // Tunggu sampai ledakan selesai

        }, punchAnimationDuration); // Jeda 3 detik
    });
    
    // --- EVENT: TOMBOL COBA LAGI (RETRY) ---
    retryButton.addEventListener('click', function() {
        failureScene.classList.add('hidden');
        initialScene.classList.remove('hidden');
        
        // Reset Galeri (jika ada, meskipun pada failure tidak muncul)
        poseImages.forEach((img, index) => {
            img.classList.remove('active');
            if (index === 0) img.classList.add('active');
        });
        
        badMoodTarget.classList.add('hidden');
        rescuerPunch.classList.add('hidden');
        
        // Mulai ulang timer 5 detik
        startFailureTimer();
    });

    // --- EVENT: TOMBOL FINAL (Mulai Ulang Petualangan) ---
    finalButton.addEventListener('click', function() {
        finalVictoryScene.classList.add('hidden');
        initialScene.classList.remove('hidden');
        
        // Reset Galeri
        poseImages.forEach((img, index) => {
            img.classList.remove('active');
            if (index === 0) img.classList.add('active');
        });
        
        badMoodTarget.classList.add('hidden');
        rescuerPunch.classList.add('hidden');

        // Mulai ulang timer 5 detik
        startFailureTimer();
    });

});