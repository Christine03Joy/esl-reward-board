/* © 2026 Christine Joy Portuguez. All rights reserved. Star Class – ESL Reward Board & Flashcard Classroom. */
RB.vocab.add({
  id: 'weather', name: 'Weather', icon: '🌦️', theme: 'clouds', motion: 'none',
  desc: 'Sunny, rainy, snowy and windy days!',
  q: ['What is the weather like?', 'Is it hot or cold?', 'What do you wear when it is {w}?', 'Do you like {w} days?', 'What is the weather like today?'],
  cards: [
    ['Sunny', { e: '☀️', fx: 'rays' }, 'It is sunny.|The sun is shining.|It is bright and warm.', 'It is sunny today.'],
    ['Rainy', { e: '🌧️', fx: 'rain' }, 'It is rainy.|Water falls from the clouds.|Take an umbrella!', 'It is rainy. I need an umbrella.'],
    ['Cloudy', { e: '☁️', fx: 'drift', badge: '🌥️' }, 'It is cloudy.|There are many clouds.|We cannot see the sun.', 'It is cloudy today.'],
    ['Windy', { e: '🌬️', fx: 'wind' }, 'It is windy.|The wind blows.|Leaves fly in the air.', 'It is windy. Let\'s fly a kite!'],
    ['Stormy', { e: '⛈️', fx: 'storm' }, 'It is stormy.|There is rain and thunder.|Stay inside!', 'It is stormy. Stay inside.'],
    ['Snowy', { e: '🌨️', fx: 'snow' }, 'It is snowy.|Snow falls from the sky.|It is very cold.', 'It is snowy. Let\'s make a snowman!'],
    ['Foggy', { e: '🌫️', fx: 'fog' }, 'It is foggy.|The air is like a cloud.|It is hard to see.', 'It is foggy this morning.'],
    ['Hot', { e: '🥵', fx: 'heat', badge: '🌡️' }, 'It is hot.|The sun is very strong.|Drink lots of water!', 'It is hot. I want ice cream.'],
    ['Cold', { e: '🥶', fx: 'snow', badge: '🧣' }, 'It is cold.|Wear a coat and a scarf.|Brrr!', 'It is cold. I wear a jacket.'],
    ['Rainbow', { e: '🌈', fx: 'sparkle' }, 'A rainbow has many colors.|We see it after the rain.|Red, orange, yellow, green, blue, purple.', 'Look! A rainbow!'],
    ['Thunder', { e: '🌩️', fx: 'thunder' }, 'Thunder is a loud noise.|It comes in a storm.|Boom!', 'I hear thunder.', { sound: 'BOOM!' }],
    ['Lightning', { e: '⚡', fx: 'flash' }, 'Lightning is a bright flash.|It comes in a storm.|It lights up the sky.', 'I see lightning in the sky.']
  ]
});
