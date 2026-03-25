import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { dogAPI } from '../services/api';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Loader } from '../components/Loader';
import { FaDog, FaCopy } from 'react-icons/fa';
import toast from 'react-hot-toast';

export const DogFinder = () => {
    const [dogUrl, setDogUrl] = useState(null);
    const [breed, setBreed] = useState('');
    const [loading, setLoading] = useState(false);

    const extractBreed = (url) => {
        try {
            const parts = url.split('/');
            const breedPart = parts[4];
            if (!breedPart) return 'Unknown Breed';
            return breedPart.split('-').reverse()
                .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                .join(' ');
        } catch {
            return 'Unknown Breed';
        }
    };

    const fetchDog = async () => {
        setLoading(true);
        setDogUrl(null);
        try {
            const data = await dogAPI.getRandomDog();
            setDogUrl(data.message);
            setBreed(extractBreed(data.message));
        } catch (error) {
            toast.error("Failed to fetch dog.");
        } finally {
            setLoading(false);
        }
    };

    const copyUrl = () => {
        if (dogUrl) {
            navigator.clipboard.writeText(dogUrl);
            toast.success("Image URL Copied!");
        }
    };

    return (
        <Card>
            <div className="text-center mb-6">
                <h2 className="text-2xl font-bold flex items-center justify-center gap-2 mb-2">
                    <FaDog className="text-indigo-400" /> Dog Finder
                </h2>
                <p className="text-slate-300 dark:text-slate-400 text-sm">Discover random dogs around the world!</p>
            </div>

            <div className="w-full mb-6">
                {loading ? (
                    <Loader className="h-64 md:h-80 w-full rounded-2xl" />
                ) : dogUrl ? (
                    <AnimatePresence>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="relative w-full h-64 md:h-80 rounded-2xl overflow-hidden group shadow-lg"
                        >
                            <motion.img
                                src={dogUrl}
                                alt={breed}
                                className="w-full h-full object-cover"
                                whileHover={{ scale: 1.05 }}
                                transition={{ duration: 0.3 }}
                            />
                            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20 whitespace-nowrap shadow-lg">
                                <span className="font-medium text-white tracking-wide">{breed}</span>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                ) : (
                    <div className="h-64 flex items-center justify-center border-2 border-dashed border-white/20 rounded-2xl">
                        <span className="text-white/50">No dog fetched yet.</span>
                    </div>
                )}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full">
                <Button onClick={fetchDog} className="flex-1" disabled={loading}>
                    {loading ? 'Fetching...' : 'Get Random Dog'}
                </Button>
                {dogUrl && (
                    <Button variant="secondary" onClick={copyUrl} Icon={FaCopy}>
                        Copy URL
                    </Button>
                )}
            </div>
        </Card>
    );
};
