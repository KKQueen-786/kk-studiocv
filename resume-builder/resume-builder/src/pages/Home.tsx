import { useState, useRef } from 'react';
import { Editor } from '@/components/builder/Editor';
import { Preview } from '@/components/builder/Preview';
import { Button } from '@/components/ui/button';
import { Download, Printer, Settings2, LogOut, User, FileText, Palette, ChevronLeft, Zap } from 'lucide-react';
import { useResume } from '@/hooks/use-resume';
import { TemplateSelector } from '@/components/builder/TemplateSelector';
import { useLocation } from 'wouter';
import { Logo } from '@/components/Logo';
import { useUser, useClerk } from '@clerk/react';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'content' | 'design'>('content');
  const [downloading, setDownloading] = useState(false);
  const { data } = useResume();
  const previewRef = useRef<HTMLDivElement>(null);
  const [, navigate] = useLocation();
  const { user } = useUser();
  const { signOut } = useClerk();

  const getName = () =>
    [data.personalInfo.firstName, data.personalInfo.lastName].filter(Boolean).join('_') || 'Resume';

  const openResumeInNewWindow = () => {
    const element = previewRef.current;
    if (!element) return null;
    const printWindow = window.open('', '_blank');
    if (!printWindow) return null;
    const styles: string[] = [];
    Array.from(document.styleSheets).forEach(sheet => {
      try { Array.from(sheet.cssRules).forEach(rule => styles.push(rule.cssText)); } catch {}
    });
    const name = getName();
    printWindow.document.write(`<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>${name} Resume</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Merriweather:wght@300;400;700&family=Playfair+Display:wght@400;600;700&family=Roboto:wght@300;400;500;700&family=Lato:wght@300;400;700&family=Lora:wght@400;500;600&family=Open+Sans:wght@300;400;600&display=swap" rel="stylesheet">
  <style>
    ${styles.join('\n')}
    @page { margin: 0; size: A4 portrait; }
    *, *::before, *::after { box-sizing: border-box; }
    html, body { margin: 0; padding: 0; background: white; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  </style>
</head>
<body>${element.innerHTML}</body>
</html>`);
    printWindow.document.close();
    return printWindow;
  };

  const handlePrint = () => {
    const win = openResumeInNewWindow();
    if (!win) return;
    win.focus();
    setTimeout(() => win.print(), 700);
  };

  const handleDownloadPDF = async () => {
    setDownloading(true);
    try {
      const win = openResumeInNewWindow();
      if (!win) return;
      win.focus();
      setTimeout(() => { win.print(); setDownloading(false); }, 700);
    } catch { setDownloading(false); }
  };

  const userLabel = user?.firstName || user?.emailAddresses?.[0]?.emailAddress?.split('@')[0] || '';
  const resumeName = [data.personalInfo.firstName, data.personalInfo.lastName].filter(Boolean).join(' ') || 'Untitled Resume';

  return (
    <div className="flex h-screen w-full overflow-hidden font-sans bg-[#f0f0ee]">

      {/* ── Left sidebar — FlowCV style dark panel ── */}
      <div className="no-print w-full md:w-[400px] lg:w-[460px] xl:w-[500px] flex-shrink-0 flex flex-col h-full bg-white border-r border-slate-200/80 shadow-sm z-10">

        {/* Top bar */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-white">
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => navigate('/')}
              className="text-slate-400 hover:text-slate-700 transition-colors p-1 rounded-md hover:bg-slate-100"
              title="Back to home"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <Logo variant="light" size="sm" onClick={() => navigate('/')} />
          </div>

          <div className="flex items-center gap-2">
            {user && (
              <div className="flex items-center gap-1.5">
                {user.imageUrl ? (
                  <img src={user.imageUrl} alt="avatar" className="w-6 h-6 rounded-full object-cover border border-slate-200" />
                ) : (
                  <div className="w-6 h-6 rounded-full bg-indigo-600 flex items-center justify-center">
                    <User className="w-3.5 h-3.5 text-black" />
                  </div>
                )}
                <span className="text-xs text-slate-500 hidden lg:block max-w-[80px] truncate">{userLabel}</span>
                <button onClick={() => signOut({ redirectUrl: '/' })} title="Sign out" className="text-slate-300 hover:text-red-400 transition-colors p-0.5 rounded ml-0.5">
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Resume name + autosave */}
        <div className="px-5 py-3 border-b border-slate-100 bg-slate-50/60">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold text-slate-800 truncate max-w-[240px]">{resumeName}</div>
              <div className="flex items-center gap-1.5 mt-0.5">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span className="text-[10px] text-slate-400">Auto-saved</span>
              </div>
            </div>
            <div className="flex gap-1.5">
              <button
                onClick={handlePrint}
                className="hidden md:flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 border border-slate-200 hover:border-slate-300 px-3 py-1.5 rounded-lg transition-colors bg-white"
              >
                <Printer className="w-3.5 h-3.5" /> Print
              </button>
              <button
                onClick={handleDownloadPDF}
                disabled={downloading}
                className="flex items-center gap-1.5 text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-black px-3 py-1.5 rounded-lg transition-colors shadow-sm shadow-indigo-500/20 disabled:opacity-60"
              >
                <Download className="w-3.5 h-3.5" />
                {downloading ? 'Opening…' : 'Download PDF'}
              </button>
            </div>
          </div>
        </div>

        {/* Section tabs — FlowCV style pill tabs */}
        <div className="px-4 pt-3 pb-2 border-b border-slate-100">
          <div className="flex bg-slate-100 p-0.5 rounded-xl gap-0.5">
            <button
              onClick={() => setActiveTab('content')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-semibold rounded-[10px] transition-all ${activeTab === 'content' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <FileText className="w-3.5 h-3.5" /> Content
            </button>
            <button
              onClick={() => setActiveTab('design')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-semibold rounded-[10px] transition-all ${activeTab === 'design' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <Palette className="w-3.5 h-3.5" /> Design
            </button>
          </div>
        </div>

        {/* Scrollable editor panel */}
        <div className="flex-1 overflow-y-auto builder-scroll px-4 py-4">
          {activeTab === 'content' ? <Editor /> : <TemplateSelector />}
        </div>

        {/* Bottom tip bar */}
        <div className="px-4 py-2.5 border-t border-slate-100 bg-slate-50/60 hidden md:flex items-center gap-2">
          <Zap className="w-3.5 h-3.5 text-indigo-600 flex-shrink-0" />
          <span className="text-[10px] text-slate-400">Changes are saved automatically to your browser.</span>
        </div>
      </div>

      {/* ── Right preview area — FlowCV style ── */}
      <div className="flex-1 h-full bg-[#e8e8e5] flex flex-col relative overflow-hidden">
        {/* Preview header bar */}
        <div className="no-print absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-6 py-3 bg-[#e8e8e5]/90 backdrop-blur-sm border-b border-black/6">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <div className="w-2 h-2.5 bg-slate-400/60 rounded-[2px]" />
            <span>A4 Preview</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="hidden md:flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 border border-black/10 hover:border-black/20 px-3 py-1.5 rounded-lg transition-colors bg-white/70 hover:bg-white"
            >
              <Printer className="w-3 h-3" /> Print
            </button>
            <button
              onClick={handleDownloadPDF}
              disabled={downloading}
              className="flex items-center gap-1.5 text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-black px-4 py-1.5 rounded-lg transition-colors shadow-sm disabled:opacity-60"
            >
              <Download className="w-3.5 h-3.5" />
              {downloading ? 'Opening…' : 'Download PDF'}
            </button>
          </div>
        </div>

        {/* Resume preview */}
        <div className="flex-1 overflow-y-auto builder-scroll pt-14 pb-8 px-6 flex items-start justify-center">
          <div
            ref={previewRef}
            className="w-full max-w-[794px] shadow-[0_8px_40px_rgba(0,0,0,0.15)] rounded-sm overflow-hidden"
          >
            <Preview />
          </div>
        </div>
      </div>

      {/* Mobile top bar */}
      <div className="md:hidden fixed top-0 w-full bg-white border-b z-20 flex items-center justify-between px-4 py-3 no-print shadow-sm">
        <Logo variant="light" size="sm" onClick={() => navigate('/')} />
        <div className="flex gap-2">
          <Button size="sm" onClick={handlePrint} className="bg-slate-100 hover:bg-slate-200 text-slate-700 border-0 text-xs">
            <Printer className="w-3.5 h-3.5 mr-1" /> Print
          </Button>
          <Button size="sm" onClick={handleDownloadPDF} disabled={downloading} className="bg-indigo-600 hover:bg-indigo-500 text-black border-0 text-xs font-semibold">
            <Download className="w-3.5 h-3.5 mr-1" /> PDF
          </Button>
        </div>
      </div>
    </div>
  );
}
