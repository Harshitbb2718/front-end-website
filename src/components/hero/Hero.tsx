"use client";

import Image from "next/image";
import { Star } from "lucide-react";

export default function Hero({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <section
      id="home"
      className="
        relative
        w-full
        min-h-[760px]
        overflow-hidden
        bg-gradient-to-r
        from-[#c026ff]
        via-[#d946ef]
        to-[#e9b3ff]
        px-3
        md:px-5
        py-4
      "
    >
      {/* OUTER CONTAINER */}
      <div
        className="
          relative
          rounded-[32px]
          min-h-[720px]
          overflow-hidden
          px-5
          md:px-8
          py-5
        "
      >
        {/* FLOATING CIRCLES */}
        <div className="absolute top-20 left-8 w-16 h-16 rounded-full border border-white/20"></div>

        <div className="absolute top-36 left-1/4 w-20 h-20 rounded-full border border-white/20"></div>

        <div className="absolute top-52 right-1/4 w-24 h-24 rounded-full border border-white/20"></div>

        <div className="absolute bottom-24 left-1/2 w-16 h-16 rounded-full border border-white/20"></div>

        <div className="absolute bottom-14 left-20 w-12 h-12 rounded-full border border-white/20"></div>

        <div className="absolute bottom-10 right-12 w-16 h-16 rounded-full border border-white/20"></div>

        {/* NAVBAR */}
        <nav
          className="
            relative
            z-20
            flex
            items-center
            justify-between
            gap-4
          "
        >
          {/* LOGO */}
          <div className="flex items-center gap-3">
            <div
              className="
                w-12
                h-12
                rounded-xl
                bg-white/10
                backdrop-blur-md
                flex
                items-center
                justify-center
                text-white
                text-2xl
                font-extrabold
              "
            >
              dn
            </div>

            <div className="text-white leading-none">
              <h2 className="text-xl font-bold">Design</h2>

              <p className="text-xl font-bold">Nova</p>
            </div>
          </div>

          {/* CENTER MENU */}
          <div
            className="
              hidden
              lg:flex
              items-center
              gap-6
              bg-white
              rounded-full
              px-7
              py-3
              shadow-xl
            "
          >
            <a
              href="#home"
              className="
                font-semibold
                text-black
                text-sm
                outline-none
                focus:outline-none
              "
            >
              Home
            </a>

            <a
              href="#course"
              className="
                font-medium
                text-black/70
                text-sm
                outline-none
                focus:outline-none
              "
            >
              Course
            </a>

            <a
              href="#testimonials"
              className="
                font-medium
                text-black/70
                text-sm
                outline-none
                focus:outline-none
              "
            >
              Testimonials
            </a>

            <a
              href="#footer"
              className="
                font-medium
                text-black/70
                text-sm
                outline-none
                focus:outline-none
              "
            >
              About Us
            </a>

            <a
              href="#footer"
              className="
                font-medium
                text-black/70
                text-sm
                outline-none
                focus:outline-none
              "
            >
              Blog
            </a>

            <button
              onClick={onOpenModal}
              className="
                bg-gradient-to-r
                from-[#ff61f6]
                to-[#b517ff]
                text-white
                px-5
                py-2.5
                rounded-full
                text-sm
                font-semibold
              "
            >
              Contact Us ↗
            </button>
          </div>

          {/* AUTH */}
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenModal}
              className="
                bg-white
                px-5
                py-2.5
                rounded-full
                font-semibold
                text-sm
                hidden
                md:block
              "
            >
              Log IN
            </button>

            <button
              onClick={onOpenModal}
              className="
                bg-gradient-to-r
                from-[#ff61f6]
                to-[#b517ff]
                text-white
                px-5
                py-2.5
                rounded-full
                font-semibold
                text-sm
              "
            >
              Sign UP
            </button>
          </div>
        </nav>

        {/* HERO CONTENT */}
        <div
          className="
            relative
            z-10
            grid
            lg:grid-cols-2
            gap-5
            items-center
            min-h-[560px]
            pt-8
          "
        >
          {/* LEFT SIDE */}
          <div>
            {/* TOP TEXT */}
            <div className="flex items-center justify-between gap-4">
              <h4
                className="
                  text-white
                  text-2xl
                  md:text-4xl
                  font-extrabold
                  tracking-[4px]
                "
              >
                LEARN
              </h4>

              <p
                className="
                  hidden
                  md:block
                  text-white
                  text-base
                  whitespace-nowrap
                "
              >
                Design is not just how it look, it’s how it works
              </p>
            </div>

            {/* MAIN HEADINGS */}
            <div className="mt-4">
              <h1
                className="
                  text-white
                  font-extrabold
                  leading-[0.9]
                  text-[52px]
                  md:text-[80px]
                "
              >
                UI/UX DESIGN
              </h1>

              <h1
                className="
                  text-transparent
                  font-extrabold
                  leading-[0.9]
                  text-[52px]
                  md:text-[80px]
                  [-webkit-text-stroke:2px_white]
                "
              >
                IN 60 DAYS
              </h1>
            </div>

            {/* BUTTONS */}
            <div className="flex flex-wrap gap-4 mt-8">
              <button
                onClick={onOpenModal}
                className="
                  bg-white
                  text-[#d946ef]
                  px-8
                  py-3
                  rounded-full
                  text-base
                  font-bold
                  shadow-xl
                "
              >
                Enroll Now ↗
              </button>

              <button
                onClick={onOpenModal}
                className="
                  bg-white/10
                  border
                  border-white/30
                  backdrop-blur-md
                  text-white
                  px-8
                  py-3
                  rounded-full
                  text-base
                  font-bold
                "
              >
                Free Demo ▷
              </button>
            </div>

            {/* STATS */}
            <div
              className="
                flex
                flex-wrap
                items-center
                gap-6
                mt-12
              "
            >
              {/* STAT 1 */}
              <div>
                <h3
                  className="
                    text-white
                    text-4xl
                    font-extrabold
                  "
                >
                  25K
                </h3>

                <p
                  className="
                    text-white
                    text-lg
                    leading-tight
                  "
                >
                  SATISFIED
                  <br />
                  STUDENTS
                </p>
              </div>

              <div className="w-[2px] h-14 bg-white/30"></div>

              {/* STAT 2 */}
              <div>
                <h3
                  className="
                    text-white
                    text-4xl
                    font-extrabold
                  "
                >
                  10K
                </h3>

                <p
                  className="
                    text-white
                    text-lg
                    leading-tight
                  "
                >
                  STUDENTS
                  <br />
                  PLACED
                </p>
              </div>

              <div className="w-[2px] h-14 bg-white/30"></div>

              {/* REVIEWS */}
              <div>
                <div className="flex -space-x-3 mb-2">
                  <img
                    src="https://i.pravatar.cc/100?img=1"
                    alt="review"
                    className="
                      w-10
                      h-10
                      rounded-full
                      border-3
                      border-white
                    "
                  />

                  <img
                    src="https://i.pravatar.cc/100?img=2"
                    alt="review"
                    className="
                      w-10
                      h-10
                      rounded-full
                      border-3
                      border-white
                    "
                  />

                  <img
                    src="https://i.pravatar.cc/100?img=3"
                    alt="review"
                    className="
                      w-10
                      h-10
                      rounded-full
                      border-3
                      border-white
                    "
                  />

                  <img
                    src="https://i.pravatar.cc/100?img=4"
                    alt="review"
                    className="
                      w-10
                      h-10
                      rounded-full
                      border-3
                      border-white
                    "
                  />
                </div>

                <div className="flex items-center gap-1 text-yellow-300">
                  <Star fill="currentColor" size={16} />
                  <Star fill="currentColor" size={16} />
                  <Star fill="currentColor" size={16} />
                  <Star fill="currentColor" size={16} />
                  <Star fill="currentColor" size={16} />

                  <span className="text-white ml-2 text-sm">4.5</span>
                </div>

                <p className="text-white/80 text-xs mt-1">From 1000+ Reviews</p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div
            className="
              relative
              flex
              justify-center
              items-end
            "
          >
            <Image
              src="/figma-character.png"
              alt="Figma Character"
              width={420}
              height={420}
              priority
              className="
                object-contain
                relative
                z-10
                w-full
                max-w-[400px]
              "
            />
          </div>
        </div>
      </div>
    </section>
  );
}
