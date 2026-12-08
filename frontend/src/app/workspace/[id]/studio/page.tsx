"use client";

import { use, useState } from "react";
import { FlashcardsTool } from "@/components/studio/FlashcardsTool";
import { QuizTool } from "@/components/studio/QuizTool";
import { StudyGuideTool } from "@/components/studio/StudyGuideTool";
import { ReportTool } from "@/components/studio/ReportTool";
import { PodcastTool } from "@/components/studio/PodcastTool";
import { AgentTool } from "@/components/studio/AgentTool";
import { AgentRunPanel, type AgentDef } from "@/components/studio/AgentRunPanel";
import { CopySlash, HelpCircle, BookOpen, FileSignature, Zap, Search, Library, Scale, FileText, Headphones } from "lucide-react";

const SPECIALISTS: AgentDef[] = [
  { key: "research", title: "Research Agent", subtitle: "Investigates a question across your sources", icon: Search,
    placeholder: "e.g. What do our sources say about transformer scaling limits?", button: "Run research" },
  { key: "literature_review", title: "Literature Review Agent", subtitle: "Themes and gaps, with owner approval first", icon: Library,
    placeholder: "e.g. Review the literature on spaced repetition", button: "Start review" },
  { key: "debate", title: "Debate Agent", subtitle: "Pro/con synthesis and comparison tables", icon: Scale,
    placeholder: "e.g. Is remote learning as effective as classroom learning?", button: "Start debate" },
  { key: "report_builder", title: "Report Builder Agent", subtitle: "Outline approval, then a cited report", icon: FileText,
    placeholder: "e.g. A report on the main findings across our sources", button: "Build report" },
];

type ToolType = "flashcards" | "quiz" | "guide" | "report" | "agent" | string;

export default function StudioPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [activeTool, setActiveTool] = useState<ToolType>("flashcards");


  const tools = [
    { id: "flashcards", label: "Flashcards", icon: CopySlash, desc: "Interactive memory flip-cards" },
    { id: "quiz", label: "Practice Quiz", icon: HelpCircle, desc: "Test your understanding" },
    { id: "guide", label: "Study Guide", icon: BookOpen, desc: "Generate a markdown guide" },
    { id: "report", label: "AI Report Draft", icon: FileSignature, desc: "Exportable markdown report" },
    { id: "podcast", label: "Podcast Studio", icon: Headphones, desc: "Two-voice audio from your sources" },
    { id: "agent", label: "Study Coach Agent", icon: Zap, desc: "Autonomous learning planner" },
    ...SPECIALISTS.map((a) => ({ id: a.key, label: a.title, icon: a.icon, desc: a.subtitle })),
  ];

  const renderTool = () => {
    switch (activeTool) {
      case "flashcards": return <FlashcardsTool workspaceId={id} />;
      case "quiz": return <QuizTool workspaceId={id} />;
      case "guide": return <StudyGuideTool workspaceId={id} />;
      case "report": return <ReportTool workspaceId={id} />;
      case "podcast": return <PodcastTool key={id} workspaceId={id} />;
      case "agent": return <AgentTool workspaceId={id} />;
      default: {
        const specialist = SPECIALISTS.find((a) => a.key === activeTool);
        return specialist ? <AgentRunPanel key={specialist.key} workspaceId={id} agent={specialist} /> : null;
      }
    }
  };

  return (
    <div className="flex flex-col lg:flex-row h-full min-h-0 bg-slate-950 overflow-hidden">
      {/* Tool picker: a side column on desktop, a swipeable row above the tool on narrower screens */}
      <div className="w-full lg:w-80 bg-slate-900 border-b lg:border-b-0 lg:border-r border-slate-800/60 flex flex-col shrink-0 lg:h-full z-10 shadow-xl lg:overflow-y-auto">
        <div className="px-4 py-3 lg:p-6 border-b border-slate-800/60 bg-slate-900/50 lg:sticky lg:top-0 backdrop-blur-md">
          <h1 className="text-xl font-serif font-semibold text-slate-50 tracking-tight">Agent Studio</h1>
          <p className="hidden lg:block text-slate-400 mt-1 text-sm">Deploy tools to your workspace sources.</p>
        </div>
        
        <div className="flex gap-2 overflow-x-auto p-3 lg:block lg:space-y-2 lg:overflow-x-visible lg:p-4">
          {tools.map(tool => {
            const Icon = tool.icon;
            const isActive = activeTool === tool.id;
            return (
              <button
                key={tool.id}
                onClick={() => setActiveTool(tool.id as ToolType)}
                className={`shrink-0 lg:w-full flex items-center lg:items-start text-left gap-3 lg:gap-4 p-2.5 lg:p-4 rounded-2xl transition-all group ${
                  isActive 
                    ? "bg-indigo-600/10 border border-indigo-500/30 ring-1 ring-indigo-500/20" 
                    : "bg-slate-800/20 border border-transparent hover:bg-slate-800/50 hover:border-slate-700/50"
                }`}
              >
                <div className={`lg:mt-0.5 w-8 h-8 lg:w-10 lg:h-10 rounded-xl flex items-center justify-center shrink-0 border transition-colors ${
                  isActive 
                    ? "bg-indigo-500 text-white border-indigo-400/50 shadow-md shadow-indigo-500/20" 
                    : "bg-slate-800 text-slate-400 border-slate-700 group-hover:text-indigo-400 group-hover:border-indigo-500/30"
                }`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className={`font-semibold whitespace-nowrap lg:whitespace-normal text-sm lg:text-base ${isActive ? "text-indigo-300" : "text-slate-200 group-hover:text-indigo-300 transition-colors"}`}>
                    {tool.label}
                  </h3>
                  <p className="hidden lg:block text-xs text-slate-500 mt-1">{tool.desc}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Studio Area */}
      <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-900/10 via-slate-950 to-slate-950 pointer-events-none" />
        <div className="max-w-5xl mx-auto p-4 md:p-8 relative z-10">
          {renderTool()}
        </div>
      </div>
    </div>
  );
}
