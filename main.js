
    let isAnyModalOpen = false;
    let isPlaying = false;

function toggleMusic() {
    const audio = document.getElementById('myAudio');
    const button = document.querySelector('.music-button');
    
    if (isPlaying) {
        audio.pause();
        button.innerHTML = '<img class="musicIcon" src="images/nosound.png" >';
        isPlaying = false;
    } else {
        audio.play();
        button.innerHTML = '<img class="musicIcon" src="images/sound.png" >';
        isPlaying = true;
        audio.currentTime = 0; // Start from the beginning
    }
}

function openModal(page) {
    const wasOpen = isAnyModalOpen;
    
    // Close all modals first (without animation when switching)
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => modal.classList.remove('active'));
    
    // Open the selected modal
    const modalId = page + 'Modal';
    const modal = document.getElementById(modalId);
    const content = modal.querySelector('.modal-content');
    
    // Only animate if no modal was open before
    if (wasOpen) {
        content.style.animation = 'none';
    } else {
        content.style.animation = 'zoomIn 0.3s ease-out';
        document.body.style.overflow = 'hidden';
    }
    
    modal.classList.add('active');
    isAnyModalOpen = true;
}

function closeModal(page) {
    const modalId = page + 'Modal';
    const modal = document.getElementById(modalId);
    const content = modal.querySelector('.modal-content');
    
    // Add closing animation
    content.style.animation = 'zoomOut 0.3s ease-out';
    
    // Wait for animation to finish before hiding
    setTimeout(() => {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
        isAnyModalOpen = false;
    }, 300); // Match animation duration (0.3s = 300ms)
}

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        const activeModal = document.querySelector('.modal.active');
        if (activeModal) {
            const content = activeModal.querySelector('.modal-content');
            content.style.animation = 'zoomOut 0.3s ease-out';
            
            setTimeout(() => {
                activeModal.classList.remove('active');
                document.body.style.overflow = 'auto';
                isAnyModalOpen = false;
            }, 300);
        }
    }
});
    


