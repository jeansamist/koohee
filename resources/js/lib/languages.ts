/** Languages a user can speak or understand. `value` is the BCP 47 tag the API stores. */
const languages = [
    { value: 'ar', label: 'Arabic', nativeName: 'العربية' },
    { value: 'bn', label: 'Bengali', nativeName: 'বাংলা' },
    { value: 'zh', label: 'Chinese (Mandarin)', nativeName: '中文' },
    { value: 'nl', label: 'Dutch', nativeName: 'Nederlands' },
    { value: 'en', label: 'English', nativeName: 'English' },
    { value: 'fr', label: 'French', nativeName: 'Français' },
    { value: 'de', label: 'German', nativeName: 'Deutsch' },
    { value: 'el', label: 'Greek', nativeName: 'Ελληνικά' },
    { value: 'ha', label: 'Hausa', nativeName: 'Hausa' },
    { value: 'he', label: 'Hebrew', nativeName: 'עברית' },
    { value: 'hi', label: 'Hindi', nativeName: 'हिन्दी' },
    { value: 'id', label: 'Indonesian', nativeName: 'Bahasa Indonesia' },
    { value: 'ig', label: 'Igbo', nativeName: 'Igbo' },
    { value: 'it', label: 'Italian', nativeName: 'Italiano' },
    { value: 'ja', label: 'Japanese', nativeName: '日本語' },
    { value: 'ko', label: 'Korean', nativeName: '한국어' },
    { value: 'ms', label: 'Malay', nativeName: 'Bahasa Melayu' },
    { value: 'fa', label: 'Persian', nativeName: 'فارسی' },
    { value: 'pl', label: 'Polish', nativeName: 'Polski' },
    { value: 'pt', label: 'Portuguese', nativeName: 'Português' },
    { value: 'ru', label: 'Russian', nativeName: 'Русский' },
    { value: 'es', label: 'Spanish', nativeName: 'Español' },
    { value: 'sw', label: 'Swahili', nativeName: 'Kiswahili' },
    { value: 'sv', label: 'Swedish', nativeName: 'Svenska' },
    { value: 'th', label: 'Thai', nativeName: 'ไทย' },
    { value: 'tr', label: 'Turkish', nativeName: 'Türkçe' },
    { value: 'uk', label: 'Ukrainian', nativeName: 'Українська' },
    { value: 'ur', label: 'Urdu', nativeName: 'اردو' },
    { value: 'vi', label: 'Vietnamese', nativeName: 'Tiếng Việt' },
    { value: 'wo', label: 'Wolof', nativeName: 'Wolof' },
    { value: 'yo', label: 'Yoruba', nativeName: 'Yorùbá' },
    { value: 'zu', label: 'Zulu', nativeName: 'isiZulu' },
] as const;

type Language = (typeof languages)[number];

const languageOptions = languages.map((language) => ({
    value: language.value,
    label: language.label,
    description: language.nativeName === language.label ? undefined : language.nativeName,
}));

const languageName = (value: string | undefined) => languages.find((language) => language.value === value)?.label;

export { languageName, languageOptions, languages };
export type { Language };
