import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useProjectDetails } from "./hooks/useProjectDetails";
import StreamDetailComponent from "./components/StreamDetailComponent";
import { getTotalExperts } from "./types/streamDetails";

const ProjectDetails = () => {
    //fetch the id from the url
    const { id } = useParams();
    const {
      fetchProjectDetails,
      setSessionId,
      isFetchingProjectDetails,
      project,
      loading,
      error,
      streamDetails,
    } = useProjectDetails(id!);

    useEffect(() => {
      if (id) {
        setSessionId(id);
        // wait for 5s before fetching project details
        setTimeout(() => {
          console.log("Fetching project details for session ID:", id);
          fetchProjectDetails(id);
        }, 5);
      }
    }, [id]);
    const getAllExpertsCount = () => {
      let total = 0;
      streamDetails?.forEach((stream) => {
          total += getTotalExperts(stream);
      });
      return total;
    }

    
    const navigate = useNavigate();
    


     return (
       <div className="h-full overflow-y-auto bg-[#f8fafc] fade-in-up">
         <div className="max-w-7xl mx-auto p-8 lg:p-10">
           {/* Header */}
           <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
             <div>
               <div className="flex items-center gap-3 mb-2">
                 <h1 className="text-2xl font-bold text-slate-900">
                   Sourcing Results
                 </h1>
                 <span className="px-2.5 py-0.5 rounded-full bg-green-100 text-green-700 text-xs font-bold uppercase tracking-wide border border-green-200">
                   Complete
                 </span>
               </div>
               <p className="text-slate-500">
                 CRM Market Research •{" "}
                 <span className="font-semibold text-slate-900">
                   {getAllExpertsCount()} Experts Identified
                 </span>
               </p>
             </div>
             <div className="flex gap-3">
               <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 hover:border-slate-300 text-sm font-medium shadow-sm transition-all">
                 Export Report
               </button>
               <button
                 onClick={() => navigate("/new-project")}
                 className="px-4 py-2 bg-brand-800 text-white rounded-lg hover:bg-brand-900 text-sm font-medium shadow-md shadow-brand-800/20 transition-all"
               >
                 Refine Search
               </button>
             </div>
           </header>

           <div className="space-y-6">
             {streamDetails?.map((streamDetail) => (
               <StreamDetailComponent
                 key={streamDetail.stream_id}
                 streamDetails={streamDetail}
               />
             ))}
           </div>
         </div>
       </div>
     );
}





export default ProjectDetails;