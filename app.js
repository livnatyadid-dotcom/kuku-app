document.addEventListener('DOMContentLoaded', () => {
    const nameInput   = document.getElementById('nameInput');
    const displayName = document.getElementById('displayName');
    const statChars   = document.getElementById('statChars');
    const statUnique  = document.getElementById('statUnique');
    const statVibe    = document.getElementById('statVibe');
    const likeBtn     = document.getElementById('likeBtn');
    const likeCount   = document.getElementById('likeCount');

    let liked = false;
    let likes = 2914;

    nameInput.addEventListener('input', (e) => {
        const value = e.target.value.trim();
        displayName.textContent = value || 'Hello';

        displayName.style.transform = 'scale(1.06)';
        setTimeout(() => { displayName.style.transform = 'scale(1)'; }, 120);

        const len = value.length;
        statChars.textContent  = len || '—';
        statUnique.textContent = len === 0 ? '—' : len > 8 ? 'S+' : len > 5 ? 'A+' : 'A';
        statVibe.textContent   = len === 0 ? '—' : len > 8 ? '🔥 Fire' : len > 5 ? '✨ Great' : '👍 Good';
    });

    document.querySelector('.cta-btn').addEventListener('click', () => {
        displayName.classList.remove('neon');
        // force reflow so re-clicking replays the animation
        void displayName.offsetWidth;
        displayName.classList.add('neon');
        displayName.addEventListener('animationend', () => {
            displayName.classList.remove('neon');
        }, { once: true });
    });

    likeBtn.addEventListener('click', () => {
        liked = !liked;
        likes += liked ? 1 : -1;
        likeBtn.classList.toggle('liked', liked);
        likeCount.textContent = likes.toLocaleString() + ' likes';
    });
});
