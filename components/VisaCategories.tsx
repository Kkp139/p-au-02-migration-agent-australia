"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface VisaTab {
  id: string;
  icon: string;
  title: string;
  subclasses: string;
  description: string;
  processingTime: string;
  requirements: string[];
  successRate: number;
}

const visaTabs: VisaTab[] = [
  {
    id: "partner",
    icon: "💑",
    title: "Partner / Spouse Visa",
    subclasses: "Subclass 820/801 · 309/100",
    description:
      "Join your Australian partner or spouse permanently. The onshore 820/801 pathway lets you live and work in Australia while your permanent visa is processed. The offshore 309/100 is for applicants outside Australia.",
    processingTime: "12–24 months (820), 24–36 months (309)",
    requirements: [
      "Genuine relationship evidence (photos, financial, social)",
      "Sponsor eligibility — Australian citizen or PR",
      "Health examinations & police clearances",
      "Indian documents: marriage certificate (apostille recommended)",
      "Joint finances, shared utilities, communication records",
    ],
    successRate: 96,
  },
  {
    id: "skilled",
    icon: "🎓",
    title: "Skilled Migration",
    subclasses: "Subclass 189 · 190 · 491",
    description:
      "Australia's points-tested skilled migration stream for qualified professionals. Subclass 189 is independent, 190 requires state nomination, and 491 targets regional areas — all with pathways to permanent residency.",
    processingTime: "6–18 months depending on EOI ranking",
    requirements: [
      "Eligible occupation on the relevant skilled occupation list",
      "Skills assessment from relevant authority (engineers, IT, health, etc.)",
      "Minimum 65 points on the points test",
      "Competent English (IELTS, PTE, TOEFL)",
      "Age under 45, relevant work experience",
    ],
    successRate: 98,
  },
  {
    id: "student",
    icon: "📚",
    title: "Student & Graduate Visa",
    subclasses: "Subclass 500 · 485",
    description:
      "Study at an Australian university or college with the Student visa (500), then remain after graduation on the Temporary Graduate visa (485) to gain Australian work experience toward permanent residency.",
    processingTime: "Student: 4–8 weeks · Graduate 485: 3–5 months",
    requirements: [
      "Confirmation of Enrolment (CoE) from a registered Australian provider",
      "Genuine Temporary Entrant (GTE) statement",
      "Financial capacity to support yourself",
      "English proficiency (IELTS/PTE)",
      "485: degree from Australian institution (2+ years study)",
    ],
    successRate: 97,
  },
  {
    id: "employer",
    icon: "🏢",
    title: "Employer Sponsored",
    subclasses: "Subclass 482 · 186",
    description:
      "Work in Australia with a sponsoring employer. The Temporary Skill Shortage visa (482) lets skilled workers fill gaps while Employer Nomination Scheme (186) provides a direct permanent pathway for long-term employees.",
    processingTime: "TSS 482: 2–4 months · ENS 186: 6–12 months",
    requirements: [
      "Approved Standard Business Sponsor (SBS) employer",
      "Occupation on the relevant skilled list",
      "Skills assessment (occupationally dependent)",
      "Minimum 2 years relevant work experience",
      "Salary at or above the Temporary Skilled Migration Income Threshold (TSMIT)",
    ],
    successRate: 95,
  },
  {
    id: "visitor",
    icon: "✈️",
    title: "Visitor & Tourist",
    subclasses: "Subclass 600 · ETA",
    description:
      "Visit Australia for holidays, family visits, or business. The Electronic Travel Authority (ETA) is fast and digital. The Visitor visa (600) suits longer stays, business visitors, or those from non-ETA eligible countries.",
    processingTime: "ETA: minutes · Subclass 600: 1–8 weeks",
    requirements: [
      "Valid passport (Indian passport → Subclass 600)",
      "Genuine intention to visit temporarily",
      "Sufficient funds for stay",
      "Ties to home country (employment, property, family)",
      "No visa refusals or overstays on record",
    ],
    successRate: 94,
  },
];

export default function VisaCategories() {
  const [activeTab, setActiveTab] = useState(visaTabs[0].id);
  const active = visaTabs.find((t) => t.id === activeTab)!;

  return (
    <section id="visas" className="bg-[#f8fafc] py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block bg-amber-100 text-amber-700 font-semibold text-sm px-4 py-1 rounded-full mb-3">
            All Visa Types
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1e3a5f] mb-4">
            We Handle All Major Visa Types
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            From partner visas to skilled migration — our MARA registered agents
            have the expertise to guide you through every Australian visa
            pathway.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {visaTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full font-semibold text-sm transition-all ${
                activeTab === tab.id
                  ? "bg-[#1e3a5f] text-white shadow-lg"
                  : "bg-white text-[#1e3a5f] border border-[#1e3a5f]/20 hover:border-[#1e3a5f]/50"
              }`}
            >
              <span>{tab.icon}</span>
              {tab.title}
            </button>
          ))}
        </div>

        {/* Content panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-3xl shadow-xl overflow-hidden"
          >
            <div className="grid md:grid-cols-2">
              {/* Left info */}
              <div className="p-8 lg:p-10">
                <div className="flex items-start gap-4 mb-6">
                  <span className="text-4xl">{active.icon}</span>
                  <div>
                    <h3 className="text-2xl font-extrabold text-[#1e3a5f]">
                      {active.title}
                    </h3>
                    <p className="text-amber-600 font-semibold text-sm mt-0.5">
                      {active.subclasses}
                    </p>
                  </div>
                </div>

                <p className="text-gray-600 leading-relaxed mb-6">
                  {active.description}
                </p>

                <div className="flex items-center gap-3 bg-blue-50 rounded-xl px-4 py-3 mb-6">
                  <svg
                    className="w-5 h-5 text-[#1e3a5f] shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <div>
                    <p className="text-xs text-gray-500 font-medium">
                      Typical Processing Time
                    </p>
                    <p className="text-[#1e3a5f] font-bold text-sm">
                      {active.processingTime}
                    </p>
                  </div>
                </div>

                <a
                  href="#contact"
                  className="inline-block bg-amber-500 hover:bg-amber-600 text-white font-bold px-6 py-3 rounded-full transition-colors"
                >
                  Book Consultation for {active.title}
                </a>
              </div>

              {/* Right requirements */}
              <div className="bg-[#1e3a5f] p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h4 className="text-white font-bold text-lg">
                      Key Requirements
                    </h4>
                    <div className="text-right">
                      <div className="text-3xl font-extrabold text-amber-400">
                        {active.successRate}%
                      </div>
                      <div className="text-blue-300 text-xs">
                        Our Success Rate
                      </div>
                    </div>
                  </div>

                  <ul className="space-y-3">
                    {active.requirements.map((req, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.07 }}
                        className="flex items-start gap-3 text-blue-100 text-sm"
                      >
                        <svg
                          className="w-5 h-5 text-amber-400 shrink-0 mt-0.5"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {req}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-white/20">
                  <p className="text-blue-300 text-sm">
                    Not sure which visa applies to you?
                  </p>
                  <a
                    href="https://wa.me/61400123456?text=Hi%20PathwayAU!%20I'd%20like%20to%20discuss%20my%20Australian%20visa%20options."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-2 text-[#22c55e] font-bold text-sm hover:underline"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
                    </svg>
                    Ask via WhatsApp — free advice
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
