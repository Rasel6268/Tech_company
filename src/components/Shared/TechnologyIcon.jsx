import React from "react";
// Use only common icons that are available
import { 
  FaReact, FaNodeJs, FaPython, FaAws, FaDocker, FaFigma, 
  FaGitAlt, FaAndroid, FaApple, FaJava, FaHtml5,
  FaCss3Alt, FaJs, FaPhp, FaBootstrap, FaGithub,
  FaDatabase
} from "react-icons/fa";

// For SimpleIcons, use the common ones
import { 
  SiNextdotjs, SiTypescript, SiDjango, SiPostgresql, 
  SiMongodb, SiRedis, SiFirebase, SiKubernetes,
  SiTailwindcss, SiRedux, SiMysql, SiGraphql,
  SiVercel, SiNetlify, SiDigitalocean
} from "react-icons/si";

const TechnologyIcon = ({ 
  type, 
  size = "md", 
  showLabel = false,
  className = "",
  tooltipPosition = "top"
}) => {
  // Size classes
  const sizeClasses = {
    xs: "w-4 h-4",
    sm: "w-6 h-6",
    md: "w-8 h-8",
    lg: "w-10 h-10",
    xl: "w-12 h-12"
  };

  // Technology mapping with fallbacks
  const technologies = {
    // Frontend
    "react": { 
      icon: <FaReact />, 
      label: "React",
      color: "text-cyan-400"
    },
    "nextjs": { 
      icon: <SiNextdotjs />, 
      label: "Next.js",
      color: "text-white"
    },
    "typescript": { 
      icon: <SiTypescript />, 
      label: "TypeScript",
      color: "text-blue-600"
    },
    "javascript": { 
      icon: <FaJs />, 
      label: "JavaScript",
      color: "text-yellow-400"
    },
    "html": { 
      icon: <FaHtml5 />, 
      label: "HTML5",
      color: "text-orange-500"
    },
    "css": { 
      icon: <FaCss3Alt />, 
      label: "CSS3",
      color: "text-blue-500"
    },
    "tailwind": { 
      icon: <SiTailwindcss />, 
      label: "Tailwind CSS",
      color: "text-cyan-500"
    },
    "bootstrap": { 
      icon: <FaBootstrap />, 
      label: "Bootstrap",
      color: "text-purple-600"
    },
    
    // Backend
    "nodejs": { 
      icon: <FaNodeJs />, 
      label: "Node.js",
      color: "text-green-600"
    },
    "python": { 
      icon: <FaPython />, 
      label: "Python",
      color: "text-yellow-500"
    },
    "django": { 
      icon: <SiDjango />, 
      label: "Django",
      color: "text-green-700"
    },
    "java": { 
      icon: <FaJava />, 
      label: "Java",
      color: "text-red-600"
    },
    "php": { 
      icon: <FaPhp />, 
      label: "PHP",
      color: "text-purple-700"
    },
    
    // Databases
    "postgresql": { 
      icon: <SiPostgresql />, 
      label: "PostgreSQL",
      color: "text-blue-700"
    },
    "mongodb": { 
      icon: <SiMongodb />, 
      label: "MongoDB",
      color: "text-green-600"
    },
    "mysql": { 
      icon: <SiMysql />, 
      label: "MySQL",
      color: "text-blue-500"
    },
    "redis": { 
      icon: <SiRedis />, 
      label: "Redis",
      color: "text-red-600"
    },
    "firebase": { 
      icon: <SiFirebase />, 
      label: "Firebase",
      color: "text-yellow-500"
    },
    
    // Cloud & DevOps
    "aws": { 
      icon: <FaAws />, 
      label: "AWS",
      color: "text-orange-400"
    },
    "docker": { 
      icon: <FaDocker />, 
      label: "Docker",
      color: "text-blue-500"
    },
    "kubernetes": { 
      icon: <SiKubernetes />, 
      label: "Kubernetes",
      color: "text-blue-600"
    },
    "vercel": { 
      icon: <SiVercel />, 
      label: "Vercel",
      color: "text-white"
    },
    "netlify": { 
      icon: <SiNetlify />, 
      label: "Netlify",
      color: "text-teal-500"
    },
    "digitalocean": { 
      icon: <SiDigitalocean />, 
      label: "DigitalOcean",
      color: "text-blue-400"
    },
    
    // Mobile
    "android": { 
      icon: <FaAndroid />, 
      label: "Android",
      color: "text-green-500"
    },
    "ios": { 
      icon: <FaApple />, 
      label: "iOS",
      color: "text-gray-700"
    },
    
    // Design & Tools
    "figma": { 
      icon: <FaFigma />, 
      label: "Figma",
      color: "text-pink-500"
    },
    "git": { 
      icon: <FaGitAlt />, 
      label: "Git",
      color: "text-orange-600"
    },
    "github": { 
      icon: <FaGithub />, 
      label: "GitHub",
      color: "text-gray-300"
    },
    
    // Other
    "graphql": { 
      icon: <SiGraphql />, 
      label: "GraphQL",
      color: "text-pink-600"
    },
    "redux": { 
      icon: <SiRedux />, 
      label: "Redux",
      color: "text-purple-500"
    }
  };

  const tech = technologies[type.toLowerCase()];
  
  if (!tech) {
    // Fallback for unknown technologies
    return (
      <div className={`inline-flex flex-col items-center ${className}`}>
        <div className={`${sizeClasses[size]} bg-gray-700 rounded-lg flex items-center justify-center`}>
          <FaDatabase className={`${sizeClasses[size]} text-gray-400`} />
        </div>
        {showLabel && (
          <span className="mt-1 text-xs text-gray-400 font-medium">{type}</span>
        )}
      </div>
    );
  }

  const IconComponent = () => React.cloneElement(tech.icon, {
    className: `${sizeClasses[size]} ${tech.color}`
  });

  return (
    <div className={`relative group inline-flex flex-col items-center ${className}`}>
      <div className="relative cursor-help">
        <IconComponent />
        <div className="absolute inset-0 bg-gradient-to-br from-transparent to-white/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
      </div>
      
      {showLabel && (
        <span className="mt-1 text-xs text-gray-300 font-medium">{tech.label}</span>
      )}
    </div>
  );
};

export default TechnologyIcon;