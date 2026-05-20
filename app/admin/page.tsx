'use client';

import React, { useState, useEffect } from 'react';
import { HealthDashboard } from '@/components/HealthDashboard';
import { getHealth } from '@/lib/api';
import { 
  ShieldCheck, 
  Activity, 
  Database, 
  Users, 
  ArrowUpRight, 
  Search,
  Settings,
  Bell
} from 'lucide-react';
import type { AgentHealth } from '@/types';

export default function AdminPage() {
  const [agents, setAgents] = useState<AgentHealth[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Initial fetch
    getHealth().then(res => {
      setAgents(res);
      setIsLoading(false);
    });

    // Refresh every 30s
    const interval = setInterval(() => {
      getHealth().then(setAgents);
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  if (isLoading) return (
    <div className="min-h-screen bg-warmGray-50 flex items-center justify-center">
       <div className="w-12 h-12 bg-charcoal rounded-xl flex items-center justify-center animate-spin">
          <Activity className="w-6 h-6 text-saffron-500" />
       </div>
    </div>
  );

  return (
    <div className="bg-warmGray-50 min-h-screen py-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Admin Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
           <div>
              <div className="flex items-center gap-2 mb-2">
                 <div className="w-8 h-8 bg-charcoal rounded-lg flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5 text-saffron-500" />
                 </div>
                 <span className="text-xs font-bold text-warmGray-400 uppercase tracking-widest">Nayanta Control Center</span>
              </div>
              <h1 className="text-4xl font-display font-bold text-charcoal tracking-tight">System Infrastructure</h1>
           </div>

           <div className="flex items-center gap-4">
              <div className="bg-white p-2 rounded-2xl flex items-center gap-4 border border-warmGray-200">
                 <div className="flex items-center gap-2 px-3 py-1 bg-success/10 text-success text-[10px] font-bold uppercase rounded-full">
                    <div className="w-1.5 h-1.5 rounded-full bg-success" />
                    All Systems Operational
                 </div>
                 <div className="flex -space-x-2">
                    {[1,2,3].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-warmGray-100" />
                    ))}
                 </div>
              </div>
              <button className="p-3 bg-white border border-warmGray-200 rounded-2xl hover:bg-warmGray-50 transition-all">
                 <Settings className="w-5 h-5 text-charcoal/60" />
              </button>
           </div>
        </div>

        {/* Global Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
           {[
             { label: 'Total Applicants', val: '128,492', icon: Users, trend: '+12% this week', color: 'text-sky' },
             { label: 'Funds Disbursed', val: '₹14.2 Cr', icon: Database, trend: '+₹2.1 Cr projected', color: 'text-success' },
             { label: 'Discovery Latency', val: '482ms', icon: Activity, trend: '-14ms from avg', color: 'text-saffron-500' }
           ].map((stat, i) => (
              <div key={i} className="bg-white rounded-[2.5rem] p-8 border border-warmGray-200 shadow-sm">
                 <div className="flex justify-between items-start mb-6">
                    <div className={`w-12 h-12 bg-warmGray-50 rounded-2xl flex items-center justify-center ${stat.color}`}>
                       <stat.icon className="w-6 h-6" />
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-warmGray-300" />
                 </div>
                 <p className="text-[10px] font-bold text-warmGray-400 uppercase tracking-widest mb-1">{stat.label}</p>
                 <h2 className="text-4xl font-display font-black text-charcoal mb-4">{stat.val}</h2>
                 <p className={`text-[10px] font-bold uppercase tracking-tight ${stat.color}`}>{stat.trend}</p>
              </div>
           ))}
        </div>

        {/* Agent Health Grid */}
        <div className="mb-12">
           <div className="flex items-center justify-between mb-8 px-2">
              <h3 className="text-2xl font-display font-bold">Agent Orchestration</h3>
              <button className="text-xs font-bold text-saffron-600 uppercase tracking-widest hover:underline">View All Clusters</button>
           </div>
           <HealthDashboard agents={agents} />
        </div>

        {/* System Logs Preview */}
        <div className="bg-charcoal rounded-[3rem] p-12 text-white shadow-2xl relative overflow-hidden">
           <div className="absolute top-0 right-0 w-64 h-64 bg-saffron-500/5 rounded-bl-[200px]" />
           
           <div className="flex items-center justify-between mb-12">
              <div>
                 <h3 className="text-2xl font-display font-bold mb-2">Real-time Telemetry</h3>
                 <p className="text-white/40 text-sm">Streaming logs from Google Cloud Run clusters.</p>
              </div>
              <div className="relative">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                 <input 
                    type="text" 
                    placeholder="Search logs..."
                    className="bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-6 text-sm focus:ring-2 focus:ring-saffron-500 transition-all w-64"
                 />
              </div>
           </div>

           <div className="space-y-4 font-mono text-[10px]">
              {[
                { time: '14:28:01', tag: 'DOCKER', msg: 'DiscoveryAgent-MH-004 deployed to us-central1' },
                { time: '14:27:55', tag: 'FIREBASE', msg: 'Updated application state: demo-app-001 -> SUBMITTED' },
                { time: '14:27:42', tag: 'GEMINI', msg: 'Batch process completed for 482 documents. Accuracy: 99.4%' },
                { time: '14:27:30', tag: 'AUTH', msg: 'User login detected: user_ID_88291 (Google OAuth)' }
              ].map((log, i) => (
                <div key={i} className="flex gap-6 p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors">
                   <span className="text-white/30 shrink-0">{log.time}</span>
                   <span className="text-saffron-500 font-bold shrink-0">[{log.tag}]</span>
                   <span className="text-white/60">{log.msg}</span>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
}
