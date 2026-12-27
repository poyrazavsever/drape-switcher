"use client";
import { useContext } from "react";
import { Language } from "./site";
import { Hero } from "@/components/sections/Hero";
export default function LandingPage() {
  return (
    <main>
      <Hero lang={useContext(Language)} />
    </main>
  );
}
