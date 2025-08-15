import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Phone, ArrowRight, ExternalLink, Code2, Rocket, BrainCircuit, Sparkles } from "lucide-react";
import { Button } from "./components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "./components/ui/card";

// Smooth scroll helper
const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12 }
  }
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80 } }
};

const GradientOrb = ({ className }) => (
  <div className={`absolute blur-3xl opacity-35 pointer-events-none ${className}`} />
);

const projects = [
  {
    title: "Interactive Text Summarizer with Generative AI",
    subtitle: "Streamlit • Python • LLM",
    description:
      "End-to-end app using a Large Language Model to produce concise, human-like summaries. Built Python logic for model interaction and deployed a clean Streamlit UI to make advanced AI accessible.",
    link: "https://text-summarizer-app-by-sameer.streamlit.app/",
    cta: "Live Demo",
    icon: <Code2 className="h-5 w-5" />,
    tags: ["LLM", "GenAI", "Python", "Streamlit"]
  },
  {
    title: "Interactive Neural Style Transfer",
    subtitle: "Fast NST • ONNX • Streamlit",
    description:
      "Merges a content image with an artistic style using Fast Neural Style Transfer and pre-trained ONNX models for near-instant results—single, rapid inference for stunning outputs.",
    link: "https://artifyai-arts.streamlit.app/",
    cta: "Try ArtifyAI",
    icon: <Sparkles className="h-5 w-5" />,
    tags: ["Computer Vision", "ONNX", "Deep Learning"]
  },
  {
    title: "Satellite Image Classifier",
    subtitle: "PyTorch • Flask • Web App",
    description:
      "CNN-based classifier that categorizes satellite imagery. Built the model pipeline in PyTorch and served predictions via a Flask backend with a responsive front end.",
    link: null, // intentionally hidden
    cta: null,
    icon: <Rocket className="h-5 w-5" />,
    tags: ["PyTorch", "Flask", "CNN", "MLOps"]
  }
];

const skills = [
  "Java", "Python", "JavaScript", "React", "Flask", "JDBC", "MySQL",
  "Linux", "AWS", "NumPy", "Pandas", "scikit-learn", "Matplotlib", "NLP", "GenAI", "LLM"
];

export default function Portfolio() {
  return (
    <div className="relative min-h-screen w-full bg-neutral-950 text-neutral-100 overflow-x-hidden">
      {/* Animated gradient orbs */}
      <GradientOrb className="-top-40 -left-32 h-72 w-72 rounded-full bg-fuchsia-500/30" />
      <GradientOrb className="top-1/3 -right-24 h-72 w-72 rounded-full bg-indigo-500/30" />
      <GradientOrb className="bottom-0 left-1/2 -translate-x-1/2 h-80 w-80 rounded-full bg-cyan-500/25" />

      {/* Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-neutral-900/40">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="size-8 rounded-xl bg-gradient-to-br from-fuchsia-500 via-indigo-500 to-cyan-500" />
            <span className="font-semibold tracking-tight">Mohammad Sameer</span>
          </div>
          <nav className="hidden gap-6 md:flex">
            {[{ id: "about", label: "About" }, { id: "skills", label: "Skills" }, { id: "projects", label: "Projects" }, { id: "contact", label: "Contact" }]
              .map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToId(link.id)}
                  className="text-sm text-neutral-300 hover:text-white transition-colors"
                >
                  {link.label}
                </button>
              ))}
          </nav>
          <div className="flex items-center gap-2">
            <Button onClick={() => scrollToId("contact")} className="rounded-2xl">
              Hire Me <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", stiffness: 70 }}>
          <div className="inline-flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-900/60 px-3 py-1 text-xs text-neutral-300">
            <BrainCircuit className="h-4 w-4" />
            Exploring & constantly learning AI
          </div>
          <h1 className="mt-4 text-4xl font-bold leading-tight md:text-6xl">
            Building AI-powered experiences
            <span className="block bg-gradient-to-r from-fuchsia-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              that solve real problems.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-neutral-300">
            Aspiring AI Engineer focused on GenAI, NLP, and practical ML. I love turning ideas into polished, interactive products.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button onClick={() => scrollToId("projects")} className="rounded-2xl">View Projects</Button>
            <a href="https://github.com/Sameerabd386" target="_blank" rel="noreferrer"
               className="inline-flex items-center gap-2 rounded-2xl border border-neutral-800 px-4 py-2 text-sm hover:bg-neutral-900">
              <Github className="h-4 w-4" /> GitHub
            </a>
            <a href="https://www.linkedin.com/in/mohammad-sameerzr" target="_blank" rel="noreferrer"
               className="inline-flex items-center gap-2 rounded-2xl border border-neutral-800 px-4 py-2 text-sm hover:bg-neutral-900">
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
          </div>
        </motion.div>

        {/* Hero Image */}
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring" }} className="relative">
          <div className="relative aspect-square w-full overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-900 shadow-2xl">
            {/* Animated rings */}
            <div className="absolute inset-0">
              <div className="absolute left-1/2 top-1/2 size-[160%] -translate-x-1/2 -translate-y-1/2 animate-[spin_18s_linear_infinite] rounded-full border border-fuchsia-500/20" />
              <div className="absolute left-1/2 top-1/2 size-[120%] -translate-x-1/2 -translate-y-1/2 animate-[spin_30s_linear_infinite] rounded-full border border-indigo-500/20" />
              <div className="absolute left-1/2 top-1/2 size-[80%] -translate-x-1/2 -translate-y-1/2 animate-[spin_42s_linear_infinite] rounded-full border border-cyan-500/20" />
            </div>
            <div className="relative z-10 flex h-full flex-col items-center justify-center gap-3 text-center">
              <div className="rounded-full bg-gradient-to-br from-fuchsia-500 via-indigo-500 to-cyan-500 p-[2px]">
                <div className="rounded-full bg-neutral-950 p-3">
                  <BrainCircuit className="h-10 w-10" />
                </div>
              </div>
              <h2 className="text-xl font-semibold">Mohammad Sameer</h2>
              <p className="text-sm text-neutral-300">Software Engineer • AI Enthusiast</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* About */}
      {/* (Rest of your code unchanged, just imports fixed) */}
    </div>
  );
}
