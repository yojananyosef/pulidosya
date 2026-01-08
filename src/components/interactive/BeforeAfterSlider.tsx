import { useSlider } from '../../hooks/useSlider';

interface Props {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export default function BeforeAfterSlider({ 
  beforeImage,
  afterImage,
  beforeLabel = "Antes", 
  afterLabel = "Después" 
}: Props) {
  const { 
    sliderPos, 
    containerRef, 
    isDragging, 
    startDragging, 
    handleMove 
  } = useSlider(50);

  return (    <div 
      ref={containerRef}
      className="relative w-full aspect-[16/9] overflow-hidden rounded-sm cursor-ew-resize select-none border border-white/10 group"
      onMouseMove={handleMove}
      onTouchMove={handleMove}
      onMouseDown={startDragging}
      onTouchStart={startDragging}
    >
      {/* After Image (Clean & Shiny) */}
      <div className="absolute inset-0 w-full h-full">
        <img 
          src={afterImage} 
          alt="Después" 
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
      </div>
      
      {/* Before Image (Overlay - Dull & Opaque) */}
      <div 
        className="absolute inset-0 w-full h-full overflow-hidden z-10"
        style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
      >
        <img 
          src={beforeImage} 
          alt="Antes" 
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      {/* Slider Line */}
      <div 
        className={`absolute top-0 bottom-0 w-1 bg-sport-red z-20 pointer-events-none transition-opacity ${isDragging ? 'opacity-100' : 'opacity-80'}`}
        style={{ left: `${sliderPos}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-sport-red rounded-full shadow-2xl flex items-center justify-center text-white border-2 border-white/20">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M8 7l-4 4m0 0l4 4m-4-4h16m0 0l-4-4m4 4l-4 4"></path>
          </svg>
        </div>
      </div>

      {/* Labels */}
      <div className="absolute bottom-4 left-4 bg-carbon/90 px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-white z-30 border border-white/10">
        {beforeLabel}
      </div>
      <div className="absolute bottom-4 right-4 bg-sport-red/90 px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-white z-30 border border-white/10">
        {afterLabel}
      </div>
    </div>
  );
}
