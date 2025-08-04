import React from "react";
import { motion } from "framer-motion";
import Title from "./Title";
import assets from "../assets/assets";

const Testimonial = () => {
  const testimonials = [
    {
      name: "Emma Rodriguez",
      location: "Barcelona, Spain",
      image: assets.testimonial_image_1,
      testimonial:
        "Absolutely seamless experience! The car was clean, well-maintained, and pickup was on time. Highly recommended.",
    },
    {
      name: "Liam Johnson",
      location: "New York, USA",
      image: assets.testimonial_image_2,
      testimonial:
        "Rented a vehicle for a family road trip — smooth process, friendly support, and no hidden charges. Will book again!",
    },
    {
      name: "Sophia Lee",
      location: "Seoul, South Korea",
      image: assets.testimonial_image_1,
      testimonial:
        "Affordable prices and great variety. The car ran perfectly and made our vacation stress-free. 10/10 service!",
    },
  ];

  return (
    <div className="py-28 px-6 md:px-16 lg:px-24 xl:px-44">
      <Title
        tittle="What Our Customers Say"
        subTitle="Discover why discerning travelers choose stayVenture for their luxury accommodations around the world."
      />

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-18"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        transition={{ staggerChildren: 0.2 }}
      >
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={index}
            className="bg-white p-6 rounded-xl shadow-xl hover:-translate-y-2 transition-transform duration-500"
            variants={{
              hidden: { opacity: 0, y: 40 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="flex items-center gap-4">
              <img
                className="w-14 h-14 rounded-full object-cover"
                src={testimonial.image}
                alt={testimonial.name}
              />
              <div>
                <p className="text-lg font-semibold text-gray-800">{testimonial.name}</p>
                <p className="text-gray-500 text-sm">{testimonial.location}</p>
              </div>
            </div>

            <div className="flex items-center gap-1 mt-4">
              {Array(5)
                .fill(0)
                .map((_, index) => (
                  <img key={index} src={assets.star_icon} alt="star_icon" className="w-4 h-4" />
                ))}
            </div>

            <p className="text-gray-600 mt-4 italic leading-relaxed">
              "{testimonial.testimonial}"
            </p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Testimonial;
