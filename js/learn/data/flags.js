/* © 2026 Christine Joy Portuguez. All rights reserved. Star Class – ESL Reward Board & Flashcard Classroom. */
(function () {
  RB.vocab.add({
    id: 'flags', name: 'Flags of the World', icon: '🎌', theme: 'flags', motion: 'none',
    desc: 'Colorful flags from many countries!',
    q: ['Which country has this flag?', 'What colors can you see?', 'Does the flag have stripes?', 'Do you know this flag?', 'What is your country\'s flag like?'],
    cards: RB.WORLD.map((r) => {
      const name = RB.WORLD.withThe(r);
      return {
        id: 'flags-' + r[0],
        word: r[1],
        say: 'The flag of ' + (r[8] || name),
        art: { flag: r[0] },
        def: r[6].split('|'),
        sentence: 'This is the flag of ' + name + '.'
      };
    })
  });
})();
