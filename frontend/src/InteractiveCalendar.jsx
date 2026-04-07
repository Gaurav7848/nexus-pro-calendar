import React, { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronLeft, ChevronRight, Sun, Moon, Calendar as CalIcon, 
  Trash2, Info, Sparkles, Snowflake, CloudRain, SunMedium, 
  Leaf, Flower2, Palmtree, Ghost, Trees, PartyPopper, CheckCircle2
} from "lucide-react";

// ─── Constants & Themes ──────────────────────────────────────────────────────
const DAYS_OF_WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const MONTH_THEMES = [
  { name: "January", gradient: "from-slate-900 via-blue-900 to-slate-950", accent: "#60a5fa", icon: Snowflake, desc: "A fresh start to the year" },
  { name: "February", gradient: "from-rose-900 via-pink-900 to-rose-950", accent: "#fb7185", icon: PartyPopper, desc: "Season of love and joy" },
  { name: "March", gradient: "from-emerald-900 via-green-900 to-teal-950", accent: "#34d399", icon: Flower2, desc: "Spring is in full bloom" },
  { name: "April", gradient: "from-cyan-900 via-sky-900 to-blue-950", accent: "#38bdf8", icon: CloudRain, desc: "Gentle showers and growth" },
  { name: "May", gradient: "from-lime-900 via-emerald-900 to-green-950", accent: "#a3e635", icon: Sparkles, desc: "Warm days and sunshine" },
  { name: "June", gradient: "from-orange-900 via-amber-800 to-yellow-950", accent: "#fbbf24", icon: SunMedium, desc: "The peak of summer" },
  { name: "July", gradient: "from-red-900 via-orange-900 to-rose-950", accent: "#fb923c", icon: Palmtree, desc: "Adventures and vacations" },
  { name: "August", gradient: "from-amber-900 via-yellow-900 to-orange-950", accent: "#f59e0b", icon: SunMedium, desc: "Golden late summer nights" },
  { name: "September", gradient: "from-orange-900 via-red-900 to-stone-950", accent: "#f97316", icon: Leaf, desc: "Autumn colors begin" },
  { name: "October", gradient: "from-orange-950 via-purple-950 to-black", accent: "#ef4444", icon: Ghost, desc: "The magic of fall" },
  { name: "November", gradient: "from-stone-800 via-zinc-900 to-stone-950", accent: "#a8a29e", icon: Trees, desc: "Quiet reflective days" },
  { name: "December", gradient: "from-indigo-950 via-blue-900 to-slate-950", accent: "#818cf8", icon: Snowflake, desc: "Winter wonderland" },
];

const HOLIDAYS = {
  // ─── JANUARY ───
  "1-1": "New Year's Day - Beginning of the year",
  "1-14": "Makar Sankranti - Harvest festival",
  "1-26": "Republic Day - Constitution of India adopted",

  // ─── FEBRUARY ───
  "2-14": "Valentine's Day - Celebration of love",

  // ─── MARCH ───
  "3-8": "Holi - Festival of colors",
  "3-30": "Ram Navami - Birth of Lord Rama",

  // ─── APRIL ───
  "4-14": "Ambedkar Jayanti - Birth of Dr. B.R. Ambedkar",
  "4-21": "Mahavir Jayanti - Birth of Lord Mahavir",

  // ─── MAY ───
  "5-1": "Labour Day - Workers' rights day",

  // ─── JUNE ───
  "6-21": "International Yoga Day",

  // ─── JULY ───
  "7-29": "Muharram - Islamic New Year (approx)",

  // ─── AUGUST ───
  "8-15": "Independence Day - Freedom from British rule",
  "8-19": "Raksha Bandhan - Bond of siblings",
  "8-26": "Janmashtami - Birth of Lord Krishna",

  // ─── SEPTEMBER ───
  "9-7": "Ganesh Chaturthi - Birth of Lord Ganesha",

  // ─── OCTOBER ───
  "10-2": "Gandhi Jayanti - Birth of Mahatma Gandhi",
  "10-12": "Dussehra - Victory of good over evil",

  // ─── NOVEMBER ───
  "11-1": "Diwali - Festival of lights",
  "11-15": "Bhai Dooj - Sibling celebration",
  "11-27": "Guru Nanak Jayanti - Birth of Guru Nanak",

  // ─── DECEMBER ───
  "12-25": "Christmas Day - Birth of Jesus Christ"
};

// ─── Component: Hero ──────────────────────────────────────────────────────────
function HeroSection({ theme, year }) {
  const Icon = theme.icon;
  return (
    <div className={`relative h-40 md:h-56 overflow-hidden bg-gradient-to-br ${theme.gradient} flex items-end p-6 md:p-8`}>
      <div className="absolute top-0 inset-x-0 h-6 flex justify-around px-8 opacity-40">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="w-1 md:w-1.5 h-10 bg-slate-200 rounded-full border border-slate-400 -mt-5" />
        ))}
      </div>
      
      <div className="relative z-10 w-full flex justify-between items-end">
        <div>
          <p className="text-white/40 text-[8px] md:text-[10px] uppercase tracking-[0.4em] font-bold mb-1 md:mb-2">{theme.desc}</p>
          <h1 className="text-3xl md:text-6xl font-black text-white tracking-tighter italic">
            {theme.name.toUpperCase()}
            <span className="text-xl md:text-2xl font-light opacity-30 ml-2 md:ml-4 not-italic">{year}</span>
          </h1>
        </div>
        <Icon size={60} className="text-white/10 absolute -right-2 -bottom-2 md:-right-4 md:-bottom-4 rotate-12" strokeWidth={1} />
      </div>
    </div>
  );
}

// ─── Component: Day Cell ──────────────────────────────────────────────────────
function DayCell({ day, isCurrentMonth, isToday, isStart, isEnd, isInRng, holiday, onClick, onMouseEnter, darkMode, hasNote }) {
  return (
    <motion.div
      whileHover={isCurrentMonth ? { scale: 1.02, zIndex: 10 } : {}}
      onClick={() => isCurrentMonth && onClick()}
      onMouseEnter={() => isCurrentMonth && onMouseEnter()}
      className={`relative h-14 sm:h-16 md:h-20 w-full p-1 md:p-2 border-[0.5px] cursor-pointer transition-all flex flex-col
        ${darkMode ? 'border-white/5' : 'border-slate-200'}
        ${!isCurrentMonth ? 'opacity-20 pointer-events-none' : ''}
        ${isStart || isEnd ? 'bg-indigo-600 text-white shadow-lg z-10' : ''}
        ${isInRng ? (darkMode ? 'bg-indigo-500/20' : 'bg-indigo-50') : ''}
        ${isToday && !isStart && !isEnd ? 'ring-2 ring-indigo-500 ring-inset' : ''}
        ${!isStart && !isEnd && isCurrentMonth ? (darkMode ? 'hover:bg-white/5' : 'hover:bg-slate-50') : ''}
      `}
    >
      <div className="flex justify-between items-start">
        <span className={`text-[10px] md:text-xs font-bold ${isStart || isEnd ? 'text-white' : (darkMode ? 'text-white/80' : 'text-slate-700')}`}>
          {day}
        </span>
        {hasNote && !isStart && !isEnd && (
          <div className="w-1 h-1 md:w-1.5 md:h-1.5 rounded-full bg-indigo-400" />
        )}
      </div>
      
      {holiday && isCurrentMonth && (
        <div className={`mt-auto text-[7px] md:text-[9px] font-bold leading-tight uppercase tracking-tighter truncate px-1 py-0.5 rounded
          ${isStart || isEnd ? 'bg-white/20 text-white' : 'bg-amber-500/20 text-amber-600'}
        `}>
          {holiday}
        </div>
      )}
    </motion.div>
  );
}

// ─── Main Application ────────────────────────────────────────────────────────
export default function InteractiveCalendar() {
  const [date, setDate] = useState(new Date());
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [hoverDate, setHoverDate] = useState(null);
  const [notes, setNotes] = useState(() => JSON.parse(localStorage.getItem("nexus_notes") || "{}"));
  const [currentNote, setCurrentNote] = useState("");
  const [darkMode, setDarkMode] = useState(true);
  const [direction, setDirection] = useState(0);
  const [isSaved, setIsSaved] = useState(false);

  const currMonth = date.getMonth();
  const currYear = date.getFullYear();
  const theme = MONTH_THEMES[currMonth];

  // Helper: Create unique key for notes based on selection
  const getNoteKey = useCallback(() => {
    if (!startDate) return null;
    if (!endDate) return `${startDate.y}-${startDate.m}-${startDate.d}`;
    return `${startDate.y}-${startDate.m}-${startDate.d}_to_${endDate.y}-${endDate.m}-${endDate.d}`;
  }, [startDate, endDate]);

  // Load note when selection changes
  useEffect(() => {
    const key = getNoteKey();
    setCurrentNote(key ? (notes[key] || "") : "");
    setIsSaved(false);
  }, [getNoteKey, notes]);

  const saveAgenda = () => {
    const key = getNoteKey();
    if (!key) return;
    const updatedNotes = { ...notes, [key]: currentNote };
    setNotes(updatedNotes);
    localStorage.setItem("nexus_notes", JSON.stringify(updatedNotes));
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const gridCells = useMemo(() => {
    const days = [];
    const firstDay = new Date(currYear, currMonth, 1).getDay();
    const daysInMonth = new Date(currYear, currMonth + 1, 0).getDate();
    const prevMonthDays = new Date(currYear, currMonth, 0).getDate();

    for (let i = firstDay - 1; i >= 0; i--) {
      days.push({ d: prevMonthDays - i, m: currMonth - 1, y: currYear, current: false });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      days.push({ d, m: currMonth, y: currYear, current: true });
    }
    const remaining = 42 - days.length;
    for (let d = 1; d <= remaining; d++) {
      days.push({ d, m: currMonth + 1, y: currYear, current: false });
    }
    return days;
  }, [currMonth, currYear]);

  const changeMonth = (offset) => {
    setDirection(offset);
    setDate(new Date(currYear, currMonth + offset, 1));
  };

  const handleDayClick = (dObj) => {
    const ts = new Date(dObj.y, dObj.m, dObj.d).getTime();
    if (!startDate || (startDate && endDate)) {
      setStartDate({ ...dObj, ts });
      setEndDate(null);
    } else {
      if (ts < startDate.ts) {
        setEndDate(startDate);
        setStartDate({ ...dObj, ts });
      } else {
        setEndDate({ ...dObj, ts });
      }
    }
  };

  const variants = {
    initial: (direction) => ({ rotateX: direction > 0 ? 80 : -80, opacity: 0, scale: 0.95 }),
    animate: { rotateX: 0, opacity: 1, scale: 1 },
    exit: (direction) => ({ rotateX: direction > 0 ? -80 : 80, opacity: 0, scale: 0.95 })
  };

  return (
    <div className={`min-h-screen w-full flex items-center justify-center p-4 md:p-6 transition-colors duration-500 ${darkMode ? "bg-black" : "bg-slate-50"}`}>
      
      <div className={`fixed inset-0 opacity-10 blur-[120px] pointer-events-none bg-gradient-to-br ${theme.gradient}`} />

      <div className="relative w-full max-w-6xl">
        {/* Responsive Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-xl shadow-lg shadow-indigo-600/30">
              <CalIcon className="text-white" size={20} />
            </div>
            <h2 className={`text-lg font-black uppercase tracking-tighter ${darkMode ? 'text-white' : 'text-slate-900'}`}>Nexus Pro</h2>
          </div>
          
          <div className={`flex items-center gap-1 p-1.5 rounded-2xl border ${darkMode ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200 shadow-sm'}`}>
            <button onClick={() => changeMonth(-1)} className={`p-2 rounded-xl transition-all ${darkMode ? 'text-white hover:bg-white/10' : 'text-slate-600 hover:bg-slate-100'}`}><ChevronLeft size={18}/></button>
            <button onClick={() => setDate(new Date())} className={`px-4 py-1 text-[10px] font-bold uppercase tracking-widest rounded-lg ${darkMode ? 'text-white hover:bg-white/10' : 'text-slate-900 hover:bg-slate-100'}`}>Today</button>
            <button onClick={() => changeMonth(1)} className={`p-2 rounded-xl transition-all ${darkMode ? 'text-white hover:bg-white/10' : 'text-slate-600 hover:bg-slate-100'}`}><ChevronRight size={18}/></button>
            <div className={`w-px h-6 mx-2 ${darkMode ? 'bg-white/10' : 'bg-slate-200'}`} />
            <button onClick={() => setDarkMode(!darkMode)} className={`p-2 rounded-xl transition-all ${darkMode ? 'text-white hover:bg-white/10' : 'text-indigo-600 hover:bg-slate-100'}`}>
              {darkMode ? <Sun size={18}/> : <Moon size={18}/>}
            </button>
          </div>
        </div>

        <div className="perspective-1000">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currMonth}
              custom={direction}
              variants={variants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
              className={`rounded-3xl md:rounded-[40px] overflow-hidden shadow-2xl flex flex-col lg:flex-row border ${darkMode ? 'bg-zinc-900 border-white/5' : 'bg-white border-slate-200'}`}
            >
              {/* Calendar Grid Section */}
              <div className="flex-1 flex flex-col min-w-0">
                <HeroSection theme={theme} year={currYear} />
                
                <div className="p-4 md:p-6 overflow-x-auto">
                  <div className="grid grid-cols-7 min-w-[300px]">
                    {DAYS_OF_WEEK.map((d, i) => (
                      <div key={d} className={`text-center text-[8px] md:text-[10px] font-black uppercase tracking-widest py-3 ${i === 0 || i === 6 ? 'text-rose-500' : 'text-slate-500'}`}>
                        {d}
                      </div>
                    ))}
                    {gridCells.map((cell, idx) => {
                      const ts = new Date(cell.y, cell.m, cell.d).getTime();
                      const key = `${cell.y}-${cell.m}-${cell.d}`;
                      const hasNote = Object.keys(notes).some(k => k.includes(key) && notes[k]);
                      
                      return (
                        <DayCell
                          key={idx}
                          day={cell.d}
                          isCurrentMonth={cell.current}
                          isToday={cell.current && cell.d === new Date().getDate() && cell.m === new Date().getMonth()}
                          isStart={startDate && ts === startDate.ts}
                          isEnd={endDate && ts === endDate.ts}
                          isInRng={startDate && endDate && ts > startDate.ts && ts < endDate.ts}
                          holiday={cell.current ? HOLIDAYS[`${cell.m + 1}-${cell.d}`] : null}
                          darkMode={darkMode}
                          hasNote={hasNote}
                          onClick={() => handleDayClick(cell)}
                          onMouseEnter={() => startDate && !endDate && setHoverDate({ ...cell, ts })}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Sidebar: Responsive Agenda */}
              <div className={`w-full lg:w-80 p-6 md:p-8 border-t lg:border-t-0 lg:border-l ${darkMode ? 'bg-black/40 border-white/5' : 'bg-slate-50 border-slate-200'}`}>
                <div className="mb-6">
                  <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-500 mb-1">Agenda</h3>
                  <p className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Selection</p>
                  <p className="text-[10px] md:text-xs text-slate-500 mt-1 font-medium">
                    {startDate ? `${MONTH_THEMES[startDate.m].name} ${startDate.d}` : 'Select a date'}
                    {endDate ? ` — ${MONTH_THEMES[endDate.m].name} ${endDate.d}` : ''}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className={`p-4 rounded-2xl border ${darkMode ? 'bg-white/5 border-white/5' : 'bg-white border-slate-200 shadow-sm'}`}>
                    <div className="flex items-center gap-2 text-amber-500 mb-2">
                      <Info size={14} />
                      <span className="text-[10px] font-black uppercase">Month Info</span>
                    </div>
                    <p className={`text-[11px] leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                      {theme.name} contains {Object.keys(HOLIDAYS).filter(k => k.startsWith(`${currMonth + 1}-`)).length} holidays.
                    </p>
                  </div>

                  <textarea
                    value={currentNote}
                    onChange={(e) => setCurrentNote(e.target.value)}
                    disabled={!startDate}
                    placeholder={startDate ? "Write your plans..." : "Select a date to start writing..."}
                    className={`w-full h-32 md:h-48 rounded-2xl p-4 text-xs outline-none transition-all resize-none font-medium
                      ${darkMode 
                        ? 'bg-zinc-900 border-white/10 text-white focus:border-indigo-500 placeholder-white/20' 
                        : 'bg-white border-slate-200 text-slate-800 focus:border-indigo-500 shadow-inner placeholder-slate-400'}
                    `}
                  />
                  
                  <button 
                    onClick={saveAgenda}
                    disabled={!startDate}
                    className={`w-full py-4 rounded-2xl font-bold text-[10px] uppercase tracking-widest transition-all flex items-center justify-center gap-2
                      ${isSaved ? 'bg-emerald-600 text-white' : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20'}
                      ${!startDate && 'opacity-50 cursor-not-allowed'}
                    `}
                  >
                    {isSaved ? <><CheckCircle2 size={16}/> Saved!</> : "Save Agenda"}
                  </button>

                  {/* Saved Notes List */}
<div className="mt-4 max-h-40 overflow-y-auto space-y-2">
  {Object.entries(notes).map(([key, value]) => (
    <div
      key={key}
      className={`p-3 rounded-xl text-xs ${
        darkMode ? "bg-white/5 text-white/70" : "bg-white text-slate-600 shadow-sm"
      }`}
    >
      <p className="font-bold text-[10px] mb-1 text-indigo-500">
        {key.replace("_to_", " → ")}
      </p>
      <p className="line-clamp-2">{value}</p>
    </div>
  ))}
</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <style jsx global>{`
        .perspective-1000 { perspective: 1000px; }
      `}</style>
    </div>
  );
}
