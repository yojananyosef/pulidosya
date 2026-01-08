import { useState, useEffect } from 'preact/hooks';
import { X, Download, ShieldCheck } from 'lucide-preact';

export default function LeadCapturePopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY < 0 && !localStorage.getItem('popup-closed')) {
        setIsOpen(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, []);

  const closePopup = () => {
    setIsOpen(false);
    localStorage.setItem('popup-closed', 'true');
  };

  const handleSubmit = async (e: Event) => {
    e.preventDefault();
    
    const message = `Hola! Vengo de la web y quiero mi guía gratuita: "5 Señales de que tu auto está perdiendo valor". Mi correo es: ${email}`;
    const whatsappUrl = `https://wa.me/56929687465?text=${encodeURIComponent(message)}`;
    
    setSubmitted(true);
    
    // Abrir WhatsApp en una nueva pestaña
    window.open(whatsappUrl, '_blank');
    
    setTimeout(closePopup, 3000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-carbon/90 backdrop-blur-sm">
      <div className="relative bg-white text-carbon max-w-md w-full rounded-sm overflow-hidden shadow-2xl">
        <button 
          onClick={closePopup}
          className="absolute top-4 right-4 text-carbon/40 hover:text-carbon"
        >
          <X size={24} />
        </button>

        <div className="p-8">
          {!submitted ? (
            <>
              <div className="w-16 h-16 bg-sport-red/10 rounded-full flex items-center justify-center text-sport-red mb-6 mx-auto">
                <ShieldCheck size={32} />
              </div>
              
              <h2 className="text-2xl font-black font-montserrat uppercase text-center mb-4 leading-tight">
                ¡Espera! No dejes que tu auto se siga devaluando
              </h2>
              
              <p className="text-center text-carbon/60 mb-8">
                Descarga gratis nuestra guía: <span className="font-bold text-carbon">"5 Señales de que tu auto está perdiendo valor"</span> y protege tu inversión hoy.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <input 
                  type="email" 
                  placeholder="Tu mejor correo electrónico" 
                  required
                  value={email}
                  onInput={(e) => setEmail((e.target as HTMLInputElement).value)}
                  className="w-full px-4 py-3 border border-carbon/10 rounded-sm focus:outline-none focus:border-sport-red"
                />
                <button 
                  type="submit"
                  className="w-full bg-sport-red text-white font-bold uppercase tracking-widest py-4 rounded-sm hover:bg-red-700 transition-all flex items-center justify-center gap-2"
                >
                  <Download size={20} />
                  Obtener Guía Gratis
                </button>
              </form>
              
              <p className="text-[10px] text-center text-carbon/40 mt-4 uppercase tracking-tighter">
                Odiamos el spam tanto como los rayones en la pintura.
              </p>
            </>
          ) : (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6 mx-auto">
                <ShieldCheck size={32} />
              </div>
              <h2 className="text-2xl font-black font-montserrat uppercase mb-2">¡Enviado con éxito!</h2>
              <p className="text-carbon/60">Revisa tu bandeja de entrada en los próximos 5 minutos.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
