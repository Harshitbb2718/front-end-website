"use client";

import { CalendarDays, Clock3, Monitor } from "lucide-react";
import { motion } from "framer-motion";

export default function Batches({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <section className="w-full px-4 md:px-10 py-20 bg-white">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="
          max-w-7xl 
          mx-auto
          rounded-[40px]
          overflow-hidden
          bg-gradient-to-br
          from-[#f3b4ff]
          via-[#d75cff]
          to-[#b91cff]
          p-8 md:p-14
          shadow-2xl
        "
      >
        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10 items-center">
          {/* LEFT SIDE */}
          <div className="flex items-center gap-8">
            {/* Divider */}
            <div className="hidden md:block w-[2px] h-[450px] bg-white/40"></div>

            {/* Text */}
            <div>
              <h2
                className="
                  text-white
                  font-extrabold
                  leading-[0.95]
                  uppercase
                  text-[38px]
                  md:text-[60px]
                "
              >
                NEW
                <br />
                BATCHES
                <br />
                STARTING
                <br />
                EVERY
                <br />
                MONDAY
              </h2>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div>
            {/* Heading */}
            <h3
              className="
                text-white
                text-lg
                md:text-2xl
                font-bold
                leading-snug
                mb-10
              "
            >
              Flexible Schedules Designed For Students, Working Professionals,
              And Beginners
            </h3>

            {/* CARDS */}
            <div className="flex flex-col lg:flex-row gap-8 items-center">
              {/* WEEKDAY CARD */}
              <div
                className="
                  bg-white
                  rounded-[35px]
                  p-8
                  w-full
                  max-w-[320px]
                  shadow-xl
                "
              >
                <h4 className="text-center text-[#c026ff] text-2xl font-bold">
                  Week Day Batches
                </h4>

                <p className="text-center text-[#d946ef] mt-2 mb-6">
                  (Mon-Fri)
                </p>

                <div className="border-t border-[#e879f9] mb-8"></div>

                {/* Row 1 */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-xl border flex items-center justify-center">
                    <CalendarDays size={28} />
                  </div>

                  <p className="text-base font-medium">New Batch on Monday</p>
                </div>

                {/* Row 2 */}
                <div className="flex items-center gap-4 mb-10">
                  <div className="w-14 h-14 rounded-xl border flex items-center justify-center">
                    <Clock3 size={28} />
                  </div>

                  <p className="text-base font-medium">
                    1hr-1:30hr / Per Section
                  </p>
                </div>

                {/* Button */}
                <button
                  onClick={onOpenModal}
                  className="
                    w-full
                    rounded-full
                    py-3
                    text-white
                    text-base
                    font-medium
                    bg-gradient-to-r
                    from-black
                    via-gray-800
                    to-black
                    hover:scale-[1.02]
                    transition
                    flex
                    items-center
                    justify-center
                    gap-3
                  "
                >
                  <Monitor size={22} />
                  Get Free Demo
                </button>
              </div>

              {/* WEEKEND CARD */}
              <div
                className="
                  bg-white
                  rounded-[35px]
                  p-8
                  w-full
                  max-w-[320px]
                  shadow-xl
                "
              >
                <h4 className="text-center text-[#c026ff] text-2xl font-bold">
                  Weekend Batches
                </h4>

                <p className="text-center text-[#d946ef] mt-2 mb-6">
                  (Sat & Sun)
                </p>

                <div className="border-t border-[#e879f9] mb-8"></div>

                {/* Row 1 */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-xl border flex items-center justify-center">
                    <CalendarDays size={28} />
                  </div>

                  <p className="text-base font-medium">New Batch on Saturday</p>
                </div>

                {/* Row 2 */}
                <div className="flex items-center gap-4 mb-10">
                  <div className="w-14 h-14 rounded-xl border flex items-center justify-center">
                    <Clock3 size={28} />
                  </div>

                  <p className="text-base font-medium">
                    2hr-2:30hr / Per Section
                  </p>
                </div>

                {/* Button */}
                <button
                  onClick={onOpenModal}
                  className="
                    w-full
                    rounded-full
                    py-3
                    text-white
                    text-base
                    font-medium
                    bg-gradient-to-r
                    from-black
                    via-gray-800
                    to-black
                    hover:scale-[1.02]
                    transition
                    flex
                    items-center
                    justify-center
                    gap-3
                  "
                >
                  <Monitor size={22} />
                  Get Free Demo
                </button>
              </div>

              {/* LIMITED SLOTS */}
              <div
                className="
                  hidden xl:flex
                  w-36
                  h-36
                  rounded-full
                  border
                  border-white/40
                  items-center
                  justify-center
                  text-center
                  text-white
                  font-bold
                  text-lg
                  backdrop-blur-sm
                "
              >
                LIMITED
                <br />
                SLOTS
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
