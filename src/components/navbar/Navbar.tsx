"use client";

import { Button } from "@/components/ui/button";

export default function Navbar({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <nav className="w-full flex items-center justify-between px-6 md:px-12 py-5">
      <div>
        <h1 className="text-2xl font-bold">
          UI/UX<span className="text-purple-600">.</span>
        </h1>
      </div>

      <div className="hidden md:flex items-center gap-8">
        <a href="#courses">Courses</a>
        <a href="#certifications">Certifications</a>
        <a href="#placements">Placements</a>
        <a href="#contact">Contact</a>
      </div>

      <Button 
        onClick={onOpenModal}
        className="rounded-full bg-purple-600 hover:bg-purple-700"
      >
        Enroll Now
      </Button>
    </nav>
  );
}
