import { Project } from "@/types/project";

export const exampleProjects: Project[] = [
  {
    id: "p1",
    title: "Website Redesign",
    category: "Design & UX",
    tech: "React, Tailwind",
    location: "Remote",
    budget: 12000, // ✅ number
    hourlyRate: 80, // ✅ number
    rating: 5,
    organization: "TechCorp Ltd",
    image: "/images/project1.jpg",
    milestones: [
      { title: "Wireframe Completion", progress: 100 },
      { title: "Design Approval", progress: 80 },
      { title: "Frontend Implementation", progress: 50 },
    ],
    consultants: ["Alice Smith", "Bob Johnson"],
    priority: "High",
    deadline: "2025-12-15",
    status: "In Progress",
    milestoneProgress: 70,
  },
  {
    id: "p2",
    title: "Mobile App Development",
    category: "Software Development",
    tech: "React Native, Node.js",
    location: "New York",
    budget: 25000, // ✅ number
    hourlyRate: 100, // ✅ number
    rating: 4,
    organization: "InnovateX",
    image: "/images/project2.jpg",
    milestones: [
      { title: "Requirements Gathering", progress: 100 },
      { title: "API Development", progress: 60 },
      { title: "UI Implementation", progress: 40 },
    ],
    consultants: ["Carol White"],
    priority: "Medium",
    deadline: "2026-01-31",
    status: "In Progress",
    milestoneProgress: 60,
  },
  {
    id: "p3",
    title: "Marketing Campaign Launch",
    category: "Marketing",
    tech: "Google Ads, SEO Tools",
    location: "Remote",
    budget: 8000, // ✅ number
    hourlyRate: 50, // ✅ number
    rating: 5,
    organization: "BrandBoost Inc",
    image: "/images/project3.jpg",
    milestones: [
      { title: "Strategy Approval", progress: 100 },
      { title: "Content Creation", progress: 90 },
      { title: "Campaign Launch", progress: 75 },
    ],
    consultants: ["David Brown", "Ella Green"],
    priority: "High",
    deadline: "2025-11-20",
    status: "In Progress",
    milestoneProgress: 80,
  },
];
