import React from 'react';
import './CmosTab.css';

const threshold = 0.52;

export default function CmosNmosLogicSwitch({ gateVoltage, drainVoltage = 0, onGateVoltageChange, isSchematicView = false }) {
  const discreteGateVoltage = gateVoltage >= 0.5 ? 1 : 0;
  const gateDisplayValue = String(discreteGateVoltage);
  const channelFormed = discreteGateVoltage > threshold;
  const conducting = channelFormed && drainVoltage > 0.05;



  return <section className={`particle-lesson nmos-tab${isSchematicView ? ' schematic-transistor-view' : ''}`}>
    <div className="particle-heading"><div><p className="tutorial-kicker">CMOS · N-CHANNEL</p><h2>NMOS: Input 1 turns it on</h2><p>A high input opens the path through the transistor.</p></div><span className="particle-step">ONE TRANSISTOR</span></div>
    <div className="particle-layout">
      <div className="particle-stage">
        <svg className="particle-circuit" viewBox="350 110 360 200" role="img" aria-label={`NMOS transistor. Gate to source voltage ${Math.round(discreteGateVoltage * 100)} percent; drain to source voltage ${Math.round(drainVoltage * 100)} percent. ${conducting ? 'Channel conducts.' : 'No current flows.'}`}>
          <defs>
            <marker id="nmos-current-arrow" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 L10 5 L0 10 z" fill="#858b80" /></marker>
            <marker id="nmos-electron-arrow" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 L10 5 L0 10 z" fill="#548fdf" /></marker>
          </defs>
          <path d="M530 170 V134 H610" className={`particle-wire${conducting ? ' wire-conducting' : ''}`} />
          <path d="M530 250 V285 H610" className={`particle-wire${conducting ? ' wire-conducting' : ''}`} />

          {channelFormed ? (
            <>
              <line x1="530" y1="170" x2="530" y2="250" className="particle-channel channel-opened" />
              <circle cx="530" cy="198" r="3" fill="#89ca68" className="channel-opened" strokeWidth="2" />
              <circle cx="530" cy="221" r="3" fill="#89ca68" className="channel-opened" strokeWidth="2" />
            </>
          ) : (
            <>
              <line x1="530" y1="170" x2="530" y2="196" className="particle-channel" />
              <line x1="530" y1="221" x2="530" y2="250" className="particle-channel" />
              <line x1="530" y1="221" x2="520" y2="201" className="particle-channel" />
              <circle cx="530" cy="221" r="3" fill="#b8bdb2" stroke="#b8bdb2" strokeWidth="2" />
              <circle cx="520" cy="201" r="3" fill="#b8bdb2" stroke="#b8bdb2" strokeWidth="2" />
            </>
          )}
          <text x="541" y="212" textAnchor="start" className="gate-voltage-label discrete-switch-voltage-label">{channelFormed ? 'ON' : 'OFF'}</text>


          <line x1="450" y1="210" x2="450" y2="246" className="particle-wire" />

          <g aria-hidden="true">
            <circle cx="450" cy="240" r="9" fill="#747d72" />
            <text x="450" y="245" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">+</text>
          </g>
          <line x1="500" y1="180" x2="500" y2="240" className="particle-wire" />
          <path d="M450 210 H500" className="particle-wire" />
          <text x="480" y="196" textAnchor="middle" className="particle-part-label">GATE</text>
          <text x="430" y="244" textAnchor="end" className="gate-voltage-label discrete-switch-voltage-label">INPUT = {gateDisplayValue}</text>

          <text x="530" y="154" textAnchor="middle" className="terminal-label">DRAIN</text>
          <text x="530" y="272" textAnchor="middle" className="terminal-label">SOURCE</text>


          <circle cx="610" cy="285" r="4" className={`particle-junction-dot${conducting ? ' junction-conducting' : ''}`} />
          






          <line x1="590" y1="128" x2="590" y2="165" className="current-direction" markerEnd="url(#nmos-current-arrow)" />
          <line x1="610" y1="165" x2="610" y2="128" className="electron-direction" markerEnd="url(#nmos-electron-arrow)" />
          <circle cx="610" cy="134" r="4" className={`particle-junction-dot${conducting ? ' junction-conducting' : ''}`} />
          <text x="620" y="138" className="gate-voltage-label">OUTPUT = {channelFormed ? '0' : '1'}</text>
          <text x="630" y="145" className="current-label pmos-direction-label">CONVENTIONAL CURRENT · D → S</text>
          <text x="630" y="158" className="electron-label pmos-direction-label">ELECTRONS · S → D</text>
        </svg>

      </div>
      <aside className="particle-controls">
        <p className="tutorial-kicker">INPUT CONDITION</p><h3>Input 1 turns the NMOS on.</h3>
        <p>With Input 1, the gate forms a conducting channel through the NMOS.</p>

        <div className="slider-label"><span id="nmos-input-label">Input</span><output>{gateDisplayValue}</output></div>
        <div className="input-segmented" role="group" aria-labelledby="nmos-input-label">
          <button type="button" aria-pressed={discreteGateVoltage === 0} onClick={() => onGateVoltageChange(0)}>0</button>
          <button type="button" aria-pressed={discreteGateVoltage === 1} onClick={() => onGateVoltageChange(1)}>1</button>
        </div>



      </aside>
    </div>
    <div className="particle-footnote"><span>INPUT CONTROLS THE CHANNEL</span><span>NO ELECTRONS CROSS THE INSULATED GATE</span></div>
  </section>;
}
