"use client";
import React, { useState } from "react";
import Link from "next/link";
import { BookOpen, ArrowRight, Clock, User, Sparkles } from "lucide-react";

export default function BlogsPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const blogs = [
    {
      id: 1,
      title: "The Future of AI Agents in Enterprise Software Development",
      excerpt: "How QuisitiveTech leverages LLMs and RAG architectures to automate testing, triage, and code deployment.",
      author: "Alex Morgan",
      date: "Jan 15, 2026",
      readTime: "8 min read",
      category: "AI/ML",
      tags: ["Artificial Intelligence", "Development", "LLM"],
    },
    {
      id: 2,
      title: "Best Practices for Zero-Downtime Microservices Migration",
      excerpt: "Key strategies for decomposing legacy monoliths into scalable Next.js and Kubernetes services.",
      author: "Sarah Chen",
      date: "Jan 10, 2026",
      readTime: "12 min read",
      category: "Architecture",
      tags: ["Microservices", "Scalability", "Cloud"],
    },
    {
      id: 3,
      title: "React 19 & Next.js 16 Features Every Tech Team Should Adopt",
      excerpt: "Deep dive into server actions, compiler optimization, and streaming SSR for sub-second web apps.",
      author: "Michael Rodriguez",
      date: "Jan 5, 2026",
      readTime: "10 min read",
      category: "Frontend",
      tags: ["React", "JavaScript", "Next.js"],
    },
    {
      id: 4,
      title: "DevOps & SOC2 Security Standards for FinTech Apps",
      excerpt: "Essential automation practices to secure patient data and financial APIs while maintaining CI/CD velocity.",
      author: "David Kim",
      date: "Dec 28, 2025",
      readTime: "11 min read",
      category: "DevOps",
      tags: ["DevOps", "CI/CD", "Security"],
    },
    {
      id: 5,
      title: "Building High-Throughput GraphQL & REST APIs in Node.js",
      excerpt: "Performance optimization techniques to handle 50,000 requests per minute with minimal latency.",
      author: "Emma Wilson",
      date: "Dec 20, 2025",
      readTime: "9 min read",
      category: "Backend",
      tags: ["Node.js", "Security", "API"],
    },
    {
      id: 6,
      title: "60fps Mobile UX: React Native & Flutter Optimization Guide",
      excerpt: "How to avoid thread bottlenecks and reduce app bundle sizes for seamless mobile experiences.",
      author: "Lisa Wang",
      date: "Dec 15, 2025",
      readTime: "7 min read",
      category: "Mobile",
      tags: ["React Native", "Performance", "Mobile"],
    },
  ];

  const categories = ["All", "AI/ML", "Frontend", "Backend", "DevOps", "Mobile", "Architecture"];

  const filteredBlogs = activeCategory === "All"
    ? blogs
    : blogs.filter(b => b.category === activeCategory);

  return (
    <div className="bg-gray-950 min-h-screen text-white pt-28 pb-20">
      <div className="w-11/12 max-w-7xl mx-auto px-4">
        {/* Banner */}
        <div className="max-w-3xl mb-16 text-center sm:text-left">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-cyan-500/10 border border-cyan-500/20 rounded-full mb-4">
            <BookOpen className="w-4 h-4 text-cyan-400" />
            <span className="text-cyan-400 font-semibold tracking-wider text-xs uppercase">
              QuisitiveTech Engineering Blog
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-6">
            Tech Insights & <span className="text-gradient">Engineering Perspectives</span>
          </h1>
          <p className="text-gray-400 text-base sm:text-lg">
            Articles, architecture blueprints, and tutorials written by our engineering team.
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2.5 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all border ${
                activeCategory === category
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white border-transparent shadow-lg shadow-cyan-500/20"
                  : "bg-gray-900 text-gray-400 border-gray-800 hover:text-white hover:border-gray-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBlogs.map((blog) => (
            <div
              key={blog.id}
              className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 backdrop-blur-md hover:border-cyan-500/40 transition-all duration-300 group hover:-translate-y-1 shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold rounded-full">
                    {blog.category}
                  </span>
                  <span className="text-gray-500 text-xs">{blog.date}</span>
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                  {blog.title}
                </h3>
                <p className="text-gray-400 text-xs sm:text-sm mb-6 leading-relaxed">
                  {blog.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-gray-800/80 flex items-center justify-between">
                <div className="flex items-center space-x-2 text-xs text-gray-400">
                  <User className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{blog.author}</span>
                  <span>•</span>
                  <Clock className="w-3.5 h-3.5 text-gray-500" />
                  <span>{blog.readTime}</span>
                </div>

                <Link
                  href="/contact"
                  className="text-xs font-semibold text-cyan-400 group-hover:text-cyan-300 transition-colors flex items-center"
                >
                  <span>Read</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}