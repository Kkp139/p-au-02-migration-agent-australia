"use client";

import { motion } from "framer-motion";

const steps = [
  {
    icon: "🤝",
    title: "Free Consultation & Assessment",
    description:
      "We assess your circumstances, eligibility, and best visa pathway in a no-obligation 30-minute consultation — available in English, Hindi, or Gujarati.",
    timeframe: "Day 1",
    color: "bg-amber-500",
  },
  {
    icon: "📋",
    title: "Document Checklist",
    description:
      "We provide a tailored document checklist specific to your visa type and personal situation, including guidance on Indian documents like marksheets and marriage certificates.",
    timeframe: "Week 1–2",
    color: "bg-blue-500",
  },
  {
    icon: "✍️",
    title: "Application Preparation",
    description:
      "Our expert agents prepare every aspect of your application — forms, statutory declarations, supporting evidence — ensuring accuracy and completeness.",
    timeframe: "Week 2–6",
    color: "bg-indigo-500",
  },
  {
    icon: "📤",
    title: "Lodgement & Tracking",
    description:
      "We lodge your application via the Department of Home Affairs portal and monitor it actively, responding to any departmental requests for further information (RFIs).",
    timeframe: "After prep",
    color: "bg-purple-500",
  },
  {
    icon: "🎉",
    title: "Visa Granted!",
    description:
      "Congratulations — your visa is approved! We guide you through your grant conditions and next steps, including any bridging visa conditions or permanent residency pathways.",
    timeframe: "Visa Granted",
    color: "bg-[#22c55e]",
  },
];

export default function ProcessTimeline() {
  return (
    <section id="process" className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block bg-blue-100 text-blue-700 font-semibold text-sm px-4 py-1 rounded-full mb-3">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1e3a5f] mb-4">
            Our Process — From Application to Approval
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            A clear, structured approach that keeps you informed at every stage.
            No surprises — just professional guidance from start to finish.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical connector line (desktop) */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 -translate-x-1/2" />

          <div className="space-y-12">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: index * 0.12, ease: "easeOut" as const }}
                className={`relative flex items-start gap-6 md:gap-0 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Content card */}
                <div
                  className={`flex-1 md:w-5/12 ${
                    index % 2 === 0
                      ? "md:pr-12 md:text-right"
                      : "md:pl-12 md:text-left"
                  }`}
                >
                  <div className="bg-[#f8fafc] border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-2 mb-2 md:justify-end">
                      {index % 2 !== 0 && (
                        <span
                          className={`text-xs font-bold text-white ${step.color} px-3 py-1 rounded-full`}
                        >
                          {step.timeframe}
                        </span>
                      )}
                      <span className="text-xs font-bold text-gray-400">
                        Step {index + 1}
                      </span>
                      {index % 2 === 0 && (
                        <span
                          className={`text-xs font-bold text-white ${step.color} px-3 py-1 rounded-full`}
                        >
                          {step.timeframe}
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl font-bold text-[#1e3a5f] mb-2">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Center icon (desktop) */}
                <div className="hidden md:flex w-2/12 justify-center items-center">
                  <div
                    className={`w-14 h-14 ${step.color} rounded-full flex items-center justify-center text-2xl shadow-lg z-10 relative`}
                  >
                    {step.icon}
                  </div>
                </div>

                {/* Mobile icon */}
                <div
                  className={`md:hidden flex-shrink-0 w-12 h-12 ${step.color} rounded-full flex items-center justify-center text-xl shadow-lg`}
                >
                  {step.icon}
                </div>

                {/* Empty side (desktop) */}
                <div className="hidden md:block flex-1 md:w-5/12" />
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-14"
        >
          <a
            href="#contact"
            className="inline-block bg-[#1e3a5f] hover:bg-[#162d4a] text-white font-bold px-8 py-4 rounded-full text-lg transition-colors shadow-lg"
          >
            Start Your Journey — Book Free Consultation
          </a>
        </motion.div>
      </div>
    </section>
  );
}
