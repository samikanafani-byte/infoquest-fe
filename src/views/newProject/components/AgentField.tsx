interface AgentFieldProps {
    onChange: (value: string) => void;
    value: string;
    loading: boolean;
    start: () => void;
}
const AgentField: React.FC<AgentFieldProps> = ({ onChange, value, loading, start }) => {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-6 lg:p-12 fade-in-up">
        <div className="w-full max-w-3xl">
          <div className="text-center mb-10 space-y-3">
            <div className="w-16 h-16 bg-brand-50 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-glow">
              <svg
                className="w-8 h-8 text-brand-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-slate-900">
              Describe your ideal expert
            </h2>
            <p className="text-lg text-slate-500">
              I'll analyze your needs and build a sourcing strategy instantly.
            </p>
          </div>

          <div className="relative group">
            <textarea
              value={value}
              onChange={(e) => onChange(e.target.value)}
              className="w-full h-48 p-6 pr-20 rounded-2xl border border-slate-200 bg-white shadow-card text-lg leading-relaxed text-slate-800 placeholder:text-slate-300 resize-none focus:outline-none focus:ring-2 focus:ring-brand-100 focus:border-brand-500 transition-all"
              placeholder="I'm looking for decision-makers at Tier-1 banks in the GCC who have overseen cloud infrastructure migrations in the last 2 years..."
            ></textarea>

            <div className="absolute bottom-4 right-4">
              <button
                onClick={() => start()}
                disabled={loading}
                className="w-12 h-12 bg-brand-800 hover:bg-brand-900 disabled:opacity-50 text-white rounded-xl shadow-lg shadow-brand-800/30 flex items-center justify-center transition-all transform hover:scale-105"
              >
                {loading ? (
                  <svg
                    className="animate-spin h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                ) : (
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
                      d="M5 12h14M12 5l7 7-7 7"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
}
export default AgentField;