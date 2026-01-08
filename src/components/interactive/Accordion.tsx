import { useState } from 'preact/hooks';
import { Plus, Minus } from 'lucide-preact';

interface Item {
  question: string;
  answer: string;
}

export default function Accordion({ items }: { items: Item[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-4 max-w-3xl mx-auto">
      {items.map((item, index) => (
        <div 
          key={index} 
          className={`border rounded-sm transition-all duration-300 ${openIndex === index ? 'border-sport-red bg-white/5' : 'border-white/10'}`}
        >
          <button
            className="w-full px-6 py-5 flex items-center justify-between text-left"
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
          >
            <span className="font-bold font-montserrat uppercase tracking-tight text-lg">
              {item.question}
            </span>
            {openIndex === index ? (
              <Minus size={20} className="text-sport-red" />
            ) : (
              <Plus size={20} className="text-platinum/50" />
            )}
          </button>
          
          <div 
            className={`overflow-hidden transition-all duration-300 ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
          >
            <div className="px-6 pb-6 text-platinum/70 leading-relaxed">
              {item.answer}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
