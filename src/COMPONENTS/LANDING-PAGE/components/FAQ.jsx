import React, { useState } from "react";
import { Icon } from "@iconify/react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "How long is the delivery?",
    answer:
      "Delivery typically takes 2 days and a maximum of 4 days depending on location. If a delay exceeds this timeline, we provide a full refund.",
  },
  {
    question: "Are the farm produce organic?",
    answer:
      "Yes, all farm produce listed on Fwan is certified organic, quality-checked, and grown naturally by verified local farmers.",
  },
  {
    question: "Is Pickup available for buyers?",
    answer:
      "Yes! Pickup is available at designated central hubs or directly from selected farm locations depending on your order preferences.",
  },
  {
    question: "Are dehydrated foods available?",
    answer:
      "Yes, we offer a dedicated range of premium dehydrated farm products, preserved naturally to retain nutrients and flavor.",
  },
  {
    question: "Can a farmer review or update produce listings?",
    answer:
      "Absolutely. Farmers can log into their vendor dashboard at any time to update stock quantities, prices, descriptions, and media.",
  },
  {
    question: "Do you have a physical location?",
    answer:
      "Yes, our Central Logistics Hub and office headquarters are open for verified visits and partner inquiries. Contact us for direct directions.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleIndex = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Stagger container variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  // Individual item variants
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id='faq' className='scroll-mt-20 bg-white py-16 lg:py-24 px-6 md:px-12 2xl:px-[95px] relative overflow-hidden'>
      {/* Background Accent Decorative Blur */}
      <div className='absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#3D8236]/5 rounded-full blur-3xl pointer-events-none' />

      <div className='max-w-[880px] mx-auto relative z-10'>
        {/* Section Header */}
        <div className='text-center max-w-2xl mx-auto mb-12 lg:mb-16'>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className='text-[#3D8236] font-semibold text-sm tracking-widest uppercase bg-[#3D8236]/10 px-4 py-1.5 rounded-full'
          >
            Got Questions?
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className='text-[28px] md:text-[38px] lg:text-[45px] kodchasan-semibold text-[#1E1E1E] mt-4'
          >
            Frequently Asked Questions
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className='text-gray-600 text-[15px] lg:text-[18px] font-inter mt-3'
          >
            Everything you need to know about trading, delivery, and quality
            assurance on Fwan.
          </motion.p>
        </div>

        {/* Accordion Container */}
        <motion.div
          variants={containerVariants}
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true, margin: "-50px" }}
          className='flex flex-col gap-4'
        >
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`bg-white border rounded-[20px] overflow-hidden transition-all duration-300 shadow-sm ${
                  isOpen
                    ? "border-[#3D8236] shadow-md ring-1 ring-[#3D8236]/20"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                {/* Accordion Header / Button */}
                <button
                  onClick={() => toggleIndex(index)}
                  className='w-full flex justify-between items-center p-5 md:p-6 text-left focus:outline-none select-none'
                  aria-expanded={isOpen}
                >
                  <h3
                    className={`text-[16px] md:text-[18px] lg:text-[20px] poppins-semibold transition-colors duration-300 ${
                      isOpen ? "text-[#3D8236]" : "text-[#1E1E1E]"
                    }`}
                  >
                    {faq.question}
                  </h3>

                  <motion.div
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ml-4 transition-colors ${
                      isOpen
                        ? "bg-[#3D8236] text-white"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    <Icon icon='carbon:add' width={22} height={22} />
                  </motion.div>
                </button>

                {/* Animated Accordion Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key='content'
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className='px-5 md:px-6 pb-6 pt-1 border-t border-gray-100'>
                        <p className='text-[14px] md:text-[16px] font-inter text-gray-600 leading-[160%]'>
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
