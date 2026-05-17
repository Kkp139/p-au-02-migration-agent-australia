"use client";

import { motion } from "framer-motion";

const features = [
  {
    icon: "🗣️",
    title: "Hindi & Gujarati Speaking Staff",
    description:
      "Communicate comfortably in your language. Our team includes fluent Hindi and Gujarati speakers — no language barriers when discussing your most important life decisions.",
  },
  {
    icon: "📄",
    title: "Indian Documents Expertise",
    description:
      "We understand Indian documentation: marksheets, degree certificates, marriage certificates, police clearances from Indian states, PAN cards, Aadhaar — and how to present them correctly for Australian immigration.",
  },
  {
    icon: "🎯",
    title: "Indian Skilled Worker Pathways",
    description:
      "Deep experience with Indian IT professionals, engineers, healthcare workers, accountants and other skilled workers navigating the points test and state nomination process for Australia.",
  },
  {
    icon: "👨‍👩‍👧‍👦",
    title: "Family Reunification",
    description:
      "Reuniting Indian families in Australia is our specialty. From partner visas to parent visas, we understand the emotional journey and handle every detail with care and expertise.",
  },
  {
    icon: "🏛️",
    title: "Understanding of Indian Education",
    description:
      "Navigating skills assessments for Indian qualifications, NAATI requirements, and working with assessing bodies like Engineers Australia, VETASSESS, and AHPRA for Indian-trained professionals.",
  },
  {
    icon: "🤲",
    title: "Community Trust",
    description:
      "Recommended by the Indian community in Melbourne, Sydney, and Brisbane. Many of our clients come from referrals within the Indian-Australian community — a testament to the trust we have built.",
  },
];

export default function IndianCommunity() {
  return (
    <section className="bg-[#f8fafc] py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Left: text content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-amber-100 text-amber-700 font-semibold text-sm px-4 py-1 rounded-full mb-4">
              Indian Community Specialists
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1e3a5f] mb-4">
              We Speak Your Language
            </h2>

            {/* Hindi script quote */}
            <div className="bg-[#1e3a5f] rounded-2xl p-6 mb-6">
              <p className="text-2xl font-bold text-amber-400 mb-2">
                हम समझते हैं आपकी ज़रूरत
              </p>
              <p className="text-blue-200 text-sm italic mb-4">
                &ldquo;We understand your needs&rdquo;
              </p>
              <p className="text-white text-sm leading-relaxed">
                ऑस्ट्रेलिया में वीज़ा प्रक्रिया जटिल हो सकती है — लेकिन आपको
                इसे अकेले नहीं करना है। हमारी टीम आपके साथ हर कदम पर है।
              </p>
              <p className="text-blue-300 text-xs mt-2 italic">
                &ldquo;The Australian visa process can be complex — but you
                don&apos;t have to do it alone. Our team is with you every step.&rdquo;
              </p>
            </div>

            {/* Gujarati */}
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 mb-8">
              <p className="text-lg font-bold text-[#1e3a5f] mb-1">
                અમે સમજીએ છીએ તમારી જ઼રરૂatRat
              </p>
              <p className="text-amber-700 text-sm">
                ગુજરાતી બોલતા સ્ટાફ ઉpakavailable — આjay gu્uj gu઼ra gu gu઼
              </p>
              <p className="text-gray-600 text-xs mt-2">
                Gujarati-speaking staff available for consultations
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://wa.me/61400123456?text=Hi%20PathwayAU!%20I'd%20like%20to%20discuss%20my%20Australian%20visa%20options."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#22c55e] hover:bg-green-600 text-white font-bold px-6 py-3 rounded-full transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
                </svg>
                WhatsApp in Hindi/Gujarati
              </a>
              <a
                href="tel:1300728492"
                className="flex items-center justify-center gap-2 border-2 border-[#1e3a5f] text-[#1e3a5f] hover:bg-[#1e3a5f] hover:text-white font-bold px-6 py-3 rounded-full transition-colors"
              >
                📞 1300 728 492
              </a>
            </div>
          </motion.div>

          {/* Right: features grid */}
          <div className="grid sm:grid-cols-2 gap-5">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="text-3xl mb-3">{feature.icon}</div>
                <h3 className="text-[#1e3a5f] font-bold text-sm mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-xs leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
