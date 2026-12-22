    // Filet de sécurité : si Firebase ne démarre pas, on l'affiche au lieu de rester sur « Chargement… »
    setTimeout(function () {
      var f = document.getElementById('gate-form'), d = document.getElementById('gate-desc'), g = document.getElementById('login-gate');
      if (f && d && g && f.classList.contains('hidden') && !g.classList.contains('hidden')) {
        d.textContent = "Connexion à Firebase impossible. Vérifie ta connexion Internet, ouvre la page via http(s) (pas en double-cliquant le fichier) et regarde la console (F12).";
        d.style.color = '#fca5a5';
      }
    }, 10000);
