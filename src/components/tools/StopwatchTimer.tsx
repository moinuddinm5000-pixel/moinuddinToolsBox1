import React, { useState, useEffect } from 'react';
import { useToast } from '../ToastManager';
import { Timer, Play, Pause, RotateCcw, Flag, Bell } from 'lucide-react';

export const StopwatchTimer: React.FC = () => {
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState<'stopwatch' | 'timer'>('stopwatch');

  // Stopwatch state
  const [swTime, setSwTime] = useState<number>(0); // ms
  const [swRunning, setSwRunning] = useState<boolean>(false);
  const [laps, setLaps] = useState<number[]>([]);

  // Timer state
  const [timerInputMin, setTimerInputMin] = useState<number>(5);
  const [timerSecondsLeft, setTimerSecondsLeft] = useState<number>(300);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);

  // Stopwatch interval
  useEffect(() => {
    let interval: any;
    if (swRunning) {
      interval = setInterval(() => {
        setSwTime((prev) => prev + 10);
      }, 10);
    }
    return () => clearInterval(interval);
  }, [swRunning]);

  // Countdown Timer interval
  useEffect(() => {
    let interval: any;
    if (timerRunning && timerSecondsLeft > 0) {
      interval = setInterval(() => {
        setTimerSecondsLeft((prev) => prev - 1);
      }, 1000);
    } else if (timerRunning && timerSecondsLeft === 0) {
      setTimerRunning(false);
      showToast('⏰ Timer Countdown Finished!', 'info');
    }
    return () => clearInterval(interval);
  }, [timerRunning, timerSecondsLeft]);

  const formatSw = (ms: number) => {
    const mins = Math.floor(ms / 60000);
    const secs = Math.floor((ms % 60000) / 1000);
    const hundredths = Math.floor((ms % 1000) / 10);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${hundredths.toString().padStart(2, '0')}`;
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const addLap = () => {
    setLaps((prev) => [swTime, ...prev]);
  };

  const startTimer = () => {
    setTimerSecondsLeft(timerInputMin * 60);
    setTimerRunning(true);
  };

  return (
    <div className="space-y-6">
      {/* Mode Switcher */}
      <div className="p-2 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex gap-2">
        <button
          onClick={() => setActiveTab('stopwatch')}
          className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'stopwatch' ? 'bg-indigo-600 text-white shadow-md' : 'text-zinc-600 dark:text-zinc-400'
          }`}
        >
          Stopwatch Mode
        </button>
        <button
          onClick={() => setActiveTab('timer')}
          className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'timer' ? 'bg-indigo-600 text-white shadow-md' : 'text-zinc-600 dark:text-zinc-400'
          }`}
        >
          Countdown Timer
        </button>
      </div>

      {activeTab === 'stopwatch' ? (
        <div className="p-8 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-center space-y-6">
          <div className="font-mono text-5xl sm:text-6xl font-extrabold text-zinc-900 dark:text-white tracking-widest">
            {formatSw(swTime)}
          </div>

          <div className="flex items-center justify-center gap-3">
            <button
              onClick={() => setSwRunning(!swRunning)}
              className={`px-6 py-3 rounded-2xl font-bold text-xs flex items-center gap-2 text-white shadow-md transition-all ${
                swRunning ? 'bg-amber-600 hover:bg-amber-700' : 'bg-emerald-600 hover:bg-emerald-700'
              }`}
            >
              {swRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{swRunning ? 'Pause' : 'Start'}</span>
            </button>

            {swRunning && (
              <button
                onClick={addLap}
                className="px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-1.5"
              >
                <Flag className="w-4 h-4" /> Record Lap
              </button>
            )}

            <button
              onClick={() => {
                setSwRunning(false);
                setSwTime(0);
                setLaps([]);
              }}
              className="px-5 py-3 rounded-2xl bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-bold text-xs flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" /> Reset
            </button>
          </div>

          {/* Laps List */}
          {laps.length > 0 && (
            <div className="max-w-md mx-auto pt-4 border-t border-zinc-200 dark:border-zinc-800 space-y-2">
              <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Recorded Laps ({laps.length})</h4>
              <div className="max-h-48 overflow-y-auto space-y-1 font-mono text-xs">
                {laps.map((lap, i) => (
                  <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-zinc-50 dark:bg-zinc-800/50">
                    <span className="text-zinc-400 font-sans">Lap {laps.length - i}</span>
                    <span className="font-bold text-indigo-600 dark:text-indigo-400">{formatSw(lap)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="p-8 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-center space-y-6">
          <div className="font-mono text-5xl sm:text-6xl font-extrabold text-indigo-600 dark:text-indigo-400 tracking-widest">
            {formatTimer(timerSecondsLeft)}
          </div>

          <div className="flex items-center justify-center gap-3">
            {!timerRunning ? (
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min="1"
                  max="120"
                  value={timerInputMin}
                  onChange={(e) => setTimerInputMin(Number(e.target.value))}
                  className="w-20 p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm font-bold text-center"
                />
                <span className="text-xs font-semibold text-zinc-500">Minutes</span>
                <button
                  onClick={startTimer}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-2 shadow-md"
                >
                  <Play className="w-4 h-4" /> Start Countdown
                </button>
              </div>
            ) : (
              <button
                onClick={() => setTimerRunning(false)}
                className="px-6 py-3 rounded-2xl bg-rose-600 text-white font-bold text-xs flex items-center gap-2"
              >
                <Pause className="w-4 h-4" /> Stop Timer
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
