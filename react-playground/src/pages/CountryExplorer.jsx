import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { countryAPI } from '../services/api';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Loader } from '../components/Loader';
import { FaGlobeAmericas, FaSearch, FaMapMarkedAlt, FaStar, FaRegStar, FaHistory } from 'react-icons/fa';
import toast from 'react-hot-toast';

export const CountryExplorer = () => {
    const [query, setQuery] = useState('');
    const [country, setCountry] = useState(null);
    const [loading, setLoading] = useState(false);

    // Persistent data
    const [history, setHistory] = useState(() => JSON.parse(localStorage.getItem('countryHistory')) || []);
    const [favorites, setFavorites] = useState(() => JSON.parse(localStorage.getItem('favoriteCountries')) || []);

    const debounceTimer = useRef(null);

    useEffect(() => {
        localStorage.setItem('countryHistory', JSON.stringify(history));
        localStorage.setItem('favoriteCountries', JSON.stringify(favorites));
    }, [history, favorites]);

    const searchCountry = async (searchQuery) => {
        if (!searchQuery.trim()) return;

        setLoading(true);
        setCountry(null);
        try {
            const data = await countryAPI.getCountryByName(searchQuery);
            const found = data[0];
            setCountry(found);

            // Add to history
            setHistory(prev => {
                const newHistory = [found.name.common, ...prev.filter(n => n !== found.name.common)].slice(0, 5);
                return newHistory;
            });

        } catch (error) {
            toast.error(error.message.includes('404') ? "Country not found!" : "API Error. Try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const val = e.target.value;
        setQuery(val);

        if (debounceTimer.current) clearTimeout(debounceTimer.current);
        debounceTimer.current = setTimeout(() => {
            if (val.length > 2) searchCountry(val);
        }, 600); // 600ms debounce
    };

    const handleSearchClick = () => {
        if (debounceTimer.current) clearTimeout(debounceTimer.current);
        searchCountry(query);
    };

    const toggleFavorite = () => {
        if (!country) return;
        const name = country.name.common;
        if (favorites.includes(name)) {
            setFavorites(favorites.filter(f => f !== name));
            toast('Removed from favorites', { icon: '💔' });
        } else {
            setFavorites([...favorites, name]);
            toast.success('Added to favorites! ⭐');
        }
    };

    const isFavorite = country && favorites.includes(country.name.common);

    return (
        <Card className="max-w-4xl">
            <div className="text-center mb-6">
                <h2 className="text-2xl font-bold flex items-center justify-center gap-2 mb-2">
                    <FaGlobeAmericas className="text-blue-400" /> Country Explorer
                </h2>
            </div>

            <div className="flex gap-2 mb-6 w-full relative z-10">
                <input
                    type="text"
                    value={query}
                    onChange={handleInputChange}
                    onKeyDown={(e) => e.key === 'Enter' && handleSearchClick()}
                    placeholder="Search a country (e.g. Japan)..."
                    className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500/50 text-white placeholder-white/50 transition-all font-medium"
                />
                <Button onClick={handleSearchClick} className="!px-5 rounded-xl">
                    <FaSearch />
                </Button>
            </div>

            {history.length > 0 && (
                <div className="w-full mb-6 relative z-10 flex flex-wrap items-center gap-2 text-sm">
                    <FaHistory className="text-white/50" />
                    {history.map(h => (
                        <button
                            key={h}
                            onClick={() => { setQuery(h); searchCountry(h); }}
                            className="bg-white/5 hover:bg-white/10 border border-white/10 px-3 py-1 rounded-full transition-colors font-medium text-white/80"
                        >
                            {h}
                        </button>
                    ))}
                </div>
            )}

            <div className="w-full min-h-[300px]">
                {loading ? (
                    <Loader className="w-full h-80 rounded-2xl" />
                ) : country ? (
                    <AnimatePresence mode="wait">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="bg-white/5 border border-white/10 rounded-2xl p-6 relative overflow-hidden"
                        >
                            <button
                                onClick={toggleFavorite}
                                className="absolute top-4 right-4 text-2xl hover:scale-110 transition-transform z-10"
                            >
                                {isFavorite ? <FaStar className="text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.5)]" /> : <FaRegStar className="text-white/30 hover:text-yellow-200" />}
                            </button>

                            <div className="flex flex-col md:flex-row gap-6 items-center md:items-start">
                                {/* Visuals */}
                                <div className="flex flex-col gap-4 items-center md:w-1/3">
                                    <img
                                        src={country.flags.svg || country.flags.png}
                                        alt={`Flag of ${country.name.common}`}
                                        className="w-full max-w-[200px] rounded-lg shadow-lg object-cover border border-white/10"
                                    />
                                    <a
                                        href={country.maps.googleMaps}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="flex items-center gap-2 text-sm font-medium bg-blue-600/20 hover:bg-blue-600/40 text-blue-200 px-4 py-2 rounded-lg border border-blue-500/30 transition-colors w-full justify-center"
                                    >
                                        <FaMapMarkedAlt /> View on Map
                                    </a>
                                </div>

                                {/* Info */}
                                <div className="flex-1 w-full space-y-4">
                                    <div>
                                        <h3 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
                                            {country.name.common}
                                        </h3>
                                        <p className="text-white/60 font-medium">{country.name.official}</p>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4 text-sm bg-black/20 p-4 rounded-xl border border-white/5">
                                        <div>
                                            <span className="block text-white/50 mb-1">Capital</span>
                                            <span className="font-semibold">{country.capital ? country.capital[0] : 'N/A'}</span>
                                        </div>
                                        <div>
                                            <span className="block text-white/50 mb-1">Population</span>
                                            <span className="font-semibold">{country.population.toLocaleString()}</span>
                                        </div>
                                        <div>
                                            <span className="block text-white/50 mb-1">Region</span>
                                            <span className="font-semibold">{country.region}</span>
                                        </div>
                                        <div>
                                            <span className="block text-white/50 mb-1">Subregion</span>
                                            <span className="font-semibold">{country.subregion || 'N/A'}</span>
                                        </div>
                                    </div>

                                    {/* Fun Facts */}
                                    <div className="pt-2 border-t border-white/10">
                                        <h4 className="font-semibold text-blue-300 mb-3 flex items-center gap-2">
                                            ✨ Fun Facts
                                        </h4>
                                        <div className="flex flex-wrap gap-2 text-xs">
                                            <span className="bg-white/10 px-3 py-1.5 rounded-full border border-white/10">
                                                🕒 {country.timezones?.[0]}
                                            </span>
                                            {country.currencies && (
                                                <span className="bg-white/10 px-3 py-1.5 rounded-full border border-white/10">
                                                    💰 {Object.values(country.currencies)[0].name} ({Object.values(country.currencies)[0].symbol})
                                                </span>
                                            )}
                                            {country.languages && (
                                                <span className="bg-white/10 px-3 py-1.5 rounded-full border border-white/10">
                                                    🗣️ {Object.values(country.languages).slice(0, 2).join(', ')}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                ) : (
                    <div className="w-full h-80 flex items-center justify-center border-2 border-dashed border-white/20 rounded-2xl">
                        <span className="text-white/50">Start exploring the globe.</span>
                    </div>
                )}
            </div>
        </Card>
    );
};
