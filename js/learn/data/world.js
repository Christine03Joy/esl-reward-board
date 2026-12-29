/* © 2026 Christine Joy Portuguez. All rights reserved. Star Class – ESL Reward Board & Flashcard Classroom. */
/*
 * Shared country table for the Countries and Flags categories.
 * [code, name, article, continent, capital, language, flag description, badge emoji, spoken name (optional)]
 * code = 2-letter country code (flag file assets/flags/xx.svg, outline in js/learn/mapdata.js).
 * To add a country: add a row here, then run  node tools/build-world.mjs <flag-icons> <natural-earth.geojson>
 */
RB.WORLD = [
  // North America
  ['us', 'United States', 'the', 'North America', 'Washington, D.C.', 'English', 'The flag of the United States is red, white and blue.|It has stripes and many white stars.', '🗽'],
  ['ca', 'Canada', '', 'North America', 'Ottawa', 'English and French', 'The flag of Canada is red and white.|It has a red maple leaf in the middle.', '🍁'],
  ['mx', 'Mexico', '', 'North America', 'Mexico City', 'Spanish', 'The flag of Mexico is green, white and red.|It has an eagle in the middle.', '🌮'],
  // South America
  ['br', 'Brazil', '', 'South America', 'Brasília', 'Portuguese', 'The flag of Brazil is green and yellow.|It has a blue circle with white stars.', '⚽'],
  ['ar', 'Argentina', '', 'South America', 'Buenos Aires', 'Spanish', 'The flag of Argentina is light blue and white.|It has a yellow sun in the middle.', '🥩'],
  ['pe', 'Peru', '', 'South America', 'Lima', 'Spanish', 'The flag of Peru is red and white.|It has three stripes.', '🦙', 'Peru'],
  ['cl', 'Chile', '', 'South America', 'Santiago', 'Spanish', 'The flag of Chile is white, blue and red.|It has a white star on a blue square.', '🗿', 'Chilly'],
  ['co', 'Colombia', '', 'South America', 'Bogotá', 'Spanish', 'The flag of Colombia is yellow, blue and red.|The yellow stripe is the biggest.', '☕'],
  // Europe
  ['gb', 'United Kingdom', 'the', 'Europe', 'London', 'English', 'The flag of the United Kingdom is red, white and blue.|It has crosses on it.', '☂️'],
  ['fr', 'France', '', 'Europe', 'Paris', 'French', 'The flag of France is blue, white and red.|It has three stripes.', '🥐'],
  ['de', 'Germany', '', 'Europe', 'Berlin', 'German', 'The flag of Germany is black, red and gold.|It has three stripes.', '🥨'],
  ['it', 'Italy', '', 'Europe', 'Rome', 'Italian', 'The flag of Italy is green, white and red.|It has three stripes.', '🍕'],
  ['es', 'Spain', '', 'Europe', 'Madrid', 'Spanish', 'The flag of Spain is red and yellow.|The yellow stripe is in the middle.', '💃'],
  ['nl', 'Netherlands', 'the', 'Europe', 'Amsterdam', 'Dutch', 'The flag of the Netherlands is red, white and blue.|It has three stripes.', '🌷'],
  ['ch', 'Switzerland', '', 'Europe', 'Bern', 'German, French and Italian', 'The flag of Switzerland is red.|It has a white cross in the middle.', '🧀'],
  ['gr', 'Greece', '', 'Europe', 'Athens', 'Greek', 'The flag of Greece is blue and white.|It has stripes and a white cross.', '🏛️'],
  ['ie', 'Ireland', '', 'Europe', 'Dublin', 'English', 'The flag of Ireland is green, white and orange.|It has three stripes.', '☘️'],
  ['ru', 'Russia', '', 'Europe', 'Moscow', 'Russian', 'The flag of Russia is white, blue and red.|It has three stripes.', '🐻'],
  ['tr', 'Turkey', '', 'Asia', 'Ankara', 'Turkish', 'The flag of Turkey is red.|It has a white moon and a white star.', '🕌'],
  // Asia
  ['cn', 'China', '', 'Asia', 'Beijing', 'Chinese', 'The flag of China is red.|It has five yellow stars.', '🐼'],
  ['jp', 'Japan', '', 'Asia', 'Tokyo', 'Japanese', 'The flag of Japan is white.|It has a red circle in the middle.', '🗻'],
  ['kr', 'South Korea', '', 'Asia', 'Seoul', 'Korean', 'The flag of South Korea is white.|It has a red and blue circle and four black signs.', '🎤'],
  ['in', 'India', '', 'Asia', 'New Delhi', 'Hindi and English', 'The flag of India is orange, white and green.|It has a blue wheel in the middle.', '🐅'],
  ['ph', 'Philippines', 'the', 'Asia', 'Manila', 'Filipino and English', 'The flag of the Philippines is blue and red.|It has a white triangle with a yellow sun and three stars.', '🏝️'],
  ['th', 'Thailand', '', 'Asia', 'Bangkok', 'Thai', 'The flag of Thailand has red, white and blue stripes.|The blue stripe is in the middle.', '🐘'],
  ['vn', 'Vietnam', '', 'Asia', 'Hanoi', 'Vietnamese', 'The flag of Vietnam is red.|It has a yellow star in the middle.', '🍜'],
  ['id', 'Indonesia', '', 'Asia', 'Jakarta', 'Indonesian', 'The flag of Indonesia is red and white.|It has two stripes.', '🌋'],
  ['sa', 'Saudi Arabia', '', 'Asia', 'Riyadh', 'Arabic', 'The flag of Saudi Arabia is green.|It has white writing and a sword.', '🐪'],
  // Oceania
  ['au', 'Australia', '', 'Oceania', 'Canberra', 'English', 'The flag of Australia is dark blue.|It has white stars and a small British flag.', '🦘'],
  ['nz', 'New Zealand', '', 'Oceania', 'Wellington', 'English', 'The flag of New Zealand is dark blue.|It has four red stars and a small British flag.', '🥝'],
  // Africa
  ['eg', 'Egypt', '', 'Africa', 'Cairo', 'Arabic', 'The flag of Egypt is red, white and black.|It has a golden eagle in the middle.', '🐫'],
  ['ke', 'Kenya', '', 'Africa', 'Nairobi', 'Swahili and English', 'The flag of Kenya is black, red and green.|It has a shield and two spears.', '🦒'],
  ['za', 'South Africa', '', 'Africa', 'Pretoria', 'English and many other languages', 'The flag of South Africa has many colors.|It has a green Y shape.', '🦁'],
  ['ma', 'Morocco', '', 'Africa', 'Rabat', 'Arabic', 'The flag of Morocco is red.|It has a green star in the middle.', '🍵'],
  ['ng', 'Nigeria', '', 'Africa', 'Abuja', 'English', 'The flag of Nigeria is green and white.|It has three stripes.', '🥁']
];

/** "the United States" / "Japan" */
RB.WORLD.withThe = (row) => (row[2] ? row[2] + ' ' : '') + row[1];
