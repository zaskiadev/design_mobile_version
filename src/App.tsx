/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  Clock, 
  TrendingUp, 
  LayoutDashboard, 
  Fingerprint, 
  History, 
  User, 
  LogIn, 
  LogOut, 
  MapPin, 
  Wifi, 
  CheckCircle2, 
  IdCard, 
  ChevronRight, 
  Pencil, 
  Lock, 
  Bell, 
  HelpCircle,
  Filter,
  Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
type Screen = 'HOME' | 'CLOCK_IN' | 'LOGS' | 'ACCOUNT';

interface ActivityLog {
  id: string;
  type: 'IN' | 'OUT';
  location: string;
  time: string;
  relativeDate: string;
}

interface AttendanceHistory {
  date: string;
  day: string;
  checkIn: string;
  checkOut: string;
  status: 'On Time' | 'Late' | 'Absent';
}

// --- Mock Data ---
const RECENT_ACTIVITY: ActivityLog[] = [
  { id: '1', type: 'IN', location: 'Main Office Geo-Fence', time: '08:42 AM', relativeDate: 'Today' },
  { id: '2', type: 'OUT', location: 'Main Office Geo-Fence', time: '05:05 PM', relativeDate: 'Yesterday' },
  { id: '3', type: 'IN', location: 'Main Office Geo-Fence', time: '08:55 AM', relativeDate: 'Yesterday' },
];

const HISTORY: AttendanceHistory[] = [
  { date: 'Oct 26', day: 'Thu', checkIn: '08:55 AM', checkOut: '05:05 PM', status: 'On Time' },
  { date: 'Oct 25', day: 'Wed', checkIn: '09:15 AM', checkOut: '05:30 PM', status: 'Late' },
  { date: 'Oct 24', day: 'Tue', checkIn: '08:50 AM', checkOut: '05:00 PM', status: 'On Time' },
  { date: 'Oct 23', day: 'Mon', checkIn: '--:--', checkOut: '--:--', status: 'Absent' },
];

// --- Shared Components ---

const TopBar = ({ title }: { title?: string }) => (
  <header className="bg-[#EBE9E4] border-b-4 border-black docked full-width top-0 flex justify-between items-center w-full px-6 h-20 fixed z-50">
    <div className="flex items-center gap-4 active:scale-95 duration-200 cursor-pointer">
      <div className="w-8 h-8 border-[3px] border-black flex items-center justify-center">
        <Menu className="text-black w-5 h-5" />
      </div>
      <span className="font-black tracking-tighter uppercase text-2xl text-black">WorkSync.</span>
    </div>
    <div className="flex items-center gap-4">
      {title === 'Attendance History' && (
        <button className="p-2 border-[3px] border-black bg-white text-black active:scale-95 duration-200 hover:bg-black hover:text-white transition-colors">
          <Filter className="w-5 h-5" />
        </button>
      )}
      <div className="active:scale-95 duration-200 cursor-pointer p-1 border-[3px] border-black overflow-hidden w-12 h-12 bg-white">
        <img 
          alt="Profile" 
          className="w-full h-full object-cover grayscale" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBRMfACWhBKcaBpHRommuk7d8l3gWpuPbuVrT0nFoadqFULP0CXcRIOgo_Wlp7zz2cLhv8cg5ttcGVF80Dh3wLZTajFBWe5qjxwpF1P7qBInbvFblpXIyttSEShKB8nwts0a7flxsXtXQio6v9hIUugfPmR0cOp889CleXKScUOhBEng9mgQkQK_EWDw1B3m5OULAIMSUkAns-yslIvG8Ld9q9sSTXqKHnbWopnU7vCDoA9XikXxmd9cBva5BUUxAXyWaei3Xcrpoh4" 
        />
      </div>
    </div>
  </header>
);

const BottomNav = ({ current, setScreen }: { current: Screen, setScreen: (s: Screen) => void }) => {
  const items = [
    { id: 'HOME', icon: LayoutDashboard, label: 'Home' },
    { id: 'CLOCK_IN', icon: Fingerprint, label: 'Clock In' },
    { id: 'LOGS', icon: History, label: 'Logs' },
    { id: 'ACCOUNT', icon: User, label: 'Account' },
  ];

  return (
    <nav className="bg-[#EBE9E4] border-t-4 border-black fixed bottom-0 w-full z-50 flex justify-around items-center px-4 pt-4 pb-8 md:pb-6">
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = current === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setScreen(item.id as Screen)}
            className={`flex flex-col items-center justify-center transition-all duration-150 p-2 ${
              isActive 
                ? 'text-red-600 opacity-100' 
                : 'text-black opacity-30 hover:opacity-100'
            }`}
          >
            <Icon className="w-6 h-6 mb-1" />
            <span className={`text-[11px] font-black uppercase tracking-widest ${isActive ? 'underline underline-offset-4 decoration-2' : ''}`}>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

// --- Screens ---

const Dashboard = () => (
  <motion.main 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    className="flex-1 mt-24 mb-32 px-4 flex flex-col gap-8"
  >
    <section className="px-2">
      <p className="text-[11px] font-black tracking-[0.3em] uppercase opacity-50 mb-1">
        Thursday, Oct 26 • 08:42 AM
      </p>
      <h1 className="hero-text text-5xl">Good morning,<br/><span className="text-stroke-black italic ml-8">Alex</span></h1>
      <p className="text-sm font-bold opacity-80 mt-4 leading-relaxed">You are on schedule for today's shift. Time to make an impact.</p>
    </section>

    <section className="grid grid-cols-2 gap-4">
      {/* Hero Card */}
      <div className="col-span-2 bg-[#EBE9E4] bold-border p-6 flex flex-col">
        <div className="flex justify-between items-start mb-6">
          <span className="label-text">Weekly Hours</span>
          <div className="w-10 h-10 bold-border flex items-center justify-center bg-white">
            <Clock className="w-5 h-5 text-black" />
          </div>
        </div>
        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-[80px] font-black leading-[0.8] tracking-[-0.05em] uppercase text-stroke-black">32.5</span>
          <span className="text-2xl font-black uppercase tracking-tighter">/ 40h</span>
        </div>
        <div className="mt-4 bg-black/10 h-3 border-y-2 border-black w-full overflow-hidden">
          <div className="bg-red-600 h-full w-[81%] border-r-2 border-black"></div>
        </div>
      </div>

      {/* Small Cards */}
      <div className="bg-[#EBE9E4] bold-border p-4 flex flex-col justify-between min-h-[120px]">
        <span className="label-text">On-Time Rate</span>
        <div className="flex items-end justify-between mt-4">
          <span className="text-4xl font-black uppercase tracking-tighter">98%</span>
          <TrendingUp className="text-red-600 w-6 h-6 mb-1" />
        </div>
      </div>
      <div className="bg-[#EBE9E4] bold-border p-4 flex flex-col justify-between min-h-[120px]">
        <span className="label-text">Remaining Leave</span>
        <div className="flex items-baseline gap-1 mt-4">
          <span className="text-4xl font-black uppercase tracking-tighter">14</span>
          <span className="text-[12px] font-black uppercase tracking-widest opacity-50">Days</span>
        </div>
      </div>
    </section>

    <section>
      <h2 className="text-xl font-black uppercase tracking-widest mb-4 border-b-4 border-black pb-2">Recent Activity</h2>
      <div className="flex flex-col">
        {RECENT_ACTIVITY.map((log) => (
          <div key={log.id} className="py-4 border-b-2 border-black/10 flex items-center gap-4 hover:bg-black/5 transition-colors px-2">
            <div className={`w-12 h-12 flex items-center justify-center bold-border bg-white ${log.type === 'IN' ? 'text-red-600' : 'text-black'}`}>
              {log.type === 'IN' ? <LogIn className="w-5 h-5" /> : <LogOut className="w-5 h-5" />}
            </div>
            <div className="flex-1">
              <div className="text-[13px] font-black uppercase tracking-widest">Clocked {log.type === 'IN' ? 'In' : 'Out'}</div>
              <div className="text-[10px] font-bold uppercase opacity-50 mt-1">{log.location}</div>
            </div>
            <div className="text-right flex flex-col items-end">
              <div className="text-lg font-black">{log.time}</div>
              <div className="text-[9px] uppercase tracking-[0.2em] font-black opacity-50 mt-1">{log.relativeDate}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  </motion.main>
);

const ClockInScreen = () => {
  const [sliderPosition, setSliderPosition] = useState(0);
  const [isClockedIn, setIsClockedIn] = useState(false);

  const handleSlider = (e: React.MouseEvent | React.TouchEvent) => {
    // Basic slider animation logic could go here
    // For this app, we'll just simulate a successful slide
    setIsClockedIn(true);
  };

  return (
    <motion.main 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="flex-1 mt-20 mb-32 px-6 pt-8 flex flex-col items-center"
    >
      <div className="text-center mb-8 w-full border-b-4 border-black pb-6">
        <h1 className="hero-text text-[64px] tracking-tighter leading-none mb-2">08:42<span className="text-stroke-black italic">AM</span></h1>
        <p className="label-text opacity-50 mt-4">Thursday, October 26</p>
      </div>

      <div className="w-full aspect-[3/4] max-h-[400px] bold-border bg-[#EBE9E4] p-2 mb-8 relative">
        <div className="w-full h-full border-[3px] border-black overflow-hidden relative bg-black/10">
          <img 
            alt="Camera Feed" 
            className="w-full h-full object-cover grayscale" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBaJIO0DX-6h9uoxb-5RxCItRCiOsDqi-nrTV5I8bmcvUQC-GT6CoeC0mHfNSktnVRYPa0du_-Ss_rD-ygEYH6s1lwFdHGkmuM-RxehK-JyXRZqZlTqwXfi8cwjOlIF9GN6sAz1L_BkJCVcdv0OadT_VbBRIBeOZMVdGGs15a8Hz-_QDLgvGh9wYPWebyMbU4K4ep0BE5Nc0HzFeztTNe2xf43TVgAEIcpuKTQ5k2Jrxo4Kp7nfowjVe7w1-WhyI9NGaPYJxBl0oI0l" 
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-48 h-64 border-2 border-red-600 relative">
              <div className="absolute -top-1 -left-1 w-6 h-6 border-t-4 border-l-4 border-red-600" />
              <div className="absolute -top-1 -right-1 w-6 h-6 border-t-4 border-r-4 border-red-600" />
              <div className="absolute -bottom-1 -left-1 w-6 h-6 border-b-4 border-l-4 border-red-600" />
              <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-4 border-r-4 border-red-600" />
              <motion.div 
                animate={{ y: [0, 256, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute top-0 left-0 w-full h-[2px] bg-red-600" 
              />
            </div>
          </div>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-red-600 text-white px-4 py-2 flex items-center gap-2 border-[3px] border-black">
            <div className="w-2 h-2 bg-white animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-widest">Face Detected</span>
          </div>
        </div>
      </div>

      <div className="w-full flex justify-between border-b-2 border-black/10 pb-2 mb-2">
        <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40">GPS Location</span>
        <span className="text-[10px] font-black uppercase tracking-widest">Verified (HQ Zone) <CheckCircle2 className="inline w-3 h-3 text-red-600 ml-1" /></span>
      </div>
      <div className="w-full flex justify-between border-b-2 border-black/10 pb-2 mb-10">
        <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40">Office Network</span>
        <span className="text-[10px] font-black uppercase tracking-widest">Connected <CheckCircle2 className="inline w-3 h-3 text-red-600 ml-1" /></span>
      </div>

      <div className="w-full h-16 bold-border bg-white p-1 relative flex items-center shadow-[4px_4px_0_rgba(0,0,0,1)]">
        <div className="absolute inset-0 flex items-center justify-center pl-10 pointer-events-none">
          <span className="text-[11px] font-black uppercase tracking-[0.3em] opacity-30">Slide to Clock In</span>
        </div>
        <motion.div 
          drag="x"
          dragConstraints={{ left: 0, right: 260 }}
          onDragEnd={(_, info) => {
            if (info.offset.x > 150) setIsClockedIn(true);
          }}
          className="w-12 h-12 bg-red-600 text-white flex items-center justify-center bold-border cursor-grab active:cursor-grabbing z-10 hover:bg-black transition-colors"
        >
          <Fingerprint className="w-6 h-6" />
        </motion.div>
      </div>

      <AnimatePresence>
        {isClockedIn && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-6"
          >
            <div className="bg-white bold-border p-8 flex flex-col items-center max-w-xs w-full shadow-[8px_8px_0_rgba(0,0,0,1)]">
              <div className="w-20 h-20 bold-border bg-black text-white flex items-center justify-center mb-6">
                <CheckCircle2 className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl font-black uppercase tracking-tighter mb-4 text-center">Clocked In!</h2>
              <p className="text-sm font-bold opacity-80 text-center mb-8 border-t-2 border-black/10 pt-4">Shift started at 08:42 AM.<br/>Have a great day, Alex.</p>
              <button 
                onClick={() => setIsClockedIn(false)}
                className="w-full py-4 bg-red-600 text-white font-black uppercase tracking-widest active:scale-95 transition-transform bold-border hover:bg-black"
              >
                Dismiss
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.main>
  );
};

const LogsScreen = () => (
  <motion.main 
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    className="flex-1 mt-24 mb-32 px-4 flex flex-col gap-6 max-w-3xl mx-auto w-full"
  >
    <div className="flex justify-between items-end mb-2">
      <div>
        <h1 className="hero-text text-5xl">History</h1>
        <p className="text-sm font-bold opacity-80 mt-4 leading-relaxed tracking-tight">Review your recent check-ins and check-outs.</p>
      </div>
      <div className="border-[3px] border-black px-4 py-2 flex items-center gap-2 cursor-pointer active:scale-95 transition-transform bg-white hover:bg-black hover:text-white">
        <span className="text-[12px] font-black uppercase tracking-widest">October 2023</span>
        <ChevronRight className="w-4 h-4 rotate-90" />
      </div>
    </div>

    <div className="grid grid-cols-3 gap-4 border-t-4 border-black pt-4 mb-4 mt-2">
      {[
        { label: 'Days Worked', val: '21', color: 'text-red-600' },
        { label: 'Hours Logged', val: '168', color: 'text-black' },
        { label: 'Late Arrivals', val: '1', color: 'text-black' },
      ].map((card, i) => (
        <div key={i} className="flex flex-col items-start justify-center">
          <span className={`text-5xl font-black tracking-tighter ${card.color}`}>{card.val}</span>
          <span className="text-[9px] font-black opacity-50 uppercase tracking-[0.2em] mt-2">{card.label}</span>
        </div>
      ))}
    </div>

    <div className="border-t-4 border-black pt-2">
      <div className="grid grid-cols-4 gap-4 py-4 border-b-2 border-black text-[10px] font-black uppercase tracking-[0.2em] opacity-40">
        <div className="col-span-2">Date</div>
        <div>Time</div>
        <div className="text-right">Status</div>
      </div>
      <div className="flex flex-col">
        {HISTORY.map((row, i) => (
          <div key={i} className="grid grid-cols-4 gap-4 py-4 items-center hover:bg-black/5 transition-colors border-b-2 border-black/10">
            <div className="col-span-2">
              <div className="text-[13px] font-black uppercase">{row.date}, {row.day}</div>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-widest">
                <LogIn className="w-3 h-3 text-red-600" /> {row.checkIn}
              </div>
              <div className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-widest">
                <LogOut className="w-3 h-3 opacity-50" /> {row.checkOut}
              </div>
            </div>
            <div className="flex justify-end">
              <span className={`px-2 py-1 text-[9px] font-black uppercase tracking-widest ${
                row.status === 'On Time' ? 'border-[2px] border-black bg-white text-black' :
                row.status === 'Late' ? 'bg-black text-white' :
                'bg-red-600 text-white'
              }`}>
                {row.status}
              </span>
            </div>
          </div>
        ))}
      </div>
      <button className="w-full py-6 text-[11px] font-black tracking-widest uppercase text-red-600 underline underline-offset-4 decoration-2 hover:bg-black hover:text-white transition-colors border-b-2 border-black/10">
        Load More
      </button>
    </div>
  </motion.main>
);

const AccountScreen = () => (
  <motion.main 
    initial={{ opacity: 0, scale: 1.05 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 1.05 }}
    className="flex-1 mt-24 mb-32 px-6 flex flex-col gap-8 max-w-lg mx-auto w-full"
  >
    <section className="border-b-4 border-black pb-8 flex flex-col items-center text-center">
      <div className="relative w-40 h-40 mb-6">
        <div className="w-full h-full border-[3px] border-black overflow-hidden bg-black/10">
          <img 
            className="w-full h-full object-cover grayscale" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3wVwrcFQgbdErrtd3uj1vZwj1MelAj2tV1x-dDvOqT5d8wpeWSPLeRtlgI34396fcW1vCXPj9ZHdJlaVTJVAoAF3yPK-k2rG_-bEak-o2wkgIaGwKzQ_vqrfD_OHfhWWXVDNiZb666N-BX-ZyhsxGsV5CGnkFCAqI0XhnvVCfLXHAyjDvyLBeXKKDANEhqW3NJlqIaxpCR-3fO2EkLBB_8jKpXr3RhplTKkhzWy-UUwYCod3vuDMO2iSgtiU5fo8P1mVPBMMvr4-j" 
          />
        </div>
        <button className="absolute -bottom-2 -right-2 w-12 h-12 bg-red-600 text-white flex items-center justify-center border-[3px] border-black hover:bg-black transition-colors">
          <Pencil className="w-4 h-4" />
        </button>
      </div>
      <h2 className="text-4xl font-black uppercase tracking-tighter mt-4 leading-none">Marcus Johnson</h2>
      <p className="text-sm font-bold opacity-80 mt-2">Senior Product Designer</p>
      <div className="border-[3px] border-black px-4 py-2 mt-4 inline-flex items-center gap-2 bg-white">
        <IdCard className="w-4 h-4 text-red-600" />
        <span className="text-[12px] font-black tracking-widest uppercase">EMP-8472</span>
      </div>
    </section>

    <div className="flex flex-col">
      {[
        { label: 'Personal Information', icon: User },
        { label: 'Change Password', icon: Lock },
        { label: 'Notification Settings', icon: Bell },
        { label: 'Help Center', icon: HelpCircle },
      ].map((item, i) => (
        <button key={i} className="flex items-center justify-between py-5 border-b-2 border-black/10 hover:border-black transition-colors group">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 border-[3px] border-black flex items-center justify-center text-black group-hover:bg-black group-hover:text-white transition-colors duration-300">
              <item.icon className="w-5 h-5" />
            </div>
            <span className="text-[12px] font-black tracking-widest uppercase">{item.label}</span>
          </div>
          <ChevronRight className="w-5 h-5 opacity-30 group-hover:opacity-100 transition-opacity" />
        </button>
      ))}
    </div>

    <button className="w-full mt-4 flex items-center justify-center gap-2 py-6 border-[3px] border-black text-[12px] font-black tracking-widest uppercase hover:bg-red-600 hover:text-white transition-colors bg-white">
      <LogOut className="w-5 h-5" /> Logout
    </button>
  </motion.main>
);

// --- Main App ---

export default function App() {
  const [screen, setScreen] = useState<Screen>('HOME');

  // Prevent scroll when clock-in modal is open is handled by AnimatePresence ideally,
  // but for simplicity we stay on full screen switches.

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <TopBar title={screen === 'LOGS' ? 'Attendance History' : undefined} />
      
      <AnimatePresence mode="wait">
        {screen === 'HOME' && <Dashboard key="home" />}
        {screen === 'CLOCK_IN' && <ClockInScreen key="clock" />}
        {screen === 'LOGS' && <LogsScreen key="logs" />}
        {screen === 'ACCOUNT' && <AccountScreen key="account" />}
      </AnimatePresence>

      <BottomNav current={screen} setScreen={setScreen} />

      {/* Persistent global Clock-In FAB (Only visible on Home) */}
      {screen === 'HOME' && (
        <motion.button 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={() => setScreen('CLOCK_IN')}
          className="fixed bottom-32 right-6 w-16 h-16 bg-red-600 border-[3px] border-black flex items-center justify-center text-white z-40 active:scale-95 transition-transform hover:bg-black"
        >
          <Fingerprint className="w-8 h-8" />
        </motion.button>
      )}
    </div>
  );
}
