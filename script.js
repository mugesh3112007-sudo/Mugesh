document.addEventListener('DOMContentLoaded', () => {
    const welcomeScreen = document.getElementById('welcome-screen');
    const recruitScreen = document.getElementById('recruit-screen');
    const revealScreen = document.getElementById('reveal-screen');
    const celebrationScreen = document.getElementById('celebration-screen');
    const hakiOverlay = document.getElementById('haki-transition');
    
    const startBtn = document.getElementById('start-btn');
    const joinBtn = document.getElementById('join-btn');
    const meetCrewBtn = document.getElementById('meet-crew-btn');
    
    const userNameInput = document.getElementById('user-name');
    const displayName = document.getElementById('display-name');

    // Helper to switch screens
    const switchScreen = (from, to) => {
        from.classList.remove('active');
        to.classList.add('active');
    };

    // Page 1 -> Page 2
    startBtn.addEventListener('click', () => {
        switchScreen(welcomeScreen, recruitScreen);
        userNameInput.focus();
    });

    // Page 2 -> Haki Transition -> Page 3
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
            
            console.log(`%c THE REWARD IS REVEALED! `, 'background: #ffc107; color: #000; font-size: 20px; font-weight: bold;');
        }, 2200);
    });

    // Page 3 -> Page 4
    meetCrewBtn.addEventListener('click', () => {
        switchScreen(revealScreen, celebrationScreen);
        
        // Final celebratory console log
        const name = userNameInput.value.trim();
        console.log(`%c WELCOME TO THE FAMILY, ${name}! `, 'background: #d32f2f; color: #fff; font-size: 20px; font-weight: bold;');
    });

    // Allow Enter key to submit on name entry
    userNameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            joinBtn.click();
        }
    });

    // Prevent screen hidden bugs by ensuring initial state
    window.scrollTo(0, 0);
});
