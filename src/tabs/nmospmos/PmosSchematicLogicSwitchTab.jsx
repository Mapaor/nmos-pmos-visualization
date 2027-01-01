import React from 'react';
import './TransistorTab.css';

const threshold = 0.52;
const drainSaturation = 0.6;

export default function PmosSchematicLogicSwitchTab({ gateVoltage, drainVoltage, onGateVoltageChange, onDrainVoltageChange, useCarrierPositions }) {
  const discreteGateVoltage = gateVoltage >= 0.5 ? 1 : 0;
  const gateDisplayValue = String(1 - discreteGateVoltage);

  const channelFormed = discreteGateVoltage > threshold;
  const drainBias = -drainVoltage;
  const conducting = channelFormed && Math.abs(drainBias) > 0.05;
  const signedDrainVoltage = drainBias;
  const carriers = useCarrierPositions(conducting, 1, 5, Math.min(Math.abs(drainBias), drainSaturation)).map((position) => ({
    x: 530,
    y: 258 - position * 96,
    edgeOpacity: Math.max(0, Math.min(1, position / 0.2, (1 - position) / 0.2)),
  }));


  return <section className="particle-lesson pmos-tab schematic-transistor-view show-schematic-corner-controls">
    <div className="particle-heading"><div><p className="tutorial-kicker">P-CHANNEL MOSFET · PHYSICAL PICTURE</p><h2>PMOS: build a channel</h2><p>Increase the negative gate-to-source voltage and watch the path appear.</p></div><span className="particle-step">ONE TRANSISTOR</span></div>
    <div className="particle-layout">
      <div className="particle-stage">
        <svg className="particle-circuit" viewBox="0 0 760 470" role="img" aria-label={`PMOS transistor. Gate-to-source voltage is negative ${Math.round(discreteGateVoltage * 100)} percent; drain-to-source voltage ${Math.round(drainBias * 100)} percent. ${conducting ? 'Channel conducts.' : 'No current flows.'}`}>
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
          <text x="430" y="244" textAnchor="end" className="gate-voltage-label discrete-switch-voltage-label">VG = {gateDisplayValue}</text>

          <text x="530" y="154" textAnchor="middle" className="terminal-label">DRAIN</text>
          <text x="530" y="272" textAnchor="middle" className="terminal-label">SOURCE</text>


          <circle cx="610" cy="285" r="4" className={`particle-junction-dot${conducting ? ' junction-conducting' : ''}`} />
          <text x="620" y="289" className="gate-voltage-label">VS = 0</text>





          {carriers.map((particle, index) => <g key={index} style={{ opacity: conducting ? particle.edgeOpacity : 0 }}><circle cx={particle.x} cy={particle.y} r="4.5" fill="#d48342" stroke="#fff" strokeWidth="1" /><circle cx={particle.x} cy={particle.y} r="2" fill="#fbfbf7" stroke="none" /></g>)}
          <line x1="590" y1="165" x2="590" y2="128" className="current-direction" markerEnd="url(#pmos-current-arrow)" />
          <line x1="610" y1="165" x2="610" y2="128" className="hole-direction" markerEnd="url(#pmos-hole-arrow)" />
          <circle cx="610" cy="134" r="4" className={`particle-junction-dot${conducting ? ' junction-conducting' : ''}`} />
          <text x="620" y="138" className="gate-voltage-label">VD = {channelFormed ? '1' : '0'}</text>
          <text x="630" y="145" className="current-label pmos-direction-label">CONVENTIONAL CURRENT · S → D</text>
          <text x="630" y="158" className="hole-label pmos-direction-label">HOLES · S → D</text>
        </svg>

      </div>
      <aside className="particle-controls">
        <p className="tutorial-kicker">YOU CONTROL THE GATE</p><h3>Change the electric field.</h3>
        <p>The insulated gate sets up an electric field. A sufficiently negative gate-to-source voltage forms a PMOS channel. A separate voltage across source and drain (VDS) pushes holes through that channel. Their illustrative speed rises with |VDS| until VDSsat, then stays constant.</p>

        <label className="slider-label" htmlFor="pmos-gate-voltage"><span>Gate voltage · VG</span><output>{gateDisplayValue}</output></label>
        <div className={`gate-slider-wrap reverse-gate-slider${channelFormed ? ' threshold-crossed' : ''}`} style={{ '--threshold-position': `${threshold * 100}%` }}><input id="pmos-gate-voltage" type="range" min="0" max="100" step="100" value={Math.round(discreteGateVoltage * 100)} onChange={(event) => onGateVoltageChange(Number(event.target.value) / 100)} style={{ '--slider-position': `${discreteGateVoltage * 100}%`, '--slider-thumb-color': discreteGateVoltage > 0 ? '#75bb55' : '#aeb3a9' }} /><span className="threshold-mark" aria-hidden="true" /><span className="threshold-label">Vₜ</span></div>
        <div className="slider-ends reverse-slider-ends"><span>0</span><span>1</span></div><p className="threshold-explainer">Vₜ marks the approximate point where a conducting channel starts to form.</p>
        <label className="slider-label second-slider-label" htmlFor="pmos-drain-voltage"><span>Drain-to-source voltage · VDS</span><output>{signedDrainVoltage < 0 ? '−' : ''}{Math.round(Math.abs(signedDrainVoltage) * 100)}%</output></label>
        <p className="voltage-formula">VDS = VD − VS</p>
        <div className="drain-slider-wrap reverse-drain-slider-wrap" style={{ '--saturation-position': `${drainSaturation * 100}%` }}><input id="pmos-drain-voltage" type="range" min="0" max="100" value={Math.round(drainVoltage * 100)} onChange={(event) => onDrainVoltageChange(Number(event.target.value) / 100)} style={{ '--slider-position': `${drainVoltage * 100}%`, '--slider-thumb-color': drainVoltage > 0 ? '#75bb55' : '#aeb3a9' }} className="reverse-drain-slider" /><span className="saturation-mark" aria-hidden="true" /><span className="saturation-label">V<sub>DSsat</sub></span></div>
        <div className="slider-ends reverse-slider-ends"><span>−100% VDS</span><span>0 VDS</span></div>

        <div className="flow-key"><span><i className="hole-swatch" />Holes (+)</span><span><i className="current-swatch" />Conventional current (+)</span></div>
        <p className="accuracy-note">Holes move source → drain through the channel; electrons do not represent PMOS conduction here. Carriers do not cross the insulated gate. Motion is illustrative, not a device-level simulation.</p>
      </aside>
    </div>
    <div className="particle-footnote"><span>VG CONTROLS THE CHANNEL · VDS DRIVES CURRENT</span><span>NO CHARGE CROSSES THE INSULATED GATE</span></div>
  </section>;
}
