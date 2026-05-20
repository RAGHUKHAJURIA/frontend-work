'use client';

import React from 'react';
import type { AgentHealth } from '@/types';
import { Activity, AlertCircle, CheckCircle, Clock, Zap } from 'lucide-react';

interface HealthDashboardProps {
  agents: AgentHealth[];
}

export function HealthDashboard({ agents }: HealthDashboardProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {agents.map((agent) => (
        <div key={agent.name} className="bg-white rounded-3xl border border-warmGray-200 p-6 shadow-sm hover:shadow-md transition-all">
          <div className="flex justify-between items-start mb-4">
            <h4 className="font-display font-bold text-charcoal">{agent.name}</h4>
            <div className={`flex items-center gap-1.5 px-2 py-1 rounded-full ${
              agent.status === 'healthy' ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'
            }`}>
              <div className={`w-1.5 h-1.5 rounded-full ${
                agent.status === 'healthy' ? 'bg-success' : 'bg-danger animate-pulse'
              }`} />
              <span className="text-[10px] font-bold uppercase tracking-tight">{agent.status}</span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <div>
                <p className="text-[10px] font-bold text-warmGray-400 uppercase tracking-widest flex items-center gap-1">
                  <Clock className="w-3 h-3" /> Queue Depth
                </p>
                <p className="text-2xl font-display font-bold text-charcoal">{agent.queueDepth}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold text-warmGray-400 uppercase tracking-widest flex items-center gap-1 justify-end">
                   Error Rate
                </p>
                <p className={`text-lg font-bold ${agent.errorRate > 5 ? 'text-danger' : 'text-success'}`}>
                  {agent.errorRate}%
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-warmGray-50 flex justify-between items-center text-[10px] font-bold uppercase tracking-widest">
              <span className="text-warmGray-400 flex items-center gap-1">
                <Zap className="w-3 h-3" /> Uptime
              </span>
              <span className="text-charcoal">{agent.uptime}%</span>
            </div>

            <div className="h-1 w-full bg-warmGray-100 rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-1000 ${agent.status === 'healthy' ? 'bg-success' : 'bg-danger'}`}
                style={{ width: `${agent.uptime}%` }}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
