import { Navbar } from '@/components/Navbar';
import { HeroCTA } from '@/components/HeroCTA';

export function HeroSection() {
  return (
    <div className="relative bg-[#FAFAF8] overflow-hidden">
      {/* Sky/Clouds-like background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-white to-sky-100/60 pointer-events-none" aria-hidden />
      
      {/* Center glowing fade behind the text */}
      <div className="absolute top-[15%] left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-orange-100/60 rounded-full blur-[120px] pointer-events-none" aria-hidden />

      {/* Soft cloud blobs */}
      <div className="absolute bottom-[50px] left-[-100px] w-[800px] h-[400px] rounded-[100%] bg-white/60 blur-[60px] pointer-events-none" aria-hidden />
      <div className="absolute bottom-[100px] right-[-50px] w-[700px] h-[300px] rounded-[100%] bg-sky-50/50 blur-[80px] pointer-events-none" aria-hidden />

      {/* Light dot grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40 mix-blend-multiply"
        style={{
          backgroundImage: `radial-gradient(circle at center, #d1d5db 1.5px, transparent 1.5px)`,
          backgroundSize: '28px 28px',
        }}
        aria-hidden
      />

      <Navbar />

      {/* Hero Content */}
      <div className="relative z-10 pt-32 pb-28 px-6 flex flex-col items-center text-center">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
            border border-orange-200 bg-orange-50 text-orange-700
            text-xs font-sans font-medium tracking-wide mb-8 animate-fade-up shadow-sm"
          style={{ animationDelay: '0ms' }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
          Unlocking ₹3,500 Cr+ in unclaimed scholarships
        </div>

        {/* Headline */}
        <h1
          className="text-center font-sans font-bold text-charcoal leading-tight
            text-4xl sm:text-5xl lg:text-7xl xl:text-8xl max-w-5xl mx-auto
            animate-fade-up tracking-tight"
          style={{ animationDelay: '150ms' }}
        >
          Your Autonomous{' '}
          <br className="hidden sm:block" />
          <span className="font-serif italic font-normal bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
            Scholarship Journey
          </span>
        </h1>

        {/* Subtext */}
        <p
          className="text-gray-600 text-center text-lg sm:text-xl font-sans font-medium
            max-w-2xl mx-auto mt-6 leading-relaxed animate-fade-up"
          style={{ animationDelay: '300ms' }}
        >
          Nayanta is an end-to-end AI platform that discovers, validates documents, drafts applications, and tracks your funding. From zero awareness to fully funded, in your language.
        </p>

        {/* CTA */}
        <div className="animate-fade-up" style={{ animationDelay: '450ms' }}>
          <HeroCTA />
        </div>
      </div>

      {/* Gradient fade → light section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32
          bg-gradient-to-b from-transparent to-[#F5F7FA]
          pointer-events-none z-10"
        aria-hidden
      />
    </div>
  );
}
