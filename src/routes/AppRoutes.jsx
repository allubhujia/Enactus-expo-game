import { Routes, Route } from 'react-router-dom';
import Intro from '../pages/Intro';
import Level1 from '../pages/Level1';
import Level2 from '../pages/Level2';
import Level3 from '../pages/Level3';
import Transition from '../pages/Transition';
import Final from '../pages/Final';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Intro />} />
      <Route path="/level1" element={<Level1 />} />
      <Route path="/level2" element={<Level2 />} />
      <Route path="/level3" element={<Level3 />} />
      <Route path="/transition" element={<Transition />} />
      <Route path="/final" element={<Final />} />
    </Routes>
  );
}