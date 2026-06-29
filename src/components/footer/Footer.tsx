"use client";

import { Mail, Phone } from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";

export default function Footer({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <footer id="footer" className="w-full bg-[#f5f3f5] overflow-hidden">
      {/* TOP CTA SECTION */}
      <div
        className="
          max-w-7xl
          mx-auto
          px-6
          md:px-16
          py-20
          relative
        "
      >
        {/* Gradient Blur */}
        <div
          className="
            absolute
            right-0
            top-0
            w-[300px]
            h-[200px]
            bg-gradient-to-br
            from-[#ff61f6]
            to-[#b517ff]
            opacity-20
            blur-3xl
            rounded-full
          "
        ></div>

        <div
          className="
            flex
            flex-col
            lg:flex-row
            items-start
            lg:items-center
            justify-between
            gap-10
            relative
            z-10
          "
        >
          {/* LEFT TEXT */}
          <div>
            <h2
              className="
                text-3xl
                md:text-5xl
                font-extrabold
                leading-tight
                max-w-4xl
              "
            >
              Master <span className="text-[#c026ff]">UI/UX Design</span> and
              Build
              <br />
              <span className="text-[#c026ff]">Job Ready</span> Portfolio
            </h2>
          </div>

          {/* RIGHT BUTTONS */}
          <div className="flex flex-col gap-5">
            <button
              onClick={onOpenModal}
              className="
                px-16
                py-4
                rounded-full
                text-white
                text-base
                font-bold
                bg-gradient-to-r
                from-[#ff61f6]
                to-[#b517ff]
                shadow-xl
              "
            >
              Enroll Now ↗
            </button>

            <button
              onClick={onOpenModal}
              className="
                px-16
                py-4
                rounded-full
                text-[#d946ef]
                text-base
                font-bold
                border-2
                border-[#d946ef]
                bg-white
              "
            >
              Free Demo ▷
            </button>
          </div>
        </div>
      </div>

      {/* DIVIDER */}
      <div className="w-full h-[2px] bg-[#ece6ec]"></div>

      {/* FOOTER CONTENT */}
      <div
        className="
          max-w-7xl
          mx-auto
          px-6
          md:px-16
          py-20
          grid
          md:grid-cols-3
          gap-16
        "
      >
        {/* SOCIAL */}
        <div>
          <h3 className="text-2xl font-semibold mb-10">Follow us on</h3>

          <div className="flex gap-5">
            <SocialButton>
              <FaFacebookF size={24} />
            </SocialButton>

            <SocialButton>
              <FaXTwitter size={24} />
            </SocialButton>

            <SocialButton>
              <FaLinkedinIn size={24} />
            </SocialButton>

            <SocialButton>
              <FaInstagram size={24} />
            </SocialButton>
          </div>
        </div>

        {/* QUICK ACCESS */}
        <div>
          <h3 className="text-2xl font-bold mb-10">Quick Access</h3>

          <div className="space-y-5 text-base">
            <a href="#courses" className="flex items-center gap-3">
              <span className="text-[#d946ef]">›</span>
              Course
            </a>

            <a href="#testimonials" className="flex items-center gap-3">
              <span className="text-[#d946ef]">›</span>
              Testimonials
            </a>

            <a href="#about" className="flex items-center gap-3">
              <span className="text-[#d946ef]">›</span>
              About Us
            </a>

            <a href="#blog" className="flex items-center gap-3">
              <span className="text-[#d946ef]">›</span>
              Blog
            </a>
          </div>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="text-2xl font-bold mb-10">Reach Us</h3>

          <div className="space-y-8">
            <div className="flex items-center gap-5">
              <div
                className="
                  w-16
                  h-16
                  rounded-2xl
                  border-2
                  border-[#d946ef]
                  text-[#d946ef]
                  flex
                  items-center
                  justify-center
                "
              >
                <Mail size={28} />
              </div>

              <p className="text-base">designnova@gmail.com</p>
            </div>

            <div className="flex items-center gap-5">
              <div
                className="
                  w-16
                  h-16
                  rounded-2xl
                  border-2
                  border-[#d946ef]
                  text-[#d946ef]
                  flex
                  items-center
                  justify-center
                "
              >
                <Phone size={28} />
              </div>

              <p className="text-base">+91 7467367477</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialButton({ children }: { children: React.ReactNode }) {
  return (
    <button
      className="
        w-16
        h-16
        rounded-2xl
        border
        border-black/30
        flex
        items-center
        justify-center
        hover:bg-[#f3e8ff]
        transition
      "
    >
      {children}
    </button>
  );
}
