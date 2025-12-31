import { useLocale } from '../locales';

function LanguageSwitcher() {
  const { locale, setLocale } = useLocale();

  return (
    <div className="flex gap-1 rounded-lg bg-gray-100 p-1 dark:bg-gray-800">
      <button
        onClick={() => setLocale('en')}
        className={`rounded-md px-3 py-1 text-sm font-medium transition ${
          locale === 'en'
            ? 'bg-white text-gray-900 shadow-sm dark:bg-gray-700 dark:text-white'
            : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200'
        }`}
      >
        EN
      </button>
      <button
        onClick={() => setLocale('pl')}
        className={`rounded-md px-3 py-1 text-sm font-medium transition ${
          locale === 'pl'
            ? 'bg-white text-gray-900 shadow-sm dark:bg-gray-700 dark:text-white'
            : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200'
        }`}
      >
        PL
      </button>
    </div>
  );
}

export default LanguageSwitcher;
