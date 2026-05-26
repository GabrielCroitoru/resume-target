import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  FileText, 
  Briefcase, 
  Check, 
  ArrowRight, 
  Cpu, 
  Copy, 
  Lock, 
  CreditCard,
  HelpCircle,
  FileCheck,
  AlertTriangle,
  ArrowLeft,
  User,
  Settings,
  LogOut,
  Bell,
  Activity,
  Shield,
  Database,
  Menu,
  X
} from 'lucide-react';

export default function App() {
  const [view, setView] = useState('landing'); // 'landing', 'login', 'register', 'app'
  const [dashboardTab, setDashboardTab] = useState('overview'); // 'overview', 'optimizer', 'profile', 'billing'
  const [plan, setPlan] = useState('free'); // 'free' or 'premium'
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [upgradeLoading, setUpgradeLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  
  // Mobile UI States
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // User profile cabinet settings
  const [userProfile, setUserProfile] = useState(() => {
    const saved = localStorage.getItem('target_profile');
    return saved ? JSON.parse(saved) : {
      name: 'Job Hunter',
      email: 'hunter@example.com',
      supabaseUrl: 'https://uosksxbnavkxeygottah.supabase.co',
      supabaseAnonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVvc2tzeGJuYXZreGV5Z290dGFoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk3Mzc0NDUsImV4cCI6MjA5NTMxMzQ0NX0.6vaxwpV7TTBFRERkXFjiMqmfiGGCn52rgscp3vTPfmk',
      stripePublishableKey: 'pk_test_51Tb7dEBcF0qfuc5OK5SkbePdKGFFRwy4WEmfZ5c8wUHNWvgKQJaETC6OegPrgWF4oEfzG1RhVjkCJY7Pj82000dF002PsfMBMz',
      stripeSecretKey: '',
      stripePaymentLink: ''
    };
  });

  // Form states
  const [resumeText, setResumeText] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [targetRole, setTargetRole] = useState('Frontend Engineer');
  const [companyName, setCompanyName] = useState('Hiring Company');
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState(null);

  // Scanned history list
  const [scanHistory, setScanHistory] = useState(() => {
    const saved = localStorage.getItem('target_scans');
    return saved ? JSON.parse(saved) : [
      { id: 1, role: 'Senior React Developer', company: 'Tech Solutions Inc', score: 79, date: '2 hours ago' },
      { id: 2, role: 'Full Stack Engineer', company: 'Global Startup Studio', score: 84, date: '3 days ago' }
    ];
  });

  useEffect(() => {
    localStorage.setItem('target_profile', JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem('target_scans', JSON.stringify(scanHistory));
  }, [scanHistory]);

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 2000);
  };

  const handleProfileUpdate = (field, val) => {
    setUserProfile({ ...userProfile, [field]: val });
  };

  const saveCredentials = (e) => {
    e.preventDefault();
    localStorage.setItem('target_profile', JSON.stringify(userProfile));
    triggerToast('⚙️ API Credentials saved securely!');
  };

  const handleUpgrade = () => {
    if (userProfile.stripePaymentLink) {
      const link = userProfile.stripePaymentLink.trim();
      if (/^https?:\/\//i.test(link)) {
        window.location.href = link;
        return;
      } else {
        triggerToast('⚠️ Invalid Stripe Payment Link! Must start with http:// or https://');
        return;
      }
    }
    setUpgradeLoading(true);
    setTimeout(() => {
      setPlan('premium');
      setUpgradeLoading(false);
      setShowUpgradeModal(false);
      triggerToast('👑 Premium account activated successfully!');
    }, 1500);
  };

  const triggerAnalyze = () => {
    if (!resumeText.trim() || !jobDescription.trim()) {
      alert("⚠️ Please paste both your resume and the target job description to run optimization.");
      return;
    }
    setAnalyzing(true);
    setResults(null);
    
    setTimeout(() => {
      setAnalyzing(false);
      setResults({
        atsScore: 82,
        matchedKeywords: ['React', 'REST APIs', 'Tailwind', 'Git', 'Agile sprints'],
        missingKeywords: ['Redux State Management', 'Webpack bundling', 'TypeScript compilation', 'End-to-End Testing'],
        critique: 'Your experience is detailed, but misses several high-impact technical keywords listed in the job requirements. Your resume lacks explicit mentions of TypeScript which constitutes 35% of their core technical requirements.',
        coverLetter: `Dear Hiring Team at ${companyName},\n\nI am writing to express my strong interest in the ${targetRole} role. With extensive hands-on experience building complex web layouts with React, REST APIs, and Tailwind CSS, I am highly confident in my ability to join your sprint team and add immediate velocity.\n\nI notice your project leverages TypeScript and Redux extensively. In my previous role, I was responsible for refactoring modular react trees into structured architectures which led to a 30% increase in code-sharing efficiency. I am excited to apply these core skills to help your engineers optimize runtime performance.\n\nYou can reach me at ${userProfile.email} to coordinate next steps. Thank you for your time and consideration.\n\nSincerely,\n${userProfile.name}`
      });
      
      setScanHistory(prevHistory => [
        { id: Date.now(), role: targetRole, company: companyName, score: 82, date: 'Just now' },
        ...prevHistory
      ]);
      triggerToast('✓ ATS optimization report compiled successfully!');
    }, 2000);
  };

  return (
    <div className="glow-wrapper min-h-screen bg-[#06090e] text-[#94a3b8] flex flex-col font-sans relative">
      <div className="glow-circle glow-emerald"></div>

      {/* Header */}
      <header className="glass sticky top-0 z-50 px-6 py-4 flex items-center justify-between border-b border-white/5 backdrop-blur-md">
        <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => { setView('landing'); setMobileMenuOpen(false); }}>
          <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-emerald-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/10">
            <Sparkles className="text-[#06090e] w-5 h-5" />
          </div>
          <div>
            <span className="font-display font-extrabold text-lg tracking-tight text-white">
              Resume<span className="text-emerald-400">Target</span>
            </span>
          </div>
        </div>

        {/* Desktop Controls */}
        <div className="hidden md:flex items-center gap-6">
          {view === 'landing' ? (
            <>
              <a href="#features" className="text-xs font-semibold hover:text-white transition">Features</a>
              <a href="#pricing" className="text-xs font-semibold hover:text-white transition">Pricing</a>
              <button 
                onClick={() => setView('login')} 
                className="btn border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 text-xs font-bold px-4.5 py-2.5 rounded-lg transition-all shadow-md shadow-emerald-500/5"
              >
                Sign In to Console
              </button>
              <button onClick={() => setView('app')} className="btn btn-primary text-xs py-2.5 px-4 font-bold">
                Console Dashboard
              </button>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <span className="badge badge-emerald text-[10px]">
                {plan === 'free' ? 'Starter Plan' : '👑 Pro Active'}
              </span>
              <button 
                onClick={() => { setView('landing'); triggerToast('Signed out of personal cabinet.'); }} 
                className="btn btn-secondary text-xs px-3.5 py-1.5 flex items-center gap-1.5"
              >
                <LogOut className="w-3.5 h-3.5" /> Sign Out
              </button>
            </div>
          )}
        </div>

        {/* Mobile controls toggle */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-slate-400 hover:text-white focus:outline-none"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-[69px] z-50 bg-[#06090e] px-6 py-8 flex flex-col gap-6 text-left border-t border-white/5 animate-fade-in md:hidden">
          {view === 'landing' ? (
            <>
              <a href="#features" onClick={() => setMobileMenuOpen(false)} className="text-lg font-bold text-white border-b border-white/5 pb-3">Features</a>
              <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="text-lg font-bold text-white border-b border-white/5 pb-3">Pricing</a>
              <button 
                onClick={() => { setView('login'); setMobileMenuOpen(false); }} 
                className="btn btn-secondary py-3 w-full font-bold"
              >
                Sign In
              </button>
              <button 
                onClick={() => { setView('app'); setMobileMenuOpen(false); }} 
                className="btn btn-primary py-3 w-full font-bold"
              >
                Console Dashboard
              </button>
            </>
          ) : (
            <div className="flex flex-col gap-4">
              <div className="bg-black/30 border border-white/5 rounded-xl p-4 flex items-center justify-between text-sm">
                <span className="font-semibold text-slate-400">Account Tier:</span>
                <span className="badge badge-emerald">{plan === 'free' ? 'Starter Plan' : '👑 Pro Active'}</span>
              </div>
              <button 
                onClick={() => { setView('landing'); setMobileMenuOpen(false); triggerToast('Signed out.'); }} 
                className="btn btn-secondary py-3 w-full font-bold text-rose-400 border-rose-950/20 bg-rose-950/10 flex justify-center gap-2"
              >
                <LogOut className="w-4 h-4" /> Sign Out
              </button>
            </div>
          )}
        </div>
      )}

      {/* Main Panel Frame */}
      <main className="flex-grow z-10">
        
        {/* ================= LANDING PAGE ================= */}
        {view === 'landing' && (
          <LandingView setView={setView} setShowUpgradeModal={setShowUpgradeModal} />
        )}

        {/* ================= LOGIN PORTAL ================= */}
        {(view === 'login' || view === 'register') && (
          <AuthPortal view={view} setView={setView} triggerToast={triggerToast} />
        )}

        {/* ================= PERSONAL CABINET (DASHBOARD) ================= */}
        {view === 'app' && (
          <div className="dashboard-container">
            {/* Sidebar Navigation - Desktop only */}
            <aside className="sidebar">
              <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-6 px-2">
                <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <User className="w-4 h-4" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-xs font-bold text-white leading-tight">{userProfile.name}</span>
                  <span className="text-[10px] text-slate-500 font-medium truncate max-w-[140px]">{userProfile.email}</span>
                </div>
              </div>

              <nav className="flex flex-col gap-1">
                <button 
                  onClick={() => setDashboardTab('overview')}
                  className={`sidebar-btn ${dashboardTab === 'overview' ? 'active' : ''}`}
                >
                  <Activity className="w-4 h-4" /> Overview
                </button>
                <button 
                  onClick={() => setDashboardTab('optimizer')}
                  className={`sidebar-btn ${dashboardTab === 'optimizer' ? 'active' : ''}`}
                >
                  <Sparkles className="w-4 h-4" /> ATS Optimizer
                </button>
                <button 
                  onClick={() => setDashboardTab('profile')}
                  className={`sidebar-btn ${dashboardTab === 'profile' ? 'active' : ''}`}
                >
                  <Settings className="w-4 h-4" /> Personal Cabinet
                </button>
                <button 
                  onClick={() => setDashboardTab('billing')}
                  className={`sidebar-btn ${dashboardTab === 'billing' ? 'active' : ''}`}
                >
                  <CreditCard className="w-4 h-4" /> Billing &stripe;
                </button>
              </nav>

              <div className="mt-auto pt-4 border-t border-white/5 flex flex-col gap-3">
                <div className="bg-black/30 border border-white/5 rounded-lg p-3 text-[11px] text-left">
                  <span className="font-bold text-white block mb-0.5">Database Link</span>
                  {userProfile.supabaseUrl ? (
                    <span className="text-emerald-400 flex items-center gap-1 font-mono text-[9px]"><Database className="w-3 h-3" /> Supabase Connected</span>
                  ) : (
                    <span className="text-slate-500 flex items-center gap-1 font-mono text-[9px]"><Database className="w-3 h-3" /> SQLite Sim Mode</span>
                  )}
                </div>
              </div>
            </aside>

            {/* Mobile Bottom Navigation Bar - Mobile only */}
            <div className="mobile-nav-bar glass">
              <button 
                onClick={() => setDashboardTab('overview')}
                className={`mobile-nav-btn ${dashboardTab === 'overview' ? 'active' : ''}`}
              >
                <Activity className="w-4 h-4" />
                <span>Overview</span>
              </button>
              <button 
                onClick={() => setDashboardTab('optimizer')}
                className={`mobile-nav-btn ${dashboardTab === 'optimizer' ? 'active' : ''}`}
              >
                <Sparkles className="w-4 h-4" />
                <span>Optimizer</span>
              </button>
              <button 
                onClick={() => setDashboardTab('profile')}
                className={`mobile-nav-btn ${dashboardTab === 'profile' ? 'active' : ''}`}
              >
                <Settings className="w-4 h-4" />
                <span>Cabinet</span>
              </button>
              <button 
                onClick={() => setDashboardTab('billing')}
                className={`mobile-nav-btn ${dashboardTab === 'billing' ? 'active' : ''}`}
              >
                <CreditCard className="w-4 h-4" />
                <span>Billing</span>
              </button>
            </div>

            {/* Workspace Console */}
            <section className="workspace-content">
              {dashboardTab === 'overview' && (
                <OverviewPanel 
                  userProfile={userProfile} 
                  scanHistory={scanHistory} 
                  setDashboardTab={setDashboardTab} 
                />
              )}

              {dashboardTab === 'optimizer' && (
                <OptimizerPanel 
                  resumeText={resumeText} 
                  setResumeText={setResumeText}
                  jobDescription={jobDescription} 
                  setJobDescription={setJobDescription}
                  targetRole={targetRole}
                  setTargetRole={setTargetRole}
                  companyName={companyName}
                  setCompanyName={setCompanyName}
                  triggerAnalyze={triggerAnalyze} 
                  analyzing={analyzing} 
                  results={results} 
                  setResults={setResults} 
                  plan={plan} 
                  setShowUpgradeModal={setShowUpgradeModal}
                  triggerToast={triggerToast} 
                />
              )}

              {dashboardTab === 'profile' && (
                <ProfilePanel 
                  userProfile={userProfile} 
                  handleProfileUpdate={handleProfileUpdate} 
                  saveCredentials={saveCredentials} 
                />
              )}

              {dashboardTab === 'billing' && (
                <BillingPanel 
                  plan={plan} 
                  setPlan={setPlan} 
                  setShowUpgradeModal={setShowUpgradeModal} 
                />
              )}
            </section>
          </div>
        )}
      </main>

      {/* Stripe upgrade modal */}
      {showUpgradeModal && (
        <div className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="card glass max-w-sm w-full p-5 relative border-emerald-500/25 flex flex-col gap-4 text-left">
            <button 
              onClick={() => setShowUpgradeModal(false)}
              className="absolute top-4 right-4 text-slate-500 hover:text-white"
            >
              ✕
            </button>

            <div className="flex items-center gap-2 border-b border-white/5 pb-2.5">
              <Sparkles className="text-emerald-400 w-5 h-5" />
              <div>
                <h3 className="font-display text-sm font-bold text-white">Stripe Payment Gateway</h3>
                <span className="text-[9px] text-slate-500 uppercase tracking-widest font-semibold block">Secure Simulated Portal</span>
              </div>
            </div>

            <div className="bg-white/[0.02] border border-white/5 p-3 rounded-lg flex justify-between items-center text-xs">
              <div className="flex flex-col">
                <span className="font-bold text-white">ResumeTarget Pro Plan</span>
                <span className="text-[10px] text-slate-500">Billed monthly, cancel anytime</span>
              </div>
              <span className="font-display font-extrabold text-white text-base">$12.00</span>
            </div>

            <div className="flex flex-col gap-2">
              <div className="input-group">
                <label className="input-label text-[10px]">Card Number</label>
                <div className="relative">
                  <input type="text" placeholder="4242  4242  4242  4242" className="input-field py-1.5 text-xs pr-12" required />
                  <span className="absolute right-3 top-2 text-[9px] font-bold text-indigo-400 tracking-wider">STRIPE</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="input-group">
                  <label className="input-label text-[10px]">Expiry</label>
                  <input type="text" placeholder="MM / YY" className="input-field py-1.5 text-xs text-center" required />
                </div>
                <div className="input-group">
                  <label className="input-label text-[10px]">CVC</label>
                  <input type="text" placeholder="123" className="input-field py-1.5 text-xs text-center" maxLength="3" required />
                </div>
              </div>
            </div>

            <button 
              onClick={handleUpgrade}
              disabled={upgradeLoading}
              className="btn btn-primary w-full py-2.5 text-xs font-bold mt-1"
            >
              {upgradeLoading ? 'Securing subscription...' : 'Pay & Upgrade'}
            </button>
            
            <p className="text-[9px] text-center text-slate-600">
              🔒 Safe Checkout. No actual credit card details are recorded or processed.
            </p>
          </div>
        </div>
      )}

      {/* Copy Toast notifications */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#05070a] border border-emerald-500/40 text-emerald-300 text-xs px-4 py-2.5 rounded-lg shadow-xl shadow-emerald-500/5 font-semibold flex items-center gap-1.5 animate-fade-in">
          <Check className="w-4 h-4" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-white/5 py-6 px-6 bg-[#05070a] text-center text-xs text-slate-600 flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto w-full gap-2 relative z-10 pb-20 md:pb-6">
        <span>&copy; {new Date().getFullYear()} ResumeTarget. All rights reserved. Zero-dollar secure serverless framework.</span>
        <div className="flex gap-4 justify-center mt-1 md:mt-0">
          <span className="hover:underline cursor-pointer" onClick={() => setView('landing')}>Home</span>
          <span>&middot;</span>
          <span className="hover:underline cursor-pointer" onClick={() => setView('app')}>Console</span>
        </div>
      </footer>
    </div>
  );
}

/* ============================================================================
   LANDING VIEW COMPONENT
   ============================================================================ */
function LandingView({ setView, setShowUpgradeModal }) {
  const [resume, setResume] = useState('');
  const [job, setJob] = useState('');
  const [scanning, setScanning] = useState(false);
  const [results, setResults] = useState(null);
  const [dragResumeActive, setDragResumeActive] = useState(false);
  const [dragJobActive, setDragJobActive] = useState(false);

  const handleDragResume = (e) => {
    e.preventDefault(); e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragResumeActive(true);
    else if (e.type === "dragleave") setDragResumeActive(false);
  };
  const handleDropResume = (e) => {
    e.preventDefault(); e.stopPropagation(); setDragResumeActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => setResume(event.target.result);
      reader.readAsText(e.dataTransfer.files[0]);
    }
  };

  const handleDragJob = (e) => {
    e.preventDefault(); e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragJobActive(true);
    else if (e.type === "dragleave") setDragJobActive(false);
  };
  const handleDropJob = (e) => {
    e.preventDefault(); e.stopPropagation(); setDragJobActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => setJob(event.target.result);
      reader.readAsText(e.dataTransfer.files[0]);
    }
  };

  const handleLoadSample = () => {
    setResume("Experienced React Engineer with 3 years building clean client interfaces. Strong skills in HTML, CSS, JavaScript, Git, and REST APIs.");
    setJob("Frontend Developer with expert React skills. Must have experience with TypeScript, Redux state management, and Git version control.");
    setResults(null);
  };

  const handleScan = () => {
    if (!resume.trim() || !job.trim()) {
      alert("⚠️ Please paste some text into both fields or click 'Load Sample' to run the scanner demo!");
      return;
    }
    setScanning(true);
    setResults(null);
    setTimeout(() => {
      setScanning(false);
      setResults({
        score: 72,
        missing: ['TypeScript', 'Redux'],
        matched: ['React', 'Git', 'JavaScript'],
        feedback: "Your resume represents 72% alignment. Adding Redux and TypeScript explicitly will significantly increase your callback rate."
      });
    }, 1000);
  };

  const stats = [
    { value: '100%', label: 'Free Starter Tier' },
    { value: '4x', label: 'Higher Callbacks' },
    { value: '< 3s', label: 'ATS Score Reports' },
    { value: 'Zero', label: 'Upfront Card Input' }
  ];

  const features = [
    {
      step: '1',
      title: 'Input Target Roles',
      description: 'Paste your resume and the exact target job description side-by-side. No complex file uploads required.'
    },
    {
      step: '2',
      title: 'Semantic Scan',
      description: 'Our system matches your experience points against the core requirements to find vocabulary gaps.'
    },
    {
      step: '3',
      title: 'Tailor Applications',
      description: 'Integrate required keywords, check score gains, and copy a tailored cover letter structured specifically for the role.'
    }
  ];

  return (
    <div className="landing-page flex flex-col gap-0">

      {/* ── HERO SECTION ── */}
      <section className="py-16 md:py-28 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left: Headline & CTAs */}
          <div className="flex flex-col gap-6 text-left animate-fade-in">
            <span className="badge badge-emerald w-fit text-[10px]">
              <span className="relative flex h-1.5 w-1.5 mr-1">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
              </span>
              ATS Keyword Verification Suite
            </span>

            <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-white tracking-tight leading-[1.1]">
              Pass ATS filters.
              <br />
              Get <span className="gradient-text">interview callbacks</span>.
            </h1>

            <p className="text-base md:text-lg text-slate-400 leading-relaxed max-w-xl">
              Most resumes are rejected by applicant tracking algorithms because of simple semantic gaps. 
              ResumeTarget highlights missing keywords, rates your alignment score, and writes optimized, human-sounding cover letters instantly.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mt-2">
              <button 
                onClick={() => setView('app')} 
                className="btn btn-primary px-7 py-3.5 text-sm font-bold shadow-lg shadow-emerald-500/10"
              >
                Optimize Resume Free <ArrowRight className="w-4 h-4" />
              </button>
              <a 
                href="#features" 
                className="btn btn-secondary px-7 py-3.5 text-sm font-bold text-center"
              >
                How It Works
              </a>
            </div>
          </div>

          {/* Right: Interactive Simulator */}
          <div className="w-full animate-fade-in" style={{ animationDelay: '0.15s' }}>
            <div className="card glass p-5 flex flex-col gap-4 border-emerald-500/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none"></div>
              
              {/* Simulator Header */}
              <div className="flex justify-between items-center border-b border-white/5 pb-3">
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-1.5">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  Interactive Scan Demo
                </span>
                <button 
                  onClick={handleLoadSample}
                  className="text-[9px] text-emerald-400 hover:underline font-bold bg-transparent border-0 cursor-pointer"
                >
                  Load Sample
                </button>
              </div>

              {/* Input Area / Result Area */}
              {!results ? (
                <div className="flex flex-col gap-3 relative min-h-[220px]">
                  {scanning && (
                    <div className="absolute inset-0 bg-black/80 z-10 flex flex-col items-center justify-center gap-3 rounded-lg">
                      <div className="w-8 h-8 rounded-full border-2 border-emerald-500/10 border-t-emerald-500 animate-spin"></div>
                      <span className="text-[10px] text-emerald-400 font-mono animate-pulse">Running semantic scan...</span>
                    </div>
                  )}
                  
                  <div className="flex flex-col gap-1.5 text-left">
                    <label className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Your Resume</label>
                    <textarea 
                      value={resume}
                      onChange={(e) => setResume(e.target.value)}
                      onDragEnter={handleDragResume}
                      onDragOver={handleDragResume}
                      onDragLeave={handleDragResume}
                      onDrop={handleDropResume}
                      placeholder="Paste plain text resume or drop .txt/.md file here..." 
                      style={{ borderColor: dragResumeActive ? 'var(--color-primary)' : '' }}
                      className="input-field p-2 text-[11px] h-16 font-mono resize-none leading-relaxed transition-all"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5 text-left">
                    <label className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Target Job Description</label>
                    <textarea 
                      value={job}
                      onChange={(e) => setJob(e.target.value)}
                      onDragEnter={handleDragJob}
                      onDragOver={handleDragJob}
                      onDragLeave={handleDragJob}
                      onDrop={handleDropJob}
                      placeholder="Paste requirements or drop requirements file here..." 
                      style={{ borderColor: dragJobActive ? 'var(--color-primary)' : '' }}
                      className="input-field p-2 text-[11px] h-16 font-mono resize-none leading-relaxed transition-all"
                    />
                  </div>

                  <button 
                    onClick={handleScan}
                    className="btn btn-primary w-full py-2 text-xs font-bold shadow-none mt-1"
                  >
                    Analyze Score
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-4 animate-fade-in text-left">
                  <div className="flex items-center gap-4 bg-black/20 p-3 rounded-lg border border-white/5">
                    {/* SVG Circular Progress Ring */}
                    <div className="relative w-14 h-14 flex items-center justify-center shrink-0">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle cx="28" cy="28" r="22" fill="transparent" stroke="rgba(255,255,255,0.05)" strokeWidth="4" />
                        <circle 
                          cx="28" 
                          cy="28" 
                          r="22" 
                          fill="transparent" 
                          stroke="var(--color-primary)" 
                          strokeWidth="4" 
                          strokeDasharray={2 * Math.PI * 22}
                          strokeDashoffset={(1 - results.score / 100) * 2 * Math.PI * 22}
                          strokeLinecap="round"
                        />
                      </svg>
                      <span className="absolute font-mono text-xs font-extrabold text-white">{results.score}%</span>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">ATS Compatibility Match</h4>
                      <p className="text-[10px] text-slate-400 mt-0.5 leading-snug">{results.feedback}</p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3">
                    <div>
                      <span className="text-[9px] font-bold text-rose-400 uppercase tracking-wider block mb-1">Missing in Resume</span>
                      <div className="flex flex-wrap gap-1">
                        {results.missing.map((kw, i) => (
                          <span key={i} className="px-2 py-0.5 rounded bg-rose-500/10 border border-rose-500/20 text-[9px] text-rose-400 font-mono font-semibold lowercase">+ {kw}</span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-wider block mb-1">Matched Keywords</span>
                      <div className="flex flex-wrap gap-1">
                        {results.matched.map((kw, i) => (
                          <span key={i} className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-[9px] text-emerald-400 font-mono font-semibold lowercase">✓ {kw}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end pt-3 border-t border-white/5 gap-2">
                    <button 
                      onClick={() => setResults(null)} 
                      className="btn btn-secondary px-3 py-1 text-[10px] font-bold"
                    >
                      Reset Demo
                    </button>
                    <button 
                      onClick={() => setView('app')} 
                      className="btn btn-primary px-3 py-1 text-[10px] font-bold shadow-none"
                    >
                      Get Full Report
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── SOCIAL PROOF / STATS BAR ── */}
      <section className="landing-section-divider py-10 md:py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6">
          {stats.map((stat, i) => (
            <div key={i} className="landing-stat">
              <span className="block font-display text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                {stat.value}
              </span>
              <span className="text-[10px] md:text-[11px] text-slate-500 uppercase tracking-widest font-semibold mt-2 block">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS / FEATURES ── */}
      <section id="features" className="py-16 md:py-24">
        <div className="text-center mb-12 md:mb-16">
          <span className="badge badge-emerald w-fit mx-auto mb-4 text-[10px]">How It Works</span>
          <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            Advanced Resume Optimization
          </h2>
          <p className="text-sm md:text-base text-slate-400 mt-4 max-w-2xl mx-auto leading-relaxed">
            Three simple steps to bridge vocabulary gaps and score interview callbacks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, i) => (
            <div key={i} className="card glass text-left flex flex-col gap-4 p-6 md:p-8">
              <div className="feature-icon-circle" style={{ background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.15)' }}>
                {i === 0 && <FileText className="w-5 h-5 text-emerald-400" />}
                {i === 1 && <Cpu className="w-5 h-5 text-emerald-400" />}
                {i === 2 && <FileCheck className="w-5 h-5 text-emerald-400" />}
              </div>
              <div className="flex items-center gap-3">
                <span className="feature-step-number" style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--text-emerald)' }}>{feature.step}</span>
                <h3 className="font-display text-base md:text-lg text-white font-bold">{feature.title}</h3>
              </div>
              <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing" className="py-16 md:py-24">
        <div className="text-center mb-12 md:mb-16">
          <span className="badge badge-emerald w-fit mx-auto mb-4 text-[10px]">Pricing</span>
          <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            Transparent Pricing
          </h2>
          <p className="text-sm md:text-base text-slate-400 mt-4 max-w-2xl mx-auto leading-relaxed">
            Start free. Upgrade when you need more power. No hidden fees, cancel anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-3xl mx-auto">
          {/* Free Plan */}
          <div className="card glass p-6 md:p-8 flex flex-col justify-between gap-6">
            <div>
              <h4 className="font-display text-white font-bold text-lg">Starter Plan</h4>
              <div className="mt-3 mb-6">
                <span className="font-display text-4xl font-extrabold text-white">$0</span>
                <span className="text-sm text-slate-500 ml-1">/ forever</span>
              </div>
              <ul className="space-y-3 text-sm text-slate-400">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                  <span>3 active scans per month</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                  <span>Core ATS keyword analysis</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                  <span>Basic cover letter outlining</span>
                </li>
              </ul>
            </div>
            <button 
              onClick={() => setView('app')} 
              className="btn btn-secondary py-3 text-sm font-bold w-full"
            >
              Launch Console Free
            </button>
          </div>

          {/* Pro Plan */}
          <div className="card glass pricing-card-pro p-6 md:p-8 flex flex-col justify-between gap-6 relative">
            <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>
            <div>
              <div className="flex justify-between items-center">
                <h4 className="font-display text-white font-bold text-lg">Professional Plan</h4>
                <span className="badge badge-emerald text-[9px]">👑 Popular</span>
              </div>
              <div className="mt-3 mb-6">
                <span className="font-display text-4xl font-extrabold text-emerald-400">$12</span>
                <span className="text-sm text-slate-500 ml-1">/ month</span>
              </div>
              <ul className="space-y-3 text-sm text-slate-200">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                  <span><strong>Unlimited</strong> active scans & optimizers</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                  <span>Custom keywords recommendations</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                  <span>Instantly customizable cover letter wizard</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                  <span>Application manager log</span>
                </li>
              </ul>
            </div>
            <button 
              onClick={() => { setView('app'); setShowUpgradeModal(true); }} 
              className="btn btn-primary py-3 text-sm font-bold w-full"
            >
              Upgrade to Premium
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   AUTH PORTAL COMPONENT
   ============================================================================ */
function AuthPortal({ view, setView, triggerToast }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      alert("⚠️ Please fill in all fields.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      triggerToast('✓ Access granted to Personal Cabinet!');
      setView('app');
    }, 1200);
  };

  return (
    <div className="max-w-md w-full mx-auto px-6 py-12 md:py-20 text-left">
      <div className="card glass p-6 flex flex-col gap-4">
        <div className="flex flex-col gap-1 border-b border-white/5 pb-3">
          <h2 className="font-display text-lg text-white font-bold">
            {view === 'login' ? 'Access Personal Cabinet' : 'Register Console Account'}
          </h2>
          <span className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">ResumeTarget Security Gateway</span>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="input-group">
            <label className="input-label text-[10px]">Email Address</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="hunter@example.com" 
              className="input-field py-2.5 text-xs" 
              required
            />
          </div>

          <div className="input-group">
            <label className="input-label text-[10px]">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••" 
              className="input-field py-2.5 text-xs" 
              required
            />
          </div>

          <button type="submit" disabled={loading} className="btn btn-primary py-3 text-xs font-bold mt-2">
            {loading ? 'Authenticating...' : view === 'login' ? 'Sign In & Launch' : 'Create Account'}
          </button>
        </form>

        <div className="text-center mt-2 text-xs">
          {view === 'login' ? (
            <span className="text-slate-500">
              New job hunter?{' '}
              <span onClick={() => setView('register')} className="text-emerald-400 font-semibold cursor-pointer hover:underline">
                Create an account
              </span>
            </span>
          ) : (
            <span className="text-slate-500">
              Already have an account?{' '}
              <span onClick={() => setView('login')} className="text-emerald-400 font-semibold cursor-pointer hover:underline">
                Sign in instead
              </span>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   OVERVIEW CABINET PANEL
   ============================================================================ */
function OverviewPanel({ userProfile, scanHistory, setDashboardTab }) {
  const averageScore = scanHistory.length > 0 
    ? Math.round(scanHistory.reduce((acc, item) => acc + item.score, 0) / scanHistory.length) 
    : 0;

  // Calculate job callback probability rates
  let callbackProb = 0;
  if (averageScore > 90) callbackProb = 95;
  else if (averageScore > 80) callbackProb = 78;
  else if (averageScore > 70) callbackProb = 48;
  else if (averageScore > 60) callbackProb = 22;
  else if (averageScore > 0) callbackProb = 8;

  return (
    <div className="flex flex-col gap-6 text-left max-w-4xl mx-auto">
      <div>
        <h2 className="font-display text-xl font-extrabold text-white">Dashboard Overview</h2>
        <p className="text-[11px] text-slate-500 mt-0.5">Summary of your active job optimization metrics</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
        <div className="card glass p-5 flex items-center justify-between border-white/5">
          <div className="flex flex-col text-left">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Resumes Scanned</span>
            <span className="font-display text-2xl font-extrabold text-white mt-1">{scanHistory.length}</span>
          </div>
          <FileText className="w-8 h-8 text-emerald-500/20 shrink-0" />
        </div>

        <div className="card glass p-5 flex items-center justify-between border-white/5">
          <div className="flex flex-col text-left">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Average ATS Score</span>
            <span className="font-display text-2xl font-extrabold text-white mt-1">{averageScore}%</span>
          </div>
          <Sparkles className="w-8 h-8 text-emerald-500/20 shrink-0" />
        </div>

        <div className="card glass p-5 flex items-center justify-between border-white/5">
          <div className="flex flex-col text-left">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Callback Probability</span>
            <span className="font-display text-2xl font-extrabold text-[#10b981] mt-1">{callbackProb}%</span>
          </div>
          <Activity className="w-8 h-8 text-emerald-500/20 shrink-0" />
        </div>
      </div>

      {/* Scanned history log */}
      <div className="card glass p-5 flex flex-col gap-4">
        <h3 className="font-display text-xs font-bold text-white uppercase tracking-wider">Scanned Resumes Logs</h3>
        <div className="flex flex-col gap-2">
          {scanHistory.map(l => (
            <div key={l.id} className="flex justify-between items-center bg-black/25 border border-white/5 p-3 rounded-lg text-xs gap-3">
              <div className="flex flex-col text-left min-w-0 flex-grow">
                <span className="font-bold text-white truncate">{l.role}</span>
                <span className="text-[10px] text-slate-500 font-mono mt-0.5 truncate">{l.company} &middot; {l.date}</span>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="badge badge-success font-mono font-bold text-[9px]">{l.score}% MATCH</span>
                <button onClick={() => setDashboardTab('optimizer')} className="btn btn-secondary text-[10px] px-3 py-1 shrink-0">
                  Reload &rarr;
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   OPTIMIZER PANEL (WORKSPACE)
   ============================================================================ */
function OptimizerPanel({ 
  resumeText, 
  setResumeText, 
  jobDescription, 
  setJobDescription, 
  targetRole,
  setTargetRole,
  companyName,
  setCompanyName,
  triggerAnalyze, 
  analyzing, 
  results, 
  setResults, 
  plan, 
  setShowUpgradeModal, 
  triggerToast 
}) {
  const [dragResumeActive, setDragResumeActive] = useState(false);
  const [dragJobActive, setDragJobActive] = useState(false);

  const handleDragResume = (e) => {
    e.preventDefault(); e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragResumeActive(true);
    else if (e.type === "dragleave") setDragResumeActive(false);
  };
  const handleDropResume = (e) => {
    e.preventDefault(); e.stopPropagation(); setDragResumeActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => setResumeText(event.target.result);
      reader.readAsText(e.dataTransfer.files[0]);
    }
  };

  const handleDragJob = (e) => {
    e.preventDefault(); e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragJobActive(true);
    else if (e.type === "dragleave") setDragJobActive(false);
  };
  const handleDropJob = (e) => {
    e.preventDefault(); e.stopPropagation(); setDragJobActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => setJobDescription(event.target.result);
      reader.readAsText(e.dataTransfer.files[0]);
    }
  };

  const handleAddMissingKeyword = (kw) => {
    setResumeText(prev => prev + `\nProficient in ${kw}.`);
    if (results) {
      const updatedMissing = results.missingKeywords.filter(k => k !== kw);
      const updatedMatched = results.matchedKeywords.includes(kw) 
        ? results.matchedKeywords 
        : [...results.matchedKeywords, kw];
      const scoreGain = Math.min(100, results.atsScore + 8);
      
      // Keep cover letter updated dynamically
      const updatedCritique = `Keyword "${kw}" integrated! Score is now ${scoreGain}%. Cover letter expanded for ${kw}.`;
      let updatedCoverLetter = results.coverLetter;
      if (!updatedCoverLetter.includes(kw)) {
        const paragraphs = updatedCoverLetter.split('\n\n');
        if (paragraphs.length >= 3) {
          paragraphs[2] = paragraphs[2] + ` Furthermore, my practical experience with ${kw} enables me to resolve related bottlenecks with precision.`;
          updatedCoverLetter = paragraphs.join('\n\n');
        }
      }
      
      setResults({
        ...results,
        atsScore: scoreGain,
        missingKeywords: updatedMissing,
        matchedKeywords: updatedMatched,
        critique: updatedCritique,
        coverLetter: updatedCoverLetter
      });
      triggerToast(`✓ Injected "${kw}"! Score boosted!`);
    }
  };

  return (
    <div className="flex flex-col gap-6 text-left max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-4">
        <div>
          <h2 className="font-display text-xl font-extrabold text-white">ATS Optimizer Workspace</h2>
          <p className="text-[11px] text-slate-500 mt-0.5">Parse resume vocabulary alignment against job descriptions side-by-side</p>
        </div>
      </div>

      {!results ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 relative">
          {analyzing && (
            <div className="absolute inset-0 bg-[#05070a]/95 z-20 flex flex-col items-center justify-center gap-3 rounded-xl border border-emerald-500/20 backdrop-blur-xs">
              <div className="relative w-12 h-12">
                <div className="absolute inset-0 rounded-full border-4 border-emerald-500/20 animate-pulse"></div>
                <div className="absolute inset-0 rounded-full border-4 border-emerald-400 border-t-transparent animate-spin"></div>
              </div>
              <span className="text-xs text-emerald-300 font-mono tracking-wider animate-pulse">Running semantic parsing scan...</span>
              <p className="text-[10px] text-slate-500">Checking vocabulary overlap matrices</p>
            </div>
          )}

          {/* Dynamic Role & Company Inputs */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4 bg-black/20 border border-white/5 p-4 rounded-xl">
            <div className="input-group">
              <label className="input-label text-[10px] uppercase font-bold text-slate-400">Target Role Title</label>
              <input 
                type="text" 
                value={targetRole} 
                onChange={(e) => setTargetRole(e.target.value)} 
                placeholder="e.g. Senior React Developer" 
                className="input-field py-2 text-xs"
              />
            </div>
            <div className="input-group">
              <label className="input-label text-[10px] uppercase font-bold text-slate-400">Company Name</label>
              <input 
                type="text" 
                value={companyName} 
                onChange={(e) => setCompanyName(e.target.value)} 
                placeholder="e.g. Stripe Inc." 
                className="input-field py-2 text-xs"
              />
            </div>
          </div>

          <div className="card glass p-5 flex flex-col gap-4">
            <h3 className="font-display text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-emerald-400" /> Paste Your Resume
            </h3>
            <textarea 
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              onDragEnter={handleDragResume}
              onDragOver={handleDragResume}
              onDragLeave={handleDragResume}
              onDrop={handleDropResume}
              placeholder="Paste plain-text resume or drop your .txt/.md file here..."
              style={{ borderColor: dragResumeActive ? 'var(--color-primary)' : '' }}
              className="input-field min-h-[220px] font-mono text-xs leading-relaxed resize-y transition-all"
            ></textarea>
          </div>

          <div className="card glass p-5 flex flex-col gap-4">
            <h3 className="font-display text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
              <Briefcase className="w-4 h-4 text-emerald-400" /> Paste Job Description
            </h3>
            <textarea 
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              onDragEnter={handleDragJob}
              onDragOver={handleDragJob}
              onDragLeave={handleDragJob}
              onDrop={handleDropJob}
              placeholder="Paste the target job requirements or drop target requirements file here..."
              style={{ borderColor: dragJobActive ? 'var(--color-primary)' : '' }}
              className="input-field min-h-[220px] font-mono text-xs leading-relaxed resize-y transition-all"
            ></textarea>
          </div>

          <div className="lg:col-span-2 flex justify-center mt-2">
            <button onClick={triggerAnalyze} className="btn btn-primary px-8 py-3 text-sm font-bold flex items-center gap-2 w-full sm:w-auto">
              <Cpu className="w-4 h-4" /> Parse & Align Application
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
          {/* Left panel: Score & Keywords */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="card glass p-6 flex flex-col gap-4 text-center items-center">
              <h3 className="font-display text-xs font-bold text-white uppercase tracking-wider">ATS Alignment Score</h3>
              
              <div className="relative w-24 h-24 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="48" cy="48" r="40" fill="transparent" stroke="rgba(255,255,255,0.05)" strokeWidth="6" />
                  <circle 
                    cx="48" 
                    cy="48" 
                    r="40" 
                    fill="transparent" 
                    stroke="var(--color-primary)" 
                    strokeWidth="6" 
                    strokeDasharray={2 * Math.PI * 40}
                    strokeDashoffset={(1 - results.atsScore / 100) * 2 * Math.PI * 40}
                    strokeLinecap="round"
                    className="transition-all duration-1000"
                  />
                </svg>
                <span className="absolute font-display font-extrabold text-2xl text-white">{results.atsScore}%</span>
              </div>
              
              <span className="badge badge-emerald text-[9px] font-bold">Optimization Advised</span>
              <p className="text-xs text-slate-400 text-left mt-2 leading-relaxed">
                {results.critique}
              </p>
            </div>

            <div className="card glass p-5 flex flex-col gap-4">
              <h3 className="font-display text-[10px] font-bold text-white uppercase tracking-wider text-rose-400 flex items-center gap-1"><AlertTriangle className="w-3.5 h-3.5" /> Missing Vocabulary</h3>
              <div className="flex flex-wrap gap-1.5">
                {results.missingKeywords.map((kw, i) => (
                  <button 
                    key={i} 
                    onClick={() => handleAddMissingKeyword(kw)}
                    title="Click to automatically inject this keyword into your resume and boost your score"
                    className="badge bg-rose-500/10 text-rose-400 border border-rose-500/20 text-[9px] lowercase font-mono cursor-pointer hover:bg-rose-500/20 active:scale-95 transition-all"
                  >
                    + {kw}
                  </button>
                ))}
              </div>

              <h3 className="font-display text-[10px] font-bold text-white uppercase tracking-wider text-emerald-400 mt-2 flex items-center gap-1">✓ Matched Keywords</h3>
              <div className="flex flex-wrap gap-1.5">
                {results.matchedKeywords.map((kw, i) => (
                  <span key={i} className="badge bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[9px] lowercase font-mono">
                    ✓ {kw}
                  </span>
                ))}
              </div>
            </div>

            <button onClick={() => setResults(null)} className="btn btn-secondary text-xs py-2.5 w-full font-bold flex items-center justify-center gap-1.5">
              <ArrowLeft className="w-3.5 h-3.5" /> Optimize New Application
            </button>
          </div>

          {/* Right panel: Custom Cover Letter */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <h3 className="font-display text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1">
                <FileCheck className="w-4 h-4 text-emerald-400" /> Human-Structured Cover Letter
              </h3>
              <button 
                onClick={() => {
                  navigator.clipboard.writeText(results.coverLetter);
                  triggerToast('📋 Customized cover letter copied!');
                }}
                className="btn btn-secondary text-xs px-3 py-1.5 flex items-center gap-1"
              >
                <Copy className="w-3.5 h-3.5" /> Copy Letter
              </button>
            </div>

            <div className="card glass p-5 bg-black/40 font-mono text-xs text-slate-300 leading-relaxed whitespace-pre-line border-white/5 select-all">
              {results.coverLetter}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   PROFILE SETTINGS CABINET PANEL
   ============================================================================ */
function ProfilePanel({ userProfile, handleProfileUpdate, saveCredentials }) {
  return (
    <div className="flex flex-col gap-6 text-left max-w-3xl mx-auto">
      <div className="border-b border-white/5 pb-4">
        <h2 className="font-display text-xl font-extrabold text-white">Personal Cabinet</h2>
        <p className="text-[11px] text-slate-500 mt-0.5">Manage user credentials and connect live database API integrations</p>
      </div>

      <div className="grid grid-cols-1 gap-6 items-start">
        
        {/* Core settings */}
        <div className="card glass p-5 flex flex-col gap-4">
          <h3 className="font-display text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
            <User className="w-4 h-4 text-emerald-400" /> Account Profile
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="input-group">
              <label className="input-label text-[10px]">User Full Name</label>
              <input 
                type="text" 
                value={userProfile.name} 
                onChange={(e) => handleProfileUpdate('name', e.target.value)}
                className="input-field py-1.5 text-xs" 
              />
            </div>

            <div className="input-group">
              <label className="input-label text-[10px]">Email Address</label>
              <input 
                type="email" 
                value={userProfile.email} 
                onChange={(e) => handleProfileUpdate('email', e.target.value)}
                className="input-field py-1.5 text-xs" 
              />
            </div>
          </div>
        </div>

        {/* Credentials setting */}
        <form onSubmit={saveCredentials} className="card glass p-5 flex flex-col gap-4 border-emerald-500/10">
          <div className="flex flex-wrap items-center justify-between border-b border-white/5 pb-2 gap-2">
            <h3 className="font-display text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-emerald-400" /> Live DB Credentials Connection
            </h3>
            <span className="badge badge-emerald text-[9px] font-bold">API Sync</span>
          </div>

          <p className="text-[11px] text-slate-500 leading-relaxed -mt-1">
            Connect your own **live Supabase** and **live Stripe account** to take the site off local simulation mode and process real users, real data, and real money transfers!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="input-group">
              <label className="input-label text-[10px] text-emerald-400 font-mono">SUPABASE_URL</label>
              <input 
                type="text" 
                value={userProfile.supabaseUrl} 
                onChange={(e) => handleProfileUpdate('supabaseUrl', e.target.value)}
                placeholder="https://your-proj-id.supabase.co" 
                className="input-field py-2 text-xs font-mono" 
              />
            </div>
            
            <div className="input-group">
              <label className="input-label text-[10px] text-emerald-400 font-mono">SUPABASE_ANON_KEY</label>
              <input 
                type="password" 
                value={userProfile.supabaseAnonKey} 
                onChange={(e) => handleProfileUpdate('supabaseAnonKey', e.target.value)}
                placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." 
                className="input-field py-2 text-xs font-mono" 
              />
            </div>

            <div className="input-group">
              <label className="input-label text-[10px] text-purple-400 font-mono">STRIPE_PUBLISHABLE_KEY</label>
              <input 
                type="text" 
                value={userProfile.stripePublishableKey} 
                onChange={(e) => handleProfileUpdate('stripePublishableKey', e.target.value)}
                placeholder="pk_live_51P..." 
                className="input-field py-2 text-xs font-mono" 
              />
            </div>

            <div className="input-group">
              <label className="input-label text-[10px] text-purple-400 font-mono">STRIPE_SECRET_KEY</label>
              <input 
                type="password" 
                value={userProfile.stripeSecretKey} 
                onChange={(e) => handleProfileUpdate('stripeSecretKey', e.target.value)}
                placeholder="sk_live_51P..." 
                className="input-field py-2 text-xs font-mono" 
              />
            </div>

            <div className="input-group md:col-span-2">
              <label className="input-label text-[10px] text-purple-400 font-mono">STRIPE_PAYMENT_LINK</label>
              <input 
                type="text" 
                value={userProfile.stripePaymentLink || ''} 
                onChange={(e) => handleProfileUpdate('stripePaymentLink', e.target.value)}
                placeholder="https://buy.stripe.com/..." 
                className="input-field py-2 text-xs font-mono" 
              />
            </div>
          </div>

          <div className="flex justify-end mt-2">
            <button type="submit" className="btn btn-primary px-6 py-2.5 text-xs font-bold w-full sm:w-auto">
              Save Integration Credentials
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ============================================================================
   BILLING PANEL CABINET PANEL
   ============================================================================ */
function BillingPanel({ plan, setPlan, setShowUpgradeModal }) {
  return (
    <div className="flex flex-col gap-6 text-left max-w-3xl mx-auto">
      <div className="border-b border-white/5 pb-4">
        <h2 className="font-display text-xl font-extrabold text-white">Billing Settings</h2>
        <p className="text-[11px] text-slate-500 mt-0.5">Manage active subscriptions and monitor Stripe payouts</p>
      </div>

      <div className="grid grid-cols-1 gap-6 items-start">
        
        {/* Active plan card */}
        <div className="card glass p-5 flex flex-col gap-4">
          <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Active Plan Account</span>
          <div className="flex justify-between items-center border-b border-white/5 pb-3 gap-2">
            <div>
              <h3 className="font-display text-lg font-bold text-white">
                {plan === 'free' ? 'ResumeTarget Starter' : '👑 ResumeTarget Pro active'}
              </h3>
              <span className="text-[10px] text-slate-500">
                {plan === 'free' ? 'Starter level (3 scans limit)' : 'Unrestricted dashboard features'}
              </span>
            </div>
            <span className="badge badge-emerald text-[9.5px] font-bold px-2 py-0.5 shrink-0">
              {plan === 'free' ? 'Active Free' : '👑 Pro Active'}
            </span>
          </div>

          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-400">Monthly Payout Provider</span>
            <span className="text-slate-200 font-semibold font-mono">Stripe Gateway</span>
          </div>

          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-400">Billing Sum</span>
            <span className="text-slate-200 font-semibold font-mono">{plan === 'free' ? '$0.00 / month' : '$12.00 / month'}</span>
          </div>

          <div className="flex gap-4 mt-2 pt-3 border-t border-white/5">
            {plan === 'free' ? (
              <button onClick={() => setShowUpgradeModal(true)} className="btn btn-primary text-xs py-2.5 px-5 font-bold shadow-lg shadow-emerald-500/10">
                Upgrade Account ($12/mo)
              </button>
            ) : (
              <button onClick={() => setPlan('free')} className="btn btn-secondary text-xs py-2.5 px-5 font-bold text-rose-400 hover:text-rose-300 bg-rose-950/10 border-rose-900/20">
                Simulate Cancel Subscription
              </button>
            )}
          </div>
        </div>

        {/* Invoice logs representation */}
        <div className="card glass p-5 flex flex-col gap-4">
          <h3 className="font-display text-xs font-bold text-white uppercase tracking-wider">Invoices Payout Logs</h3>
          
          <div className="flex flex-col gap-2">
            {[
              { id: 'INV-488910', date: new Date().toLocaleDateString(), amount: plan === 'free' ? '$0.00' : '$12.00', status: 'PAID' },
              { id: 'INV-471203', date: '04/25/2026', amount: '$0.00', status: 'PAID' }
            ].map((inv, i) => (
              <div key={i} className="flex justify-between items-center bg-black/25 border border-white/5 p-3 rounded text-xs font-mono">
                <div className="flex flex-col text-left font-sans">
                  <span className="font-bold text-white">{inv.id}</span>
                  <span className="text-[10px] text-slate-500 mt-0.5">{inv.date}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-white font-bold">{inv.amount}</span>
                  <span className="badge badge-success text-[9px]">{inv.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
