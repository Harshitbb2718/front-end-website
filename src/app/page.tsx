"use client";

import { useState } from "react";
import Navbar from "@/components/navbar/Navbar";
import Hero from "@/components/hero/Hero";
import Certifications from "@/components/certifications/Certifications";
import Batches from "@/components/batches/Batches";
import Placements from "@/components/placements/Placements";
import Testimonials from "@/components/testimonials/Testimonials";
import Footer from "@/components/footer/Footer";
import LeadModal from "@/components/shared/LeadModal";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <main>
      <Hero onOpenModal={() => setIsModalOpen(true)} />
      <Placements onOpenModal={() => setIsModalOpen(true)} />
      <Testimonials onOpenModal={() => setIsModalOpen(true)} />
      <Certifications onOpenModal={() => setIsModalOpen(true)} />
      <Batches onOpenModal={() => setIsModalOpen(true)} />
      <Footer onOpenModal={() => setIsModalOpen(true)} />
      <LeadModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </main>
  );
}
