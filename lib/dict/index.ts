import type { Locale } from "@/lib/i18n";
import en from "./en";
import ro, { type Dict } from "./ro";

const dicts: Record<Locale, Dict> = { ro, en };

export const getDict = (locale: Locale): Dict => dicts[locale];
export type { Dict };
