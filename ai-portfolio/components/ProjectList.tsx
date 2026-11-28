// app/components/ProjectsList.tsx
"use client";
import { useState, useEffect } from "react";
import ProjectCard from "@/components/ProjectCard";
import HeroSkeleton from "@/components/skeletons/HeroSkeleton";
import ProjectCardSkeleton from "@/components/skeletons/ProjectCardSkeleton";
import FeaturedProjectSkeleton from "@/components/skeletons/FeaturedProjectSkeleton";

interface Project {
  id?: string;
  title: string;
  desc: string;
  tech: string[];
  image: string;
  liveUrl: string;
  githubUrl: string;
  createdAt?: string;
}

interface Technology {
  name: string;
  icon: string;
}

interface PipelineNode {
  name: string;
  role: string;
}

interface Highlight {
  icon: string;
  title: string;
  description: string;
}

const pipeline: PipelineNode[] = [
  { name: "contextualize", role: "Rewrites follow-ups into standalone questions" },
  { name: "supervisor", role: "Routes to Q&A or summary, respects search scope" },
  { name: "retriever", role: "Pinecone micro-chunks, namespaced per user" },
  { name: "reranker", role: "Cross-encoder with automatic LLM-scorer fallback" },
  { name: "expander", role: "Fetches parent passages, stitches neighbors" },
  { name: "validator", role: "Strict relevance grading, fails closed" },
  { name: "web_search", role: "Live Tavily fallback, flagged as web-sourced" },
  { name: "generator", role: "Grounded answer, then Self-RAG graders" }
];



const restaurantFlow: string[] = ["User input", "Agent brain", "Tool execution", "HITL pause", "Confirm → DB write"];

const technologies: Technology[] = [
  { name: "LangGraph", icon: "🕸️" },
  { name: "FastAPI", icon: "⚡" },
  { name: "Next.js", icon: "▲" },
  { name: "Pinecone", icon: "🌲" },
  { name: "Supabase", icon: "🗄️" },
  { name: "Tavily", icon: "🌐" },
  { name: "Small-to-Big RAG", icon: "🔍" },
  { name: "Self-RAG", icon: "✅" },
  { name: "HITL Gating", icon: "✋" },
  { name: "SSE Streaming", icon: "📡" },
  { name: "Checkpointing", icon: "♻️" },
  { name: "Docker", icon: "🐳" }
];

function findProject(projects: Project[], keywords: string[]): Project | undefined {
  return projects.find((p) =>
    keywords.some((k) => p.title?.toLowerCase().includes(k))
  );
}

export default function ProjectsList() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function fetchProjects(): Promise<void> {
      try {
        const res = await fetch("/api/projects");
        const data: Project[] = await res.json();
        setProjects(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error fetching projects:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchProjects();
  }, []);

  // Links come from your own /api/projects data when a matching title exists.
  const vidbrain = findProject(projects, ["vidbrain"]);
  const restaurant = findProject(projects, ["restaurant", "ariana", "hospitality"]);

  if (loading) {
    return (
      <div className="relative z-10 w-full">
        <HeroSkeleton />

        <section className="max-w-7xl mx-auto px-4 mb-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <ProjectCardSkeleton key={i} />
            ))}
          </div>
        </section>

        <FeaturedProjectSkeleton />
      </div>
    );
  }

  return (
    <div className="relative z-10 w-full">
      {/* HERO */}
      <section className="fade-in mb-16 px-4">
        <div className="mb-8 flex flex-col items-center">
          <h1 className="text-6xl md:text-7xl font-bold mb-6 text-white text-center drop-shadow-2xl">
            Intelligent <span className="text-yellow-300 glow-text">Systems</span>
          </h1>

          <div className="text-2xl md:text-3xl text-white/95 mb-4 slide-in-left text-center">
            <span className="pulse-slow font-semibold drop-shadow-lg">
              Multi-Agent RAG & Transactional AI Agents
            </span>
          </div>

          <p className="text-xl text-white/85 max-w-3xl mx-auto slide-in-right text-center backdrop-blur-lg bg-black/40 p-6 rounded-2xl border border-white/20 shadow-2xl">
            Production-grade systems built on one rule: never present a guess as a fact. VidBrain
            grades its own evidence before answering, and the Restaurant Agent pauses for human
            approval before touching your database.
          </p>
        </div>
      </section>

      
      {projects.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 mb-16">
          <h2 className="text-3xl font-bold text-white mb-8 text-center drop-shadow-2xl">
            All Projects
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={project.id ?? index}
                className="fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ProjectCard
                  title={project.title}
                  desc={project.desc}
                  tech={project.tech}
                  image={project.image}
                  liveUrl={project.liveUrl}
                  githubUrl={project.githubUrl}
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* STACK */}
      <section className="max-w-6xl mx-auto px-4 mb-16 slide-in-left">
        <div className="bg-white/20 backdrop-blur-lg rounded-2xl p-8 md:p-12 border border-white/20 shadow-2xl">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Agent &amp; Platform Stack</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {technologies.map((tech) => (
              <div
                key={tech.name}
                className="text-center p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-all duration-300 group hover-lift border border-white/10"
              >
                <div className="text-3xl mb-2 group-hover:scale-110 transition-transform duration-300">
                  {tech.icon}
                </div>
                <div className="text-white text-sm font-medium group-hover:text-yellow-300 transition-colors duration-300">
                  {tech.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center fade-in px-4">
        <div className="bg-gradient-to-r from-green-500/30 to-blue-600/30 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-2xl">
          <h2 className="text-3xl font-bold text-white mb-4">
            Want a System Like This on Your Data?
          </h2>
          <p className="text-white/80 mb-6 text-lg max-w-2xl mx-auto">
            Searchable videos and courses with verified citations, or an ordering and reservations
            agent with human approval built in. Tell me your use case and I will recommend the
            right scope.
          </p>
          <a
            href="/contact"
            className="bg-gradient-to-r from-green-500 to-blue-600 text-white px-8 py-4 rounded-full shadow-2xl hover-lift text-lg font-semibold transition-all duration-300 inline-block backdrop-blur-lg border border-white/20 hover:from-green-600 hover:to-blue-700 transform hover:scale-105"
          >
            Start an AI Project
          </a>
        </div>
      </section>

      <style jsx>{`
        .glow-text {
          text-shadow: 0 0 10px rgba(255, 255, 0, 0.5),
            0 0 20px rgba(255, 255, 0, 0.3),
            0 0 30px rgba(255, 255, 0, 0.2);
        }
        .hover-lift:hover {
          transform: translateY(-5px);
        }
        .slide-in-left {
          animation: slideInLeft 0.8s ease-out;
        }
        .slide-in-right {
          animation: slideInRight 0.8s ease-out;
        }
        .fade-in {
          animation: fadeIn 1s ease-out;
        }
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .slide-in-left,
          .slide-in-right,
          .fade-in {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
