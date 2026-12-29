/* © 2026 Christine Joy Portuguez. All rights reserved. Star Class – ESL Reward Board & Flashcard Classroom. */
(function () {
  const WORDS = [
    ['A', 'Apple', '🍎'], ['B', 'Ball', '⚽'], ['C', 'Cat', '🐱'], ['D', 'Dog', '🐶'], ['E', 'Elephant', '🐘'],
    ['F', 'Fish', '🐟'], ['G', 'Grapes', '🍇'], ['H', 'Hat', '👒'], ['I', 'Ice Cream', '🍦'], ['J', 'Juice', '🧃'],
    ['K', 'Kite', '🪁'], ['L', 'Lion', '🦁'], ['M', 'Monkey', '🐵'], ['N', 'Nest', '🪺'], ['O', 'Orange', '🍊'],
    ['P', 'Pig', '🐷'], ['Q', 'Queen', '👸'], ['R', 'Rabbit', '🐰'], ['S', 'Sun', '☀️'], ['T', 'Tiger', '🐯'],
    ['U', 'Umbrella', '☂️'], ['V', 'Violin', '🎻'], ['W', 'Watermelon', '🍉'], ['X', 'Xylophone', 'svg:xylophone'],
    ['Y', 'Yo-yo', '🪀'], ['Z', 'Zebra', '🦓']
  ];

  RB.vocab.add({
    id: 'alphabet', name: 'Alphabet', icon: '🔤', theme: 'blocks', motion: 'none',
    desc: 'A to Z with big letters and fun words!',
    q: ['What letter is this?', 'What sound does it make?', 'Can you say another word that starts with this letter?', 'Can you write this letter in the air?'],
    cards: WORDS.map(([L, word, pic]) => ({
      id: 'alphabet-' + L.toLowerCase(),
      word: word,
      title: L + ' ' + L.toLowerCase(),
      letter: L, // spoken through RB.letterSay (see letters.js) so every letter is pronounced correctly
      art: { letter: L, e: pic },
      say: word,
      def: [L + ' is a letter.', 'Big ' + L + ', small ' + L.toLowerCase() + '.', L + ' is for ' + word.toLowerCase() + '.'],
      sentence: L + ' is for ' + word.toLowerCase() + '.',
      saySentence: 'The letter ' + L + ' is for ' + word.toLowerCase() + '.'
    }))
  });
})();
