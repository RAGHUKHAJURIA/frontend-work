'use client';

import React, { useState, useEffect } from 'react';
import { useTranslation } from '@/context/TranslationContext';
import { useAuth } from '@/context/AuthContext';
import { useSearchParams, useParams } from 'next/navigation';
import { AgentPipeline } from '@/components/AgentPipeline';
import { StatusTimeline } from '@/components/StatusTimeline';
import { db } from '@/lib/firebase';
import { doc, onSnapshot } from 'firebase/firestore';
import { 
  Navigation, 
  MessageSquare, 
  Bell, 
  CheckCircle2, 
  Clock, 
  ExternalLink,
  PhoneCall
} from 'lucide-react';
import type { Application, StateTransition } from '@/types';

export default function TrackPage() {
  const { t } = useTranslation();
  const params = useParams();
  const searchParams = useSearchParams();
  const isDemo = searchParams.get('demo') === 'true';

  const [application, setApplication] = useState<Application | null>(null);

  useEffect(() => {
    if (isDemo) {
      const demoApp: Application = {
        applicationId: 'demo-app-001',
        userId: 'demo-priya-001',
        schemeId: 'priya-match-1',
        state: 'SUBMITTED',
        createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
        updatedAt: new Date().toISOString(),
        stateHistory: [
          { from: 'PENDING', to: 'PROFILED', timestamp: new Date(Date.now() - 86400000 * 2).toISOString(), agentName: 'ProfileAgent' },
          { from: 'PROFILED', to: 'DISCOVERED', timestamp: new Date(Date.now() - 86400000 * 1.5).toISOString(), agentName: 'DiscoveryAgent' },
          { from: 'DISCOVERED', to: 'VALIDATING', timestamp: new Date(Date.now() - 86400000 * 1.2).toISOString(), agentName: 'DocIntelAgent' },
          { from: 'VALIDATING', to: 'SUBMITTED', timestamp: new Date(Date.now() - 86400000 * 1).toISOString(), agentName: 'DraftingAgent', note: 'Sent to NSP Portal' },
        ],
        disbursementConfirmed: false
      };
      setApplication(demoApp);
    } else if (params.id) {
      const unsub = onSnapshot(doc(db, 'applications', params.id as string), (doc) => {
        if (doc.exists()) {
          setApplication(doc.data() as Application);
        }
      });
      return () => unsub();
    }
  }, [isDemo, params.id]);

  if (!application) return null;

  return (
    <div className="bg-base min-h-screen py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
           <div>
              <div className="flex items-center gap-2 mb-2">
                 <div className="px-3 py-1 bg-saffron-500 text-white text-[10px] font-bold uppercase rounded-full tracking-widest shadow-saffron animate-pulse">
                    Tracking Live
                 </div>
                 <span className="text-xs font-bold text-warmGray-400 uppercase tracking-widest">App ID: {application.applicationId}</span>
              </div>
              <h1 className="text-5xl font-display font-bold text-charcoal tracking-tight">
                 Application Journey
              </h1>
           </div>

           <div className="flex items-center gap-4">
              <button className="flex items-center gap-2 px-6 py-3 bg-white border border-warmGray-200 rounded-2xl font-bold text-charcoal hover:bg-warmGray-50 transition-all shadow-sm">
                 <Bell className="w-5 h-5 text-saffron-500" />
                 Notify Me
              </button>
              <button className="flex items-center gap-2 px-6 py-3 bg-charcoal text-white rounded-2xl font-bold hover:bg-charcoal/90 transition-all shadow-lg">
                 <ExternalLink className="w-5 h-5" />
                 View on Portal
              </button>
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
           {/* Pipeline & Timeline */}
           <div className="lg:col-span-2 space-y-12">
              <AgentPipeline 
                activeAgent={application.state === 'SUBMITTED' ? 'track' : null} 
                completedAgents={['profile', 'discovery', 'doc', 'draft']} 
                failedAgents={[]} 
              />

              <div className="bg-white rounded-[3rem] border border-warmGray-100 shadow-sm p-12">
                 <div className="flex items-center justify-between mb-12">
                    <h3 className="text-2xl font-display font-bold">Status History</h3>
                    <div className="flex items-center gap-2 text-success text-xs font-bold uppercase tracking-widest">
                       <CheckCircle2 className="w-4 h-4" /> All Agents Healthy
                    </div>
                 </div>
                 <StatusTimeline history={application.stateHistory} currentState={application.state} />
              </div>
           </div>

           {/* Side Details */}
           <div className="lg:col-span-1 space-y-8">
              {/* WhatsApp History */}
              <div className="bg-white rounded-3xl border border-warmGray-100 p-8 shadow-sm">
                 <div className="flex items-center gap-3 mb-8">
                    <div className="w-10 h-10 bg-[#25D366]/10 rounded-xl flex items-center justify-center">
                       <MessageSquare className="w-6 h-6 text-[#25D366]" />
                    </div>
                    <div>
                       <h4 className="font-bold">WhatsApp Updates</h4>
                       <p className="text-[10px] text-warmGray-400 font-bold uppercase tracking-widest">Live Feed</p>
                    </div>
                 </div>

                 <div className="space-y-6">
                    {[
                      { time: '1 day ago', msg: 'Application submitted to NSP. Reference: MH2024-883' },
                      { time: '2 days ago', msg: 'Document verification passed. Ready for submission.' },
                      { time: '3 days ago', msg: 'DiscoveryAgent found 3 new matches for you!' }
                    ].map((item, i) => (
                      <div key={i} className="flex gap-4 group">
                         <div className="w-px h-12 bg-warmGray-100 group-last:hidden ml-1" />
                         <div className="space-y-1">
                            <p className="text-[10px] font-bold text-warmGray-400 uppercase tracking-tighter">{item.time}</p>
                            <p className="text-xs text-charcoal/80 leading-relaxed">{item.msg}</p>
                         </div>
                      </div>
                    ))}
                 </div>
              </div>

              {/* CSC Support */}
              <div className="bg-sky/5 border border-sky/10 rounded-3xl p-8">
                 <div className="flex items-center gap-3 mb-6">
                    <PhoneCall className="w-6 h-6 text-sky" />
                    <h4 className="font-bold text-sky-900">Need Help?</h4>
                 </div>
                 <p className="text-sm text-sky-800/70 mb-6">
                    If your application is stuck, we can schedule a call with the nearest <strong>Common Service Centre (CSC)</strong> in your district.
                 </p>
                 <button className="w-full py-4 bg-white text-sky-900 border border-sky-200 rounded-2xl font-bold hover:bg-sky-100 transition-all flex items-center justify-center gap-2">
                    Locate Nearest CSC
                 </button>
              </div>

              {/* PFMS Info */}
              <div className="bg-warmGray-50 border border-warmGray-100 rounded-3xl p-8">
                 <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-bold text-warmGray-400 uppercase tracking-widest">Payment Tracker (PFMS)</span>
                    <Clock className="w-4 h-4 text-warmGray-200" />
                 </div>
                 <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-warmGray-300" />
                    <span className="text-sm font-bold text-charcoal">Awaiting Disbursement</span>
                 </div>
                 <p className="text-[10px] text-warmGray-400 mt-2">Next check scheduled for Oct 12, 2024.</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
