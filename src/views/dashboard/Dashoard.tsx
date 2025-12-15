import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="flex-1 overflow-y-auto p-8 lg:p-10 fade-in-up">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Header */}
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">Welcome back, Talal</h1>
            <p className="text-slate-500">Here's what's happening with your expert sourcing.</p>
          </div>
          <button
            onClick={() => navigate('/new-project')}
            className="px-5 py-2.5 bg-brand-800 hover:bg-brand-900 text-white text-sm font-medium rounded-lg shadow-lg shadow-brand-800/20 transition-all transform hover:-translate-y-0.5 flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
            </svg>
            Start New Project
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatsCard
            icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            }
            badge="+2 this week"
            value="3"
            label="Active Projects"
            bgColor="bg-blue-50"
            textColor="text-blue-600"
          />
          <StatsCard
            icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            }
            badge="Total sourced"
            value="142"
            label="Experts Identified"
            bgColor="bg-purple-50"
            textColor="text-purple-600"
          />
          <StatsCard
            icon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            }
            badge="Upcoming"
            value="8"
            label="Interviews Scheduled"
            bgColor="bg-orange-50"
            textColor="text-orange-600"
          />
        </div>

        {/* Active Projects Table */}
        <div>
          <h2 className="text-lg font-bold text-slate-900 mb-4">Active Projects</h2>
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-50/50 border-b border-slate-200 text-xs uppercase text-slate-500 font-semibold tracking-wider">
                <tr>
                  <th className="px-6 py-4">Project Name</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Progress</th>
                  <th className="px-6 py-4">Last Activity</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <ProjectRow
                  initials="CM"
                  bgColor="bg-blue-100"
                  textColor="text-blue-600"
                  projectName="CRM Market Research"
                  projectSubtitle="Sales & Marketing focus"
                  status="Sourcing Active"
                  statusColor="bg-green-50"
                  statusTextColor="text-green-700"
                  statusDotColor="bg-green-500"
                  progress={65}
                  progressLabel="47 found"
                  lastActivity="2 hours ago"
                  onViewResults={() => navigate('/results')}
                />
                <ProjectRow
                  initials="GI"
                  bgColor="bg-purple-100"
                  textColor="text-purple-600"
                  projectName="GCC Infrastructure"
                  projectSubtitle="Banking Sector"
                  status="Drafting"
                  statusColor="bg-amber-50"
                  statusTextColor="text-amber-700"
                  statusDotColor="bg-amber-500"
                  progress={0}
                  progressLabel="Not started"
                  lastActivity="1 day ago"
                  onViewResults={() => {}}
                />
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatsCard({ icon, badge, value, label, bgColor, textColor }: any) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-soft hover:shadow-md transition-shadow group">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-2 ${bgColor} ${textColor} rounded-lg group-hover:opacity-90 transition-colors`}>{icon}</div>
        <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">{badge}</span>
      </div>
      <div className="text-3xl font-bold text-slate-900 mb-1">{value}</div>
      <div className="text-sm text-slate-500 font-medium">{label}</div>
    </div>
  );
}

function ProjectRow({ initials, bgColor, textColor, projectName, projectSubtitle, status, statusColor, statusTextColor, statusDotColor, progress, progressLabel, lastActivity, onViewResults }: any) {
  return (
    <tr className="hover:bg-slate-50/80 transition-colors cursor-pointer group" onClick={onViewResults}>
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded-lg ${bgColor} ${textColor} flex items-center justify-center font-bold text-xs`}>{initials}</div>
          <div>
            <p className="font-semibold text-slate-900">{projectName}</p>
            <p className="text-xs text-slate-500">{projectSubtitle}</p>
          </div>
        </div>
      </td>
      <td className="px-6 py-4">
        <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full ${statusColor} border ${statusColor}`}>
          <span className={`w-1.5 h-1.5 rounded-full ${statusDotColor}`}></span>
          <span className={`text-xs font-medium ${statusTextColor}`}>{status}</span>
        </div>
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-brand-600 rounded-full" style={{ width: `${progress}%` }}></div>
          </div>
          <span className="text-xs text-slate-500">{progressLabel}</span>
        </div>
      </td>
      <td className="px-6 py-4 text-sm text-slate-500">{lastActivity}</td>
      <td className="px-6 py-4 text-right">
        <span className="text-sm font-medium text-brand-600 group-hover:text-brand-800 transition-colors">View Results →</span>
      </td>
    </tr>
  );
}