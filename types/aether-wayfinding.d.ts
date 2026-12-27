// The parts of the shared engine this app uses. The engine publishes no types of its own.
declare module '@aether/wayfinding' {
    export interface PlaceCategory {
        slug: string;
        title: string;
    }
    export interface Place {
        title: string;
        category?: Partial<PlaceCategory> | null;
    }
    export function placeCategories(places: Place[]): PlaceCategory[];
}
