"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Anjali & Rohan Patel",
    location: "Gujarat, India → Melbourne, VIC",
    visa: "Partner Visa (820/801)",
    initials: "AP",
    color: "bg-amber-500",
    rating: 5,
    quote:
      "Priya and her team made our partner visa journey so smooth. They guided us through every document — including our Indian marriage certificate and financial records. We were always kept informed. Our 820 was approved in 14 months. Couldn't be happier!",
  },
  {
    name: "Vikram Singh",
    location: "Punjab, India → Sydney, NSW",
    visa: "Skilled Independent (189)",
    initials: "VS",
    color: "bg-blue-500",
    rating: 5,
    quote:
      "As an IT professional, I had many questions about the points test and EOI. PathwayAU answered everything in Hindi, which made such a difference. They helped me get an invitation and my 189 was granted in 8 months. Highly recommended for Indian tech workers!",
  },
  {
    name: "Neha Mehta",
    location: "Mumbai, India → Brisbane, QLD",
    visa: "Graduate Visa (485)",
    initials: "NM",
    color: "bg-indigo-500",
    rating: 5,
    quote:
      "After finishing my nursing degree, I was confused about my options. PathwayAU explained the 485 pathway and then helped me with my subsequent skilled visa. The team understands Indian qualifications and skills assessments really well.",
  },
  {
    name: "Amit & Sunita Sharma",
    location: "Rajasthan, India → Perth, WA",
    visa: "Employer Sponsored (482)",
    initials: "AS",
    color: "bg-purple-500",
    rating: 5,
    quote:
      "My employer had tried to sponsor me before with another agent but it failed. PathwayAU identified the issues and prepared a thorough application. We got the 482 approved and are now on the path to the 186 permanent visa. Professional and honest advice.",
  },
  {
    name: "Dr. Ravi Krishnamurthy",
    location: "Tamil Nadu, India → Melbourne, VIC",
    visa: "Skilled Nominated (190)",
    initials: "RK",
    color: "bg-teal-500",
    rating: 5,
    quote:
      "Being a doctor trained in India, the AHPRA registration and immigration process was overwhelming. Priya's team coordinated everything seamlessly. They even helped with understanding state nomination requirements for Victoria. Outstanding service.",
  },
  {
    name: "Priya & Karan Joshi",
    location: "Ahmedabad, Gujarat → Adelaide, SA",
    visa: "Partner Visa (309/100)",
    initials: "PJ",
    color: "bg-rose-500",
    rating: 5,
    quote:
      "We were an offshore couple and the 309 visa process seemed daunting from India. PathwayAU's Gujarati-speaking team made the process feel manageable. They knew exactly which documents to get from Gujarat and how to present our relationship evidence.",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          className="w-4 h-4 text-amber-400"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="bg-[#f8fafc] py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-6">
          <span className="inline-block bg-amber-100 text-amber-700 font-semibold text-sm px-4 py-1 rounded-full mb-3">
            Client Success Stories
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1e3a5f] mb-4">
            What Our Clients Say
          </h2>
        </div>

        {/* Overall rating */}
        <div className="flex justify-center mb-12">
          <div className="bg-[#1e3a5f] rounded-2xl px-8 py-5 flex items-center gap-6">
            <div className="text-center">
              <div className="text-5xl font-extrabold text-amber-400">4.9</div>
              <div className="flex justify-center mt-1">
                <StarRating count={5} />
              </div>
              <div className="text-blue-200 text-xs mt-1">Overall Rating</div>
            </div>
            <div className="w-px h-14 bg-white/20" />
            <div className="text-center">
              <div className="text-3xl font-extrabold text-white">300+</div>
              <div className="text-blue-200 text-xs mt-1">Google Reviews</div>
            </div>
            <div className="w-px h-14 bg-white/20" />
            <div className="text-center">
              <div className="text-3xl font-extrabold text-white">97%</div>
              <div className="text-blue-200 text-xs mt-1">Recommend Us</div>
            </div>
          </div>
        </div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 ${t.color} rounded-full flex items-center justify-center text-white font-bold shrink-0`}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-[#1e3a5f] font-bold text-sm">
                      {t.name}
                    </div>
                    <div className="text-gray-500 text-xs">{t.location}</div>
                  </div>
                </div>
              </div>

              <StarRating count={t.rating} />

              <p className="text-gray-600 text-sm leading-relaxed my-4 flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>

              <div className="mt-auto pt-4 border-t border-gray-100">
                <span className="inline-block bg-blue-50 text-[#1e3a5f] text-xs font-semibold px-3 py-1 rounded-full">
                  ✓ {t.visa}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <p className="text-gray-500 text-sm mb-4">
            Join 1,000+ Indian families who have trusted PathwayAU Migration
          </p>
          <a
            href="#contact"
            className="inline-block bg-[#1e3a5f] hover:bg-[#162d4a] text-white font-bold px-8 py-4 rounded-full transition-colors"
          >
            Start Your Success Story
          </a>
        </div>
      </div>
    </section>
  );
}
