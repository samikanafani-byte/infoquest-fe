import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import './index.css';

function App() {
  return (
    <Router>
      <div className="flex h-screen bg-[#f8fafc] text-slate-800 font-sans antialiased overflow-hidden">
        <Sidebar />
        <MainContent />
      </div>
    </Router>
  );
}

function MainContent() {


  return (
    <main className="flex-1 overflow-hidden relative bg-[#f8fafc] flex flex-col">
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/new-project" element={<NewProject />} />
        <Route path="/results" element={<Results />} />
        <Route path="/project/:id" element={<ProjectDetails />} />
        <Route path="*" element={<Dashboard />} />
      </Routes>
    </main>
  );
}

// Lazy import views
import Dashboard from './views/dashboard/Dashoard';
import NewProject from './views/newProject/NewProject';
import Results from './views/results/Results';
import ProjectDetails from './views/projectDetails/ProjectDetails';
export default App;