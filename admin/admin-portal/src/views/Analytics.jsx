import React, { useState } from 'react';
import { useToast } from '../components/Toast';

export default function Analytics() {
  const [timeframe, setTimeframe] = useState('weekly');
  const { addToast } = useToast();

  const handleExport = (reportType) => {
    addToast(`Exporting ${reportType} report as CSV...`);
  };

  return (
    <div className="space-y-8 animate-toast-in">
      {/* Dashboard Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-outline-variant/10 pb-4">
        <div>
          <h3 className="text-xl font-headline font-black text-primary uppercase">Analytics Overview</h3>
          <p className="text-xs text-on-surface-variant">Real-time performance tracking for Osogbo Logistics Hub</p>
        </div>
        <div className="flex items-center gap-2 bg-surface-container-highest p-1 rounded-xl self-start">
          <button 
            onClick={() => setTimeframe('today')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              timeframe === 'today' ? 'bg-surface-container-lowest text-primary shadow-sm' : 'text-on-surface-variant hover:bg-surface-container-high'
            }`}
          >
            Today
          </button>
          <button 
            onClick={() => setTimeframe('weekly')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              timeframe === 'weekly' ? 'bg-surface-container-lowest text-primary shadow-sm' : 'text-on-surface-variant hover:bg-surface-container-high'
            }`}
          >
            Weekly
          </button>
          <button 
            onClick={() => setTimeframe('monthly')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              timeframe === 'monthly' ? 'bg-surface-container-lowest text-primary shadow-sm' : 'text-on-surface-variant hover:bg-surface-container-high'
            }`}
          >
            Monthly
          </button>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <span className="material-symbols-outlined text-secondary-container p-2.5 bg-secondary-fixed rounded-xl">payments</span>
            <span className="text-on-tertiary-fixed-variant text-xs font-bold bg-tertiary-fixed-dim/20 px-2 py-0.5 rounded-full flex items-center gap-0.5">
              +12.5% <span className="material-symbols-outlined text-xs">trending_up</span>
            </span>
          </div>
          <p className="text-on-surface-variant text-[10px] font-bold uppercase tracking-widest mb-1">Total Revenue</p>
          <h4 className="text-xl font-headline font-black text-primary">₦4,280,500</h4>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <span className="material-symbols-outlined text-primary p-2.5 bg-primary-fixed rounded-xl">package_2</span>
            <span className="text-on-tertiary-fixed-variant text-xs font-bold bg-tertiary-fixed-dim/20 px-2 py-0.5 rounded-full flex items-center gap-0.5">
              +8.2% <span className="material-symbols-outlined text-xs">trending_up</span>
            </span>
          </div>
          <p className="text-on-surface-variant text-[10px] font-bold uppercase tracking-widest mb-1">Total Orders</p>
          <h4 className="text-xl font-headline font-black text-primary">1,842</h4>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <span className="material-symbols-outlined text-primary p-2.5 bg-primary-fixed rounded-xl">group</span>
            <span className="text-error text-xs font-bold bg-error-container/20 px-2 py-0.5 rounded-full flex items-center gap-0.5">
              -2.4% <span className="material-symbols-outlined text-xs">trending_down</span>
            </span>
          </div>
          <p className="text-on-surface-variant text-[10px] font-bold uppercase tracking-widest mb-1">Active Drivers</p>
          <h4 className="text-xl font-headline font-black text-primary">86</h4>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <span className="material-symbols-outlined text-primary p-2.5 bg-primary-fixed rounded-xl">schedule</span>
            <span className="text-on-tertiary-fixed-variant text-xs font-bold bg-tertiary-fixed-dim/20 px-2 py-0.5 rounded-full flex items-center gap-0.5">
              -15% <span className="material-symbols-outlined text-xs">trending_down</span>
            </span>
          </div>
          <p className="text-on-surface-variant text-[10px] font-bold uppercase tracking-widest mb-1">Avg. Delivery Time</p>
          <h4 className="text-xl font-headline font-black text-primary">34m 20s</h4>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Revenue SVG Chart */}
        <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm flex flex-col justify-between h-[380px]">
          <div className="flex justify-between items-center mb-4">
            <h5 className="text-sm font-headline font-bold text-primary">Revenue Trends</h5>
            <button 
              onClick={() => handleExport('Revenue')}
              className="flex items-center gap-1 text-[10px] font-bold text-primary hover:text-secondary-container transition-colors cursor-pointer border border-outline-variant/30 px-3 py-1.5 rounded-lg"
            >
              <span className="material-symbols-outlined text-sm">ios_share</span>
              EXPORT
            </button>
          </div>
          
          {/* Custom SVG Line Chart */}
          <div className="flex-1 w-full relative">
            <svg viewBox="0 0 500 200" className="w-full h-full text-outline-variant/30">
              {/* Grid Lines */}
              <line x1="30" y1="20" x2="480" y2="20" stroke="currentColor" strokeDasharray="3" strokeWidth="0.5" />
              <line x1="30" y1="65" x2="480" y2="65" stroke="currentColor" strokeDasharray="3" strokeWidth="0.5" />
              <line x1="30" y1="110" x2="480" y2="110" stroke="currentColor" strokeDasharray="3" strokeWidth="0.5" />
              <line x1="30" y1="155" x2="480" y2="155" stroke="currentColor" strokeWidth="0.5" />
              
              {/* Chart Line Path */}
              <path 
                d="M 50 160 Q 120 120 190 90 T 330 60 T 470 30" 
                fill="none" 
                stroke="#fc820c" 
                strokeWidth="4" 
                strokeLinecap="round" 
              />
              <path 
                d="M 50 160 Q 120 120 190 90 T 330 60 T 470 30 L 470 155 L 50 155 Z" 
                fill="url(#revGrad)" 
                opacity="0.1" 
              />
              
              {/* Gradients */}
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#fc820c" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Data points */}
              <circle cx="190" cy="90" r="5" fill="#002651" stroke="#ffffff" strokeWidth="2" />
              <circle cx="330" cy="60" r="5" fill="#002651" stroke="#ffffff" strokeWidth="2" />
              <circle cx="470" cy="30" r="5" fill="#fc820c" stroke="#ffffff" strokeWidth="2" />

              {/* Text labels */}
              <text x="50" y="175" fill="#747780" fontSize="8" textAnchor="middle" fontWeight="bold">MON</text>
              <text x="120" y="175" fill="#747780" fontSize="8" textAnchor="middle" fontWeight="bold">TUE</text>
              <text x="190" y="175" fill="#747780" fontSize="8" textAnchor="middle" fontWeight="bold">WED</text>
              <text x="260" y="175" fill="#747780" fontSize="8" textAnchor="middle" fontWeight="bold">THU</text>
              <text x="330" y="175" fill="#747780" fontSize="8" textAnchor="middle" fontWeight="bold">FRI</text>
              <text x="400" y="175" fill="#747780" fontSize="8" textAnchor="middle" fontWeight="bold">SAT</text>
              <text x="470" y="175" fill="#747780" fontSize="8" textAnchor="middle" fontWeight="bold">SUN</text>

              <text x="25" y="24" fill="#747780" fontSize="8" textAnchor="end" fontWeight="bold">₦800k</text>
              <text x="25" y="69" fill="#747780" fontSize="8" textAnchor="end" fontWeight="bold">₦500k</text>
              <text x="25" y="114" fill="#747780" fontSize="8" textAnchor="end" fontWeight="bold">₦200k</text>
            </svg>
          </div>
        </div>

        {/* Orders by Zone */}
        <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm flex flex-col justify-between h-[380px]">
          <div className="flex justify-between items-center mb-4">
            <h5 className="text-sm font-headline font-bold text-primary">Orders by Zone</h5>
            <button 
              onClick={() => handleExport('Zones')}
              className="flex items-center gap-1 text-[10px] font-bold text-primary hover:text-secondary-container transition-colors cursor-pointer border border-outline-variant/30 px-3 py-1.5 rounded-lg"
            >
              <span className="material-symbols-outlined text-sm">ios_share</span>
              EXPORT
            </button>
          </div>
          
          <div className="space-y-4 flex-1 flex flex-col justify-center">
            {[
              { zone: 'Oja-Oba Market', count: 842, percent: 'w-[85%]', color: 'bg-primary' },
              { zone: 'Oke-Fia', count: 615, percent: 'w-[65%]', color: 'bg-primary' },
              { zone: 'Osogbo GRA', count: 420, percent: 'w-[45%]', color: 'bg-secondary-container' },
              { zone: 'Aregbe Area', count: 210, percent: 'w-[25%]', color: 'bg-primary' }
            ].map((z, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-bold text-on-surface">{z.zone}</span>
                  <span className="text-on-surface-variant font-bold">{z.count} orders</span>
                </div>
                <div className="h-3 w-full bg-surface-container-high rounded-full overflow-hidden">
                  <div className={`h-full ${z.color} ${z.percent} rounded-full`}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Heatmap & Gauge Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Heatmap */}
        <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm flex flex-col justify-between h-[360px]">
          <div className="flex justify-between items-center mb-4">
            <h5 className="text-sm font-headline font-bold text-primary">Peak Delivery Hours</h5>
            <button 
              onClick={() => handleExport('Hours')}
              className="flex items-center gap-1 text-[10px] font-bold text-primary hover:text-secondary-container transition-colors cursor-pointer border border-outline-variant/30 px-3 py-1.5 rounded-lg"
            >
              <span className="material-symbols-outlined text-sm">ios_share</span>
              EXPORT
            </button>
          </div>

          <div className="grid grid-cols-12 gap-2 flex-1 items-center">
            {/* Mock Heatmap blocks */}
            {Array.from({ length: 24 }).map((_, i) => {
              let color = 'bg-primary-fixed-dim/10';
              if (i === 5 || i === 18 || i === 19 || i === 20) color = 'bg-secondary-container';
              else if (i === 6 || i === 7 || i === 8 || i === 16 || i === 17) color = 'bg-secondary-container/70';
              else if (i > 9 && i < 15) color = 'bg-primary-fixed-dim/40';

              return (
                <div 
                  key={i} 
                  className={`h-10 rounded-lg ${color} shadow-sm border border-outline-variant/10 hover:scale-105 transition-all`} 
                  title={`Hour ${i + 1}: Volume Level`}
                />
              );
            })}
          </div>

          <div className="flex justify-between text-[10px] font-bold text-outline uppercase mt-3">
            <span>08:00</span>
            <span>12:00</span>
            <span>16:00</span>
            <span>20:00</span>
          </div>

          <div className="mt-4 flex items-center gap-4 pt-3 border-t border-outline-variant/10">
            <span className="text-xs text-on-surface-variant font-bold">Activity:</span>
            <div className="flex items-center gap-1.5">
              <div className="w-3.5 h-3.5 rounded-md bg-primary-fixed-dim/10"></div>
              <span className="text-[10px] text-outline font-bold uppercase">Low</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3.5 h-3.5 rounded-md bg-secondary-container"></div>
              <span className="text-[10px] text-outline font-bold uppercase">Peak</span>
            </div>
          </div>
        </div>

        {/* Circular Gauge */}
        <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm flex flex-col items-center justify-between h-[360px]">
          <div className="flex justify-between items-center w-full mb-4">
            <h5 className="text-sm font-headline font-bold text-primary">Fleet Utilization</h5>
            <button 
              onClick={() => handleExport('Utilization')}
              className="flex items-center gap-1 text-[10px] font-bold text-primary hover:text-secondary-container transition-colors cursor-pointer border border-outline-variant/30 px-3 py-1.5 rounded-lg"
            >
              <span className="material-symbols-outlined text-sm">ios_share</span>
              EXPORT
            </button>
          </div>

          <div className="relative flex items-center justify-center w-48 h-48 flex-1">
            <svg className="w-full h-full transform -rotate-90">
              <circle className="text-surface-container-high" cx="96" cy="96" fill="transparent" r="80" stroke="currentColor" strokeWidth="16"></circle>
              {/* 75% offset is stroke-dasharray * 0.25 -> 502 * 0.25 = 125 */}
              <circle 
                className="text-secondary-container" 
                cx="96" 
                cy="96" 
                fill="transparent" 
                r="80" 
                stroke="currentColor" 
                strokeDasharray="502" 
                strokeDashoffset="125" 
                strokeWidth="16" 
                strokeLinecap="round"
              ></circle>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-headline font-black text-primary">75%</span>
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Active load</span>
            </div>
          </div>

          <div className="grid grid-cols-2 w-full gap-4 pt-3 border-t border-outline-variant/10 mt-2">
            <div className="flex items-center gap-3 justify-center">
              <div className="w-3.5 h-3.5 rounded-full bg-secondary-container"></div>
              <div>
                <p className="text-[9px] text-outline uppercase font-bold">On Delivery</p>
                <p className="text-xs font-bold text-on-surface">64 Drivers</p>
              </div>
            </div>
            <div className="flex items-center gap-3 justify-center">
              <div className="w-3.5 h-3.5 rounded-full bg-primary-container"></div>
              <div>
                <p className="text-[9px] text-outline uppercase font-bold">In Transit</p>
                <p className="text-xs font-bold text-on-surface">12 Drivers</p>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
