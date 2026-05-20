'use client';

import React, { useState, useEffect } from 'react';
import { useTranslation } from '@/context/TranslationContext';
import { useAuth } from '@/context/AuthContext';
import { ValidationProgress } from '@/components/ValidationProgress';
import { AgentPipeline } from '@/components/AgentPipeline';
import { useSearchParams, useRouter } from 'next/navigation';
import { validateDocuments, getDocumentChecklist } from '@/lib/api';
import { 
  Upload, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  Loader2, 
  ShieldCheck,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';
import type { DocumentType, LayerResult } from '@/types';

export default function DocumentsPage() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const router = useRouter();
  const isDemo = searchParams.get('demo') === 'true';

  const [requiredDocs, setRequiredDocs] = useState<DocumentType[]>([]);
  const [uploadedDocs, setUploadedDocs] = useState<Record<string, File | null>>({});
  const [isValidating, setIsValidating] = useState(false);
  const [healthScore, setHealthScore] = useState(0);
  const [layers, setLayers] = useState<LayerResult[]>([]);

  useEffect(() => {
    if (isDemo) {
      setRequiredDocs(['aadhaar', 'income_certificate', 'marksheet', 'bank_passbook']);
    } else if (user) {
      getDocumentChecklist(user.uid)
        .then(res => setRequiredDocs(res.required as any))
        .catch(console.error);
    }
  }, [isDemo, user]);

  const handleFileUpload = (type: string, file: File) => {
    setUploadedDocs(prev => ({ ...prev, [type]: file }));
  };

  const startValidation = async () => {
    setIsValidating(true);
    setLayers([]);
    setHealthScore(0);

    if (isDemo) {
      // Mock sequential validation for demo
      const mockLayers = [
        { layer: 1, name: 'Cross-doc Consistency', passed: true, issues: [], confidence: 98 },
        { layer: 2, name: 'Freshness Validation', passed: true, issues: [], confidence: 100 },
        { layer: 3, name: 'Issuing Authority', passed: true, issues: [], confidence: 95 },
        { layer: 4, name: 'Face Match', passed: true, issues: [], confidence: 92 },
        { layer: 5, name: 'Digital Signature', passed: true, issues: [], confidence: 100 },
        { layer: 6, name: 'Address Consistency', passed: true, issues: [], confidence: 89 },
        { layer: 7, name: 'QR/Barcode Verification', passed: true, issues: [], confidence: 99 },
      ];

      for (let i = 0; i < mockLayers.length; i++) {
        await new Promise(r => setTimeout(r, 800));
        setLayers(prev => [...prev, mockLayers[i]]);
        setHealthScore(Math.floor(((i + 1) / 7) * 94));
      }
      
      setTimeout(() => {
        router.push(`/draft/demo-app-001?demo=true`);
      }, 2000);
    } else {
      // Actual API call logic would go here
    }
  };

  const isAllUploaded = requiredDocs.length > 0 && requiredDocs.every(doc => uploadedDocs[doc]);

  return (
    <div className="bg-base min-h-screen py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
           <div className="flex-1">
              <button 
                onClick={() => router.back()}
                className="flex items-center gap-2 text-warmGray-400 font-bold uppercase tracking-widest text-[10px] mb-4 hover:text-charcoal transition-colors"
              >
                 <ArrowLeft className="w-4 h-4" /> Back to Scholarships
              </button>
              <h1 className="text-5xl font-display font-bold text-charcoal tracking-tight">
                 Document Intelligence
              </h1>
              <p className="text-charcoal/50 text-lg mt-2">
                 Our DocIntelligenceAgent validates your files against 7 criteria to prevent rejection.
              </p>
           </div>

           {/* Health Score Ring */}
           <div className="relative w-32 h-32 flex items-center justify-center bg-white rounded-full shadow-card border border-warmGray-100">
              <svg className="w-full h-full -rotate-90">
                 <circle cx="64" cy="64" r="56" fill="transparent" stroke="#f5f5f0" strokeWidth="8" />
                 <circle 
                    cx="64" cy="64" r="56" 
                    fill="transparent" 
                    stroke={healthScore > 80 ? '#16A34A' : healthScore > 60 ? '#F97316' : '#DC2626'} 
                    strokeWidth="8" 
                    strokeDasharray="351.8"
                    style={{ 
                       strokeDashoffset: 351.8 - (351.8 * healthScore) / 100,
                       transition: 'stroke-dashoffset 0.8s ease-out'
                    }}
                 />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                 <span className="text-3xl font-display font-black text-charcoal">{healthScore}%</span>
                 <span className="text-[8px] font-bold uppercase tracking-widest text-warmGray-400">Health</span>
              </div>
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
           {/* Upload Section */}
           <div className="lg:col-span-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                 {requiredDocs.map((doc) => (
                    <div key={doc} className="group relative bg-white border-2 border-dashed border-warmGray-200 rounded-3xl p-8 hover:border-saffron-500 hover:bg-saffron-50/30 transition-all text-center flex flex-col items-center">
                       {uploadedDocs[doc] ? (
                          <div className="animate-fade-in flex flex-col items-center">
                             <div className="w-16 h-16 bg-success rounded-2xl flex items-center justify-center text-white mb-4 shadow-glow-green">
                                <CheckCircle2 className="w-8 h-8" />
                             </div>
                             <span className="font-bold text-charcoal mb-1 line-clamp-1">{uploadedDocs[doc]?.name}</span>
                             <span className="text-[10px] font-bold text-warmGray-400 uppercase tracking-widest">{doc.replace(/_/g, ' ')}</span>
                             <button 
                                onClick={() => setUploadedDocs(prev => ({ ...prev, [doc]: null }))}
                                className="mt-4 text-[10px] font-bold text-danger uppercase tracking-widest hover:underline"
                             >
                                Remove
                             </button>
                          </div>
                       ) : (
                          <>
                             <div className="w-16 h-16 bg-warmGray-100 rounded-2xl flex items-center justify-center text-warmGray-400 mb-4 group-hover:bg-saffron-100 group-hover:text-saffron-500 transition-colors">
                                <Upload className="w-8 h-8" />
                             </div>
                             <h4 className="font-bold text-charcoal mb-2 uppercase text-xs tracking-widest">{doc.replace(/_/g, ' ')}</h4>
                             <p className="text-[10px] text-warmGray-400 leading-tight mb-6">Upload PDF or high-quality image of your {doc.replace(/_/g, ' ')}.</p>
                             <input 
                                type="file" 
                                className="absolute inset-0 opacity-0 cursor-pointer" 
                                onChange={(e) => e.target.files?.[0] && handleFileUpload(doc, e.target.files[0])}
                             />
                             <div className="px-4 py-2 bg-charcoal text-white text-[10px] font-bold uppercase rounded-lg">Browse Files</div>
                          </>
                       )}
                    </div>
                 ))}
              </div>

              {!isValidating && (
                <div className="mt-12 p-8 bg-charcoal rounded-[3rem] text-white flex flex-col md:flex-row items-center justify-between gap-8">
                   <div className="flex items-center gap-6">
                      <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center">
                         <ShieldCheck className="w-8 h-8 text-saffron-500" />
                      </div>
                      <div>
                         <h4 className="text-xl font-display font-bold">Ready for Validation?</h4>
                         <p className="text-white/40 text-sm">Once uploaded, we'll run 7-layer verification.</p>
                      </div>
                   </div>
                   <button 
                      disabled={!isAllUploaded}
                      onClick={startValidation}
                      className={`px-12 py-5 rounded-2xl font-bold text-lg flex items-center gap-3 transition-all ${
                         isAllUploaded 
                         ? 'bg-saffron-500 hover:bg-saffron-600 shadow-saffron' 
                         : 'bg-white/10 text-white/20 cursor-not-allowed'
                      }`}
                   >
                      Start Analysis
                      <ArrowRight className="w-6 h-6" />
                   </button>
                </div>
              )}
           </div>

           {/* Validation Sidebar */}
           <div className="lg:col-span-1">
              <div className="sticky top-6 space-y-6">
                 {isValidating && (
                    <div className="animate-fade-in">
                       <AgentPipeline activeAgent="doc" completedAgents={['profile', 'discovery']} failedAgents={[]} />
                       <div className="mt-8 bg-white rounded-3xl border border-warmGray-200 p-8 shadow-sm">
                          <div className="flex items-center justify-between mb-8">
                             <h3 className="font-display font-bold text-xl">Verification Stack</h3>
                             <Loader2 className="w-5 h-5 text-saffron-500 animate-spin" />
                          </div>
                          <ValidationProgress layers={layers} isRunning={isValidating} />
                       </div>
                    </div>
                 )}

                 {!isValidating && (
                    <div className="bg-white rounded-3xl border border-warmGray-200 p-8 shadow-sm">
                       <h3 className="font-display font-bold text-xl mb-4">Required List</h3>
                       <div className="space-y-3">
                          {requiredDocs.map(doc => (
                             <div key={doc} className="flex items-center gap-3 text-sm font-medium">
                                <div className={`w-2 h-2 rounded-full ${uploadedDocs[doc] ? 'bg-success' : 'bg-warmGray-200'}`} />
                                <span className={uploadedDocs[doc] ? 'text-charcoal' : 'text-warmGray-400'}>{doc.replace(/_/g, ' ')}</span>
                             </div>
                          ))}
                       </div>
                    </div>
                 )}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
