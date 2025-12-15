import { useState } from "react";
import { getTotalExperts, type StreamDetails } from "../types/streamDetails";
import ExpertCard from "./ExpertCard";

export interface StreamDetailComponentProps {
    streamDetails: StreamDetails
}

const StreamDetailComponent: React.FC<StreamDetailComponentProps> = ({ streamDetails }) => {


    const getTotalExpertsPerCompany = (companyName: string) => {
        return streamDetails.company_expert_map?.get(companyName)?.length || 0;
    }
    const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <div
        className="px-6 py-5 flex items-center justify-between cursor-pointer hover:bg-slate-50/50 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-4 flex-1">
          <div
            className={`w-8 h-8 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center transition-transform duration-300 ${isOpen ? "rotate-90" : ""}`}
          >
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
                d="M9 5l7 7-7 7"
              />
            </svg>
          </div>
          <div>
            {/* <h3 className="text-lg font-bold text-slate-900">
              Sales & Revenue Operations
            </h3>
            <p className="text-sm text-slate-500">
              Focusing on operational efficiency and tooling
            </p> */}
          </div>
        </div>
        <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold">
          {getTotalExperts(streamDetails)} Experts
        </span>
      </div>

      {isOpen && (
        <div className="px-6 pb-6 pt-2 border-t border-slate-100 bg-slate-50/30">
            {Array.from(streamDetails.company_expert_map?.keys() || []).map((companyName) => (  
                <div key={companyName} className="mt-4 space-y-4">
                    <div className="flex items-center gap-3 px-2">
                        <div className="h-px flex-1 bg-slate-200"></div>
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                            {companyName} ({getTotalExpertsPerCompany(companyName)} experts)
                        </span>
                        <div className="h-px flex-1 bg-slate-200"></div>
                    </div>
                    
                    {/* Render ExpertCards for each expert in the company */}
                    {streamDetails.company_expert_map?.get(companyName)?.map((expert) => (
                        <ExpertCard key={expert.expert_id} expert={expert} />
                    ))}
                </div>
            ))} 
          
          {/* <div className="mt-4 space-y-4">
            <div className="flex items-center gap-3 px-2">
              <div className="h-px flex-1 bg-slate-200"></div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Salesforce (8 experts)
              </span>
              <div className="h-px flex-1 bg-slate-200"></div>
            </div>

            
            <ExpertCard
              name="John Smith"
              title="VP of Sales Operations"
              company="Salesforce"
              region="North America"
            />
            <ExpertCard
              name="Maria Chen"
              title="Director of Sales Strategy"
              company="Salesforce"
              region="APAC"
            />
          </div> */}
        </div>
      )}
    </div>
  );
}
export default StreamDetailComponent