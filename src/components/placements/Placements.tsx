"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Placements({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <section
      className="
        w-full
        py-16
        overflow-hidden
        font-sans
        bg-gradient-to-br
        from-[#ff8cf8]
        via-[#d946ef]
        to-[#9d00ff]
      "
    >
      {/* TOP BLACK STRIP */}
      <div className="w-full mb-6">
        {/* Purple top line */}
        <div className="w-full h-4 bg-[#d946ef]"></div>

        {/* Black strip */}
        <div
          className="
            w-full
            bg-black
            text-white
            py-3
            flex
            items-center
            justify-center
            gap-6
            text-base
            md:text-xl
            font-bold
            tracking-wide
            whitespace-nowrap
            overflow-hidden
          "
        >
          <span>DESIGN & AI ✦</span>
          <span>DESIGN & AI ✦</span>
          <span>DESIGN & AI ✦</span>
          <span>DESIGN & AI ✦</span>
          <span>DESIGN & AI ✦</span>
        </div>
      </div>

      {/* MAIN CONTAINER */}
      <div
        className="
          max-w-7xl
          mx-auto
          bg-[#f8f5f8]
          rounded-[40px]
          py-12
          px-4
          md:px-12
          relative
          overflow-hidden
        "
      >
        {/* HEADING */}
        <div className="text-center relative z-10">
          <div className="mx-auto h-[160px] w-full max-w-[700px] flex items-center justify-center">
            <svg
              viewBox="0 0 900 160"
              className="h-full w-full"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <path
                  id="curve-placements"
                  d="M 50 150 Q 450 20, 850 150"
                  fill="none"
                />
              </defs>
              <text
                className="font-extrabold uppercase"
                style={{
                  fontSize: "60px",
                  fill: "#c026ff",
                  letterSpacing: "1px",
                }}
              >
                <textPath
                  href="#curve-placements"
                  startOffset="50%"
                  textAnchor="middle"
                >
                  STUDENTS GOT PLACED
                </textPath>
              </text>
            </svg>
          </div>

          {/* CURVE */}
          <div
            className="
              w-[320px]
              max-w-full
              h-[80px]
              border-t-2
              border-[#d946ef]
              rounded-[100%]
              mx-auto
              -mt-3
            "
          ></div>
        </div>

        {/* DASHED CURVE */}
        <div
          className="
            hidden
            md:block
            absolute
            left-1/2
            top-[220px]
            -translate-x-1/2
            w-[85%]
            h-[420px]
            border
            border-dashed
            border-[#ef9fff]
            rounded-full
            opacity-70
          "
        ></div>

        {/* CARDS AREA */}
        <div className="relative">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:hidden">
            <PlacementCard
              name="Bharath"
              company="TCS"
              image="https://i.pravatar.cc/150?img=12"
            />
            <PlacementCard
              name="Bharath"
              company="Uber"
              image="https://i.pravatar.cc/150?img=33"
            />
            <PlacementCard
              name="Bharath"
              company="TCS"
              image="https://i.pravatar.cc/150?img=20"
            />
            <PlacementCard
              name="Bharath"
              company="Infosys"
              image="https://i.pravatar.cc/150?img=24"
            />
          </div>

          <div className="hidden md:block relative h-[620px]">
            {/* TOP LEFT */}
            <div className="absolute left-[15%] top-0">
              <PlacementCard
                name="Bharath"
                company="TCS"
                image="https://i.pravatar.cc/150?img=12"
              />
            </div>

            {/* TOP RIGHT */}
            <div className="absolute right-[15%] top-0">
              <PlacementCard
                name="Bharath"
                company="Uber"
                image="https://i.pravatar.cc/150?img=33"
              />
            </div>

            {/* BOTTOM LEFT */}
            <div className="absolute left-0 top-[245px]">
              <PlacementCard
                name="Bharath"
                company="TCS"
                image="https://i.pravatar.cc/150?img=20"
              />
            </div>

            {/* BOTTOM RIGHT */}
            <div className="absolute right-0 top-[255px]">
              <PlacementCard
                name="Bharath"
                company="Infosys"
                image="https://i.pravatar.cc/150?img=24"
              />
            </div>
          </div>

          {/* CENTER CONTENT */}
          <div
            className="
              relative
              z-10
              text-center
              mt-6
              md:absolute
              md:left-1/2
              md:bottom-6
              md:-translate-x-1/2
            "
          >
            <h3 className="text-3xl md:text-5xl font-extrabold leading-tight">
              <span className="text-[#c026ff]">10K+</span>{" "}
              <span className="text-black">
                STUDENTS GOT
                <br />
                PLACED
              </span>
            </h3>

            {/* BUTTONS */}
            <div className="flex flex-col items-center justify-center gap-3 mt-6 md:flex-row md:gap-8">
              {/* LEFT */}
              <button
                className="
                  w-12
                  h-12
                  rounded-full
                  border
                  border-[#e879f9]
                  flex
                  items-center
                  justify-center
                  text-[#d946ef]
                  hover:bg-[#d946ef]
                  hover:text-white
                  transition
                "
              >
                <ChevronLeft />
              </button>

              {/* ENROLL */}
              <button
                onClick={onOpenModal}
                className="
                  px-8
                  py-3
                  rounded-full
                  text-white
                  text-base
                  font-semibold
                  bg-gradient-to-r
                  from-[#ff61f6]
                  to-[#b517ff]
                  shadow-xl
                  hover:scale-105
                  transition
                "
              >
                Enroll Now ↗
              </button>

              {/* RIGHT */}
              <button
                className="
                  w-12
                  h-12
                  rounded-full
                  border
                  border-[#e879f9]
                  flex
                  items-center
                  justify-center
                  text-[#d946ef]
                  hover:bg-[#d946ef]
                  hover:text-white
                  transition
                "
              >
                <ChevronRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* CARD COMPONENT */

function PlacementCard({
  name,
  company,
  image,
}: {
  name: string;
  company: string;
  image: string;
}) {
  return (
    <div
      className="
        w-full
        max-w-[320px]
        bg-[#f8e9f8]
        rounded-[30px]
        p-4
        shadow-lg
      "
    >
      {/* TOP */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          <img
            src={image}
            alt={name}
            className="
              w-14
              h-14
              rounded-full
              object-cover
            "
          />

          <div>
            <h4 className="font-bold text-xl leading-none">
              {name}
              <span className="text-[#d946ef] ml-1">●</span>
            </h4>

            <p className="text-[#d946ef] text-xs md:text-sm mt-1">
              UI Designer
            </p>
          </div>
        </div>

        {/* LINKEDIN */}
        <div
          className="
            w-8
            h-8
            rounded-full
            bg-[#0A66C2]
            text-white
            flex
            items-center
            justify-center
            font-bold
            text-base
          "
        >
          in
        </div>
      </div>

      {/* TEXT */}
      <p
        className="
          text-sm
          leading-relaxed
          text-gray-700
          mt-4
        "
      >
        The overall learning experience was really well-structured and
        insightful. Bharath sir explained UI/UX concepts in a very simple and
        practical way. Thank You Sir, I placed in {company}
      </p>

      {/* COMPANY */}
      <div className="text-center mt-6">
        <h3
          className="
            text-4xl
            md:text-5xl
            font-bold
            text-black/80
          "
        >
          {company}
        </h3>
      </div>
    </div>
  );
}
