import { useState } from 'react';
import Navbar from './components/Navbar';
import { CATEGORY_MODULES, PC_COMPONENTS } from './data/siskomData';
import DashboardPage from './pages/DashboardPage';
import MateriPage from './pages/MateriPage';
import QuizGamePage from './pages/QuizGamePage';
import SimulationPage from './pages/SimulationPage';

export default function App() {
  const [activeTab, setActiveTab] = useState('beranda');
  const [activeModuleId, setActiveModuleId] = useState(CATEGORY_MODULES[0].id);
  const [xp, setXp] = useState(420);
  const [installedParts, setInstalledParts] = useState([]);

  const totalParts = PC_COMPONENTS.length;
  const progressPercent = Math.round((installedParts.length / totalParts) * 100);

  const handleOpenMateri = (moduleId) => {
    if (moduleId) {
      setActiveModuleId(moduleId);
    }
    setActiveTab('materi');
  };

  const handleEarnXp = (amount) => {
    setXp((prev) => prev + amount);
  };

  const handleInstallPart = (partId) => {
    setInstalledParts((prev) => {
      if (prev.includes(partId)) return prev;
      setXp((curr) => curr + 20);
      return [...prev, partId];
    });
  };

  const handleResetAssembly = () => {
    setInstalledParts([]);
  };

  const handleBootSuccess = () => {
    setXp((prev) => prev + 50);
  };

  return (
    <div className="min-h-screen bg-[#F6F6F9] text-[#18191D]">
      <Navbar
        activeTab={activeTab}
        onSelectTab={(tabId) => setActiveTab(tabId)}
        xp={xp}
        onStartLearning={() => handleOpenMateri(CATEGORY_MODULES[0].id)}
      />

      <main>
        {activeTab === 'beranda' && (
          <DashboardPage
            modules={CATEGORY_MODULES}
            progressPercent={progressPercent}
            installedCount={installedParts.length}
            totalParts={totalParts}
            onOpenModule={(mod) => handleOpenMateri(mod.id)}
            onStartSimulation={() => setActiveTab('simulasi')}
            onStartGame={() => setActiveTab('game')}
          />
        )}

        {activeTab === 'materi' && (
          <MateriPage
            modules={CATEGORY_MODULES}
            activeModuleId={activeModuleId}
            onSelectModule={setActiveModuleId}
            onBack={() => setActiveTab('beranda')}
            onStartSimulation={() => setActiveTab('simulasi')}
            onStartGame={() => setActiveTab('game')}
          />
        )}

        {activeTab === 'simulasi' && (
          <SimulationPage
            installedParts={installedParts}
            onInstallPart={handleInstallPart}
            onResetAssembly={handleResetAssembly}
            onBootSuccess={handleBootSuccess}
            onGoToGame={() => setActiveTab('game')}
          />
        )}

        {activeTab === 'game' && (
          <QuizGamePage
            onBack={() => setActiveTab('beranda')}
            onGoToSimulation={() => setActiveTab('simulasi')}
            onEarnXp={handleEarnXp}
          />
        )}
      </main>
    </div>
  );
}
