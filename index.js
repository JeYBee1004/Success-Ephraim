
    const confettiContainer = document.getElementById('confetti');
    const celebrateBtn = document.getElementById('celebrateBtn');

    function makeConfettiPiece() {
      const div = document.createElement('div');
      div.className = 'piece';
      div.style.left = Math.random() * 100 + '%';
      div.style.animationDuration = (2 + Math.random() * 2) + 's';
      div.style.transform = `rotate(${Math.random() * 360}deg)`;
      return div;
    }

    function burstConfetti(amount = 40) {
      for (let i = 0; i < amount; i++) {
        const piece = makeConfettiPiece();
        confettiContainer.appendChild(piece);
        setTimeout(() => piece.remove(), 3000);
      }
    }

    celebrateBtn.addEventListener('click', () => {
      burstConfetti();
      celebrateBtn.textContent = 'Celebrating 🎉';
      setTimeout(() => celebrateBtn.textContent = 'Celebrate 🎊', 2000);
    });

    window.addEventListener('load', () => {
      setTimeout(() => burstConfetti(25), 800);
    });