import { expect, test } from 'vitest';
import { startMessage } from '../../src/start.js';

const deck = { title: 'Parking 2', category: { slug: 'parking', title: 'Parking' } };
const hospital = { title: 'Hospital', category: { slug: 'building', title: 'Buildings' } };

test.each([
    ['no places', [], 'Places and directions are not in this version yet.'],
    ['one place', [deck], 'Choose from 1 place.'],
    ['two places of one kind', [deck, deck], 'Choose from 2 places.'],
    ['two kinds of place', [deck, hospital], 'Choose from 2 places in 2 categories.'],
])('the start message for %s', (_, places, message) => {
    expect(startMessage(places)).toBe(message);
});
