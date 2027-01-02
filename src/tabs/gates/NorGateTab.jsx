import React, { useState } from 'react';
import './NorGateTab.css';

export default function NorGateTab() {
  const [inputA, setInputA] = useState(0);
  const [inputB, setInputB] = useState(0);
  const pmosAOn = inputA === 0;
  const pmosBOn = inputB === 0;
  const nmosAOn = inputA === 1;
  const nmosBOn = inputB === 1;
  const output = inputA === 0 && inputB === 0 ? 1 : 0;
  const pullUpOn = pmosAOn && pmosBOn;
  const pullDownOn = nmosAOn || nmosBOn;

  return (
    <section className="nor-gate-panel" aria-labelledby="nor-gate-title">
      <div className="nor-gate-heading">
        <p className="tutorial-kicker">CMOS · NOR GATE</p>
        <h2 id="nor-gate-title">NOR gate</h2>
        <p>The output is high only when both inputs are low.</p>
      </div>

      <div className="nor-gate-controls">
        {[['A', inputA, setInputA], ['B', inputB, setInputB]].map(([label, value, setValue]) => (
          <div className="nor-input-control" key={label}>
            <span className="nor-input-label" id={`nor-input-${label.toLowerCase()}-label`}>Input {label}</span>
            <div className="nor-input-segmented" role="group" aria-labelledby={`nor-input-${label.toLowerCase()}-label`}>
              {[0, 1].map((option) => (
                <button
                  type="button"
                  key={option}
                  aria-pressed={value === option}
                  onClick={() => setValue(option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        ))}
        <div className="nor-output" aria-live="polite">
          <span>Output</span>
          <output>{output}</output>
          <small>{output ? 'HIGH' : 'LOW'}</small>
        </div>
      </div>

      <svg
        className="nor-circuit"
        viewBox="-50 0 790 500"
        role="img"
        aria-label={`CMOS NOR gate. Input A ${inputA}, input B ${inputB}, output ${output}. PMOS series path ${pullUpOn ? 'on' : 'off'}, NMOS A ${nmosAOn ? 'on' : 'off'}, NMOS B ${nmosBOn ? 'on' : 'off'}.`}
      >
        <title>CMOS NOR gate circuit</title>
        <desc>Two PMOS transistors are in series between VDD and the output. Two NMOS transistors are in parallel between the output and ground. Each input controls one PMOS and its matching NMOS.</desc>

        <path className="nor-wire" d="M180 55 H440 M310 55 V115 M310 165 V205 M310 255 H490 M310 255 V285 H240 V315 M310 285 H380 V315 M240 365 V405 H380 M310 405 V455" />
        {pullUpOn && <path className="nor-active-wire" d="M180 55 H310 V115 M310 165 V205 M310 255 H490" />}
        {nmosAOn && <path className="nor-active-wire" d="M310 255 V285 H240 V315 M240 365 V405 H310 V455" />}
        {nmosBOn && <path className="nor-active-wire" d="M310 255 V285 H380 V315 M380 365 V405 H310 V455" />}

        <path className="nor-input-wire" d="M-45 140 H256 M90 140 V340 H200 M710 390 H535 V230 H364 M535 390 V340 H420" />
        <circle className="nor-input-junction" cx="90" cy="140" r="4" />
        <circle className="nor-input-junction" cx="535" cy="390" r="4" />
        <circle className="nor-pmos-bubble" cx="263" cy="140" r="7" />
        <circle className="nor-pmos-bubble" cx="357" cy="230" r="7" />

        <line className="nor-gate" x1="270" y1="115" x2="270" y2="165" />
        <line className="nor-channel" x1="310" y1="115" x2="310" y2="165" />
        {pmosAOn && <line className="nor-channel-on" x1="310" y1="115" x2="310" y2="165" />}

        <line className="nor-gate" x1="350" y1="205" x2="350" y2="255" />
        <line className="nor-channel" x1="310" y1="205" x2="310" y2="255" />
        {pmosBOn && <line className="nor-channel-on" x1="310" y1="205" x2="310" y2="255" />}

        <line className="nor-gate" x1="200" y1="315" x2="200" y2="365" />
        <line className="nor-channel" x1="240" y1="315" x2="240" y2="365" />
        {nmosAOn && <line className="nor-channel-on" x1="240" y1="315" x2="240" y2="365" />}

        <line className="nor-gate" x1="420" y1="315" x2="420" y2="365" />
        <line className="nor-channel" x1="380" y1="315" x2="380" y2="365" />
        {nmosBOn && <line className="nor-channel-on" x1="380" y1="315" x2="380" y2="365" />}

        <circle className={`nor-output-node${output ? ' is-high' : ''}`} cx="310" cy="255" r="5" />
        <path className="nor-ground" d="M286 455 H334 M293 463 H327 M301 471 H319" />

        <text className="nor-port-label" x="450" y="60">VDD</text>
        <text className="nor-port-label" x="500" y="260">OUT {output}</text>
        <text className="nor-port-label" x="342" y="465">GND</text>
        <text className="nor-input-value" x="-45" y="130">INPUT A = {inputA}</text>
        <text className="nor-input-value" x="620" y="380">INPUT B = {inputB}</text>

        <text className="nor-device-label" x="280" y="108">PMOS A</text>
        <text className="nor-device-label" x="365" y="218">PMOS B</text>
        <text className="nor-device-label" x="172" y="310">NMOS A</text>
        <text className="nor-device-label" x="385" y="310">NMOS B</text>
      </svg>

      <p className="nor-gate-explanation">Both inputs must be low to turn on the series PMOS path and pull the output high. Either high input turns on its NMOS and creates a parallel path to ground. Green channels show transistors that are on; green wires trace a complete path from VDD or to ground.</p>
    </section>
  );
}
