import React, { useState, useEffect } from "react";
import { useSwipeable } from "react-swipeable";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    id: 1,
    name: "Esther Olabode",
    role: "Local Farmer",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    message:
      "Fwan has transformed how I sell my produce. I've expanded my customer base and increased my profits by 30% in just six months.",
  },
  {
    id: 2,
    name: "Rejoice Bamidele",
    role: "Fresh Produce Buyer",
    image: "https://randomuser.me/api/portraits/women/45.jpg",
    message:
      "Using Fwan has made transactions smoother and helped me reach new markets I never imagined.",
  },
  {
    id: 3,
    name: "Daniel Danladi",
    role: "Wholesale Supplier",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    message:
      "Fwan has made it easier for me to connect with buyers. My business is thriving, and payments are always secure.",
  },
  {
    id: 4,
    name: "Grace John",
    role: "Organic Vendor",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
    message:
      "Thanks to Fwan, my farm produce reaches more customers. It's been a complete game changer for our community.",
  },
];

const TestimonialSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = Next, -1 = Prev
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const nextSlide = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  // Auto-slide effect
  useEffect(() => {
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, []);

  const handlers = useSwipeable({
    onSwipedLeft: nextSlide,
    onSwipedRight: prevSlide,
    trackMouse: true,
  });

  // Slide Animation Variants
  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 80 : -80,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
    },
    exit: (dir) => ({
      x: dir > 0 ? -80 : 80,
      opacity: 0,
      scale: 0.95,
      transition: { duration: 0.4, ease: "easeInOut" },
    }),
  };

  // Determine active visible testimonials based on screen size
  const visibleIndices = isMobile
    ? [currentIndex]
    : [currentIndex, (currentIndex + 1) % testimonials.length];

  return (
    <section className='py-16 lg:py-24 px-6 md:px-12 2xl:px-[95px] bg-[#f8faf8] relative overflow-hidden'>
      {/* Background Accent Decorative Blurs */}
      <div className='absolute top-1/2 left-10 -translate-y-1/2 w-72 h-72 bg-[#3D8236]/10 rounded-full blur-3xl pointer-events-none' />
      <div className='absolute bottom-10 right-10 w-80 h-80 bg-[#3D8236]/5 rounded-full blur-3xl pointer-events-none' />

      <div className='max-w-[1280px] mx-auto relative z-10' {...handlers}>
        {/* Section Header */}
        <div className='text-center max-w-2xl mx-auto mb-12 lg:mb-16'>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className='text-[#3D8236] font-semibold text-sm tracking-widest uppercase bg-[#3D8236]/10 px-4 py-1.5 rounded-full'
          >
            Real Stories
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className='text-[28px] md:text-[38px] lg:text-[45px] kodchasan-semibold text-[#1E1E1E] mt-4'
          >
            What Our Users Say
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className='text-gray-600 text-[15px] lg:text-[18px] font-inter mt-3'
          >
            Hear directly from the farmers and buyers whose businesses are
            growing with Fwan.
          </motion.p>
        </div>

        {/* Carousel Container */}
        <div className='relative max-w-5xl mx-auto'>
          {/* Navigation Arrow Left */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={prevSlide}
            aria-label='Previous Testimonial'
            className='absolute -left-4 lg:-left-12 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/90 backdrop-blur-md border border-gray-100 shadow-lg text-gray-800 hover:text-[#3D8236] hover:border-[#3D8236] flex items-center justify-center transition-all duration-300 hidden md:flex'
          >
            <ChevronLeft size={24} />
          </motion.button>

          {/* Testimonials Cards Slider */}
          <div className='min-h-[220px] lg:min-h-[240px] flex items-center justify-center'>
            <AnimatePresence custom={direction} mode='wait'>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial='enter'
                animate='center'
                exit='exit'
                className='grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 w-full'
              >
                {visibleIndices.map((index) => {
                  const testimonial = testimonials[index];
                  return (
                    <div
                      key={testimonial.id}
                      className='group bg-white rounded-[24px] border border-gray-100 p-6 lg:p-8 shadow-sm hover:shadow-xl hover:border-[#3D8236]/30 transition-all duration-300 flex flex-col justify-between relative'
                    >
                      {/* Decorative Quote Icon */}
                      <Quote className='absolute top-6 right-6 w-8 h-8 text-[#3D8236]/10 group-hover:text-[#3D8236]/20 transition-colors' />

                      {/* User Info */}
                      <div>
                        <div className='flex items-center gap-4 mb-4'>
                          <img
                            src={testimonial.image}
                            alt={testimonial.name}
                            className='w-14 h-14 rounded-full object-cover border-2 border-[#3D8236]/20 group-hover:border-[#3D8236] transition-colors'
                          />
                          <div>
                            <h3 className='font-semibold text-[18px] text-[#1E1E1E] poppins-semibold'>
                              {testimonial.name}
                            </h3>
                            <p className='text-xs font-medium text-[#3D8236]'>
                              {testimonial.role}
                            </p>
                          </div>
                        </div>

                        {/* Message */}
                        <p className='text-gray-700 text-[14px] lg:text-[16px] font-inter leading-[160%] italic'>
                          "{testimonial.message}"
                        </p>
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Arrow Right */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={nextSlide}
            aria-label='Next Testimonial'
            className='absolute -right-4 lg:-right-12 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/90 backdrop-blur-md border border-gray-100 shadow-lg text-gray-800 hover:text-[#3D8236] hover:border-[#3D8236] flex items-center justify-center transition-all duration-300 hidden md:flex'
          >
            <ChevronRight size={24} />
          </motion.button>
        </div>

        {/* Pagination Dots */}
        <div className='flex justify-center items-center mt-10 space-x-2.5'>
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setDirection(index > currentIndex ? 1 : -1);
                setCurrentIndex(index);
              }}
              aria-label={`Go to slide ${index + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? "w-8 bg-[#3D8236]"
                  : "w-2.5 bg-gray-300 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSlider;
