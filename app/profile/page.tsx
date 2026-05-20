'use client';

import React, { useState, useEffect } from 'react';
import { useTranslation } from '@/context/TranslationContext';
import { useAuth } from '@/context/AuthContext';
import { VoiceInput } from '@/components/VoiceInput';
import { AgentPipeline } from '@/components/AgentPipeline';
import { useSaveResume } from '@/hooks/useSaveResume';
import { useSearchParams, useRouter } from 'next/navigation';
import { submitProfile, getJobStatus } from '@/lib/api';
import { 
  User, 
  GraduationCap, 
  Wallet, 
  FileStack, 
  Search, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft,
  Loader2,
  Sparkles
} from 'lucide-react';
import { DocumentTypeEnum } from '@/types';
import { Navbar } from '@/components/Navbar';

export default function ProfilePage() {
  const { t, language } = useTranslation();
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const router = useRouter();
  const isDemo = searchParams.get('demo') === 'true';

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useSaveResume('profile_form', {
    name: '',
    dob: '',
    category: 'general',
    state: 'MH',
    course: '',
    institute: '',
    aisheCode: '',
    marks: 0,
    income: 0,
    incomeSource: '',
    documentsAvailable: [] as string[],
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [jobId, setJobId] = useState<string | null>(null);

  // Demo seed data
  useEffect(() => {
    if (isDemo && formData.name === '') {
      setFormData({
        name: "Priya Sharma",
        dob: "2004-08-15",
        category: "sc",
        income: 180000,
        state: "MH",
        course: "B.Sc Computer Science",
        institute: "Government College of Arts and Science",
        aisheCode: "C-12345",
        marks: 84,
        incomeSource: 'Farming',
        documentsAvailable: ['aadhaar', 'income_certificate', 'marksheet', 'bank_passbook']
      });
    }
  }, [isDemo, formData.name, setFormData]);

  const handleNext = () => setStep(s => Math.min(s + 1, 5));
  const handlePrev = () => setStep(s => Math.max(s - 1, 1));

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      if (isDemo) {
        // Mock delay for demo
        setTimeout(() => {
          router.push('/scholarships?demo=true');
        }, 3000);
        return;
      }

      const res = await submitProfile({
        userId: user?.uid || 'guest',
        rawInput: JSON.stringify(formData),
        inputSource: 'form',
        language
      });
      const jobId = res.jobId;
      setJobId(jobId);

      // Poll backend until profile job is done, then redirect
      const pollInterval = setInterval(async () => {
        try {
          const jobStatus = await getJobStatus(jobId);
          if (jobStatus.status === 'completed' || jobStatus.status === 'active') {
            clearInterval(pollInterval);
            router.push(`/scholarships?jobId=${jobId}`);
          } else if (jobStatus.status === 'failed') {
            clearInterval(pollInterval);
            setIsSubmitting(false);
            console.error('Profile job failed:', jobStatus.failReason);
          }
        } catch {
          // keep polling silently
        }
      }, 2000);

      // Safety timeout: redirect after 30s regardless
      setTimeout(() => {
        clearInterval(pollInterval);
        if (jobId) router.push(`/scholarships?jobId=${jobId}`);
      }, 30000);

    } catch (e) {
      console.error(e);
      setIsSubmitting(false);
    }
  };

  const updateField = (field: string, value: any) => {
    setFormData((prev: any) => ({ ...prev, [field]: value }));
  };

  const steps = [
    { id: 1, title: 'Personal', icon: User },
    { id: 2, title: 'Academic', icon: GraduationCap },
    { id: 3, title: 'Financial', icon: Wallet },
    { id: 4, title: 'Documents', icon: FileStack },
    { id: 5, title: 'Review', icon: CheckCircle2 },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#FAFAF8]">
      {/* Background blobs and gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-orange-50/40 to-orange-100/40 pointer-events-none" aria-hidden />
      <div className="absolute top-[10%] left-[-10%] w-[600px] h-[600px] bg-orange-200/30 rounded-full blur-[100px] pointer-events-none" aria-hidden />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-orange-200/20 rounded-full blur-[100px] pointer-events-none" aria-hidden />
      
      {/* Navbar */}
      <div className="relative z-50">
        <Navbar />
      </div>

      <div className="relative z-10 pt-32 pb-24 px-6 max-w-4xl mx-auto">
        {/* Step Indicator */}
        <div className="mb-16">
          <div className="flex items-center justify-between relative px-4">
            <div className="absolute top-1/2 left-6 right-6 h-1 bg-stone-100 -translate-y-1/2 z-0 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-orange-400 to-orange-500 transition-all duration-500 ease-out"
                  style={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}
                />
            </div>
            {steps.map((s, idx) => {
              const isActive = step === s.id;
              const isCompleted = step > s.id;
              
              return (
                <div key={s.id} className="relative z-10 flex flex-col items-center group">
                  <div 
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                      isActive ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30 scale-110 -translate-y-1' :
                      isCompleted ? 'bg-white text-orange-500 border-2 border-orange-200 shadow-sm' : 
                      'bg-white text-stone-300 border-2 border-stone-100'
                    }`}
                  >
                    <s.icon className={`w-6 h-6 ${isActive ? 'animate-pulse' : ''}`} />
                  </div>
                  <span className={`absolute -bottom-8 whitespace-nowrap text-[11px] font-bold uppercase tracking-widest transition-colors ${
                    isActive ? 'text-orange-600' :
                    isCompleted ? 'text-zinc-900' : 
                    'text-stone-300'
                  }`}>
                    {s.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {isDemo && (
          <div className="mb-8 bg-orange-50 border border-orange-200 p-4 rounded-2xl flex items-center gap-3 animate-fade-in">
            <Sparkles className="w-6 h-6 text-orange-500" />
            <div>
              <p className="text-sm font-bold text-orange-700 uppercase tracking-tight">Demo Mode Active</p>
              <p className="text-xs text-orange-600">Pre-filled with Priya Sharma's scholarship journey data.</p>
            </div>
          </div>
        )}

        <div className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] border border-white shadow-xl shadow-orange-900/5 p-8 md:p-14 animate-fade-up">
          {isSubmitting ? (
            <div className="py-20 flex flex-col items-center text-center">
              <AgentPipeline activeAgent="profile" completedAgents={[]} failedAgents={[]} />
              <h2 className="text-3xl font-display font-bold mt-12 mb-4">Building Your Profile...</h2>
              <p className="text-zinc-900/50 max-w-sm">Our ProfileAgent is analyzing your inputs and building your digital scholarship twin.</p>
            </div>
          ) : (
            <>
              {/* Step 1: Personal */}
              {step === 1 && (
                <div className="space-y-8">
                  <h2 className="text-4xl font-display font-bold text-zinc-900 tracking-tight">Tell us about you</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-stone-400 uppercase tracking-widest px-1">Full Name</label>
                      <div className="relative">
                        <input 
                          type="text" 
                          value={formData.name}
                          onChange={(e) => updateField('name', e.target.value)}
                          placeholder="e.g. Priya Sharma"
                          className="w-full bg-white border-2 border-stone-100 rounded-2xl p-4 focus:bg-white focus:border-orange-300 focus:ring-4 focus:ring-orange-500/20 transition-all shadow-sm text-zinc-900 font-medium placeholder:text-stone-300" 
                        />
                        <div className="absolute right-2 top-2">
                          <VoiceInput fieldLabel="Name" onTranscript={(t) => updateField('name', t)} />
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-stone-400 uppercase tracking-widest px-1">Date of Birth</label>
                      <input 
                        type="date" 
                        value={formData.dob}
                        onChange={(e) => updateField('dob', e.target.value)}
                        className="w-full bg-white border-2 border-stone-100 rounded-2xl p-4 focus:bg-white focus:border-orange-300 focus:ring-4 focus:ring-orange-500/20 transition-all shadow-sm text-zinc-900 font-medium placeholder:text-stone-300" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-stone-400 uppercase tracking-widest px-1">Category</label>
                      <select 
                        value={formData.category}
                        onChange={(e) => updateField('category', e.target.value)}
                        className="w-full bg-white border-2 border-stone-100 rounded-2xl p-4 focus:bg-white focus:border-orange-300 focus:ring-4 focus:ring-orange-500/20 transition-all shadow-sm text-zinc-900 font-medium appearance-none"
                      >
                        <option value="general">General</option>
                        <option value="sc">SC</option>
                        <option value="st">ST</option>
                        <option value="obc">OBC</option>
                        <option value="ews">EWS</option>
                        <option value="pwd">PWD</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-stone-400 uppercase tracking-widest px-1">State</label>
                      <select 
                        value={formData.state}
                        onChange={(e) => updateField('state', e.target.value)}
                        className="w-full bg-white border-2 border-stone-100 rounded-2xl p-4 focus:bg-white focus:border-orange-300 focus:ring-4 focus:ring-orange-500/20 transition-all shadow-sm text-zinc-900 font-medium appearance-none"
                      >
                        <option value="MH">Maharashtra</option>
                        <option value="KA">Karnataka</option>
                        <option value="UP">Uttar Pradesh</option>
                        <option value="TN">Tamil Nadu</option>
                        {/* Add all Indian states */}
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Academic */}
              {step === 2 && (
                <div className="space-y-8">
                  <h2 className="text-4xl font-display font-bold text-zinc-900 tracking-tight">Academic Journey</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-stone-400 uppercase tracking-widest px-1">Current Course</label>
                      <div className="relative">
                        <input 
                          type="text" 
                          value={formData.course}
                          onChange={(e) => updateField('course', e.target.value)}
                          placeholder="e.g. B.Tech Computer Science"
                          className="w-full bg-white border-2 border-stone-100 rounded-2xl p-4 focus:bg-white focus:border-orange-300 focus:ring-4 focus:ring-orange-500/20 transition-all shadow-sm text-zinc-900 font-medium placeholder:text-stone-300" 
                        />
                        <div className="absolute right-2 top-2">
                          <VoiceInput fieldLabel="Course" onTranscript={(t) => updateField('course', t)} />
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-stone-400 uppercase tracking-widest px-1">Institute Name</label>
                      <div className="relative">
                        <input 
                          type="text" 
                          value={formData.institute}
                          onChange={(e) => updateField('institute', e.target.value)}
                          className="w-full bg-white border-2 border-stone-100 rounded-2xl p-4 focus:bg-white focus:border-orange-300 focus:ring-4 focus:ring-orange-500/20 transition-all shadow-sm text-zinc-900 font-medium placeholder:text-stone-300" 
                        />
                        <div className="absolute right-2 top-2">
                          <VoiceInput fieldLabel="Institute" onTranscript={(t) => updateField('institute', t)} />
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-stone-400 uppercase tracking-widest px-1">AISHE Code (Optional)</label>
                      <input 
                        type="text" 
                        value={formData.aisheCode}
                        onChange={(e) => updateField('aisheCode', e.target.value)}
                        className="w-full bg-white border-2 border-stone-100 rounded-2xl p-4 focus:bg-white focus:border-orange-300 focus:ring-4 focus:ring-orange-500/20 transition-all shadow-sm text-zinc-900 font-medium placeholder:text-stone-300" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-stone-400 uppercase tracking-widest px-1">Previous Year Marks (%)</label>
                      <input 
                        type="number" 
                        value={formData.marks}
                        onChange={(e) => updateField('marks', Number(e.target.value))}
                        className="w-full bg-white border-2 border-stone-100 rounded-2xl p-4 focus:bg-white focus:border-orange-300 focus:ring-4 focus:ring-orange-500/20 transition-all shadow-sm text-zinc-900 font-medium placeholder:text-stone-300" 
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Financial */}
              {step === 3 && (
                <div className="space-y-8">
                  <h2 className="text-4xl font-display font-bold text-zinc-900 tracking-tight">Financial Status</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-stone-400 uppercase tracking-widest px-1">Annual Household Income (INR)</label>
                      <input 
                        type="number" 
                        value={formData.income}
                        onChange={(e) => updateField('income', Number(e.target.value))}
                        className="w-full bg-white border-2 border-stone-100 rounded-2xl p-4 focus:bg-white focus:border-orange-300 focus:ring-4 focus:ring-orange-500/20 transition-all shadow-sm font-bold text-3xl text-orange-600" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-stone-400 uppercase tracking-widest px-1">Primary Income Source</label>
                      <input 
                        type="text" 
                        value={formData.incomeSource}
                        onChange={(e) => updateField('incomeSource', e.target.value)}
                        className="w-full bg-white border-2 border-stone-100 rounded-2xl p-4 focus:bg-white focus:border-orange-300 focus:ring-4 focus:ring-orange-500/20 transition-all shadow-sm text-zinc-900 font-medium placeholder:text-stone-300" 
                      />
                    </div>
                  </div>
                  <div className="bg-sky/5 p-6 rounded-3xl border border-sky/10 flex items-start gap-4">
                     <Sparkles className="w-6 h-6 text-sky shrink-0 mt-1" />
                     <p className="text-sm text-sky-900 leading-relaxed font-medium">
                        Nearly 45% of Indian scholarships are strictly based on annual income. Keeping this accurate ensures we find the best matches.
                     </p>
                  </div>
                </div>
              )}

              {/* Step 4: Documents */}
              {step === 4 && (
                <div className="space-y-8">
                  <h2 className="text-4xl font-display font-bold text-zinc-900 tracking-tight">Your Documents</h2>
                  <p className="text-zinc-900/50">Tick the documents you have ready as physical copies or in DigiLocker.</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {DocumentTypeEnum.options.map((doc) => (
                      <label key={doc} className={`relative p-6 rounded-3xl border-2 transition-all duration-300 cursor-pointer flex flex-col items-center text-center gap-3 ${
                        formData.documentsAvailable.includes(doc) 
                          ? 'bg-gradient-to-b from-orange-50 to-white border-orange-500 text-orange-700 shadow-md shadow-orange-500/20 scale-[1.02]' 
                          : 'bg-white border-stone-100 hover:border-orange-200 hover:shadow-sm hover:scale-[1.01]'
                      }`}>
                        <input 
                          type="checkbox"
                          className="sr-only"
                          checked={formData.documentsAvailable.includes(doc)}
                          onChange={(e) => {
                            const current = [...formData.documentsAvailable];
                            if (e.target.checked) current.push(doc);
                            else {
                                const idx = current.indexOf(doc);
                                current.splice(idx, 1);
                            }
                            updateField('documentsAvailable', current);
                          }}
                        />
                        <FileStack className={`w-8 h-8 ${formData.documentsAvailable.includes(doc) ? 'text-orange-600' : 'text-stone-200'}`} />
                        <span className="text-[10px] font-bold uppercase tracking-tight leading-tight">
                          {doc.replace(/_/g, ' ')}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 5: Review */}
              {step === 5 && (
                <div className="space-y-8">
                  <h2 className="text-4xl font-display font-bold text-zinc-900 tracking-tight">Ready to launch?</h2>
                  <div className="bg-stone-50 rounded-3xl p-8 border border-stone-100 space-y-6">
                    <div className="grid grid-cols-2 gap-8">
                       <div>
                          <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-1">Identity</p>
                          <p className="text-lg font-bold text-zinc-900">{formData.name}</p>
                          <p className="text-xs text-stone-500">{formData.dob} • {formData.category.toUpperCase()}</p>
                       </div>
                       <div>
                          <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-1">Academic</p>
                          <p className="text-lg font-bold text-zinc-900">{formData.marks}% Marks</p>
                          <p className="text-xs text-stone-500 truncate">{formData.course}</p>
                       </div>
                    </div>
                    <div className="pt-6 border-t border-stone-200">
                        <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-2">Documents Ready ({formData.documentsAvailable.length})</p>
                        <div className="flex flex-wrap gap-2">
                           {formData.documentsAvailable.map(d => (
                             <span key={d} className="px-2 py-1 bg-white border border-stone-200 rounded text-[9px] font-bold text-stone-600 uppercase">{d.replace(/_/g, ' ')}</span>
                           ))}
                        </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Footer Controls */}
              <div className="mt-12 flex justify-between items-center pt-8 border-t border-stone-100">
                <button
                  onClick={handlePrev}
                  disabled={step === 1}
                  className={`flex items-center gap-2 px-6 py-4 rounded-2xl font-bold transition-all hover:-translate-x-1 ${
                    step === 1 ? 'opacity-0 pointer-events-none' : 'text-stone-400 hover:text-zinc-900 hover:bg-stone-50'
                  }`}
                >
                  <ArrowLeft className="w-5 h-5" /> Back
                </button>
                
                {step === 5 ? (
                  <button
                    onClick={handleSubmit}
                    className="flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white rounded-[2rem] font-bold text-lg shadow-lg shadow-orange-500/30 transition-all active:scale-95 group hover:scale-105"
                  >
                    Submit Profile
                    <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                  </button>
                ) : (
                  <button
                    onClick={handleNext}
                    className="flex items-center gap-3 px-10 py-5 bg-zinc-900 hover:bg-zinc-900/90 text-white rounded-[2rem] font-bold text-lg shadow-lg shadow-zinc-900/20 transition-all active:scale-95 group hover:scale-105"
                  >
                    Continue
                    <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
