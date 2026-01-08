import { useState, useEffect } from 'preact/hooks';

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 2,
    minutes: 45,
    seconds: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const format = (n: number) => n.toString().padStart(2, '0');

  return (
    <div className="flex gap-4 justify-center items-center font-montserrat">
      <div className="text-center">
        <div className="text-4xl md:text-5xl font-black bg-white text-carbon p-3 rounded-sm min-w-[70px]">
          {format(timeLeft.hours)}
        </div>
        <div className="text-[10px] uppercase font-bold mt-2 text-platinum/50">Horas</div>
      </div>
      <div className="text-4xl font-black text-sport-red animate-pulse">:</div>
      <div className="text-center">
        <div className="text-4xl md:text-5xl font-black bg-white text-carbon p-3 rounded-sm min-w-[70px]">
          {format(timeLeft.minutes)}
        </div>
        <div className="text-[10px] uppercase font-bold mt-2 text-platinum/50">Minutos</div>
      </div>
      <div className="text-4xl font-black text-sport-red animate-pulse">:</div>
      <div className="text-center">
        <div className="text-4xl md:text-5xl font-black bg-white text-carbon p-3 rounded-sm min-w-[70px]">
          {format(timeLeft.seconds)}
        </div>
        <div className="text-[10px] uppercase font-bold mt-2 text-platinum/50">Segundos</div>
      </div>
    </div>
  );
}
