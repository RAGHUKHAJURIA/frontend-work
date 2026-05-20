'use client';

import React from 'react';
import { 
  UserCircle, 
  Search, 
  FileText, 
  PenTool, 
  Navigation, 
  AlertCircle, 
  Users,
  CheckCircle2,
  Loader2
} from 'lucide-react';

interface AgentNode {
  id: string;
  name: string;
  icon: React.ElementType;
}

const agents: AgentNode[] = [
  { id: 'profile', name: 'Profile', icon: UserCircle },
  { id: 'discovery', name: 'Discovery', icon: Search },
  { id: 'doc', name: 'DocIntel', icon: FileText },
  { id: 'draft', name: 'Drafting', icon: PenTool },
  { id: 'track', name: 'Tracking', icon: Navigation },
];

interface AgentPipelineProps {
  activeAgent: string | null;
  completedAgents: string[];
  failedAgents: string[];
}

export function AgentPipeline({ activeAgent, completedAgents, failedAgents }: AgentPipelineProps) {
  return (
    <div className="w-full py-8 px-4 bg-white rounded-3xl border border-warmGray-200 shadow-sm overflow-x-auto">
      <div className="flex items-center justify-between min-w-[600px] relative">
        {/* Connection Line Background */}
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-warmGray-100 -translate-y-1/2 z-0" />
        
        {agents.map((agent, index) => {
          const isActive = activeAgent === agent.id;
          const isComplete = completedAgents.includes(agent.id);
          const isFailed = failedAgents.includes(agent.id);
          const isDormant = !isActive && !isComplete && !isFailed;
          
          const Icon = agent.icon;

          return (
            <div key={agent.id} className="relative z-10 flex flex-col items-center">
              {/* Node */}
              <div 
                className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-500 border-2 ${
                  isComplete 
                    ? 'bg-success border-success text-white' 
                    : isActive 
                    ? 'bg-saffron-500 border-saffron-500 text-white animate-pulse-glow' 
                    : isFailed
                    ? 'bg-danger border-danger text-white'
                    : 'bg-white border-warmGray-200 text-warmGray-400'
                }`}
              >
                {isComplete ? (
                  <CheckCircle2 className="w-8 h-8" />
                ) : isActive ? (
                  <Loader2 className="w-8 h-8 animate-spin-slow" />
                ) : (
                  <Icon className="w-8 h-8" />
                )}
              </div>

              {/* Label */}
              <div className="mt-3 text-center">
                <p className={`text-[10px] font-bold uppercase tracking-widest ${
                  isActive ? 'text-saffron-600' : isComplete ? 'text-success' : 'text-warmGray-400'
                }`}>
                  {agent.name}
                </p>
                {isActive && (
                  <span className="text-[8px] text-saffron-400 animate-pulse font-medium">Running...</span>
                )}
              </div>

              {/* Branching Nodes for Rejection/Family (simplified as markers) */}
              {agent.id === 'track' && (
                <div className="absolute -bottom-10 flex gap-4">
                  <div className="flex items-center gap-1 opacity-50">
                    <AlertCircle className="w-3 h-3" />
                    <span className="text-[8px] font-bold uppercase">Rejection</span>
                  </div>
                  <div className="flex items-center gap-1 opacity-50">
                    <Users className="w-3 h-3" />
                    <span className="text-[8px] font-bold uppercase">Family</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
