import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext'
import { LanguageContext } from '../context/LanguageContext'

function Content() {
  const { theme } = useContext(ThemeContext);
  const { dictionary } = useContext(LanguageContext);

  const isDark = theme === 'dark';

  return (
    <main className="flex-grow flex flex-col items-center justify-center p-8">
        <div 
            className={`p-10 rounded-xl shadow-2xl w-full max-w-2xl transition-all duration-300 
            ${isDark ? 'bg-gray-700/50 border border-indigo-500' : 'bg-white border border-gray-300'}`}
        >
            <h2 className="text-4xl font-bold text-center mb-4">
                {dictionary.welcome}
            </h2>

            <p className="text-center italic mt-4 opacity-80">
                {dictionary.description}
            </p>
        </div>
    </main>
  );
};

export default Content