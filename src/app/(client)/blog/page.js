

export default function BlogsPage() {
  const blogs = [
    {
      title: "The Future of AI in Software Development",
      excerpt: "Exploring how artificial intelligence is transforming the software development lifecycle.",
      author: "Alex Morgan",
      date: "Jan 15, 2024",
      readTime: "8 min read",
      category: "AI/ML",
      tags: ["Artificial Intelligence", "Development", "Future Tech"],
    },
    {
      title: "Best Practices for Microservices Architecture",
      excerpt: "Learn how to design and implement scalable microservices for modern applications.",
      author: "Sarah Chen",
      date: "Jan 10, 2024",
      readTime: "12 min read",
      category: "Architecture",
      tags: ["Microservices", "Scalability", "Cloud"],
    },
    {
      title: "React 18 Features You Should Know",
      excerpt: "A comprehensive guide to the latest features in React 18 and how to use them.",
      author: "Michael Rodriguez",
      date: "Jan 5, 2024",
      readTime: "10 min read",
      category: "Frontend",
      tags: ["React", "JavaScript", "Web Development"],
    },
    {
      title: "DevOps Best Practices for 2024",
      excerpt: "Essential DevOps practices to improve your development workflow and deployment process.",
      author: "David Kim",
      date: "Dec 28, 2023",
      readTime: "11 min read",
      category: "DevOps",
      tags: ["DevOps", "CI/CD", "Automation"],
    },
    {
      title: "Building Secure APIs in Node.js",
      excerpt: "Security best practices for building and deploying secure RESTful APIs.",
      author: "Emma Wilson",
      date: "Dec 20, 2023",
      readTime: "9 min read",
      category: "Backend",
      tags: ["Node.js", "Security", "API"],
    },
    {
      title: "Mobile App Performance Optimization",
      excerpt: "Techniques to improve the performance and user experience of mobile applications.",
      author: "Lisa Wang",
      date: "Dec 15, 2023",
      readTime: "7 min read",
      category: "Mobile",
      tags: ["React Native", "Performance", "Mobile"],
    },
  ];

  const categories = ["All", "AI/ML", "Frontend", "Backend", "DevOps", "Mobile", "Architecture", "Security"];

  return (
    <div>
      <section className="pt-32 pb-20">
        <div className="w-11/12 mx-auto">
          <div className="max-w-3xl mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Our Blog</h1>
            <p className="text-xl text-gray-300">
              Insights, tutorials, and updates from our team on the latest in technology 
              and software development.
            </p>
          </div>

          {/* Categories */}
          <div className="flex flex-wrap gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                className={`px-4 py-2 rounded-full transition-colors ${
                  category === "All"
                    ? "bg-cyan-600 text-white"
                    : "bg-gray-800 text-gray-300 hover:bg-gray-700"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Blog Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog, index) => (
              <div key={index} className="bg-gray-900/50 backdrop-blur-sm rounded-xl overflow-hidden hover:transform hover:-translate-y-2 transition-all duration-300">
                <div className="p-6">
                  <div className="flex justify-between items-center mb-4">
                    <span className="px-3 py-1 bg-cyan-900/30 text-cyan-400 text-sm rounded-full">
                      {blog.category}
                    </span>
                    <span className="text-gray-400 text-sm">{blog.date}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-3">{blog.title}</h3>
                  <p className="text-gray-400 mb-6">{blog.excerpt}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-gray-700 rounded-full mr-3"></div>
                      <div>
                        <p className="text-white text-sm">{blog.author}</p>
                        <p className="text-gray-400 text-xs">{blog.readTime}</p>
                      </div>
                    </div>
                    <a href="#" className="text-cyan-400 hover:text-cyan-300 text-sm font-medium">
                      Read more →
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}