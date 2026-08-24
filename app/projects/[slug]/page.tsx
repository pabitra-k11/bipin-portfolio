import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { ArrowLeft, ArrowRight, Play, CheckCircle2, MapPin, Calendar, Clock, User } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { FinalCTA } from "@/components/FinalCTA";

interface ProjectDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: ProjectDetailProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.description
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailProps) {
  const { slug } = await params;
  const projectIndex = projects.findIndex((p) => p.slug === slug);

  if (projectIndex === -1) {
    notFound();
  }

  const project = projects[projectIndex];
  const nextProject = projects[(projectIndex + 1) % projects.length];
  const prevProject = projects[(projectIndex - 1 + projects.length) % projects.length];

  return (
    <div className="w-full pt-28">
      {/* Back Link */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-6">
        <Link
          href="/projects"
          className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest text-[#A5A29D] hover:text-[#C8A96B] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Projects</span>
        </Link>
      </div>

      {/* Hero Media Player Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pb-16">
        <div className="relative aspect-video w-full rounded-3xl overflow-hidden bg-[#111111] border border-white/10 shadow-2xl">
          <video
            src={project.videoUrl}
            poster={project.thumbnail}
            controls
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Project Info Header */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pb-20 border-b border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Title & Overview */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-semibold bg-[#161616] border border-[#C8A96B]/40 text-[#C8A96B]">
                {project.category}
              </span>
              <span className="text-xs text-[#A5A29D]">{project.subtitle}</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-serif-heading text-[#F5F3EF] tracking-tight">
              {project.title}
            </h1>

            <p className="text-base sm:text-lg text-[#A5A29D] font-light leading-relaxed">
              {project.overview}
            </p>

            <div className="pt-6 space-y-3">
              <h3 className="text-xs uppercase tracking-widest text-[#F5F3EF] font-semibold">Editing Approach & Process</h3>
              <p className="text-sm text-[#A5A29D] font-light leading-relaxed">
                {project.process}
              </p>
            </div>
          </div>

          {/* Metadata Sidebar */}
          <div className="lg:col-span-4 bg-[#111111] border border-white/10 p-8 rounded-2xl space-y-6 h-fit">
            <h3 className="text-xs uppercase tracking-widest text-[#C8A96B] font-semibold">Project Details</h3>

            <div className="space-y-4 text-xs">
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <span className="text-[#A5A29D] flex items-center space-x-2">
                  <User className="w-3.5 h-3.5 text-[#C8A96B]" />
                  <span>Client</span>
                </span>
                <span className="text-[#F5F3EF] font-semibold">{project.client}</span>
              </div>

              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <span className="text-[#A5A29D] flex items-center space-x-2">
                  <MapPin className="w-3.5 h-3.5 text-[#C8A96B]" />
                  <span>Location</span>
                </span>
                <span className="text-[#F5F3EF] font-semibold">{project.location}</span>
              </div>

              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <span className="text-[#A5A29D] flex items-center space-x-2">
                  <Calendar className="w-3.5 h-3.5 text-[#C8A96B]" />
                  <span>Year</span>
                </span>
                <span className="text-[#F5F3EF] font-semibold">{project.year}</span>
              </div>

              <div className="flex items-center justify-between pb-1">
                <span className="text-[#A5A29D] flex items-center space-x-2">
                  <Clock className="w-3.5 h-3.5 text-[#C8A96B]" />
                  <span>Duration</span>
                </span>
                <span className="text-[#F5F3EF] font-semibold">{project.duration}</span>
              </div>
            </div>

            {/* Deliverables List */}
            <div className="pt-4 border-t border-white/10 space-y-2">
              <span className="text-[11px] uppercase tracking-widest text-[#F5F3EF] font-semibold">Deliverables</span>
              <ul className="space-y-1.5">
                {project.deliverables.map((d, i) => (
                  <li key={i} className="text-xs text-[#A5A29D] flex items-center space-x-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C8A96B]" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </section>

      {/* Credits Section */}
      <section className="py-16 max-w-7xl mx-auto px-6 md:px-12 border-b border-white/10">
        <ScrollReveal className="space-y-6">
          <h3 className="text-xs uppercase tracking-widest text-[#C8A96B] font-semibold">Creative Credits</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {project.credits.map((c, i) => (
              <div key={i} className="bg-[#111111] border border-white/10 p-4 rounded-xl">
                <p className="text-[11px] text-[#A5A29D] uppercase tracking-wider">{c.role}</p>
                <p className="text-sm font-semibold text-[#F5F3EF] mt-1">{c.name}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* Gallery Section */}
      {project.gallery && project.gallery.length > 0 && (
        <section className="py-20 max-w-7xl mx-auto px-6 md:px-12 border-b border-white/10">
          <ScrollReveal className="space-y-8">
            <h3 className="text-xs uppercase tracking-widest text-[#C8A96B] font-semibold">Stills & Frames</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {project.gallery.map((img, i) => (
                <div key={i} className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/10">
                  <Image
                    src={img}
                    alt={`${project.title} frame ${i + 1}`}
                    fill
                    sizes="33vw"
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              ))}
            </div>
          </ScrollReveal>
        </section>
      )}

      {/* Previous / Next Project Navigation */}
      <section className="py-16 max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-white/10 pt-12">
          {/* Previous */}
          <Link
            href={`/projects/${prevProject.slug}`}
            className="group flex items-center space-x-4 p-4 rounded-2xl bg-[#111111] border border-white/10 hover:border-[#C8A96B]/50 transition-all w-full sm:w-auto"
          >
            <ArrowLeft className="w-5 h-5 text-[#C8A96B] group-hover:-translate-x-1 transition-transform" />
            <div>
              <span className="text-[10px] uppercase tracking-widest text-[#A5A29D]">Previous Project</span>
              <p className="text-sm font-serif-heading text-[#F5F3EF] font-semibold">{prevProject.title}</p>
            </div>
          </Link>

          {/* Next */}
          <Link
            href={`/projects/${nextProject.slug}`}
            className="group flex items-center space-x-4 p-4 rounded-2xl bg-[#111111] border border-white/10 hover:border-[#C8A96B]/50 transition-all w-full sm:w-auto text-right"
          >
            <div>
              <span className="text-[10px] uppercase tracking-widest text-[#A5A29D]">Next Project</span>
              <p className="text-sm font-serif-heading text-[#F5F3EF] font-semibold">{nextProject.title}</p>
            </div>
            <ArrowRight className="w-5 h-5 text-[#C8A96B] group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* Final CTA */}
      <FinalCTA />
    </div>
  );
}
