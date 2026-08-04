import React from "react";
import FeatureCard from "../utility/FeatureCard";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

const OurFeatures = () => {
  // Container stagger animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  // Individual card pop-in variants
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const features = [
    {
      icon: "uil:chart",
      title: "Smart Crate Tracking",
      description:
        "Follow your goods in real time from farm to delivery. Our GPS-enabled crates ensure transparency, safety, and temperature control every step of the way.",
    },
    {
      icon: "mi:filter",
      title: "Secure Payment with QC Assurance",
      description:
        "Buyers make payment immediately upon order, while funds are held safely in our pulling account. Farmers only receive payment after successful quality verification at our Central Hubs.",
    },
    {
      icon: "material-symbols:chat-outline-rounded",
      title: "Seamless Farmer-to-Buyer Flow",
      description:
        "Our platform connects farmers directly to buyers, hotels, restaurants, and health-focused markets — with streamlined logistics and verified produce.",
    },
  ];

  return (
    <section className='bg-white py-16 lg:py-24 px-6 md:px-12 2xl:px-[95px] relative overflow-hidden'>
      {/* Background Accent Blur */}
      <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#3D8236]/5 rounded-full blur-3xl pointer-events-none' />

      <div className='max-w-[1280px] mx-auto relative z-10'>
        {/* Header Section */}
        <div className='text-center max-w-2xl mx-auto mb-12 lg:mb-16'>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className='text-[#3D8236] font-semibold text-sm tracking-widest uppercase bg-[#3D8236]/10 px-4 py-1.5 rounded-full'
          >
            Why Choose Us
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className='text-[28px] md:text-[38px] lg:text-[45px] kodchasan-semibold text-[#1E1E1E] mt-4 leading-tight'
          >
            Our Powerful Features
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className='text-gray-600 text-[15px] lg:text-[18px] font-inter mt-3'
          >
            Empowering agricultural commerce with smart logistics, safe payment
            protection, and direct relationships.
          </motion.p>
        </div>

        {/* Feature Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true, margin: "-50px" }}
          className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch'
        >
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              className='h-full transition-shadow duration-300'
            >
              <FeatureCard
                Children={
                  <div className='w-16 h-16 rounded-2xl bg-[#3D8236]/10 text-[#3D8236] flex items-center justify-center transition-colors duration-300 group-hover:bg-[#3D8236] group-hover:text-white'>
                    <Icon icon={feature.icon} width={36} height={36} />
                  </div>
                }
                CardHeader={feature.title}
                CardParagraph={feature.description}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default OurFeatures;
