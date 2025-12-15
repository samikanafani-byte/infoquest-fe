
import { useNavigate } from "react-router-dom";
import NewProjectTabs from "./components/NewProjectTabs";
import AgentField from "./components/AgentField";
import { useNewProject } from "./hooks/useNewProject";
import { useEffect, useState } from "react";

export default function NewProject() {
  const navigate = useNavigate();
  const {
    startNewProject,
    loading,
    setMode,
    setContent,
    selectedMode,
    content,
    projectResponse
  } = useNewProject();
  
  useEffect(() => {
    if (projectResponse) {
      navigate("/project/" + projectResponse.session_id);
    }
  }, [projectResponse, navigate]);

  return (
    <div className="h-full flex flex-col bg-[#f8fafc]">
      {/* Top Bar */}
      <div className="h-16 border-b border-slate-200 bg-white px-8 flex justify-between items-center flex-shrink-0 z-10">
        <h2 className="text-lg font-bold text-slate-900">New Project Setup</h2>
        <NewProjectTabs
          modes={["Agent", "Editor"]}
          currentMode={selectedMode}
          onModeChange={(newMode) => setMode(newMode)}
        />
      </div>

      <div className="flex-1 overflow-hidden relative">
        {selectedMode === "Agent" && (
          <AgentField
            value={content ?? ""}
            onChange={(value) => setContent(value)}
            loading={loading}
            start={startNewProject}
          />
        )}

        {/* EDITOR MODE */}
        {selectedMode === "Editor" && (
          <EditorMode onLaunch={() => navigate("/results")} />
        )}
      </div>
    </div>
  );
}

function EditorMode({ onLaunch }: { onLaunch: () => void }) {
  return (
    <div className="w-full h-full overflow-y-auto p-8 fade-in-up">
      <div className="max-w-6xl mx-auto">
        {/* Project Title Input */}
        <div className="mb-8 max-w-3xl">
          <label className="block text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Project Title
          </label>
          <input
            type="text"
            className="w-full px-4 py-3 text-xl font-semibold text-slate-900 placeholder:text-slate-300 border-b-2 border-slate-200 focus:border-brand-600 focus:outline-none bg-transparent transition-colors"
            placeholder="e.g. Cloud Infrastructure Strategy for GCC Banks"
            defaultValue="CRM Market Research"
          />
        </div>

        <div className="grid grid-cols-12 gap-8">
          {/* Main Form */}
          <div className="col-span-12 lg:col-span-8 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">
                Sourcing Perspectives
              </h3>
              <button className="text-sm font-semibold text-brand-600 hover:text-brand-800 flex items-center gap-1 transition-colors">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 4v16m8-8H4"
                  />
                </svg>
                Add Perspective
              </button>
            </div>

            {/* Perspective Card */}
            <PerspectiveCard />

            <button className="w-full py-3 border-2 border-dashed border-slate-200 rounded-xl text-slate-500 font-medium hover:border-brand-300 hover:text-brand-600 hover:bg-brand-50/30 transition-all flex items-center justify-center gap-2">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 4v16m8-8H4"
                />
              </svg>
              Add Another Perspective
            </button>

            <div className="pt-4 border-t border-slate-100 mt-8">
              <button
                onClick={onLaunch}
                className="w-full sm:w-auto px-8 py-3 bg-brand-800 text-white rounded-xl font-semibold shadow-lg shadow-brand-800/20 hover:bg-brand-900 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
              >
                <span>Launch Sourcing</span>
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Sidebar: Project Brief */}
          <div className="col-span-12 lg:col-span-4">
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-1 sticky top-6">
              <div className="p-5 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">Project Brief</h3>
                    <p className="text-xs text-slate-500">
                      Global context for the agent
                    </p>
                  </div>
                </div>
              </div>
              <textarea
                className="w-full h-80 p-5 text-sm text-slate-600 leading-relaxed resize-none focus:outline-none border-none rounded-b-xl scrollbar-thin"
                placeholder="Describe the overall project context here..."
                defaultValue={`The client is seeking to understand cloud infrastructure strategies at Tier-1 banks in the GCC region.

Key focus areas:
• Decision-making process for cloud migration
• Vendor selection criteria
• Regulatory challenges in GCC

The ideal experts should have led large-scale digital transformation projects within the last 3 years.`}
              ></textarea>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PerspectiveCard() {
  const [isOpen, setIsOpen] = useState(true);
  const [title, setTitle] = useState("Bank Executives");

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden transition-all duration-200">
      {/* Header */}
      <div
        className="bg-slate-50/50 px-6 py-4 border-b border-slate-100 flex justify-between items-center cursor-pointer hover:bg-slate-100/50 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-3">
          <button
            className="w-6 h-6 rounded hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-transform duration-200"
            style={{ transform: isOpen ? "rotate(0deg)" : "rotate(-90deg)" }}
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
          <span className="font-semibold text-slate-700">
            Perspective 1: {title}
          </span>
        </div>
        <button
          className="text-xs font-medium text-red-500 hover:text-red-700 px-2 py-1 rounded hover:bg-red-50 transition-colors"
          onClick={(e) => e.stopPropagation()}
        >
          Remove
        </button>
      </div>

      {/* Body */}
      {isOpen && (
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="col-span-2">
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              Perspective Title
            </label>
            <input
              type="text"
              className="w-full p-3 border border-slate-200 rounded-lg text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors font-medium text-slate-700"
              placeholder="e.g. Heads of Cloud Infrastructure"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="col-span-2">
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              Description / Angle
            </label>
            <textarea
              className="w-full p-3 border border-slate-200 rounded-lg text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors placeholder:text-slate-400"
              rows={2}
              placeholder="Briefly describe the angle or specific insight needed from this group..."
            ></textarea>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              Target Companies
            </label>
            <input
              type="text"
              className="w-full p-3 border border-slate-200 rounded-lg text-sm focus:border-brand-500"
              placeholder="e.g. ENBD, FAB, ADCB"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              Geographies
            </label>
            <input
              type="text"
              className="w-full p-3 border border-slate-200 rounded-lg text-sm focus:border-brand-500"
              placeholder="e.g. UAE, Saudi Arabia, Qatar"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              Job Titles
            </label>
            <input
              type="text"
              className="w-full p-3 border border-slate-200 rounded-lg text-sm focus:border-brand-500"
              placeholder="e.g. CTO, CIO, VP Infrastructure"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              Keywords / Skills
            </label>
            <input
              type="text"
              className="w-full p-3 border border-slate-200 rounded-lg text-sm focus:border-brand-500"
              placeholder="e.g. Cloud Migration, AWS, Azure"
            />
          </div>
        </div>
      )}
    </div>
  );
}
