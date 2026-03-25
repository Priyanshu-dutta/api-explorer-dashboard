import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { jokeAPI } from '../services/api';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { FaLaughSquint, FaHeart, FaRegHeart } from 'react-icons/fa';
import toast from 'react-hot-toast';

export const JokeGenerator = () => {
    const [joke, setJoke] = useState(null);
    const [loading, setLoading] = useState(false);
    const [showPunchline, setShowPunchline] = useState(false);
    const [favorites, setFavorites] = useState(() => {
        return JSON.parse(localStorage.getItem('favoriteJokes')) || [];
    });

    useEffect(() => {
        localStorage.setItem('favoriteJokes', JSON.stringify(favorites));
    }, [favorites]);

    const fetchJoke = async () => {
        setLoading(true);
        setShowPunchline(false);
        setJoke(null);
        try {
            const data = await jokeAPI.getRandomJoke();
            setJoke(data);
        } catch (error) {
            toast.error("Failed to fetch joke.");
        } finally {
            setLoading(false);
        }
    };

    const toggleFavorite = () => {
        if (!joke) return;
        const isFav = favorites.some(f => f.id === joke.id);
        if (isFav) {
            setFavorites(favorites.filter(f => f.id !== joke.id));
            toast('Removed from favorites', { icon: '💔' });
        } else {
            setFavorites([...favorites, joke]);
            toast.success('Added to favorites!');
        }
    };

    const isFavorite = joke && favorites.some(f => f.id === joke.id);

    return (
        <Card>
            <div className="text-center mb-6">
                <h2 className="text-2xl font-bold flex items-center justify-center gap-2 mb-2">
                    <FaLaughSquint className="text-amber-400" /> Joke Generator
                </h2>
                <p className="text-slate-300 dark:text-slate-400 text-sm">Have a laugh!</p>
            </div>

            <div className="w-full min-h-[160px] flex flex-col items-center justify-center text-center p-6 bg-white/5 border border-white/10 rounded-2xl mb-6 relative">
                {loading ? (
                    <div className="space-y-3 w-full">
                        <div className="h-4 bg-white/20 animate-pulse rounded w-3/4 mx-auto"></div>
                        <div className="h-4 bg-white/20 animate-pulse rounded w-1/2 mx-auto"></div>
                    </div>
                ) : joke ? (
                    <>
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-lg md:text-xl font-medium mb-4"
                        >
                            {joke.setup}
                        </motion.div>

                        <AnimatePresence mode="wait">
                            {!showPunchline ? (
                                <motion.div
                                    key="reveal-btn"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                >
                                    <Button variant="secondary" onClick={() => setShowPunchline(true)}>
                                        Reveal Punchline
                                    </Button>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="punchline"
                                    initial={{ opacity: 0, scale: 0.8, y: 10 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    className="text-xl md:text-2xl font-bold text-indigo-400 drop-shadow-lg"
                                >
                                    {joke.punchline}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <button
                            onClick={toggleFavorite}
                            className="absolute top-4 right-4 text-xl hover:scale-110 transition-transform"
                        >
                            {isFavorite ? <FaHeart className="text-rose-500" /> : <FaRegHeart className="text-white/50 hover:text-rose-400" />}
                        </button>
                    </>
                ) : (
                    <span className="text-white/50">Click below to generate a joke.</span>
                )}
            </div>

            <div className="w-full">
                <Button onClick={fetchJoke} className="w-full" disabled={loading}>
                    {joke ? 'Next Joke' : 'Get Joke'}
                </Button>
            </div>
        </Card>
    );
};
