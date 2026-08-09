import { Link } from "wouter";

export default function About() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#e8d9b0]">
      <header className="border-b border-white/8 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-amber-400 hover:text-amber-300 transition-colors text-sm">
            ← Back to Home
          </Link>
          <span className="text-[#6b5a3e] text-xs">Resume Studio</span>
        </div>
      </header>

      {/* Hero */}
      <section className="py-24 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <p className="text-amber-400 text-sm font-semibold uppercase tracking-widest mb-4">Our Story</p>
          <h1 className="text-5xl font-bold text-white mb-6 leading-tight">
            Built to help everyone<br />land their dream job
          </h1>
          <p className="text-[#a09070] text-lg leading-relaxed">
            Resume Studio was created with one mission — make professional resume building accessible to everyone, for free. No hidden fees, no watermarks, no design experience required.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 px-6 bg-[#0d0d0d]">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: '🎯', title: 'Our Mission', body: 'To democratize professional resume building. Every job seeker deserves a beautiful, effective resume — regardless of their budget or design skills.' },
            { icon: '💡', title: 'Our Vision', body: 'A world where a great resume is never the barrier between a talented person and their dream opportunity. We believe skills matter more than presentation budgets.' },
            { icon: '❤️', title: 'Our Values', body: 'Free first, privacy-focused, and user-driven. Your resume data stays in your browser — we never store your personal information on our servers.' },
          ].map(({ icon, title, body }) => (
            <div key={title} className="bg-[#111] border border-white/8 rounded-2xl p-7">
              <div className="text-3xl mb-4">{icon}</div>
              <h3 className="text-white font-semibold text-lg mb-3">{title}</h3>
              <p className="text-[#a09070] text-sm leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-white">Resume Studio by the numbers</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { num: '50,000+', label: 'Resumes Created' },
              { num: '50+', label: 'Templates' },
              { num: '100%', label: 'Free to Use' },
              { num: '4.9★', label: 'User Rating' },
            ].map(({ num, label }) => (
              <div key={label} className="bg-[#111] border border-white/8 rounded-2xl p-6 text-center">
                <div className="text-3xl font-black text-amber-400 mb-2">{num}</div>
                <div className="text-[#a09070] text-sm">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="py-16 px-6 bg-[#0d0d0d]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white">Why Resume Studio?</h2>
            <p className="text-[#a09070] mt-3">We're different from other resume builders — here's why</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: 'Truly Free — No Credit Card', body: 'Unlike other resume builders that charge ₹500–₹2000 to download your resume, Resume Studio is completely free. Create, customize, and download as a PDF without paying a rupee.' },
              { title: 'Your Data Stays Private', body: 'Your resume content — name, contact info, work history — is saved only in your browser. We never transmit or store your personal data on any server.' },
              { title: 'ATS-Optimized Templates', body: 'All 50+ templates are designed to pass Applicant Tracking Systems (ATS) used by companies like TCS, Infosys, Google, and Amazon. Your resume gets seen by humans, not filtered by bots.' },
              { title: 'Works for All Industries', body: 'Whether you\'re applying for an IT job, MBA programs, government positions, or creative roles — we have templates tailored for every industry and career level.' },
            ].map(({ title, body }) => (
              <div key={title} className="flex gap-4">
                <div className="w-5 h-5 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <div className="w-2 h-2 rounded-full bg-amber-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">{title}</h3>
                  <p className="text-[#a09070] text-sm leading-relaxed">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 text-center">
        <div className="max-w-xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to build your resume?</h2>
          <p className="text-[#a09070] mb-8">Join 50,000+ professionals. Free — no credit card required.</p>
          <Link href="/">
            <button className="bg-amber-500 text-black font-bold px-10 py-4 rounded-full text-lg hover:bg-amber-400 transition-colors shadow-lg shadow-amber-500/25">
              Get Started Free →
            </button>
          </Link>
        </div>
      </section>

      <footer className="border-t border-white/8 py-8 px-6">
        <div className="max-w-5xl mx-auto text-center text-xs text-[#6b5a3e]">
          © 2026 Resume Studio. All rights reserved. &nbsp;|&nbsp;
          <Link href="/privacy-policy" className="hover:text-amber-400 transition-colors">Privacy Policy</Link>
        </div>
      </footer>
    </div>
  );
}
