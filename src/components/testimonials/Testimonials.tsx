"use client";

import { useState } from "react";

const tabData = {
  LMS: {
    title:
      "Students Work On Real Industry-Level Projects Used In Modern IT Companies",

    description:
      "Designed A Learning Management System (LMS) Focused On Delivering A Seamless And Engaging User Experience For Both Learners And Instructors. Created End-To-End UX Workflows Including User Research, Personas, User Journeys, Wireframes, And High-Fidelity UI Designs Using Tools Like Figma.",

    image1:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop",

    image2:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200&auto=format&fit=crop",
  },

  CRM: {
    title: "Students Build Advanced CRM Platforms Used By Sales Teams",

    description:
      "Students Designed CRM Dashboards Focused On Lead Management, Sales Pipelines, Customer Tracking, Analytics, And Team Collaboration.",

    image1:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",

    image2:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
  },

  RMS: {
    title:
      "Students Create Recruitment Management Systems For Hiring Platforms",

    description:
      "Students Worked On Recruitment Management Systems That Streamline Hiring Processes Including Candidate Tracking And Recruiter Dashboards.",

    image1:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop",

    image2:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop",
  },

  HRMS: {
    title: "Students Design Modern HRMS Platforms For Employee Management",

    description:
      "Students Designed Human Resource Management Systems Covering Employee Profiles, Payroll Management, Attendance Tracking And Analytics.",

    image1:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200&auto=format&fit=crop",

    image2:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop",
  },
};

export default function Testimonials({ onOpenModal }: { onOpenModal: () => void }) {
  const [activeTab, setActiveTab] = useState<"LMS" | "CRM" | "RMS" | "HRMS">(
    "LMS",
  );

  const current = tabData[activeTab];

  return (
    <section
      id="testimonials"
      className="w-full bg-[#f5f3f5] py-14 px-4 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        {/* HEADING */}
        <div className="text-center">
          <div className="mx-auto h-[140px] w-full max-w-[600px] flex items-center justify-center">
            <svg
              viewBox="0 0 800 140"
              className="h-full w-full"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <path
                  id="curve-testimonial"
                  d="M 40 130 Q 400 20, 760 130"
                  fill="none"
                />
              </defs>
              <text
                className="font-extrabold uppercase"
                style={{
                  fontSize: "52px",
                  fill: "#c026ff",
                  letterSpacing: "1px",
                }}
              >
                <textPath
                  href="#curve-testimonial"
                  startOffset="50%"
                  textAnchor="middle"
                >
                  WHY STUDENTS TRUST US
                </textPath>
              </text>
            </svg>
          </div>

          {/* CURVE */}
          <div
            className="
              w-[360px]
              md:w-[500px]
              max-w-full
              h-[90px]
              border-t-2
              border-[#d946ef]
              rounded-[100%]
              mx-auto
              -mt-12
            "
          ></div>
        </div>

        {/* MAIN BOX */}
        <div
          className="
            relative
            mt-6
            rounded-[24px]
            overflow-hidden
            bg-gradient-to-br
            from-[#ff61f6]
            via-[#d946ef]
            to-[#b517ff]
            px-4
            md:px-8
            py-8
          "
        >
          {/* GRID LINES */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="grid grid-cols-12 h-full">
              {Array.from({ length: 12 }).map((_, index) => (
                <div key={index} className="border-r border-white"></div>
              ))}
            </div>
          </div>

          {/* CIRCLES */}
          <div className="absolute top-0 left-0 w-20 h-20 border border-white/20 rounded-full"></div>

          <div className="absolute top-10 right-12 w-16 h-16 border border-white/20 rounded-full"></div>

          <div className="absolute bottom-24 left-8 w-20 h-20 border border-white/20 rounded-full"></div>

          <div className="absolute bottom-6 right-6 w-14 h-14 border border-white/20 rounded-full"></div>

          {/* CONTENT */}
          <div className="relative z-10 text-center">
            {/* TITLE */}
            <h3
              className="
                text-white
                text-base
                md:text-xl
                font-bold
                max-w-3xl
                mx-auto
                leading-snug
              "
            >
              {current.title}
            </h3>

            {/* TABS */}
            <div
              className="
                flex
                flex-wrap
                justify-center
                gap-3
                mt-7
              "
            >
              {Object.keys(tabData).map((tab) => (
                <button
                  key={tab}
                  onClick={() =>
                    setActiveTab(tab as "LMS" | "CRM" | "RMS" | "HRMS")
                  }
                  className={`
                    min-w-[95px]
                    px-6
                    py-2
                    rounded-full
                    text-xs
                    md:text-sm
                    font-bold
                    transition-all
                    duration-300
                    ${
                      activeTab === tab
                        ? "bg-white text-[#d946ef]"
                        : "bg-white/20 text-white backdrop-blur-sm"
                    }
                  `}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* DESCRIPTION */}
            <p
              className="
                text-white
                text-sm
                md:text-sm
                leading-relaxed
                max-w-3xl
                mx-auto
                mt-7
              "
            >
              {current.description}
            </p>

            {/* BUTTON */}
            <button
              onClick={onOpenModal}
              className="
                mt-7
                bg-white
                text-[#d946ef]
                px-8
                py-3
                rounded-full
                font-bold
                text-xs
                md:text-sm
                shadow-xl
                hover:scale-105
                transition
              "
            >
              Enroll Now ↗
            </button>

            {/* IMAGES */}
            <div
              className="
                relative
                mt-8
                flex
                justify-center
                items-end
                w-full
                max-w-[760px]
                mx-auto
              "
            >
              {/* LEFT IMAGE */}
              <img
                src={current.image1}
                alt="dashboard"
                className="
                  w-[140px]
                  sm:w-[180px]
                  md:w-[220px]
                  lg:w-[260px]
                  rounded-[18px]
                  border-[6px]
                  border-black
                  shadow-2xl
                  relative
                  z-10
                  object-cover
                  translate-x-2
                  md:translate-x-4
                "
              />

              {/* RIGHT IMAGE */}
              <img
                src={current.image2}
                alt="dashboard"
                className="
                  w-[180px]
                  sm:w-[220px]
                  md:w-[260px]
                  lg:w-[300px]
                  rounded-[18px]
                  border-[6px]
                  border-black
                  shadow-2xl
                  relative
                  z-20
                  object-cover
                "
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
