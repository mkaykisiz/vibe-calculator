import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import AgeCalculator from './pages/AgeCalculator';
import ZodiacCalculator from './pages/ZodiacCalculator';
import IdealWeightCalculator from './pages/IdealWeightCalculator';
import RisingSignCalculator from './pages/RisingSignCalculator';
import DaysCounter from './pages/DaysCounter';
import DistanceCalculator from './pages/DistanceCalculator';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/yas-hesaplama" element={<AgeCalculator />} />
          <Route path="/burc-hesaplama" element={<ZodiacCalculator />} />
          <Route path="/ideal-kilo-hesaplama" element={<IdealWeightCalculator />} />
          <Route path="/yukselen-burc-hesaplama" element={<RisingSignCalculator />} />
          <Route path="/kac-gun-oldu" element={<DaysCounter />} />
          <Route path="/mesafe-hesaplama" element={<DistanceCalculator />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
