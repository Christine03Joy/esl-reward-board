/* © 2026 Christine Joy Portuguez. All rights reserved. Star Class – ESL Reward Board & Flashcard Classroom. */
RB.vocab.add({
  id: 'family', name: 'Family Members', icon: '🏡', theme: 'home', motion: 'bob',
  desc: 'Mom, dad, brother, sister and grandparents!',
  q: ['Who is this?', 'Is this person young or old?', 'Do you have a {w}?', 'What is your {w}\'s name?'],
  cards: [
    ['Mother', '👩', 'A mother is a mom.|She loves her children.|We also say mommy.', 'I love my mother.'],
    ['Father', '👨', 'A father is a dad.|He loves his children.|We also say daddy.', 'My father is tall.'],
    ['Sister', '👧', 'A sister is a girl.|She has the same mom and dad as you.|She can be big or little.', 'I have a little sister.'],
    ['Brother', '👦', 'A brother is a boy.|He has the same mom and dad as you.|He can be big or little.', 'My brother is funny.'],
    ['Baby', { e: '👶', badge: '🍼' }, 'A baby is very young.|A baby drinks milk.|A baby sleeps a lot.', 'The baby is sleeping.'],
    ['Grandmother', '👵', 'A grandmother is your mom\'s or dad\'s mother.|We also say grandma.|She loves you very much.', 'My grandmother makes cookies.'],
    ['Grandfather', '👴', 'A grandfather is your mom\'s or dad\'s father.|We also say grandpa.|He tells stories.', 'My grandfather reads me stories.'],
    ['Aunt', { e: '👩‍🦰', badge: '💐' }, 'An aunt is your mom\'s or dad\'s sister.|She is part of your family.', 'My aunt visits us.'],
    ['Uncle', { e: '🧔', badge: '🎁' }, 'An uncle is your mom\'s or dad\'s brother.|He is part of your family.', 'My uncle is funny.'],
    ['Cousin', { e: '🧒', badge: '⚽' }, 'A cousin is your aunt\'s or uncle\'s child.|Cousins are fun to play with.', 'I play with my cousin.'],
    ['Parents', { group: ['👩', '❤️', '👨'] }, 'Parents are your mom and dad.|They take care of you.|One mother and one father.', 'My parents love me.'],
    ['Family', { group: ['👨', '👩', '👧', '👦'], badge: '🏡' }, 'A family is people who love each other.|Mom, dad, brothers and sisters.|We live together.', 'I love my family.']
  ]
});
