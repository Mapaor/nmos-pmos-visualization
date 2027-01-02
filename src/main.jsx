import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';
import NmosBasicTab from './tabs/nmospmos/NmosBasicTab';
import NmosBasicGndTab from './tabs/nmospmos/NmosBasicGndTab';
import NmosBasicSimplifiedTab from './tabs/nmospmos/NmosBasicSimplifiedTab';
import NmosConnectedSimplifiedTab from './tabs/nmospmos/NmosConnectedSimplifiedTab';
import NmosConnectedSimplifiedGndTab from './tabs/nmospmos/NmosConnectedSimplifiedGndTab';
import NmosSchematicCapacitorResistorTab from './tabs/nmospmos/NmosSchematicCapacitorResistorTab';
import NmosSchematicTransistorTab from './tabs/nmospmos/NmosSchematicTransistorTab';
import NmosSchematicSwitchTab from './tabs/nmospmos/NmosSchematicSwitchTab';
import NmosSchematicDiscreteSwitchTab from './tabs/nmospmos/NmosSchematicDiscreteSwitchTab';
import NmosSchematicLogicSwitchTab from './tabs/nmospmos/NmosSchematicLogicSwitchTab';
import NmosBasicSimplifiedGndTab from './tabs/nmospmos/NmosBasicSimplifiedGndTab';
import NmosConnectedTab from './tabs/nmospmos/NmosConnectedTab';
import NmosEquivalentTab from './tabs/nmospmos/NmosEquivalentTab';
import NmosEquivalentGndTab from './tabs/nmospmos/NmosEquivalentGndTab';
import PmosBasicTab from './tabs/nmospmos/PmosBasicTab';
import PmosBasicGndTab from './tabs/nmospmos/PmosBasicGndTab';
import PmosBasicSimplifiedTab from './tabs/nmospmos/PmosBasicSimplifiedTab';
import PmosConnectedSimplifiedTab from './tabs/nmospmos/PmosConnectedSimplifiedTab';
import PmosConnectedSimplifiedGndTab from './tabs/nmospmos/PmosConnectedSimplifiedGndTab';
import PmosSchematicCapacitorResistorTab from './tabs/nmospmos/PmosSchematicCapacitorResistorTab';
import PmosSchematicTransistorTab from './tabs/nmospmos/PmosSchematicTransistorTab';
import PmosSchematicSwitchTab from './tabs/nmospmos/PmosSchematicSwitchTab';
import PmosSchematicDiscreteSwitchTab from './tabs/nmospmos/PmosSchematicDiscreteSwitchTab';
import PmosSchematicLogicSwitchTab from './tabs/nmospmos/PmosSchematicLogicSwitchTab';
import PmosBasicSimplifiedGndTab from './tabs/nmospmos/PmosBasicSimplifiedGndTab';
import PmosConnectedTab from './tabs/nmospmos/PmosConnectedTab';
import PmosEquivalentTab from './tabs/nmospmos/PmosEquivalentTab';
import PmosEquivalentGndTab from './tabs/nmospmos/PmosEquivalentGndTab';

import CmosTab from './tabs/cmos/CmosTab';
import NotGateTab from './tabs/gates/NotGateTab';
import NandGateTab from './tabs/gates/NandGateTab';
import NorGateTab from './tabs/gates/NorGateTab';
import AllGatesTab from './tabs/gates/AllGatesTab';
import SemiconductorPhysicsTab from './tabs/other/SemiconductorPhysicsTab';
import ComplexCircuitsTab from './tabs/other/ComplexCircuitsTab';

const tabs = [
  { id: 'semiconductor-physics', name: 'Semiconductor Physics', tag: 'SEMICONDUCTOR FUNDAMENTALS' },
  { id: 'nmos', name: 'NMOS', tag: 'ONE TRANSISTOR' },
  { id: 'pmos', name: 'PMOS', tag: 'ONE TRANSISTOR' },

  { id: 'cmos', name: 'CMOS', tag: 'COMPLEMENTARY NETWORK' },
  { id: 'not', name: 'NOT gate', tag: 'TWO TRANSISTORS' },
  { id: 'nand', name: 'NAND gate', tag: 'FOUR TRANSISTORS' },
  { id: 'nor', name: 'NOR gate', tag: 'FOUR TRANSISTORS' },
  { id: 'all-gates', name: 'All Gates', tag: 'COMBINING LOGIC GATES' },
  { id: 'complex-circuits', name: 'Complex Circuits', tag: 'BEYOND LOGIC GATES' },
];

const nmosViews = {
  basic: NmosBasicTab,
  'basic-gnd': NmosBasicGndTab,
  'basic-simplified': NmosBasicSimplifiedTab,
  'basic-simplified-gnd': NmosBasicSimplifiedGndTab,
  connected: NmosConnectedTab,
  'connected-simplified': NmosConnectedSimplifiedTab,
    'connected-simplified-gnd': NmosConnectedSimplifiedGndTab,
  'schematic-transistor': NmosSchematicTransistorTab,
  'schematic-switch': NmosSchematicSwitchTab,
  'schematic-discrete-switch': NmosSchematicDiscreteSwitchTab,
    'schematic-logic-switch': NmosSchematicLogicSwitchTab,
  'schematic-capacitor-resistor': NmosSchematicCapacitorResistorTab,
  real: NmosEquivalentTab,
  'real-gnd': NmosEquivalentGndTab,
};
const pmosViews = {
  basic: PmosBasicTab,
  'basic-gnd': PmosBasicGndTab,
  'basic-simplified': PmosBasicSimplifiedTab,
  'basic-simplified-gnd': PmosBasicSimplifiedGndTab,
  connected: PmosConnectedTab,
  'connected-simplified': PmosConnectedSimplifiedTab,
    'connected-simplified-gnd': PmosConnectedSimplifiedGndTab,
  'schematic-transistor': PmosSchematicTransistorTab,
  'schematic-switch': PmosSchematicSwitchTab,
  'schematic-discrete-switch': PmosSchematicDiscreteSwitchTab,
    'schematic-logic-switch': PmosSchematicLogicSwitchTab,
  'schematic-capacitor-resistor': PmosSchematicCapacitorResistorTab,
  real: PmosEquivalentTab,
  'real-gnd': PmosEquivalentGndTab,
};

const transistorGroups = [
  {
    id: 'basic',
    name: 'Basic',
    defaultView: 'basic',
    views: [
      { id: 'basic', name: 'Normal' },
      { id: 'basic-gnd', name: 'Normal+GND' },
      { id: 'basic-simplified', name: 'Simplified' },
      { id: 'basic-simplified-gnd', name: 'Simplified+GND' },
    ],
  },
  {
    id: 'connected',
    name: 'Connected',
    defaultView: 'connected',
    views: [
      { id: 'connected', name: 'Normal' },
      { id: 'real', name: 'Equivalent' },
      { id: 'real-gnd', name: 'Equivalent+GND' },
      { id: 'connected-simplified', name: 'Simplified' },
      { id: 'connected-simplified-gnd', name: 'Simplified+GND' },
    ],
  },
  {
    id: 'schematic',
    name: 'Schematic',
    defaultView: 'schematic-transistor',
    views: [
      { id: 'schematic-transistor', name: 'Transistor' },
      { id: 'schematic-capacitor-resistor', name: 'Capacitor & Resistor' },
      { id: 'schematic-switch', name: 'Switch' },
      { id: 'schematic-discrete-switch', name: 'Discrete Switch' },
            { id: 'schematic-logic-switch', name: 'Logic Switch' },
    ],
  },
];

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
  const [transistorGroup, setTransistorGroup] = useState('basic');
  const [transistorView, setTransistorView] = useState('basic');
  const [nmosGateVoltage, setNmosGateVoltage] = useState(0.2);
  const [nmosDrainVoltage, setNmosDrainVoltage] = useState(0);
  const [pmosGateVoltage, setPmosGateVoltage] = useState(0);
  const [pmosDrainVoltage, setPmosDrainVoltage] = useState(0);
  const [gateLabelMode, setGateLabelMode] = useState('voltage');
  const selectedTab = tabs.find((tab) => tab.id === activeTab);
  const selectedTransistorGroup = transistorGroups.find((group) => group.id === transistorGroup);
  const NmosComponent = nmosViews[transistorView];
  const PmosComponent = pmosViews[transistorView];

  return (
    <main className="tutorial-shell">
      <header className="tutorial-header">
        <a className="tutorial-logo" href="#top">transistors <span className="tutorial-logo-number">2</span> <span className="tutorial-logo-logic">gates</span></a>
        <div className="tutorial-header-right">
          <a
            className="github-link"
            href="https://github.com/Mapaor/nmos-pmos-visualization"
            target="_blank"
            rel="noreferrer"
            aria-label="View source on GitHub"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" d="M10.07 20.503a1 1 0 0 0-1.18-.983c-1.31.24-2.963.276-3.402-.958a5.7 5.7 0 0 0-1.837-2.415a1 1 0 0 1-.167-.11a1 1 0 0 0-.93-.645h-.005a1 1 0 0 0-1 .995c-.004.815.81 1.338 1.141 1.514a4.4 4.4 0 0 1 .924 1.36c.365 1.023 1.423 2.576 4.466 2.376l.003.098l.004.268a1 1 0 0 0 2 0l-.005-.318c-.005-.19-.012-.464-.012-1.182M20.737 5.377q.049-.187.09-.42a6.3 6.3 0 0 0-.408-3.293a1 1 0 0 0-.615-.58c-.356-.12-1.67-.357-4.184 1.25a13.9 13.9 0 0 0-6.354 0C6.762.75 5.455.966 5.102 1.079a1 1 0 0 0-.631.584a6.3 6.3 0 0 0-.404 3.357q.037.191.079.354a6.27 6.27 0 0 0-1.256 3.83a8 8 0 0 0 .043.921c.334 4.603 3.334 5.984 5.424 6.459a5 5 0 0 0-.118.4a1 1 0 0 0 1.942.479a1.7 1.7 0 0 1 .468-.878a1 1 0 0 0-.546-1.745c-3.454-.395-4.954-1.802-5.18-4.899a7 7 0 0 1-.033-.738a4.26 4.26 0 0 1 .92-2.713a3 3 0 0 1 .195-.231a1 1 0 0 0 .188-1.025a3.4 3.4 0 0 1-.155-.555a4.1 4.1 0 0 1 .079-1.616a7.5 7.5 0 0 1 2.415 1.18a1 1 0 0 0 .827.133a11.8 11.8 0 0 1 6.173.001a1 1 0 0 0 .83-.138a7.6 7.6 0 0 1 2.406-1.19a4 4 0 0 1 .087 1.578a3.2 3.2 0 0 1-.169.607a1 1 0 0 0 .188 1.025c.078.087.155.18.224.268A4.12 4.12 0 0 1 20 9.203a7 7 0 0 1-.038.777c-.22 3.056-1.725 4.464-5.195 4.86a1 1 0 0 0-.546 1.746a1.63 1.63 0 0 1 .466.908a3 3 0 0 1 .093.82v2.333c-.01.648-.01 1.133-.01 1.356a1 1 0 1 0 2 0c0-.217 0-.692.01-1.34v-2.35a5 5 0 0 0-.155-1.311a4 4 0 0 0-.116-.416a6.51 6.51 0 0 0 5.445-6.424A9 9 0 0 0 22 9.203a6.13 6.13 0 0 0-1.263-3.826" />
            </svg>
          </a>

        </div>
      </header>

      <section className="tutorial-intro" id="top">
        <h1>Logic gates.<br /><span>From transistors.</span></h1>
        <p>Explore a transistor as a physical device first, a small gate voltage creates a channel, then electrons can move through it. Understand how the transistor can be though of, how it can be simplified and schematizied. Then proceed onto learning how one can build logic gates from transistors.</p>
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
            <span>{String(index).padStart(2, '0')}</span>{tab.name}
          </button>
        ))}
      </nav>

      {['nmos', 'pmos'].includes(activeTab) && (
        <>
          <nav className="concept-nav transistor-family-nav" aria-label="Transistor diagram type" role="tablist">
            {transistorGroups.map((group) => (
              <button
                type="button"
                role="tab"
                key={group.id}
                aria-selected={transistorGroup === group.id}
                className={transistorGroup === group.id ? 'concept-active' : ''}
                onClick={() => {
                  setTransistorGroup(group.id);
                  setTransistorView(group.defaultView);
                }}
              >
                {group.name}
              </button>
            ))}
          </nav>
          <nav className="concept-nav transistor-view-nav" aria-label={`${selectedTransistorGroup.name} diagram view`} role="tablist">
            {selectedTransistorGroup.views.map((view) => (
              <button
                type="button"
                role="tab"
                key={view.id}
                aria-selected={transistorView === view.id}
                className={transistorView === view.id ? 'concept-active' : ''}
                onClick={() => setTransistorView(view.id)}
              >
                {view.name}
              </button>
            ))}
          </nav>
        </>
      )}

      {activeTab === 'nmos' && (
        <NmosComponent
          gateVoltage={nmosGateVoltage}
          drainVoltage={nmosDrainVoltage}
          onGateVoltageChange={setNmosGateVoltage}
          onDrainVoltageChange={setNmosDrainVoltage}
          gateLabelMode={gateLabelMode}
          onGateLabelModeChange={setGateLabelMode}
          useCarrierPositions={carrierPositions}
          isSchematicView={transistorGroup === 'schematic'}
        />
      )}
      {activeTab === 'pmos' && (
        <PmosComponent
          gateVoltage={pmosGateVoltage}
          drainVoltage={pmosDrainVoltage}
          onGateVoltageChange={setPmosGateVoltage}
          onDrainVoltageChange={setPmosDrainVoltage}
          gateLabelMode={gateLabelMode}
          onGateLabelModeChange={setGateLabelMode}
          useCarrierPositions={carrierPositions}
          isSchematicView={transistorGroup === 'schematic'}
          showSchematicCornerControls={transistorGroup === 'schematic'}
        />
      )}

      {activeTab === 'cmos' && <CmosTab />}
      {activeTab === 'not' && <NotGateTab />}
      {activeTab === 'nand' && <NandGateTab />}
      {activeTab === 'nor' && <NorGateTab />}
      {activeTab === 'all-gates' && <AllGatesTab />}
      {activeTab === 'semiconductor-physics' && <SemiconductorPhysicsTab />}
      {activeTab === 'complex-circuits' && <ComplexCircuitsTab />}
      {!['semiconductor-physics', 'nmos', 'pmos', 'cmos', 'not', 'nand', 'nor', 'all-gates', 'complex-circuits'].includes(activeTab) && (
        <section className="blank-concept-tab" aria-label={`${selectedTab.name} lesson content`} />
      )}


      <footer className="tutorial-footer">
        <span>For issues or questions: pardo.marti@gmail.com</span>
        <span><a href="https://github.com/Mapaor/nmos-pmos-visualization" target="_blank" rel="noreferrer">SOURCE CODE</a></span>
      </footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
