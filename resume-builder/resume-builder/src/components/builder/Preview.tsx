import { useMemo } from 'react';
import { useResume } from '@/hooks/use-resume';
import { fontOptions, templates } from '@/lib/templates';

export function Preview() {
  const { data } = useResume();
  const { personalInfo, summary, experience, education, skills, settings } = data;
  
  const template = useMemo(() => templates.find(t => t.id === settings.templateId) || templates[0], [settings.templateId]);
  
  const cssVars = {
    '--accent-color': settings.accentColor,
    '--text-color': settings.textColor,
    '--font-family': fontToCss(settings.fontFamily),
    '--font-size': sizeToPx(settings.fontSize),
    '--line-spacing': spacingToLh(settings.lineSpacing),
    '--photo-border': settings.photoBorderColor,
  } as React.CSSProperties;

  const initials = `${personalInfo.firstName?.[0] ?? ''}${personalInfo.lastName?.[0] ?? ''}`.toUpperCase();

  const renderPhoto = (size = 120, darkBg = true, showPlaceholder = true) => {
    const radius = settings.photoShape === 'circle' ? '50%' : '8px';
    const border = `3px solid ${darkBg ? 'rgba(255,255,255,0.35)' : 'var(--photo-border)'}`;
    const baseStyle: React.CSSProperties = {
      width: size, height: size, borderRadius: radius,
      border, flexShrink: 0, display: 'flex', alignItems: 'center',
      justifyContent: 'center', overflow: 'hidden',
    };
    if (personalInfo.photoUrl) {
      return (
        <img src={personalInfo.photoUrl} alt="Profile" className="object-cover"
          style={{ ...baseStyle, objectFit: 'cover' }} />
      );
    }
    if (!showPlaceholder) return null;
    if (darkBg) {
      return (
        <div style={{ ...baseStyle, backgroundColor: 'rgba(255,255,255,0.18)' }}>
          <svg viewBox="0 0 120 120" width={size} height={size} xmlns="http://www.w3.org/2000/svg">
            <circle cx="60" cy="46" r="22" fill="rgba(255,255,255,0.6)" />
            <ellipse cx="60" cy="102" rx="36" ry="28" fill="rgba(255,255,255,0.6)" />
          </svg>
        </div>
      );
    }
    return (
      <div style={{ ...baseStyle, backgroundColor: 'var(--accent-color)', opacity: 0.92 }}>
        <svg viewBox="0 0 120 120" width={size} height={size} xmlns="http://www.w3.org/2000/svg">
          <circle cx="60" cy="46" r="22" fill="rgba(255,255,255,0.55)" />
          <ellipse cx="60" cy="102" rx="36" ry="28" fill="rgba(255,255,255,0.55)" />
          {initials && (
            <text x="60" y="52" textAnchor="middle" dominantBaseline="middle"
              fontSize="26" fontWeight="700" fill="rgba(255,255,255,0.92)"
              fontFamily="Inter, sans-serif">{initials}</text>
          )}
        </svg>
      </div>
    );
  };

  const skillArray = skills.split(',').map(s => s.trim()).filter(Boolean);

  const Layout = () => {
    switch (template.layout) {
      case 'sidebar-left':
        return (
          <div className="flex h-full flex-row">
            <div className="w-[32%] bg-[var(--accent-color)] text-white p-8 flex flex-col gap-8 print:break-inside-avoid">
              <div className="flex flex-col items-center text-center gap-4">
                {renderPhoto()}
                <div>
                  <h1 className="text-2xl font-bold leading-tight tracking-tight text-white mb-1" style={{ fontSize: 'calc(var(--font-size) * 1.8)' }}>
                    {personalInfo.firstName} {personalInfo.lastName}
                  </h1>
                  <h2 className="text-lg font-medium opacity-90">{personalInfo.jobTitle}</h2>
                </div>
              </div>
              
              <div className="space-y-4 text-sm opacity-90 mt-2">
                {personalInfo.email && <div>{personalInfo.email}</div>}
                {personalInfo.phone && <div>{personalInfo.phone}</div>}
                {personalInfo.location && <div>{personalInfo.location}</div>}
                {personalInfo.website && <div>{personalInfo.website}</div>}
              </div>

              {skillArray.length > 0 && (
                <div className="mt-4">
                  <h3 className="text-lg font-bold border-b border-white/20 pb-2 mb-3 uppercase tracking-wider text-white">Skills</h3>
                  <div className="flex flex-col gap-1 text-sm opacity-90">
                    {skillArray.map((skill, i) => (
                      <div key={i}>{skill}</div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="w-[68%] p-8 flex flex-col gap-6">
              {summary && (
                <section>
                  <h3 className="text-xl font-bold border-b-2 border-[var(--accent-color)] pb-1 mb-3 uppercase tracking-wider text-[var(--accent-color)]">Profile</h3>
                  <p className="whitespace-pre-line leading-[var(--line-spacing)] text-sm">{summary}</p>
                </section>
              )}

              {experience.length > 0 && (
                <section>
                  <h3 className="text-xl font-bold border-b-2 border-[var(--accent-color)] pb-1 mb-4 uppercase tracking-wider text-[var(--accent-color)]">Experience</h3>
                  <div className="space-y-5">
                    {experience.map(exp => (
                      <div key={exp.id} className="print:break-inside-avoid">
                        <div className="flex justify-between items-baseline mb-1">
                          <h4 className="font-bold text-[1.1em]">{exp.title}</h4>
                          <div className="text-xs font-semibold text-[var(--accent-color)] shrink-0 ml-4">
                            {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                          </div>
                        </div>
                        <div className="text-sm font-medium mb-2 italic opacity-80">
                          {exp.company}{exp.location ? `, ${exp.location}` : ''}
                        </div>
                        {exp.description && (
                          <p className="text-sm whitespace-pre-line leading-[var(--line-spacing)] ml-3 pl-3 border-l-2 border-slate-200">
                            {exp.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {education.length > 0 && (
                <section className="mt-2">
                  <h3 className="text-xl font-bold border-b-2 border-[var(--accent-color)] pb-1 mb-4 uppercase tracking-wider text-[var(--accent-color)]">Education</h3>
                  <div className="space-y-4">
                    {education.map(edu => (
                      <div key={edu.id} className="print:break-inside-avoid">
                        <div className="flex justify-between items-baseline mb-1">
                          <h4 className="font-bold text-[1.1em]">{edu.degree}</h4>
                          <div className="text-xs font-semibold shrink-0 ml-4 opacity-70">
                            {edu.startDate} - {edu.endDate}
                          </div>
                        </div>
                        <div className="text-sm font-medium mb-1">
                          {edu.school}{edu.location ? `, ${edu.location}` : ''}
                        </div>
                        {edu.description && (
                          <p className="text-sm whitespace-pre-line leading-[var(--line-spacing)] opacity-80">
                            {edu.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>
          </div>
        );

      case 'minimal':
        return (
          <div className="p-10 flex flex-col gap-8 h-full max-w-3xl mx-auto">
            <header className="flex items-center gap-6 border-b border-slate-200 pb-8">
              {renderPhoto(100, false, false)}
              <div className="flex-1">
                <h1 className="text-3xl font-light tracking-tight mb-2" style={{ fontSize: 'calc(var(--font-size) * 2.2)', color: 'var(--text-color)' }}>
                  {personalInfo.firstName} {personalInfo.lastName}
                </h1>
                <h2 className="text-lg font-medium opacity-70 uppercase tracking-widest">{personalInfo.jobTitle}</h2>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs mt-4 opacity-60">
                  {personalInfo.email && <span>{personalInfo.email}</span>}
                  {personalInfo.phone && <span>• {personalInfo.phone}</span>}
                  {personalInfo.location && <span>• {personalInfo.location}</span>}
                  {personalInfo.website && <span>• {personalInfo.website}</span>}
                </div>
              </div>
            </header>

            {summary && (
              <section>
                <p className="whitespace-pre-line leading-[var(--line-spacing)] text-[1.05em] font-light opacity-90">{summary}</p>
              </section>
            )}

            <div className="grid grid-cols-1 md:grid-cols-[1fr_200px] gap-10">
              <div className="space-y-8">
                {experience.length > 0 && (
                  <section>
                    <h3 className="text-sm font-bold uppercase tracking-widest text-[var(--accent-color)] mb-5">Experience</h3>
                    <div className="space-y-6">
                      {experience.map(exp => (
                        <div key={exp.id} className="print:break-inside-avoid">
                          <div className="flex justify-between items-baseline">
                            <h4 className="font-semibold text-[1.1em]">{exp.title} <span className="font-normal opacity-60 ml-1">at {exp.company}</span></h4>
                          </div>
                          <div className="text-xs uppercase tracking-wider mb-3 opacity-50 mt-1">
                            {exp.startDate} — {exp.current ? 'Present' : exp.endDate}
                          </div>
                          {exp.description && (
                            <p className="text-sm whitespace-pre-line leading-[var(--line-spacing)] opacity-80">
                              {exp.description}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {education.length > 0 && (
                  <section>
                    <h3 className="text-sm font-bold uppercase tracking-widest text-[var(--accent-color)] mb-5">Education</h3>
                    <div className="space-y-5">
                      {education.map(edu => (
                        <div key={edu.id} className="print:break-inside-avoid">
                          <h4 className="font-semibold text-[1.05em]">{edu.degree}</h4>
                          <div className="text-sm opacity-80 mt-1">{edu.school}</div>
                          <div className="text-xs uppercase tracking-wider opacity-50 mt-1">
                            {edu.startDate} — {edu.endDate}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}
              </div>

              {skillArray.length > 0 && (
                <div className="space-y-6">
                  <section>
                    <h3 className="text-sm font-bold uppercase tracking-widest text-[var(--accent-color)] mb-4">Expertise</h3>
                    <ul className="space-y-2 text-sm opacity-80">
                      {skillArray.map((skill, i) => (
                        <li key={i}>{skill}</li>
                      ))}
                    </ul>
                  </section>
                </div>
              )}
            </div>
          </div>
        );

      case 'header-split':
      case 'bold-header':
        const headerBg = template.layout === 'bold-header' ? 'bg-[var(--accent-color)] text-white' : '';
        const headerText = template.layout === 'bold-header' ? 'text-white' : 'text-[var(--accent-color)]';
        const sectionText = template.layout === 'bold-header' ? 'text-[var(--accent-color)]' : 'text-slate-900';

        return (
          <div className="flex flex-col h-full">
            <header className={`${headerBg} p-8 flex items-center gap-6 print:break-inside-avoid`}>
              {renderPhoto(110, template.layout === 'bold-header')}
              <div className="flex-1">
                <h1 className={`text-4xl font-bold tracking-tight mb-2 ${headerText}`} style={{ fontSize: 'calc(var(--font-size) * 2.5)' }}>
                  {personalInfo.firstName} {personalInfo.lastName}
                </h1>
                <h2 className="text-xl font-medium opacity-90">{personalInfo.jobTitle}</h2>
                <div className="flex flex-wrap gap-4 text-sm mt-3 opacity-80">
                  {personalInfo.email && <span>{personalInfo.email}</span>}
                  {personalInfo.phone && <span>{personalInfo.phone}</span>}
                  {personalInfo.location && <span>{personalInfo.location}</span>}
                  {personalInfo.website && <span>{personalInfo.website}</span>}
                </div>
              </div>
            </header>

            <div className="p-8 flex flex-col gap-8 flex-1 bg-white">
              {summary && (
                <section>
                  <p className="whitespace-pre-line leading-[var(--line-spacing)] text-[1.05em]">{summary}</p>
                </section>
              )}

              <div className="grid grid-cols-[1fr_250px] gap-8">
                <div className="space-y-8">
                  {experience.length > 0 && (
                    <section>
                      <h3 className={`text-xl font-bold uppercase tracking-wider mb-4 border-b-2 pb-1`} style={{ borderColor: 'var(--accent-color)', color: 'var(--accent-color)' }}>Experience</h3>
                      <div className="space-y-6">
                        {experience.map(exp => (
                          <div key={exp.id} className="print:break-inside-avoid relative pl-4 border-l-2 border-slate-200">
                            <div className="absolute w-2 h-2 bg-[var(--accent-color)] rounded-full -left-[5px] top-2"></div>
                            <div className="flex flex-col mb-2">
                              <h4 className="font-bold text-[1.1em]">{exp.title}</h4>
                              <div className="text-sm font-semibold opacity-80 text-[var(--accent-color)]">
                                {exp.company} • {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                              </div>
                            </div>
                            {exp.description && (
                              <p className="text-sm whitespace-pre-line leading-[var(--line-spacing)] opacity-90">
                                {exp.description}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {education.length > 0 && (
                    <section>
                      <h3 className={`text-xl font-bold uppercase tracking-wider mb-4 border-b-2 pb-1`} style={{ borderColor: 'var(--accent-color)', color: 'var(--accent-color)' }}>Education</h3>
                      <div className="space-y-5">
                        {education.map(edu => (
                          <div key={edu.id} className="print:break-inside-avoid relative pl-4 border-l-2 border-slate-200">
                            <div className="absolute w-2 h-2 bg-[var(--accent-color)] rounded-full -left-[5px] top-2"></div>
                            <h4 className="font-bold text-[1.05em]">{edu.degree}</h4>
                            <div className="text-sm opacity-80 font-medium">{edu.school}</div>
                            <div className="text-xs uppercase tracking-wider opacity-60 mt-1">
                              {edu.startDate} — {edu.endDate}
                            </div>
                            {edu.description && (
                              <p className="text-sm mt-2 opacity-80 leading-[var(--line-spacing)]">
                                {edu.description}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </section>
                  )}
                </div>

                <div className="space-y-8">
                  {skillArray.length > 0 && (
                    <section>
                      <h3 className={`text-xl font-bold uppercase tracking-wider mb-4 border-b-2 pb-1`} style={{ borderColor: 'var(--accent-color)', color: 'var(--accent-color)' }}>Skills</h3>
                      <div className="flex flex-wrap gap-2">
                        {skillArray.map((skill, i) => (
                          <span key={i} className="px-2.5 py-1 bg-slate-100 text-sm font-medium rounded-sm shadow-sm" style={{ color: 'var(--accent-color)' }}>
                            {skill}
                          </span>
                        ))}
                      </div>
                    </section>
                  )}
                </div>
              </div>
            </div>
          </div>
        );

      // default: 'standard' or 'two-column'
      default:
        return (
          <div className="p-8 flex flex-col gap-6 h-full">
            <header className="text-center border-b-4 pb-6" style={{ borderColor: 'var(--accent-color)' }}>
              {renderPhoto(100, false, false)}
              <h1 className="text-4xl font-bold tracking-tight mb-2 mt-4" style={{ fontSize: 'calc(var(--font-size) * 2.8)', color: 'var(--text-color)' }}>
                {personalInfo.firstName} {personalInfo.lastName}
              </h1>
              <h2 className="text-xl font-medium opacity-80 tracking-wide uppercase">{personalInfo.jobTitle}</h2>
              <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm mt-4 opacity-70">
                {personalInfo.email && <span>{personalInfo.email}</span>}
                {personalInfo.phone && <span>• {personalInfo.phone}</span>}
                {personalInfo.location && <span>• {personalInfo.location}</span>}
                {personalInfo.website && <span>• {personalInfo.website}</span>}
              </div>
            </header>

            {summary && (
              <section className="text-center px-8">
                <p className="whitespace-pre-line leading-[var(--line-spacing)] text-sm italic opacity-90">{summary}</p>
              </section>
            )}

            <div className={template.layout === 'two-column' ? 'grid grid-cols-2 gap-8' : 'flex flex-col gap-6'}>
              {experience.length > 0 && (
                <section>
                  <h3 className="text-lg font-bold uppercase tracking-widest text-center bg-slate-100 py-1 mb-4" style={{ color: 'var(--accent-color)' }}>Professional Experience</h3>
                  <div className="space-y-5">
                    {experience.map(exp => (
                      <div key={exp.id} className="print:break-inside-avoid">
                        <div className="flex justify-between items-baseline">
                          <h4 className="font-bold text-[1.1em]">{exp.title}</h4>
                          <span className="text-sm font-semibold opacity-70 shrink-0 ml-4">
                            {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                          </span>
                        </div>
                        <div className="text-sm text-[var(--accent-color)] font-bold mb-2">
                          {exp.company}{exp.location ? `, ${exp.location}` : ''}
                        </div>
                        {exp.description && (
                          <p className="text-sm whitespace-pre-line leading-[var(--line-spacing)] opacity-90">
                            {exp.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              <div className={template.layout === 'two-column' ? 'flex flex-col gap-6' : 'grid grid-cols-[1fr_1fr] gap-8'}>
                {education.length > 0 && (
                  <section>
                    <h3 className="text-lg font-bold uppercase tracking-widest text-center bg-slate-100 py-1 mb-4" style={{ color: 'var(--accent-color)' }}>Education</h3>
                    <div className="space-y-4">
                      {education.map(edu => (
                        <div key={edu.id} className="print:break-inside-avoid text-center">
                          <h4 className="font-bold text-[1.05em]">{edu.degree}</h4>
                          <div className="text-sm font-medium">{edu.school}</div>
                          <div className="text-xs uppercase opacity-60 mt-1">
                            {edu.startDate} — {edu.endDate}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {skillArray.length > 0 && (
                  <section>
                    <h3 className="text-lg font-bold uppercase tracking-widest text-center bg-slate-100 py-1 mb-4" style={{ color: 'var(--accent-color)' }}>Skills</h3>
                    <div className="flex flex-wrap justify-center gap-2">
                      {skillArray.map((skill, i) => (
                        <span key={i} className="px-3 py-1 border rounded-full text-sm opacity-80 border-slate-300">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </section>
                )}
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="w-full max-w-[850px] mx-auto transition-all duration-300 ease-in-out pb-20 md:pb-0">
      {/* 
        A4 paper ratio is 1:1.414. 
        Using aspect-ratio combined with w-full ensures it scales perfectly.
        On print, this wrapper container overrides to fill the printed page.
      */}
      <div 
        className="resume-print-container bg-white shadow-xl mx-auto overflow-hidden relative"
        style={{ 
          ...cssVars,
          fontFamily: 'var(--font-family)',
          color: 'var(--text-color)',
          fontSize: 'var(--font-size)',
          aspectRatio: '1 / 1.414',
          minHeight: '1122px', // Approx A4 height at 794px width
        }}
      >
        <Layout />
      </div>
    </div>
  );
}

// Helpers
function fontToCss(fontName: string) {
  const font = fontOptions.find(f => f.name === fontName);
  return font ? font.value : fontOptions[0].value;
}

function sizeToPx(size: string) {
  switch (size) {
    case 'sm': return '13px';
    case 'lg': return '16px';
    default: return '14.5px'; // base
  }
}

function spacingToLh(spacing: string) {
  switch (spacing) {
    case 'tight': return '1.25';
    case 'relaxed': return '1.75';
    default: return '1.5'; // normal
  }
}
