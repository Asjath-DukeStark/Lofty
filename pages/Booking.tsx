import React, { useState, useEffect, useMemo } from 'react';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { SERVICES } from '../constants';
import { ServiceCategory } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { whatsAppUrl } from '../components/WhatsAppLink';
import { BUTTON, FIELD, PAGE } from '../styles';
import { TREATMENT_LOOK, formatPrice } from '../treatments';

const TIME_SLOTS = ['Morning (09:00 - 12:00)', 'Midday (12:00 - 15:00)', 'Late (15:00 - 19:00)'];

/** The next two weeks, starting from a YYYY-MM-DD date. */
const nextDays = (from: string) =>
  Array.from({ length: 14 }, (_, i) => {
    const date = new Date(`${from}T00:00:00Z`);
    date.setUTCDate(date.getUTCDate() + i);
    const part = (options: Intl.DateTimeFormatOptions) => date.toLocaleDateString('en-GB', { ...options, timeZone: 'UTC' });
    return { value: date.toISOString().slice(0, 10), weekday: part({ weekday: 'short' }), date: date.getUTCDate(), month: part({ month: 'short' }) };
  });

const Booking: React.FC = () => {
  const [step, setStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  // Form State
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('Morning (09:00 - 12:00)');
  const [userName, setUserName] = useState('');
  const [userNotes, setUserNotes] = useState('');

  const navigate = useNavigate();
  const location = useLocation();
  const categories = Object.values(ServiceCategory);

  useEffect(() => {
    // Check for pre-selected service from navigation state
    const state = location.state as { serviceId?: string } | null;
    if (state?.serviceId) {
      setSelectedServices([state.serviceId]);
    }
  }, [location.state]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [step]);

  const toggleService = (id: string) => {
    setSelectedServices(prev =>
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const selectedData = useMemo(() => {
    return SERVICES.filter(s => selectedServices.includes(s.id));
  }, [selectedServices]);

  const totals = useMemo(() => {
    const price = selectedData.reduce((acc, s) => {
      const p = parseInt(s.price.replace('LKR', '').trim());
      return acc + (isNaN(p) ? 0 : p);
    }, 0);

    const duration = selectedData.reduce((acc, s) => {
      const d = parseInt(s.duration.split(' ')[0]);
      return acc + (isNaN(d) ? 0 : d);
    }, 0);

    return { price, duration };
  }, [selectedData]);

  // Today's date in Sri Lanka as YYYY-MM-DD, so past days can't be picked.
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Colombo' });
  const days = useMemo(() => nextDays(today), [today]);
  const hasPriceRange = selectedData.some((s) => s.price.includes(' - '));
  const totalLabel =
    totals.price > 0
      ? `${hasPriceRange ? 'From ' : ''}LKR ${totals.price.toLocaleString('en-US')}`
      : selectedData.every((s) => s.price === 'Free') ? 'Free' : 'Price on request';
  const canConfirm = bookingDate >= today && userName.trim() !== '';

  const syncToGoogleCalendar = async () => {
    const url = import.meta.env.VITE_GOOGLE_SCRIPT_URL;
    if (!url) return;

    let startHour = "09:00:00";
    let endHour = "12:00:00";
    
    if (bookingTime.includes("Midday")) {
      startHour = "12:00:00";
      endHour = "15:00:00";
    } else if (bookingTime.includes("Late")) {
      startHour = "15:00:00";
      endHour = "19:00:00";
    }
    
    const startTimeIso = `${bookingDate}T${startHour}`;
    const endTimeIso = `${bookingDate}T${endHour}`;

    try {
      await fetch(url, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain'
        },
        body: JSON.stringify({
          name: userName || 'Client',
          services: selectedData.map(s => s.title).join(', '),
          price: totals.price.toString(),
          duration: totals.duration.toString(),
          notes: userNotes || 'None',
          startTime: startTimeIso,
          endTime: endTimeIso
        })
      });
    } catch (e) {
      console.error("Error triggering calendar sync:", e);
    }
  };

  const generateWhatsAppLink = () => {
    const serviceList = selectedData.map((s) => `• ${s.title} (${formatPrice(s.price)})`).join('\n');
    return whatsAppUrl(`Hello Lofty Beauty! I'd like to book:

${serviceList}

• Date: ${bookingDate}
• Time: ${bookingTime}
• Name: ${userName}
• Total: ${totalLabel}
• Duration: ~${totals.duration} min

*Notes:* ${userNotes || 'None'}`);
  };

  const handleFinalConfirm = () => {
    setStep(3);
    
    // Trigger background sync to Google Calendar
    syncToGoogleCalendar();

    const link = generateWhatsAppLink();
    // Open WhatsApp in a new tab
    window.open(link, '_blank');
  };

  const steps = ['Choose', 'Your details', 'Send'];
  const material = (selectedData.length && TREATMENT_LOOK[selectedData[selectedData.length - 1].slug ?? '']?.material) || 'gold';
  const isSunday = bookingDate !== '' && new Date(`${bookingDate}T00:00:00Z`).getUTCDay() === 0;

  return (
    <div className="bg-[#f6f3f1] text-[#2d1b10]">
      <PageHero material={material} title={step === 3 ? ['Almost', 'done'] : ['Book your', 'visit']}>
        <ol className="mt-9 flex gap-2 max-w-lg text-base">
          {steps.map((label, i) => (
            <li key={label} aria-current={step === i + 1 ? 'step' : undefined} className={`flex-1 ${step > i ? '' : 'text-white/75'}`}>
              <span className="block h-1 mb-3 rounded-full bg-white/30 overflow-hidden">
                <motion.span initial={false} animate={{ scaleX: step > i ? 1 : 0 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} className="block h-full bg-[#ffe7a8] origin-left" />
              </span>
              {label}
            </li>
          ))}
        </ol>
      </PageHero>

      <div className={`${PAGE} py-12 md:py-24`}>
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div key="choose" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="pb-24 space-y-14 md:space-y-20">
              {categories.map((category) => (
                <section key={category}>
                  <h2 className="font-medium tracking-[-0.03em] text-3xl md:text-5xl leading-tight">{category}</h2>
                  <ul className="mt-5 md:grid md:grid-cols-2 md:gap-x-16 border-t border-[#2d1b10]/20">
                    {SERVICES.filter((s) => s.category === category).map((s) => {
                      const selected = selectedServices.includes(s.id);
                      return (
                        <li key={s.id} className="border-b border-[#2d1b10]/20">
                          <button onClick={() => toggleService(s.id)} aria-pressed={selected} className="w-full flex items-center gap-4 py-4 text-left active:scale-[0.98] transition-transform">
                            <img src={s.image} alt="" loading="lazy" decoding="async" className="size-16 rounded-full object-cover shrink-0" />
                            <span className="flex-1 min-w-0">
                              <span className="block text-lg font-semibold leading-snug">{s.title}</span>
                              <span className="block mt-0.5 text-base text-[#5c4a3e]">{formatPrice(s.price)}{s.duration !== '-' && `, ${s.duration}`}</span>
                            </span>
                            <span className={`w-9 h-9 shrink-0 rounded-full border flex items-center justify-center transition duration-300 ${selected ? 'bg-[#2d1b10] border-[#2d1b10] text-[#ffe7a8] scale-110' : 'border-[#2d1b10]/40 text-transparent'}`}>
                              <Check size={18} strokeWidth={3} />
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              ))}
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="details" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="max-w-3xl space-y-12">
              <fieldset className="min-w-0">
                <legend className="font-medium tracking-[-0.03em] text-3xl md:text-4xl">Which day?</legend>
                <div className="mt-5 -mx-6 md:mx-0 px-6 md:px-0 flex md:flex-wrap gap-2.5 overflow-x-auto no-scrollbar snap-x scroll-px-6 py-1">
                  {days.map((day) => {
                    const selected = day.value === bookingDate;
                    return (
                      <button key={day.value} type="button" onClick={() => setBookingDate(day.value)} aria-pressed={selected} className={`shrink-0 snap-start size-[5.2rem] rounded-full border flex flex-col items-center justify-center transition duration-300 active:scale-90 ${selected ? 'bg-[#2d1b10] border-[#2d1b10] text-[#ffe7a8]' : 'border-[#2d1b10]/30 bg-white'}`}>
                        <span className="text-sm">{day.weekday}</span>
                        <span className="font-medium text-2xl leading-none my-0.5">{day.date}</span>
                        <span className="text-sm">{day.month}</span>
                      </button>
                    );
                  })}
                </div>
                <label className="mt-5 block text-base">
                  Or pick another date
                  <input type="date" min={today} value={bookingDate} onChange={(e) => setBookingDate(e.target.value)} className={`mt-2 ${FIELD}`} />
                </label>
                {isSunday && <p className="mt-3 text-base text-[#5c4a3e]">Sundays are by appointment only, so we will confirm if we can see you.</p>}
              </fieldset>

              <fieldset>
                <legend className="font-medium tracking-[-0.03em] text-3xl md:text-4xl">What time?</legend>
                <div className="mt-5 grid grid-cols-3 gap-2.5">
                  {TIME_SLOTS.map((slot) => {
                    const [name, hours] = slot.replace(')', '').split(' (');
                    const selected = slot === bookingTime;
                    return (
                      <button key={slot} type="button" onClick={() => setBookingTime(slot)} aria-pressed={selected} className={`rounded-3xl border px-2 py-5 transition duration-300 active:scale-95 ${selected ? 'bg-[#2d1b10] border-[#2d1b10] text-[#ffe7a8]' : 'border-[#2d1b10]/30 bg-white'}`}>
                        <span className="block text-base md:text-lg font-semibold">{name}</span>
                        <span className="block mt-1 text-sm">{hours}</span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="space-y-6">
                <h2 className="font-medium tracking-[-0.03em] text-3xl md:text-4xl">Your name</h2>
                <input type="text" autoComplete="name" aria-label="Your name" value={userName} onChange={(e) => setUserName(e.target.value)} placeholder="Name" className={FIELD} />
                <label className="block text-base">
                  Anything we should know? (optional)
                  <textarea rows={3} value={userNotes} onChange={(e) => setUserNotes(e.target.value)} placeholder="Allergies, sensitive skin or a style you like" className={`mt-2 resize-none ${FIELD}`} />
                </label>
              </div>

              <div>
                <p className="text-xl"><span className="font-semibold">{totalLabel}</span>{totals.duration > 0 && <span className="text-[#5c4a3e]">, about {totals.duration} min</span>}</p>
                {!canConfirm && (
                  <p className="mt-2 text-base text-[#5c4a3e]">
                    {bookingDate && bookingDate < today ? 'Please choose today or a later date.' : 'Please add your day and name to continue.'}
                  </p>
                )}
                <div className="mt-6 flex flex-wrap gap-3">
                  <button onClick={handleFinalConfirm} disabled={!canConfirm} className={BUTTON.dark}><MessageCircle size={18} /> Send on WhatsApp</button>
                  <button onClick={() => setStep(1)} className={BUTTON.outline}>Change treatments</button>
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="send" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="max-w-3xl">
              <p className="font-medium text-2xl md:text-4xl leading-snug">Press send in WhatsApp and we will reply to confirm your time.</p>
              <ul className="mt-10 border-t border-[#2d1b10]/20 text-lg">
                {selectedData.map((s) => (
                  <li key={s.id} className="flex justify-between gap-6 py-4 border-b border-[#2d1b10]/20"><span>{s.title}</span><span className="shrink-0 text-[#5c4a3e]">{formatPrice(s.price)}</span></li>
                ))}
                <li className="flex justify-between gap-6 py-4 font-semibold"><span>Total</span><span>{totalLabel}</span></li>
              </ul>
              <p className="mt-6 text-base text-[#5c4a3e]">WhatsApp didn't open? Use the button below.</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a href={generateWhatsAppLink()} target="_blank" rel="noopener noreferrer" className={BUTTON.dark}><MessageCircle size={18} /> Open WhatsApp</a>
                <button onClick={() => navigate('/')} className={BUTTON.outline}>Back to home</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {step === 1 && selectedServices.length > 0 && (
          <motion.div initial={{ y: 120, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 120, opacity: 0 }} transition={{ type: 'spring', stiffness: 280, damping: 28 }} className="fixed z-[95] left-3 right-3 bottom-[5.75rem] lg:bottom-6 mx-auto max-w-lg rounded-full bg-[#ffe7a8] text-[#2d1b10] p-2 pl-7 flex items-center justify-between shadow-[0_16px_40px_-10px_rgba(0,0,0,0.45)]">
            <p className="text-base leading-tight" aria-live="polite">
              <span className="block font-semibold text-lg">{totalLabel}</span>
              {selectedServices.length} chosen
            </p>
            <button onClick={() => setStep(2)} className={BUTTON.dark}>Continue <ArrowRight size={18} /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Booking;
