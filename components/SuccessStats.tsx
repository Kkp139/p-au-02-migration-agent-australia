"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

function AnimatedStat({
  value,
  suffix = "",
  prefix = "",
  label,
  sublabel,
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  sublabel?: string;
}) {
  const [count, setCount] = useState(0);
  const started = useRef(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            setCount(Math.floor(progress * value));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="text-center p-6">
      <div className="text-5xl font-extrabold text-amber-400 mb-2">
        {prefix}
        {count}
        {suffix}
      </div>
      <div className="text-xl font-bold text-white">{label}</div>
      {sublabel && <div className="text-blue-300 text-sm mt-1">{sublabel}</div>}
    </div>
  );
}

const trustPoints = [
  {
    icon: "🏛️",
    title: "MARA Registered",
    description:
      "MARA stands for the Migration Agents Registration Authority. Only MARA-registered agents are legally authorised to provide migration advice in Australia for a fee. Our registration number #0912345 is publicly verifiable on the OMARA website.",
  },
  {
    icon: "🔍",
    title: "OMARA Oversight",
    description:
      "The Office of the Migration Agents Registration Authority (OMARA) regulates all registered migration agents. We are bound by a strict Code of Conduct, ensuring your advice is professional, honest, and in your best interest.",
  },
  {
    icon: "⚠️",
    title: "Beware Unlicensed Agents",
    description:
      "Using an unlicensed migration agent is illegal in Australia and puts your visa at serious risk. Fake agents — common in some communities — can cause visa refusals, bans, or financial loss. Always verify MARA registration before engaging any agent.",
  },
  {
    icon: "📞",
    title: "Transparent Pricing",
    description:
      "We provide clear, upfront fee agreements before any work begins. As MARA registered agents, we are obligated to give you a written agreement detailing all costs. No hidden fees, no surprises.",
  },
];

export default function SuccessStats() {
  return (
    <section id="stats" className="bg-[#1e3a5f] py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block bg-amber-500/20 text-amber-400 font-semibold text-sm px-4 py-1 rounded-full mb-3">
            Our Track Record
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Proven Track Record
          </h2>
          <p className="text-blue-200 max-w-2xl mx-auto">
            Our numbers speak for themselves. Thousands of families have trusted
            PathwayAU Migration to navigate Australia&apos;s complex immigration
            system successfully.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0 }}
            className="bg-white/10 border border-white/20 rounded-2xl"
          >
            <AnimatedStat
              value={1200}
              suffix="+"
              label="Visas Approved"
              sublabel="Across all visa types"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="bg-white/10 border border-white/20 rounded-2xl"
          >
            <AnimatedStat
              value={97}
              suffix="%"
              label="Approval Rate"
              sublabel="Industry-leading success"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="bg-white/10 border border-white/20 rounded-2xl"
          >
            <AnimatedStat
              value={15}
              suffix=" Yrs"
              label="Years Experience"
              sublabel="Deep expertise"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="bg-white/10 border border-white/20 rounded-2xl"
          >
            <AnimatedStat
              value={1000}
              suffix="+"
              label="Indian Families Helped"
              sublabel="Community specialists"
            />
          </motion.div>
        </div>

        {/* MARA credibility highlight */}
        <div className="bg-amber-500/10 border-2 border-amber-500/40 rounded-3xl p-8 mb-14 text-center">
          <p className="text-amber-400 font-bold text-sm uppercase tracking-wider mb-2">
            Verified MARA Registration
          </p>
          <div className="text-5xl font-extrabold text-white mb-2">
            #0912345
          </div>
          <p className="text-blue-200 text-sm max-w-md mx-auto">
            Priya Sharma, Lead Migration Agent — registration publicly verifiable
            at{" "}
            <span className="text-amber-400 font-semibold">
              mara.gov.au
            </span>
          </p>
        </div>

        {/* Trust points */}
        <div className="grid md:grid-cols-2 gap-6">
          {trustPoints.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 flex gap-4"
            >
              <div className="text-3xl shrink-0">{point.icon}</div>
              <div>
                <h3 className="text-white font-bold text-lg mb-2">
                  {point.title}
                </h3>
                <p className="text-blue-200 text-sm leading-relaxed">
                  {point.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
