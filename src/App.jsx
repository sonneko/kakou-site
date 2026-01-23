import { motion } from 'framer-motion';
import Hero from './components/Hero';
import TankaSection from './components/TankaSection';
import AnalysisSection from './components/AnalysisSection';

function App() {
  return (
    <div className="app-container" style={{ background: 'var(--color-bg)' }}>
      <Hero />
      <div className="section-divider" style={{ height: '100px', background: 'linear-gradient(to bottom, #fff, var(--color-surface))' }} />
      <TankaSection />
      <div className="section-divider" style={{ height: '100px', background: 'linear-gradient(to bottom, #fff, var(--color-surface))' }} />
      <AnalysisSection />

      <footer style={{
        padding: '4rem 0',
        textAlign: 'center',
        background: 'var(--color-text-primary)',
        color: 'white'
      }}>
        <h1>©Team Aoristos&科学の甲子園2026大阪府代表</h1>
        <p>All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
