import { HashRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import BanyanHub from './pages/BanyanHub.jsx';
import StoryPlayer from './pages/StoryPlayer.jsx';
import RiddleChallenge from './pages/RiddleChallenge.jsx';
import Settings from './pages/Settings.jsx';
import GrownUpsCorner from './pages/GrownUpsCorner.jsx';

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tree" element={<BanyanHub />} />
        <Route path="/story/:taleId" element={<StoryPlayer />} />
        <Route path="/story/:taleId/riddle" element={<RiddleChallenge />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/grown-ups" element={<GrownUpsCorner />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
