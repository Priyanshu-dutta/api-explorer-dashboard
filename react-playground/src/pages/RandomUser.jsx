import { useState } from 'react';
import { motion } from 'framer-motion';
import { userAPI } from '../services/api';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Loader } from '../components/Loader';
import { FaUserCircle, FaEnvelope, FaMapMarkerAlt, FaBirthdayCake, FaPhone } from 'react-icons/fa';
import toast from 'react-hot-toast';

export const RandomUser = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);
    const [isFlipped, setIsFlipped] = useState(false);

    const fetchUser = async () => {
        setLoading(true);
        setIsFlipped(false);
        try {
            const data = await userAPI.getRandomUser();
            setUser(data);
        } catch (error) {
            toast.error("Failed to fetch user.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card className="perspective-1000">
            <div className="text-center mb-6">
                <h2 className="text-2xl font-bold flex items-center justify-center gap-2 mb-2">
                    <FaUserCircle className="text-emerald-400" /> Random User
                </h2>
            </div>

            <div className="w-full flex justify-center mb-8 relative" style={{ perspective: 1000 }}>
                {loading ? (
                    <Loader className="w-64 h-80 rounded-2xl" />
                ) : user ? (
                    <motion.div
                        className="w-64 h-80 relative cursor-pointer"
                        animate={{ rotateY: isFlipped ? 180 : 0 }}
                        transition={{ type: "spring", stiffness: 200, damping: 20 }}
                        style={{ transformStyle: "preserve-3d" }}
                        onClick={() => setIsFlipped(!isFlipped)}
                    >
                        {/* Front of Card */}
                        <div className="absolute inset-0 backface-hidden bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-xl flex flex-col items-center justify-center p-6 text-center">
                            <img
                                src={user.picture.large}
                                alt="Profile"
                                className="w-32 h-32 rounded-full border-4 border-emerald-400 shadow-lg object-cover mb-4"
                            />
                            <h3 className="text-xl font-bold">{`${user.name.first} ${user.name.last}`}</h3>
                            <p className="text-emerald-300 text-sm mt-1 flex items-center gap-1">
                                <FaMapMarkerAlt /> {user.location.country}
                            </p>
                            <div className="absolute bottom-4 text-xs text-white/40">Tap to flip</div>
                        </div>

                        {/* Back of Card */}
                        <div
                            className="absolute inset-0 backface-hidden bg-white/20 backdrop-blur-xl rounded-2xl border border-emerald-400/30 shadow-xl flex flex-col justify-center p-6 text-sm gap-4"
                            style={{ transform: "rotateY(180deg)" }}
                        >
                            <h3 className="text-lg font-bold border-b border-white/20 pb-2 mb-2 text-center">
                                User Details
                            </h3>
                            <div className="flex items-center gap-3">
                                <FaEnvelope className="text-emerald-400 shrink-0" />
                                <span className="truncate">{user.email}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <FaBirthdayCake className="text-emerald-400 shrink-0" />
                                <span>{user.dob.age} years old</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <FaPhone className="text-emerald-400 shrink-0" />
                                <span>{user.phone}</span>
                            </div>
                            <div className="absolute bottom-4 left-0 w-full text-center text-xs text-white/40">Tap to flip</div>
                        </div>
                    </motion.div>
                ) : (
                    <div className="w-64 h-80 border-2 border-dashed border-white/20 rounded-2xl flex items-center justify-center">
                        <span className="text-white/50">No user generated.</span>
                    </div>
                )}
            </div>

            <Button onClick={fetchUser} className="w-full" variant="success" disabled={loading}>
                Get Random User
            </Button>
        </Card>
    );
};
