/** Types for the generated core of The Night, Again. The city and its endings, with no pictures and no sound. */
export interface NightBuilding { readonly id: number; readonly x: number; readonly z: number; readonly H: number; readonly wx: number; readonly wz: number; readonly g: number; readonly kind: number; readonly hue: number }
export interface NightFate { readonly tc: number; readonly m: number; readonly d: readonly number[]; readonly tp: number; readonly tb: number; readonly rate: number; readonly k: readonly number[] }
export interface NightEnding { readonly id: number; readonly key: string; readonly name: string; readonly family: string; readonly line: string; readonly D: number; readonly beats: readonly number[] }
export interface NightCity { readonly B: readonly NightBuilding[] }
export interface NightActor { readonly mesh: string; readonly bones: Float32Array }
export interface NightFates { readonly F: readonly NightFate[]; readonly D: number; readonly parts: readonly { readonly E: { him?: (T: number, part: unknown) => { bones?: Float32Array } }; readonly d: unknown }[] }
export const ENDS: readonly (NightEnding | null)[];
export const HERO: { readonly x: number; readonly z: number; readonly H: number; readonly at: readonly number[] };
export const INF: number;
export function buildCity(): NightCity;
export function fates(city: NightCity, ending: number, place: readonly number[], size: number): NightFates;
export function hill(x: number, z: number): number;
export function seaY(fates: NightFates, T: number, x: number, z: number): number;
/** Dexter's bones at a moment: 3 rows of 4 for each joint, in the order of the skin. Null when he is not there. */
export function dexterAt(fates: NightFates, T: number): Float32Array | null;
