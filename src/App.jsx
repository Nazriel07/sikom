import { useState } from 'react';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import { CATEGORY_MODULES, PC_COMPONENTS } from './data/siskomData';
import DashboardPage from './pages/DashboardPage';
import MateriPage from './pages/MateriPage';
import QuizGamePage from './pages/QuizGamePage';
import SimulationPage from './pages/SimulationPage';

export default function App() {
  const [activeTab, setActiveTab] = useState('beranda');
  const [activeModuleId, setActiveModuleId] = useState(CATEGORY_MODULES[0].id);
  const [materiViewMode, setMateriViewMode] = useState('list');
  const [xp, setXp] = useState(420);
  const [installedParts, setInstalledParts] = useState([]);

  const totalParts = PC_COMPONENTS.length;
  const progressPercent = Math.round((installedParts.length / totalParts) * 100);

  const handleSelectTab = (tabId) => {
    if (tabId === 'materi') {
      setMateriViewMode('list');
    }
    setActiveTab(tabId);
  };

  const handleOpenMateri = (moduleId, openDetail = true) => {
    if (moduleId) {
      setActiveModuleId(moduleId);
    }
    setMateriViewMode(openDetail ? 'detail' : 'list');
    setActiveTab('materi');
  };

  const handleEarnXp = (amount) => {
    setXp((prev) => prev + amount);
  };

  const handleInstallPart = (partId) => {
    if (installedParts.includes(partId)) return;
    setInstalledParts((prev) => [...prev, partId]);
    setXp((prev) => prev + 20);
  };

  const handleResetAssembly = () => {
    setInstalledParts([]);
  };

  const handleBootSuccess = () => {
    setXp((prev) => prev + 50);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FFF8F6] text-[#251916]">
      <Navbar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        xp={xp}
        onStartLearning={() => handleOpenMateri(CATEGORY_MODULES[0].id, true)}
      />

      <main className="flex-1">
        {activeTab === 'beranda' && (
          <DashboardPage
            modules={CATEGORY_MODULES}
            progressPercent={progressPercent}
            installedCount={installedParts.length}
            totalParts={totalParts}
            onOpenModule={(mod, openDetail = true) => handleOpenMateri(mod?.id, openDetail)}
            onStartSimulation={() => setActiveTab('simulasi')}
            onStartGame={() => setActiveTab('game')}
          />
        )}

        {activeTab === 'materi' && (
          <MateriPage
            modules={CATEGORY_MODULES}
            activeModuleId={activeModuleId}
            viewMode={materiViewMode}
            onChangeViewMode={setMateriViewMode}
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

      <Footer onSelectTab={handleSelectTab} />
    </div>
  );
}
