import { useContext } from 'react';
// Assuming you break the contexts into files:
import { ThemeContext } from '../context/ThemeContext'; 
// We need to import BOTH the context and the static DICTIONARY object
import { LanguageContext, DICTIONARY } from '../context/LanguageContext'; 

function Header() {
    // 1. Theme Context (Correct)
    const { theme, toggleTheme } = useContext(ThemeContext);
    
    // 2. Language Context (FIXED: access 'dictionary', not 'DICTIONARY')
    const { language, toggleLanguage, dictionary } = useContext(LanguageContext);

    const isDark = theme === 'dark';

    const buttonStyle = isDark
        ? "bg-indigo-600 hover:bg-indigo-700 text-white"
        : "bg-gray-200 hover:bg-gray-300 text-gray-800";
    
    // 3. FIX: Construct the button text using the imported static DICTIONARY
    // This allows us to show the *next* language's code (ID or EN).
    const langButtonText = language === 'en' 
        ? DICTIONARY.id.langButton 
        : DICTIONARY.en.langButton;
    
    return (
        <header 
            className={`p-4 shadow-md flex justify-between items-center transition-colors ${isDark ? 'bg-gray-800 text-white' : 'bg-gray-100 text-gray-900'}`}
        >
            <h1 className="text-2xl font-extrabold tracking-tight">
                {dictionary.title} {/* Use the current language's dictionary object */}
            </h1>

            <div className="flex space-x-3">
                <button
                    onClick={toggleTheme}
                    className={`py-2 px-4 rounded-lg font-medium transition duration-150 ease-in-out ${buttonStyle}`}
                >
                    {dictionary.themeButton} ({isDark ? 'Light' : 'Dark'})
                </button>

                <button
                    onClick={toggleLanguage}
                    className={`py-2 px-4 rounded-lg font-medium transition duration-150 ease-in-out ${buttonStyle}`}
                >
                    {langButtonText}
                </button>
            </div>
        </header>
    );
};

export default Header;
