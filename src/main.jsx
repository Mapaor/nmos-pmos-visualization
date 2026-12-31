import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';
import NmosBasicTab from './tabs/NmosBasicTab';
import NmosBasicGndTab from './tabs/NmosBasicGndTab';
import NmosRealTab from './tabs/NmosRealTab';
import NmosRealGndTab from './tabs/NmosRealGndTab';
import PmosBasicTab from './tabs/PmosBasicTab';
import PmosBasicGndTab from './tabs/PmosBasicGndTab';
import PmosRealTab from './tabs/PmosRealTab';
import PmosRealGndTab from './tabs/PmosRealGndTab';
import LogicGateTab from './tabs/LogicGateTab';

const tabs = [
  { id: 'nmos', name: 'NMOS channel', tag: 'ONE TRANSISTOR' },
  { id: 'pmos', name: 'PMOS channel', tag: 'ONE TRANSISTOR' },
  { id: 'not', name: 'NOT gate', tag: 'TWO TRANSISTORS' },
  { id: 'nand', name: 'NAND gate', tag: 'FOUR TRANSISTORS' },
  { id: 'nor', name: 'NOR gate', tag: 'FOUR TRANSISTORS' },
];

const nmosViews = {
  basic: NmosBasicTab,
  'basic-gnd': NmosBasicGndTab,
  real: NmosRealTab,
  'real-gnd': NmosRealGndTab,
};
const pmosViews = {
  basic: PmosBasicTab,
  'basic-gnd': PmosBasicGndTab,
  real: PmosRealTab,
  'real-gnd': PmosRealGndTab,
};

function carrierPositions(conducting, direction, count = 8, velocity = 1) {
  const [positions, setPositions] = useState(() => Array.from({ length: count }, (_, index) => index / count));

  useEffect(() => {
    if (!conducting) return undefined;
    const timer = window.setInterval(() => {
      setPositions((current) => current.map((position) => (position + direction * 0.004 * (0.5 + Math.min(velocity, 0.6) * 14.5) + 1) % 1));
    }, 40);
    return () => window.clearInterval(timer);
  }, [conducting, direction, velocity]);

  return positions;
}

function App() {
  const [activeTab, setActiveTab] = useState('nmos');
  const [transistorView, setTransistorView] = useState('basic-gnd');
  const [nmosGateVoltage, setNmosGateVoltage] = useState(0.2);
  const [nmosDrainVoltage, setNmosDrainVoltage] = useState(0);
  const [pmosGateVoltage, setPmosGateVoltage] = useState(0);
  const [pmosDrainVoltage, setPmosDrainVoltage] = useState(0);
  const [inputA, setInputA] = useState(0);
  const [inputB, setInputB] = useState(0);
  const NmosComponent = nmosViews[transistorView];
  const PmosComponent = pmosViews[transistorView];

  return (
    <main className="tutorial-shell">
      <header className="tutorial-header">
        <a className="tutorial-logo" href="#top">little<span>logic</span></a>
        <span>CMOS · FROM FIRST PRINCIPLES</span>
      </header>

      <section className="tutorial-intro" id="top">
        <p className="tutorial-kicker">BEFORE 0 AND 1 · BEFORE LOGIC</p>
        <h1>One material.<br /><span>A controllable path.</span></h1>
        <p>Explore a transistor as a physical device first. A small gate voltage changes the channel; the battery and lamp make the result visible.</p>
      </section>

      <nav className="concept-nav" aria-label="Learning path">
        {tabs.map((tab, index) => (
          <button
            type="button"
            key={tab.id}
            className={activeTab === tab.id ? 'concept-active' : ''}
            aria-current={activeTab === tab.id ? 'page' : undefined}
            onClick={() => setActiveTab(tab.id)}
          >
            <span>{String(index + 1).padStart(2, '0')}</span>{tab.name}
          </button>
        ))}
      </nav>

      {['nmos', 'pmos'].includes(activeTab) && (
        <nav className="concept-nav transistor-view-nav" aria-label="Transistor diagram view" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={transistorView === 'basic'}
            className={transistorView === 'basic' ? 'concept-active' : ''}
            onClick={() => setTransistorView('basic')}
          >
            Basic
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={transistorView === 'basic-gnd'}
            className={transistorView === 'basic-gnd' ? 'concept-active' : ''}
            onClick={() => setTransistorView('basic-gnd')}
          >
            Basic+GND
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={transistorView === 'real'}
            className={transistorView === 'real' ? 'concept-active' : ''}
            onClick={() => setTransistorView('real')}
          >
            Real
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={transistorView === 'real-gnd'}
            className={transistorView === 'real-gnd' ? 'concept-active' : ''}
            onClick={() => setTransistorView('real-gnd')}
          >
            Real+GND
          </button>
        </nav>
      )}

      {activeTab === 'nmos' && (
        <NmosComponent
          gateVoltage={nmosGateVoltage}
          drainVoltage={nmosDrainVoltage}
          onGateVoltageChange={setNmosGateVoltage}
          onDrainVoltageChange={setNmosDrainVoltage}
          useCarrierPositions={carrierPositions}
        />
      )}
      {activeTab === 'pmos' && (
        <PmosComponent
          gateVoltage={pmosGateVoltage}
          drainVoltage={pmosDrainVoltage}
          onGateVoltageChange={setPmosGateVoltage}
          onDrainVoltageChange={setPmosDrainVoltage}
          useCarrierPositions={carrierPositions}
        />
      )}
      {['not', 'nand', 'nor'].includes(activeTab) && (
        <LogicGateTab
          gate={activeTab}
          inputA={inputA}
          inputB={inputB}
          onInputAChange={setInputA}
          onInputBChange={setInputB}
        />
      )}

      <section className="bottom-up-note">
        <span className="tutorial-kicker">FROM PHYSICS TO LOGIC</span>
        <div>
          <p>A transistor gate controls an electric field. That field changes whether a conducting channel exists. Many microscopic electrons moving through a complete path create current; only later do circuits interpret the resulting voltage as 0 or 1.</p>
          <span>FIELD → CHANNEL → ELECTRON FLOW → VOLTAGE → LOGIC</span>
        </div>
      </section>
      <footer className="tutorial-footer"><span>littlelogic</span><span>FIRST PRINCIPLES, NO SHORTCUTS.</span></footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
