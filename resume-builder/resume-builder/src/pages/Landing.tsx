import { useLocation } from 'wouter';
import { templates } from '@/lib/templates';
import { TemplateThumbnail, type ThumbnailSample } from '@/components/builder/TemplateSelector';

const FAKE_PROFILES: ThumbnailSample[] = [
  { name: 'Rahul Sharma', firstName: 'Rahul', title: 'Senior Software Engineer', email: 'rahul@gmail.com', phone: '+91 98765 43210', location: 'Bangalore, India', company1: 'Google', role1: 'Senior Software Engineer', years1: '2022 – Present', bullet1a: 'Built Search infra used by 1B+ users daily.', bullet1b: 'Led team of 6, improved latency by 40%.', company2: 'Infosys', role2: 'Software Engineer', years2: '2019 – 2022', bullet2: 'Developed microservices for 3M+ clients.', school: 'IIT Bombay', degree: 'B.Tech Computer Science', gradYear: '2019', skills: 'Java · Spring Boot · React · AWS · Docker', photo: 'https://randomuser.me/api/portraits/men/32.jpg' },
  { name: 'Priya Patel', firstName: 'Priya', title: 'Marketing Manager', email: 'priya@outlook.com', phone: '+91 87654 32109', location: 'Mumbai, India', company1: 'Unilever', role1: 'Senior Marketing Manager', years1: '2021 – Present', bullet1a: 'Grew brand reach by 60% in 18 months.', bullet1b: 'Managed ₹5Cr annual marketing budget.', company2: 'P&G', role2: 'Marketing Executive', years2: '2018 – 2021', bullet2: 'Launched 3 products with 95% on-time delivery.', school: 'IIM Ahmedabad', degree: 'MBA Marketing', gradYear: '2018', skills: 'Digital Marketing · SEO · Google Ads · Tableau · HubSpot', photo: 'https://randomuser.me/api/portraits/women/44.jpg' },
  { name: 'Amit Kumar', firstName: 'Amit', title: 'Data Scientist', email: 'amit.k@data.io', phone: '+91 76543 21098', location: 'Hyderabad, India', company1: 'Amazon', role1: 'Data Scientist', years1: '2021 – Present', bullet1a: 'Built ML models improving recommendations 25%.', bullet1b: 'Processed 10TB daily data pipelines on AWS.', company2: 'Flipkart', role2: 'Data Analyst', years2: '2019 – 2021', bullet2: 'Reduced churn rate by 18% using predictive models.', school: 'IIT Delhi', degree: 'M.Tech Data Science', gradYear: '2019', skills: 'Python · TensorFlow · SQL · Spark · Tableau', photo: 'https://randomuser.me/api/portraits/men/85.jpg' },
  { name: 'Sarah Chen', firstName: 'Sarah', title: 'UX Designer', email: 'sarah@design.co', phone: '+1 628 555 0134', location: 'New York, USA', company1: 'Apple', role1: 'Senior UX Designer', years1: '2022 – Present', bullet1a: 'Redesigned checkout flow, +35% conversions.', bullet1b: 'Conducted research with 200+ users per quarter.', company2: 'Spotify', role2: 'UX Designer', years2: '2019 – 2022', bullet2: 'Designed features for 400M+ monthly active users.', school: 'Parsons School of Design', degree: 'BFA Graphic Design', gradYear: '2019', skills: 'Figma · Sketch · Prototyping · User Research · CSS', photo: 'https://randomuser.me/api/portraits/women/47.jpg' },
  { name: 'Arjun Mehta', firstName: 'Arjun', title: 'Product Manager', email: 'arjun@pm.dev', phone: '+91 65432 10987', location: 'Delhi, India', company1: 'Microsoft', role1: 'Senior Product Manager', years1: '2020 – Present', bullet1a: 'Shipped 12 features used by 50M+ enterprise users.', bullet1b: 'Grew product NPS from 32 to 68 in 2 years.', company2: 'Zomato', role2: 'Product Manager', years2: '2018 – 2020', bullet2: 'Launched rider app increasing efficiency by 30%.', school: 'IIM Bangalore', degree: 'MBA Product Management', gradYear: '2018', skills: 'Roadmapping · SQL · Figma · Agile · JIRA', photo: 'https://randomuser.me/api/portraits/men/77.jpg' },
  { name: 'Neha Gupta', firstName: 'Neha', title: 'HR Business Partner', email: 'neha.g@hrbp.in', phone: '+91 54321 09876', location: 'Pune, India', company1: 'TCS', role1: 'Senior HR Business Partner', years1: '2021 – Present', bullet1a: 'Managed talent acquisition for 500+ hires/yr.', bullet1b: 'Reduced attrition from 22% to 14% in 2 years.', company2: 'Wipro', role2: 'HR Executive', years2: '2018 – 2021', bullet2: 'Conducted 300+ interviews, onboarded 120 employees.', school: 'XLRI Jamshedpur', degree: 'MBA Human Resources', gradYear: '2018', skills: 'Talent Acquisition · HRIS · Performance Mgmt · Excel · SAP', photo: 'https://randomuser.me/api/portraits/women/26.jpg' },
  { name: 'James Wilson', firstName: 'James', title: 'Financial Analyst', email: 'james.w@finance.com', phone: '+1 212 555 0167', location: 'Chicago, USA', company1: 'Goldman Sachs', role1: 'Senior Financial Analyst', years1: '2021 – Present', bullet1a: 'Managed $2B portfolio with 18% annual returns.', bullet1b: 'Built financial models for 15+ M&A transactions.', company2: 'JP Morgan', role2: 'Financial Analyst', years2: '2018 – 2021', bullet2: 'Analyzed risk for $500M+ investment portfolios.', school: 'Wharton Business School', degree: 'MBA Finance', gradYear: '2018', skills: 'Excel · Bloomberg · SQL · Python · Financial Modeling', photo: 'https://randomuser.me/api/portraits/men/43.jpg' },
  { name: 'Divya Singh', firstName: 'Divya', title: 'Content Strategist', email: 'divya@content.io', phone: '+91 43210 98765', location: 'Chennai, India', company1: 'HubSpot', role1: 'Content Strategy Lead', years1: '2021 – Present', bullet1a: 'Grew organic traffic by 120% via SEO content.', bullet1b: 'Managed team of 8 content creators globally.', company2: 'Times Internet', role2: 'Content Manager', years2: '2018 – 2021', bullet2: 'Published 500+ articles reaching 5M+ monthly readers.', school: 'Delhi University', degree: 'BA English Literature', gradYear: '2018', skills: 'Content Strategy · SEO · WordPress · Analytics · Copywriting', photo: 'https://randomuser.me/api/portraits/women/63.jpg' },
  { name: 'Vikram Nair', firstName: 'Vikram', title: 'DevOps Engineer', email: 'vikram@devops.in', phone: '+91 32109 87654', location: 'Kochi, India', company1: 'Netflix', role1: 'Senior DevOps Engineer', years1: '2022 – Present', bullet1a: 'Maintained 99.99% uptime for 230M+ subscribers.', bullet1b: 'Reduced deployment time by 70% via CI/CD pipelines.', company2: 'Razorpay', role2: 'DevOps Engineer', years2: '2019 – 2022', bullet2: 'Automated infra provisioning, saved 200+ hrs/month.', school: 'NIT Trichy', degree: 'B.Tech Information Technology', gradYear: '2019', skills: 'Kubernetes · Docker · AWS · Terraform · Jenkins', photo: 'https://randomuser.me/api/portraits/men/36.jpg' },
  { name: 'Ananya Verma', firstName: 'Ananya', title: 'Computer Science Student', email: 'ananya.v@college.edu', phone: '+91 98001 23456', location: 'Delhi, India', company1: 'Google', role1: 'SWE Intern', years1: 'May – Aug 2025', bullet1a: 'Built internal dashboard used by 200+ engineers.', bullet1b: 'Improved API response time by 35% via caching.', company2: 'StartupXYZ', role2: 'Web Dev Intern', years2: 'Dec 2024 – Feb 2025', bullet2: 'Developed e-commerce features with React & Node.js.', school: 'IIT Delhi', degree: 'B.Tech Computer Science · GPA 9.1/10', gradYear: '2026', skills: 'Python · React · Node.js · SQL · Git', photo: 'https://randomuser.me/api/portraits/women/37.jpg' },
  { name: 'Rohan Joshi', firstName: 'Rohan', title: 'Final Year Engineering Student', email: 'rohan.j@nitk.edu.in', phone: '+91 97543 21000', location: 'Surathkal, India', company1: 'Flipkart', role1: 'Data Science Intern', years1: 'Jun – Aug 2025', bullet1a: 'Analysed 2M+ records to improve product ranking.', bullet1b: 'Built ML pipeline reducing manual effort by 60%.', company2: 'Research Lab, NITK', role2: 'Research Assistant', years2: '2024 – 2025', bullet2: 'Published paper on NLP at national conference.', school: 'NIT Karnataka', degree: 'B.Tech Electronics · CGPA 8.7', gradYear: '2026', skills: 'Python · Machine Learning · C++ · MATLAB · Tableau', photo: 'https://randomuser.me/api/portraits/men/18.jpg' },
  { name: 'Sneha Iyer', firstName: 'Sneha', title: 'MBA Student | Finance & Strategy', email: 'sneha.iyer@iimk.ac.in', phone: '+91 96321 87654', location: 'Kozhikode, India', company1: 'McKinsey & Co.', role1: 'Business Analyst Intern', years1: 'Apr – Jun 2025', bullet1a: 'Delivered market entry strategy for FMCG client.', bullet1b: 'Built financial model saving client ₹2Cr annually.', company2: 'HDFC Bank', role2: 'Summer Analyst', years2: 'May – Jul 2024', bullet2: 'Analysed retail loan portfolio worth ₹500Cr.', school: 'IIM Kozhikode', degree: 'MBA Finance & Strategy · GPA 3.8/4', gradYear: '2026', skills: 'Financial Modeling · Excel · PowerPoint · SQL · Tableau', photo: 'https://randomuser.me/api/portraits/women/29.jpg' },
];
import { Download, Palette, Image, Type, Zap, Shield, Star, Check, Menu, X, ChevronRight, Users, Award, Clock, FileText } from 'lucide-react';
import { useState } from 'react';
import { useResume } from '@/hooks/use-resume';
import { Logo } from '@/components/Logo';
import { Show, useUser, useClerk } from '@clerk/react';

const FEATURED = templates.slice(0, 9);

const FEATURES = [
  { icon: FileText, title: '50+ Pro Templates', desc: 'Professionally designed templates for every industry and career level.' },
  { icon: Palette, title: 'Custom Colors & Fonts', desc: 'Personalize with accent colors, text colors, and 7+ font families.' },
  { icon: Image, title: 'Photo Upload', desc: 'Add a professional photo with circle or square crop and custom border.' },
  { icon: Download, title: 'Instant PDF Export', desc: 'Download a pixel-perfect PDF resume with one click, no login required.' },
  { icon: Zap, title: 'Real-time Preview', desc: 'See every change reflected instantly on your live resume preview.' },
  { icon: Shield, title: 'Auto-Save', desc: 'Your resume is saved automatically to your browser — never lose progress.' },
  { icon: Type, title: 'Typography Controls', desc: 'Adjust font size, line spacing, and family to perfect your layout.' },
  { icon: Star, title: 'Print Ready', desc: 'Every template is optimized for A4 printing and ATS scanners.' },
];

const STEPS = [
  { num: '01', title: 'Choose a Template', desc: 'Browse 50+ professionally designed templates. Filter by style — Modern, Minimal, Creative, Executive and more.' },
  { num: '02', title: 'Fill Your Details', desc: 'Add your personal info, work experience, education, and skills. Our smart editor guides you every step of the way.' },
  { num: '03', title: 'Download & Share', desc: 'Export a pixel-perfect PDF instantly. Print it, email it, or upload it directly to job portals.' },
];


export default function Landing() {
  const [, navigate] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [showAllTemplates, setShowAllTemplates] = useState(false);
  const { updateSettings } = useResume();
  const { user } = useUser();
  const { signOut } = useClerk();

  const displayed = showAllTemplates ? templates : FEATURED;

  const goBuilder = () => navigate('/builder');
  const goSignIn = () => navigate('/sign-in');
  const goSignUp = () => navigate('/sign-up');

  const goBuilderWithTemplate = (templateId: string) => {
    const t = templates.find(tmpl => tmpl.id === templateId);
    if (t) updateSettings({ templateId: t.id, accentColor: t.defaultAccent });
    navigate('/builder');
  };

  return (
    <div className="min-h-screen bg-[#3AAFA9] text-white font-sans">
      {/* ─── HEADER ─── */}
      <header className="fixed top-0 w-full z-50 bg-[#3AAFA9]/95 backdrop-blur border-b border-white/20">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Logo variant="dark" size="md" onClick={goBuilder} />
          <nav className="hidden md:flex items-center gap-8 text-sm text-white/70">
            <a href="#templates" className="hover:text-indigo-500 transition-colors">Templates</a>
            <a href="#features" className="hover:text-indigo-500 transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-indigo-500 transition-colors">How it works</a>
            <a href="#about" className="hover:text-indigo-500 transition-colors">About</a>
          </nav>
          <div className="hidden md:flex items-center gap-3">
            <Show when="signed-out">
              <button
                onClick={goSignIn}
                className="text-sm bg-indigo-600 text-white font-semibold px-5 py-2 rounded-full hover:bg-indigo-500 transition-colors"
              >LogIn</button>
              <button
                onClick={goSignUp}
                className="text-sm bg-indigo-600 text-white font-semibold px-5 py-2 rounded-full hover:bg-indigo-500 transition-colors"
              >
                Start Free →
              </button>
            </Show>
            <Show when="signed-in">
              <span className="text-sm text-white/70">
                {user?.firstName ? `Hi, ${user.firstName}` : user?.emailAddresses?.[0]?.emailAddress?.split('@')[0]}
              </span>
              <button
                onClick={goBuilder}
                className="text-sm bg-indigo-600 text-white font-semibold px-5 py-2 rounded-full hover:bg-indigo-500 transition-colors"
              >
                Go to Builder →
              </button>
              <button
                onClick={() => signOut({ redirectUrl: '/' })}
                className="text-xs text-white/60 hover:text-white/70 transition-colors px-2 py-1"
              >
                Sign out
              </button>
            </Show>
          </div>
          <button className="md:hidden text-indigo-600" onClick={() => setMenuOpen(v => !v)}>
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-[#2E9E98] border-t border-white/15 px-6 py-4 flex flex-col gap-4 text-sm">
            {['templates','features','how-it-works','about'].map(s => (
              <a key={s} href={`#${s}`} onClick={() => setMenuOpen(false)} className="capitalize text-white/70 hover:text-indigo-500">
                {s.replace('-', ' ')}
              </a>
            ))}
            <Show when="signed-out">
              <button onClick={goSignIn} className="bg-indigo-600 text-white font-semibold px-5 py-2 rounded-full w-full hover:bg-indigo-500 transition-colors">
                Log In
              </button>
              <button onClick={goSignUp} className="bg-indigo-600 text-white font-semibold px-5 py-2 rounded-full w-full">
                Start Free →
              </button>
            </Show>
            <Show when="signed-in">
              <button onClick={goBuilder} className="bg-indigo-600 text-white font-semibold px-5 py-2 rounded-full w-full">
                Go to Builder →
              </button>
              <button onClick={() => signOut({ redirectUrl: '/' })} className="text-white/60 text-xs text-center">
                Sign out
              </button>
            </Show>
          </div>
        )}
      </header>
      {/* ─── HERO ─── */}
      <section className="pt-28 pb-20 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

          {/* Left copy */}
          <div className="flex-1 text-center lg:text-left max-w-xl">
            <div className="inline-flex items-center gap-2 bg-indigo-600/10 border border-indigo-500/20 text-indigo-600/90 text-xs font-semibold px-4 py-1.5 rounded-full mb-7">
              <Star className="w-3 h-3 fill-indigo-500" /> Free online resume builder
            </div>
            <h1 className="text-5xl lg:text-[3.6rem] font-bold text-white leading-[1.1] tracking-tight mb-6">
              Build a<br />
              <span className="text-indigo-600">job-winning</span><br />
              resume for free
            </h1>
            <div className="space-y-2 mb-8">
              {['Your first resume is 100% free forever.','Unlimited downloads. No hidden fees.','50+ ATS-friendly templates. No design skills needed.'].map(t => (
                <div key={t} className="flex items-center gap-2.5 justify-center lg:justify-start">
                  <div className="w-4 h-4 rounded-full bg-indigo-600/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-2.5 h-2.5 text-indigo-600" />
                  </div>
                  <span className="text-white/80 text-sm">{t}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start mb-8">
              <Show when="signed-out">
                <button
                  onClick={goSignUp}
                  className="bg-indigo-600 text-white font-bold px-8 py-3.5 rounded-xl text-sm hover:bg-indigo-500 transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-400/30"
                >
                  Get started for free ✦
                </button>
              </Show>
              <Show when="signed-in">
                <button
                  onClick={goBuilder}
                  className="bg-indigo-600 text-white font-bold px-8 py-3.5 rounded-xl text-sm hover:bg-indigo-500 transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/25"
                >
                  Open Builder <ChevronRight className="w-4 h-4" />
                </button>
              </Show>
              <a
                href="#templates"
                className="border border-white/20 text-white/80 font-semibold px-8 py-3.5 rounded-xl text-sm hover:border-indigo-500/35 hover:text-indigo-500 transition-all flex items-center justify-center gap-2 bg-white/10"
              >
                Browse Templates
              </a>
            </div>

            {/* Social proof — avatar row like FlowCV */}
            <div className="flex items-center gap-3 justify-center lg:justify-start">
              <div className="flex -space-x-2.5">
                {FAKE_PROFILES.slice(0, 5).map(p => (
                  <img
                    key={p.name}
                    src={p.photo}
                    alt={p.firstName}
                    className="w-8 h-8 rounded-full border-2 border-[#0a0a0a] object-cover bg-white"
                  />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-0.5 mb-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-indigo-500 text-indigo-600" />
                  ))}
                </div>
                <div className="text-xs text-white/60">
                  <span className="text-[#1e1e2e] font-semibold">50,000+</span> professionals & students
                </div>
              </div>
            </div>
          </div>

          {/* Right — large resume preview FlowCV-style */}
          <div className="flex-1 flex justify-center relative">
            <div className="relative w-full max-w-[380px]">

              {/* Main resume card */}
              <div
                className="rounded-2xl overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.7)] border border-white/20 bg-white cursor-pointer hover:scale-[1.01] transition-transform duration-300"
                onClick={() => goBuilderWithTemplate(templates[3].id)}
              >
                <TemplateThumbnail template={templates[3]} accent={templates[3].defaultAccent} sample={FAKE_PROFILES[9]} />
              </div>

              {/* Floating ATS score — bottom-left */}
              <div className="absolute -left-8 bottom-28 bg-white border border-white/15 rounded-xl px-3 py-2.5 shadow-xl">
                <div className="text-[7px] text-white/60 mb-1.5 font-medium">ATS Score</div>
                <div className="flex items-center gap-2">
                  <div className="text-lg font-bold text-[#0bbf8e] leading-none">92</div>
                  <div className="flex-1">
                    <div className="h-1.5 bg-[#2A9890] rounded-full overflow-hidden w-14">
                      <div className="h-full bg-[#0bbf8e] rounded-full" style={{ width: '92%' }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating download — bottom-right */}
              <div className="absolute -right-8 bottom-20 bg-indigo-600 text-white rounded-2xl px-3.5 py-2.5 shadow-xl shadow-indigo-500/30 cursor-pointer hover:bg-indigo-500 transition-colors" onClick={goBuilder}>
                <div className="flex items-center gap-2">
                  <Download className="w-3.5 h-3.5" />
                  <div className="text-[9px] font-bold leading-none">Download PDF</div>
                </div>
              </div>

              {/* Page indicator dots */}
              <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 flex gap-1.5">
                {[0,1,2].map(i => (
                  <div key={i} className={`h-1 rounded-full transition-all ${i === 0 ? 'w-5 bg-indigo-500' : 'w-1.5 bg-white/20'}`} />
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>
      {/* ─── HOW IT WORKS ─── */}
      <section id="how-it-works" className="py-24 px-6 bg-[#2E9E98] border-y border-black/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-indigo-600 font-semibold uppercase tracking-widest mb-3 text-sm">Simple Process</p>
            <h2 className="text-4xl font-bold text-white">How it works</h2>
            <p className="text-white/70 mt-4 max-w-xl mx-auto">Create a professional resume in 3 simple steps. Free — no credit card needed.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Step 1 — Choose a Template */}
            <div className="group bg-[#279691] border border-white/15 rounded-2xl overflow-hidden hover:border-indigo-500/30 transition-all">
              {/* Visual — real template thumbnails */}
              <div className="bg-[#3AAFA9] px-4 pt-4 pb-3 border-b border-black/6 h-52 overflow-hidden">
                <div className="grid grid-cols-3 gap-2 h-full">
                  {templates.slice(0, 6).map((t, ci) => (
                    <div
                      key={t.id}
                      className={`rounded-lg overflow-hidden border transition-all ${ci === 1 ? 'border-indigo-400/70 ring-1 ring-indigo-400/25 shadow-md shadow-indigo-500/10' : 'border-white/20'}`}
                    >
                      <div className="bg-white w-full h-full">
                        <TemplateThumbnail template={t} accent={t.defaultAccent} sample={FAKE_PROFILES[ci % FAKE_PROFILES.length]} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {/* Text */}
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-7 h-7 rounded-full bg-indigo-600 text-white text-xs font-black flex items-center justify-center">1</span>
                  <h3 className="text-lg font-bold text-white">Choose a Template</h3>
                </div>
                <p className="text-white/70 text-sm leading-relaxed">Browse 50+ professionally designed templates. Pick Modern, Minimal, Creative, or Executive styles.</p>
              </div>
            </div>

            {/* Step 2 — Fill Your Details */}
            <div className="group bg-[#279691] border border-white/15 rounded-2xl overflow-hidden hover:border-indigo-500/30 transition-all">
              {/* Visual — split: form left, live preview right */}
              <div className="bg-[#3AAFA9] border-b border-black/6 h-52 overflow-hidden flex">
                {/* Form panel */}
                <div className="w-1/2 p-3 flex flex-col justify-center gap-1.5 border-r border-black/6">
                  <div className="text-[8px] text-indigo-600/70 font-semibold uppercase tracking-wider mb-0.5">Editor</div>
                  <div>
                    <div className="text-[7px] text-white/60 mb-0.5">Full Name</div>
                    <div className="bg-white border border-indigo-500/40 rounded px-1.5 py-1 flex items-center gap-1">
                      <span className="text-[8px] text-[#1e1e2e]">Rahul Sharma</span>
                      <div className="w-0.5 h-2.5 bg-indigo-500 animate-pulse ml-auto" />
                    </div>
                  </div>
                  <div>
                    <div className="text-[7px] text-white/60 mb-0.5">Job Title</div>
                    <div className="bg-white border border-white/20 rounded px-1.5 py-1">
                      <span className="text-[8px] text-white/70">Software Engineer</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-1">
                    <div>
                      <div className="text-[7px] text-white/60 mb-0.5">Email</div>
                      <div className="bg-white border border-white/20 rounded px-1.5 py-1">
                        <span className="text-[7px] text-white/70">rahul@gmail.com</span>
                      </div>
                    </div>
                    <div>
                      <div className="text-[7px] text-white/60 mb-0.5">Phone</div>
                      <div className="bg-white border border-white/20 rounded px-1.5 py-1">
                        <span className="text-[7px] text-white/70">+91 98765</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 pt-0.5">
                    <div className="flex-1 bg-white rounded-full h-0.5">
                      <div className="bg-indigo-500 h-0.5 rounded-full w-3/4" />
                    </div>
                    <span className="text-[7px] text-indigo-600 font-medium">75%</span>
                  </div>
                </div>
                {/* Live preview panel */}
                <div className="w-1/2 p-2 flex flex-col">
                  <div className="text-[8px] text-indigo-600/70 font-semibold uppercase tracking-wider mb-1">Live Preview</div>
                  <div className="flex-1 rounded border border-white/20 overflow-hidden bg-white shadow-md">
                    <TemplateThumbnail template={templates[0]} accent={templates[0].defaultAccent} sample={FAKE_PROFILES[0]} />
                  </div>
                </div>
              </div>
              {/* Text */}
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-7 h-7 rounded-full bg-indigo-600 text-white text-xs font-black flex items-center justify-center">2</span>
                  <h3 className="text-lg font-bold text-white">Fill Your Details</h3>
                </div>
                <p className="text-white/70 text-sm leading-relaxed">Add your experience, education, skills, and photo. Our smart editor updates the preview in real-time.</p>
              </div>
            </div>

            {/* Step 3 — Download & Share */}
            <div className="group bg-[#279691] border border-white/15 rounded-2xl overflow-hidden hover:border-indigo-500/30 transition-all">
              {/* Visual — real template with download overlay */}
              <div className="bg-[#3AAFA9] border-b border-black/6 h-52 overflow-hidden flex items-center justify-center px-4 py-3 gap-3">
                {/* Template preview */}
                <div className="relative h-full flex-1 max-w-[45%]">
                  <div className="h-full rounded border border-indigo-400/30 overflow-hidden bg-white shadow-lg shadow-indigo-500/10">
                    <TemplateThumbnail template={templates[3]} accent={templates[3].defaultAccent} sample={FAKE_PROFILES[3]} />
                  </div>
                  {/* PDF badge */}
                  <div className="absolute -top-1 -right-1 bg-red-500 text-white text-[7px] font-bold px-1.5 py-0.5 rounded shadow">PDF</div>
                </div>
                {/* Right side: download + share */}
                <div className="flex flex-col gap-3 items-start">
                  {/* Download button */}
                  <div className="flex items-center gap-1.5 bg-indigo-600 text-white text-[9px] font-bold px-3 py-1.5 rounded-full shadow-md shadow-indigo-500/30">
                    <Download className="w-2.5 h-2.5" />
                    Download PDF
                  </div>
                  {/* Share options */}
                  <div className="space-y-1.5">
                    <div className="text-[8px] text-white/60 uppercase tracking-wider">Share via</div>
                    <div className="flex gap-1.5">
                      {[
                        { bg: '#25D366', label: 'W' },
                        { bg: '#0A66C2', label: 'in' },
                        { bg: '#1DA1F2', label: 'X' },
                        { bg: '#3a3a3a', label: '✉' },
                      ].map(({ bg, label }) => (
                        <div key={label} className="w-5 h-5 rounded-full flex items-center justify-center text-white text-[8px] font-bold" style={{ background: bg }}>
                          {label}
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Copy link */}
                  <div className="flex items-center gap-1 bg-white border border-white/20 rounded px-2 py-1">
                    <span className="text-[7px] text-white/60">resume.studio/r/...</span>
                    <span className="text-[7px] text-indigo-600 font-bold ml-1">Copy</span>
                  </div>
                </div>
              </div>
              {/* Text */}
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-7 h-7 rounded-full bg-indigo-600 text-white text-xs font-black flex items-center justify-center">3</span>
                  <h3 className="text-lg font-bold text-white">Download & Share</h3>
                </div>
                <p className="text-white/70 text-sm leading-relaxed">Export a pixel-perfect PDF instantly. Share on LinkedIn, email it, or upload to Naukri, Indeed, and more.</p>
              </div>
            </div>

          </div>

          <div className="text-center mt-12">
            <button onClick={goBuilder} className="bg-indigo-600 text-white font-bold px-8 py-3.5 rounded-full hover:bg-indigo-500 transition-colors">
              Start Building Now →
            </button>
          </div>
        </div>
      </section>
      {/* ─── FEATURES BENTO ─── */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-indigo-600 text-sm font-semibold uppercase tracking-widest mb-3">Everything Included</p>
            <h2 className="text-4xl font-bold text-white">Powerful features</h2>
            <p className="text-white/70 mt-4 max-w-xl mx-auto">Everything you need to create a stunning, professional resume that stands out from the crowd.</p>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 auto-rows-auto">

            {/* ── BIG: 50+ Templates (col-span-4) ── */}
            <div className="md:col-span-2 lg:col-span-4 bg-[#2E9E98] border border-white/15 rounded-2xl overflow-hidden hover:border-indigo-500/30 transition-all group">
              <div className="p-6 pb-4">
                <div className="flex items-center gap-2.5 mb-1">
                  <div className="w-8 h-8 rounded-lg bg-indigo-600/15 flex items-center justify-center">
                    <FileText className="w-4 h-4 text-indigo-600" />
                  </div>
                  <h3 className="font-bold text-white text-lg">50+ Pro Templates</h3>
                </div>
                <p className="text-sm text-white/60 leading-relaxed">Professionally designed for every industry — Modern, Minimal, Creative, Executive and more.</p>
              </div>
              {/* 4 thumbnails */}
              <div className="px-6 pb-6 grid grid-cols-4 gap-3">
                {[0,1,2,4].map((ti, i) => (
                  <div key={i} className={`rounded-lg overflow-hidden bg-white border-2 transition-all ${i === 1 ? 'border-indigo-400 shadow-md shadow-indigo-500/20' : 'border-white/20'}`} style={{ aspectRatio: '1/1.414' }}>
                    <TemplateThumbnail template={templates[ti]} accent={templates[ti].defaultAccent} sample={FAKE_PROFILES[i]} />
                  </div>
                ))}
              </div>
            </div>

            {/* ── Custom Colors & Fonts (col-span-2) ── */}
            <div className="md:col-span-1 lg:col-span-2 bg-[#2E9E98] border border-white/15 rounded-2xl overflow-hidden hover:border-indigo-500/30 transition-all group">
              <div className="p-6 pb-4">
                <div className="flex items-center gap-2.5 mb-1">
                  <div className="w-8 h-8 rounded-lg bg-indigo-600/15 flex items-center justify-center">
                    <Palette className="w-4 h-4 text-indigo-600" />
                  </div>
                  <h3 className="font-bold text-white">Colors & Fonts</h3>
                </div>
                <p className="text-sm text-white/60">Personalize accent color, text color, and font family.</p>
              </div>
              {/* Color swatches + font preview */}
              <div className="px-6 pb-6 space-y-4">
                <div>
                  <div className="text-[10px] text-white/60 uppercase tracking-wider mb-2">Accent Color</div>
                  <div className="flex gap-2 flex-wrap">
                    {['#6366f1','#3b82f6','#10b981','#ef4444','#8b5cf6','#ec4899','#0ea5e9','#f97316'].map((c, i) => (
                      <div key={c} className={`w-6 h-6 rounded-full border-2 cursor-pointer transition-transform hover:scale-110 ${i === 0 ? 'border-white shadow-md' : 'border-transparent'}`} style={{ background: c }} />
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-white/60 uppercase tracking-wider mb-2">Font Family</div>
                  <div className="space-y-1.5">
                    {[
                      { name: 'Inter', style: 'font-sans', active: true },
                      { name: 'Georgia', style: 'font-serif', active: false },
                      { name: 'Montserrat', style: 'font-sans font-semibold', active: false },
                    ].map(f => (
                      <div key={f.name} className={`flex items-center justify-between px-3 py-1.5 rounded-lg text-[11px] transition-all ${f.active ? 'bg-indigo-600/20 border border-indigo-500/40 text-amber-300' : 'bg-white border border-white/15 text-white/60'}`}>
                        <span className={f.style}>{f.name}</span>
                        <span className={f.style + ' text-[10px] opacity-60'}>Aa Bb</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* ── Real-time Preview (col-span-2) ── */}
            <div className="md:col-span-1 lg:col-span-2 bg-[#2E9E98] border border-white/15 rounded-2xl overflow-hidden hover:border-indigo-500/30 transition-all group">
              <div className="p-6 pb-4">
                <div className="flex items-center gap-2.5 mb-1">
                  <div className="w-8 h-8 rounded-lg bg-indigo-600/15 flex items-center justify-center">
                    <Zap className="w-4 h-4 text-indigo-600" />
                  </div>
                  <h3 className="font-bold text-white">Real-time Preview</h3>
                </div>
                <p className="text-sm text-white/60">Every change instantly reflected on your live resume.</p>
              </div>
              <div className="px-6 pb-6 flex gap-3">
                {/* Mini editor */}
                <div className="flex-1 bg-white rounded-xl border border-white/15 p-3 space-y-2 text-[9px]">
                  <div className="text-indigo-600/70 font-semibold uppercase tracking-wider text-[8px]">Editor</div>
                  <div className="space-y-1.5">
                    {['Full Name','Job Title','Company'].map((label, i) => (
                      <div key={label}>
                        <div className="text-white/70 mb-0.5">{label}</div>
                        <div className={`bg-[#2E9E98] border rounded px-2 py-1 text-white/70 ${i === 0 ? 'border-indigo-500/40' : 'border-white/15'}`}>
                          {i === 0 ? 'Vikram Nair' : i === 1 ? 'DevOps Engineer' : 'Netflix'}
                          {i === 0 && <span className="inline-block w-0.5 h-2.5 bg-indigo-500 animate-pulse ml-1 align-middle" />}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center gap-1 pt-1">
                    <Zap className="w-2.5 h-2.5 text-indigo-600" />
                    <span className="text-[8px] text-indigo-600">Live updating</span>
                  </div>
                </div>
                {/* Mini preview */}
                <div className="w-20 flex-shrink-0 rounded-lg border border-indigo-400/30 overflow-hidden bg-white shadow-md" style={{ aspectRatio: '1/1.414' }}>
                  <TemplateThumbnail template={templates[8]} accent={templates[8].defaultAccent} sample={FAKE_PROFILES[8]} />
                </div>
              </div>
            </div>

            {/* ── Photo Upload (col-span-2) ── */}
            <div className="md:col-span-1 lg:col-span-2 bg-[#2E9E98] border border-white/15 rounded-2xl overflow-hidden hover:border-indigo-500/30 transition-all group">
              <div className="p-6 pb-4">
                <div className="flex items-center gap-2.5 mb-1">
                  <div className="w-8 h-8 rounded-lg bg-indigo-600/15 flex items-center justify-center">
                    <Image className="w-4 h-4 text-indigo-600" />
                  </div>
                  <h3 className="font-bold text-white">Photo Upload</h3>
                </div>
                <p className="text-sm text-white/60">Add a professional headshot with circle or square crop.</p>
              </div>
              <div className="px-6 pb-6 flex items-center gap-5">
                {/* Avatar options */}
                <div className="flex flex-col gap-3 items-center">
                  {/* Circle crop */}
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 border-2 border-indigo-400 shadow-lg shadow-indigo-500/30 flex items-center justify-center overflow-hidden">
                      <svg viewBox="0 0 40 40" className="w-10 h-10 opacity-80">
                        <circle cx="20" cy="14" r="8" fill="white" fillOpacity="0.9"/>
                        <ellipse cx="20" cy="38" rx="16" ry="12" fill="white" fillOpacity="0.9"/>
                      </svg>
                    </div>
                    <span className="text-[9px] text-indigo-600 font-medium">Circle</span>
                  </div>
                </div>
                <div className="flex flex-col gap-3 items-center">
                  {/* Square crop */}
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-blue-400 to-blue-600 border-2 border-blue-400/50 flex items-center justify-center overflow-hidden">
                      <svg viewBox="0 0 40 40" className="w-10 h-10 opacity-80">
                        <circle cx="20" cy="14" r="8" fill="white" fillOpacity="0.9"/>
                        <ellipse cx="20" cy="38" rx="16" ry="12" fill="white" fillOpacity="0.9"/>
                      </svg>
                    </div>
                    <span className="text-[9px] text-blue-400 font-medium">Square</span>
                  </div>
                </div>
                {/* Border size */}
                <div className="flex-1">
                  <div className="text-[9px] text-white/60 mb-2 uppercase tracking-wider">Border Size</div>
                  <div className="space-y-1.5">
                    {[{label:'None',w:'w-0'},{label:'Small',w:'w-1/4'},{label:'Large',w:'w-full',active:true}].map(b => (
                      <div key={b.label} className="flex items-center gap-2">
                        <div className={`h-1 ${b.w} ${b.active ? 'bg-indigo-500' : 'bg-[#2A9890]'} rounded-full transition-all`} />
                        <span className={`text-[8px] ${b.active ? 'text-indigo-600' : 'text-white/70'}`}>{b.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* ── Instant PDF Export (col-span-2) ── */}
            <div className="md:col-span-1 lg:col-span-2 bg-[#2E9E98] border border-white/15 rounded-2xl overflow-hidden hover:border-indigo-500/30 transition-all group">
              <div className="p-6 pb-4">
                <div className="flex items-center gap-2.5 mb-1">
                  <div className="w-8 h-8 rounded-lg bg-indigo-600/15 flex items-center justify-center">
                    <Download className="w-4 h-4 text-indigo-600" />
                  </div>
                  <h3 className="font-bold text-white">Instant PDF Export</h3>
                </div>
                <p className="text-sm text-white/60">Pixel-perfect PDF download with one click. No login required.</p>
              </div>
              <div className="px-6 pb-6 flex gap-3 items-center">
                {/* Template with PDF badge */}
                <div className="relative w-20 flex-shrink-0" style={{ aspectRatio: '1/1.414' }}>
                  <div className="w-full h-full rounded-lg overflow-hidden bg-white border border-white/20 shadow-md">
                    <TemplateThumbnail template={templates[5]} accent={templates[5].defaultAccent} sample={FAKE_PROFILES[5]} />
                  </div>
                  <div className="absolute -top-1 -right-1 bg-red-500 text-white text-[7px] font-bold px-1.5 py-0.5 rounded shadow-md">PDF</div>
                </div>
                {/* File info */}
                <div className="flex-1 space-y-3">
                  <div className="bg-white border border-white/15 rounded-xl p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-7 h-7 rounded-md bg-red-500/20 border border-red-500/30 flex items-center justify-center">
                        <span className="text-[8px] font-bold text-red-400">PDF</span>
                      </div>
                      <div>
                        <div className="text-[10px] text-white font-medium">Neha_Gupta_Resume.pdf</div>
                        <div className="text-[8px] text-white/70">142 KB · A4 Format</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 bg-indigo-600 text-white text-[9px] font-bold px-3 py-1.5 rounded-lg w-fit">
                      <Download className="w-2.5 h-2.5" />
                      Download
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check className="w-3 h-3 text-green-400" />
                    <span className="text-[9px] text-white/60">ATS-friendly format</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check className="w-3 h-3 text-green-400" />
                    <span className="text-[9px] text-white/60">Print-ready quality</span>
                  </div>
                </div>
              </div>
            </div>

            {/* ── Typography Controls (col-span-2) ── */}
            <div className="md:col-span-1 lg:col-span-2 bg-[#2E9E98] border border-white/15 rounded-2xl p-6 hover:border-indigo-500/30 transition-all group">
              <div className="flex items-center gap-2.5 mb-1">
                <div className="w-8 h-8 rounded-lg bg-indigo-600/15 flex items-center justify-center">
                  <Type className="w-4 h-4 text-indigo-600" />
                </div>
                <h3 className="font-bold text-white">Typography Controls</h3>
              </div>
              <p className="text-sm text-white/60 mb-5">Fine-tune font size, line spacing, and margins.</p>
              <div className="space-y-4">
                {[
                  { label: 'Font Size', value: '11px', pct: 55 },
                  { label: 'Line Height', value: '1.5', pct: 75 },
                  { label: 'Margins', value: '18mm', pct: 45 },
                ].map(s => (
                  <div key={s.label}>
                    <div className="flex justify-between text-[9px] mb-1.5">
                      <span className="text-white/60">{s.label}</span>
                      <span className="text-indigo-600 font-mono font-medium">{s.value}</span>
                    </div>
                    <div className="relative h-1.5 bg-white rounded-full border border-black/5">
                      <div className="h-full bg-gradient-to-r from-amber-600 to-amber-400 rounded-full" style={{ width: `${s.pct}%` }} />
                      <div className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-indigo-500 border-2 border-[#111] shadow" style={{ left: `calc(${s.pct}% - 6px)` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ── Auto-Save (col-span-2) ── */}
            <div className="md:col-span-1 lg:col-span-2 bg-[#2E9E98] border border-white/15 rounded-2xl p-6 hover:border-indigo-500/30 transition-all group">
              <div className="flex items-center gap-2.5 mb-1">
                <div className="w-8 h-8 rounded-lg bg-indigo-600/15 flex items-center justify-center">
                  <Shield className="w-4 h-4 text-indigo-600" />
                </div>
                <h3 className="font-bold text-white">Auto-Save</h3>
              </div>
              <p className="text-sm text-white/60 mb-5">Your resume saves automatically — never lose your progress.</p>
              {/* Save status UI */}
              <div className="space-y-3">
                <div className="bg-white border border-white/15 rounded-xl p-3 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-500/15 border border-green-500/30 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-green-400" />
                  </div>
                  <div>
                    <div className="text-[11px] text-white font-medium">All changes saved</div>
                    <div className="text-[9px] text-white/70">Just now · localStorage</div>
                  </div>
                </div>
                <div className="flex gap-2">
                  {[
                    { label: 'Saved', color: 'bg-green-500/20 text-green-400 border-green-500/30' },
                    { label: 'Encrypted', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
                    { label: 'Private', color: 'bg-purple-500/20 text-purple-400 border-purple-500/30' },
                  ].map(b => (
                    <div key={b.label} className={`text-[9px] font-semibold px-2.5 py-1 rounded-full border ${b.color}`}>{b.label}</div>
                  ))}
                </div>
              </div>
            </div>

            {/* ── Print Ready / ATS (col-span-2) ── */}
            <div className="md:col-span-1 lg:col-span-2 bg-[#2E9E98] border border-white/15 rounded-2xl p-6 hover:border-indigo-500/30 transition-all group">
              <div className="flex items-center gap-2.5 mb-1">
                <div className="w-8 h-8 rounded-lg bg-indigo-600/15 flex items-center justify-center">
                  <Star className="w-4 h-4 text-indigo-600" />
                </div>
                <h3 className="font-bold text-white">Print Ready & ATS</h3>
              </div>
              <p className="text-sm text-white/60 mb-5">A4 optimized and fully compatible with ATS scanners.</p>
              <div className="space-y-2.5">
                {[
                  { label: 'A4 Page Format', ok: true },
                  { label: 'ATS Compatible', ok: true },
                  { label: 'Machine Readable Text', ok: true },
                  { label: 'No Images in Text Layer', ok: true },
                  { label: 'Standard Fonts', ok: true },
                ].map(row => (
                  <div key={row.label} className="flex items-center justify-between">
                    <span className="text-[11px] text-white/70">{row.label}</span>
                    <div className="flex items-center gap-1.5">
                      <div className="w-4 h-4 rounded-full bg-green-500/15 border border-green-500/30 flex items-center justify-center">
                        <Check className="w-2.5 h-2.5 text-green-400" />
                      </div>
                      <span className="text-[9px] text-green-400 font-medium">Pass</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>
      {/* ─── TEMPLATE GALLERY ─── */}
      <section id="templates" className="py-24 px-6 bg-[#2E9E98] border-y border-black/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-indigo-600 text-sm font-semibold uppercase tracking-widest mb-3">50+ Designs</p>
            <h2 className="text-4xl font-bold text-white">Choose your template</h2>
            <p className="text-white/70 mt-4 max-w-xl mx-auto">Professionally designed for every industry. Modern, Classic, Minimal, Creative, Executive and more.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayed.map((t, idx) => {
              const badges = idx === 0 ? ['Popular'] : idx === 2 ? ['ATS Ready'] : idx === 4 ? ['New'] : idx === 6 ? ['Popular'] : [];
              const layoutLabel: Record<string, string> = {
                'standard': 'Single Column',
                'sidebar-left': 'Two Column',
                'sidebar-right': 'Two Column',
                'minimal': 'Clean Layout',
                'two-column': 'Two Column',
                'bold-header': 'Bold Header',
                'header-split': 'Split Header',
              };
              return (
                <button
                  key={t.id}
                  onClick={() => goBuilderWithTemplate(t.id)}
                  className="group flex flex-col rounded-2xl overflow-hidden border border-white/20 hover:border-indigo-500/60 hover:shadow-2xl hover:shadow-indigo-500/15 transition-all duration-300 hover:-translate-y-2 text-left"
                >
                  {/* Thumbnail */}
                  <div className="relative aspect-[1/1.414] bg-white overflow-hidden">
                    <TemplateThumbnail template={t} accent={t.defaultAccent} sample={FAKE_PROFILES[idx % FAKE_PROFILES.length]} />
                    {/* Badges overlay top-left */}
                    {badges.length > 0 && (
                      <div className="absolute top-2 left-2 flex gap-1">
                        {badges.map(b => (
                          <span key={b} className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-600 text-white shadow">{b}</span>
                        ))}
                      </div>
                    )}
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-all duration-300 flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-all duration-200 scale-90 group-hover:scale-100 text-sm bg-indigo-600 text-white font-bold px-5 py-2.5 rounded-full shadow-lg">
                        Use Template →
                      </span>
                    </div>
                  </div>
                  {/* Card footer */}
                  <div className="bg-[#279691] px-4 py-3 border-t border-white/15 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-white truncate">{t.name}</div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] text-white/60">{t.category}</span>
                        <span className="w-1 h-1 rounded-full bg-white/15" />
                        <span className="text-[10px] text-white/60">{layoutLabel[t.layout] ?? t.layout}</span>
                      </div>
                    </div>
                    {/* Accent color swatch */}
                    <div className="flex-shrink-0 flex items-center gap-1.5">
                      <div className="w-4 h-4 rounded-full border-2 border-white/30 shadow-sm" style={{ background: t.defaultAccent }} />
                      <span className="text-[9px] text-white/70 font-mono uppercase">{t.defaultFont?.split(' ')[0]}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
          <div className="text-center mt-10">
            {!showAllTemplates ? (
              <button
                onClick={() => setShowAllTemplates(true)}
                className="border border-indigo-500/30 text-indigo-600 font-semibold px-8 py-3 rounded-full hover:bg-indigo-600/10 transition-colors text-sm"
              >
                Show All {templates.length} Templates →
              </button>
            ) : (
              <button
                onClick={goBuilder}
                className="bg-indigo-600 text-white font-bold px-8 py-3.5 rounded-full hover:bg-indigo-500 transition-colors"
              >
                Start With a Template
              </button>
            )}
          </div>
        </div>
      </section>
      {/* ─── ABOUT ─── */}
      <section id="about" className="py-24 px-6 bg-[#2E9E98] border-y border-black/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1">
              <p className="text-indigo-600 text-sm font-semibold uppercase tracking-widest mb-3">Our Mission</p>
              <h2 className="text-4xl font-bold text-white mb-6">
                Helping professionals<br />land their dream jobs
              </h2>
              <p className="text-white/70 leading-relaxed mb-6">
                Resume Studio was built with one goal: make professional resume creation accessible to everyone.
                Whether you're a fresh graduate or a C-suite executive, our tools help you put your best foot forward.
              </p>
              <p className="text-white/70 leading-relaxed mb-8">
                We believe your resume shouldn't be a barrier — it should be a launchpad. That's why we offer
                industry-leading templates, intuitive editing, and instant PDF export. Free account — sign up in seconds.
              </p>
              <div className="grid grid-cols-3 gap-6">
                {[
                  { icon: Users, v: '50K+', l: 'Users' },
                  { icon: Award, v: '50+', l: 'Templates' },
                  { icon: Clock, v: '< 5min', l: 'Avg. Time' },
                ].map(({ icon: Icon, v, l }) => (
                  <div key={l} className="bg-[#279691] border border-white/15 rounded-xl p-4 text-center">
                    <Icon className="w-5 h-5 text-indigo-600 mx-auto mb-2" />
                    <div className="text-xl font-bold text-white">{v}</div>
                    <div className="text-xs text-white/60 mt-0.5">{l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1 flex flex-col gap-4">
              {['ATS-Optimized Templates', 'Works in Any Browser', 'Free Account — Sign Up in Seconds', 'GDPR-Compliant & Secure', 'Constantly Updated Template Library'].map(item => (
                <div key={item} className="flex items-center gap-3 bg-[#279691] border border-white/15 rounded-xl px-5 py-4">
                  <Check className="w-4 h-4 text-indigo-600 flex-shrink-0" />
                  <span className="text-sm text-white/70">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* ─── FAQ ─── */}
      <section className="py-24 px-6 bg-[#3AAFA9]">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-indigo-600 text-sm font-semibold uppercase tracking-widest mb-3">FAQ</p>
            <h2 className="text-4xl font-bold text-white">Frequently Asked Questions</h2>
            <p className="text-white/70 mt-4">Everything you need to know about Resume Studio</p>
          </div>
          {[
            { q: 'Is Resume Studio completely free to use?', a: 'Yes! Resume Studio is free to use. Create an account in seconds and start building your professional resume right away. You can download your resume as a PDF at no cost.' },
            { q: 'Do I need design skills to create a resume?', a: 'No design skills needed at all. Our professionally designed templates handle all the formatting and layout for you. Simply fill in your details and your resume will look polished and professional instantly.' },
            { q: 'Can I download my resume as a PDF?', a: 'Absolutely. Once you\'re happy with your resume, click the "Download PDF" button. Your resume will be generated as a high-quality, print-ready PDF that you can send to employers or upload to job portals like LinkedIn, Indeed, and Naukri.' },
            { q: 'Are the resume templates ATS-friendly?', a: 'Yes, all our templates are designed to pass Applicant Tracking Systems (ATS). ATS software is used by most companies to filter resumes before a human sees them. Our clean, structured layouts ensure your resume is always readable by ATS scanners.' },
            { q: 'How many resume templates are available?', a: 'We offer 50+ professional resume templates across various styles — Modern, Classic, Minimal, Creative, and Executive. New templates are added regularly so you always have fresh designs to choose from.' },
            { q: 'Can I edit my resume after saving?', a: 'Yes! Your resume is auto-saved in your browser. You can come back anytime, make changes, and download a new version. Your data is never lost.' },
            { q: 'Which template should I choose?', a: 'It depends on your industry and experience. For corporate/finance roles, choose Classic or Modern templates. For creative fields like design or marketing, go with Creative templates. For tech roles, Minimal templates work great as they are clean and ATS-optimized.' },
            { q: 'Is my personal data safe?', a: 'Your resume data is stored locally in your browser — we don\'t store your personal information on our servers. Your data stays private and is always under your control.' },
          ].map(({ q, a }, i) => (
            <details key={i} className="group border border-white/15 rounded-xl mb-3 overflow-hidden">
              <summary className="flex items-center justify-between px-6 py-4 cursor-pointer text-white font-medium hover:text-indigo-500 transition-colors list-none">
                {q}
                <span className="ml-4 text-indigo-600 text-xl group-open:rotate-45 transition-transform duration-200 flex-shrink-0">+</span>
              </summary>
              <div className="px-6 pb-5 text-white/70 leading-relaxed text-sm">{a}</div>
            </details>
          ))}
        </div>
      </section>


      {/* ─── CTA BANNER ─── */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to build your resume?</h2>
          <p className="text-white/70 mb-10 text-lg">Join 50,000+ professionals. Free account — no credit card required.</p>
          <button
            onClick={goBuilder}
            className="bg-indigo-600 text-white font-bold px-10 py-4 rounded-full text-lg hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-500/25"
          >
            Create Your Resume Now →
          </button>

          {/* Tell your friends — FlowCV style */}
          <div className="mt-14 pt-10 border-t border-white/15">
            <p className="text-white font-semibold text-base mb-1">Tell your friends about us</p>
            <p className="text-white/60 text-sm mb-6">Help someone land their dream job</p>
            <div className="flex items-center justify-center gap-3">
              {/* WhatsApp */}
              <a
                href={`https://wa.me/?text=${encodeURIComponent('🚀 Free resume builder — create a professional resume in minutes!\nhttps://resume-artisan--boyking6205.replit.app')}`}
                target="_blank"
                rel="noopener noreferrer"
                title="Share on WhatsApp"
                className="w-10 h-10 rounded-full bg-white/12 border border-white/20 flex items-center justify-center text-white/70 hover:bg-[#25D366] hover:text-white hover:border-transparent transition-all"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
              {/* Instagram */}
              <button
                onClick={() => { navigator.clipboard.writeText('https://resume-artisan--boyking6205.replit.app'); alert('Link copied! Paste it on Instagram 📸'); }}
                title="Copy link for Instagram"
                className="w-10 h-10 rounded-full bg-white/12 border border-white/20 flex items-center justify-center text-white/70 hover:bg-gradient-to-tr hover:from-[#833ab4] hover:via-[#fd1d1d] hover:to-[#fcb045] hover:text-white hover:border-transparent transition-all"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </button>
              {/* Twitter / X */}
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent('🚀 Free resume builder — create a professional resume in minutes!')}&url=${encodeURIComponent('https://resume-artisan--boyking6205.replit.app')}`}
                target="_blank"
                rel="noopener noreferrer"
                title="Share on X (Twitter)"
                className="w-10 h-10 rounded-full bg-white/12 border border-white/20 flex items-center justify-center text-white/70 hover:bg-black hover:text-white hover:border-transparent transition-all"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              {/* LinkedIn */}
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent('https://resume-artisan--boyking6205.replit.app')}`}
                target="_blank"
                rel="noopener noreferrer"
                title="Share on LinkedIn"
                className="w-10 h-10 rounded-full bg-white/12 border border-white/20 flex items-center justify-center text-white/70 hover:bg-[#0077b5] hover:text-white hover:border-transparent transition-all"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              {/* Telegram */}
              <a
                href={`https://t.me/share/url?url=${encodeURIComponent('https://resume-artisan--boyking6205.replit.app')}&text=${encodeURIComponent('🚀 Free resume builder — create a professional resume in minutes!')}`}
                target="_blank"
                rel="noopener noreferrer"
                title="Share on Telegram"
                className="w-10 h-10 rounded-full bg-white/12 border border-white/20 flex items-center justify-center text-white/70 hover:bg-[#0088cc] hover:text-white hover:border-transparent transition-all"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                </svg>
              </a>
              {/* Facebook */}
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent('https://resume-artisan--boyking6205.replit.app')}`}
                target="_blank"
                rel="noopener noreferrer"
                title="Share on Facebook"
                className="w-10 h-10 rounded-full bg-white/12 border border-white/20 flex items-center justify-center text-white/70 hover:bg-[#1877f2] hover:text-white hover:border-transparent transition-all"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              {/* Copy Link */}
              <button
                onClick={() => { navigator.clipboard.writeText('https://resume-artisan--boyking6205.replit.app'); alert('Link copied!'); }}
                title="Copy link"
                className="w-10 h-10 rounded-full bg-white/12 border border-white/20 flex items-center justify-center text-white/70 hover:bg-indigo-600 hover:text-black hover:border-transparent transition-all"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>
      {/* ─── FOOTER ─── */}
      <footer className="border-t border-white/15 pt-14 pb-8 px-6 bg-[#3AAFA9]">
        <div className="max-w-7xl mx-auto">
          {/* Top row */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div className="md:col-span-1">
              <Logo variant="dark" size="sm" onClick={goBuilder} />
              <p className="text-white/60 text-xs leading-relaxed mt-4 max-w-[220px]">
                Free professional resume builder. No credit card. No watermark. Download PDF instantly.
              </p>
            </div>

            {/* Product */}
            <div>
              <h4 className="text-[#1e1e2e] text-xs font-semibold uppercase tracking-widest mb-4">Product</h4>
              <ul className="space-y-3">
                {[
                  { label: 'Templates', href: '#templates' },
                  { label: 'Features', href: '#features' },
                  { label: 'Resume Builder', href: '#', action: goBuilder },
                  { label: 'Download PDF', href: '#', action: goBuilder },
                ].map(({ label, href, action }) => (
                  <li key={label}>
                    <a
                      href={href}
                      onClick={action ? (e) => { e.preventDefault(); action(); } : undefined}
                      className="text-white/60 text-xs hover:text-indigo-500 transition-colors cursor-pointer"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-[#1e1e2e] text-xs font-semibold uppercase tracking-widest mb-4">Company</h4>
              <ul className="space-y-3">
                {[
                  { label: 'About Us', href: '/about' },
                  { label: 'Privacy Policy', href: '/privacy-policy' },
                  { label: 'Contact', href: 'mailto:support@resumestudio.app' },
                ].map(({ label, href }) => (
                  <li key={label}>
                    <a href={href} className="text-white/60 text-xs hover:text-indigo-500 transition-colors">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="text-[#1e1e2e] text-xs font-semibold uppercase tracking-widest mb-4">Resources</h4>
              <ul className="space-y-3">
                {[
                  { label: 'Resume Tips', href: '#' },
                  { label: 'ATS Guide', href: '#' },
                  { label: 'FAQ', href: '#' },
                ].map(({ label, href }) => (
                  <li key={label}>
                    <a href={href} className="text-white/60 text-xs hover:text-indigo-500 transition-colors">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom row */}
          <div className="border-t border-black/6 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[#3d3228] text-xs">© 2026 Resume Studio. All rights reserved.</p>
            <div className="flex gap-5">
              <a href="/privacy-policy" className="text-[#3d3228] text-xs hover:text-indigo-500 transition-colors">Privacy Policy</a>
              <a href="/about" className="text-[#3d3228] text-xs hover:text-indigo-500 transition-colors">About</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
