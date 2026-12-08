"use client";
import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function BlogsPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const blogs = [
    {
      id: 1,
      title: "The Future of AI Agents in Enterprise Software Development",
      excerpt:
        "How QuisitiveTech leverages LLMs and RAG architectures to automate testing, triage, and code deployment safely.",
      author: "Alex Morgan",
      date: "Jan 15, 2026",
      readTime: "8 min read",
      category: "AI/ML",
    },
    {
      id: 2,
      title: "Best Practices for Zero-Downtime Microservices Migration",
      excerpt:
        "Key strategies for decomposing legacy monoliths into scalable Next.js and Kubernetes services.",
      author: "Sarah Chen",
      date: "Jan 10, 2026",
      readTime: "12 min read",
      category: "Architecture",
    },
    {
      id: 3,
      title: "React 19 & Next.js 16 Features Every Tech Team Should Adopt",
      excerpt:
        "Deep dive into server actions, compiler optimization, and streaming SSR for sub-second web apps.",
      author: "Michael Rodriguez",
      date: "Jan 5, 2026",
      readTime: "10 min read",
      category: "Frontend",
    },
    {
      id: 4,
      title: "DevOps & SOC2 Security Standards for FinTech Apps",
      excerpt:
        "Essential automation practices to secure patient data and financial APIs while maintaining CI/CD velocity.",
      author: "David Kim",
      date: "Dec 28, 2025",
      readTime: "11 min read",
      category: "DevOps",
    },
    {
      id: 5,
      title: "Building High-Throughput GraphQL & REST APIs in Node.js",
      excerpt:
        "Performance optimization techniques to handle high-volume API traffic with predictable latency.",
      author: "Emma Wilson",
      date: "Dec 20, 2025",
      readTime: "9 min read",
      category: "Backend",
    },
    {
      id: 6,
      title: "60fps Mobile UX: React Native & Flutter Optimization Guide",
      excerpt:
        "How to eliminate thread bottlenecks and reduce app bundle sizes for fluid mobile experiences.",
      author: "Lisa Zhang",
      date: "Dec 15, 2025",
      readTime: "7 min read",
      category: "Mobile",
    },
  ];

  const categories = [
    "All",
    "AI/ML",
    "Frontend",
    "Backend",
    "DevOps",
    "Mobile",
    "Architecture",
  ];

  const filteredBlogs =
    activeCategory === "All"
      ? blogs
      : blogs.filter((b) => b.category === activeCategory);

  return (
    <main className="bg-white dark:bg-[#090e1a] min-h-screen pt-32 md:pt-36 pb-20">
      <div className="container-editorial">
        {/* Header */}
        <div className="max-w-3xl pb-12 mb-10 border-b border-slate-200/80 dark:border-slate-800/80">
          <p className="eyebrow mb-4">Engineering Journal</p>
          <h1 className="heading-page text-slate-950 dark:text-white mb-5">
            Technical notes, architecture blueprints, and lessons from production.
          </h1>
          <p className="body-lead text-slate-600 dark:text-slate-400">
            Perspectives written directly by the engineers and designers at QuisitiveTech.
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`px-3.5 py-2 rounded-md text-xs font-medium transition-colors border ${
                activeCategory === category
                  ? "bg-slate-950 dark:bg-blue-600 text-white border-slate-950 dark:border-blue-600"
                  : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:border-slate-400"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBlogs.map((blog) => (
            <article
              key={blog.id}
              className="bg-[#f8fafc] dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 rounded-lg p-6 sm:p-7 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between text-xs mb-4">
                  <span className="font-mono text-blue-700 dark:text-blue-400 uppercase tracking-wider">
                    {blog.category}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400">
                    {blog.date}
                  </span>
                </div>

                <h2 className="text-xl font-semibold text-slate-950 dark:text-white leading-snug mb-3 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                  {blog.title}
                </h2>

                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                  {blog.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-500 dark:text-slate-400">
                  {blog.author} · {blog.readTime}
                </span>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1 font-medium text-blue-700 dark:text-blue-400 hover:underline"
                >
                  <span>Read</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
