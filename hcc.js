import React, { useState, useEffect, useRef } from 'react';
import { 
  CheckCircle, 
  Star, 
  ArrowRight, 
  Clock, 
  DollarSign, 
  Users, 
  Stethoscope, 
  Activity, 
  Pill, 
  FileText, 
  HeartPulse,
  Menu,
  X,
  ChevronDown,
  ShieldCheck,
  Briefcase,
  MapPin,
  Phone,
  TrendingUp,
  Award,
  Play,
  Check
} from 'lucide-react';

// --- Styles & Fonts ---
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
    
    :root {
      --font-jakarta: 'Plus Jakarta Sans', sans-serif;
      
      /* DAISY UI THEME OVERRIDES (HSL Values) */
      /* These force DaisyUI to use your specific hex codes */
      
      /* Primary: #767FBC (Glaucous) -> 233 34% 60% */
      --p: 233 34% 60%;
      /* Primary Focus (Darker) */
      --pf: 233 34% 50%; 
      /* Primary Content (Text on primary) */
      --pc: 0 0% 100%;

      /* Accent: #52CAF3 (Sky Aqua) -> 195 86% 64% */
      --a: 195 86% 64%;
      /* Accent Focus */
      --af: 195 86% 54%;
      /* Accent Content */
      --ac: 222 47% 11%;

      /* Base-100: White */
      --b1: 0 0% 100%;
      /* Base-200: Slate-50 */
      --b2: 210 40% 98%;
      /* Base-300: Slate-100 */
      --b3: 210 40% 96%;
      
      /* Neutral: Dark Slate */
      --n: 222 47% 11%;
      --nc: 0 0% 100%;

      --rounded-box: 1rem;
      --rounded-btn: 0.5rem;
    }

    body {
      font-family: var(--font-jakarta);
    }

    /* Animations */
    @keyframes float {
      0% { transform: translateY(0px); }
      50% { transform: translateY(-10px); }
      100% { transform: translateY(0px); }
    }
    .animate-float {
      animation: float 4s ease-in-out infinite;
    }
    
    @keyframes scroll {
      0% { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }
    .animate-scroll {
      animation: scroll 30s linear infinite;
    }
  `}</style>
);

// --- Sub-Components ---

const SalaryCalculator = () => {
  const [currentHourly, setCurrentHourly] = useState(15);
  const newHourly = 24;
  const yearlyDiff = (newHourly - currentHourly) * 40 * 52;

  return (
    <div className="card w-full bg-base-100 shadow-xl border border-base-200 relative z-20">
      <div className="card-body">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 bg-success/10 text-success rounded-xl">
            <TrendingUp size={24} />
          </div>
          <div>
            <h3 className="card-title text-lg">Salary Calculator</h3>
            <p className="text-xs text-base-content/60">Estimate your ROI</p>
          </div>
        </div>

        <div className="form-control w-full mb-6">
          <label className="label">
            <span className="label-text font-bold">Current Hourly Wage</span>
            <span className="label-text-alt font-bold text-lg">${currentHourly}/hr</span>
          </label>
          <input 
            type="range" 
            min="10" 
            max="30" 
            step="0.5"
            value={currentHourly} 
            onChange={(e) => setCurrentHourly(parseFloat(e.target.value))}
            className="range range-accent range-sm" 
          />
          <div className="w-full flex justify-between text-xs px-2 mt-2 text-base-content/40">
            <span>$10</span>
            <span>$30</span>
          </div>
        </div>

        <div className="bg-base-200 rounded-xl p-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium">Potential New Salary</span>
            <span className="text-success font-bold text-xl">${(newHourly * 40 * 52).toLocaleString()}/yr</span>
          </div>
          <div className="divider my-1"></div>
          <div className="flex justify-between items-center">
            <span className="font-bold">Yearly Increase</span>
            <span className="text-primary font-extrabold text-2xl">+${yearlyDiff.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const ComparisonTable = () => {
  const features = [
    { name: "Program Cost", us: "$2,500", college: "$12,000+", other: "$3,000+" },
    { name: "Time to Finish", us: "8-12 Weeks", college: "2 Years", other: "6 Months" },
    { name: "Externship", us: "Guaranteed", college: "Optional", other: "Find your own" },
    { name: "Class Schedule", us: "Self-Paced", college: "Fixed", other: "Self-Paced" },
    { name: "Job Support", us: "Lifetime", college: "Limited", other: "None" },
  ];

  return (
    <div className="overflow-x-auto">
      <table className="table table-zebra">
        <thead>
          <tr>
            <th>Features</th>
            <th className="bg-primary/10 text-primary text-center text-lg">HealthCareer Certs</th>
            <th className="text-center opacity-60">Community College</th>
            <th className="text-center opacity-60">Generic Online</th>
          </tr>
        </thead>
        <tbody>
          {features.map((f, i) => (
            <tr key={i}>
              <td className="font-bold">{f.name}</td>
              <td className="text-center bg-primary/5 font-bold">
                {f.name === "Externship" ? (
                  <div className="badge badge-success gap-1 text-white font-bold p-3">
                    <CheckCircle size={14} /> Guaranteed
                  </div>
                ) : f.us}
              </td>
              <td className="text-center opacity-60">{f.college}</td>
              <td className="text-center opacity-60">{f.other}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const LogoTicker = () => {
  const logos = ["CVS Health", "Walgreens", "Quest Diagnostics", "LabCorp", "UnitedHealth", "Kaiser Permanente", "HCA Healthcare", "Concentra"];
  const allLogos = [...logos, ...logos];

  return (
    <div className="w-full bg-base-100 border-y border-base-200 py-8 overflow-hidden relative">
       <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-base-100 to-transparent z-10"></div>
       <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-base-100 to-transparent z-10"></div>
       <div className="flex w-[200%] animate-scroll gap-16 items-center">
          {allLogos.map((logo, i) => (
             <span key={i} className="text-2xl font-bold text-base-content/20 whitespace-nowrap uppercase font-serif italic select-none">{logo}</span>
          ))}
       </div>
    </div>
  );
};

const CurriculumPreview = () => {
  const [activeTab, setActiveTab] = useState(0);
  const modules = [
    { title: "Patient Care", content: "Learn vital signs, patient intake, and medical history documentation. Includes mock patient scenarios.", icon: <HeartPulse /> },
    { title: "Phlebotomy", content: "Master venipuncture techniques, tube orders, and safety protocols. Virtual arm simulation included.", icon: <Activity /> },
    { title: "EKG/ECG", content: "Understand heart anatomy, lead placement, and how to identify common arrhythmias on a strip.", icon: <TrendingUp /> },
    { title: "Law & Ethics", content: "HIPAA compliance, patient privacy rights, and workplace ethics in a clinical setting.", icon: <ShieldCheck /> },
  ];

  return (
    <div className="card bg-base-100 shadow-xl border border-base-200">
      <div className="tabs tabs-boxed bg-transparent p-2 gap-2 overflow-x-auto flex-nowrap justify-start md:justify-center">
        {modules.map((m, i) => (
          <a 
            key={i} 
            onClick={() => setActiveTab(i)}
            className={`tab tab-lg h-auto py-3 px-6 rounded-lg font-bold gap-2 transition-all duration-200 ${activeTab === i ? 'tab-active bg-primary text-white shadow-md' : 'hover:bg-base-200'}`}
          >
            {React.cloneElement(m.icon, { size: 18 })} {m.title}
          </a>
        ))}
      </div>
      <div className="card-body p-8">
         <h4 className="card-title text-xl mb-2">{modules[activeTab].title} Module</h4>
         <p className="opacity-70 mb-6 min-h-[3rem]">{modules[activeTab].content}</p>
         <div className="alert bg-base-200 border-none flex justify-start gap-4">
            <button className="btn btn-circle btn-sm btn-primary btn-outline">
               <Play size={14} fill="currentColor" />
            </button>
            <div>
               <div className="text-xs font-bold opacity-50 uppercase">Sample Lesson</div>
               <div className="font-bold text-sm">Introduction to {modules[activeTab].title}</div>
            </div>
         </div>
      </div>
    </div>
  );
};

const QuizModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  return (
    <div className="modal modal-open modal-bottom sm:modal-middle backdrop-blur-sm z-[100]">
      <div className="modal-box">
        <button onClick={onClose} className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
        
        <div className="text-center pt-4">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-4">
            <Briefcase size={32} />
          </div>
          <h3 className="font-bold text-2xl mb-2">Career Pathfinder</h3>
          <p className="py-4 text-base-content/70">Answer 3 questions to find the certification that fits your lifestyle.</p>
        </div>

        <div className="space-y-3 mt-4">
           {["I enjoy hands-on patient care", "I prefer labs and technology", "I like administrative tasks"].map((option, i) => (
             <button key={i} className="btn btn-outline btn-block justify-between group hover:btn-primary">
               {option}
               <ArrowRight size={16} className="hidden group-hover:block" />
             </button>
           ))}
        </div>
        
        <div className="modal-action justify-center">
          <p className="text-xs text-base-content/40 font-bold tracking-widest">NO EMAIL REQUIRED</p>
        </div>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button onClick={onClose}>close</button>
      </form>
    </div>
  );
};

// --- Main Component ---

const App = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const programs = [
    { title: "Clinical Medical Assistant", icon: <Stethoscope size={24} />, duration: "8-12 Weeks", salary: "$38k - $48k", desc: "Master patient care, phlebotomy, and EKG monitoring.", popular: true, start: "Feb 12" },
    { title: "Pharmacy Technician", icon: <Pill size={24} />, duration: "10-14 Weeks", salary: "$36k - $45k", desc: "Prepare medications and assist pharmacists in retail or hospitals.", popular: false, start: "Feb 15" },
    { title: "Phlebotomy Technician", icon: <Activity size={24} />, duration: "4-6 Weeks", salary: "$35k - $42k", desc: "Specialized training in blood draw procedures and specimen safety.", popular: false, start: "Rolling" },
    { title: "Medical Billing & Coding", icon: <FileText size={24} />, duration: "12-16 Weeks", salary: "$45k - $60k", desc: "Manage health information data. Great for remote work.", popular: false, start: "Feb 20" },
    { title: "Patient Care Technician", icon: <HeartPulse size={24} />, duration: "8-10 Weeks", salary: "$34k - $44k", desc: "Provide direct daily care to patients in hospitals and clinics.", popular: false, start: "Mar 1" }
  ];

  const faqs = [
    { q: "Is financial aid available?", a: "Yes. We offer interest-free payment plans starting at $199/month. We also accept various workforce development grants." },
    { q: "Do I need a degree to apply?", a: "No. You only need a high school diploma or GED to sit for the national certification exams." },
    { q: "How does the externship work?", a: "Once you complete the online coursework, our placement team secures a spot at a local partner clinic (CVS, Walgreens, or local private practices) for you to complete your clinical hours." },
    { q: "Is the certification national?", a: "Yes. We prepare you for the NHA (National Healthcareer Association) exams, which are recognized in all 50 states." }
  ];

  return (
    <div className="font-sans text-base-content bg-base-100 antialiased selection:bg-primary selection:text-white" data-theme="light">
      <GlobalStyles />
      <QuizModal isOpen={quizOpen} onClose={() => setQuizOpen(false)} />

      {/* Urgency Banner (DaisyUI Alert) */}
      <div className="alert alert-neutral rounded-none py-2 flex justify-center text-xs font-bold uppercase tracking-wider border-none text-white">
        <span className="flex items-center gap-2">
          <span className="badge badge-success badge-xs animate-pulse"></span>
          Spring Enrollment Deadline: February 28th — Limited spots.
        </span>
      </div>

      {/* Navbar (DaisyUI Navbar) */}
      <div className={`navbar sticky top-0 z-40 transition-all duration-300 ${isScrolled ? 'glass shadow-sm' : 'bg-base-100'}`}>
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              <Menu size={24} />
            </div>
            {mobileMenuOpen && (
              <ul tabIndex={0} className="menu menu-lg dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-64">
                <li><a>Programs</a></li>
                <li><a>Admissions</a></li>
                <li><a>Tuition</a></li>
                <li><a>Reviews</a></li>
                <li><a className="btn btn-accent text-white mt-2">Apply Now</a></li>
              </ul>
            )}
          </div>
          <a className="btn btn-ghost text-xl hover:bg-transparent px-0 gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary/30">H</div>
            <div className="flex flex-col items-start">
               <span className="text-lg font-extrabold tracking-tight leading-none">HealthCareer<span className="text-primary">Certs</span></span>
               <span className="text-[10px] font-bold uppercase tracking-widest opacity-50">Institute of Health</span>
            </div>
          </a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 font-bold opacity-70 gap-2">
            <li><a>Programs</a></li>
            <li><a>Admissions</a></li>
            <li><a>Tuition</a></li>
            <li><a>Reviews</a></li>
          </ul>
        </div>
        <div className="navbar-end hidden lg:flex">
          <a className="btn btn-accent text-white shadow-lg shadow-accent/30 rounded-xl px-8">Apply Now</a>
        </div>
      </div>

      {/* Hero Section */}
      <div className="hero min-h-[85vh] bg-base-200/50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'radial-gradient(#CFD3E7 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
        
        <div className="hero-content flex-col lg:flex-row gap-12 p-0 w-full max-w-7xl px-6 py-12 z-10">
          {/* Left Text */}
          <div className="text-center lg:text-left lg:w-1/2">
            <div className="badge badge-primary badge-outline gap-2 py-3 px-4 mb-6 font-bold">
               <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span> Spring Enrollment Open
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-extrabold leading-[1.1] mb-6">
              Launch your <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">medical career</span><br/>
              in 8 weeks.
            </h1>
            
            <p className="py-6 text-lg opacity-70 leading-relaxed max-w-xl mx-auto lg:mx-0">
              The only 100% online program with <span className="badge badge-warning gap-1 font-bold mx-1 h-auto py-0.5">guaranteed externships</span>. 
              We don't just certify you; we get you hired.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="btn btn-accent btn-lg text-white shadow-xl shadow-accent/20 rounded-xl">
                View Programs <ArrowRight size={20} />
              </button>
              <button onClick={() => setQuizOpen(true)} className="btn btn-outline btn-lg rounded-xl gap-2 bg-base-100">
                <Play size={18} fill="currentColor" /> How It Works
              </button>
            </div>

            <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 opacity-50 grayscale">
               <span className="text-xs font-bold tracking-widest">FEATURED IN:</span>
               <span className="font-serif italic font-bold text-xl">Forbes</span>
               <span className="font-serif italic font-bold text-xl">WebMD</span>
            </div>
          </div>

          {/* Right Content */}
          <div className="w-full lg:w-1/2 relative">
             <SalaryCalculator />
             
             {/* Floating Badge */}
             <div className="absolute -bottom-6 -right-4 hidden md:flex card bg-base-100 shadow-lg border border-base-200 p-4 flex-row items-center gap-4 animate-float z-30">
                <div className="avatar">
                  <div className="w-12 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                    <img src="https://i.pravatar.cc/150?img=32" />
                  </div>
                </div>
                <div>
                   <p className="text-xs font-bold opacity-50 uppercase">Recent Hire</p>
                   <p className="font-bold text-sm">Sarah J. → CVS Pharmacy</p>
                </div>
             </div>
             
             {/* Blob */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/10 blur-[80px] rounded-full -z-10"></div>
          </div>
        </div>
      </div>

      <LogoTicker />

      {/* Comparison Section */}
      <div className="py-24 bg-base-100">
        <div className="container mx-auto px-6">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              <div>
                 <div className="mb-8">
                    <span className="font-bold text-primary uppercase tracking-wide text-sm">Peek Inside</span>
                    <h2 className="text-3xl font-bold mt-2">What you'll learn.</h2>
                    <p className="opacity-60 mt-2">Interactive modules designed for real-world application.</p>
                 </div>
                 <CurriculumPreview />
              </div>

              <div>
                 <div className="mb-8">
                    <span className="font-bold text-primary uppercase tracking-wide text-sm">Why Us?</span>
                    <h2 className="text-3xl font-bold mt-2">Unbeatable Value.</h2>
                    <p className="opacity-60 mt-2">See how we stack up against the competition.</p>
                 </div>
                 <div className="card bg-base-100 shadow-xl border border-base-200 overflow-hidden">
                   <ComparisonTable />
                 </div>
              </div>
           </div>
        </div>
      </div>

      {/* Roadmap (DaisyUI Steps) */}
      <div className="py-24 bg-base-200">
        <div className="container mx-auto px-6">
           <div className="text-center max-w-3xl mx-auto mb-16">
             <h2 className="text-3xl md:text-4xl font-bold mb-4">Your Journey to Hired</h2>
             <p className="opacity-60 text-lg">Streamlined from enrollment to employment.</p>
           </div>
           
           <ul className="steps steps-vertical lg:steps-horizontal w-full">
              {[
                 { t: "Enroll Online", d: "No prerequisites" },
                 { t: "Learn Skills", d: "8-12 weeks self-paced" },
                 { t: "Externship", d: "Guaranteed placement" },
                 { t: "Get Certified", d: "Pass NHA exam" },
                 { t: "Get Hired", d: "Avg salary $45k+" }
              ].map((s, i) => (
                 <li key={i} className={`step ${i < 2 ? 'step-primary' : ''}`}>
                    <div className="flex flex-col items-center p-4 bg-base-100 rounded-xl shadow-sm border border-base-300 mt-4 lg:mt-0 min-w-[150px]">
                        <span className="font-bold text-lg">{s.t}</span>
                        <span className="text-xs opacity-60">{s.d}</span>
                    </div>
                 </li>
              ))}
           </ul>
        </div>
      </div>

      {/* Programs Grid */}
      <div id="programs" className="py-24 bg-base-100">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
             <div>
               <h2 className="text-3xl md:text-4xl font-bold mb-4">Certification Programs</h2>
               <p className="opacity-60 text-lg">Select a path to view tuition and curriculum.</p>
             </div>
             <button className="btn btn-link btn-primary no-underline hover:opacity-80 p-0">View Full Catalog <ArrowRight size={16} /></button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {programs.map((prog, idx) => (
              <div key={idx} className={`card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 ${prog.popular ? 'border-2 border-primary' : 'border border-base-200'}`}>
                {prog.popular && (
                  <div className="badge badge-primary absolute top-4 right-4 font-bold z-10">POPULAR</div>
                )}
                <div className="card-body">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                    {prog.icon}
                  </div>
                  <h2 className="card-title text-xl mb-2">{prog.title}</h2>
                  <p className="text-sm opacity-70 mb-6 min-h-[3rem]">{prog.desc}</p>
                  
                  <div className="space-y-3 border-t border-base-200 pt-6 mt-auto">
                     <div className="flex justify-between text-sm">
                        <span className="opacity-50">Next Start</span>
                        <div className="badge badge-ghost font-bold text-primary">{prog.start}</div>
                     </div>
                     <div className="flex justify-between text-sm">
                        <span className="opacity-50">Avg Salary</span>
                        <span className="font-bold">{prog.salary}</span>
                     </div>
                     <button className={`btn btn-block mt-4 ${prog.popular ? 'btn-primary' : 'btn-outline'}`}>View Details</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ (DaisyUI Collapse) */}
      <div className="py-24 bg-base-200">
         <div className="container mx-auto px-6 max-w-3xl">
            <h2 className="text-3xl font-bold text-center mb-12">Admissions FAQ</h2>
            <div className="join join-vertical w-full bg-base-100 shadow-xl rounded-2xl border border-base-200">
               {faqs.map((faq, i) => (
                  <div key={i} className="collapse collapse-plus join-item border-b border-base-200 last:border-none">
                    <input type="radio" name="faq-accordion" defaultChecked={i === 0} /> 
                    <div className="collapse-title text-lg font-medium hover:text-primary">
                      {faq.q}
                    </div>
                    <div className="collapse-content"> 
                      <p className="opacity-70">{faq.a}</p>
                    </div>
                  </div>
               ))}
            </div>
         </div>
      </div>

      {/* Footer */}
      <footer className="footer p-10 bg-neutral text-neutral-content">
        <aside>
           <div className="flex items-center gap-2 mb-2">
             <div className="w-8 h-8 rounded bg-primary flex items-center justify-center font-bold text-white">H</div>
             <span className="font-bold text-xl">HealthCareerCerts</span>
           </div>
           <p>Institute of Health<br/>Authorized by SCHEV.</p>
           <div className="flex gap-2 mt-4 items-center">
             <Phone size={16} /> <span className="font-bold">1-800-555-0199</span>
           </div>
        </aside> 
        <nav>
          <h6 className="footer-title">Programs</h6> 
          <a className="link link-hover">Medical Assistant</a>
          <a className="link link-hover">Pharmacy Tech</a>
          <a className="link link-hover">Phlebotomy</a>
        </nav> 
        <nav>
          <h6 className="footer-title">Admissions</h6> 
          <a className="link link-hover">Tuition & Costs</a>
          <a className="link link-hover">Externships</a>
          <a className="link link-hover">Military Benefits</a>
        </nav> 
        <nav>
          <h6 className="footer-title">Accreditation</h6> 
          <div className="flex gap-3 opacity-70">
             <div className="badge badge-outline p-3">NHA</div>
             <div className="badge badge-outline p-3">PTCB</div>
             <div className="badge badge-outline p-3">BBB</div>
          </div>
        </nav>
      </footer>
    </div>
  );
};

export default App;