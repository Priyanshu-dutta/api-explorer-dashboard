import { motion } from 'framer-motion';

export const Tabs = ({ tabs, activeTab, setActiveTab }) => {
    return (
        <div className="flex flex-wrap justify-center gap-2 my-8 px-4 max-w-4xl mx-auto">
            {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`relative px-4 py-2 md:px-6 md:py-3 rounded-full font-medium text-sm md:text-base transition-colors ${isActive ? 'text-white' : 'text-slate-400 hover:text-indigo-400'}`}
                    >
                        {isActive && (
                            <motion.div
                                layoutId="active-tab"
                                className="absolute inset-0 bg-indigo-600 rounded-full shadow-lg shadow-indigo-500/50"
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            />
                        )}
                        <span className="relative z-10 flex items-center gap-2">
                            <tab.icon className={isActive ? 'text-white' : 'text-slate-400'} />
                            {tab.label}
                        </span>
                    </button>
                );
            })}
        </div>
    );
};
