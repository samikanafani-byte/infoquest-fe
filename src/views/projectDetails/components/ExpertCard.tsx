import { categoryToLabel, type GenericExpert } from "../../../@types/genericExpert";

interface ExpertCardProps {
  expert: GenericExpert;
}
export const ExpertCard: React.FC<ExpertCardProps> = ({ expert }) => {
  return (
    <div className="expert-card bg-white rounded-xl border border-slate-200 p-5 cursor-pointer group/card relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1 h-full bg-brand-500"></div>
      <div className="flex flex-col md:flex-row gap-6">
        {/* Profile */}
        <div className="flex gap-4 ">
          <div>
            <h4 className="font-bold text-slate-900 text-lg">
              {expert.expert_id}
            </h4>
            <p className="text-brand-700 font-medium text-sm">
              {expert.job_function}
            </p>
            <p className="text-slate-500 text-sm mt-0.5">
              {expert.company_name}
            </p>
          </div>
        </div>

        {/* Experience */}
        <div className="flex-1 border-l border-slate-100 pl-0 md:pl-6">
          <div className="mb-3">
            <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              Why they match
            </h5>
            <p className="text-sm text-slate-600 leading-relaxed">
              {expert.expert_id} {expert.relevance_justification}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="px-2.5 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded-md">
              {categoryToLabel(expert.category)}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col justify-center gap-2 min-w-[140px]">
          <button className="w-full py-2 bg-brand-800 hover:bg-brand-900 text-white text-sm font-medium rounded-lg shadow-sm transition-colors">
            Request
          </button>
          <button className="w-full py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-medium rounded-lg transition-colors">
            Shortlist
          </button>
        </div>
      </div>
    </div>
  );
};
export default ExpertCard;
