import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Results() {
  const navigate = useNavigate();

  return (
    <div className="h-full overflow-y-auto bg-[#f8fafc] fade-in-up">
      <div className="max-w-7xl mx-auto p-8 lg:p-10">
        {/* Header */}
        <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl font-bold text-slate-900">Sourcing Results</h1>
              <span className="px-2.5 py-0.5 rounded-full bg-green-100 text-green-700 text-xs font-bold uppercase tracking-wide border border-green-200">Complete</span>
            </div>
            <p className="text-slate-500">
              CRM Market Research • <span className="font-semibold text-slate-900">47 Experts Identified</span>
            </p>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 hover:border-slate-300 text-sm font-medium shadow-sm transition-all">Export Report</button>
            <button onClick={() => navigate('/new-project')} className="px-4 py-2 bg-brand-800 text-white rounded-lg hover:bg-brand-900 text-sm font-medium shadow-md shadow-brand-800/20 transition-all">
              Refine Search
            </button>
          </div>
        </header>

        <div className="space-y-6">
          {/* Perspective Accordion */}
          <PerspectiveAccordion />

          {/* Perspective 2 (Collapsed) */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden opacity-75 hover:opacity-100 transition-opacity">
            <details className="group">
              <summary className="px-6 py-5 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors select-none list-none">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-500 group-hover:bg-brand-50 group-hover:text-brand-600 flex items-center justify-center transition-all duration-300 group-open:rotate-90">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Marketing & Customer Acquisition</h3>
                    <p className="text-sm text-slate-500">HubSpot and similar ecosystems</p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold">15 Experts</span>
              </summary>
            </details>
          </div>
        </div>
      </div>
    </div>
  );
}

function PerspectiveAccordion() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <div
        className="px-6 py-5 flex items-center justify-between cursor-pointer hover:bg-slate-50/50 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-4 flex-1">
          <div className={`w-8 h-8 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center transition-transform duration-300 ${isOpen ? 'rotate-90' : ''}`}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">Sales & Revenue Operations</h3>
            <p className="text-sm text-slate-500">Focusing on operational efficiency and tooling</p>
          </div>
        </div>
        <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold">18 Experts</span>
      </div>

      {isOpen && (
        <div className="px-6 pb-6 pt-2 border-t border-slate-100 bg-slate-50/30">
          {/* Company Group */}
          <div className="mt-4 space-y-4">
            <div className="flex items-center gap-3 px-2">
              <div className="h-px flex-1 bg-slate-200"></div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Salesforce (8 experts)</span>
              <div className="h-px flex-1 bg-slate-200"></div>
            </div>

            {/* Expert Cards */}
            <ExpertCard name="John Smith" title="VP of Sales Operations" company="Salesforce" region="North America" />
            <ExpertCard name="Maria Chen" title="Director of Sales Strategy" company="Salesforce" region="APAC" />
          </div>
        </div>
      )}
    </div>
  );
}

function ExpertCard({ name, title, company, region }: any) {
  return (
    <div className="expert-card bg-white rounded-xl border border-slate-200 p-5 cursor-pointer group/card relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1 h-full bg-brand-500"></div>
      <div className="flex flex-col md:flex-row gap-6">
        {/* Profile */}
        <div className="flex gap-4 min-w-[280px]">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 flex-shrink-0"></div>
          <div>
            <h4 className="font-bold text-slate-900 text-lg">{name}</h4>
            <p className="text-brand-700 font-medium text-sm">{title}</p>
            <p className="text-slate-500 text-sm mt-0.5">
              {company} • {region}
            </p>
          </div>
        </div>

        {/* Experience */}
        <div className="flex-1 border-l border-slate-100 pl-0 md:pl-6">
          <div className="mb-3">
            <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Why they match</h5>
            <p className="text-sm text-slate-600 leading-relaxed">
              {name} directly manages the exact scope (Sales Ops) at a target company. Their experience with{' '}
              <span className="bg-yellow-100 text-yellow-800 px-1 rounded font-medium">AI-powered forecasting</span> aligns perfectly with your interest in AI
              integration.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="px-2.5 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded-md">CRM Strategy</span>
            <span className="px-2.5 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded-md">Revenue Ops</span>
            <span className="px-2.5 py-1 bg-blue-50 text-brand-700 text-xs font-medium rounded-md border border-blue-100">AI Integration</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col justify-center gap-2 min-w-[140px]">
          <button className="w-full py-2 bg-brand-800 hover:bg-brand-900 text-white text-sm font-medium rounded-lg shadow-sm transition-colors">Request</button>
          <button className="w-full py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-medium rounded-lg transition-colors">Shortlist</button>
        </div>
      </div>
    </div>
  );
}