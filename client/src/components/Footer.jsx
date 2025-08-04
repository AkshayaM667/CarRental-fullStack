import React from "react";
import assets from "../assets/assets";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const fadeInUp = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const Footer = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.footer
      ref={ref}
      variants={fadeInUp}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="px-6 md:px-16 lg:px-24 xl:px-32 mt-60 text-sm text-gray-500 bg-[#f9f9f9] pt-12"
    >
      <div className="flex flex-wrap justify-between items-start gap-8 pb-6 border-borderColor border-b">
        {/* Brand Info */}
        <motion.div variants={fadeInUp} className="max-w-80">
          <img src={assets.logo} alt="logo" className="h-8 md:h-9" />
          <p className="max-w-80 mt-3 text-gray-600 leading-relaxed">
            Premium car rental service with a wide selection of luxury and
            everyday vehicles for all your driving needs.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-4 mt-4">
            {[assets.facebook_logo, assets.instagram_logo, assets.twitter_logo, assets.gmail_logo].map(
              (icon, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <img src={icon} className="w-5 h-5 opacity-80 hover:opacity-100" alt="" />
                </motion.a>
              )
            )}
          </div>
        </motion.div>

        {/* Quick Links */}
        <motion.div variants={fadeInUp}>
          <h2 className="text-base font-semibold text-gray-800 uppercase">
            Quick Links
          </h2>
          <ul className="mt-3 flex flex-col gap-1.5">
            {["Home", "Browse Cars", "List Your Car", "About Us"].map((item, i) => (
              <li key={i}>
                <a href="#" className="hover:text-black transition">{item}</a>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Contact */}
        <motion.div variants={fadeInUp}>
          <h2 className="text-base font-semibold text-gray-800 uppercase">Contact</h2>
          <ul className="mt-3 flex flex-col gap-1.5 text-gray-600">
            <li>1234 Luxury Drive</li>
            <li>San Francisco, CA 94107</li>
            <li>+1 234 567890</li>
            <li>info@example.com</li>
          </ul>
        </motion.div>

        {/* Resources */}
        <motion.div variants={fadeInUp}>
          <h2 className="text-base font-semibold text-gray-800 uppercase">Resources</h2>
          <ul className="mt-3 flex flex-col gap-1.5">
            {["Help Center", "Terms of Service", "Privacy Policy", "Insurance"].map((item, i) => (
              <li key={i}>
                <a href="#" className="hover:text-black transition">{item}</a>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <motion.div
        variants={fadeInUp}
        className="flex flex-col md:flex-row gap-2 items-center justify-between py-5 text-gray-500"
      >
        <p>© {new Date().getFullYear()} Brand. All rights reserved.</p>
        <ul className="flex items-center gap-4">
          <li><a href="#" className="hover:text-black transition">Privacy</a></li>
          <li>|</li>
          <li><a href="#" className="hover:text-black transition">Terms</a></li>
          <li>|</li>
          <li><a href="#" className="hover:text-black transition">Cookies</a></li>
        </ul>
      </motion.div>
    </motion.footer>
  );
};

export default Footer;
