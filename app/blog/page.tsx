import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/data/blog";
import { ScrollReveal } from "@/components/ScrollReveal";
import { FinalCTA } from "@/components/FinalCTA";
import { ArrowUpRight, Clock, Calendar } from "lucide-react";

export const metadata = {
  title: "Blog",
  description: "Insights, editing techniques, and color grading philosophies for filmmakers and creators."
};

export default function BlogPage() {
  const featuredPost = blogPosts[0];
  const otherPosts = blogPosts.slice(1);

  return (
    <div className="w-full pt-32">
      {/* Header */}
      <section className="pb-16 border-b border-[#E5DFD3]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center space-y-6">
          <ScrollReveal>
            <span className="text-xs uppercase tracking-widest text-[#B81D24] font-semibold">
              Articles & Perspectives
            </span>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-serif-heading text-[#1C1C1C] tracking-tight">
              Editorial <span className="text-[#B81D24] italic font-serif">Journal.</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <p className="text-base sm:text-xl text-[#66625B] font-light max-w-2xl mx-auto leading-relaxed">
              Thoughts on cinematic editing, color grading science, sound design, and short-form retention strategy.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Main Blog List */}
      <section className="py-20 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16">
          
          {/* Featured Post Card */}
          <ScrollReveal>
            <Link href={`/blog/${featuredPost.slug}`} className="group block">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white border border-[#E5DFD3] hover:border-[#B81D24]/40 p-6 md:p-8 rounded-3xl transition-all duration-500 shadow-sm">
                <div className="lg:col-span-7 relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#E5DFD3]">
                  <Image
                    src={featuredPost.coverImage}
                    alt={featuredPost.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-semibold bg-white/90 border border-[#E5DFD3] text-[#B81D24] backdrop-blur-md">
                      Featured • {featuredPost.category}
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4 text-xs text-[#66625B]">
                      <span className="flex items-center space-x-1">
                        <Calendar className="w-3.5 h-3.5 text-[#B81D24]" />
                        <span>{featuredPost.date}</span>
                      </span>
                      <span>•</span>
                      <span className="flex items-center space-x-1">
                        <Clock className="w-3.5 h-3.5 text-[#B81D24]" />
                        <span>{featuredPost.readTime}</span>
                      </span>
                    </div>

                    <h2 className="text-3xl md:text-4xl font-serif-heading text-[#1C1C1C] group-hover:text-[#B81D24] transition-colors leading-tight">
                      {featuredPost.title}
                    </h2>

                    <p className="text-sm text-[#66625B] font-light leading-relaxed">
                      {featuredPost.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E5DFD3] flex items-center justify-between">
                    <span className="text-xs text-[#66625B]">By {featuredPost.author}</span>
                    <span className="inline-flex items-center space-x-1 text-xs uppercase tracking-widest text-[#B81D24] font-semibold">
                      <span>Read Article</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </ScrollReveal>

          {/* Grid of Other Articles */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {otherPosts.map((post, idx) => (
              <ScrollReveal key={post.id} delay={idx * 0.1}>
                <Link href={`/blog/${post.slug}`} className="group block h-full">
                  <div className="bg-white border border-[#E5DFD3] hover:border-[#B81D24]/40 p-6 rounded-2xl h-full flex flex-col justify-between transition-all duration-300 shadow-sm">
                    <div className="space-y-4">
                      <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#E5DFD3]">
                        <Image
                          src={post.coverImage}
                          alt={post.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute top-3 left-3">
                          <span className="px-2.5 py-1 rounded-full text-[9px] uppercase tracking-widest font-semibold bg-white/90 border border-[#E5DFD3] text-[#B81D24] backdrop-blur-md">
                            {post.category}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-4 text-xs text-[#66625B]">
                        <span>{post.date}</span>
                        <span>•</span>
                        <span>{post.readTime}</span>
                      </div>

                      <h3 className="text-xl md:text-2xl font-serif-heading text-[#1C1C1C] group-hover:text-[#B81D24] transition-colors leading-snug">
                        {post.title}
                      </h3>

                      <p className="text-xs text-[#66625B] font-light leading-relaxed line-clamp-2">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="pt-4 mt-6 border-t border-[#E5DFD3] flex items-center justify-between">
                      <span className="text-[11px] text-[#66625B]">By {post.author}</span>
                      <span className="inline-flex items-center space-x-1 text-xs uppercase tracking-widest text-[#B81D24] font-semibold">
                        <span>Read</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>

        </div>
      </section>

      {/* Final CTA */}
      <FinalCTA />
    </div>
  );
}
