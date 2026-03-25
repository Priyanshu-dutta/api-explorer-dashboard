export const Loader = ({ className = 'h-32 w-full rounded-2xl' }) => {
    return (
        <div className={`animate-pulse bg-white/20 dark:bg-black/20 backdrop-blur-md ${className}`}></div>
    );
};
