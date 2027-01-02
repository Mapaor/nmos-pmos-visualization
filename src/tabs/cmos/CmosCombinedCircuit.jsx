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
        viewBox="0 0 580 440"
        role="img"
        aria-label={`CMOS inverter. Input ${input}. PMOS ${pmosOn ? 'on' : 'off'}, NMOS ${nmosOn ? 'on' : 'off'}, output ${output}.`}
      >
        <title>CMOS inverter circuit</title>
        <desc>A PMOS pull-up branch connects the output to VDD when the shared input is low. An NMOS pull-down branch connects the output to ground when the shared input is high.</desc>

        <path className="cmos-combined-wire" d="M220 55 H320 M270 55 V110 M270 160 V210 H420 M270 210 V250 M270 300 V376" />
        {pmosOn && <path className="cmos-combined-active-wire" d="M270 55 V110 M270 160 V210 H420" />}
        {nmosOn && <path className="cmos-combined-active-wire" d="M270 210 H420 M270 210 V250 M270 300 V376" />}

        <path className="cmos-combined-input-wire" d="M100 135 V275 M60 210 H100 M100 135 H220 M100 275 H220" />

        <text className="cmos-combined-input-label" x="160" y="131" textAnchor="middle">{input}</text>
        <circle className="cmos-combined-node" cx="100" cy="210" r="4" />

        <text className="cmos-combined-input-label" x="160" y="287" textAnchor="middle">{input}</text>

        <line className="cmos-combined-gate" x1="220" y1="110" x2="220" y2="160" />
        <circle className="cmos-combined-gate-bubble" cx="212" cy="135" r="7" />
        <line className="cmos-combined-channel" x1="270" y1="110" x2="270" y2="160" />
        {pmosOn && <line className="cmos-combined-channel-on" x1="270" y1="110" x2="270" y2="160" />}

        <line className="cmos-combined-gate" x1="220" y1="250" x2="220" y2="300" />
        <line className="cmos-combined-channel" x1="270" y1="250" x2="270" y2="300" />
        {nmosOn && <line className="cmos-combined-channel-on" x1="270" y1="250" x2="270" y2="300" />}

        <circle className="cmos-combined-output-node" cx="270" cy="210" r="5" />
        <path className="cmos-combined-ground" d="M246 376 H294 M253 384 H287 M261 392 H279" />

        <text className="cmos-combined-port-label" x="345" y="60">VDD</text>
        <text className="cmos-combined-input-label" x="3" y="215">INPUT {input}</text>

        <text className="cmos-combined-device-label" x="295" y="132">PMOS</text>
        <text className={`cmos-combined-state${pmosOn ? ' is-on' : ''}`} x="295" y="150">{pmosOn ? 'ON' : 'OFF'}</text>

        <text className="cmos-combined-device-label" x="295" y="272">NMOS</text>
        <text className={`cmos-combined-state${nmosOn ? ' is-on' : ''}`} x="295" y="290">{nmosOn ? 'ON' : 'OFF'}</text>
        <text className="cmos-combined-port-label" x="435" y="215">OUTPUT {output}</text>
        <text className="cmos-combined-port-label" x="307" y="385">GND</text>
      </svg>
    </section>
  );
}
