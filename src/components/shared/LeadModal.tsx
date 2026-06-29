"use client";

import { useState } from "react";

interface LeadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LeadModal({ isOpen, onClose }: LeadModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    whatsapp: "",
  });

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    try {
      const response = await fetch("/api/lead", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert("Details submitted successfully!");

        setFormData({
          name: "",
          email: "",
          phone: "",
          whatsapp: "",
        });

        onClose();
      } else {
        alert("Something went wrong");
      }
    } catch (error) {
      console.log(error);

      alert("Server Error");
    }
  };

  return (
    <div
      className="
        fixed
        inset-0
        z-[999]
        flex
        items-center
        justify-center
        bg-black/50
        backdrop-blur-sm
        px-4
      "
    >
      <div
        className="
          relative
          w-full
          max-w-md
          rounded-[28px]
          bg-white
          p-8
          shadow-2xl
        "
      >
        <button
          onClick={onClose}
          className="
            absolute
            top-4
            right-4
            text-black/60
            text-xl
            font-bold
          "
        >
          ×
        </button>

        <h2
          className="
            text-3xl
            font-extrabold
            text-center
            bg-gradient-to-r
            from-[#ff61f6]
            to-[#b517ff]
            bg-clip-text
            text-transparent
          "
        >
          Get Free Demo
        </h2>

        <p
          className="
            text-center
            text-black/60
            mt-3
            text-sm
          "
        >
          Fill your details and our team will contact you.
        </p>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            required
            value={formData.name}
            onChange={handleChange}
            className="
              w-full
              border
              border-gray-300
              rounded-xl
              px-4
              py-3
              outline-none
              focus:border-[#d946ef]
            "
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            required
            value={formData.email}
            onChange={handleChange}
            className="
              w-full
              border
              border-gray-300
              rounded-xl
              px-4
              py-3
              outline-none
              focus:border-[#d946ef]
            "
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            required
            value={formData.phone}
            onChange={handleChange}
            className="
              w-full
              border
              border-gray-300
              rounded-xl
              px-4
              py-3
              outline-none
              focus:border-[#d946ef]
            "
          />

          <input
            type="tel"
            name="whatsapp"
            placeholder="WhatsApp Number"
            required
            value={formData.whatsapp}
            onChange={handleChange}
            className="
              w-full
              border
              border-gray-300
              rounded-xl
              px-4
              py-3
              outline-none
              focus:border-[#d946ef]
            "
          />

          <button
            type="submit"
            className="
              w-full
              py-3
              rounded-full
              text-white
              font-bold
              bg-gradient-to-r
              from-[#ff61f6]
              to-[#b517ff]
              hover:scale-[1.02]
              transition
            "
          >
            Submit Details
          </button>
        </form>
      </div>
    </div>
  );
}
