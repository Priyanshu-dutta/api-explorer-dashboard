import { motion } from 'framer-motion';

export const Card = ({ children, className = '', delay = 0 }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay, ease: "easeOut" }}
            className={`glass-panel p-6 sm:p-8 w-full max-w-2xl mx-auto flex flex-col items-center justify-center transition-all hover:shadow-[0_0_25px_rgba(255,255,255,0.1)] ${className}`}
        >
            {children}
        </motion.div>
    );
};
