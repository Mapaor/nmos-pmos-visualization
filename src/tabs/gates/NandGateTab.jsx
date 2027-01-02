import React, { useState } from 'react';
import './NandGateTab.css';

export default function NandGateTab() {
  const [inputA, setInputA] = useState(0);
  const [inputB, setInputB] = useState(0);
  const pmosAOn = inputA === 0;
  const pmosBOn = inputB === 0;
  const nmosAOn = inputA === 1;
  const nmosBOn = inputB === 1;
  const output = inputA && inputB ? 0 : 1;
  const pullDownOn = nmosAOn && nmosBOn;

  return (
    <section className="nand-gate-panel" aria-labelledby="nand-gate-title">
      <div className="nand-gate-heading">
        <p className="tutorial-kicker">CMOS · NAND GATE</p>
        <h2 id="nand-gate-title">NAND gate</h2>
        <p>The output is low only when both inputs are high.</p>
      </div>

      <div className="nand-gate-controls">
        {[['A', inputA, setInputA], ['B', inputB, setInputB]].map(([label, value, setValue]) => (
          <div className="nand-input-control" key={label}>
            <span className="nand-input-label" id={`nand-input-${label.toLowerCase()}-label`}>Input {label}</span>
            <div className="nand-input-segmented" role="group" aria-labelledby={`nand-input-${label.toLowerCase()}-label`}>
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
        <div className="nand-output" aria-live="polite">
          <span>Output</span>
          <output>{output}</output>
          <small>{output ? 'HIGH' : 'LOW'}</small>
        </div>
      </div>

      <svg
        className="nand-circuit"
        viewBox="-50 0 790 500"
        role="img"
        aria-label={`CMOS NAND gate. Input A ${inputA}, input B ${inputB}, output ${output}. PMOS A ${pmosAOn ? 'on' : 'off'}, PMOS B ${pmosBOn ? 'on' : 'off'}, NMOS series path ${pullDownOn ? 'on' : 'off'}.`}
      >
        <title>CMOS NAND gate circuit</title>
        <desc>Two PMOS transistors are in parallel between VDD and the output. Two NMOS transistors are in series between the output and ground. Each input wire splits to the gates of its matching PMOS and NMOS transistors.</desc>

        <path className="nand-wire" d="M180 55 H440 M240 55 V115 M240 165 V230 M380 55 V115 M380 165 V230 M240 230 H670 M310 230 V285 M310 335 V375 M310 425 V465" />
        {pmosAOn && <path className="nand-active-wire" d="M180 55 H240 V115 M240 165 V230" />}
        {pmosBOn && <path className="nand-active-wire" d="M180 55 H380 V115 M380 165 V230" />}
        {output === 1 && <path className="nand-active-wire" d={pmosAOn ? 'M240 230 H670' : 'M310 230 H670'} />}
        {pullDownOn && <path className="nand-active-wire" d="M310 230 V285 M310 335 V375 M310 425 V465" />}

        <path className="nand-input-wire" d="M-45 140 H186 M90 140 V310 H250 M434 140 H535 V400 H370 M535 400 H710" />
        <circle className="nand-input-junction" cx="90" cy="140" r="4" />
        <circle className="nand-input-junction" cx="535" cy="400" r="4" />
        <circle className="nand-pmos-bubble" cx="193" cy="140" r="7" />
        <circle className="nand-pmos-bubble" cx="427" cy="140" r="7" />

        <line className="nand-gate" x1="200" y1="115" x2="200" y2="165" />
        <line className="nand-channel" x1="240" y1="115" x2="240" y2="165" />
        {pmosAOn && <line className="nand-channel-on" x1="240" y1="115" x2="240" y2="165" />}

        <line className="nand-gate" x1="420" y1="115" x2="420" y2="165" />
        <line className="nand-channel" x1="380" y1="115" x2="380" y2="165" />
        {pmosBOn && <line className="nand-channel-on" x1="380" y1="115" x2="380" y2="165" />}

        <line className="nand-gate" x1="250" y1="285" x2="250" y2="335" />
        <line className="nand-channel" x1="310" y1="285" x2="310" y2="335" />
        {nmosAOn && <line className="nand-channel-on" x1="310" y1="285" x2="310" y2="335" />}

        <line className="nand-gate" x1="370" y1="375" x2="370" y2="425" />
        <line className="nand-channel" x1="310" y1="375" x2="310" y2="425" />
        {nmosBOn && <line className="nand-channel-on" x1="310" y1="375" x2="310" y2="425" />}

        <circle className={`nand-output-node${output ? ' is-high' : ''}`} cx="310" cy="230" r="5" />
        <path className="nand-ground" d="M286 465 H334 M293 473 H327 M301 481 H319" />

        <text className="nand-port-label" x="450" y="60">VDD</text>
        <text className="nand-port-label" x="680" y="235">OUT {output}</text>
        <text className="nand-port-label" x="342" y="475">GND</text>
        <text className="nand-input-value" x="-45" y="130">INPUT A = {inputA}</text>
        <text className="nand-input-value" x="620" y="390">INPUT B = {inputB}</text>

        <text className="nand-device-label" x="250" y="105">PMOS A</text>
        <text className="nand-device-label" x="390" y="105">PMOS B</text>
        <text className="nand-device-label" x="325" y="315">NMOS A</text>
        <text className="nand-device-label" x="325" y="405">NMOS B</text>
      </svg>

      <p className="nand-gate-explanation">Either low input turns on a PMOS path to the output. Both inputs must be high to complete the NMOS path to ground. Green channels show transistors that are on; green wires trace the complete path to the output.</p>
    </section>
  );
}
