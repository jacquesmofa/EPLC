/**
 * Switch for a future visual editor (off on the public site). Texts and photos pass through unchanged.
 * The WORI/Dar Wadai visual editor can be added later: it replaces this file with the full version.
 */
import { useSyncExternalStore } from 'react';

export const edit = { active: false, previews: {} as Record<string, string> };
export const tag = (text: string, _key: string) => text;
export const tagDeep = <T,>(v: T, _key: string): T => v;
export function useEditVersion() { return useSyncExternalStore(() => () => {}, () => 0, () => 0); }
