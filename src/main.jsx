import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Group } from '@visx/group';
import { LinePath } from '@visx/shape';
import './style.css';

const modes = [
  { id: 'nmos', name: 'NMOS channel', tag: 'ONE TRANSISTOR' },
  { id: 'pmos', name: 'PMOS channel', tag: 'ONE TRANSISTOR' },
  { id: 'not', name: 'NOT gate', tag: 'TWO TRANSISTORS' },
  { id: 'nand', name: 'NAND gate', tag: 'FOUR TRANSISTORS' },
  { id: 'nor', name: 'NOR gate', tag: 'FOUR TRANSISTORS' },
];

function gateOutput(gate, a, b) {
  if (gate === 'not') return Number(!a);
  if (gate === 'nand') return Number(!(a && b));
  return Number(!(a || b));
}

function carrierPositions(conducting, direction, count = 8) {
  const [positions, setPositions] = useState(() => Array.from({ length: count }, (_, index) => index / count));
  useEffect(() => {
    if (!conducting) return undefined;
    const timer = window.setInterval(() => setPositions((current) => current.map((position) => (position + direction * 0.004 + 1) % 1)), 40);
    return () => window.clearInterval(timer);
  }, [conducting]);
  return positions;
}

function BatteryLampCircuit({ gateVoltage, drainVoltage, type }) {
  const nmos = type === 'nmos';
  const threshold = 0.52;
  const channelFormed = gateVoltage > threshold;
  const drainBias = nmos ? drainVoltage : -drainVoltage;
  const conducting = channelFormed && Math.abs(drainBias) > 0.05;
  const positions = carrierPositions(conducting, 1, 5);
  const lampIntensity = conducting ? Math.max(0.18, Math.abs(drainBias)) : 0;
  const carriers = positions.map((position) => ({
    x: 530,
    y: 258 - position * 96,
    edgeOpacity: Math.max(0, Math.min(1, position / 0.2, (1 - position) / 0.2)),
  }));

  const drainLabel = nmos ? 'DRAIN +' : 'DRAIN −';
  const sourceLabel = nmos ? 'SOURCE −' : 'SOURCE +';
  return <svg className="particle-circuit" viewBox="0 0 760 470" role="img" aria-label={`${type.toUpperCase()} transistor. Gate to source voltage ${Math.round(gateVoltage * 100)} percent; drain to source voltage ${Math.round(drainBias * 100)} percent. ${conducting ? 'Channel conducts.' : 'No current flows.'}`}>
    <defs>
      <marker id="current-arrow" markerWidth="8" markerHeight="8" refX="5" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#858b80" /></marker>
      <marker id="electron-arrow" markerWidth="8" markerHeight="8" refX="5" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#548fdf" /></marker>
      <marker id="hole-arrow" markerWidth="8" markerHeight="8" refX="5" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#d48342" /></marker>

    </defs>
    <text x="170" y="75" textAnchor="middle" className="particle-part-label">BATTERY</text>
    <text x="350" y="75" textAnchor="middle" className="particle-part-label">LAMP</text>
    <path d="M170 195 V110 H320" className={`particle-wire${conducting ? ' wire-conducting' : ''}`} />

    <path d="M530 250 V310 H170 V235" className={`particle-wire${conducting ? ' wire-conducting' : ''}`} />
    <line x1="153" y1={nmos ? '195' : '235'} x2="187" y2={nmos ? '195' : '235'} className="battery-terminal" />
    <line x1="161" y1={nmos ? '235' : '195'} x2="179" y2={nmos ? '235' : '195'} className="battery-terminal short" />
    <text x="196" y="199" className="battery-polarity">{nmos ? '+' : '−'}</text>
    <text x="196" y="239" className="battery-polarity">{nmos ? '−' : '+'}</text>
    <circle cx="350" cy="110" r="30" className={`lamp-bulb${conducting ? ' lamp-on' : ''}`} style={{ '--lamp-intensity': lampIntensity }} />
    <line x1="320" y1="110" x2="338" y2="110" className={`particle-wire${conducting ? ' wire-conducting' : ''}`} />
    <line x1="362" y1="110" x2="380" y2="110" className={`particle-wire${conducting ? ' wire-conducting' : ''}`} />
    <path d="M338 110 L344 102 L350 118 L356 102 L362 110" className={`lamp-filament${conducting ? ' filament-on' : ''}`} />
    <path d="M380 110 H530 V170" className={`particle-wire${conducting ? ' wire-conducting' : ''}`} />
    <path d="M340 72 L332 63 M350 68 V55 M360 72 L368 63" className={`lamp-ray${conducting ? ' ray-visible' : ''}`} style={{ opacity: conducting ? lampIntensity : 0 }} />
    <line x1="530" y1="170" x2="530" y2="250" className={`particle-channel${channelFormed ? ' channel-opened' : ''}`} />
    <line x1="500" y1="180" x2="500" y2="240" className="particle-gate" />
    <path d="M425 210 H500" className="gate-control-wire" />
    <text x="425" y="185" textAnchor="middle" className="particle-part-label">GATE</text>
    <text x="425" y="246" textAnchor="middle" className="gate-voltage-label">VGS {nmos ? '+' : '−'}{Math.round(gateVoltage * 100)}%</text>
    <text x="553" y="210" textAnchor="middle" transform="rotate(-90 553 210)" className="particle-small-label">{channelFormed ? 'INDUCED CHANNEL' : 'NO CHANNEL'}</text>
    <text x="530" y="159" textAnchor="middle" className="terminal-label">{drainLabel}</text>
    <text x="530" y="272" textAnchor="middle" className="terminal-label">{sourceLabel}</text>
    <path d="M565 171 V249" className={`field-indicator${channelFormed ? ' field-active' : ''}`} />
    <text x="575" y="214" className="field-label">SUBSTRATE</text>
    {carriers.map((particle, index) => <circle key={index} cx={particle.x} cy={particle.y} r="4.5" className={nmos ? 'electron-particle' : 'hole-particle'} style={{ opacity: conducting ? particle.edgeOpacity : 0 }} />)}
    <line x1={nmos ? '570' : '470'} y1="403" x2={nmos ? '470' : '570'} y2="403" className="current-direction" markerEnd="url(#current-arrow)" />
    <text x="363" y="407" textAnchor="end" className="current-label">CONVENTIONAL CURRENT · {nmos ? 'D → S' : 'S → D'}</text>
    <line x1="470" y1="438" x2="570" y2="438" className={nmos ? 'electron-direction' : 'hole-direction'} markerEnd={nmos ? 'url(#electron-arrow)' : 'url(#hole-arrow)'} />
    <text x="580" y="442" className={nmos ? 'electron-label' : 'hole-label'}>{nmos ? 'ELECTRONS · S → D' : 'HOLES · S → D'}</text>
  </svg>;
}

function GateDiagram({ gate, a, b }) {
  const pmos = gate === 'not' ? [{ x: 360, y: 125, input: a }] : gate === 'nand' ? [{ x: 260, y: 125, input: a }, { x: 460, y: 125, input: b }] : [{ x: 360, y: 100, input: a }, { x: 360, y: 160, input: b }];
  const nmos = gate === 'not' ? [{ x: 360, y: 300, input: a }] : gate === 'nand' ? [{ x: 360, y: 265, input: b }, { x: 360, y: 325, input: a }] : [{ x: 260, y: 300, input: a }, { x: 460, y: 300, input: b }];
  const pOn = pmos.map((t) => t.input === 0);
  const nOn = nmos.map((t) => t.input === 1);
  const output = gateOutput(gate, a, b);
  const pPath = gate === 'not' ? pOn[0] : gate === 'nand' ? pOn.some(Boolean) : pOn.every(Boolean);
  const nPath = gate === 'not' ? nOn[0] : gate === 'nand' ? nOn.every(Boolean) : nOn.some(Boolean);
  const wires = gate === 'not'
    ? [[[360, 47], [360, 96], pPath], [[360, 154], [360, 215], pPath], [[360, 215], [360, 271], nPath], [[360, 329], [360, 380], nPath]]
    : gate === 'nand'
      ? [[[360, 47], [360, 70], [260, 70], [460, 70], pPath], [[260, 70], [260, 96], pOn[0]], [[460, 70], [460, 96], pOn[1]], [[260, 154], [260, 215], pOn[0]], [[460, 154], [460, 215], pOn[1]], [[360, 215], [360, 236], nPath], [[360, 294], [360, 296], nPath], [[360, 354], [360, 380], nPath]]
      : [[[360, 47], [360, 71], pPath], [[360, 129], [360, 131], pPath], [[360, 189], [360, 215], pPath], [[190, 215], [530, 215], nPath], [[260, 215], [260, 271], nOn[0]], [[460, 215], [460, 271], nOn[1]], [[260, 329], [260, 380], nOn[0]], [[460, 329], [460, 380], nOn[1]]];
  return <svg className="gate-svg" viewBox="0 0 720 430" role="img" aria-label={`${gate.toUpperCase()} CMOS circuit, output ${output}`}><Group>
    {wires.map((wire, index) => <LinePath key={index} data={wire.slice(0, -1)} x={(point) => point[0]} y={(point) => point[1]} className={`gate-wire${wire[wire.length - 1] ? ' gate-wire-live' : ''}`} />)}
    <line x1="360" y1="215" x2="620" y2="215" className={`gate-wire${output ? ' gate-wire-live' : ''}`} />
    {pmos.map((t, i) => <g key={`p${i}`}><line x1={t.x} y1={t.y - 20} x2={t.x} y2={t.y + 20} className={`gate-channel${pOn[i] ? ' gate-channel-on' : ''}`} /><line x1={t.x - 15} y1={t.y - 14} x2={t.x - 15} y2={t.y + 14} className="gate-control" /><circle cx={t.x - 15} cy={t.y} r="4" className="gate-bubble" /><text x={t.x - 25} y={t.y + 4} textAnchor="end" className="gate-input">{i === 0 ? 'A' : 'B'}={t.input}</text><text x={t.x + 12} y={t.y + 4} className="gate-type">P</text></g>)}
    {nmos.map((t, i) => <g key={`n${i}`}><line x1={t.x} y1={t.y - 20} x2={t.x} y2={t.y + 20} className={`gate-channel${nOn[i] ? ' gate-channel-on' : ''}`} /><line x1={t.x - 15} y1={t.y - 14} x2={t.x - 15} y2={t.y + 14} className="gate-control" /><text x={t.x - 25} y={t.y + 4} textAnchor="end" className="gate-input">{gate === 'nand' && i === 0 ? 'B' : i === 0 ? 'A' : 'B'}={t.input}</text><text x={t.x + 12} y={t.y + 4} className="gate-type">N</text></g>)}
    <text x="360" y="34" textAnchor="middle" className="gate-rail">VDD</text><text x="360" y="408" textAnchor="middle" className="gate-rail">GND</text><text x="637" y="220" className="gate-rail">Y = {output}</text>
  </Group></svg>;
}

function App() {
  const [mode, setMode] = useState('nmos');
  const [nmosGateVoltage, setNmosGateVoltage] = useState(0.2);
  const [pmosGateVoltage, setPmosGateVoltage] = useState(0.2);
  const [nmosDrainVoltage, setNmosDrainVoltage] = useState(0);
  const [pmosDrainVoltage, setPmosDrainVoltage] = useState(0);
  const [inputA, setInputA] = useState(0);
  const [inputB, setInputB] = useState(0);
  const gateMode = ['not', 'nand', 'nor'].includes(mode);
  const nmos = mode === 'nmos';
  const gateVoltage = nmos ? nmosGateVoltage : pmosGateVoltage;
  const drainVoltage = nmos ? nmosDrainVoltage : pmosDrainVoltage;
  const setGateVoltage = nmos ? setNmosGateVoltage : setPmosGateVoltage;
  const setDrainVoltage = nmos ? setNmosDrainVoltage : setPmosDrainVoltage;
  const signedDrainVoltage = nmos ? drainVoltage : -drainVoltage;
  const threshold = 0.52;
  const channelFormed = gateVoltage > threshold;
  const conducting = channelFormed && drainVoltage > 0.05;
  const knobPosition = `${gateVoltage * 100}%`;
  const gateOutputValue = gateMode ? gateOutput(mode, inputA, inputB) : null;


  return <main className="tutorial-shell">
    <header className="tutorial-header"><a className="tutorial-logo" href="#top">little<span>logic</span></a><span>CMOS · FROM FIRST PRINCIPLES</span></header>
    <section className="tutorial-intro" id="top"><p className="tutorial-kicker">BEFORE 0 AND 1 · BEFORE LOGIC</p><h1>One material.<br /><span>A controllable path.</span></h1><p>Explore a transistor as a physical device first. A small gate voltage changes the channel; the battery and lamp make the result visible.</p></section>
    <nav className="concept-nav" aria-label="Learning path">{modes.map((item, index) => <button type="button" key={item.id} className={mode === item.id ? 'concept-active' : ''} onClick={() => setMode(item.id)}><span>{String(index + 1).padStart(2, '0')}</span>{item.name}</button>)}</nav>

    {!gateMode ? <section className="particle-lesson">
      <div className="particle-heading"><div><p className="tutorial-kicker">{nmos ? 'N-CHANNEL MOSFET' : 'P-CHANNEL MOSFET'} · PHYSICAL PICTURE</p><h2>{nmos ? 'NMOS: build a channel' : 'PMOS: remove the channel'}</h2><p>{nmos ? 'Raise the gate control and watch the path appear.' : 'Lower the gate control and watch the path appear.'}</p></div><span className="particle-step">ONE TRANSISTOR</span></div>
      <div className="particle-layout"><div className="particle-stage"><BatteryLampCircuit type={mode} gateVoltage={gateVoltage} drainVoltage={drainVoltage} /><div className="particle-status"><span className={`state-led${conducting ? ' led-on' : ''}`} /><strong>{conducting ? `CHANNEL + VDS ${signedDrainVoltage > 0 ? '+' : '−'} · CURRENT FLOWS` : channelFormed ? 'CHANNEL EXISTS · VDS IS ZERO' : 'NO INDUCED CHANNEL'}</strong><span>{conducting ? nmos ? 'electrons move source → drain' : 'holes move source → drain' : channelFormed ? 'no source-to-drain push, so no current' : 'gate field has not formed a channel'}</span></div></div>
        <aside className="particle-controls"><p className="tutorial-kicker">YOU CONTROL THE GATE</p><h3>{nmos ? 'Change the electric field.' : 'Change the electric field.'}</h3><p>The insulated gate sets up an electric field. That field controls whether a channel exists between source and drain. A separate voltage across source and drain (VDS) is what pushes charge through an existing channel.</p><label className="slider-label" htmlFor="gate-voltage"><span>Gate-to-source voltage · VGS</span><output>{nmos ? '+' : '−'}{Math.round(gateVoltage * 100)}%</output></label><div className={`gate-slider-wrap${nmos ? '' : ' reverse-gate-slider'}${channelFormed ? ' threshold-crossed' : ''}`} style={{ '--threshold-position': `${threshold * 100}%` }}><input id="gate-voltage" type="range" min="0" max="100" value={Math.round(gateVoltage * 100)} onChange={(event) => setGateVoltage(Number(event.target.value) / 100)} style={{ '--slider-position': `${gateVoltage * 100}%` }} /><span className="threshold-mark" aria-hidden="true" /><span className="threshold-label">Vₜ</span></div><div className={`slider-ends${nmos ? '' : ' reverse-slider-ends'}`}><span>{nmos ? '0%' : '−100%'}</span><span>0%</span></div><p className="threshold-explainer">Vₜ marks the approximate point where a conducting channel starts to form.</p>
          <label className="slider-label second-slider-label" htmlFor="drain-voltage"><span>Drain-to-source voltage · VDS = VD − VS</span><output>{signedDrainVoltage > 0 ? '+' : signedDrainVoltage < 0 ? '−' : ''}{Math.round(Math.abs(signedDrainVoltage) * 100)}%</output></label><input id="drain-voltage" type="range" min="0" max="100" value={Math.round(drainVoltage * 100)} onChange={(event) => setDrainVoltage(Number(event.target.value) / 100)} style={{ '--slider-position': `${drainVoltage * 100}%` }} className={nmos ? '' : 'reverse-drain-slider'} /><div className={`slider-ends${nmos ? '' : ' reverse-slider-ends'}`}><span>{nmos ? '0 VDS' : '−100% VDS'}</span><span>{nmos ? '+100% VDS' : '0 VDS'}</span></div>
          <div className="physical-rule"><span className="rule-glyph">{conducting ? '↔' : channelFormed ? '∥' : '⊣'}</span><p><strong>{conducting ? 'Channel exists and VDS drives current.' : channelFormed ? 'Channel exists, but VDS is zero.' : 'Gate field has not formed a channel.'}</strong><small>{nmos ? 'NMOS channel forms as VGS rises above its threshold.' : 'PMOS channel forms after VGS becomes sufficiently negative relative to its source.'}</small></p></div>
          <div className="flow-key"><span>{nmos ? <i className="electron-swatch" /> : <i className="hole-swatch" />}{nmos ? 'Electrons (−)' : 'Holes (+)'}</span><span><i className="current-swatch" />Conventional current (+)</span></div>
          <p className="accuracy-note">{nmos ? 'Electrons move source → drain through the channel.' : 'Holes move source → drain through the channel; electrons do not represent PMOS conduction here.'} Carriers do not cross the insulated gate. Motion is illustrative, not a device-level simulation.</p></aside></div>
      <div className="particle-footnote"><span>VGS CONTROLS THE CHANNEL · VDS DRIVES CURRENT</span><span>NO ELECTRONS CROSS THE INSULATED GATE</span></div>
    </section> : <section className="gate-explorer"><div className="gate-explorer-copy"><p className="tutorial-kicker">NOW COMBINE THE PATHS</p><h2>{mode.toUpperCase()} gate</h2><p>{mode === 'not' ? 'A PMOS path up and an NMOS path down share one output. They listen to the same input.' : mode === 'nand' ? 'PMOS branches in parallel pull up. NMOS switches in series pull down.' : 'PMOS switches in series pull up. NMOS branches in parallel pull down.'}</p><div className="gate-inputs"><label>A <button type="button" aria-label={`Toggle A, currently ${inputA}`} onClick={() => setInputA(Number(!inputA))}>{inputA}</button></label>{mode !== 'not' && <label>B <button type="button" aria-label={`Toggle B, currently ${inputB}`} onClick={() => setInputB(Number(!inputB))}>{inputB}</button></label>}<span className="gate-output">Y = {gateOutputValue}</span></div><div className="gate-path-note"><span className="state-led led-on" />{gateOutputValue ? 'Pull-up network connects Y to VDD.' : 'Pull-down network connects Y to ground.'}</div></div><div className="gate-diagram-wrap"><GateDiagram gate={mode} a={inputA} b={inputB} /></div></section>}

    <section className="bottom-up-note"><span className="tutorial-kicker">FROM PHYSICS TO LOGIC</span><div><p>A transistor gate controls an electric field. That field changes whether a conducting channel exists. Many microscopic electrons moving through a complete path create current; only later do circuits interpret the resulting voltage as 0 or 1.</p><span>FIELD → CHANNEL → ELECTRON FLOW → VOLTAGE → LOGIC</span></div></section>
    <footer className="tutorial-footer"><span>littlelogic</span><span>FIRST PRINCIPLES, NO SHORTCUTS.</span></footer>
  </main>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
