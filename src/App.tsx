import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Sparkles, 
  Calendar, 
  CheckCircle2, 
  Target, 
  Clock, 
  ArrowRight,
  ChevronRight,
  Quote,
  Loader2
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ScheduleItem {
  time: string;
  activity: string;
}

interface HabitItem {
  habit: string;
  why: string;
  frequency: string;
}

interface MilestoneItem {
  period: string;
  objective: string;
}

interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
}

interface WeeklyPlanItem {
  day: string;
  task: string;
}

interface LifePlan {
  dailySchedule: ScheduleItem[];
  habitTracker: HabitItem[];
  milestones: MilestoneItem[];
  weeklyFocus: string;
  motivation: string;
  weeklyPlan: WeeklyPlanItem[];
}

export default function App() {
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<LifePlan | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [todos, setTodos] = useState<TodoItem[]>([
    { id: '1', text: 'Deep work session (90 mins)', completed: false },
    { id: '2', text: 'Daily reflection journal', completed: true },
    { id: '3', text: 'Hydration check (2L)', completed: false },
  ]);
  const [newTodo, setNewTodo] = useState('');
  const [formData, setFormData] = useState({
    goals: '',
    routine: '',
    habits: '',
    focus: ''
  });

  const scrollToForm = () => {
    document.getElementById('planner-form')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const addTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodo.trim()) return;
    setTodos([...todos, { id: Date.now().toString(), text: newTodo, completed: false }]);
    setNewTodo('');
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch('/api/generate-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      setPlan(data);
      // Scroll to plan
      setTimeout(() => {
        document.getElementById('plan-results')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (error) {
      console.error('Failed to generate plan:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f1115] selection:bg-indigo-500/30 pb-32">
      {/* Navigation */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[calc(100%-3rem)] max-w-7xl z-50 px-6 py-4 rounded-2xl bg-white/5 backdrop-blur-2xl border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] transition-all">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <motion.div 
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.6 }}
              className="w-10 h-10 rounded-xl flex items-center justify-center premium-gradient shadow-lg shadow-indigo-500/20"
            >
              <Sparkles className="text-white w-5 h-5" />
            </motion.div>
            <span className="font-bold text-xl tracking-tight text-white font-display">AI Life Planner</span>
          </div>

          <div className="hidden md:flex items-center gap-10">
            {['Home', 'Features', 'Plans', 'Contact'].map((item) => (
              <motion.button
                key={item}
                whileHover={{ y: -2 }}
                className="text-sm font-semibold text-gray-400 hover:text-white transition-colors relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-500 transition-all duration-300 group-hover:w-full" />
              </motion.button>
            ))}
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-black px-6 py-2 rounded-xl font-bold text-sm hover:bg-indigo-50 transition-colors"
            >
              Get Started
            </motion.button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-white p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <Sparkles className="w-6 h-6 rotate-45" /> 
            ) : (
              <div className="space-y-1.5">
                <div className="w-6 h-0.5 bg-white" />
                <div className="w-6 h-0.5 bg-white" />
                <div className="w-4 h-0.5 bg-white ml-auto" />
              </div>
            )}
          </button>
        </div>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden bg-[#1a1e26]/90 backdrop-blur-2xl rounded-xl mt-4 border border-white/10"
            >
              <div className="flex flex-col p-6 gap-6">
                {['Home', 'Features', 'Plans', 'Contact'].map((item) => (
                  <button 
                    key={item}
                    className="text-left text-lg font-medium text-gray-300 hover:text-white transition-colors"
                  >
                    {item}
                  </button>
                ))}
                <button className="premium-button w-full text-center py-4">
                  Get Started
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="pt-40 px-10 max-w-7xl mx-auto relative">
        {/* Background Decorative Blobs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] overflow-hidden -z-10 pointer-events-none">
          <motion.div 
            animate={{ 
              scale: [1, 1.1, 1],
              opacity: [0.15, 0.25, 0.15],
              x: [0, 20, 0],
              y: [0, -20, 0]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[-5%] left-[-10%] w-[500px] h-[500px] bg-indigo-600/30 blur-[120px] rounded-full" 
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.2, 0.1],
              x: [0, -30, 0],
              y: [0, 30, 0]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute bottom-[20%] right-[-5%] w-[400px] h-[400px] bg-purple-600/20 blur-[100px] rounded-full" 
          />
        </div>

        {/* Hero Section */}
        <section className="mb-24 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl"
          >
            <motion.span 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-[10px] font-bold uppercase tracking-[0.3em] text-indigo-400 mb-8 backdrop-blur-md"
            >
              The Next Evolution of Self-Organization
            </motion.span>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight leading-[1.1] mb-8 text-white">
              Design Your <br />
              <span className="text-transparent bg-clip-text premium-gradient">Masterpiece Life.</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 font-light leading-relaxed max-w-2xl mx-auto mb-12">
              Transform your abstract ambitions into a concrete, AI-optimized roadmap for radical growth.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={scrollToForm}
                className="premium-button text-base px-10 py-5 rounded-2xl shadow-2xl shadow-indigo-500/40 font-bold tracking-tight"
              >
                Begin Your Session
              </motion.button>
              <button className="text-gray-400 hover:text-white transition-colors text-sm font-bold uppercase tracking-widest flex items-center gap-2 group">
                Watch Methodology 
                <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white/5 transition-all">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </button>
            </div>
          </motion.div>
        </section>

        {/* Quick Tactical Action Matrix (To-Do List) */}
        <section className="mb-32">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="max-w-xl mx-auto"
          >
            <div className="bg-[#1a1e26]/40 backdrop-blur-3xl border border-white/5 rounded-[2.5rem] p-10 shadow-[0_22px_70px_4px_rgba(0,0,0,0.56)]">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-xl font-bold text-white font-display tracking-tight">Tactical Objectives</h3>
                  <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] mt-1 font-bold">Manual Overrides</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-light text-white leading-none">
                    {todos.filter(t => t.completed).length}<span className="text-gray-600 text-sm">/{todos.length}</span>
                  </div>
                </div>
              </div>

              <form onSubmit={addTodo} className="flex gap-3 mb-8">
                <input
                  type="text"
                  placeholder="Insert tactical intent..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm text-white focus:ring-1 focus:ring-indigo-500/50 outline-none transition-all placeholder:text-gray-600"
                  value={newTodo}
                  onChange={(e) => setNewTodo(e.target.value)}
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  className="w-14 h-14 premium-gradient rounded-2xl flex items-center justify-center text-white shadow-xl shadow-indigo-600/20"
                >
                  <Plus className="w-6 h-6" />
                </motion.button>
              </form>

              <div className="space-y-3">
                <AnimatePresence initial={false}>
                  {todos.map((todo) => (
                    <motion.div
                      key={todo.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="group flex items-center gap-4 bg-white/5 hover:bg-white/[0.07] p-5 rounded-2xl border border-white/5 transition-all cursor-pointer"
                      onClick={() => toggleTodo(todo.id)}
                    >
                      <div
                        className={cn(
                          "w-6 h-6 rounded-lg border-2 transition-all flex items-center justify-center shrink-0",
                          todo.completed 
                            ? "bg-indigo-500 border-indigo-500 shadow-lg shadow-indigo-500/30" 
                            : "border-white/10 group-hover:border-white/20"
                        )}
                      >
                        {todo.completed && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                      </div>
                      <span className={cn(
                        "flex-1 text-sm transition-all tracking-tight",
                        todo.completed ? "text-gray-600 line-through" : "text-gray-400 group-hover:text-white"
                      )}>
                        {todo.text}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteTodo(todo.id);
                        }}
                        className="opacity-0 group-hover:opacity-100 p-2 text-gray-600 hover:text-red-400 transition-all"
                      >
                        <Plus className="w-4 h-4 rotate-45" />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
                {todos.length === 0 && (
                  <motion.div 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }}
                    className="text-center py-12 border-2 border-dashed border-white/5 rounded-3xl"
                  >
                    <p className="text-[10px] text-gray-700 uppercase tracking-[0.3em] font-bold">Absolute Neutrality</p>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        </section>

        {/* Floating Input Bar / Form */}
        <section id="planner-form" className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-[#1a1e26] rounded-2xl shadow-2xl border border-[#2d343f] p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-gray-500">Goals & Vision</label>
                  <textarea
                    required
                    placeholder="What is your North Star?"
                    className="w-full bg-[#0f1115] border border-[#2d343f] rounded-xl p-4 h-24 focus:ring-1 focus:ring-indigo-500 transition-all resize-none outline-none text-white placeholder:text-gray-600"
                    value={formData.goals}
                    onChange={(e) => setFormData({ ...formData, goals: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-gray-500">Current Routine</label>
                  <textarea
                    required
                    placeholder="Reveal your current cadence..."
                    className="w-full bg-[#0f1115] border border-[#2d343f] rounded-xl p-4 h-24 focus:ring-1 focus:ring-indigo-500 transition-all resize-none outline-none text-white placeholder:text-gray-600"
                    value={formData.routine}
                    onChange={(e) => setFormData({ ...formData, routine: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-gray-500">Target Habits</label>
                  <textarea
                    required
                    placeholder="Which rituals will you adopt?"
                    className="w-full bg-[#0f1115] border border-[#2d343f] rounded-xl p-4 h-24 focus:ring-1 focus:ring-indigo-500 transition-all resize-none outline-none text-white placeholder:text-gray-600"
                    value={formData.habits}
                    onChange={(e) => setFormData({ ...formData, habits: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-gray-500">Growth Focus</label>
                  <textarea
                    required
                    placeholder="Where must you expand?"
                    className="w-full bg-[#0f1115] border border-[#2d343f] rounded-xl p-4 h-24 focus:ring-1 focus:ring-indigo-500 transition-all resize-none outline-none text-white placeholder:text-gray-600"
                    value={formData.focus}
                    onChange={(e) => setFormData({ ...formData, focus: e.target.value })}
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  disabled={loading}
                  className="premium-button flex items-center gap-3"
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin w-4 h-4" />
                      Synthesizing Path...
                    </>
                  ) : (
                    <>
                      Generate Action Plan
                      <Sparkles className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </section>

        {/* Results Section */}
        <AnimatePresence mode='wait'>
          {plan && (
            <motion.div
              id="plan-results"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-12"
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Column 1: Core Schedule */}
                <div className="bg-[#1a1e26] border border-[#2d343f] rounded-2xl p-6 flex flex-col h-fit shadow-xl">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500">Daily Protocol</h3>
                    <span className="text-[10px] bg-indigo-500/10 text-indigo-400 px-2 py-1 rounded font-bold uppercase border border-indigo-500/20">Optimized</span>
                  </div>
                  
                  <div className="space-y-6 flex-1">
                    {plan.dailySchedule.map((item, i) => (
                      <div key={i} className="flex gap-4 group">
                        <span className="text-[10px] font-bold text-gray-600 w-12 pt-1 group-hover:text-indigo-400 transition-colors">{item.time}</span>
                        <div className="flex-1 pb-4 border-b border-[#2d343f] group-last:border-none">
                          <p className="text-sm font-medium text-gray-200">{item.activity}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Column 2: Habit Architecture */}
                <div className="bg-[#1a1e26] border border-[#2d343f] rounded-2xl p-6 flex flex-col h-fit shadow-xl">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500">Atomic Habits</h3>
                  </div>
                  
                  <div className="space-y-4 flex-1">
                    {plan.habitTracker.map((habit, i) => (
                      <div key={i} className="group p-5 rounded-2xl bg-[#0f1115] border border-[#2d343f] hover:border-indigo-500/50 transition-all">
                        <div className="flex justify-between items-start mb-2">
                          <div className="text-sm font-bold text-white">{habit.habit}</div>
                          <span className="text-[8px] premium-gradient text-white px-2 py-0.5 rounded-full uppercase font-bold tracking-tighter shadow-lg shadow-indigo-500/20">{habit.frequency}</span>
                        </div>
                        <div className="text-xs text-gray-400 font-light leading-relaxed">{habit.why}</div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#2d343f]">
                    <div className="p-5 rounded-2xl bg-indigo-500/5 border border-indigo-500/10">
                      <p className="text-xs italic text-indigo-300 font-serif leading-relaxed text-center">
                        "{plan.motivation}"
                      </p>
                    </div>
                  </div>
                </div>

                {/* Column 3: Growth Analytics */}
                <div className="bg-white text-black rounded-2xl p-6 flex flex-col shadow-2xl h-fit">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500">Vision Milestones</h3>
                    <div className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse"></div>
                  </div>

                  <div className="space-y-8">
                    <div className="space-y-5">
                      {plan.milestones.map((milestone, i) => (
                        <div key={i} className="flex items-start gap-4 group">
                          <div className="w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-900 group-hover:bg-black group-hover:text-white transition-all duration-300">
                             {i + 1}
                          </div>
                          <div>
                            <p className="text-[10px] uppercase font-bold text-gray-400 tracking-tighter">{milestone.period}</p>
                            <p className="text-sm font-bold text-black">{milestone.objective}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="border-t border-gray-100 pt-8">
                      <div className="text-[10px] text-gray-400 uppercase tracking-tighter mb-1">Weekly Momentum</div>
                      <div className="text-4xl font-bold tracking-tight mb-6">92% <span className="text-xs text-indigo-600 font-mono">+4.2%</span></div>
                      
                      <div className="space-y-3">
                        <div className="flex justify-between text-[10px] uppercase tracking-widest font-bold">
                           <span className="text-gray-400">System Accuracy</span>
                           <span>98.2%</span>
                        </div>
                        <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
                           <div className="h-full bg-black w-[98%] rounded-full" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => window.print()}
                    className="mt-12 w-full py-4 bg-black text-white rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-gray-800 transition-all flex items-center justify-center gap-2 shadow-xl shadow-black/10"
                  >
                    Export Roadmap
                    <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {/* Weekly Planner Section */}
              <motion.section 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="pt-12"
              >
                <div className="flex items-center gap-3 mb-8">
                   <div className="w-10 h-10 rounded-xl bg-[#1a1e26] border border-[#2d343f] flex items-center justify-center">
                     <Calendar className="text-indigo-400 w-5 h-5" />
                   </div>
                   <div>
                     <h3 className="text-xl font-bold text-white font-display">Weekly Action Matrix</h3>
                     <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">Core objectives for the next 7 days</p>
                   </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-7 gap-4">
                   {plan.weeklyPlan.map((day, i) => (
                     <div key={i} className="bg-[#1a1e26] border border-[#2d343f] rounded-2xl p-5 hover:border-indigo-500/30 transition-all group">
                        <div className="text-[10px] font-bold text-gray-500 uppercase mb-3 tracking-widest group-hover:text-indigo-400 transition-colors">
                          {day.day}
                        </div>
                        <p className="text-sm text-gray-200 font-medium leading-relaxed">
                          {day.task}
                        </p>
                     </div>
                   ))}
                </div>
              </motion.section>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Status Bar / Footer */}
      <footer className="h-12 border-t border-[#2d343f] bg-[#0f1115]/90 backdrop-blur-md fixed bottom-0 w-full px-10 flex items-center justify-between text-[10px] text-gray-500 uppercase font-bold tracking-[0.2em] z-50">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
          Engine Status: Optimal
        </div>
        <div className="hidden md:block text-gray-600">AI Logic Core v4.1 — Obsidian Edition</div>
        <div className="flex gap-6">
          <span>Encrypted Session</span>
          <span className="hidden sm:inline">Sync Active</span>
        </div>
      </footer>
    </div>
  );
}
