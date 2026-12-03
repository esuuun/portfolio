"use client";
import React from "react";
import IconCloud from "./ui/icon-cloud";
import { motion } from "framer-motion";

const slugs = [
  "python",
  "typescript",
  "javascript",
  "java",
  "c",
  "postgresql",
  "mongodb",
  "docker",
  "linux",
  "fastapi",
  "nextdotjs",
  "react",
  "nodedotjs",
  "playwright",
  "git",
  "github",
  "tailwindcss",
  "supabase",
  "vercel",
];

export default function ToolsThatIUse() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="w-screen flex flex-col justify-center mt-10"
    >
      <p className="scroll-m-20 text-foreground text-center text-3xl font-bold tracking-tight lg:text-4xl">
        Tools &amp; Stack
      </p>

      <div className="relative flex size-full w-screen items-center justify-center overflow-hidden rounded-lg px-20 pb-20 pt-8">
        <IconCloud iconSlugs={slugs} />
      </div>
    </motion.div>
  );
}
