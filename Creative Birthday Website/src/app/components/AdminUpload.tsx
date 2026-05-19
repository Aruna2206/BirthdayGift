import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Upload, Image as ImageIcon, CheckCircle, AlertCircle, Star, Heart, CloudUpload, X, Gift, Sparkles } from 'lucide-react';
import { uploadImage, bulkUploadImages } from '../../services/api';

interface AdminUploadProps {
  token: string;
  onLogout: () => void;
}

export function AdminUpload({ token, onLogout }: AdminUploadProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [page, setPage] = useState('gallery');
  const [category, setCategory] = useState('');
  const [isFavorite, setIsFavorite] = useState(false);
  const [isSpecial, setIsSpecial] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [status, setStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (files.length === 0) return;
    if (files.length === 1 && !title) return;

    setStatus('uploading');
    setErrorMessage('');

    try {
      if (files.length > 1) {
        const formData = new FormData();
        formData.append('title', title);
        formData.append('description', description);
        formData.append('page', page);
        if (category) formData.append('category', category);
        formData.append('is_favorite', String(isFavorite));
        formData.append('is_special', String(isSpecial));
        
        files.forEach(file => {
          formData.append('files', file);
        });
        await bulkUploadImages(formData, token);
      } else {
        const formData = new FormData();
        formData.append('title', title);
        if (description) formData.append('description', description);
        formData.append('page', page);
        if (category) formData.append('category', category);
        formData.append('is_favorite', String(isFavorite));
        formData.append('is_special', String(isSpecial));
        formData.append('file', files[0]);
        await uploadImage(formData, token);
      }

      setStatus('success');
      setTitle('');
      setDescription('');
      setCategory('');
      setIsFavorite(false);
      setIsSpecial(false);
      setFiles([]);
      if (fileInputRef.current) fileInputRef.current.value = '';
      
      setTimeout(() => setStatus('idle'), 3000);
    } catch (err: any) {
      console.error(err);
      if (err.message === 'Unauthorized') {
        onLogout();
        return;
      }
      setStatus('error');
      setErrorMessage(`Failed to upload. Please try again.`);
    }
  };

  return (
    <div className="min-h-screen bg-[#fff5f7] flex flex-col items-center justify-center font-sans p-4">
      <div className="w-full max-w-4xl bg-white rounded-[2.5rem] shadow-xl border border-rose-100 p-8 md:p-12 relative overflow-hidden">
        {/* Simple Top Bar */}
        <div className="flex justify-between items-center mb-10 pb-6 border-b border-rose-50">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
              <CloudUpload className="text-[#ff3b6b]" size={32} />
              Memory Manager
            </h1>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#ff3b6b] mt-2 opacity-80">Uploading Beauty</p>
          </div>
          <button 
             onClick={onLogout} 
             className="px-4 py-2 rounded-xl bg-rose-50 text-[#ff3b6b] hover:bg-rose-100 transition-all flex items-center gap-2 font-bold text-xs uppercase tracking-wider"
          >
             <X size={14} /> Exit
          </button>
        </div>

        <form onSubmit={handleUpload} className="space-y-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-rose-400 ml-4">
                {files.length > 1 ? 'Common Title' : 'Memory Title *'}
              </label>
              <input 
                type="text" 
                required={files.length === 1}
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="Memory name..."
                className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-rose-200 focus:bg-white focus:outline-none transition-all font-bold text-gray-700" 
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-rose-400 ml-4">Target Display</label>
              <select 
                value={page}
                onChange={e => setPage(e.target.value)}
                className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-rose-200 focus:bg-white focus:outline-none transition-all font-bold text-gray-700 appearance-none"
              >
                <option value="gallery">Gallery Only</option>
                <option value="home">Home Featured</option>
                <option value="timeline">Timeline History</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-rose-400 ml-4">The Story Behind</label>
            <textarea 
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Tell the story..."
              className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-rose-200 focus:bg-white focus:outline-none transition-all font-medium text-gray-700 min-h-[100px] resize-none" 
            />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
             <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-widest text-rose-400 ml-4 block">Classify As</label>
                <div className="flex flex-col gap-2">
                    {[
                      { id: 'Gifted from Him', icon: Gift, label: 'Gifted From Him' },
                      { id: 'Make my day', icon: Sparkles, label: 'Make My Day' },
                      { id: 'Good Memories of my life', icon: ImageIcon, label: 'Shared Memories' }
                    ].map(opt => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setCategory(category === opt.id ? '' : opt.id)}
                          className={`flex items-center gap-3 px-5 py-3 rounded-xl border-2 transition-all font-bold text-xs ${
                            category === opt.id 
                            ? 'bg-[#ff3b6b] border-[#ff3b6b] text-white' 
                            : 'bg-white border-rose-50 text-gray-400 hover:border-rose-100'
                          }`}
                        >
                          <opt.icon size={16} />
                          {opt.label}
                        </button>
                    ))}
                </div>
             </div>

             <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-widest text-rose-400 ml-4 block">Attributes</label>
                <div className="flex flex-col gap-2">
                   <button
                        type="button"
                        onClick={() => setIsFavorite(!isFavorite)}
                        className={`flex items-center gap-3 px-5 py-3 rounded-xl border-2 transition-all font-bold text-xs ${
                        isFavorite 
                            ? 'bg-pink-50 border-pink-200 text-[#ff3b6b]' 
                            : 'bg-white border-rose-50 text-gray-300 hover:border-rose-100'
                        }`}
                    >
                        <Heart size={16} fill={isFavorite ? "currentColor" : "none"} />
                        Favorite Memory
                    </button>
                    <button
                        type="button"
                        onClick={() => setIsSpecial(!isSpecial)}
                        className={`flex items-center gap-3 px-5 py-3 rounded-xl border-2 transition-all font-bold text-xs ${
                        isSpecial 
                            ? 'bg-amber-50 border-amber-200 text-amber-600' 
                            : 'bg-white border-rose-50 text-gray-300 hover:border-rose-100'
                        }`}
                    >
                        <Star size={16} fill={isSpecial ? "currentColor" : "none"} />
                        Special Highlight
                    </button>
                </div>
             </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-rose-400 ml-4">Upload Photos</label>
            <input 
                type="file" ref={fileInputRef} required multiple accept="image/*"
                onChange={e => setFiles(Array.from(e.target.files || []))}
                className="hidden" id="file-upload"
            />
            <label 
              htmlFor="file-upload" 
              className="cursor-pointer border-2 border-dashed border-rose-200 rounded-2xl p-6 flex flex-col items-center justify-center bg-rose-50/20 hover:bg-rose-50/50 transition-all"
            >
              <CloudUpload size={24} className="text-[#ff3b6b] mb-2" />
              <span className="text-gray-500 font-bold text-xs uppercase tracking-wider">
                {files.length > 0 ? `${files.length} Files Selected` : 'Click to select photos'}
              </span>
            </label>
          </div>

          <AnimatePresence>
            {status === 'success' && (
               <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-emerald-600 bg-emerald-50 p-4 rounded-xl flex items-center justify-center gap-3 font-bold border border-emerald-100 text-sm"
                >
                 <CheckCircle size={20} /> Upload Successful!
               </motion.div>
            )}
            {status === 'error' && (
               <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-rose-600 bg-rose-50 p-4 rounded-xl flex items-center justify-center gap-3 font-bold border border-rose-100 text-sm"
                >
                 <AlertCircle size={20} /> {errorMessage}
               </motion.div>
            )}
          </AnimatePresence>

          <motion.button
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={status === 'uploading' || files.length === 0 || (files.length === 1 && !title)}
            className="w-full bg-[#ff3b6b] text-white font-bold uppercase text-xs tracking-widest py-5 rounded-2xl shadow-lg disabled:opacity-50 transition-all"
          >
            {status === 'uploading' ? 'Uploading...' : 'Upload Memory'}
          </motion.button>
        </form>
      </div>
    </div>
  );
}
