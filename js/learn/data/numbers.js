/* © 2026 Christine Joy Portuguez. All rights reserved. Star Class – ESL Reward Board & Flashcard Classroom. */
(function () {
  const WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten',
    'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen', 'Twenty'];
  const TENS = { 30: 'Thirty', 40: 'Forty', 50: 'Fifty', 60: 'Sixty', 70: 'Seventy', 80: 'Eighty', 90: 'Ninety', 100: 'One Hundred' };
  // Things to count: [singular, plural, emoji]
  const THINGS = [['apple', 'apples', '🍎'], ['star', 'stars', '⭐'], ['balloon', 'balloons', '🎈'], ['duck', 'ducks', '🐥'],
    ['strawberry', 'strawberries', '🍓'], ['car', 'cars', '🚗'], ['flower', 'flowers', '🌸'], ['ball', 'balls', '⚽'],
    ['fish', 'fish', '🐟'], ['cookie', 'cookies', '🍪']];

  const cards = [];
  WORDS.forEach((w, n) => {
    const t = THINGS[n % THINGS.length];
    const thing = n === 1 ? t[0] : t[1];
    cards.push({
      id: 'numbers-' + n, word: w, title: String(n), num: n,
      art: { num: n, e: t[2] },
      say: w,
      def: n === 0
        ? ['Zero means nothing.', 'The plate is empty.', '0 comes before 1.']
        : [w + ' is ' + n + '.', 'Let\'s count: ' + Array.from({ length: Math.min(n, 5) }, (_, i) => i + 1).join(', ') + (n > 5 ? ' ... ' + n : '') + '!', n + ' comes after ' + (n - 1) + '.'],
      sentence: n === 0 ? 'I have zero apples.' : 'I can see ' + w.toLowerCase() + ' ' + thing + '.'
    });
  });
  Object.keys(TENS).forEach((k) => {
    const n = Number(k);
    cards.push({
      id: 'numbers-' + n, word: TENS[k], title: String(n), num: n,
      art: { num: n },
      say: TENS[k],
      def: [TENS[k] + ' is ' + n + '.', TENS[k] + ' is ' + (n / 10) + ' tens.', Array.from({ length: n / 10 }, () => '10').join(' + ') + ' = ' + n],
      sentence: 'I can count to ' + TENS[k].toLowerCase() + '!'
    });
  });

  RB.vocab.add({
    id: 'numbers', name: 'Numbers', icon: '🔢', theme: 'numbers', motion: 'none',
    desc: 'Count from 0 to 100 with pictures!',
    q: ['What number is this?', 'Can you count with me?', 'What number comes next?', 'What number comes before?', 'Can you show this number with your fingers?'],
    cards: cards
  });
})();
