export default function Page() {
  const faqs = [
    {
      q: "How does the bot detect raids?",
      a: "It analyzes message frequency, join patterns, and content similarity across users in real-time. When thresholds are exceeded, it flags the event as a coordinated attack."
    },
    {
      q: "Will it ban legitimate users?",
      a: "No. The bot applies temporary slowmode and mute restrictions, not permanent bans. Moderators receive full evidence logs to review before any permanent action."
    },
    {
      q: "Which Discord permissions does the bot need?",
      a: "It requires Manage Messages, Manage Roles, and Send Messages permissions. It never needs admin access to your server."
    }
  ];

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-sm font-medium px-3 py-1 rounded-full mb-6 border border-[#58a6ff]/20">
          Real-Time Protection
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Auto-Block Discord Raid Attacks
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Detects coordinated spam attacks and automatically applies temporary restrictions while alerting moderators with full evidence — before the damage is done.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          Start Protecting Your Server — $12/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-3">Cancel anytime. Works with servers 1000+ members.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-3 gap-4 mb-20">
        {[
          { icon: "⚡", label: "Instant Detection", desc: "Flags raids within seconds of onset" },
          { icon: "🛡️", label: "Auto-Restrict", desc: "Applies slowmode and mutes automatically" },
          { icon: "📋", label: "Evidence Logs", desc: "Full audit trail sent to moderators" }
        ].map((f) => (
          <div key={f.label} className="bg-[#161b22] border border-[#30363d] rounded-lg p-4 text-center">
            <div className="text-2xl mb-2">{f.icon}</div>
            <div className="text-white font-semibold text-sm mb-1">{f.label}</div>
            <div className="text-[#8b949e] text-xs">{f.desc}</div>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] font-semibold text-sm mb-2 uppercase tracking-wide">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$12</div>
          <div className="text-[#8b949e] text-sm mb-6">/month per server</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited raid detection events",
              "Auto slowmode + role muting",
              "Webhook alerts with evidence",
              "Pattern analysis dashboard",
              "Priority support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm">
                <span className="text-[#58a6ff]">✓</span>
                <span className="text-[#c9d1d9]">{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
              <div className="text-white font-semibold mb-2">{faq.q}</div>
              <div className="text-[#8b949e] text-sm leading-relaxed">{faq.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs mt-20">
        © {new Date().getFullYear()} Discord Raid Auto-Blocker. Not affiliated with Discord Inc.
      </footer>
    </main>
  );
}
