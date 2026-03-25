import { useTheme } from '../context/ThemeContext';
import { MdDarkMode, MdLightMode } from 'react-icons/md';
import { FaCode } from 'react-icons/fa';
import { motion } from 'framer-motion';

export const Navbar = () => {
    const { isDarkMode, toggleTheme } = useTheme();

    return (
        <nav className="glass-panel mx-4 mt-4 p-4 flex justify-between items-center sm:mx-auto max-w-6xl">
            <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="flex items-center gap-2 text-xl md:text-2xl font-bold"
            >
                <FaCode className="text-indigo-500" />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-500">
                    API Playground
                </span>
            </motion.div>
            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={toggleTheme}
                className="p-2 rounded-full bg-white/10 border border-white/20 hover:bg-white/20 transition-colors shadow-lg"
            >
                {isDarkMode ? <MdLightMode size={24} className="text-yellow-400" /> : <MdDarkMode size={24} className="text-slate-800" />}
            </motion.button>
        </nav>
    );
};
