import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext'
import { LanguageContext } from '../context/LanguageContext'

function Footer() {
  const { theme } = useContext(ThemeContext);
  const { language, dictionary } = useContext(LanguageContext);

  const isDark = theme === 'dark';

  return (
    <footer 
        className={`p-4 border-t transition-colors text-sm 
      ${isDark ? 'bg-gray-800/80 border-gray-700' : 'bg-gray-100/80 border-gray-200'}
      text-center`}
    >
        <div className="max-w-4xl mx-auto flex justify-around">
            <p>
                <span className="font-semibold">{dictionary.footerTheme}</span> 
                <span className="font-mono ml-2 p-1 rounded bg-indigo-500 text-white">
                    {theme.toUpperCase()}
                </span>
            </p>
            <p>
                <span className="font-semibold">{dictionary.footerLang}</span> 
                <span className="font-mono ml-2 p-1 rounded bg-indigo-500 text-white">
                    {language.toUpperCase()}
                </span>
            </p>
        </div>
    </footer>
  );
};

export default Footer