"use client";

export default function Certifications({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <section
      id="course"
      className="w-full bg-[#f5f3f5] py-16 px-5 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* TOP BADGE */}
        <div className="flex justify-center mb-14">
          <div
            className="
              relative
              bg-gradient-to-r
              from-[#ff61f6]
              to-[#b517ff]
              px-8
              md:px-16
              py-3
              text-white
              text-base
              md:text-3xl
              font-extrabold
              uppercase
              text-center
              rounded-sm
            "
          >
            {/* LEFT CUT */}
            <div
              className="
                absolute
                left-[-20px]
                top-0
                w-0
                h-0
                border-t-[28px]
                border-b-[28px]
                border-r-[20px]
                border-t-transparent
                border-b-transparent
                border-r-[#ff61f6]
              "
            ></div>
            {/* RIGHT CUT */}
            <div
              className="
                absolute
                right-[-20px]
                top-0
                w-0
                h-0
                border-t-[28px]
                border-b-[28px]
                border-l-[20px]
                border-t-transparent
                border-b-transparent
                border-l-[#b517ff]
              "
            ></div>
            GLOBALLY RECOGNIZED CERTIFICATIONS
          </div>
        </div>

        {/* MAIN SECTION */}
        <div
          className="
            grid
            lg:grid-cols-2
            gap-6
            items-center
          "
        >
          {/* LEFT SIDE */}
          <div className="flex flex-col justify-center">
            {/* TITLE */}
            <h2
              className="
                text-[26px]
                md:text-[38px]
                font-extrabold
                leading-[1.15]
                tracking-[-1px]
                max-w-[420px]
              "
            >
              Master Certification in
              <span className="text-[#c026ff] block mt-2">
                UI/UX Design With AI
              </span>
            </h2>

            {/* DESCRIPTION */}
            <p
              className="
                mt-5
                text-sm
                md:text-base
                text-black/70
                leading-relaxed
                max-w-[480px]
              "
            >
              Not just that, along with the Master Certification in Python Full
              Stack Developer Course you shall be given a 9-course module
              completion certificate.
            </p>

            {/* USERS */}
            <div className="flex items-center gap-4 mt-8">
              <div className="flex -space-x-3">
                <img
                  src="https://i.pravatar.cc/100?img=1"
                  alt="student"
                  className="
                    w-12
                    h-12
                    rounded-full
                    border-4
                    border-white
                    object-cover
                  "
                />

                <img
                  src="https://i.pravatar.cc/100?img=2"
                  alt="student"
                  className="
                    w-12
                    h-12
                    rounded-full
                    border-4
                    border-white
                    object-cover
                  "
                />

                <img
                  src="https://i.pravatar.cc/100?img=3"
                  alt="student"
                  className="
                    w-12
                    h-12
                    rounded-full
                    border-4
                    border-white
                    object-cover
                  "
                />

                <img
                  src="https://i.pravatar.cc/100?img=4"
                  alt="student"
                  className="
                    w-12
                    h-12
                    rounded-full
                    border-4
                    border-white
                    object-cover
                  "
                />

                <div
                  className="
                    w-12
                    h-12
                    rounded-full
                    bg-[#f5b4ff]
                    border-4
                    border-white
                    flex
                    items-center
                    justify-center
                    text-xl
                    text-[#d946ef]
                    font-bold
                  "
                >
                  +
                </div>
              </div>

              <div>
                <h4 className="text-lg font-bold">25000+</h4>

                <p className="text-xs text-black/70">Got certified</p>
              </div>
            </div>

            {/* BUTTONS */}
            <div className="flex flex-col gap-3 mt-8 max-w-[260px]">
              {/* ENROLL */}
              <button
                onClick={onOpenModal}
                className="
                  py-3
                  rounded-full
                  text-white
                  text-base
                  font-bold
                  bg-gradient-to-r
                  from-[#ff61f6]
                  to-[#b517ff]
                  shadow-lg
                  hover:scale-105
                  transition
                "
              >
                Enroll Now ↗
              </button>

              {/* DEMO */}
              <button
                onClick={onOpenModal}
                className="
                  py-3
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

          {/* RIGHT SIDE */}
          <div className="relative flex justify-center">
            {/* STAR BADGE */}
            <div
              className="
                absolute
                top-[-16px]
                left-[20px]
                z-20
              "
            >
              <div
                className="
                  w-20
                  h-20
                  rounded-full
                  bg-white
                  shadow-xl
                  flex
                  items-center
                  justify-center
                  text-3xl
                "
              >
                ⭐
              </div>
            </div>

            {/* OUTER CARD */}
            <div
              className="
                w-full
                max-w-[460px]
                rounded-[30px]
                bg-gradient-to-r
                from-[#ff61f6]
                to-[#d9a7ff]
                p-8
                relative
              "
            >
              {/* INNER CERTIFICATE */}
              <div
                className="
                  bg-white
                  rounded-[24px]
                  p-8
                  min-h-[320px]
                  flex
                  flex-col
                  items-center
                  justify-center
                  text-center
                "
              >
                <div className="text-3xl mb-4">🏅</div>

                <h3 className="text-2xl font-bold leading-tight">
                  Webflow Layout
                  <br />
                  Certified
                </h3>

                <div className="w-full h-[2px] bg-gray-200 my-5"></div>

                <p className="text-lg text-black/70">Kristina Volchek</p>

                <p
                  className="
                    text-sm
                    text-black/50
                    mt-4
                    max-w-sm
                    leading-relaxed
                  "
                >
                  The bearer of this certification has passed Webflow
                  Certification Exam Layout Level 1.
                </p>

                <p className="mt-6 text-sm font-semibold text-black/70">
                  Webflow University
                </p>
              </div>

              {/* TROPHY */}
              <div
                className="
                  absolute
                  bottom-[-20px]
                  right-[-5px]
                  text-[60px]
                  rotate-[-15deg]
                "
              >
                🏆
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
