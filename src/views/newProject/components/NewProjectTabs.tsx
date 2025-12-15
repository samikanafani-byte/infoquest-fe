interface NewProjectTabsProps {
    modes: string[];
    currentMode: string;
    onModeChange: (mode: string) => void;
}

const NewProjectTabs: React.FC<NewProjectTabsProps> = ({
  modes,
  currentMode,
  onModeChange,
}) => {
  return (
    // <div className="bg-slate-100 p-1 rounded-lg inline-flex relative">
    //   <div
    //     className={`absolute top-1 left-1 bottom-1 w-[calc(50%-4px)] bg-white rounded shadow-sm transition-all duration-300 ease-out border border-slate-200`}
    //     style={{ left: currentMode === "agent" ? "4px" : "calc(50% + 0px)" }}
    //   ></div>
    //   <button
    //     onClick={() => onModeChange("agent")}
    //     className={`relative px-6 py-1.5 text-sm font-medium z-10 transition-colors duration-200 ${currentMode === "agent" ? "text-slate-900" : "text-slate-500"}`}
    //   >
    //     Agent
    //   </button>
    //   <button
    //     onClick={() => onModeChange("editor")}
    //     className={`relative px-6 py-1.5 text-sm font-medium z-10 transition-colors duration-200 ${mode === "editor" ? "text-slate-900" : "text-slate-500"}`}
    //   >
    //     Editor
    //   </button>
    // </div>

    <div className="bg-slate-100 p-1 rounded-lg inline-flex relative">
      <div
        className={`absolute top-1 left-1 bottom-1 w-[calc(${100 / modes.length}% - 4px)] bg-white rounded shadow-sm transition-all duration-300 ease-out border border-slate-200`}
        style={{
          left: `calc(${modes.indexOf(currentMode) * (100 / modes.length)}% + 4px)`,
        }}
      ></div>
      {modes.map((mode) => (
        <button
          key={mode}
          onClick={() => onModeChange(mode)}
          className={`relative px-6 py-1.5 text-sm font-medium z-10 transition-colors duration-200 ${currentMode === mode ? "bg-brand-600" : "text-slate-500"} ${currentMode === mode ? "text-white" : "text-slate-500"}`}
        >
          {mode}
        </button>
      ))}
    </div>
  );
};
export default NewProjectTabs;