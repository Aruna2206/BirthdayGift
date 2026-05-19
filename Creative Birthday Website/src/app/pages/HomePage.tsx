import { motion } from 'motion/react';
import { Heart, Sparkles, Cake, Calendar, PartyPopper, Camera, Star, Music, Image as ImageIcon, Crown, Zap, Gift } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

import { useState, useEffect } from 'react';

import { fetchImagesByPage, Photo } from '../../services/api';
import { API_BASE_URL } from '../../services/config';

export function HomePage() {
    const [images, setImages] = useState<Photo[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch all images for various categories
        fetchImagesByPage('all')
            .then((data: Photo[]) => {
                setImages(data || []);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to load home images", err);
                setLoading(false);
            });
    }, []);

    const categories = [
        {
            id: 'gifted',
            title: 'Gifted from Him',
            filter: (p: Photo) => p.category === 'Gifted from Him',
            color: 'from-[#ff5e95] to-[#ff3b6b]',
            icon: PartyPopper
        },
        {
            id: 'make_day',
            title: 'Make my day',
            filter: (p: Photo) => p.category === 'Make my day',
            color: 'from-[#ff7eb3] to-[#ff5e95]',
            icon: Sparkles
        },
        {
            id: 'memories',
            title: 'Good Memories of my life',
            filter: (p: Photo) => p.category === 'Good Memories of my life',
            color: 'from-[#ff3b6b] to-[#ff1a55]',
            icon: Heart
        },
       
        {
            id: 'justtry',
            title: 'Just Try',
            filter: (p: Photo) => p.category === 'justtry' || p.title.toLowerCase().includes('justtry'),
            color: 'from-[#ff1a55] to-[#d61848]',
            icon: Zap
        },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#ff7eb3] via-[#ff75a4] to-[#ffb6d9] relative overflow-hidden">
            {/* Background Animated Elements */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
                {[...Array(60)].map((_, i) => {
                    const isGift = i % 2 === 0;
                    return (
                        <motion.div
                            key={`anim-${i}`}
                            className="absolute text-white/30"
                            initial={{ x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000), y: typeof window !== 'undefined' ? window.innerHeight + 100 : 1000, rotate: 0 }}
                            animate={{
                                y: -150,
                                x: `calc(${Math.random() * 100}vw + ${Math.sin(i) * 100}px)`,
                                rotate: [0, 180, 360],
                            }}
                            transition={{ duration: Math.random() * 15 + 10, repeat: Infinity, ease: "linear", delay: Math.random() * 15 }}
                        >
                            {isGift ? <Gift size={Math.random() * 20 + 10} fill="currentColor" /> : <Heart size={Math.random() * 20 + 10} fill="currentColor" />}
                        </motion.div>
                    )
                })}
                {/* Giant glowing background heart */}
                <motion.div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-20 z-0"
                    animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                >
                    <Heart size={800} fill="currentColor" className="text-white blur-sm" />
                </motion.div>
            </div>

            <div className="container mx-auto px-4 lg:px-8 relative z-10">
                {/* Hero Section */}
                <div className="flex flex-col items-center justify-center text-center mb-24 relative pt-28 md:pt-40">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-10 relative"
                    >
                        <motion.div
                            animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity }}
                            className="inline-block mb-6"
                        >
                            <PartyPopper className="text-white drop-shadow-md" size={64} />
                        </motion.div>

                        <div className="relative inline-block">
                            <motion.div
                                animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
                                transition={{ duration: 3, repeat: Infinity }}
                                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0"
                            >
                                <Heart size={280} fill="white" className="text-white opacity-20 blur-sm" />
                            </motion.div>
                            <motion.h2 
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-5xl md:text-7xl font-bold mb-6 text-white leading-tight drop-shadow-md relative z-10"
                            >
                                Happy Birthday Mama! 🎉
                            </motion.h2>
                        </div>

                        <motion.p className="text-2xl md:text-3xl text-white/90 font-medium italic">
                            "Every memory with you is a gift..."
                        </motion.p>
                    </motion.div>
                    
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                        className="flex flex-wrap justify-center items-center gap-8"
                    >
                        <motion.button 
                            whileHover={{ scale: 1.05, translateY: -5 }}
                            whileTap={{ scale: 0.95 }}
                            className="group flex items-center gap-4 bg-gradient-to-r from-[#ff3b6b] to-[#ff1a55] text-white px-10 py-5 rounded-full shadow-[0_10px_20px_rgba(255,59,107,0.3)] hover:shadow-[0_15px_30px_rgba(255,59,107,0.4)] font-bold text-xl transition-all"
                        >
                            <Cake size={32} className="group-hover:rotate-12 transition-transform" />
                            <div className="flex flex-col items-start">
                                <span className="leading-none">April 6th</span>
                                <span className="text-[10px] opacity-80 uppercase tracking-widest mt-1">Birthday Event</span>
                            </div>
                        </motion.button>
                        
                        <motion.button 
                            whileHover={{ scale: 1.05, translateY: -5 }}
                            whileTap={{ scale: 0.95 }}
                            className="group flex items-center gap-4 bg-white text-[#ff3b6b] border-2 border-[#ff3b6b] px-10 py-5 rounded-full shadow-lg hover:shadow-xl font-bold text-xl transition-all"
                        >
                            <Heart size={32} fill="currentColor" className="group-hover:scale-110 transition-transform" />
                            <div className="flex flex-col items-start">
                                <span className="leading-none">Forever Together</span>
                                <span className="text-[10px] opacity-80 uppercase tracking-widest mt-1">Our Love Story</span>
                            </div>
                        </motion.button>
                    </motion.div>
                </div>
     <div className="mb-16">
                   

                    {loading ? (
                        <div className="flex justify-center p-20">
                            <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}>
                                <Heart className="text-pink-400" size={64} />
                            </motion.div>
                        </div>
                    ) : (
                        <div className="grid md:grid-cols-2 gap-10">
                            {categories.map((category, idx) => {
                                const categoryImages = images.filter(category.filter);

                                if (categoryImages.length === 0) return null;

                                return (
                                    <motion.div
                                        key={category.id}
                                        initial={{ opacity: 0, y: 30 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: idx * 0.15, duration: 0.6 }}
                                        className="bg-white/70 backdrop-blur-xl border border-white/50 rounded-3xl shadow-xl overflow-hidden group"
                                    >
                                        <div className={`bg-gradient-to-br ${category.color} p-6 text-white flex justify-between items-center`}>
                                            <div>
                                                <h4 className="text-2xl font-bold mb-1 flex items-center gap-2">
                                                    <category.icon size={24} />
                                                    {category.title}
                                                </h4>
                                                <p className="text-sm opacity-90">{categoryImages.length} moments</p>
                                            </div>
                                            <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 2 }}>
                                                <Star size={24} fill="currentColor" />
                                            </motion.div>
                                        </div>

                                        <div className="grid grid-cols-4 gap-2 p-2 bg-gray-50/50">
                                            {categoryImages.slice(0, 8).map((img, i) => (
                                                <div key={img.id} className="aspect-square relative overflow-hidden rounded-xl shadow-sm border border-white/50">
                                                    <ImageWithFallback
                                                        src={`${API_BASE_URL}${img.url}`}
                                                        alt={img.title}
                                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                                    />
                                                    <div className="absolute inset-0 bg-gradient-to-t from-pink-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                                </div>
                                            ))}
                                            {/* Placeholder and padding if fewer than 8 images */}
                                            {categoryImages.length < 4 && [...Array(4 - categoryImages.length)].map((_, i) => (
                                                <div key={`empty-${i}`} className="aspect-square bg-pink-100/50 rounded-xl flex items-center justify-center border border-dashed border-pink-200">
                                                    <ImageIcon className="text-pink-200" size={24} />
                                                </div>
                                            ))}
                                        </div>

                                        <div className="p-4 bg-white/50 flex justify-center">
                                            <p className="text-pink-600 font-bold text-sm tracking-widest uppercase">✨ Pure Happiness ✨</p>
                                        </div>
                                    </motion.div>
                                );
                            })}

                            {/* More moments section */}
                            {images.filter(p => !p.category && !p.is_favorite).length > 0 && (
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="bg-white/70 backdrop-blur-xl border border-white/50 rounded-3xl shadow-xl overflow-hidden group md:col-span-2"
                                >
                                    <div className="bg-gradient-to-r from-[#ff3b6b] to-[#ff1a55] p-6 text-white">
                                        <h4 className="text-2xl font-bold flex items-center gap-2">
                                            <ImageIcon size={24} />
                                            More Beautiful Moments
                                        </h4>
                                    </div>
                                    <div className="grid grid-cols-4 md:grid-cols-8 gap-2 p-4">
                                        {images.filter(p => !p.category && !p.is_favorite).slice(0, 16).map(img => (
                                            <div key={img.id} className="aspect-square rounded-lg overflow-hidden border border-white/50">
                                                <ImageWithFallback src={`${API_BASE_URL}${img.url}`} className="w-full h-full object-cover" />
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            )}
                        </div>
                    )}
                </div>
                
                {/* Single Large Featured Love Card */}
                <div className="max-w-4xl mx-auto mb-24">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="bg-white/95 backdrop-blur-2xl p-12 md:p-20 rounded-[3rem] shadow-[0_30px_100px_rgba(255,59,107,0.15)] border border-rose-100 relative overflow-hidden group text-center"
                    >
                        {/* Decorative background blobs */}
                        <div className="absolute -top-24 -left-24 w-64 h-64 bg-rose-100 rounded-full blur-3xl opacity-60 group-hover:scale-125 transition-transform duration-1000" />
                        <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-pink-100 rounded-full blur-3xl opacity-60 group-hover:scale-125 transition-transform duration-1000" />
                        
                        <div className="relative z-10">
                            <motion.div 
                                animate={{ rotate: [0, 10, -10, 0] }} 
                                transition={{ repeat: Infinity, duration: 3 }}
                                className="inline-block mb-8"
                            >
                                <Sparkles size={48} className="text-[#ff3b6b]" />
                            </motion.div>
                            
                            <h3 className="text-4xl md:text-5xl font-bold text-[#ff3b6b] mb-12 tracking-tight">Our Journey</h3>
                            
                            <div className="space-y-8 text-lg md:text-xl text-gray-700 leading-relaxed font-medium italic">
                                <p>For these  years...<br/>there is no pain I didn't face for you...<br/>no struggle I didn't go through...<br/>but even for a second... I never thought of leaving you 💖</p>
                                
                                <p>Even if life ever pushes me away from you...<br/>I know I will still find my way back to you... again and again...<br/>because my heart will never choose anyone else but you 😇</p>
                                
                                <p>And you... the way you love me... the way you take care of me...<br/>sometimes it makes me feel like I don't even deserve this kind of love 🥺</p>
                                
                                <p>You didn't just love me... you made me your whole world... your life... ❤️</p>
                                
                                <p>If anything ever happens to me... I know you won't be able to bear it...<br/>that's how deeply, truly, and purely you love me 🥹</p>
                                
                                <p>All these years... we never chose hate... even in our worst moments...<br/>we only held on to love... to each other...<br/>and that's why we're still here today 😌</p>
                                
                                <p>The risks I took for you... and the risks you took for me...<br/>those are not just actions... they are proofs of how much we mean to each other 💖</p>
                                
                                <p>What we have is not just love...<br/>it's something rare... something real... something unbreakable...</p>
                                
                                <p>And no matter how hard life gets... no matter what comes in between us...<br/>I will always choose you... in every life, in every situation... again and again 💖</p>
                                
                                <p className="text-2xl md:text-3xl font-bold text-[#ff3b6b] pt-6">I love you... more than my words, more than my tears...<br/>more than anything in this world 💋</p>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Special Highlights Section */}
           
            </div>
        </div>
    );
}