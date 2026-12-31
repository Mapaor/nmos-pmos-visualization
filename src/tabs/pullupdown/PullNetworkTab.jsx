import React, { useState } from 'react';
import './PullNetworkTab.css';

const networkLessons = {
  'pull-up': {
    name: 'Pull-Up',
    device: 'PMOS',
    kicker: 'NETWORK 01 · PMOS PATH',
    short: 'A PMOS network connects the output to the positive supply when its input is low.',
    onInput: 0,
    onState: 'ON',
    onOutput: 'HIGH',
    rail: 'VDD',
    direction: 'up',
    explanation: (input) => input === 0
      ? 'A is 0, so the PMOS turns on. A conducting path connects Y to VDD and pulls the output high.'
      : 'A is 1, so the PMOS turns off. This network no longer connects Y to VDD; by itself, it does not pull Y low.',
    rows: [
      { input: 0, transistor: 'ON', output: 'HIGH' },
      { input: 1, transistor: 'OFF', output: 'FLOAT' },
    ],
  },
  'pull-down': {
    name: 'Pull-Down',
    device: 'NMOS',
    kicker: 'NETWORK 02 · NMOS PATH',
    short: 'An NMOS network connects the output to ground when its input is high.',
    onInput: 1,
    onState: 'ON',
    onOutput: 'LOW',
    rail: 'GND',
    direction: 'down',
    explanation: (input) => input === 1
      ? 'A is 1, so the NMOS turns on. A conducting path connects Y to ground and pulls the output low.'
      : 'A is 0, so the NMOS turns off. This network no longer connects Y to ground; by itself, it does not pull Y high.',
    rows: [
      { input: 0, transistor: 'OFF', output: 'FLOAT' },
      { input: 1, transistor: 'ON', output: 'LOW' },
    ],
  },
};

function PullNetworkDiagram({ mode, input, conducting, output }) {
  const lesson = networkLessons[mode];
  const pullUp = mode === 'pull-up';
  const activeClass = conducting ? ' network-wire-live' : '';
  const channelClass = conducting ? ' network-channel-on' : '';

  return (
    <svg
      className="pull-network-diagram"
      viewBox="0 0 700 390"
      role="img"
      aria-label={`${lesson.name} circuit. Input A is ${input}. The ${lesson.device} transistor is ${conducting ? 'on' : 'off'} and output Y is ${output.toLowerCase()}.`}
    >
      <text x="360" y="34" textAnchor="middle" className="network-rail-label">
        {pullUp ? 'POSITIVE SUPPLY' : 'OUTPUT NODE'}
      </text>
      {pullUp ? (
        <>
          <text x="360" y="54" textAnchor="middle" className="network-rail">VDD</text>
          <line x1="360" y1="62" x2="360" y2="145" className={`network-wire${activeClass}`} />
        </>
      ) : (
        <>
          <line x1="360" y1="62" x2="360" y2="145" className={`network-wire${activeClass}`} />
          <line x1="360" y1="62" x2="540" y2="62" className={`network-wire${activeClass}`} />
          <circle cx="360" cy="62" r="5" className={`network-node${conducting ? ' network-node-live' : ''}`} />
          <circle cx="540" cy="62" r="6" className={`network-output-node${conducting ? ' network-output-live' : ''}`} />
          <text x="560" y="67" className="network-rail">Y</text>
        </>
      )}

      <line x1="360" y1="145" x2="360" y2="162" className={`network-channel${channelClass}`} />
      {!conducting && <line x1="360" y1="187" x2="360" y2="205" className="network-channel" />}
      {conducting && <line x1="360" y1="162" x2="360" y2="205" className={`network-channel${channelClass}`} />}
      {!conducting && <line x1="360" y1="163" x2="351" y2="178" className="network-switch-blade" />}
      <line x1="324" y1="153" x2="324" y2="197" className="network-gate" />
      <line x1="105" y1="175" x2="292" y2="175" className="network-input-wire" />
      {pullUp && <circle cx="306" cy="175" r="6" className="network-gate-bubble" />}
      <text x="98" y="151" textAnchor="middle" className="network-label">INPUT A = {input}</text>
      <text x="98" y="165" textAnchor="middle" className="network-input-voltage-label">VG = {input === 0 ? '0 V' : 'VDD'}</text>
      <text x="277" y="215" textAnchor="middle" className="network-device-label">GATE</text>
      <text x="386" y="180" className="network-device-label">{lesson.device}</text>

      {pullUp ? (
        <>
          <line x1="360" y1="205" x2="360" y2="285" className={`network-wire${activeClass}`} />
          <line x1="360" y1="285" x2="540" y2="285" className={`network-wire${activeClass}`} />
          <circle cx="360" cy="285" r="5" className={`network-node${conducting ? ' network-node-live' : ''}`} />
          <circle cx="540" cy="285" r="6" className={`network-output-node${conducting ? ' network-output-live' : ''}`} />
          <text x="560" y="290" className="network-rail">Y</text>
          <text x="360" y="326" textAnchor="middle" className="network-state-label">Y IS {output}</text>
        </>
      ) : (
        <>
          <line x1="360" y1="205" x2="360" y2="302" className={`network-wire${activeClass}`} />
          <line x1="340" y1="310" x2="380" y2="310" className="network-ground" />
          <line x1="346" y1="318" x2="374" y2="318" className="network-ground" />
          <line x1="352" y1="326" x2="368" y2="326" className="network-ground" />
          <text x="360" y="356" textAnchor="middle" className="network-rail">GND</text>
          <text x="360" y="96" textAnchor="middle" className="network-state-label">Y IS {output}</text>
        </>
      )}
    </svg>
  );
}

export default function PullNetworkTab({ mode }) {
  const lesson = networkLessons[mode];
  const [input, setInput] = useState(0);
  const conducting = input === lesson.onInput;
  const output = conducting ? lesson.onOutput : 'FLOATING';

  return (
    <section className={`pull-network-lesson ${mode}-lesson`}>
      <div className="pull-network-heading">
        <div>
          <p className="tutorial-kicker">{lesson.kicker}</p>
          <h2>{lesson.name} network</h2>
          <p>{lesson.short}</p>
        </div>
        <span className="pull-network-step">ONE TRANSISTOR · ONE PATH</span>
      </div>

      <div className="pull-network-layout">
        <div className="pull-network-stage">
          <PullNetworkDiagram mode={mode} input={input} conducting={conducting} output={output} />
          <div className="pull-network-caption">
            <span className={`network-status-dot${conducting ? ' network-status-on' : ''}`} />
            {conducting ? `${lesson.device} path is conducting` : `${lesson.device} path is open`}
          </div>
        </div>

        <aside className="pull-network-controls">
          <p className="tutorial-kicker">TRY IT</p>
          <h3>Change the input.</h3>
          <p>Set A to 0 or 1. Watch the transistor switch and follow the only path this network can make.</p>

          <div className="network-input-control" role="group" aria-label="Set input A">
            <span>INPUT A</span>
            {[0, 1].map((value) => (
              <button
                type="button"
                key={value}
                aria-pressed={input === value}
                className={input === value ? 'network-input-selected' : ''}
                onClick={() => setInput(value)}
              >
                {value}
              </button>
            ))}
          </div>

          <div className="network-voltage-rule">
            <span>WHY THE INPUT SWITCHES IT</span>
            {mode === 'pull-up' ? (
              <>
                <p>Logic 0 means 0 V; logic 1 means VDD. The PMOS source stays at VDD.</p>
                <p className={input === 0 ? 'network-voltage-case network-voltage-case-active' : 'network-voltage-case'}><strong>A = 0:</strong> V<sub>G</sub> = 0 V, so V<sub>GS</sub> = 0 − VDD = −VDD. That is below the negative PMOS threshold V<sub>TP</sub> (V<sub>GS</sub> &lt; V<sub>TP</sub>), so it turns on.</p>
                <p className={input === 1 ? 'network-voltage-case network-voltage-case-active' : 'network-voltage-case'}><strong>A = 1:</strong> V<sub>G</sub> = VDD, so V<sub>GS</sub> = VDD − VDD = 0 V. 0 V is above the negative threshold V<sub>TP</sub>, so the PMOS is off.</p>
              </>
            ) : (
              <>
                <p>Logic 0 means 0 V; logic 1 means VDD. The NMOS source stays at ground (0 V).</p>
                <p className={input === 0 ? 'network-voltage-case network-voltage-case-active' : 'network-voltage-case'}><strong>A = 0:</strong> V<sub>G</sub> = 0 V, so V<sub>GS</sub> = 0 − 0 = 0 V. V<sub>GS</sub> is below the positive NMOS threshold V<sub>TN</sub>, so it is off.</p>
                <p className={input === 1 ? 'network-voltage-case network-voltage-case-active' : 'network-voltage-case'}><strong>A = 1:</strong> V<sub>G</sub> = VDD, so V<sub>GS</sub> = VDD − 0 = VDD. VDD exceeds the NMOS threshold V<sub>TN</sub>, so it turns on.</p>
              </>
            )}
          </div>

          <div className="network-result" aria-live="polite">
            <span>OUTPUT Y</span>
            <strong className={`network-result-${output.toLowerCase()}`}>{output}</strong>
          </div>
          <p className="network-explanation" aria-live="polite">{lesson.explanation(input)}</p>

          <table className="network-truth-table">
            <caption>One network on its own</caption>
            <thead><tr><th scope="col">A</th><th scope="col">{lesson.device}</th><th scope="col">Y</th></tr></thead>
            <tbody>
              {lesson.rows.map((row) => (
                <tr key={row.input} className={input === row.input ? 'network-row-active' : ''}>
                  <th scope="row">{row.input}</th><td>{row.transistor}</td><td>{row.output}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </aside>
      </div>

      <div className="pull-network-footnote">
        <span>IMPORTANT DISTINCTION</span>
        <p><strong>FLOATING is not the same as LOW.</strong> When this transistor is off, this network alone does not set Y. CMOS pairs pull-up and pull-down paths so the output can be driven in both states.</p>
      </div>
    </section>
  );
}
