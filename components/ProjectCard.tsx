"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Play, ArrowUpRight } from "lucide-react";
import { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  onPlayVideo?: (videoUrl: string, title: string) => void;
  isFilterMode?: boolean;
  index?: number;
}

export function ProjectCard({ project, onPlayVideo, isFilterMode = false, index = 0 }: ProjectCardProps) {
  // Create varying aspect ratios for masonry effect
  const aspectRatios = [
    "aspect-[4/5]", // tall
    "aspect-[4/3]", // wide
    "aspect-square", // square
    "aspect-[16/10]", // standard
    "aspect-[3/4]" // very tall
  ];
  const currentRatio = aspectRatios[index % aspectRatios.length];
  const handlePlayClick = (e: React.MouseEvent) => {
    if (onPlayVideo) {
      e.preventDefault();
      e.stopPropagation();
      onPlayVideo(project.videoUrl, project.title);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: [0.215, 0.61, 0.355, 1.0] }}
      className="group relative flex flex-col rounded-2xl overflow-hidden bg-white border border-[#E5DFD3] hover:border-[#B81D24]/40 shadow-sm hover:shadow-md transition-all duration-500"
    >
      {/* Thumbnail Image Wrapper */}
      <div
        className={`relative ${currentRatio} w-full overflow-hidden bg-[#F5F2EA] cursor-pointer`}
        data-cursor={isFilterMode ? "EXPLORE" : "PLAY"}
        onClick={handlePlayClick}
      >
        <Image
          src={project.thumbnail}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

        {/* Category Tag Badge */}
        <div className="absolute top-4 left-4 z-10">
          <span className="px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-semibold bg-[#FAF8F5]/90 border border-[#E5DFD3] text-[#B81D24] backdrop-blur-md">
            {project.category}
          </span>
        </div>

        {/* Year Tag Badge */}
        <div className="absolute top-4 right-4 z-10">
          <span className="px-3 py-1 rounded-full text-[10px] font-mono text-[#66625B] bg-[#FAF8F5]/90 border border-[#E5DFD3] backdrop-blur-md">
            {project.year}
          </span>
        </div>

        {/* Play Button Center Hover Effect - Only show when not in filter mode */}
        {!isFilterMode && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-14 h-14 rounded-full bg-[#B81D24] text-white flex items-center justify-center shadow-lg scale-90 opacity-80 group-hover:scale-110 group-hover:opacity-100 group-hover:bg-[#9C151B] transition-all duration-300">
              <Play className="w-6 h-6 fill-white translate-x-0.5" />
            </div>
          </div>
        )}
      </div>

      {/* Card Content Footer - Only show when not in filter mode */}
      {!isFilterMode && (
        <div className="p-6 flex flex-col justify-between flex-grow space-y-4">
          <div>
            <div className="flex items-center justify-between text-xs text-[#66625B] mb-1">
              <span>{project.subtitle}</span>
              <span>{project.duration}</span>
            </div>

            <Link href={`/projects/${project.slug}`} data-cursor="VIEW">
              <h3 className="text-xl md:text-2xl font-serif-heading text-[#1C1C1C] group-hover:text-[#B81D24] transition-colors duration-300">
                {project.title}
              </h3>
            </Link>

            <p className="text-xs text-[#66625B] line-clamp-2 mt-2 font-light leading-relaxed">
              {project.description}
            </p>
          </div>

          <div className="pt-2 border-t border-[#E5DFD3] flex items-center justify-between">
            <span className="text-[11px] text-[#66625B]">{project.location}</span>

            <Link
              href={`/projects/${project.slug}`}
              className="group/link inline-flex items-center space-x-1 text-xs uppercase tracking-widest text-[#B81D24] font-semibold hover:text-[#9C151B] transition-colors"
            >
              <span>Details</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      )}
    </motion.div>
  );
}
