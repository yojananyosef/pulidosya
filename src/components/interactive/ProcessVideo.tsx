import { useState } from 'preact/hooks';
import { X } from 'lucide-preact';
interface Props {
  videoSrc: string;
  thumbnailSrc?: string;
}

export default function ProcessVideo({ videoSrc, thumbnailSrc }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsOpen(true);
  };

  const handleClose = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsOpen(false);
  };

  return (
    <>
      <button 
        type="button"
        className="w-full relative aspect-video bg-carbon rounded-sm overflow-hidden border border-white/10 shadow-2xl cursor-pointer group block"
        onClick={handleOpen}
      >
        {/* Thumbnail / Placeholder */}
        <div className="absolute inset-0 bg-gradient-to-t from-carbon/80 to-transparent z-10"></div>
        {thumbnailSrc && (
          <img 
            src={thumbnailSrc} 
            alt="Video Thumbnail"
            className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
          />
        )}
        
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <div className="text-center">
            <div className="w-16 h-16 bg-sport-red rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse group-hover:scale-110 transition-transform">
              <svg className="w-8 h-8 text-white translate-x-1" fill="currentColor" viewBox="0 0 20 20">
                <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.333-5.89a1.5 1.5 0 000-2.538L6.3 2.841z" />
              </svg>
            </div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-white">Ver proceso en video</p>
          </div>
        </div>
      </button>

      {/* Video Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-carbon/95 backdrop-blur-md">
          <div className="relative w-full max-w-5xl aspect-video bg-black shadow-2xl rounded-sm overflow-hidden">
            <button 
              type="button"
              onClick={handleClose}
              className="absolute top-4 right-4 z-[110] text-white/50 hover:text-white transition-colors bg-black/50 p-2 rounded-full"
            >
              <X size={24} />
            </button>
            
            <video 
              src={videoSrc} 
              className="w-full h-full"
              controls
              autoPlay
            >
              Tu navegador no soporta el tag de video.
            </video>
          </div>
          
          {/* Backdrop click to close */}
          <div 
            className="absolute inset-0 -z-10" 
            onClick={handleClose}
          />
        </div>
      )}
    </>
  );
}
