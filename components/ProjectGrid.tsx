"use client";

import { useState } from "react";
import { projects, Project } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { VideoPlayerModal } from "./VideoPlayerModal";
import { motion, AnimatePresence } from "framer-motion";

const categories = ["All", "Weddings", "Reels", "Short Films", "Brand", "Events"] as const;

interface ProjectGridProps {
  limit?: number;
  showFilters?: boolean;
}

export function ProjectGrid({ limit, showFilters = true }: ProjectGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeVideo, setActiveVideo] = useState<{ url: string; title: string } | null>(null);

  const filteredProjects = projects.filter((project) => {
    if (selectedCategory === "All") return true;
    return project.category === selectedCategory;
  });

  const displayedProjects = limit ? filteredProjects.slice(0, limit) : filteredProjects;

  return (
    <div className="w-full space-y-12">
      {/* Category Filter Tabs */}
      {showFilters && (
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`relative px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                  isActive
                    ? "bg-[#C8A96B] text-[#0A0A0A] shadow-lg shadow-[#C8A96B]/20"
                    : "bg-[#111111] text-[#A5A29D] border border-white/10 hover:border-white/20 hover:text-[#F5F3EF]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      {/* Grid List */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {displayedProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onPlayVideo={(url, title) => setActiveVideo({ url, title })}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Video Modal Player */}
      <VideoPlayerModal
        isOpen={!!activeVideo}
        onClose={() => setActiveVideo(null)}
        videoUrl={activeVideo?.url || ""}
        title={activeVideo?.title}
      />
    </div>
  );
}
