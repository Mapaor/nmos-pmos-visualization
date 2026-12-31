import React from 'react';
import './TransistorTab.css';

const threshold = 0.52;

export default function NmosBasicTab({ gateVoltage, drainVoltage, onGateVoltageChange, onDrainVoltageChange, useCarrierPositions }) {
  const channelFormed = gateVoltage > threshold;
  const conducting = channelFormed && drainVoltage > 0.05;
  const signedDrainVoltage = drainVoltage;
  const carriers = useCarrierPositions(conducting, 1, 5, drainVoltage).map((position) => ({
    x: 530,
    y: 258 - position * 96,
    edgeOpacity: Math.max(0, Math.min(1, position / 0.2, (1 - position) / 0.2)),
  }));
  const lampIntensity = conducting ? 0.3 + 0.7 * Math.min(1, Math.max(0, (drainVoltage - 0.05) / (0.6 - 0.05))) ** 1.8 : 0;

  return <section className="particle-lesson nmos-tab">
    <div className="particle-heading"><div><p className="tutorial-kicker">N-CHANNEL MOSFET · PHYSICAL PICTURE</p><h2>NMOS: build a channel</h2><p>Raise the gate control and watch the path appear.</p></div><span className="particle-step">ONE TRANSISTOR</span></div>
    <div className="particle-layout">
      <div className="particle-stage">
        <svg className="particle-circuit" viewBox="0 0 760 470" role="img" aria-label={`NMOS transistor. Gate to source voltage ${Math.round(gateVoltage * 100)} percent; drain to source voltage ${Math.round(drainVoltage * 100)} percent. ${conducting ? 'Channel conducts.' : 'No current flows.'}`}>
          <defs>
            <marker id="nmos-current-arrow" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 L10 5 L0 10 z" fill="#858b80" /></marker>
            <marker id="nmos-electron-arrow" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 L10 5 L0 10 z" fill="#548fdf" /></marker>
            <marker id="nmos-corner-current-arrow" markerWidth="4" markerHeight="4" refX="3" refY="2" orient="auto"><path d="M0 0 L4 2 L0 4 z" fill="#858b80" /></marker>
          </defs>
          <circle cx="55" cy="420" r="52" className="lamp-bulb circuit-corner-circle" />
          <g className="circuit-corner-symbol">
            <line x1="55" y1="395" x2="55" y2="407" className="corner-terminal-wire" />
            <line x1="55" y1="433" x2="55" y2="445" className="corner-terminal-wire" />
            <line x1="55" y1="407" x2="55" y2="433" className="corner-channel" />
            <line x1="38" y1="420" x2="49" y2="420" className="corner-gate-wire" />
            <line x1="49" y1="407" x2="49" y2="433" className="corner-gate" />
            <text x="55" y="392" textAnchor="middle" className="corner-terminal-label">D</text>
            <text x="55" y="456" textAnchor="middle" className="corner-terminal-label">S</text>
            <text x="36" y="423" textAnchor="end" className="corner-terminal-label">G</text>
            <line x1="73" y1="408" x2="73" y2="432" className="corner-current-arrow" markerEnd="url(#nmos-corner-current-arrow)" />
          </g>
          <text x="170" y="75" textAnchor="middle" className="particle-part-label">BATTERY</text>
          <text x="130" y="220" textAnchor="end" className="gate-voltage-label">VDS +{Math.round(drainVoltage * 100)}%</text>
          <text x="350" y="75" textAnchor="middle" className="particle-part-label">LAMP</text>
          <path d="M170 195 V110 H320" className={`particle-wire${conducting ? ' wire-conducting' : ''}`} />
          <path d="M530 250 V310 H170 V235" className={`particle-wire${conducting ? ' wire-conducting' : ''}`} />
          <line x1="530" y1="250" x2="530" y2="260" className="gate-control-wire secondary-circuit-wire" style={{ visibility: 'hidden' }} />
          <line x1="530" y1="260" x2="610" y2="260" className="gate-control-wire secondary-circuit-wire" />
          <line x1="153" y1="195" x2="187" y2="195" className="battery-terminal" />
          <line x1="161" y1="235" x2="179" y2="235" className="battery-terminal short" />
          <text x="196" y="199" className="battery-polarity">+</text>
          <text x="196" y="239" className="battery-polarity">−</text>
          <circle cx="350" cy="110" r="30" className={`lamp-bulb${conducting ? ' lamp-on' : ''}`} style={{ '--lamp-intensity': lampIntensity }} />
          <line x1="320" y1="110" x2="338" y2="110" className={`particle-wire${conducting ? ' wire-conducting' : ''}`} />
          <line x1="362" y1="110" x2="380" y2="110" className={`particle-wire${conducting ? ' wire-conducting' : ''}`} />
          <path d="M338 110 L344 102 L350 118 L356 102 L362 110" className={`lamp-filament${conducting ? ' filament-on' : ''}`} />
          <path d="M380 110 H530 V170" className={`particle-wire${conducting ? ' wire-conducting' : ''}`} />

          <line x1="530" y1="170" x2="530" y2="250" className={`particle-channel${channelFormed ? ' channel-opened' : ''}`} />
          <line x1="565" y1="210" x2="610" y2="210" className="gate-control-wire secondary-circuit-wire" />
          <line x1="450" y1="210" x2="450" y2="304" className="gate-control-wire secondary-circuit-wire" />
          <line x1="450" y1="316" x2="450" y2="350" className="gate-control-wire secondary-circuit-wire" />
          <path d="M450 304 A6 6 0 0 1 450 316" fill="none" stroke="var(--paper)" strokeWidth="4" />
          <path d="M450 304 A6 6 0 0 1 450 316" className="gate-control-wire secondary-circuit-wire" fill="none" />
          <line x1="610" y1="210" x2="610" y2="240" className="gate-control-wire secondary-circuit-wire" />
          <line x1="610" y1="320" x2="610" y2="350" className="gate-control-wire secondary-circuit-wire" />
          <line x1="610" y1="240" x2="610" y2="320" className="gate-control-wire secondary-circuit-wire" />
          <path d="M602 240 H618 M605 245 H615 M608 250 H612 M602 320 H618 M605 315 H615 M608 310 H612" className="gate-control-wire secondary-circuit-wire ground-symbols-hidden" />
          <line x1="450" y1="350" x2="520" y2="350" className="gate-control-wire secondary-circuit-wire" />
          <line x1="540" y1="350" x2="610" y2="350" className="gate-control-wire secondary-circuit-wire" />
          <line x1="520" y1="338" x2="520" y2="362" className="battery-terminal secondary-circuit-wire" />
          <line x1="540" y1="342" x2="540" y2="358" className="battery-terminal short secondary-circuit-wire" />
          <text x="520" y="334" textAnchor="middle" className="battery-polarity secondary-circuit-wire">+</text>
          <text x="540" y="334" textAnchor="middle" className="battery-polarity secondary-circuit-wire">−</text>
          <line x1="500" y1="180" x2="500" y2="240" className="particle-gate secondary-circuit-wire" />
          <path d="M450 210 H500" className="gate-control-wire secondary-circuit-wire" />
          <text x="480" y="201" textAnchor="middle" className="particle-part-label">GATE</text>
          <text x="530" y="380" textAnchor="middle" className="gate-voltage-label">VGB +{Math.round(gateVoltage * 100)}%</text>
          <text x="553" y="210" textAnchor="middle" transform="rotate(-90 553 210)" className="particle-small-label">{channelFormed ? 'INDUCED CHANNEL' : 'NO CHANNEL'}</text>
          <text x="530" y="159" textAnchor="middle" className="terminal-label">DRAIN +</text>
          <text x="530" y="272" textAnchor="middle" className="terminal-label">SOURCE −</text>
          <path d="M565 180 V240" className="field-indicator" />
          <text x="575" y="201" className="field-label">SUBSTRATE</text>
          {carriers.map((particle, index) => <circle key={index} cx={particle.x} cy={particle.y} r="4.5" className="electron-particle" style={{ opacity: conducting ? particle.edgeOpacity : 0 }} />)}
          <line x1="590" y1="128" x2="590" y2="165" className="current-direction" markerEnd="url(#nmos-current-arrow)" />
          <line x1="610" y1="165" x2="610" y2="128" className="electron-direction" markerEnd="url(#nmos-electron-arrow)" />
          <text x="630" y="145" className="current-label pmos-direction-label">CONVENTIONAL CURRENT · D → S</text>
          <text x="630" y="158" className="electron-label pmos-direction-label">ELECTRONS · S → D</text>
        </svg>

      </div>
      <aside className="particle-controls">
        <p className="tutorial-kicker">YOU CONTROL THE GATE</p><h3>Change the electric field.</h3>
        <p>The insulated gate sets up an electric field. That field controls whether a channel exists between source and drain. A separate voltage across source and drain (VDS) pushes electrons through an existing channel. Their illustrative speed rises until VDSsat, then stays constant.</p>
        <label className="slider-label" htmlFor="nmos-gate-voltage"><span>Gate-to-body voltage · VGB</span><output>+{Math.round(gateVoltage * 100)}%</output></label>
        <div className={`gate-slider-wrap${channelFormed ? ' threshold-crossed' : ''}`} style={{ '--threshold-position': `${threshold * 100}%` }}><input id="nmos-gate-voltage" type="range" min="0" max="100" value={Math.round(gateVoltage * 100)} onChange={(event) => onGateVoltageChange(Number(event.target.value) / 100)} style={{ '--slider-position': `${gateVoltage * 100}%` }} /><span className="threshold-mark" aria-hidden="true" /><span className="threshold-label">Vₜ</span></div>
        <div className="slider-ends"><span>0%</span><span>100%</span></div><p className="threshold-explainer">Vₜ marks the approximate point where a conducting channel starts to form.</p>
        <label className="slider-label second-slider-label" htmlFor="nmos-drain-voltage"><span>Drain-to-source voltage · VDS = VD − VS</span><output>{drainVoltage > 0 ? '+' : ''}{Math.round(drainVoltage * 100)}%</output></label>
        <div className="drain-slider-wrap" style={{ '--saturation-position': '60%' }}><input id="nmos-drain-voltage" type="range" min="0" max="100" value={Math.round(drainVoltage * 100)} onChange={(event) => onDrainVoltageChange(Number(event.target.value) / 100)} style={{ '--slider-position': `${drainVoltage * 100}%` }} /><span className="saturation-mark" aria-hidden="true" /><span className="saturation-label">V<sub>DSsat</sub></span></div>
        <div className="slider-ends"><span>0 VDS</span><span>+100% VDS</span></div>

        <div className="flow-key"><span><i className="electron-swatch" />Electrons (−)</span><span><i className="current-swatch" />Conventional current (+)</span></div>
        <p className="accuracy-note">Electrons move source → drain through the channel. Carriers do not cross the insulated gate. Motion is illustrative, not a device-level simulation.</p>
      </aside>
    </div>
    <div className="particle-footnote"><span>VGB CONTROLS THE CHANNEL · VDS DRIVES CURRENT</span><span>NO ELECTRONS CROSS THE INSULATED GATE</span></div>
  </section>;
}
