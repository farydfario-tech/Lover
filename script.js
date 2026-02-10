/* ============================================
   script.js — Expérience romantique interactive
   pour Dekam Maffoto Kessy Nathlan
   ============================================ */

(function () {
    'use strict';

    /* ----------------------------------------
       ÉLÉMENTS DU DOM
       ---------------------------------------- */
    var introScene      = document.getElementById('intro');
    var confessionScene  = document.getElementById('confession');
    var questionScene    = document.getElementById('question');
    var loveletterScene  = document.getElementById('loveletter');
    var continueBtn      = document.getElementById('continueBtn');
    var continueBtn2     = document.getElementById('continueBtn2');
    var yesBtn           = document.getElementById('yesBtn');
    var noBtn            = document.getElementById('noBtn');
    var noMessage        = document.getElementById('noMessage');
    var particlesContainer = document.getElementById('particles');

    /* ----------------------------------------
       MESSAGES TENDRES POUR LE BOUTON NON
       ---------------------------------------- */
    var noMessages = [
        'Attends\u2026 ressens encore un peu.',
        'Ce moment est pour nous deux.',
        '\u00C9coute ce que ton c\u0153ur murmure.',
        'Certaines r\u00E9ponses n\u2019ont pas besoin de mots.',
        'Prends ton temps, je serai l\u00E0.',
        'Il y a des choses qu\u2019on ne refuse pas.',
        'M\u00EAme ton h\u00E9sitation me touche.',
        'Un \u00AB\u00A0non\u00A0\u00BB aujourd\u2019hui, mais ton sourire dit autre chose.',
        'Laisse ce moment exister.',
        'Ton c\u0153ur sait d\u00E9j\u00E0, non\u00A0?',
        'Je ne te demande pas de courir. Juste d\u2019oser.',
        'Chaque seconde avec toi compte.',
        'Et si c\u2019\u00E9tait le bon moment\u00A0?'
    ];
    var noIndex = 0;

    /* ----------------------------------------
       PARTICULES FLOTTANTES (COEURS)
       ---------------------------------------- */
    var particleSymbols = ['\u2764', '\u{1F497}', '\u{1F495}', '\u2661', '\u2022'];
    var particleInterval = null;

    function createParticle() {
        var el = document.createElement('span');
        el.classList.add('particle');
        el.textContent = particleSymbols[Math.floor(Math.random() * particleSymbols.length)];
        el.style.left = Math.random() * 100 + '%';
        el.style.bottom = '-30px';
        el.style.fontSize = (0.6 + Math.random() * 1) + 'rem';
        el.style.animationDuration = (6 + Math.random() * 8) + 's';
        el.style.animationDelay = '0s';
        particlesContainer.appendChild(el);

        // Nettoyer après la fin de l'animation
        var duration = parseFloat(el.style.animationDuration) * 1000;
        setTimeout(function () {
            if (el.parentNode) {
                el.parentNode.removeChild(el);
            }
        }, duration + 200);
    }

    function startParticles() {
        // Créer quelques particules initiales
        for (var i = 0; i < 5; i++) {
            setTimeout(createParticle, i * 600);
        }
        particleInterval = setInterval(createParticle, 2000);
    }

    function intensifyParticles() {
        if (particleInterval) clearInterval(particleInterval);
        particleInterval = setInterval(createParticle, 400);
    }

    /* ----------------------------------------
       ANIMATION DES LIGNES DE TEXTE
       ---------------------------------------- */
    function animateLines(container, callback) {
        var lines = container.querySelectorAll('.line');
        var delay = 0;
        for (var i = 0; i < lines.length; i++) {
            (function (line, d) {
                setTimeout(function () {
                    line.classList.add('visible');
                }, d);
            })(lines[i], delay);
            delay += 800;
        }
        // Appeler le callback après que toutes les lignes sont apparues
        if (callback) {
            setTimeout(callback, delay + 300);
        }
    }

    /* ----------------------------------------
       TRANSITION ENTRE SCÈNES
       ---------------------------------------- */
    function transitionTo(fromScene, toScene, onComplete) {
        fromScene.classList.remove('active');
        setTimeout(function () {
            toScene.classList.add('active');
            if (onComplete) {
                setTimeout(onComplete, 300);
            }
        }, 1300);
    }

    /* ----------------------------------------
       PHASE 1 : INTRODUCTION
       ---------------------------------------- */
    function startIntro() {
        var introContent = introScene.querySelector('.intro-content');
        animateLines(introContent);
    }

    /* ----------------------------------------
       PHASE 2 : CONFESSION
       ---------------------------------------- */
    function startConfession() {
        var confessionContent = confessionScene.querySelector('.confession-content');
        animateLines(confessionContent);
    }

    /* ----------------------------------------
       PHASE 3 : LA QUESTION
       ---------------------------------------- */
    function startQuestion() {
        var nameTitle = questionScene.querySelector('.name-title');
        var theQuestion = questionScene.querySelector('.the-question');
        var buttonsWrapper = questionScene.querySelector('.buttons-wrapper');

        setTimeout(function () {
            nameTitle.classList.add('visible');
        }, 400);

        setTimeout(function () {
            theQuestion.classList.add('visible');
        }, 1200);

        setTimeout(function () {
            buttonsWrapper.classList.add('visible');
        }, 2000);
    }

    /* ----------------------------------------
       COMPORTEMENT DU BOUTON NON (FUIT)
       ---------------------------------------- */
    function moveNoButton() {
        // Calculer les limites de la zone visible
        var parent = noBtn.closest('.question-content');
        var parentRect = parent.getBoundingClientRect();
        var btnRect = noBtn.getBoundingClientRect();

        // Zone de déplacement relative au parent
        var maxX = (parentRect.width / 2) - (btnRect.width / 2);
        var maxY = 120;

        var newX = (Math.random() * 2 - 1) * maxX;
        var newY = (Math.random() * 2 - 1) * maxY;

        noBtn.style.transform = 'translate(' + newX + 'px, ' + newY + 'px)';

        // Afficher un message tendre
        noMessage.classList.remove('visible');
        setTimeout(function () {
            noMessage.textContent = noMessages[noIndex % noMessages.length];
            noMessage.classList.add('visible');
            noIndex++;
        }, 150);
    }

    /* ----------------------------------------
       EXPLOSION DE COEURS (APRÈS LE OUI)
       ---------------------------------------- */
    function burstHearts() {
        var centerX = window.innerWidth / 2;
        var centerY = window.innerHeight / 2;
        var heartSymbols = ['\u2764\uFE0F', '\u{1F497}', '\u{1F495}', '\u{1F496}', '\u{1F49D}', '\u2763\uFE0F'];

        for (var i = 0; i < 30; i++) {
            (function (index) {
                setTimeout(function () {
                    var heart = document.createElement('span');
                    heart.classList.add('heart-burst');
                    heart.textContent = heartSymbols[index % heartSymbols.length];

                    var angle = (Math.PI * 2 * index) / 30;
                    var distance = 150 + Math.random() * 250;
                    var tx = Math.cos(angle) * distance;
                    var ty = Math.sin(angle) * distance - 100;

                    heart.style.left = centerX + 'px';
                    heart.style.top = centerY + 'px';
                    heart.style.setProperty('--tx', tx + 'px');
                    heart.style.setProperty('--ty', ty + 'px');
                    heart.style.fontSize = (1 + Math.random() * 1.5) + 'rem';

                    document.body.appendChild(heart);

                    setTimeout(function () {
                        if (heart.parentNode) {
                            heart.parentNode.removeChild(heart);
                        }
                    }, 2200);
                }, index * 40);
            })(i);
        }
    }

    /* ----------------------------------------
       PHASE 4 : LETTRE D'AMOUR
       ---------------------------------------- */
    function startLoveLetter() {
        var elements = loveletterScene.querySelectorAll(
            '.letter-greeting, .letter-body, .letter-closing, .letter-signature'
        );
        var delay = 500;
        for (var i = 0; i < elements.length; i++) {
            (function (el, d) {
                setTimeout(function () {
                    el.classList.add('visible');
                }, d);
            })(elements[i], delay);
            delay += 700;
        }
    }

    /* ----------------------------------------
       ÉVÉNEMENTS
       ---------------------------------------- */

    // Bouton "Continuer" de l'intro → Confession
    continueBtn.addEventListener('click', function () {
        transitionTo(introScene, confessionScene, function () {
            startConfession();
        });
    });

    // Bouton "Continuer" de la confession → Question
    continueBtn2.addEventListener('click', function () {
        transitionTo(confessionScene, questionScene, function () {
            startQuestion();
        });
    });

    // Bouton NON — fuit au survol (desktop) et au toucher (mobile)
    noBtn.addEventListener('mouseover', function () {
        moveNoButton();
    });

    noBtn.addEventListener('touchstart', function (e) {
        e.preventDefault();
        moveNoButton();
    }, { passive: false });

    // Empêcher le clic sur le bouton NON au cas où
    noBtn.addEventListener('click', function (e) {
        e.preventDefault();
        moveNoButton();
    });

    // Bouton OUI — déclenche la lettre d'amour
    yesBtn.addEventListener('click', function () {
        // Explosion de coeurs
        burstHearts();

        // Intensifier les particules
        intensifyParticles();

        // Transition vers la lettre d'amour
        setTimeout(function () {
            transitionTo(questionScene, loveletterScene, function () {
                startLoveLetter();
            });
        }, 800);
    });

    /* ----------------------------------------
       INITIALISATION
       ---------------------------------------- */
    startParticles();

    // Lancer l'animation de l'intro après un court délai
    setTimeout(function () {
        startIntro();
    }, 600);

})();
