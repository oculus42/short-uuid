import { createTranslator } from "./convertor.ts";

import { Translator } from "./types.ts";

let quickTranslate: Translator;

export const generate = () => {
  if (quickTranslate === undefined) {
    quickTranslate = createTranslator();
  }
  return quickTranslate.generate();
}
