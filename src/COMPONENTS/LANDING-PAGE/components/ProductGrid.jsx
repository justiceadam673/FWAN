import React from "react";
import ProductCard from "../utility/ProductCard";
import Tomatoes from "../../../assets/img/tomatoes.png";
import Potatoes from "../../../assets/img/potatoes.png";
import Pepper from "../../../assets/img/peppers.png";
import { motion } from "framer-motion";

const ProductGrid = () => {
  // Sample products data array
  const products = [
    {
      id: 1,
      title: "Tomato",
      image: Tomatoes,
      seller: "Joshua Davis",
      rating: 4.6,
      quantity: "6kg",
      price: "₦20,000",
    },
    {
      id: 2,
      title: "Bell Pepper",
      image: Pepper,
      seller: "Joshua Davis",
      rating: 4.6,
      quantity: "20kg",
      price: "₦100,000",
    },
    {
      id: 3,
      title: "Potatoes",
      image: Potatoes,
      seller: "Joshua Davis",
      rating: 4.6,
      quantity: "6kg",
      price: "₦20,000",
    },
    // {
    //   id: 4,
    //   title: "Tomato",
    //   image: Tomatoes,
    //   seller: "Joshua Davis",
    //   rating: 4.6,
    //   quantity: "6kg",
    //   price: "₦20,000",
    // },
    // {
    //   id: 5,
    //   title: "Bell Pepper",
    //   image: Pepper,
    //   seller: "Joshua Davis",
    //   rating: 4.6,
    //   quantity: "20kg",
    //   price: "₦100,000",
    // },
    // {
    //   id: 6,
    //   title: "Potatoes",
    //   image: Potatoes,
    //   seller: "Joshua Davis",
    //   rating: 4.6,
    //   quantity: "6kg",
    //   price: "₦20,000",
    // },
    // {
    //   id: 7,
    //   title: "Tomato",
    //   image: Tomatoes,
    //   seller: "Joshua Davis",
    //   rating: 4.6,
    //   quantity: "6kg",
    //   price: "₦20,000",
    // },
    // {
    //   id: 8,
    //   title: "Bell Pepper",
    //   image: Pepper,
    //   seller: "Joshua Davis",
    //   rating: 4.6,
    //   quantity: "20kg",
    //   price: "₦100,000",
    // },
    // {
    //   id: 9,
    //   title: "Potatoes",
    //   image: Potatoes,
    //   seller: "Joshua Davis",
    //   rating: 4.6,
    //   quantity: "6kg",
    //   price: "₦20,000",
    // },
  ];

  // Motion variants for grid container stagger effect
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  // Motion variants for individual cards
  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section className='py-16 lg:py-24 px-6 md:px-12 2xl:px-[95px] bg-white relative'>
      <div className='max-w-[1280px] mx-auto'>
        {/* Section Header */}
        <div className='text-center max-w-2xl mx-auto mb-12 lg:mb-16'>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className='text-[#3D8236] font-semibold text-sm tracking-widest uppercase bg-[#3D8236]/10 px-4 py-1.5 rounded-full'
          >
            Fresh Harvest
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className='text-[28px] md:text-[38px] lg:text-[45px] kodchasan-semibold text-[#1E1E1E] mt-4'
          >
            Our Collections
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className='text-gray-600 text-[15px] lg:text-[18px] font-inter mt-3'
          >
            Explore farm-fresh, quality-checked produce directly from local
            verified farmers.
          </motion.p>
        </div>

        {/* Product Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true, margin: "-50px" }}
          className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 justify-center'
        >
          {products.map((product) => (
            <motion.div
              key={product.id}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              className='transition-all duration-300'
            >
              <ProductCard
                title={product.title}
                image={product.image}
                seller={product.seller}
                rating={product.rating}
                quantity={product.quantity}
                price={product.price}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProductGrid;
