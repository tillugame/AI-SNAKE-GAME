import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Terminal, Activity, Zap, ShieldAlert, Cpu, Radio } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-neon-cyan flex flex-col p-4 font-sans overflow-hidden max-w-[1024px] max-h-[768px] mx-auto static-noise crt-flicker">
      <div className="scanline" />
      
      {/* Header */}
      <header className="flex justify-between items-center mb-4 border-b-2 border-neon-magenta pb-2 px-2 glitch-tear">
        <div className="font-mono font-black text-3xl text-neon-magenta uppercase tracking-tighter flex items-center gap-2">
          <Terminal className="w-6 h-6" />
          SNAKE_PROTOCOL <span className="text-neon-cyan text-sm font-normal tracking-widest">// V2.4_STABLE</span>
        </div>
        <div className="bg-neon-magenta/20 border border-neon-magenta text-neon-magenta px-4 py-1 text-[10px] font-mono uppercase tracking-[0.2em] animate-pulse">
          OPERATOR_LINK: ESTABLISHED
        </div>
      </header>

      {/* Main Grid */}
      <main className="grid grid-cols-[260px_1fr_220px] grid-rows-[1fr_100px] gap-4 flex-grow overflow-hidden">
        
        {/* DATA_STREAM (Playlist) */}
        <section className="bg-surface border-2 border-neon-cyan/50 flex flex-col overflow-hidden relative group">
          <div className="absolute top-0 left-0 w-full h-1 bg-neon-cyan animate-pulse" />
          <div className="p-3 border-b border-neon-cyan/30 flex justify-between items-center bg-neon-cyan/5">
            <span className="text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
              <Radio className="w-3 h-3" /> DATA_STREAM
            </span>
            <span className="text-neon-magenta text-[10px] font-mono">03_NODES</span>
          </div>
          <div className="p-3 space-y-1 overflow-y-auto font-mono">
            {[
              { id: '1', title: 'NEON_PULSE', artist: 'AGENT_01', active: true },
              { id: '2', title: 'DIGITAL_DRIFT', artist: 'NEURAL_B', active: false },
              { id: '3', title: 'SYNTH_STORM', artist: 'VOID_L', active: false },
            ].map((track) => (
              <div 
                key={track.id}
                className={`flex flex-col p-2 cursor-pointer transition-all border ${
                  track.active ? 'bg-neon-cyan text-black border-neon-cyan' : 'bg-transparent border-neon-cyan/20 hover:border-neon-cyan/60 text-neon-cyan'
                }`}
              >
                <div className="text-xs font-bold truncate tracking-tighter">{track.title}</div>
                <div className={`text-[9px] truncate ${track.active ? 'text-black/70' : 'text-neon-cyan/50'}`}>{track.artist}</div>
              </div>
            ))}
          </div>
          <div className="mt-auto p-2 border-t border-neon-cyan/30 text-[8px] text-neon-cyan/40 font-mono">
            ENCRYPTION: AES-256_ACTIVE
          </div>
        </section>

        {/* EXECUTION_CHAMBER (Game) */}
        <section className="bg-surface border-2 border-neon-magenta/50 flex flex-col overflow-hidden relative glitch-tear">
          <div className="p-3 border-b border-neon-magenta/30 flex justify-between items-center bg-neon-magenta/5">
            <span className="text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
              <Activity className="w-3 h-3" /> EXECUTION_CHAMBER
            </span>
            <span className="text-neon-magenta text-[10px] font-mono animate-pulse">STATUS: CRITICAL</span>
          </div>
          <div className="flex-grow flex items-center justify-center p-2 bg-[radial-gradient(#200_1px,transparent_1px)] bg-[size:20px_20px]">
            <SnakeGame />
          </div>
        </section>

        {/* METRICS_CORE (Stats) */}
        <section className="bg-surface border-2 border-neon-cyan/50 flex flex-col overflow-hidden">
          <div className="p-3 border-b border-neon-cyan/30 bg-neon-cyan/5">
            <span className="text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
              <Cpu className="w-3 h-3" /> METRICS_CORE
            </span>
          </div>
          <div className="flex-grow flex flex-col font-mono">
            <div className="p-4 border-b border-neon-cyan/20">
              <div className="text-[9px] uppercase text-neon-cyan/60 mb-1">DATA_HARVEST</div>
              <div className="text-4xl font-black text-neon-cyan leading-none tracking-tighter">01,420</div>
            </div>
            <div className="p-4 border-b border-neon-cyan/20">
              <div className="text-[9px] uppercase text-neon-cyan/60 mb-1">MAX_EFFICIENCY</div>
              <div className="text-3xl font-black text-neon-magenta leading-none tracking-tighter">09,850</div>
            </div>
            <div className="p-4">
              <div className="text-[9px] uppercase text-neon-cyan/60 mb-1">SYNC_MULT</div>
              <div className="text-3xl font-black text-neon-cyan leading-none tracking-tighter">X07</div>
            </div>
            <div className="mt-auto p-3 text-center text-[9px] text-neon-magenta font-bold animate-pulse border-t border-neon-cyan/20">
              <ShieldAlert className="w-3 h-3 inline mr-1" /> SYSTEM_OVERLOAD_IMMUTABLE
            </div>
          </div>
        </section>

        {/* AUDIO_INTERFACE (Music) */}
        <section className="col-span-3 bg-surface border-2 border-neon-cyan/80 overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-[2px] bg-neon-cyan shadow-[0_0_10px_#00FFFF]" />
          <MusicPlayer />
        </section>
      </main>
      
      <footer className="mt-2 flex justify-between items-center px-2 text-[8px] font-mono text-neon-cyan/30 uppercase tracking-[0.5em]">
        <span>VOID_LOGIC_INDUSTRIES // NO_RIGHTS_RESERVED</span>
        <span>LOCATION: [REDACTED]</span>
      </footer>
    </div>
  );
}
