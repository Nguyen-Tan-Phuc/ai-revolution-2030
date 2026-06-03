import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import Guide from './pages/Guide.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Policies from './pages/Policies.jsx';
import Statistics from './pages/Statistics.jsx';
import Ending from './pages/Ending.jsx';
import RevolutionAnalysis from './pages/RevolutionAnalysis.jsx';
import SocialDynamics from './pages/SocialDynamics.jsx';

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-black text-white">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.24),transparent_32%),radial-gradient(circle_at_80%_10%,rgba(168,85,247,0.18),transparent_30%),linear-gradient(135deg,#020617_0%,#050816_42%,#000_100%)]" />
      <div className="fixed inset-0 -z-10 opacity-[0.08] cyber-grid" />
      <Navbar />
      <main className="mx-auto w-full max-w-7xl px-4 pb-10 pt-24 sm:px-6 lg:px-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/guide" element={<Guide />} />
          <Route path="/revolution-analysis" element={<RevolutionAnalysis />} />
          <Route path="/social-dynamics" element={<SocialDynamics />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/policies" element={<Policies />} />
          <Route path="/statistics" element={<Statistics />} />
          <Route path="/ending" element={<Ending />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}
