/* © 2026 Christine Joy Portuguez. All rights reserved. Star Class – ESL Reward Board & Flashcard Classroom. */
(function () {
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  RB.vocab.add({
    id: 'countries', name: 'Countries', icon: '🌏', theme: 'passport', motion: 'none',
    desc: 'Visit countries and learn where they are!',
    q: ['Which country is this?', 'Which continent is {W} in?', 'What is the capital city?', 'What language do people speak?', 'Do you want to visit {W}?'],
    cards: RB.WORLD.map((r) => {
      const name = RB.WORLD.withThe(r);
      return {
        id: 'countries-' + r[0],
        word: r[1],
        say: r[8] || name,
        art: { country: r[0], cont: r[3], badge: r[7] },
        def: [cap(name) + ' is a country in ' + r[3] + '.', 'The capital city is ' + r[4] + '.', 'People speak ' + r[5] + '.'],
        sentence: 'I want to visit ' + name + '.'
      };
    })
  });
})();
