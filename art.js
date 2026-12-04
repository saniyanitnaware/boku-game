(function (global) {
  'use strict';

  var INK = '#583257';

  var CATS = {
    rosie: {
      id: 'rosie',
      name: 'Rosie',
      furTag: 'Blush Cream',
      coat: '#FFF9FB',
      coatShadow: '#FCE8F1',
      secondary: '#F9BDD4',
      patch: '#F8B5CF',
      earInner: '#F9B4CE',
      cheek: '#FF9EC2',
      bean: '#FF92BE',
      beanHighlight: '#FFC4DC',
      pattern: 'tabby'
    },
    lila: {
      id: 'lila',
      name: 'Lila',
      furTag: 'Lavender',
      coat: '#C7ACE8',
      coatShadow: '#B292DC',
      secondary: '#FFFFFF',
      patch: '#FFFFFF',
      earInner: '#F3B4D6',
      cheek: '#F59CC9',
      bean: '#E892CA',
      beanHighlight: '#F9C6E7',
      pattern: 'bicolor'
    },
    peony: {
      id: 'peony',
      name: 'Peony',
      furTag: 'Peach Calico',
      coat: '#FFF5E5',
      coatShadow: '#F9E5CB',
      secondary: '#F7B593',
      patch: '#F7B593',
      earInner: '#FAB7AF',
      cheek: '#FFA3A8',
      bean: '#FF96AE',
      beanHighlight: '#FFC6D3',
      pattern: 'calico'
    },
    plum: {
      id: 'plum',
      name: 'Plum',
      furTag: 'Smoky Plum',
      coat: '#715A78',
      coatShadow: '#5D4864',
      secondary: '#947B9C',
      patch: '#947B9C',
      earInner: '#DF95BA',
      cheek: '#ED89B5',
      bean: '#F293BD',
      beanHighlight: '#FBC5DE',
      pattern: 'cuff'
    },
    kittybot: {
      id: 'kittybot',
      name: 'Kitty Bot',
      furTag: 'Silver Lilac',
      coat: '#ABA0C6',
      coatShadow: '#9387B0',
      secondary: '#F6F2FC',
      patch: '#F6F2FC',
      earInner: '#EAAED4',
      cheek: '#F29AC7',
      bean: '#E09FD8',
      beanHighlight: '#F6D0F2',
      pattern: 'bot'
    }
  };

  function getCatConfig(catId) {
    return CATS[catId] || CATS.rosie;
  }

  function getLogoSvg(compact) {
    var width = compact ? 132 : 178;
    var height = compact ? 42 : 58;
    return [
      '<svg viewBox="0 0 210 70" width="' + width + '" height="' + height + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="boku">',
      '  <!-- Cute cat ears peeking above b and o -->',
      '  <path d="M24 22 L18 5 C17 2 21 1 25 3 L38 15 Z" fill="#FFF7FB" stroke="' + INK + '" stroke-width="3.4" stroke-linejoin="round"/>',
      '  <path d="M25 18 L22 9 L33 15 Z" fill="#F8B1CE"/>',
      '  <path d="M62 18 L73 5 C76 2 80 3 79 7 L75 22 Z" fill="#FFF7FB" stroke="' + INK + '" stroke-width="3.4" stroke-linejoin="round"/>',
      '  <path d="M66 17 L74 9 L73 19 Z" fill="#F8B1CE"/>',
      '  <!-- Wordmark -->',
      '  <text x="18" y="54" font-family="Fredoka, Nunito, Segoe UI Rounded, sans-serif" font-size="48" font-weight="700" letter-spacing="1" fill="#633663" stroke="#FFF9FD" stroke-width="6" paint-order="stroke">boku</text>',
      '  <text x="18" y="54" font-family="Fredoka, Nunito, Segoe UI Rounded, sans-serif" font-size="48" font-weight="700" letter-spacing="1" fill="#633663">boku</text>',
      '  <!-- Little paw print next to u -->',
      '  <g transform="translate(154 22) rotate(14)">',
      '    <ellipse cx="14" cy="18" rx="9" ry="7.2" fill="#7D4C8A"/>',
      '    <circle cx="5" cy="9" r="3.4" fill="#7D4C8A"/>',
      '    <circle cx="12" cy="5.5" r="3.4" fill="#7D4C8A"/>',
      '    <circle cx="20" cy="6.5" r="3.4" fill="#7D4C8A"/>',
      '    <circle cx="25" cy="12" r="3.1" fill="#7D4C8A"/>',
      '  </g>',
      '</svg>'
    ].join('');
  }

  function renderCatAccessory(catId) {
    if (catId === 'rosie') {
      // Pastel pink bow on left ear
      return [
        '<g transform="translate(27 25) rotate(-18)">',
        '  <path d="M0 0 C-9 -7 -13 -1 -9 6 C-5 10 0 4 0 2 Z" fill="#F898C0" stroke="' + INK + '" stroke-width="2.3"/>',
        '  <path d="M0 0 C9 -7 13 -1 9 6 C5 10 0 4 0 2 Z" fill="#F898C0" stroke="' + INK + '" stroke-width="2.3"/>',
        '  <circle cx="0" cy="1" r="3.6" fill="#FFD3E6" stroke="' + INK + '" stroke-width="2.1"/>',
        '</g>'
      ].join('');
    }
    if (catId === 'lila') {
      // Lavender bow tie at neck
      return [
        '<g transform="translate(50 86)">',
        '  <path d="M0 0 L-12 -6 L-11 6 Z" fill="#B68FE4" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>',
        '  <path d="M0 0 L12 -6 L11 6 Z" fill="#B68FE4" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>',
        '  <circle cx="0" cy="0" r="3.5" fill="#E6D2FA" stroke="' + INK + '" stroke-width="2"/>',
        '</g>'
      ].join('');
    }
    if (catId === 'peony') {
      // Pink 5-petal blossom flower near right ear
      return [
        '<g transform="translate(72 27)">',
        '  <circle cx="0" cy="-6" r="4.2" fill="#F89AC0" stroke="' + INK + '" stroke-width="1.8"/>',
        '  <circle cx="6" cy="-1.5" r="4.2" fill="#F89AC0" stroke="' + INK + '" stroke-width="1.8"/>',
        '  <circle cx="3.8" cy="5.2" r="4.2" fill="#F89AC0" stroke="' + INK + '" stroke-width="1.8"/>',
        '  <circle cx="-3.8" cy="5.2" r="4.2" fill="#F89AC0" stroke="' + INK + '" stroke-width="1.8"/>',
        '  <circle cx="-6" cy="-1.5" r="4.2" fill="#F89AC0" stroke="' + INK + '" stroke-width="1.8"/>',
        '  <circle cx="0" cy="0" r="3.4" fill="#FFE27A" stroke="' + INK + '" stroke-width="1.8"/>',
        '</g>'
      ].join('');
    }
    if (catId === 'plum') {
      // Pink collar + golden bell
      return [
        '<path d="M32 79 Q50 86 68 79" fill="none" stroke="#F48FBC" stroke-width="5.5" stroke-linecap="round"/>',
        '<path d="M32 79 Q50 86 68 79" fill="none" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/>',
        '<circle cx="50" cy="85" r="4.8" fill="#FAD06C" stroke="' + INK + '" stroke-width="2.1"/>',
        '<circle cx="50" cy="86" r="1.2" fill="' + INK + '"/>'
      ].join('');
    }
    // Kitty Bot: cute star-antenna + bow tie
    return [
      '<line x1="50" y1="22" x2="50" y2="11" stroke="' + INK + '" stroke-width="2.5" stroke-linecap="round"/>',
      '<circle cx="50" cy="9" r="4.5" fill="#FFE27A" stroke="' + INK + '" stroke-width="2.1"/>',
      '<g transform="translate(50 86)">',
      '  <path d="M0 0 L-11 -5.5 L-10 5.5 Z" fill="#F294C3" stroke="' + INK + '" stroke-width="2.1" stroke-linejoin="round"/>',
      '  <path d="M0 0 L11 -5.5 L10 5.5 Z" fill="#F294C3" stroke="' + INK + '" stroke-width="2.1" stroke-linejoin="round"/>',
      '  <circle cx="0" cy="0" r="3.2" fill="#FFE0EF" stroke="' + INK + '" stroke-width="1.9"/>',
      '</g>'
    ].join('');
  }

  function renderCatFaceMarkings(catId, cat) {
    if (catId === 'rosie') {
      return [
        '<path d="M46 25 Q50 32 54 25" fill="none" stroke="' + cat.secondary + '" stroke-width="4" stroke-linecap="round"/>',
        '<path d="M39 27 Q42 32 45 27" fill="none" stroke="' + cat.secondary + '" stroke-width="3" stroke-linecap="round"/>',
        '<path d="M55 27 Q58 32 61 27" fill="none" stroke="' + cat.secondary + '" stroke-width="3" stroke-linecap="round"/>'
      ].join('');
    }
    if (catId === 'lila' || catId === 'kittybot') {
      // Bicolor white blaze & muzzle
      return [
        '<path d="M50 33 C44 43 32 46 25 54 C24 68 36 78 50 78 C64 78 76 68 75 54 C68 46 56 43 50 33 Z" fill="#FFFFFF"/>'
      ].join('');
    }
    if (catId === 'peony') {
      // Calico peach forehead & ear patch
      return [
        '<path d="M23 45 C25 29 39 24 48 27 C46 37 37 44 23 45 Z" fill="' + cat.secondary + '"/>',
        '<path d="M62 27 C72 28 77 38 76 47 C67 44 62 36 62 27 Z" fill="' + cat.secondary + '"/>'
      ].join('');
    }
    // Plum subtle highlight
    return '<ellipse cx="50" cy="61" rx="16" ry="12" fill="#826A8A" opacity="0.5"/>';
  }

  function renderCatEyes(catId) {
    if (catId === 'rosie') {
      // Cute wink + round sparkling eye
      return [
        '<path d="M33 52 Q38 47 43 52" fill="none" stroke="' + INK + '" stroke-width="2.7" stroke-linecap="round"/>',
        '<circle cx="62" cy="51" r="3.8" fill="' + INK + '"/>',
        '<circle cx="63.3" cy="49.7" r="1.3" fill="#FFFFFF"/>'
      ].join('');
    }
    return [
      '<circle cx="38" cy="51" r="3.7" fill="' + INK + '"/>',
      '<circle cx="39.2" cy="49.7" r="1.2" fill="#FFFFFF"/>',
      '<circle cx="62" cy="51" r="3.7" fill="' + INK + '"/>',
      '<circle cx="63.2" cy="49.7" r="1.2" fill="#FFFFFF"/>'
    ].join('');
  }

  function getCatAvatarSvg(catId) {
    var cat = getCatConfig(catId);
    return [
      '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + cat.name + '">',
      '  <!-- Little shoulders/body -->',
      '  <path d="M30 92 C31 76 38 72 50 72 C62 72 69 76 70 92 Z" fill="' + cat.coat + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>',
      '  <!-- Ears -->',
      '  <path d="M24 44 L21 18 C21 15 25 14 28 16 L43 29 Z" fill="' + cat.coat + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>',
      '  <path d="M76 44 L79 18 C79 15 75 14 72 16 L57 29 Z" fill="' + cat.coat + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>',
      '  <path d="M26 39 L25 22 L38 30 Z" fill="' + cat.earInner + '"/>',
      '  <path d="M74 39 L75 22 L62 30 Z" fill="' + cat.earInner + '"/>',
      '  <!-- Head -->',
      '  <ellipse cx="50" cy="52" rx="28" ry="25" fill="' + cat.coat + '" stroke="' + INK + '" stroke-width="3"/>',
      renderCatFaceMarkings(catId, cat),
      '  <!-- Re-stroke head outline cleanly over markings -->',
      '  <ellipse cx="50" cy="52" rx="28" ry="25" fill="none" stroke="' + INK + '" stroke-width="3"/>',
      '  <!-- Cheeks -->',
      '  <ellipse cx="30" cy="58" rx="4.8" ry="3" fill="' + cat.cheek + '" opacity="0.8"/>',
      '  <ellipse cx="70" cy="58" rx="4.8" ry="3" fill="' + cat.cheek + '" opacity="0.8"/>',
      renderCatEyes(catId),
      '  <!-- Nose & w-mouth -->',
      '  <path d="M47.5 55.5 L52.5 55.5 L50 58.5 Z" fill="#F27DA9"/>',
      '  <path d="M44 60 Q47 64 50 59.5 Q53 64 56 60" fill="none" stroke="' + INK + '" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>',
      '  <!-- Whiskers -->',
      '  <line x1="16" y1="53" x2="25" y2="55" stroke="' + INK + '" stroke-width="1.9" stroke-linecap="round"/>',
      '  <line x1="16" y1="59" x2="25" y2="59" stroke="' + INK + '" stroke-width="1.9" stroke-linecap="round"/>',
      '  <line x1="84" y1="53" x2="75" y2="55" stroke="' + INK + '" stroke-width="1.9" stroke-linecap="round"/>',
      '  <line x1="84" y1="59" x2="75" y2="59" stroke="' + INK + '" stroke-width="1.9" stroke-linecap="round"/>',
      renderCatAccessory(catId),
      '</svg>'
    ].join('');
  }

  function renderPawFurPattern(cat, variant) {
    if (cat.pattern === 'tabby') {
      // Soft pink tabby stripes on wrist & sides
      return [
        '<path d="M36 80 Q50 76 64 80" fill="none" stroke="' + cat.secondary + '" stroke-width="4.5" stroke-linecap="round"/>',
        '<path d="M23 54 Q29 53 31 58" fill="none" stroke="' + cat.secondary + '" stroke-width="3.6" stroke-linecap="round"/>',
        '<path d="M77 54 Q71 53 69 58" fill="none" stroke="' + cat.secondary + '" stroke-width="3.6" stroke-linecap="round"/>'
      ].join('');
    }
    if (cat.pattern === 'bicolor') {
      // White paw tip / cuff gradient look on lavender fur
      if (variant === 'rock') {
        return '<path d="M31 66 Q50 58 69 66 L67 84 Q50 87 33 84 Z" fill="#FFFFFF" opacity="0.92"/>';
      }
      return '<path d="M33 73 Q50 67 67 73 L66 86 Q50 88 34 86 Z" fill="#FFFFFF" opacity="0.9"/>';
    }
    if (cat.pattern === 'calico') {
      // Peach calico patches
      return [
        '<ellipse cx="32" cy="57" rx="9" ry="7" fill="' + cat.patch + '" opacity="0.9"/>',
        '<ellipse cx="66" cy="70" rx="8" ry="6" fill="' + cat.patch + '" opacity="0.85"/>'
      ].join('');
    }
    if (cat.pattern === 'cuff') {
      // Lighter plum fur cuff + cute pink collar band at wrist
      return [
        '<path d="M32 76 Q50 72 68 76 L67 85 Q50 88 33 85 Z" fill="' + cat.secondary + '"/>',
        '<path d="M33 78 Q50 82 67 78" fill="none" stroke="#F48FBC" stroke-width="3.2" stroke-linecap="round"/>'
      ].join('');
    }
    // Bot: white wrist cuff + star/tech dot
    return [
      '<path d="M32 75 Q50 71 68 75 L67 86 Q50 88 33 86 Z" fill="#FFFFFF"/>',
      '<circle cx="50" cy="80" r="3" fill="#F294C3"/>'
    ].join('');
  }

  function getPawSvg(catId, move) {
    var cat = getCatConfig(catId);
    if (move === 'rock') {
      // Closed cat paw fist (curled toes)
      return [
        '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + cat.name + ' Rock closed paw">',
        '  <!-- Wrist & main curled paw -->',
        '  <path d="M32 86 L30 62 C24 56 23 44 29 36 C33 27 42 25 50 27 C58 25 67 27 71 36 C77 44 76 56 70 62 L68 86 Z" fill="' + cat.coat + '" stroke="' + INK + '" stroke-width="3.2" stroke-linejoin="round"/>',
        renderPawFurPattern(cat, 'rock'),
        '  <!-- 4 curled cat knuckles -->',
        '  <path d="M29 44 C29 33 38 30 41 42 L41 53 C36 56 30 53 29 44 Z" fill="' + cat.coatShadow + '" stroke="' + INK + '" stroke-width="2.7" stroke-linejoin="round"/>',
        '  <path d="M40 39 C40 27 50 26 51 39 L51 52 C45 55 40 52 40 39 Z" fill="' + cat.coatShadow + '" stroke="' + INK + '" stroke-width="2.7" stroke-linejoin="round"/>',
        '  <path d="M51 39 C51 27 61 27 61 40 L61 52 C56 55 51 52 51 39 Z" fill="' + cat.coatShadow + '" stroke="' + INK + '" stroke-width="2.7" stroke-linejoin="round"/>',
        '  <path d="M61 44 C62 33 71 34 71 45 C71 53 65 56 61 52 Z" fill="' + cat.coatShadow + '" stroke="' + INK + '" stroke-width="2.7" stroke-linejoin="round"/>',
        '  <!-- Tucked thumb/pad fold -->',
        '  <path d="M33 56 Q50 64 67 56" fill="none" stroke="' + INK + '" stroke-width="2.8" stroke-linecap="round"/>',
        '  <ellipse cx="50" cy="68" rx="9" ry="5.5" fill="' + cat.bean + '" opacity="0.65"/>',
        '  <!-- Re-stroke outer paw -->',
        '  <path d="M32 86 L30 62 C24 56 23 44 29 36 C33 27 42 25 50 27 C58 25 67 27 71 36 C77 44 76 56 70 62 L68 86" fill="none" stroke="' + INK + '" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>',
        '</svg>'
      ].join('');
    }

    if (move === 'paper') {
      // Open cat paw with pink toe beans
      return [
        '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + cat.name + ' Paper open paw with toe beans">',
        '  <!-- Open cat paw silhouette -->',
        '  <path d="M33 87 L30 68 C19 63 14 48 21 39 C26 33 34 36 36 42 C34 31 37 21 44 20 C50 19 52 27 52 34 C53 26 56 19 63 21 C70 23 70 34 67 42 C71 37 79 36 82 43 C86 52 79 65 70 68 L67 87 Z" fill="' + cat.coat + '" stroke="' + INK + '" stroke-width="3.2" stroke-linejoin="round"/>',
        renderPawFurPattern(cat, 'paper'),
        '  <!-- 4 Pink Toe Beans -->',
        '  <ellipse cx="26.5" cy="46" rx="5.2" ry="6.5" transform="rotate(-22 26.5 46)" fill="' + cat.bean + '" stroke="' + INK + '" stroke-width="2"/>',
        '  <ellipse cx="43.5" cy="29.5" rx="5.4" ry="7" transform="rotate(-7 43.5 29.5)" fill="' + cat.bean + '" stroke="' + INK + '" stroke-width="2"/>',
        '  <ellipse cx="60.5" cy="30.5" rx="5.4" ry="7" transform="rotate(8 60.5 30.5)" fill="' + cat.bean + '" stroke="' + INK + '" stroke-width="2"/>',
        '  <ellipse cx="75.5" cy="47.5" rx="5" ry="6.3" transform="rotate(24 75.5 47.5)" fill="' + cat.bean + '" stroke="' + INK + '" stroke-width="2"/>',
        '  <!-- Main heart-shaped pink palm bean -->',
        '  <path d="M50 47 C43 47 36 53 36 60 C36 67 42 70 50 69 C58 70 64 67 64 60 C64 53 57 47 50 47 Z" fill="' + cat.bean + '" stroke="' + INK + '" stroke-width="2.2"/>',
        '  <ellipse cx="46" cy="54" rx="4.2" ry="2.4" fill="' + cat.beanHighlight + '" opacity="0.8"/>',
        '</svg>'
      ].join('');
    }

    // Scissors (Choki): splayed open cat paw with cute extended claws + toe beans
    return [
      '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + cat.name + ' Scissors claws-out cat paw">',
      '  <!-- 4 Cute Extended Claws -->',
      '  <path d="M18 44 L12 32 L25 38 Z" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>',
      '  <path d="M37 28 L40 14 L46 27 Z" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>',
      '  <path d="M54 27 L60 14 L63 28 Z" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>',
      '  <path d="M75 38 L88 32 L82 44 Z" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>',
      '  <!-- Splayed cat paw silhouette -->',
      '  <path d="M35 88 L33 70 C24 67 16 58 17 48 C17 40 26 37 33 43 C32 32 36 24 42 24 C47 24 50 30 50 36 C50 30 53 24 58 24 C64 24 68 32 67 43 C74 37 83 40 83 48 C84 58 76 67 67 70 L65 88 Z" fill="' + cat.coat + '" stroke="' + INK + '" stroke-width="3.2" stroke-linejoin="round"/>',
      renderPawFurPattern(cat, 'scissors'),
      '  <!-- 4 Pink Toe Beans -->',
      '  <ellipse cx="25" cy="50" rx="4.6" ry="6.2" transform="rotate(-34 25 50)" fill="' + cat.bean + '" stroke="' + INK + '" stroke-width="1.9"/>',
      '  <ellipse cx="41.5" cy="34.5" rx="4.8" ry="6.6" transform="rotate(-7 41.5 34.5)" fill="' + cat.bean + '" stroke="' + INK + '" stroke-width="1.9"/>',
      '  <ellipse cx="58.5" cy="34.5" rx="4.8" ry="6.6" transform="rotate(7 58.5 34.5)" fill="' + cat.bean + '" stroke="' + INK + '" stroke-width="1.9"/>',
      '  <ellipse cx="75" cy="50" rx="4.6" ry="6.2" transform="rotate(34 75 50)" fill="' + cat.bean + '" stroke="' + INK + '" stroke-width="1.9"/>',
      '  <!-- Scalloped pink main palm pad -->',
      '  <path d="M50 47 C43 47 36 53 36 60 C36 66 41 69 45 67 C47 69 53 69 55 67 C59 69 64 66 64 60 C64 53 57 47 50 47 Z" fill="' + cat.bean + '" stroke="' + INK + '" stroke-width="2.2"/>',
      '  <ellipse cx="46" cy="54" rx="4" ry="2.2" fill="' + cat.beanHighlight + '" opacity="0.8"/>',
      '</svg>'
    ].join('');
  }

  function getPeekingCatSvg(catId, mood) {
    var cat = getCatConfig(catId);
    var crown = '';
    if (mood === 'win') {
      crown = [
        '<g transform="translate(50 11)">',
        '  <path d="M-13 8 L-16 -4 L-6 3 L0 -7 L6 3 L16 -4 L13 8 Z" fill="#FFE07D" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>',
        '  <circle cx="0" cy="-7" r="2" fill="#FF89B8"/>',
        '</g>'
      ].join('');
    } else if (mood === 'tie') {
      crown = '<text x="50" y="13" text-anchor="middle" font-size="14" fill="#F285B8">♡ ✦ ♡</text>';
    }

    return [
      '<svg viewBox="0 0 130 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + cat.name + ' peeking">',
      crown ? '<g transform="translate(15 2)">' + crown + '</g>' : '',
      '  <g transform="translate(15 6)">',
      '    <!-- Ears -->',
      '    <path d="M23 44 L19 18 C19 14 24 13 28 16 L43 29 Z" fill="' + cat.coat + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>',
      '    <path d="M77 44 L81 18 C81 14 76 13 72 16 L57 29 Z" fill="' + cat.coat + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>',
      '    <path d="M25 39 L24 22 L38 30 Z" fill="' + cat.earInner + '"/>',
      '    <path d="M75 39 L76 22 L62 30 Z" fill="' + cat.earInner + '"/>',
      '    <!-- Head -->',
      '    <ellipse cx="50" cy="54" rx="30" ry="25" fill="' + cat.coat + '" stroke="' + INK + '" stroke-width="3"/>',
      renderCatFaceMarkings(catId, cat),
      '    <ellipse cx="50" cy="54" rx="30" ry="25" fill="none" stroke="' + INK + '" stroke-width="3"/>',
      '    <!-- Happy curved eyes -->',
      '    <path d="M32 52 Q38 45 44 52" fill="none" stroke="' + INK + '" stroke-width="2.8" stroke-linecap="round"/>',
      '    <path d="M56 52 Q62 45 68 52" fill="none" stroke="' + INK + '" stroke-width="2.8" stroke-linecap="round"/>',
      '    <!-- Cheeks -->',
      '    <ellipse cx="29" cy="59" rx="5.2" ry="3.2" fill="' + cat.cheek + '" opacity="0.85"/>',
      '    <ellipse cx="71" cy="59" rx="5.2" ry="3.2" fill="' + cat.cheek + '" opacity="0.85"/>',
      '    <!-- Nose & happy mouth -->',
      '    <path d="M47.5 56 L52.5 56 L50 59 Z" fill="#F27DA9"/>',
      '    <path d="M44 61 Q47 65 50 60.5 Q53 65 56 61" fill="none" stroke="' + INK + '" stroke-width="2.3" stroke-linecap="round"/>',
      renderCatAccessory(catId),
      '    <!-- Two little paws peeking over ledge -->',
      '    <g transform="translate(0 4)">',
      '      <ellipse cx="23" cy="76" rx="10" ry="7.5" fill="' + cat.coat + '" stroke="' + INK + '" stroke-width="2.8"/>',
      '      <ellipse cx="77" cy="76" rx="10" ry="7.5" fill="' + cat.coat + '" stroke="' + INK + '" stroke-width="2.8"/>',
      '      <circle cx="20" cy="74" r="2" fill="' + cat.bean + '"/>',
      '      <circle cx="24" cy="73" r="2" fill="' + cat.bean + '"/>',
      '      <circle cx="28" cy="75" r="1.8" fill="' + cat.bean + '"/>',
      '      <circle cx="72" cy="75" r="1.8" fill="' + cat.bean + '"/>',
      '      <circle cx="76" cy="73" r="2" fill="' + cat.bean + '"/>',
      '      <circle cx="80" cy="74" r="2" fill="' + cat.bean + '"/>',
      '    </g>',
      '  </g>',
      '</svg>'
    ].join('');
  }

  function getSpeedCatSvg(speedId) {
    if (speedId === 'normal') {
      return [
        '<svg viewBox="0 0 110 74" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">',
        '  <path d="M24 44 L21 20 L37 31 Z" fill="#FFF9FB" stroke="' + INK + '" stroke-width="2.8" stroke-linejoin="round"/>',
        '  <path d="M64 44 L67 20 L51 31 Z" fill="#FFF9FB" stroke="' + INK + '" stroke-width="2.8" stroke-linejoin="round"/>',
        '  <ellipse cx="44" cy="46" rx="23" ry="19" fill="#FFF9FB" stroke="' + INK + '" stroke-width="2.8"/>',
        '  <!-- Calm closed eyes -->',
        '  <path d="M31 46 Q35 49 39 46" fill="none" stroke="' + INK + '" stroke-width="2.3" stroke-linecap="round"/>',
        '  <path d="M49 46 Q53 49 57 46" fill="none" stroke="' + INK + '" stroke-width="2.3" stroke-linecap="round"/>',
        '  <ellipse cx="29" cy="51" rx="3.5" ry="2.1" fill="#FFA3C5"/>',
        '  <ellipse cx="59" cy="51" rx="3.5" ry="2.1" fill="#FFA3C5"/>',
        '  <path d="M41 51 Q44 54 47 51" fill="none" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/>',
        '  <!-- Clock badge -->',
        '  <circle cx="79" cy="48" r="14" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.6"/>',
        '  <polyline points="79,40 79,48 85,51" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
        '</svg>'
      ].join('');
    }
    return [
      '<svg viewBox="0 0 110 74" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">',
      '  <!-- Speed lines -->',
      '  <line x1="6" y1="30" x2="15" y2="33" stroke="#E87AB5" stroke-width="2.6" stroke-linecap="round"/>',
      '  <line x1="4" y1="44" x2="13" y2="44" stroke="#E87AB5" stroke-width="2.6" stroke-linecap="round"/>',
      '  <path d="M24 44 L21 20 L37 31 Z" fill="#FFF5E5" stroke="' + INK + '" stroke-width="2.8" stroke-linejoin="round"/>',
      '  <path d="M64 44 L67 20 L51 31 Z" fill="#F7B593" stroke="' + INK + '" stroke-width="2.8" stroke-linejoin="round"/>',
      '  <ellipse cx="44" cy="46" rx="23" ry="19" fill="#FFF5E5" stroke="' + INK + '" stroke-width="2.8"/>',
      '  <path d="M24 38 C28 28 38 26 44 30 C41 37 33 40 24 38 Z" fill="#F7B593"/>',
      '  <ellipse cx="44" cy="46" rx="23" ry="19" fill="none" stroke="' + INK + '" stroke-width="2.8"/>',
      '  <!-- Energetic happy eyes -->',
      '  <path d="M31 46 Q35 41 39 46" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/>',
      '  <path d="M49 46 Q53 41 57 46" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/>',
      '  <ellipse cx="29" cy="51" rx="3.5" ry="2.1" fill="#FFA3A8"/>',
      '  <ellipse cx="59" cy="51" rx="3.5" ry="2.1" fill="#FFA3A8"/>',
      '  <path d="M41 51 Q44 55 47 51" fill="none" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/>',
      '  <!-- Fast clock badge -->',
      '  <circle cx="79" cy="48" r="14" fill="#FFEAF3" stroke="' + INK + '" stroke-width="2.6"/>',
      '  <polyline points="79,40 79,48 85,44" fill="none" stroke="#D94B8C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
      '</svg>'
    ].join('');
  }

  function getHeartSvg(filled, shaking) {
    var fill = filled ? '#FF72AA' : '#ECDDF5';
    var shine = filled ? '<circle cx="9.5" cy="10" r="2.2" fill="#FFD2E6"/>' : '';
    var cls = 'heart-icon' + (filled ? '' : ' heart-icon--lost') + (shaking ? ' heart-icon--shake' : '');
    return [
      '<svg class="' + cls + '" viewBox="0 0 32 30" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">',
      '  <path d="M16 27 C16 27 3 18.8 3 10.2 C3 5.8 6.4 2.8 10.3 2.8 C12.8 2.8 14.9 4.1 16 6.2 C17.1 4.1 19.2 2.8 21.7 2.8 C25.6 2.8 29 5.8 29 10.2 C29 18.8 16 27 16 27 Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>',
      shine,
      '</svg>'
    ].join('');
  }

  global.BokuArt = {
    CATS: CATS,
    getCatConfig: getCatConfig,
    getLogoSvg: getLogoSvg,
    getCatAvatarSvg: getCatAvatarSvg,
    getPawSvg: getPawSvg,
    getPeekingCatSvg: getPeekingCatSvg,
    getSpeedCatSvg: getSpeedCatSvg,
    getHeartSvg: getHeartSvg
  };
})(window);
