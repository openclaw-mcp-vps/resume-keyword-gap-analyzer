export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="max-w-3xl mx-auto px-4 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          For Job Seekers &amp; Career Coaches
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Find Missing Keywords Between Your{" "}
          <span className="text-[#58a6ff]">Resume &amp; Job Posting</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Instantly compare your resume against any job description. Discover skill gaps, missing keywords, and get actionable suggestions to land more interviews.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Analyzing — $9/mo
        </a>
        <div className="mt-10 bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 bg-[#0d1117] border border-[#30363d] rounded-lg p-4">
              <p className="text-xs text-[#58a6ff] font-semibold uppercase mb-2">Your Resume</p>
              <div className="space-y-1">
                {["JavaScript", "React", "Node.js", "CSS"].map((k) => (
                  <span key={k} className="inline-block bg-[#1f6feb33] text-[#58a6ff] text-xs px-2 py-0.5 rounded mr-1 mb-1">{k}</span>
                ))}
              </div>
            </div>
            <div className="flex-1 bg-[#0d1117] border border-[#30363d] rounded-lg p-4">
              <p className="text-xs text-[#f85149] font-semibold uppercase mb-2">Missing Keywords</p>
              <div className="space-y-1">
                {["TypeScript", "GraphQL", "Docker", "AWS"].map((k) => (
                  <span key={k} className="inline-block bg-[#f8514933] text-[#f85149] text-xs px-2 py-0.5 rounded mr-1 mb-1">{k}</span>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-3">
            <div className="flex-1 bg-[#0d1117] rounded-full h-2">
              <div className="bg-[#58a6ff] h-2 rounded-full" style={{width: "45%"}}></div>
            </div>
            <span className="text-[#8b949e] text-xs">45% keyword match</span>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="max-w-sm mx-auto bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] font-semibold uppercase text-xs tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$9<span className="text-xl text-[#8b949e] font-normal">/mo</span></p>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to get hired faster</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited resume analyses",
              "Keyword gap reports with scoring",
              "Improvement suggestions",
              "PDF &amp; DOCX support",
              "Priority support"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm">
                <span className="text-[#3fb950] font-bold">✓</span>
                <span dangerouslySetInnerHTML={{__html: f}} />
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "What file formats are supported?",
              a: "We support PDF and DOCX formats for both resumes and job descriptions. You can also paste text directly."
            },
            {
              q: "How does the keyword analysis work?",
              a: "Our NLP engine extracts skills, tools, and qualifications from both documents, then scores your resume against the job posting to surface gaps."
            },
            {
              q: "Can I cancel anytime?",
              a: "Yes. Cancel your subscription at any time from your billing portal. No questions asked, no hidden fees."
            }
          ].map(({q, a}) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-[#8b949e] text-sm">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#484f58] text-xs">
        &copy; {new Date().getFullYear()} Resume Keyword Gap Analyzer. All rights reserved.
      </footer>
    </main>
  );
}
