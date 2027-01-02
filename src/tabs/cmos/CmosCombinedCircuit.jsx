import React, { useState } from 'react';

export default function CmosCombinedCircuit() {
  const [input, setInput] = useState(0);
  const pmosOn = input === 0;
  const nmosOn = input === 1;
  const output = pmosOn ? 1 : 0;

  return (
    <section className="cmos-combined-panel" aria-labelledby="cmos-combined-title">
      <div className="cmos-combined-heading">
        <p className="tutorial-kicker">COMPLEMENTARY SWITCHING</p>
        <h2 id="cmos-combined-title">CMOS inverter</h2>
        <p>One shared input controls both transistors and produces the opposite output.</p>
      </div>

      <div className="cmos-combined-controls">
        <div className="cmos-combined-input-control">
          <div className="slider-label">
            <span id="cmos-combined-input-label">Shared input</span>
            <output>{input}</output>
          </div>
          <div className="input-segmented" role="group" aria-labelledby="cmos-combined-input-label">
            <button type="button" aria-pressed={input === 0} onClick={() => setInput(0)}>0</button>
            <button type="button" aria-pressed={input === 1} onClick={() => setInput(1)}>1</button>
          </div>
        </div>
        <div className="cmos-combined-output" aria-live="polite">
          <span>Output</span>
          <output>{output}</output>
          <small>{output === 1 ? 'HIGH' : 'LOW'}</small>
        </div>
      </div>

      <svg
        className="cmos-combined-circuit"
        viewBox="0 0 760 500"
        role="img"
        aria-label={`CMOS inverter. Input ${input}. PMOS ${pmosOn ? 'on' : 'off'}, NMOS ${nmosOn ? 'on' : 'off'}, output ${output}.`}
      >
        <title>CMOS inverter circuit</title>
        <desc>A PMOS connects the output to VDD when the shared input is low. An NMOS connects the output to ground when the shared input is high.</desc>

        <path className="cmos-combined-wire" d="M330 72 H430 M380 72 V180 M380 240 V290 H575 M380 290 V340 M380 400 V430" />
        {pmosOn && <path className="cmos-combined-active-wire" d="M380 72 V180 M380 240 V290" />}
        {nmosOn && <path className="cmos-combined-active-wire" d="M380 290 V340 M380 400 V430" />}

        <path className="cmos-combined-input-wire" d="M145 210 V370 M80 290 H145 M145 210 H330 M145 370 H330" />
        <circle className="cmos-combined-node" cx="145" cy="210" r="4" />
        <circle className="cmos-combined-node" cx="145" cy="370" r="4" />

        <line className="cmos-combined-gate" x1="330" y1="180" x2="330" y2="240" />
        <circle className="cmos-combined-gate-bubble" cx="347" cy="210" r="8" />
        <line className="cmos-combined-channel" x1="380" y1="180" x2="380" y2="240" />
        {pmosOn && <line className="cmos-combined-channel-on" x1="380" y1="180" x2="380" y2="240" />}

        <line className="cmos-combined-gate" x1="330" y1="340" x2="330" y2="400" />
        <line className="cmos-combined-channel" x1="380" y1="340" x2="380" y2="400" />
        {nmosOn && <line className="cmos-combined-channel-on" x1="380" y1="340" x2="380" y2="400" />}

        <circle className="cmos-combined-output-node" cx="380" cy="290" r="5" />
        <path className="cmos-combined-ground" d="M356 446 H404 M363 454 H397 M371 462 H389" />

        <text className="cmos-combined-port-label" x="455" y="78">VDD</text>
        <text className="cmos-combined-input-label" x="24" y="295">INPUT {input}</text>
        <text className="cmos-combined-device-label" x="470" y="202">PMOS</text>
        <text className={`cmos-combined-state${pmosOn ? ' is-on' : ''}`} x="470" y="222">{pmosOn ? 'ON' : 'OFF'}</text>
        <text className="cmos-combined-device-label" x="470" y="362">NMOS</text>
        <text className={`cmos-combined-state${nmosOn ? ' is-on' : ''}`} x="470" y="382">{nmosOn ? 'ON' : 'OFF'}</text>
        <text className="cmos-combined-port-label" x="595" y="295">OUTPUT {output}</text>
        <text className="cmos-combined-port-label" x="416" y="466">GND</text>
      </svg>
    </section>
  );
}
