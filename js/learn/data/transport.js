/* © 2026 Christine Joy Portuguez. All rights reserved. Star Class – ESL Reward Board & Flashcard Classroom. */
RB.vocab.add({
  id: 'transport', name: 'Transportation', icon: '🚌', theme: 'sky', motion: 'drive',
  desc: 'Cars, trains, planes and more ways to go!',
  q: ['What is this?', 'What color is the {w}?', 'Is it fast or slow?', 'Does it go on land, on water, or in the sky?', 'How many wheels can you see?', 'Would you like to ride in a {w}?'],
  cards: [
    ['Car', '🚗', 'A car has four wheels.|It goes on the road.|Families drive cars.', 'My dad drives a car.', { q: ['What is this?', 'What color is the car?', 'Is it big or small?', 'How many wheels does it have?', 'Who drives a car?'] }],
    ['Bus', '🚌', 'A bus is big.|Many people ride a bus.|It stops at bus stops.', 'I go to school by bus.'],
    ['Bicycle', '🚲', 'A bicycle has two wheels.|You push the pedals.|It is also called a bike.', 'I can ride a bicycle.'],
    ['Motorcycle', '🏍️', 'A motorcycle has two wheels.|It has an engine.|It is very fast.', 'The motorcycle is loud.'],
    ['Truck', '🚚', 'A truck is big.|It carries heavy things.|It goes on the road.', 'The truck is very big.'],
    ['Train', '🚆', 'A train is very long.|It goes on tracks.|Many people ride it.', 'The train is fast.', { sound: 'Choo choo!' }],
    ['Airplane', '✈️', 'An airplane flies in the sky.|It has two wings.|It goes far away.', 'I can see an airplane.', { fx: 'fly' }],
    ['Helicopter', '🚁', 'A helicopter flies.|It has a big propeller on top.|It can fly up and down.', 'The helicopter is in the sky.', { fx: 'fly' }],
    ['Boat', '⛵', 'A boat goes on water.|It is small.|Some boats have sails.', 'We sail on a boat.', { fx: 'float' }],
    ['Ship', '🚢', 'A ship is a very big boat.|It goes on the sea.|It carries many people.', 'The ship is on the sea.', { fx: 'float' }],
    ['Submarine', { svg: 'submarine' }, 'A submarine goes under water.|It can go very deep.|It has a window.', 'The submarine is under the sea.', { fx: 'float' }],
    ['Taxi', '🚕', 'A taxi is a car.|It is often yellow.|You pay to ride in it.', 'We take a taxi.'],
    ['Ambulance', '🚑', 'An ambulance helps sick people.|It goes to the hospital.|It is very fast.', 'The ambulance is fast.', { sound: 'Wee-woo! Wee-woo!' }],
    ['Fire Truck', '🚒', 'A fire truck is red.|Firefighters ride in it.|It has a long ladder.', 'The fire truck is red.', { sound: 'Wee-woo!' }],
    ['Police Car', '🚓', 'A police car helps keep us safe.|It has lights on top.|Police officers drive it.', 'The police car has lights.'],
    ['Scooter', '🛴', 'A scooter has two small wheels.|You stand on it.|You push with one foot.', 'I ride my scooter in the park.'],
    ['Rocket', '🚀', 'A rocket goes to space.|It is very, very fast.|Astronauts ride in it.', 'The rocket goes to the moon.', { fx: 'launch' }],
    ['Hot Air Balloon', { svg: 'balloon' }, 'A hot air balloon flies.|It is very big and colorful.|People ride in a basket.', 'The hot air balloon is colorful.', { fx: 'float' }]
  ]
});
