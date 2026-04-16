document.addEventListener('DOMContentLoaded', () => {
    const welcomeScreen = document.getElementById('welcome-screen');
    const recruitScreen = document.getElementById('recruit-screen');
    const revealScreen = document.getElementById('reveal-screen');
    const hakiOverlay = document.getElementById('haki-transition');
    
    const startBtn = document.getElementById('start-btn');
    const joinBtn = document.getElementById('join-btn');
    const userNameInput = document.getElementById('user-name');
    const displayName = document.getElementById('display-name');

    // Start Button -> Name Entry
    startBtn.addEventListener('click', () => {
        welcomeScreen.classList.remove('active');
        recruitScreen.classList.add('active');
        userNameInput.focus();
    });

    // Join Button -> Haki Animation -> Reveal
    joinBtn.addEventListener('click', () => {
        const name = userNameInput.value.trim();
        
        if (!name) {
            userNameInput.style.borderColor = '#d32f2f';
            userNameInput.placeholder = 'Please enter a name first!';
            return;
        }

        // Set name on badge
        displayName.textContent = name.toUpperCase();

        // Start Haki Transition
        recruitScreen.classList.remove('active');
        hakiOverlay.classList.add('active');

        // Delay reveal until Haki animation peak
        setTimeout(() => {
            hakiOverlay.classList.remove('active');
            revealScreen.classList.add('active');
            
            // Trigger a celebrate effect in console or just let CSS do the work
            console.log(`%c WELCOME TO THE CREW, ${name}! `, 'background: #d32f2f; color: #fff; font-size: 20px; font-weight: bold;');
        }, 2200);
    });

    // Allow Enter key to submit
    userNameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            joinBtn.click();
        }
    });
});
