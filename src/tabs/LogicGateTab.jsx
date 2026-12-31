import React from 'react';
import { Group } from '@visx/group';
import { LinePath } from '@visx/shape';
import './LogicGateTab.css';

function gateOutput(gate, a, b) {
  if (gate === 'not') return Number(!a);
  if (gate === 'nand') return Number(!(a && b));
  return Number(!(a || b));
}

function GateDiagram({ gate, a, b }) {
  const pmos = gate === 'not' ? [{ x: 360, y: 125, input: a }] : gate === 'nand' ? [{ x: 260, y: 125, input: a }, { x: 460, y: 125, input: b }] : [{ x: 360, y: 100, input: a }, { x: 360, y: 160, input: b }];
  const nmos = gate === 'not' ? [{ x: 360, y: 300, input: a }] : gate === 'nand' ? [{ x: 360, y: 265, input: b }, { x: 360, y: 325, input: a }] : [{ x: 260, y: 300, input: a }, { x: 460, y: 300, input: b }];
  const pOn = pmos.map((transistor) => transistor.input === 0);
  const nOn = nmos.map((transistor) => transistor.input === 1);
  const output = gateOutput(gate, a, b);
  const pPath = gate === 'not' ? pOn[0] : gate === 'nand' ? pOn.some(Boolean) : pOn.every(Boolean);
  const nPath = gate === 'not' ? nOn[0] : gate === 'nand' ? nOn.every(Boolean) : nOn.some(Boolean);
  const wires = gate === 'not'
    ? [[[360, 47], [360, 96], pPath], [[360, 154], [360, 215], pPath], [[360, 215], [360, 271], nPath], [[360, 329], [360, 380], nPath]]
    : gate === 'nand'
      ? [[[360, 47], [360, 70], [260, 70], [460, 70], pPath], [[260, 70], [260, 96], pOn[0]], [[460, 70], [460, 96], pOn[1]], [[260, 154], [260, 215], pOn[0]], [[460, 154], [460, 215], pOn[1]], [[360, 215], [360, 236], nPath], [[360, 294], [360, 296], nPath], [[360, 354], [360, 380], nPath]]
      : [[[360, 47], [360, 71], pPath], [[360, 129], [360, 131], pPath], [[360, 189], [360, 215], pPath], [[190, 215], [530, 215], nPath], [[260, 215], [260, 271], nOn[0]], [[460, 215], [460, 271], nOn[1]], [[260, 329], [260, 380], nOn[0]], [[460, 329], [460, 380], nOn[1]]];

  return <svg className="gate-svg" viewBox="0 0 720 430" role="img" aria-label={`${gate.toUpperCase()} CMOS circuit, output ${output}`}>
    <Group>
      {wires.map((wire, index) => <LinePath key={index} data={wire.slice(0, -1)} x={(point) => point[0]} y={(point) => point[1]} className={`gate-wire${wire[wire.length - 1] ? ' gate-wire-live' : ''}`} />)}
      <line x1="360" y1="215" x2="620" y2="215" className={`gate-wire${output ? ' gate-wire-live' : ''}`} />
      {pmos.map((transistor, index) => <g key={`p${index}`}><line x1={transistor.x} y1={transistor.y - 20} x2={transistor.x} y2={transistor.y + 20} className={`gate-channel${pOn[index] ? ' gate-channel-on' : ''}`} /><line x1={transistor.x - 15} y1={transistor.y - 14} x2={transistor.x - 15} y2={transistor.y + 14} className="gate-control" /><circle cx={transistor.x - 15} cy={transistor.y} r="4" className="gate-bubble" /><text x={transistor.x - 25} y={transistor.y + 4} textAnchor="end" className="gate-input">{index === 0 ? 'A' : 'B'}={transistor.input}</text><text x={transistor.x + 12} y={transistor.y + 4} className="gate-type">P</text></g>)}
      {nmos.map((transistor, index) => <g key={`n${index}`}><line x1={transistor.x} y1={transistor.y - 20} x2={transistor.x} y2={transistor.y + 20} className={`gate-channel${nOn[index] ? ' gate-channel-on' : ''}`} /><line x1={transistor.x - 15} y1={transistor.y - 14} x2={transistor.x - 15} y2={transistor.y + 14} className="gate-control" /><text x={transistor.x - 25} y={transistor.y + 4} textAnchor="end" className="gate-input">{gate === 'nand' && index === 0 ? 'B' : index === 0 ? 'A' : 'B'}={transistor.input}</text><text x={transistor.x + 12} y={transistor.y + 4} className="gate-type">N</text></g>)}
      <text x="360" y="34" textAnchor="middle" className="gate-rail">VDD</text><text x="360" y="408" textAnchor="middle" className="gate-rail">GND</text><text x="637" y="220" className="gate-rail">Y = {output}</text>
    </Group>
  </svg>;
}

export default function LogicGateTab({ gate, inputA, inputB, onInputAChange, onInputBChange }) {
  const output = gateOutput(gate, inputA, inputB);
  const description = gate === 'not'
    ? 'A PMOS path up and an NMOS path down share one output. They listen to the same input.'
    : gate === 'nand'
      ? 'PMOS branches in parallel pull up. NMOS switches in series pull down.'
      : 'PMOS switches in series pull up. NMOS branches in parallel pull down.';

  return <section className="gate-explorer logic-gate-tab">
    <div className="gate-explorer-copy">
      <p className="tutorial-kicker">NOW COMBINE THE PATHS</p><h2>{gate.toUpperCase()} gate</h2><p>{description}</p>
      <div className="gate-inputs">
        <label>A <button type="button" aria-label={`Toggle A, currently ${inputA}`} onClick={() => onInputAChange(Number(!inputA))}>{inputA}</button></label>
        {gate !== 'not' && <label>B <button type="button" aria-label={`Toggle B, currently ${inputB}`} onClick={() => onInputBChange(Number(!inputB))}>{inputB}</button></label>}
        <span className="gate-output">Y = {output}</span>
      </div>
      <div className="gate-path-note"><span className="state-led led-on" />{output ? 'Pull-up network connects Y to VDD.' : 'Pull-down network connects Y to ground.'}</div>
    </div>
    <div className="gate-diagram-wrap"><GateDiagram gate={gate} a={inputA} b={inputB} /></div>
  </section>;
}
