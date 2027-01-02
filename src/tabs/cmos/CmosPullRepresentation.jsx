import React from 'react';

export default function CmosPullRepresentation({ type, input }) {
  const isPullUp = type === 'up';
  const isConnected = isPullUp ? input === 0 : input === 1;
  const title = isPullUp ? 'Pull Up Representation' : 'Pull Down Representation';
  const explanation = isPullUp
    ? 'PMOS switch from VDD to output'
    : 'NMOS switch from output to ground';
  const upperLabel = isPullUp ? 'VDD' : `OUTPUT · ${isConnected ? 'LOW' : 'FLOATING'}`;
  const lowerLabel = isPullUp ? `OUTPUT · ${isConnected ? 'HIGH' : 'FLOATING'}` : 'GND';
  const description = isPullUp
    ? `Pull-up representation. Input ${input}. The switch is ${isConnected ? 'closed' : 'open'}; output is ${isConnected ? 'high' : 'floating'}.`
    : `Pull-down representation. Input ${input}. The switch is ${isConnected ? 'closed' : 'open'}; output is ${isConnected ? 'low' : 'floating'}.`;

  return (
    <section className={`cmos-pull-representation ${isPullUp ? 'cmos-pull-up' : 'cmos-pull-down'}`}>
      <div className="cmos-pull-heading">
        <div>
          <p className="tutorial-kicker">SIMPLIFIED SWITCH MODEL</p>
          <h3>{title}</h3>
          <p>{explanation}</p>
        </div>
        <span className={`cmos-pull-state${isConnected ? ' is-on' : ''}`}>{isConnected ? 'ON' : 'OFF'}</span>
      </div>

      <svg className="cmos-pull-diagram" viewBox="0 0 360 270" role="img" aria-label={description}>
        <title>{title}</title>
        <path className="cmos-pull-wire" d="M180 46 V100 M180 150 V212" />
        {isConnected && <path className="cmos-pull-wire-active" d="M180 46 V100 M180 100 V150 M180 150 V212" />}
        <line className="cmos-pull-contact" x1="166" y1="100" x2="194" y2="100" />
        <line className="cmos-pull-contact" x1="166" y1="150" x2="194" y2="150" />
        <circle className="cmos-pull-node" cx="180" cy="100" r="4" />
        <circle className="cmos-pull-node" cx="180" cy="150" r="4" />
        {!isConnected && <line className="cmos-pull-switch-lever" x1="180" y1="100" x2="205" y2="126" />}
        {isConnected && <line className="cmos-pull-switch-closed" x1="180" y1="100" x2="180" y2="150" />}

        <path className="cmos-pull-control" d="M42 126 H138" />
        <text className="cmos-pull-input-label" x="28" y="115">INPUT {input}</text>
        <text className="cmos-pull-terminal-label" x="180" y="32" textAnchor="middle">{upperLabel}</text>
        <text className="cmos-pull-terminal-label" x="180" y="240" textAnchor="middle">{lowerLabel}</text>
        {!isPullUp && <path className="cmos-pull-ground" d="M162 216 H198 M168 224 H192 M175 232 H185" />}
      </svg>
    </section>
  );
}
