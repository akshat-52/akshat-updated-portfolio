export interface Role {
  title: string;
  startDate: string;
  endDate: string | null;
  description: string;
  type: string; // e.g., "Full-time", "Internship", "Contract"
  workMode: string; // e.g., "Hybrid", "On-site", "Remote"
}

export interface Experience {
  id: string;
  company: string;
  location: string;
  roles: Role[];
  skills: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  description?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
  featured: boolean;
}

export interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'database' | 'tools' | 'other';
  proficiency: number; // 1-5 scale
}

export interface ProfileData {
  name: string;
  title: string;
  location: string;
  email: string;
  phone?: string;
  linkedinUrl: string;
  githubUrl?: string;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: Skill[];
  projects: Project[];
}

// Static profile data for Akshat Kumar
export const profileData: ProfileData = {
  name: "Akshat Kumar",
  title: "Associate Software Engineer",
  location: "Bangalore, India",
  email: "akshatsatyam52@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/akshat-kumar-3221ab203/",
  githubUrl: "https://github.com/akshat-52",
  summary: "Passionate software engineer with expertise in modern web technologies and a strong focus on creating efficient, scalable solutions. Experienced in full-stack development with a keen interest in emerging technologies and best practices.",
  
  experience: [
    {
      id: "1",
      company: "Resmed India",
      location: "Bengaluru, Karnataka, India",
      roles: [
        {
          title: "Associate Software Engineer",
          startDate: "2025-06-01",
          endDate: null,
          description: "Full-time Associate Software Engineer working on innovative healthcare technology solutions. Developing and maintaining software systems that improve patient care and operational efficiency.",
          type: "Full-time",
          workMode: "Hybrid"
        },
        {
          title: "Software Engineering Intern",
          startDate: "2024-07-01",
          endDate: "2025-06-01",
          description: "Software Engineering Internship focused on learning and contributing to healthcare technology solutions. Gained hands-on experience in software development, working with experienced engineers and contributing to real-world projects.",
          type: "Internship",
          workMode: "On-site"
        }
      ],
      skills: ["React", "TypeScript", "Node.js", "Healthcare Technology", "Software Development", "Team Collaboration", "Problem Solving"]
    }
  ],
  
  education: [
    {
      id: "1",
      institution: "VIT University, Vellore",
      degree: "Master's Degree",
      field: "Software Engineering",
      startDate: "2020-09-01",
      endDate: "2025-06-01",
      description: "Focused on advanced software engineering principles, algorithms, system design, and modern development practices. Comprehensive study of software architecture, project management, and emerging technologies."
    }
  ],
  
  skills: [
    // Frontend
    { name: "React", category: "frontend", proficiency: 5 },
    { name: "TypeScript", category: "frontend", proficiency: 4 },
    { name: "JavaScript", category: "frontend", proficiency: 5 },
    { name: "HTML5", category: "frontend", proficiency: 5 },
    { name: "CSS3", category: "frontend", proficiency: 4 },
    { name: "Tailwind CSS", category: "frontend", proficiency: 4 },
    
    // Backend
    { name: "Node.js", category: "backend", proficiency: 4 },
    { name: "Express.js", category: "backend", proficiency: 4 },
    { name: "Python", category: "backend", proficiency: 3 },
    
    // Database
    { name: "PostgreSQL", category: "database", proficiency: 3 },
    { name: "MongoDB", category: "database", proficiency: 3 },
    
    // Tools
    { name: "Git", category: "tools", proficiency: 4 },
    { name: "Docker", category: "tools", proficiency: 3 },
    { name: "VS Code", category: "tools", proficiency: 5 },
    { name: "Figma", category: "tools", proficiency: 3 }
  ],
  
  projects: [
    {
      id: "1",
      title: "Portfolio Website",
      description: "A modern, responsive portfolio website built with React, TypeScript, and Framer Motion. Features dark/light mode, smooth animations, and LinkedIn integration.",
      technologies: ["React", "TypeScript", "Framer Motion", "Vite", "CSS3"],
      githubUrl: "https://github.com/akshat-kumar/portfolio",
      liveUrl: "https://akshat-kumar-portfolio.vercel.app",
      featured: true
    },
    {
      id: "2",
      title: "Healthcare Management System",
      description: "A comprehensive healthcare management solution for patient records, appointments, and medical history tracking.",
      technologies: ["React", "Node.js", "PostgreSQL", "Express.js"],
      featured: true
    }
    // Additional projects can be added here
  ]
};
