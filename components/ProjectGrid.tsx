"use client";

import { useState } from "react";
import { projects, Project } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { VideoPlayerModal } from "./VideoPlayerModal";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft } from "lucide-react";

const categories = ["All", "Weddings", "Reels", "Short Films", "Brand", "Events"] as const;

interface ProjectGridProps {
  limit?: number;
  showFilters?: boolean;
}

export function ProjectGrid({ limit, showFilters = true }: ProjectGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeVideo, setActiveVideo] = useState<{ url: string; title: string } | null>(null);

  // When in 'All' view, get one representative project per category
  const representativeProjects = categories
    .filter(c => c !== "All")
    .map(c => projects.find(p => p.category === c))
    .filter((p): p is Project => p !== undefined);

  const displayedProjects = selectedCategory === "All" 
    ? representativeProjects 
    : projects.filter(p => p.category === selectedCategory);

  const handleCardClick = (project: Project, e?: React.MouseEvent) => {
    if (selectedCategory === "All") {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }
      setSelectedCategory(project.category);
    } else {
      setActiveVideo({ url: project.videoUrl, title: project.title });
    }
  };

  return (
    <div className="w-full space-y-8">
      {/* Back Button when category is selected */}
      <AnimatePresence>
        {selectedCategory !== "All" && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex justify-start mb-8"
          >
            <button
              onClick={() => setSelectedCategory("All")}
              className="inline-flex items-center space-x-2 text-sm font-semibold uppercase tracking-wider text-[#66625B] hover:text-[#B81D24] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All Categories</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Masonry Grid List */}
      <motion.div
        layout
        className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8"
      >
        <AnimatePresence mode="popLayout">
          {displayedProjects.map((project, idx) => (
            <div key={project.id} className="break-inside-avoid">
              <ProjectCard
                project={project}
                onPlayVideo={() => handleCardClick(project)}
                isFilterMode={selectedCategory === "All"}
                index={idx}
              />
            </div>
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
