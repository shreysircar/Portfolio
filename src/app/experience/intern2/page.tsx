"use client";

import Image from "next/image";

export default function BirlasoftPage() {
  return (
    <main className="bg-[#F3F3F3] text-neutral-900 min-h-screen">
      <div className="px-10 lg:px-24 pt-20 pb-24">

        {/* ================= HERO ================= */}
        <div className="max-w-5xl">
          <p className="text-[13px] uppercase tracking-[0.18em] text-neutral-400 mb-3">
            Internship
          </p>

          <h1 className="text-[40px] md:text-[52px] lg:text-[60px] font-medium tracking-[-0.03em] leading-[1.05]">
            Birlasoft Ltd
          </h1>

          <p className="mt-3 text-[17px] text-neutral-500 font-medium">
            AI/ML Intern | June – July 2026
          </p>

          <p className="mt-6 text-[18px] text-neutral-600 leading-relaxed max-w-3xl">
Worked with Birlasoft's CTO team to research and prototype
next-generation AI systems for enterprise applications. My work centered on
AG-UI, AI agent workflows, real-time streaming, human-in-the-loop interactions,
and evaluating emerging AI protocols such as MCP, LangGraph, and A2A while
building a Proposal Assistant prototype.
          </p>

          <div className="mt-8 flex flex-wrap gap-3 max-w-3xl">
            {[
  "AG-UI",
  "LLMs",
  "MCP",
  "LangGraph",
  "A2A",
  "Generative AI",
  "SSE",
].map((tech) => (
              <span
                key={tech}
                className="px-4 py-1.5 text-[13px] border border-neutral-300 rounded-full text-neutral-600 bg-white/50"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="mt-12 h-[1px] bg-neutral-200 w-full" />

        {/* ================= CONTEXT ================= */}
        <section className="mt-16 max-w-4xl">
          <h2 className="text-[26px] tracking-[-0.02em] font-medium mb-5">
            Context
          </h2>

          <p className="text-[17px] text-neutral-600 leading-relaxed max-w-3xl">
The internship focused on understanding how enterprise AI applications move
beyond simple chat interfaces. I researched modern AI communication protocols,
studied agent orchestration concepts, and contributed to a Proposal Assistant
prototype that streamed intermediate workflow updates while processing RFP
documents. Alongside development, I evaluated how these technologies could be
adopted within enterprise software.
          </p>
        </section>

        {/* ================= ARCHITECTURE ================= */}
        <section className="mt-20 grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-[26px] tracking-[-0.02em] font-medium mb-5">
              Architecture
            </h2>

            <div className="space-y-4 text-[17px] text-neutral-600 leading-relaxed">
              <p>
             Researched the AG-UI protocol and its event-driven communication model.
              </p>

              <p>
       Designed AI workflows around structured events, streaming updates, and
human approval checkpoints.
              </p>

              <p>
           Implemented real-time communication between AI agents and the frontend
using Server-Sent Events.
              </p>

              <p>
               Built the prototype using Next.js, Node.js and TypeScript while keeping
the architecture modular for future AI workflows.
              </p>
            </div>
          </div>

          <div>
            <div className="relative w-full h-[260px] rounded-2xl overflow-hidden border border-neutral-200 bg-white">
              <Image
                src="/experience/intern2.png"
                alt="Birlasoft Logo"
                fill
                className="object-contain p-8"
              />
            </div>

            <p className="mt-3 text-[13px] text-neutral-500">
              Birlasoft Ltd
            </p>
          </div>
        </section>

        {/* ================= CONTRIBUTIONS ================= */}
        <section className="mt-20">
          <h2 className="text-[26px] tracking-[-0.02em] font-medium mb-8">
            Engineering Contributions
          </h2>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl">
            <div>
              <h3 className="text-[14px] uppercase tracking-[0.15em] text-neutral-400 mb-4">
                Core Systems
              </h3>

              <ul className="space-y-2 text-[17px] text-neutral-600">
                <li>• AG-UI protocol research</li>
                <li>• AG-UI event-driven backend</li>
                <li>• MCP & LangGraph evaluation</li>
                <li>• Reusable agent architecture</li>
                <li>• Enterprise AI documentation</li>
                <li>• A2A architecture exploration</li>
              </ul>
            </div>

            <div>
              <h3 className="text-[14px] uppercase tracking-[0.15em] text-neutral-400 mb-4">
                Engineering Focus
              </h3>

              <ul className="space-y-2 text-[17px] text-neutral-600">
                <li>• Enterprise Generative AI research</li>
                <li>• Human-in-the-loop workflows</li>
                <li>• Frontend-backend integration</li>
                <li>• Technical documentation</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ================= METRICS ================= */}
        <section className="mt-24">
          <h2 className="text-[26px] tracking-[-0.02em] font-medium mb-8">
            Highlights
          </h2>

          <div className="grid sm:grid-cols-3 gap-10 max-w-5xl">
            <Metric value="15+" label="AG-UI event types researched and evaluated" />
            <Metric value="4" label="Enterprise AI technologies evaluated" />
            <Metric value="3" label="AI courses completed" />
          </div>
        </section>

        {/* ================= REFLECTION ================= */}
        <section className="mt-24 max-w-4xl">
          <h2 className="text-[26px] tracking-[-0.02em] font-medium mb-5">
            Reflection
          </h2>

          <p className="text-[18px] text-neutral-600 leading-relaxed">
This internship fundamentally changed how I think about AI applications.
Rather than viewing LLMs as standalone models, I learned how enterprise AI
systems rely on communication protocols, structured workflows, streaming,
human oversight, and modular agent architectures. It gave me hands-on exposure
to the emerging technologies shaping production AI systems.
          </p>
        </section>

      </div>
    </main>
  );
}

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="text-[40px] tracking-[-0.03em] font-medium">
        {value}
      </p>

      <div className="mt-2 h-[1px] bg-neutral-300 w-8" />

      <p className="mt-3 text-[15px] text-neutral-500 leading-snug">
        {label}
      </p>
    </div>
  );
}