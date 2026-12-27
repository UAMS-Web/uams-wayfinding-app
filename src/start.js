import { placeCategories } from '@aether/wayfinding';

/**
 * Says what the app can offer on the start screen.
 * @param {import('@aether/wayfinding').Place[]} places The places held in the app.
 * @returns {string} One plain sentence or two for the visitor.
 */
export function startMessage(places) {
    if (places.length === 0) {
        return 'Places and directions are not in this version yet.';
    }
    const kinds = placeCategories(places).length;
    const count = places.length === 1 ? '1 place' : `${places.length} places`;
    return kinds > 1 ? `Choose from ${count} in ${kinds} categories.` : `Choose from ${count}.`;
}
