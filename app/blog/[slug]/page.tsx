import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "@/data/blog";
import { ArrowLeft, Calendar, Clock, User, Share2 } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { FinalCTA } from "@/components/FinalCTA";

interface BlogDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogDetailProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Post Not Found" };

  return {
    title: post.title,
    description: post.excerpt
  };
}

export default async function BlogDetailPage({ params }: BlogDetailProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="w-full pt-28">
      {/* Back Link */}
      <div className="max-w-4xl mx-auto px-6 py-6">
        <Link
          href="/blog"
          className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest text-[#A5A29D] hover:text-[#C8A96B] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Journal</span>
        </Link>
      </div>

      {/* Article Header */}
      <section className="max-w-4xl mx-auto px-6 pb-12">
        <div className="space-y-6">
          <div className="flex items-center space-x-3">
            <span className="px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-semibold bg-[#161616] border border-[#C8A96B]/40 text-[#C8A96B]">
              {post.category}
            </span>
            <span className="text-xs text-[#A5A29D] flex items-center space-x-1">
              <Calendar className="w-3.5 h-3.5 text-[#C8A96B]" />
              <span>{post.date}</span>
            </span>
            <span className="text-xs text-[#A5A29D]">•</span>
            <span className="text-xs text-[#A5A29D] flex items-center space-x-1">
              <Clock className="w-3.5 h-3.5 text-[#C8A96B]" />
              <span>{post.readTime}</span>
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-serif-heading text-[#F5F3EF] tracking-tight leading-tight">
            {post.title}
          </h1>

          <div className="flex items-center justify-between pt-4 border-t border-white/10 text-xs text-[#A5A29D]">
            <span className="flex items-center space-x-2">
              <User className="w-4 h-4 text-[#C8A96B]" />
              <span>Written by <strong className="text-[#F5F3EF]">{post.author}</strong></span>
            </span>
          </div>
        </div>
      </section>

      {/* Main Cover Image */}
      <section className="max-w-4xl mx-auto px-6 pb-16">
        <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
          />
        </div>
      </section>

      {/* Body Content */}
      <section className="max-w-3xl mx-auto px-6 pb-20">
        <div className="space-y-8 text-base text-[#F5F3EF] font-light leading-relaxed">
          {post.content.map((paragraph, index) => {
            if (paragraph.startsWith("### ")) {
              return (
                <h3 key={index} className="text-2xl font-serif-heading text-[#C8A96B] font-bold pt-4">
                  {paragraph.replace("### ", "")}
                </h3>
              );
            }
            return (
              <p key={index} className="text-[#A5A29D]">
                {paragraph}
              </p>
            );
          })}
        </div>
      </section>

      {/* Final CTA */}
      <FinalCTA />
    </div>
  );
}
