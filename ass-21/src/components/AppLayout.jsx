import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { Header, Content, Footer } from './componentsExport'

function AppLayout() {
    const { theme } = useContext(ThemeContext);
    const isDark = theme === 'dark';

    const appClasses = isDark
        ? 'bg-gray-900 text-white'
        : 'bg-white text-gray-900';

    return (
        <div className={`w-screen min-h-screen flex flex-col font-sans transition-colors ${appClasses}`}>
            <Header />
            <Content />
            <Footer />
        </div>
    );
};

export default AppLayout