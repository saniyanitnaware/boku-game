(function () {
  'use strict';

  var Art = window.BokuArt;

  var TOTAL_ROUNDS = 5;
  var MAX_LIVES = 5;
  var POINTS_WIN = 100;
  var POINTS_DRAW = 25;
  var LIFE_BONUS = 50;
  var ROUND_REVEAL_MS = 1650;

  var PLAYABLE_CATS = ['rosie', 'lila', 'peony', 'plum'];
  var SPEEDS = [
    { seconds: 10, id: 'normal', label: '10s', sub: 'Normal', desc: 'Cozy & relaxed pace' },
    { seconds: 5, id: 'fast', label: '5s', sub: 'Fast', desc: 'Quick paw reflexes!' }
  ];

  var MOVES = ['rock', 'paper', 'scissors'];
  var MOVE_LABELS = {
    rock: 'Rock',
    paper: 'Paper',
    scissors: 'Scissors'
  };

  var WIN_REASONS = {
    'rock:scissors': 'Rock crushes Scissors!',
    'paper:rock': 'Paper covers Rock!',
    'scissors:paper': 'Scissors cuts Paper!'
  };

  var state = {
    screen: 'welcome',
    selectedCat: 'rosie',
    selectedSpeed: 10,
    soundEnabled: true,
    musicEnabled: true,
    round: 1,
    playerScore: 0,
    botScore: 0,
    lives: MAX_LIVES,
    wins: 0,
    draws: 0,
    losses: 0,
    history: [],
    celebratedTwoWins: false,
    phase: 'waiting',
    timerIntervalId: null,
    nextRoundTimeoutId: null,
    partyHideTimeoutId: null,
    roundDeadline: 0
  };

  /* =========================================================
     SYNTHESIZED KAWAII SOUND EFFECTS & COZY BGM (WEB AUDIO)
  ========================================================== */
  var audioCtx = null;

  function ensureAudioContext() {
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) {
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function getAudioContext() {
    if (!state.soundEnabled) return null;
    return ensureAudioContext();
  }

  function playTone(freq, duration, type, startOffset, volume, slideTo) {
    var ctx = getAudioContext();
    if (!ctx) return;
    var now = ctx.currentTime + (startOffset || 0);
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume || 0.12, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  var Sound = {
    pop: function () {
      playTone(540, 0.09, 'sine', 0, 0.1, 740);
    },
    win: function () {
      playTone(523.25, 0.12, 'triangle', 0, 0.12);
      playTone(659.25, 0.12, 'triangle', 0.09, 0.12);
      playTone(783.99, 0.22, 'triangle', 0.18, 0.14);
    },
    partyPop: function () {
      playTone(523.25, 0.11, 'triangle', 0, 0.13);
      playTone(659.25, 0.11, 'triangle', 0.07, 0.13);
      playTone(783.99, 0.11, 'triangle', 0.14, 0.14);
      playTone(1046.5, 0.18, 'triangle', 0.21, 0.16);
      playTone(1318.5, 0.28, 'sine', 0.28, 0.15);
    },
    draw: function () {
      playTone(520, 0.11, 'sine', 0, 0.09);
      playTone(520, 0.13, 'sine', 0.12, 0.09);
    },
    loss: function () {
      playTone(410, 0.16, 'sine', 0, 0.11, 290);
      playTone(280, 0.22, 'sine', 0.14, 0.1, 210);
    },
    fanfare: function (didWin) {
      if (didWin) {
        playTone(523.25, 0.11, 'triangle', 0, 0.12);
        playTone(659.25, 0.11, 'triangle', 0.1, 0.12);
        playTone(783.99, 0.11, 'triangle', 0.2, 0.12);
        playTone(1046.5, 0.32, 'triangle', 0.3, 0.15);
      } else {
        playTone(440, 0.14, 'sine', 0, 0.1);
        playTone(493.88, 0.14, 'sine', 0.13, 0.1);
        playTone(523.25, 0.24, 'sine', 0.26, 0.11);
      }
    }
  };

  /* Cozy kawaii music-box background melody loop (independent of SFX toggle) */
  var Music = (function () {
    var intervalId = null;
    var step = 0;
    var STEP_MS = 290;
    // 32-step sweet C-major -> Am -> F -> G pastel melody
    var MELODY = [
      523.25, 659.25, 783.99, 659.25, 880.0, 783.99, 659.25, 0,
      440.0, 523.25, 659.25, 523.25, 783.99, 659.25, 523.25, 0,
      349.23, 440.0, 523.25, 659.25, 698.46, 659.25, 587.33, 0,
      392.0, 493.88, 587.33, 783.99, 659.25, 587.33, 523.25, 0
    ];
    var BASS = {
      0: 130.81,
      4: 196.0,
      8: 110.0,
      12: 164.81,
      16: 174.61,
      20: 130.81,
      24: 196.0,
      28: 146.83
    };

    function playMusicNote(freq, duration, type, volume) {
      if (!state.musicEnabled) return;
      var ctx = ensureAudioContext();
      if (!ctx) return;
      var now = ctx.currentTime;
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.03);
    }

    function tick() {
      if (!state.musicEnabled) return;
      var idx = step % MELODY.length;
      var mel = MELODY[idx];
      var bass = BASS[idx];
      if (mel) {
        playMusicNote(mel, 0.34, 'triangle', 0.036);
      }
      if (bass) {
        playMusicNote(bass, 0.52, 'sine', 0.03);
      }
      step = (step + 1) % MELODY.length;
    }

    return {
      start: function () {
        if (!state.musicEnabled) return;
        var ctx = ensureAudioContext();
        if (!ctx) return;
        if (intervalId !== null) return;
        tick();
        intervalId = setInterval(tick, STEP_MS);
      },
      stop: function () {
        if (intervalId !== null) {
          clearInterval(intervalId);
          intervalId = null;
        }
      },
      ensureStarted: function () {
        if (state.musicEnabled && intervalId === null) {
          this.start();
        }
      }
    };
  })();

  /* =========================================================
     DOM REFERENCES
  ========================================================== */
  var screens = {
    welcome: document.getElementById('screen-welcome'),
    play: document.getElementById('screen-play'),
    end: document.getElementById('screen-end')
  };

  var dom = {
    bgSparkles: document.getElementById('bg-sparkles'),
    welcomeLogo: document.getElementById('welcome-logo'),
    playLogo: document.getElementById('play-logo'),
    heroPeekingCat: document.getElementById('hero-peeking-cat'),
    previewPawRock: document.getElementById('preview-paw-rock'),
    previewPawPaper: document.getElementById('preview-paw-paper'),
    previewPawScissors: document.getElementById('preview-paw-scissors'),
    catGrid: document.getElementById('cat-grid'),
    speedGrid: document.getElementById('speed-grid'),
    startGameBtn: document.getElementById('start-game-btn'),

    hudPlayerScore: document.getElementById('hud-player-score'),
    hudBotScore: document.getElementById('hud-bot-score'),
    hudHearts: document.getElementById('hud-hearts'),
    hudBotMiniAvatar: document.getElementById('hud-bot-mini-avatar'),
    playRoundLabel: document.getElementById('play-round-label'),
    timerPill: document.getElementById('timer-pill'),
    timerText: document.getElementById('timer-text'),
    timerProgressbar: document.getElementById('timer-progressbar'),
    timerBarFill: document.getElementById('timer-bar-fill'),
    resetMatchBtn: document.getElementById('reset-match-btn'),

    stagePlayerAvatar: document.getElementById('stage-player-avatar'),
    stagePlayerName: document.getElementById('stage-player-name'),
    stagePlayerPaw: document.getElementById('stage-player-paw'),
    stagePlayerMoveLabel: document.getElementById('stage-player-move-label'),

    stageBotAvatar: document.getElementById('stage-bot-avatar'),
    stageBotPaw: document.getElementById('stage-bot-paw'),
    stageBotMoveLabel: document.getElementById('stage-bot-move-label'),

    roundOutcomeBadge: document.getElementById('round-outcome-badge'),
    roundOutcomeDetail: document.getElementById('round-outcome-detail'),
    roundDeltaPill: document.getElementById('round-delta-pill'),

    btnArtRock: document.getElementById('btn-art-rock'),
    btnArtPaper: document.getElementById('btn-art-paper'),
    btnArtScissors: document.getElementById('btn-art-scissors'),
    moveButtons: document.querySelectorAll('.paw-move-btn'),

    endTitle: document.getElementById('end-title'),
    endPeekingCat: document.getElementById('end-peeking-cat'),
    endFinalScore: document.getElementById('end-final-score'),
    endScoreBreakdown: document.getElementById('end-score-breakdown'),
    endWon: document.getElementById('end-won'),
    endDrawn: document.getElementById('end-drawn'),
    endLost: document.getElementById('end-lost'),
    endLives: document.getElementById('end-lives'),
    endRoundRecap: document.getElementById('end-round-recap'),
    endWinnerRibbon: document.getElementById('end-winner-ribbon'),
    endWinnerText: document.getElementById('end-winner-text'),
    playAgainBtn: document.getElementById('play-again-btn'),
    changeCatBtn: document.getElementById('change-cat-btn'),

    soundButtons: document.querySelectorAll('.sound-toggle'),
    musicButtons: document.querySelectorAll('.music-toggle'),
    partyPopLayer: document.getElementById('party-pop-layer'),
    confettiContainer: document.getElementById('confetti-container'),
    partyBanner: document.getElementById('party-banner')
  };

  /* =========================================================
     BACKGROUND DECOR & STATIC ART INIT
  ========================================================== */
  function renderBackgroundDecor() {
    var items = [
      { sym: '🐾', top: '8%', left: '6%', size: '24px', delay: '0s', color: '#b47ec2' },
      { sym: '♡', top: '14%', left: '90%', size: '22px', delay: '1.1s', color: '#e57ab5' },
      { sym: '✦', top: '26%', left: '4%', size: '18px', delay: '2.2s', color: '#d796e2' },
      { sym: '🐾', top: '48%', left: '93%', size: '26px', delay: '0.6s', color: '#b47ec2' },
      { sym: '✧', top: '65%', left: '7%', size: '20px', delay: '1.7s', color: '#e57ab5' },
      { sym: '♡', top: '76%', left: '89%', size: '22px', delay: '2.8s', color: '#d784c0' },
      { sym: '🐾', top: '84%', left: '14%', size: '22px', delay: '1.4s', color: '#aa77bc' },
      { sym: '✦', top: '12%', left: '52%', size: '16px', delay: '3.1s', color: '#d796e2' }
    ];

    dom.bgSparkles.innerHTML = items
      .map(function (item) {
        return (
          '<span class="bg-float-item" style="top:' +
          item.top +
          ';left:' +
          item.left +
          ';font-size:' +
          item.size +
          ';animation-delay:' +
          item.delay +
          ';color:' +
          item.color +
          '">' +
          item.sym +
          '</span>'
        );
      })
      .join('');
  }

  function renderLogosAndBot() {
    dom.welcomeLogo.innerHTML = Art.getLogoSvg(false);
    dom.playLogo.innerHTML = Art.getLogoSvg(true);
    dom.hudBotMiniAvatar.innerHTML = Art.getCatAvatarSvg('kittybot');
    dom.stageBotAvatar.innerHTML = Art.getCatAvatarSvg('kittybot');
  }

  /* =========================================================
     SCREEN 1: WELCOME & SETUP RENDERING
  ========================================================== */
  function renderWelcomePreviews() {
    dom.heroPeekingCat.innerHTML = Art.getPeekingCatSvg(state.selectedCat, 'happy');
    dom.previewPawRock.innerHTML = Art.getPawSvg(state.selectedCat, 'rock');
    dom.previewPawPaper.innerHTML = Art.getPawSvg(state.selectedCat, 'paper');
    dom.previewPawScissors.innerHTML = Art.getPawSvg(state.selectedCat, 'scissors');
  }

  function renderCatGrid() {
    dom.catGrid.innerHTML = PLAYABLE_CATS.map(function (catId) {
      var cat = Art.getCatConfig(catId);
      var selected = state.selectedCat === catId;
      return (
        '<button type="button" class="cat-card' +
        (selected ? ' is-selected' : '') +
        '" role="radio" aria-checked="' +
        selected +
        '" data-cat="' +
        cat.id +
        '">' +
        '  <span class="cat-card__check" aria-hidden="true">✓</span>' +
        '  <span class="cat-card__avatar">' +
        Art.getCatAvatarSvg(cat.id) +
        '  </span>' +
        '  <span class="cat-card__name">' +
        cat.name +
        '</span>' +
        '  <span class="cat-card__paw-tag">' +
        '    <span class="cat-card__mini-paw">' +
        Art.getPawSvg(cat.id, 'paper') +
        '</span>' +
        '    <span>' +
        cat.furTag +
        '</span>' +
        '  </span>' +
        '</button>'
      );
    }).join('');
  }

  function renderSpeedGrid() {
    dom.speedGrid.innerHTML = SPEEDS.map(function (sp) {
      var selected = state.selectedSpeed === sp.seconds;
      return (
        '<button type="button" class="speed-card' +
        (selected ? ' is-selected' : '') +
        '" role="radio" aria-checked="' +
        selected +
        '" data-speed="' +
        sp.seconds +
        '">' +
        '  <span class="speed-card__art">' +
        Art.getSpeedCatSvg(sp.id) +
        '</span>' +
        '  <span class="speed-card__title">' +
        sp.label +
        '</span>' +
        '  <span class="speed-card__sub">' +
        sp.sub +
        '</span>' +
        '  <span class="speed-card__desc">' +
        sp.desc +
        '</span>' +
        '</button>'
      );
    }).join('');
  }

  /* =========================================================
     SCREEN NAVIGATION & SOUND TOGGLE
  ========================================================== */
  function showScreen(target) {
    state.screen = target;
    Object.keys(screens).forEach(function (key) {
      var el = screens[key];
      if (key === target) {
        el.hidden = false;
        el.classList.add('screen--active');
      } else {
        el.hidden = true;
        el.classList.remove('screen--active');
      }
    });
  }

  function syncSoundButtons() {
    dom.soundButtons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', state.soundEnabled ? 'true' : 'false');
      var iconEl = btn.querySelector('.sound-icon');
      var labelEl = btn.querySelector('.sound-label');
      if (iconEl) iconEl.textContent = state.soundEnabled ? '🔊' : '🔇';
      if (labelEl) labelEl.textContent = state.soundEnabled ? 'Sound On' : 'Sound Off';
    });
  }

  function syncMusicButtons() {
    dom.musicButtons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', state.musicEnabled ? 'true' : 'false');
      var iconEl = btn.querySelector('.music-icon');
      var labelEl = btn.querySelector('.music-label');
      if (iconEl) iconEl.textContent = state.musicEnabled ? '🎵' : '🎶';
      if (labelEl) labelEl.textContent = state.musicEnabled ? 'Music On' : 'Music Off';
    });
  }

  /* =========================================================
     PARTY POPPER CELEBRATION (3 WINS!)
  ========================================================== */
  function hidePartyPop() {
    if (state.partyHideTimeoutId !== null) {
      clearTimeout(state.partyHideTimeoutId);
      state.partyHideTimeoutId = null;
    }
    dom.partyPopLayer.hidden = true;
    dom.partyBanner.hidden = true;
    dom.partyBanner.classList.remove('is-fading');
    dom.confettiContainer.innerHTML = '';
  }

  function triggerPartyPop(showBanner) {
    hidePartyPop();

    var colors = ['#FF78B4', '#B984EB', '#FFE07D', '#7BD7B3', '#FF9ECC', '#C4A8E6'];
    var symbols = ['♡', '✦', '★', '🎉'];
    var pieces = [];
    for (var i = 0; i < 46; i++) {
      var left = (Math.random() * 100).toFixed(1);
      var dx = Math.round((Math.random() - 0.5) * 220) + 'px';
      var rot = Math.round((Math.random() - 0.5) * 900) + 'deg';
      var dur = (1.6 + Math.random() * 1.1).toFixed(2) + 's';
      var delay = (Math.random() * 0.25).toFixed(2) + 's';
      var color = colors[i % colors.length];
      var isSymbol = i % 4 === 0;
      if (isSymbol) {
        var sym = symbols[i % symbols.length];
        pieces.push(
          '<span class="confetti-piece confetti-piece--symbol" style="left:' +
            left +
            '%;color:' +
            color +
            ';--dx:' +
            dx +
            ';--rot:' +
            rot +
            ';--dur:' +
            dur +
            ';animation-delay:' +
            delay +
            ';">' +
            sym +
            '</span>'
        );
      } else {
        pieces.push(
          '<span class="confetti-piece" style="left:' +
            left +
            '%;background:' +
            color +
            ';--dx:' +
            dx +
            ';--rot:' +
            rot +
            ';--dur:' +
            dur +
            ';animation-delay:' +
            delay +
            ';"></span>'
        );
      }
    }

    dom.confettiContainer.innerHTML = pieces.join('');
    dom.partyPopLayer.hidden = false;
    dom.partyBanner.hidden = !showBanner;
    dom.partyBanner.classList.remove('is-fading');

    if (showBanner) {
      Sound.partyPop();
    }

    state.partyHideTimeoutId = setTimeout(function () {
      if (showBanner) {
        dom.partyBanner.classList.add('is-fading');
      }
      state.partyHideTimeoutId = setTimeout(hidePartyPop, 380);
    }, showBanner ? 2100 : 2300);
  }

  /* =========================================================
     PLAY ARENA LOGIC & TIMER
  ========================================================== */
  function clearMatchTimers() {
    if (state.timerIntervalId !== null) {
      clearInterval(state.timerIntervalId);
      state.timerIntervalId = null;
    }
    if (state.nextRoundTimeoutId !== null) {
      clearTimeout(state.nextRoundTimeoutId);
      state.nextRoundTimeoutId = null;
    }
  }

  function renderHearts(lostThisRound) {
    var html = [];
    for (var i = 0; i < MAX_LIVES; i++) {
      var filled = i < state.lives;
      var shake = lostThisRound && i === state.lives;
      html.push(Art.getHeartSvg(filled, shake));
    }
    dom.hudHearts.innerHTML = html.join('');
    dom.hudHearts.setAttribute('aria-label', state.lives + ' of ' + MAX_LIVES + ' lives remaining');
  }

  function updateScoresHud(animatePlayer, animateBot) {
    dom.hudPlayerScore.textContent = String(state.playerScore);
    dom.hudBotScore.textContent = String(state.botScore);
    if (animatePlayer) {
      dom.hudPlayerScore.classList.remove('is-popping');
      void dom.hudPlayerScore.offsetWidth;
      dom.hudPlayerScore.classList.add('is-popping');
    }
    if (animateBot) {
      dom.hudBotScore.classList.remove('is-popping');
      void dom.hudBotScore.offsetWidth;
      dom.hudBotScore.classList.add('is-popping');
    }
  }

  function renderPlayerMoveButtons() {
    dom.btnArtRock.innerHTML = Art.getPawSvg(state.selectedCat, 'rock');
    dom.btnArtPaper.innerHTML = Art.getPawSvg(state.selectedCat, 'paper');
    dom.btnArtScissors.innerHTML = Art.getPawSvg(state.selectedCat, 'scissors');
  }

  function setMoveButtonsState(disabled, pickedMove) {
    dom.moveButtons.forEach(function (btn) {
      btn.disabled = disabled;
      btn.classList.toggle('is-picked', Boolean(pickedMove && btn.dataset.move === pickedMove));
    });
  }

  function startMatch() {
    clearMatchTimers();
    hidePartyPop();
    state.round = 1;
    state.playerScore = 0;
    state.botScore = 0;
    state.lives = MAX_LIVES;
    state.wins = 0;
    state.draws = 0;
    state.losses = 0;
    state.history = [];
    state.celebratedTwoWins = false;
    state.phase = 'waiting';

    var cat = Art.getCatConfig(state.selectedCat);
    dom.stagePlayerAvatar.innerHTML = Art.getCatAvatarSvg(cat.id);
    dom.stagePlayerName.textContent = cat.name;
    renderPlayerMoveButtons();
    renderHearts(false);
    updateScoresHud(false, false);

    showScreen('play');
    beginRound();
  }

  function beginRound() {
    clearMatchTimers();
    state.phase = 'waiting';

    dom.playRoundLabel.textContent = 'Round ' + state.round + ' / ' + TOTAL_ROUNDS;

    // Reset showdown stage to anticipation state
    dom.stagePlayerPaw.className = 'showdown-paw-slot showdown-paw-slot--idle';
    dom.stagePlayerPaw.innerHTML = '<span class="paw-placeholder">?</span>';
    dom.stagePlayerMoveLabel.textContent = 'Choose a paw…';

    dom.stageBotPaw.className = 'showdown-paw-slot showdown-paw-slot--idle';
    dom.stageBotPaw.innerHTML = '<span class="paw-placeholder">🐾</span>';
    dom.stageBotMoveLabel.textContent = 'Ready!';

    dom.roundOutcomeBadge.className = 'outcome-badge outcome-badge--prompt';
    dom.roundOutcomeBadge.textContent = 'Choose your paw!';
    dom.roundOutcomeDetail.innerHTML =
      'Tap a paw below or press <strong>1 / 2 / 3</strong> or <strong>R / P / S</strong>';
    dom.roundDeltaPill.hidden = true;

    setMoveButtonsState(false, null);
    startRoundTimer();
  }

  function startRoundTimer() {
    var totalMs = state.selectedSpeed * 1000;
    state.roundDeadline = Date.now() + totalMs;
    updateTimerDisplay(totalMs, totalMs);

    state.timerIntervalId = setInterval(function () {
      if (state.phase !== 'waiting') {
        clearInterval(state.timerIntervalId);
        state.timerIntervalId = null;
        return;
      }
      var remainingMs = Math.max(0, state.roundDeadline - Date.now());
      updateTimerDisplay(remainingMs, totalMs);
      if (remainingMs <= 0) {
        clearInterval(state.timerIntervalId);
        state.timerIntervalId = null;
        handleRoundTimeout();
      }
    }, 50);
  }

  function updateTimerDisplay(remainingMs, totalMs) {
    var pct = Math.max(0, Math.min(100, (remainingMs / totalMs) * 100));
    var secondsLeft = (remainingMs / 1000).toFixed(1);
    var urgent = remainingMs <= 3000 && remainingMs > 0;

    dom.timerText.textContent = secondsLeft + 's';
    dom.timerBarFill.style.width = pct.toFixed(1) + '%';
    dom.timerProgressbar.setAttribute('aria-valuenow', String(Math.round(pct)));

    dom.timerPill.classList.toggle('is-urgent', urgent);
    dom.timerBarFill.classList.toggle('is-urgent', urgent);
  }

  function determineRoundOutcome(playerMove, botMove) {
    if (playerMove === botMove) return 'draw';
    if (
      (playerMove === 'rock' && botMove === 'scissors') ||
      (playerMove === 'paper' && botMove === 'rock') ||
      (playerMove === 'scissors' && botMove === 'paper')
    ) {
      return 'win';
    }
    return 'loss';
  }

  function pickRandomBotMove() {
    return MOVES[Math.floor(Math.random() * MOVES.length)];
  }

  function handlePlayerMove(playerMove) {
    if (state.screen !== 'play' || state.phase !== 'waiting') return;
    if (MOVES.indexOf(playerMove) === -1) return;

    state.phase = 'resolving';
    if (state.timerIntervalId !== null) {
      clearInterval(state.timerIntervalId);
      state.timerIntervalId = null;
    }

    var botMove = pickRandomBotMove();
    var outcome = determineRoundOutcome(playerMove, botMove);

    setMoveButtonsState(true, playerMove);
    resolveRound(playerMove, botMove, outcome);
  }

  function handleRoundTimeout() {
    if (state.screen !== 'play' || state.phase !== 'waiting') return;
    state.phase = 'resolving';
    setMoveButtonsState(true, null);
    var botMove = pickRandomBotMove();
    resolveRound(null, botMove, 'timeout');
  }

  function resolveRound(playerMove, botMove, outcome) {
    var lostLife = false;
    var playerGained = false;
    var botGained = false;

    if (outcome === 'win') {
      state.playerScore += POINTS_WIN;
      state.wins += 1;
      playerGained = true;
      Sound.win();
    } else if (outcome === 'draw') {
      state.playerScore += POINTS_DRAW;
      state.botScore += POINTS_DRAW;
      state.draws += 1;
      playerGained = true;
      botGained = true;
      Sound.draw();
    } else {
      // loss or timeout
      state.losses += 1;
      state.lives = Math.max(0, state.lives - 1);
      state.botScore += POINTS_WIN;
      botGained = true;
      lostLife = true;
      Sound.loss();
    }

    state.history.push({
      round: state.round,
      playerMove: playerMove,
      botMove: botMove,
      outcome: outcome
    });

    // Update Showdown Paws
    if (playerMove) {
      dom.stagePlayerPaw.innerHTML = Art.getPawSvg(state.selectedCat, playerMove);
      dom.stagePlayerMoveLabel.textContent = MOVE_LABELS[playerMove];
    } else {
      dom.stagePlayerPaw.innerHTML = '<span class="paw-placeholder" style="color:#d6557e;">⏰</span>';
      dom.stagePlayerMoveLabel.textContent = 'Out of time!';
    }

    dom.stageBotPaw.innerHTML = Art.getPawSvg('kittybot', botMove);
    dom.stageBotMoveLabel.textContent = MOVE_LABELS[botMove];

    dom.stagePlayerPaw.className =
      'showdown-paw-slot showdown-paw-slot--reveal' +
      (outcome === 'win' ? ' showdown-paw-slot--winner' : '') +
      (outcome === 'loss' || outcome === 'timeout' ? ' showdown-paw-slot--loser' : '');

    dom.stageBotPaw.className =
      'showdown-paw-slot showdown-paw-slot--reveal' +
      (outcome === 'loss' || outcome === 'timeout' ? ' showdown-paw-slot--winner' : '') +
      (outcome === 'win' ? ' showdown-paw-slot--loser' : '');

    // Update Center Outcome Banner
    if (outcome === 'win') {
      dom.roundOutcomeBadge.className = 'outcome-badge outcome-badge--win';
      dom.roundOutcomeBadge.textContent = 'You Win!';
      dom.roundOutcomeDetail.textContent = WIN_REASONS[playerMove + ':' + botMove];
      dom.roundDeltaPill.textContent = '+100 pts';
    } else if (outcome === 'draw') {
      dom.roundOutcomeBadge.className = 'outcome-badge outcome-badge--draw';
      dom.roundOutcomeBadge.textContent = "It's a Draw!";
      dom.roundOutcomeDetail.textContent = 'Both chose ' + MOVE_LABELS[playerMove] + '!';
      dom.roundDeltaPill.textContent = '+25 pts each';
    } else if (outcome === 'loss') {
      dom.roundOutcomeBadge.className = 'outcome-badge outcome-badge--loss';
      dom.roundOutcomeBadge.textContent = 'Kitty Bot Wins!';
      dom.roundOutcomeDetail.textContent = WIN_REASONS[botMove + ':' + playerMove];
      dom.roundDeltaPill.textContent = '-1 ♥ life';
    } else {
      dom.roundOutcomeBadge.className = 'outcome-badge outcome-badge--loss';
      dom.roundOutcomeBadge.textContent = "Time's Up!";
      dom.roundOutcomeDetail.textContent = 'Kitty Bot played ' + MOVE_LABELS[botMove] + '.';
      dom.roundDeltaPill.textContent = '-1 ♥ life';
    }
    dom.roundDeltaPill.hidden = false;

    updateScoresHud(playerGained, botGained);
    renderHearts(lostLife);

    var revealDelay = ROUND_REVEAL_MS;
    if (outcome === 'win' && state.wins === 2 && !state.celebratedTwoWins) {
      state.celebratedTwoWins = true;
      triggerPartyPop(true);
      revealDelay = ROUND_REVEAL_MS + 850;
    }

    // Advance after brief reveal pause
    state.nextRoundTimeoutId = setTimeout(function () {
      state.nextRoundTimeoutId = null;
      if (state.round < TOTAL_ROUNDS) {
        state.round += 1;
        beginRound();
      } else {
        finishMatch();
      }
    }, revealDelay);
  }

  /* =========================================================
     SCREEN 3: END PAGE (RESULTS SCREEN)
  ========================================================== */
  function finishMatch() {
    clearMatchTimers();
    var lifeBonus = state.lives * LIFE_BONUS;
    var finalScore = state.playerScore + lifeBonus;

    var winnerType = 'tie';
    if (state.wins > state.losses) {
      winnerType = 'player';
    } else if (state.losses > state.wins) {
      winnerType = 'bot';
    }

    if (winnerType === 'player') {
      dom.endTitle.innerHTML = 'Purr-fect Match! <span aria-hidden="true">♡</span>';
      dom.endWinnerRibbon.className = 'winner-ribbon';
      dom.endWinnerText.textContent = "Player Wins! You're the Winner!";
      dom.endPeekingCat.innerHTML = Art.getPeekingCatSvg(state.selectedCat, 'win');
      Sound.fanfare(true);
    } else if (winnerType === 'bot') {
      dom.endTitle.innerHTML = 'Good Match! <span aria-hidden="true">♡</span>';
      dom.endWinnerRibbon.className = 'winner-ribbon winner-ribbon--bot';
      dom.endWinnerText.textContent = 'Kitty Bot Wins the Match!';
      dom.endPeekingCat.innerHTML = Art.getPeekingCatSvg('kittybot', 'win');
      Sound.fanfare(false);
    } else {
      dom.endTitle.innerHTML = "It's a Tie! <span aria-hidden=\"true\">♡</span>";
      dom.endWinnerRibbon.className = 'winner-ribbon winner-ribbon--tie';
      dom.endWinnerText.textContent = 'Tie Match! Shared Catnip Crown!';
      dom.endPeekingCat.innerHTML = Art.getPeekingCatSvg(state.selectedCat, 'tie');
      Sound.fanfare(false);
    }

    dom.endFinalScore.textContent = String(finalScore);
    dom.endScoreBreakdown.textContent =
      'Base ' +
      state.playerScore +
      ' + Life Bonus +' +
      lifeBonus +
      ' (' +
      state.lives +
      ' ♥ × ' +
      LIFE_BONUS +
      ')';

    dom.endWon.textContent = state.wins + ' / ' + TOTAL_ROUNDS;
    dom.endDrawn.textContent = state.draws + ' / ' + TOTAL_ROUNDS;
    dom.endLost.textContent = state.losses + ' / ' + TOTAL_ROUNDS;
    dom.endLives.textContent = state.lives + ' ♥';

    dom.endRoundRecap.innerHTML = state.history
      .map(function (item) {
        var cls =
          item.outcome === 'win'
            ? 'recap-chip--win'
            : item.outcome === 'draw'
              ? 'recap-chip--draw'
              : 'recap-chip--loss';
        var tag =
          item.outcome === 'win'
            ? 'Win'
            : item.outcome === 'draw'
              ? 'Draw'
              : item.outcome === 'timeout'
                ? 'Timeout'
                : 'Loss';
        return (
          '<span class="recap-chip ' +
          cls +
          '">R' +
          item.round +
          ': ' +
          tag +
          '</span>'
        );
      })
      .join('');

    showScreen('end');
    if (state.wins >= 2) {
      triggerPartyPop(false);
    }
  }

  /* =========================================================
     EVENT LISTENERS
  ========================================================== */
  dom.catGrid.addEventListener('click', function (e) {
    var card = e.target.closest('.cat-card');
    if (!card) return;
    var catId = card.dataset.cat;
    if (!catId || catId === state.selectedCat) return;
    state.selectedCat = catId;
    Sound.pop();
    renderCatGrid();
    renderWelcomePreviews();
  });

  dom.speedGrid.addEventListener('click', function (e) {
    var card = e.target.closest('.speed-card');
    if (!card) return;
    var speed = Number(card.dataset.speed);
    if (!speed || speed === state.selectedSpeed) return;
    state.selectedSpeed = speed;
    Sound.pop();
    renderSpeedGrid();
  });

  dom.startGameBtn.addEventListener('click', function () {
    Sound.pop();
    startMatch();
  });

  dom.moveButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      Sound.pop();
      handlePlayerMove(btn.dataset.move);
    });
  });

  dom.resetMatchBtn.addEventListener('click', function () {
    Sound.pop();
    startMatch();
  });

  dom.playAgainBtn.addEventListener('click', function () {
    Sound.pop();
    startMatch();
  });

  dom.changeCatBtn.addEventListener('click', function () {
    clearMatchTimers();
    hidePartyPop();
    Sound.pop();
    renderWelcomePreviews();
    showScreen('welcome');
  });

  dom.soundButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.soundEnabled = !state.soundEnabled;
      syncSoundButtons();
      if (state.soundEnabled) {
        Sound.pop();
      }
    });
  });

  dom.musicButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.musicEnabled = !state.musicEnabled;
      syncMusicButtons();
      if (state.musicEnabled) {
        Music.start();
      } else {
        Music.stop();
      }
      Sound.pop();
    });
  });

  // Start background music gently on first user gesture if Music On
  document.addEventListener(
    'pointerdown',
    function () {
      Music.ensureStarted();
    },
    { once: true }
  );

  document.addEventListener('keydown', function (e) {
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
    if (state.screen !== 'play' || state.phase !== 'waiting') return;

    var key = e.key.toLowerCase();
    if (key === '1' || key === 'r') {
      e.preventDefault();
      Sound.pop();
      handlePlayerMove('rock');
    } else if (key === '2' || key === 'p') {
      e.preventDefault();
      Sound.pop();
      handlePlayerMove('paper');
    } else if (key === '3' || key === 's') {
      e.preventDefault();
      Sound.pop();
      handlePlayerMove('scissors');
    }
  });

  /* =========================================================
     BOOTSTRAP
  ========================================================== */
  function init() {
    renderBackgroundDecor();
    renderLogosAndBot();
    renderCatGrid();
    renderSpeedGrid();
    renderWelcomePreviews();
    syncSoundButtons();
    syncMusicButtons();
    showScreen('welcome');
  }

  init();
})();
