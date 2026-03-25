import { motion } from 'framer-motion';

export const Button = ({ children, onClick, variant = 'primary', className = '', Icon, disabled = false }) => {
    const baseStyles = "px-6 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-transparent";

    const variants = {
        primary: "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/30 focus:ring-indigo-400 border border-indigo-400/20",
        secondary: "bg-white/10 hover:bg-white/20 text-white border border-white/20 dark:text-white dark:border-white/20 !text-slate-800 dark:!text-white",
        danger: "bg-rose-600 hover:bg-rose-500 text-white shadow-lg shadow-rose-500/30",
        success: "bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-500/30"
    };

    // Adjust secondary variant text colors based on context implicitly via !important tags mapped for Theme changes

    return (
        <motion.button
            whileHover={{ scale: disabled ? 1 : 1.03 }}
            whileTap={{ scale: disabled ? 1 : 0.97 }}
            onClick={onClick}
            disabled={disabled}
            className={`${baseStyles} ${variants[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
        >
            {Icon && <Icon className="text-lg" />}
            {children}
        </motion.button>
    );
};
