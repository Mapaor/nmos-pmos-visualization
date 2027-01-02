import React from 'react';
import './CmosTab.css';

const threshold = 0.52;


export default function CmosPmosLogicSwitch({ gateVoltage, drainVoltage = 0, onGateVoltageChange }) {
  const discreteGateVoltage = gateVoltage >= 0.5 ? 1 : 0;
  const gateDisplayValue = String(1 - discreteGateVoltage);

  const channelFormed = discreteGateVoltage > threshold;
  const drainBias = -drainVoltage;
  const conducting = channelFormed && Math.abs(drainBias) > 0.05;



  return <section className="particle-lesson pmos-tab schematic-transistor-view show-schematic-corner-controls">
    <div className="particle-heading"><div><p className="tutorial-kicker">CMOS · P-CHANNEL</p><h2>PMOS: Input 0 turns it on</h2><p>A low input opens the path through the transistor.</p></div><span className="particle-step">ONE TRANSISTOR</span></div>
    <div className="particle-layout">
      <div className="particle-stage">
        <svg className="particle-circuit" viewBox="350 110 360 200" role="img" aria-label={`PMOS transistor. Gate-to-source voltage is negative ${Math.round(discreteGateVoltage * 100)} percent; drain-to-source voltage ${Math.round(drainBias * 100)} percent. ${conducting ? 'Channel conducts.' : 'No current flows.'}`}>
          <defs>
            <marker id="pmos-current-arrow" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 L10 5 L0 10 z" fill="#858b80" /></marker>
            <marker id="pmos-hole-arrow" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 L10 5 L0 10 z" fill="#d48342" /></marker>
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
            <text x="450" y="245" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">−</text>
          </g>
          <line x1="500" y1="180" x2="500" y2="240" className="particle-wire" />
          <path d="M450 210 H500" className="particle-wire" />
          <text x="480" y="196" textAnchor="middle" className="particle-part-label">GATE</text>
          <text x="430" y="244" textAnchor="end" className="gate-voltage-label discrete-switch-voltage-label">INPUT = {gateDisplayValue}</text>

          <text x="530" y="154" textAnchor="middle" className="terminal-label">DRAIN</text>
          <text x="530" y="272" textAnchor="middle" className="terminal-label">SOURCE</text>


          <circle cx="610" cy="285" r="4" className={`particle-junction-dot${conducting ? ' junction-conducting' : ''}`} />
          






          <line x1="590" y1="165" x2="590" y2="128" className="current-direction" markerEnd="url(#pmos-current-arrow)" />
          <line x1="610" y1="165" x2="610" y2="128" className="hole-direction" markerEnd="url(#pmos-hole-arrow)" />
          <circle cx="610" cy="134" r="4" className={`particle-junction-dot${conducting ? ' junction-conducting' : ''}`} />
          <text x="620" y="138" className="gate-voltage-label">OUTPUT = {channelFormed ? '1' : '0'}</text>
          <text x="630" y="145" className="current-label pmos-direction-label">CONVENTIONAL CURRENT · S → D</text>
          <text x="630" y="158" className="hole-label pmos-direction-label">HOLES · S → D</text>
        </svg>

      </div>
      <aside className="particle-controls">
        <p className="tutorial-kicker">INPUT CONDITION</p><h3>Input 0 turns the PMOS on.</h3>
        <p>With Input 0, the gate forms a conducting channel through the PMOS.</p>

        <div className="slider-label"><span id="pmos-input-label">Input</span><output>{gateDisplayValue}</output></div>
        <div className="input-segmented" role="group" aria-labelledby="pmos-input-label">
          <button type="button" aria-pressed={gateDisplayValue === '0'} onClick={() => onGateVoltageChange(1)}>0</button>
          <button type="button" aria-pressed={gateDisplayValue === '1'} onClick={() => onGateVoltageChange(0)}>1</button>
        </div>



      </aside>
    </div>
    <div className="particle-footnote"><span>INPUT CONTROLS THE CHANNEL</span><span>NO CHARGE CROSSES THE INSULATED GATE</span></div>
  </section>;
}
