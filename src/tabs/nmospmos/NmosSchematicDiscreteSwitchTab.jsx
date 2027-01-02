import React from 'react';
import './TransistorTab.css';

const threshold = 0.52;

export default function NmosSchematicDiscreteSwitchTab({ gateVoltage, drainVoltage, onGateVoltageChange, onDrainVoltageChange, gateLabelMode, onGateLabelModeChange, useCarrierPositions, isSchematicView = false }) {
  const discreteGateVoltage = gateVoltage >= 0.5 ? 1 : 0;
  const binaryDisplay = gateLabelMode === 'binary';
  const gateDisplayValue = binaryDisplay ? String(discreteGateVoltage) : discreteGateVoltage ? '+VDD' : '0';
  const channelFormed = discreteGateVoltage > threshold;
  const conducting = channelFormed && drainVoltage > 0.05;
  const signedDrainVoltage = drainVoltage;
  const carriers = useCarrierPositions(conducting, 1, 5, drainVoltage).map((position) => ({
    x: 530,
    y: 258 - position * 96,
    edgeOpacity: Math.max(0, Math.min(1, position / 0.2, (1 - position) / 0.2)),
  }));
  const lampIntensity = conducting ? 0.3 + 0.7 * Math.min(1, Math.max(0, (drainVoltage - 0.05) / (0.6 - 0.05))) ** 1.8 : 0;

  return <section className={`particle-lesson nmos-tab${isSchematicView ? ' schematic-transistor-view' : ''}`}>
    <div className="particle-heading"><div><p className="tutorial-kicker">N-CHANNEL MOSFET · PHYSICAL PICTURE</p><h2>NMOS: N-channel</h2><p>Raise the gate voltage and watch the channel appear. Raise the supply voltage and watch the carriers move.</p></div><span className="particle-step">ONE TRANSISTOR</span></div>
    <div className="particle-layout">
      <div className="particle-stage">
        <svg className="particle-circuit" viewBox="0 0 760 470" role="img" aria-label={`NMOS transistor. Gate to source voltage ${Math.round(discreteGateVoltage * 100)} percent; drain to source voltage ${Math.round(drainVoltage * 100)} percent. ${conducting ? 'Channel conducts.' : 'No current flows.'}`}>
          <defs>
            <marker id="nmos-current-arrow" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 L10 5 L0 10 z" fill="#858b80" /></marker>
            <marker id="nmos-electron-arrow" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 L10 5 L0 10 z" fill="#548fdf" /></marker>
          </defs>
          <text x="170" y="75" textAnchor="middle" className="particle-part-label">BATTERY</text>
          <text x="130" y="220" textAnchor="end" className="gate-voltage-label">VDD +{Math.round(drainVoltage * 100)}%</text>
          <text x="350" y="75" textAnchor="middle" className="particle-part-label">LAMP</text>
          <path d="M170 195 V110 H320" className={`particle-wire${conducting ? ' wire-conducting' : ''}`} />
          <line x1="610" y1="210" x2="610" y2={isSchematicView ? 260 : 240} className="particle-wire" />
          <path d="M530 250 V260 H610 V310 H170 V235" className={`particle-wire${conducting ? ' wire-conducting' : ''}`} />

          {!isSchematicView && <path d="M575 252 V268 M580 255 V265 M585 258 V262" className="gate-control-wire secondary-circuit-wire" />}
          <line x1="153" y1="195" x2="187" y2="195" className="battery-terminal" />
          <line x1="161" y1="235" x2="179" y2="235" className="battery-terminal short" />
          <text x="196" y="199" className="battery-polarity">+</text>
          <text x="196" y="239" className="battery-polarity">−</text>
          <circle cx="350" cy="110" r="30" className={`lamp-bulb${conducting ? ' lamp-on' : ''}`} style={{ '--lamp-intensity': lampIntensity }} />
          <line x1="320" y1="110" x2="338" y2="110" className={`particle-wire${conducting ? ' wire-conducting' : ''}`} />
          <line x1="362" y1="110" x2="380" y2="110" className={`particle-wire${conducting ? ' wire-conducting' : ''}`} />
          <path d="M338 110 L344 102 L350 118 L356 102 L362 110" className={`lamp-filament${conducting ? ' filament-on' : ''}`} />
          <path d="M380 110 H610 V160 H530 V170" className={`particle-wire${conducting ? ' wire-conducting' : ''}`} />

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
          <line x1="565" y1="210" x2="610" y2="210" className="particle-wire" />
          {!isSchematicView && <path d="M602 240 H618 M605 245 H615 M608 250 H612" className="gate-control-wire secondary-circuit-wire" />}
          <line x1="450" y1="210" x2="450" y2="246" className="particle-wire" />
          <path d="M450 240 V285 H610" className="gate-node-link" />
          <g aria-hidden="true">
            <circle cx="450" cy="240" r="9" fill="#747d72" />
            <text x="450" y="245" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">+</text>
          </g>
          <line x1="500" y1="180" x2="500" y2="240" className="particle-wire" />
          <path d="M450 210 H500" className="particle-wire" />
          <text x="480" y="196" textAnchor="middle" className="particle-part-label">GATE</text>
          <text x="430" y="244" textAnchor="end" className="gate-voltage-label discrete-switch-voltage-label">VG = {gateDisplayValue}</text>

          <text x="530" y="154" textAnchor="middle" className="terminal-label">DRAIN +</text>
          <text x="530" y="272" textAnchor="middle" className="terminal-label">SOURCE −</text>

          <line x1="610" y1="235" x2="632" y2="235" className="particle-wire" />
          <path d="M632 228 V242 M638 230 V240 M644 232 V238" className="particle-wire" />
          <circle cx="610" cy="285" r="4" className={`particle-junction-dot${conducting ? ' junction-conducting' : ''}`} />
          <text x="620" y="289" className="gate-voltage-label">VS = 0</text>
          <text x="530" y="299" textAnchor="middle" className="gate-voltage-label">VGS {gateDisplayValue}</text>

          <path d="M565 180 V240" className="field-indicator" />
          <text x="575" y="196" className="field-label">SUBSTRATE</text>

          {carriers.map((particle, index) => <circle key={index} cx={particle.x} cy={particle.y} r="4.5" className="electron-particle" style={{ opacity: conducting ? particle.edgeOpacity : 0 }} />)}
          <line x1="590" y1="128" x2="590" y2="165" className="current-direction" markerEnd="url(#nmos-current-arrow)" />
          <line x1="610" y1="165" x2="610" y2="128" className="electron-direction" markerEnd="url(#nmos-electron-arrow)" />
          <circle cx="610" cy="134" r="4" className={`particle-junction-dot${conducting ? ' junction-conducting' : ''}`} />
          <text x="620" y="138" className="gate-voltage-label discrete-switch-voltage-label">VD = {binaryDisplay ? (channelFormed ? '0' : '1') : (channelFormed ? '0' : '+VDD')}</text>
          <text x="630" y="145" className="current-label pmos-direction-label">CONVENTIONAL CURRENT · D → S</text>
          <text x="630" y="158" className="electron-label pmos-direction-label">ELECTRONS · S → D</text>
        </svg>

      </div>
      <aside className="particle-controls">
        <p className="tutorial-kicker">YOU CONTROL THE GATE</p><h3>Change the electric field.</h3>
        <p>The insulated gate sets up an electric field. That field controls whether a channel exists between source and drain. A separate voltage across source and drain (VDS) pushes electrons through an existing channel. Their illustrative speed rises until VDSsat, then stays constant.</p>
        <div className="gate-display-control"><div className="gate-display-header"><span className="gate-display-label">Display as</span><div className="gate-display-toggle" role="group" aria-label="Gate voltage display mode"><button type="button" aria-pressed={!binaryDisplay} onClick={() => onGateLabelModeChange('voltage')}>Voltage</button><button type="button" aria-pressed={binaryDisplay} onClick={() => onGateLabelModeChange('binary')}>Binary</button></div></div><small className="gate-display-note">0 = lower gate voltage; 1 = higher gate voltage.</small></div>
        <label className="slider-label" htmlFor="nmos-gate-voltage"><span>Gate voltage · VG</span><output>{gateDisplayValue}</output></label>
        <div className={`gate-slider-wrap${channelFormed ? ' threshold-crossed' : ''}`} style={{ '--threshold-position': `${threshold * 100}%` }}><input id="nmos-gate-voltage" type="range" min="0" max="100" step="100" value={Math.round(discreteGateVoltage * 100)} onChange={(event) => onGateVoltageChange(Number(event.target.value) / 100)} style={{ '--slider-position': `${discreteGateVoltage * 100}%` }} /><span className="threshold-mark" aria-hidden="true" /><span className="threshold-label">Vₜ</span></div>
        <div className="slider-ends"><span>0</span><span>{binaryDisplay ? '1' : 'VDD'}</span></div><p className="threshold-explainer">Vₜ marks the approximate point where a conducting channel starts to form.</p>
        <label className="slider-label second-slider-label" htmlFor="nmos-drain-voltage"><span>Drain supply voltage · VDD</span><output>{drainVoltage > 0 ? '+' : ''}{Math.round(drainVoltage * 100)}%</output></label>
        <p className="voltage-formula">VDD = VDS + VLamp, where VDS = VD − VS</p>
        <div className="drain-slider-wrap" style={{ '--saturation-position': '60%' }}><input id="nmos-drain-voltage" type="range" min="0" max="100" value={Math.round(drainVoltage * 100)} onChange={(event) => onDrainVoltageChange(Number(event.target.value) / 100)} style={{ '--slider-position': `${drainVoltage * 100}%` }} /><span className="saturation-mark" aria-hidden="true" /><span className="saturation-label">V<sub>DSsat</sub> + VLamp</span></div>
        <div className="slider-ends"><span>0 VDD</span><span>+100% VDD</span></div>

        <div className="flow-key"><span><i className="electron-swatch" />Electrons (−)</span><span><i className="current-swatch" />Conventional current (+)</span></div>
        <p className="accuracy-note">Electrons move source → drain through the channel. Carriers do not cross the insulated gate. Motion is illustrative, not a device-level simulation.</p>
      </aside>
    </div>
    <div className="particle-footnote"><span>VG CONTROLS THE CHANNEL · VDS DRIVES CURRENT</span><span>NO ELECTRONS CROSS THE INSULATED GATE</span></div>
  </section>;
}
