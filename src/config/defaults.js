const TEXT_VALUE_1 = "Typing consistently every single day helps develop automatic muscle memory, allowing smooth and accurate writing even during long sessions.";
const TEXT_VALUE_2 = "Привет, как дела сегодня? Я пытаюсь печатать быстрее и аккуратнее, чтобы выводить длинные фразы на автопилоте без ошибок и остановок.";
const TEXT_VALUE_3 = "Heute übe ich schnelles und präzises Tippen, damit ich komplexe Texte flüssig schreiben kann, ohne ständig nach den richtigen Tasten zu suchen.";
const TEXT_VALUE_4 = "function sumArray(arr){ return arr.reduce((total,n)=>total+n,0);}console.log(\"Result:\",sumArray([3,7,12,4,9]));\n";

export const DEFAULT_TEXT_VALUES = Object.freeze([TEXT_VALUE_1, TEXT_VALUE_2, TEXT_VALUE_3, TEXT_VALUE_4]);

export const STORAGE_KEY_VARIANTS = "variants";

/**
 * WPM (Words Per Minute)
 * @type {number}
 */
export const CHARS_PER_WORD = 5;