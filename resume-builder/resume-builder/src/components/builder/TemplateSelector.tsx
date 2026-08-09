import { useState } from 'react';
import { useResume } from '@/hooks/use-resume';
import { templates, fontOptions, colorOptions, type Template } from '@/lib/templates';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Check } from 'lucide-react';

const CATEGORIES = ['All', 'Modern', 'Classic', 'Minimal', 'Creative', 'Professional', 'Elegant', 'Corporate', 'Startup', 'Academic', 'Executive', 'Artistic', 'Simple', 'Detailed', 'Colorful', 'Bold'] as const;

export interface ThumbnailSample {
  name: string;
  firstName: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  company1: string;
  role1: string;
  years1: string;
  bullet1a: string;
  bullet1b: string;
  company2: string;
  role2: string;
  years2: string;
  bullet2: string;
  school: string;
  degree: string;
  gradYear: string;
  skills: string;
  photo?: string;
}

const DEFAULT_SAMPLE: ThumbnailSample = {
  name: 'Alex Johnson', firstName: 'Alex',
  title: 'Full Stack Software Engineer',
  email: 'alex@email.com', phone: '+1 415 555 0192', location: 'San Francisco, CA',
  company1: 'Stripe', role1: 'Senior Software Engineer', years1: '2021 – Present',
  bullet1a: 'Built billing infra for 2M+ merchants.', bullet1b: 'Led team of 5, cut drop-off 30%.',
  company2: 'Airbnb', role2: 'Software Engineer', years2: '2018 – 2021',
  bullet2: 'React tools for 4M+ active hosts.',
  school: 'MIT', degree: 'B.Sc. Computer Science', gradYear: '2016',
  skills: 'React · TypeScript · Node.js · AWS · Docker',
};

export function TemplateThumbnail({ template, accent, sample: s = DEFAULT_SAMPLE }: { template: Template; accent: string; sample?: ThumbnailSample }) {
  const a = accent;
  const txt = '#1e293b';
  const sub = '#64748b';
  const lt = '#94a3b8';
  const wh = 'rgba(255,255,255,0.92)';
  const ws = 'rgba(255,255,255,0.55)';
  const seed = s.name.replace(/\s+/g, '');
  const clipSL = `sl-${seed}`;
  const clipSR = `sr-${seed}`;
  const clipBH = `bh-${seed}`;

  switch (template.layout) {
    case 'sidebar-left':
      return (
        <svg viewBox="0 0 100 141" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <defs>
            <clipPath id={clipSL}><circle cx="16.5" cy="19" r="9" /></clipPath>
          </defs>
          <rect width="100" height="141" fill="#f1f5f9" />
          <rect x="0" y="0" width="33" height="141" fill={a} />
          {/* Photo */}
          {s.photo ? (
            <>
              <circle cx="16.5" cy="19" r="9" fill="rgba(255,255,255,0.3)" />
              <image href={s.photo} x="7.5" y="10" width="18" height="18" clipPath={`url(#${clipSL})`} preserveAspectRatio="xMidYMid slice" />
              <circle cx="16.5" cy="19" r="9" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="0.8" />
            </>
          ) : (
            <>
              <circle cx="16.5" cy="19" r="9" fill="rgba(255,255,255,0.25)" />
              <circle cx="16.5" cy="16" r="4" fill="rgba(255,255,255,0.5)" />
              <ellipse cx="16.5" cy="26" rx="6" ry="4" fill="rgba(255,255,255,0.5)" />
            </>
          )}
          {/* Sidebar name */}
          <text x="16.5" y="34" textAnchor="middle" fontSize="4" fontWeight="bold" fill={wh}>{s.firstName}</text>
          <text x="16.5" y="39" textAnchor="middle" fontSize="3" fill={ws}>{s.role1.replace('Senior ','Sr. ').split(' ').slice(0,2).join(' ')}</text>
          {/* Sidebar contact */}
          <text x="4" y="48" fontSize="2.8" fill={ws}>{s.email}</text>
          <text x="4" y="52.5" fontSize="2.8" fill={ws}>{s.phone}</text>
          <text x="4" y="57" fontSize="2.8" fill={ws}>{s.location}</text>
          {/* Sidebar skills header */}
          <text x="4" y="65" fontSize="3" fontWeight="bold" fill={wh}>SKILLS</text>
          <text x="4" y="70.5" fontSize="2.8" fill={ws}>{s.skills.split(' · ').slice(0,2).join(' • ')}</text>
          <text x="4" y="75" fontSize="2.8" fill={ws}>{s.skills.split(' · ')[2] ?? ''}</text>
          <text x="4" y="79.5" fontSize="2.8" fill={ws}>{s.skills.split(' · ')[3] ?? ''}</text>
          <text x="4" y="84" fontSize="2.8" fill={ws}>{s.skills.split(' · ').slice(4).join(' • ')}</text>
          {/* Main experience */}
          <text x="37" y="11" fontSize="3.2" fontWeight="bold" fill={a}>EXPERIENCE</text>
          <rect x="37" y="13" width="55" height="0.6" fill={a} opacity="0.4" />
          <text x="37" y="19" fontSize="3.2" fontWeight="bold" fill={txt}>{s.role1}</text>
          <text x="37" y="23.5" fontSize="2.8" fill={a}>{s.company1} · {s.years1}</text>
          <text x="37" y="28" fontSize="2.6" fill={sub}>{s.bullet1a}</text>
          <text x="37" y="31.5" fontSize="2.6" fill={sub}>{s.bullet1b}</text>
          <text x="37" y="39" fontSize="3.2" fontWeight="bold" fill={txt}>{s.role2}</text>
          <text x="37" y="43.5" fontSize="2.8" fill={a}>{s.company2} · {s.years2}</text>
          <text x="37" y="48" fontSize="2.6" fill={sub}>{s.bullet2}</text>
          {/* Education */}
          <text x="37" y="59" fontSize="3.2" fontWeight="bold" fill={a}>EDUCATION</text>
          <rect x="37" y="61" width="55" height="0.6" fill={a} opacity="0.4" />
          <text x="37" y="66" fontSize="3" fontWeight="bold" fill={txt}>{s.degree}</text>
          <text x="37" y="70.5" fontSize="2.8" fill={sub}>{s.school} · {s.gradYear}</text>
        </svg>
      );

    case 'sidebar-right':
      return (
        <svg viewBox="0 0 100 141" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <defs>
            <clipPath id={clipSR}><circle cx="83.5" cy="19" r="9" /></clipPath>
          </defs>
          <rect width="100" height="141" fill="#f1f5f9" />
          <rect x="67" y="0" width="33" height="141" fill={a} />
          <text x="4" y="11" fontSize="5" fontWeight="bold" fill={txt}>{s.name}</text>
          <text x="4" y="17" fontSize="3" fill={sub}>{s.title}</text>
          <rect x="4" y="20" width="58" height="0.6" fill={a} opacity="0.5" />
          <text x="4" y="25" fontSize="2.6" fill={lt}>{s.email} · {s.phone}</text>
          <text x="4" y="29.5" fontSize="3.2" fontWeight="bold" fill={a}>EXPERIENCE</text>
          <text x="4" y="34.5" fontSize="3" fontWeight="bold" fill={txt}>{s.role1}</text>
          <text x="4" y="38.5" fontSize="2.8" fill={a}>{s.company1} · {s.years1}</text>
          <text x="4" y="42.5" fontSize="2.6" fill={sub}>{s.bullet1a}</text>
          <text x="4" y="46" fontSize="2.6" fill={sub}>{s.bullet1b}</text>
          <text x="4" y="52" fontSize="3" fontWeight="bold" fill={txt}>{s.role2}</text>
          <text x="4" y="56" fontSize="2.8" fill={a}>{s.company2} · {s.years2}</text>
          <text x="4" y="60" fontSize="2.6" fill={sub}>{s.bullet2}</text>
          <text x="4" y="66" fontSize="3.2" fontWeight="bold" fill={a}>EDUCATION</text>
          <text x="4" y="71" fontSize="3" fontWeight="bold" fill={txt}>{s.degree}</text>
          <text x="4" y="75" fontSize="2.8" fill={sub}>{s.school} · {s.gradYear}</text>
          {s.photo ? (
            <>
              <circle cx="83.5" cy="19" r="9" fill="rgba(255,255,255,0.2)" />
              <image href={s.photo} x="74.5" y="10" width="18" height="18" clipPath={`url(#${clipSR})`} preserveAspectRatio="xMidYMid slice" />
              <circle cx="83.5" cy="19" r="9" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="0.8" />
            </>
          ) : (
            <>
              <circle cx="83.5" cy="19" r="9" fill="rgba(255,255,255,0.25)" />
              <circle cx="83.5" cy="16" r="4" fill="rgba(255,255,255,0.5)" />
              <ellipse cx="83.5" cy="26" rx="6" ry="4" fill="rgba(255,255,255,0.5)" />
            </>
          )}
          <text x="83.5" y="33" textAnchor="middle" fontSize="2.8" fontWeight="bold" fill={wh}>{s.firstName}</text>
          <text x="70" y="42" fontSize="2.6" fill={ws}>{s.email}</text>
          <text x="70" y="46.5" fontSize="2.6" fill={ws}>{s.phone}</text>
          <text x="70" y="51" fontSize="2.6" fill={ws}>{s.location.split(',')[0]}</text>
          <text x="70" y="58" fontSize="3" fontWeight="bold" fill={wh}>SKILLS</text>
          <text x="70" y="63" fontSize="2.6" fill={ws}>{s.skills.split(' · ').slice(0,2).join(' · ')}</text>
          <text x="70" y="67.5" fontSize="2.6" fill={ws}>{s.skills.split(' · ')[2] ?? ''}</text>
          <text x="70" y="72" fontSize="2.6" fill={ws}>{s.skills.split(' · ')[3] ?? ''}</text>
          <text x="70" y="76.5" fontSize="2.6" fill={ws}>{s.skills.split(' · ').slice(4).join(' · ')}</text>
        </svg>
      );

    case 'minimal':
      return (
        <svg viewBox="0 0 100 141" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <rect width="100" height="141" fill="#ffffff" />
          <text x="8" y="13" fontSize="6" fontWeight="300" fill={txt}>{s.name}</text>
          <text x="8" y="20" fontSize="3.2" fill={sub}>{s.title}</text>
          <rect x="8" y="23" width="84" height="0.5" fill={a} opacity="0.35" />
          <text x="8" y="28" fontSize="2.6" fill={lt}>{s.email}</text>
          <text x="38" y="28" fontSize="2.6" fill={lt}>{s.phone}</text>
          <text x="68" y="28" fontSize="2.6" fill={lt}>{s.location.split(',')[0]}</text>
          <rect x="8" y="31.5" width="84" height="0.5" fill="#e2e8f0" />
          <text x="8" y="39" fontSize="2.8" fontWeight="bold" letterSpacing="1" fill={a}>EXPERIENCE</text>
          <text x="8" y="44.5" fontSize="3" fontWeight="600" fill={txt}>{s.role1}</text>
          <text x="8" y="49" fontSize="2.7" fill={sub}>{s.company1} · {s.years1}</text>
          <text x="8" y="53" fontSize="2.5" fill={lt}>{s.bullet1a}</text>
          <text x="8" y="61" fontSize="3" fontWeight="600" fill={txt}>{s.role2}</text>
          <text x="8" y="65.5" fontSize="2.7" fill={sub}>{s.company2} · {s.years2}</text>
          <text x="8" y="69.5" fontSize="2.5" fill={lt}>{s.bullet2}</text>
          <text x="8" y="77" fontSize="2.8" fontWeight="bold" letterSpacing="1" fill={a}>EDUCATION</text>
          <text x="8" y="82.5" fontSize="3" fontWeight="600" fill={txt}>{s.degree}</text>
          <text x="8" y="87" fontSize="2.7" fill={sub}>{s.school} · {s.gradYear}</text>
          <text x="8" y="95" fontSize="2.8" fontWeight="bold" letterSpacing="1" fill={a}>SKILLS</text>
          <text x="8" y="100" fontSize="2.6" fill={lt}>{s.skills}</text>
        </svg>
      );

    case 'bold-header':
      return (
        <svg viewBox="0 0 100 141" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <defs>
            <clipPath id={clipBH}><circle cx="87" cy="19" r="10" /></clipPath>
          </defs>
          <rect width="100" height="141" fill="#f8fafc" />
          <rect x="0" y="0" width="100" height="38" fill={a} />
          <text x="8" y="12" fontSize="5.5" fontWeight="bold" fill={wh}>{s.name}</text>
          <text x="8" y="19" fontSize="3" fill={ws}>{s.title}</text>
          <text x="8" y="25" fontSize="2.6" fill={ws}>{s.email}</text>
          <text x="42" y="25" fontSize="2.6" fill={ws}>{s.phone}</text>
          <text x="8" y="30" fontSize="2.6" fill={ws}>{s.location}</text>
          {s.photo ? (
            <>
              <circle cx="87" cy="19" r="10" fill="rgba(255,255,255,0.15)" />
              <image href={s.photo} x="77" y="9" width="20" height="20" clipPath={`url(#${clipBH})`} preserveAspectRatio="xMidYMid slice" />
              <circle cx="87" cy="19" r="10" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" />
            </>
          ) : null}
          <text x="8" y="44" fontSize="3.2" fontWeight="bold" fill={a}>EXPERIENCE</text>
          <text x="8" y="49" fontSize="3" fontWeight="bold" fill={txt}>{s.role1}</text>
          <text x="8" y="53" fontSize="2.7" fill={sub}>{s.company1} · {s.years1}</text>
          <text x="8" y="57" fontSize="2.5" fill={lt}>{s.bullet1a}</text>
          <text x="8" y="61" fontSize="2.5" fill={lt}>{s.bullet1b}</text>
          <text x="8" y="67" fontSize="3" fontWeight="bold" fill={txt}>{s.role2}</text>
          <text x="8" y="71" fontSize="2.7" fill={sub}>{s.company2} · {s.years2}</text>
          <text x="8" y="75" fontSize="2.5" fill={lt}>{s.bullet2}</text>
          <text x="8" y="82" fontSize="3.2" fontWeight="bold" fill={a}>EDUCATION</text>
          <text x="8" y="87" fontSize="3" fontWeight="bold" fill={txt}>{s.degree}</text>
          <text x="8" y="91.5" fontSize="2.7" fill={sub}>{s.school} · {s.gradYear}</text>
          <text x="8" y="99" fontSize="3.2" fontWeight="bold" fill={a}>SKILLS</text>
          <text x="8" y="104" fontSize="2.6" fill={lt}>{s.skills}</text>
        </svg>
      );

    case 'header-split':
      return (
        <svg viewBox="0 0 100 141" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <rect width="100" height="141" fill="#f8fafc" />
          <rect x="0" y="0" width="50" height="34" fill={a} />
          <rect x="50" y="0" width="50" height="34" fill="#1e293b" />
          <text x="4" y="11" fontSize="4.5" fontWeight="bold" fill={wh}>{s.name}</text>
          <text x="4" y="17" fontSize="2.8" fill={ws}>{s.title}</text>
          <text x="4" y="22" fontSize="2.5" fill={ws}>{s.email}</text>
          <text x="4" y="27" fontSize="2.5" fill={ws}>{s.location}</text>
          <text x="53" y="10" fontSize="2.6" fill={ws}>{s.phone}</text>
          <text x="53" y="15" fontSize="2.6" fill={ws}>LinkedIn · GitHub</text>
          <text x="53" y="20" fontSize="2.6" fill={ws}>{s.school} Alumni</text>
          <text x="8" y="42" fontSize="3.2" fontWeight="bold" fill={a}>EXPERIENCE</text>
          <rect x="8" y="44" width="84" height="0.5" fill={a} opacity="0.4" />
          <text x="8" y="49.5" fontSize="3" fontWeight="bold" fill={txt}>{s.role1}</text>
          <text x="8" y="54" fontSize="2.7" fill={sub}>{s.company1} · {s.years1}</text>
          <text x="8" y="58" fontSize="2.5" fill={lt}>{s.bullet1a}</text>
          <text x="8" y="64" fontSize="3" fontWeight="bold" fill={txt}>{s.role2}</text>
          <text x="8" y="68.5" fontSize="2.7" fill={sub}>{s.company2} · {s.years2}</text>
          <text x="8" y="72.5" fontSize="2.5" fill={lt}>{s.bullet2}</text>
          <text x="8" y="79" fontSize="3.2" fontWeight="bold" fill={a}>EDUCATION</text>
          <rect x="8" y="81" width="84" height="0.5" fill={a} opacity="0.4" />
          <text x="8" y="86.5" fontSize="3" fontWeight="bold" fill={txt}>{s.degree}</text>
          <text x="8" y="91" fontSize="2.7" fill={sub}>{s.school} · {s.gradYear}</text>
        </svg>
      );

    case 'two-column':
      return (
        <svg viewBox="0 0 100 141" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <rect width="100" height="141" fill="#f8fafc" />
          <text x="50" y="10" textAnchor="middle" fontSize="5" fontWeight="bold" fill={txt}>{s.name}</text>
          <text x="50" y="16" textAnchor="middle" fontSize="3" fill={a}>{s.title}</text>
          <text x="50" y="21.5" textAnchor="middle" fontSize="2.5" fill={lt}>{s.email} · {s.location.split(',')[0]}</text>
          <rect x="8" y="24.5" width="84" height="1" fill={a} opacity="0.5" />
          <text x="8" y="31" fontSize="3.2" fontWeight="bold" fill={a}>EXPERIENCE</text>
          <text x="8" y="36.5" fontSize="3" fontWeight="bold" fill={txt}>{s.role1}</text>
          <text x="8" y="40.5" fontSize="2.7" fill={sub}>{s.company1} · {s.years1}</text>
          <text x="8" y="44.5" fontSize="2.5" fill={lt}>{s.bullet1a}</text>
          <text x="8" y="48" fontSize="2.5" fill={lt}>{s.bullet1b}</text>
          <text x="8" y="54.5" fontSize="3" fontWeight="bold" fill={txt}>{s.role2}</text>
          <text x="8" y="58.5" fontSize="2.7" fill={sub}>{s.company2} · {s.years2}</text>
          <text x="8" y="62.5" fontSize="2.5" fill={lt}>{s.bullet2}</text>
          <text x="8" y="69" fontSize="3.2" fontWeight="bold" fill={a}>EDUCATION</text>
          <text x="8" y="74" fontSize="3" fontWeight="bold" fill={txt}>{s.degree}</text>
          <text x="8" y="78" fontSize="2.7" fill={sub}>{s.school} · {s.gradYear}</text>
          <rect x="51" y="27" width="0.6" height="95" fill="#e2e8f0" />
          <text x="55" y="31" fontSize="3.2" fontWeight="bold" fill={a}>SKILLS</text>
          <text x="55" y="36.5" fontSize="2.7" fill={sub}>{s.skills.split(' · ').slice(0,2).join(' · ')}</text>
          <text x="55" y="41" fontSize="2.7" fill={sub}>{s.skills.split(' · ').slice(2,4).join(' · ')}</text>
          <text x="55" y="45.5" fontSize="2.7" fill={sub}>{s.skills.split(' · ').slice(4).join(' · ')}</text>
          <text x="55" y="62" fontSize="3.2" fontWeight="bold" fill={a}>EDUCATION</text>
          <text x="55" y="67.5" fontSize="2.7" fill={sub}>{s.school}</text>
          <text x="55" y="72" fontSize="2.7" fill={sub}>{s.degree.split('.')[0]}. {s.gradYear}</text>
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 100 141" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <rect width="100" height="141" fill="#f8fafc" />
          <text x="50" y="13" textAnchor="middle" fontSize="5.5" fontWeight="bold" fill={a}>{s.name}</text>
          <text x="50" y="20" textAnchor="middle" fontSize="3" fill={sub}>{s.title}</text>
          <text x="50" y="26" textAnchor="middle" fontSize="2.5" fill={lt}>{s.email} · {s.phone} · {s.location}</text>
          <rect x="8" y="29" width="84" height="1.5" rx="0.75" fill={a} opacity="0.7" />
          <text x="8" y="36.5" fontSize="3.2" fontWeight="bold" fill={a}>PROFESSIONAL EXPERIENCE</text>
          <text x="8" y="42" fontSize="3" fontWeight="bold" fill={txt}>{s.role1}</text>
          <text x="8" y="46.5" fontSize="2.7" fill={sub}>{s.company1} · {s.location} · {s.years1}</text>
          <text x="8" y="50.5" fontSize="2.5" fill={lt}>{s.bullet1a}</text>
          <text x="8" y="54" fontSize="2.5" fill={lt}>{s.bullet1b}</text>
          <text x="8" y="60.5" fontSize="3" fontWeight="bold" fill={txt}>{s.role2}</text>
          <text x="8" y="65" fontSize="2.7" fill={sub}>{s.company2} · {s.years2}</text>
          <text x="8" y="69" fontSize="2.5" fill={lt}>{s.bullet2}</text>
          <text x="8" y="75.5" fontSize="3.2" fontWeight="bold" fill={a}>EDUCATION</text>
          <text x="8" y="81" fontSize="3" fontWeight="bold" fill={txt}>{s.degree}</text>
          <text x="8" y="85.5" fontSize="2.7" fill={sub}>{s.school} · {s.gradYear}</text>
          <text x="8" y="92" fontSize="3.2" fontWeight="bold" fill={a}>SKILLS</text>
          <text x="8" y="97.5" fontSize="2.6" fill={lt}>{s.skills}</text>
        </svg>
      );
  }
}

export function TemplateSelector() {
  const { data, updateSettings } = useResume();
  const { settings } = data;
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [visibleCount, setVisibleCount] = useState(8);

  const handleTemplateSelect = (templateId: string) => {
    const template = templates.find(t => t.id === templateId);
    if (template) {
      updateSettings({ templateId, accentColor: template.defaultAccent });
    }
  };

  const filtered = activeCategory === 'All'
    ? templates
    : templates.filter(t => t.category === activeCategory);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = filtered.length > visibleCount;

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setVisibleCount(8);
  };

  return (
    <div className="w-full space-y-8 pb-24">
      {/* Templates */}
      <div className="space-y-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight">Choose Template</h2>
          <p className="text-xs text-muted-foreground mt-0.5">{filtered.length} templates{activeCategory !== 'All' ? ` in ${activeCategory}` : ''}</p>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                activeCategory === cat
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Template grid — FlowCV-style 2-column visual cards */}
        <div className="grid grid-cols-2 gap-4">
          {visible.map(t => {
            const isSelected = settings.templateId === t.id;
            const previewAccent = isSelected ? settings.accentColor : t.defaultAccent;
            return (
              <button
                key={t.id}
                onClick={() => handleTemplateSelect(t.id)}
                className={`group relative flex flex-col rounded-xl overflow-hidden transition-all duration-150 ${
                  isSelected
                    ? 'ring-2 ring-primary shadow-lg'
                    : 'ring-1 ring-border hover:ring-primary/50 hover:shadow-lg'
                }`}
              >
                {/* Thumbnail — A4 ratio */}
                <div className="relative bg-white aspect-[1/1.414] w-full overflow-hidden">
                  <TemplateThumbnail template={t} accent={previewAccent} />

                  {/* Hover overlay with "Select" label */}
                  <div className="absolute inset-0 bg-primary/8 opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-3">
                    {!isSelected && (
                      <span className="text-[10px] font-semibold bg-primary text-primary-foreground px-3 py-1 rounded-full shadow">
                        Select
                      </span>
                    )}
                  </div>

                  {/* Selected badge */}
                  {isSelected && (
                    <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-primary flex items-center justify-center shadow-md">
                      <Check className="w-3.5 h-3.5 text-primary-foreground" />
                    </div>
                  )}
                </div>

                {/* Label */}
                <div className={`px-3 py-2 text-left border-t transition-colors ${isSelected ? 'bg-primary/5 border-primary/20' : 'bg-white border-border'}`}>
                  <div className={`text-[12px] font-semibold truncate leading-tight ${isSelected ? 'text-primary' : 'text-slate-800'}`}>{t.name}</div>
                  <div className="text-[10px] text-muted-foreground leading-tight mt-0.5">{t.category}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Show More / Show Less */}
        {hasMore && (
          <button
            onClick={() => setVisibleCount(v => v + 8)}
            className="w-full py-2.5 rounded-xl border border-dashed border-border text-xs font-semibold text-muted-foreground hover:border-primary/40 hover:text-primary transition-colors"
          >
            Show More Templates ({filtered.length - visibleCount} remaining)
          </button>
        )}
        {!hasMore && visibleCount > 8 && (
          <button
            onClick={() => setVisibleCount(8)}
            className="w-full py-2 text-xs text-muted-foreground hover:text-primary transition-colors"
          >
            Show Less
          </button>
        )}
      </div>

      {/* Colors */}
      <div className="space-y-5 border-t pt-6">
        <h3 className="text-base font-semibold tracking-tight">Colors</h3>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-xs text-muted-foreground">Accent Color</Label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={settings.accentColor}
                onChange={(e) => updateSettings({ accentColor: e.target.value })}
                className="w-6 h-6 rounded cursor-pointer border border-border p-0 bg-transparent"
              />
              <code className="text-[10px] text-muted-foreground uppercase">{settings.accentColor}</code>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {colorOptions.slice(0, 32).map(color => (
              <button
                key={color}
                title={color}
                style={{ backgroundColor: color }}
                onClick={() => updateSettings({ accentColor: color })}
                className={`w-7 h-7 rounded-full transition-transform hover:scale-110 ${
                  settings.accentColor === color
                    ? 'ring-2 ring-offset-2 ring-primary scale-110'
                    : 'ring-1 ring-black/10'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <Label className="text-xs text-muted-foreground">Text Color</Label>
          <div className="flex gap-2">
            {[
              { label: 'Black', value: '#000000' },
              { label: 'Dark', value: '#111111' },
              { label: 'Slate', value: '#334155' },
              { label: 'Navy', value: '#1e3a8a' },
            ].map(c => (
              <button
                key={c.value}
                onClick={() => updateSettings({ textColor: c.value })}
                className={`flex-1 py-1.5 rounded border text-[11px] font-semibold transition-colors ${
                  settings.textColor === c.value
                    ? 'border-primary bg-primary/5 text-primary'
                    : 'border-border text-muted-foreground hover:border-slate-300'
                }`}
                style={{ color: settings.textColor === c.value ? undefined : c.value }}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Typography */}
      <div className="space-y-5 border-t pt-6">
        <h3 className="text-base font-semibold tracking-tight">Typography</h3>

        <div className="space-y-3">
          <Label className="text-xs text-muted-foreground">Font Family</Label>
          <Select value={settings.fontFamily} onValueChange={(v) => updateSettings({ fontFamily: v })}>
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {fontOptions.map(f => (
                <SelectItem key={f.name} value={f.name} style={{ fontFamily: f.value }}>
                  {f.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Font Size</Label>
            <Select value={settings.fontSize} onValueChange={(v: 'sm' | 'base' | 'lg') => updateSettings({ fontSize: v })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="sm">Small</SelectItem>
                <SelectItem value="base">Medium</SelectItem>
                <SelectItem value="lg">Large</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Line Spacing</Label>
            <Select value={settings.lineSpacing} onValueChange={(v: 'tight' | 'normal' | 'relaxed') => updateSettings({ lineSpacing: v })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="tight">Tight</SelectItem>
                <SelectItem value="normal">Normal</SelectItem>
                <SelectItem value="relaxed">Relaxed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
    </div>
  );
}
