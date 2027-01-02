import React from 'react';

export default function CmosPullRepresentation({ type, input }) {
  const isPullUp = type === 'up';
  const isConnected = isPullUp ? input === 0 : input === 1;
  const device = isPullUp ? 'PMOS' : 'NMOS';
  const title = isPullUp ? 'Pull Up Representation' : 'Pull Down Representation';
  const explanation = isPullUp
    ? 'PMOS path from VDD to output'
    : 'NMOS path from output to ground';
  const upperLabel = isPullUp ? 'VDD' : `OUTPUT · ${isConnected ? 'LOW' : 'FLOATING'}`;
  const lowerLabel = isPullUp ? `OUTPUT · ${isConnected ? 'HIGH' : 'FLOATING'}` : 'GND';
  const description = isPullUp
    ? `Pull-up representation with a PMOS. Input ${input}. The PMOS is ${isConnected ? 'on' : 'off'}; output is ${isConnected ? 'high' : 'floating'}.`
    : `Pull-down representation with an NMOS. Input ${input}. The NMOS is ${isConnected ? 'on' : 'off'}; output is ${isConnected ? 'low' : 'floating'}.`;

  return (
    <section className={`cmos-pull-representation ${isPullUp ? 'cmos-pull-up' : 'cmos-pull-down'}`}>
      <div className="cmos-pull-heading">
        <div>
          <p className="tutorial-kicker">{isPullUp ? 'CMOS PULL-UP PATH' : 'CMOS PULL-DOWN PATH'}</p>
          <h3>{title}</h3>
          <p>{explanation}</p>
        </div>
        <span className={`cmos-pull-state${isConnected ? ' is-on' : ''}`}>{isConnected ? 'ON' : 'OFF'}</span>
      </div>

      <svg className="cmos-pull-diagram" viewBox="0 0 360 270" role="img" aria-label={description}>
        <title>{title}</title>
        <desc>{description}</desc>

        <path className="cmos-combined-wire" d="M180 46 V100 M180 150 V212" />
        {isConnected && <path className="cmos-combined-active-wire" d="M180 46 V100 M180 150 V212" />}
        <path className="cmos-combined-input-wire" d="M68 126 H140" />
        <line className="cmos-combined-gate" x1="140" y1="100" x2="140" y2="150" />
        {isPullUp && <circle className="cmos-combined-gate-bubble" cx="155" cy="126" r="7" />}
        <line className="cmos-combined-channel" x1="180" y1="100" x2="180" y2="150" />
        {isConnected && <line className="cmos-combined-channel-on" x1="180" y1="100" x2="180" y2="150" />}
        {!isPullUp && <path className="cmos-combined-ground" d="M162 216 H198 M168 224 H192 M175 232 H185" />}

        <text className="cmos-combined-input-label" x="20" y="116">INPUT {input}</text>
        <text className="cmos-combined-port-label" x="180" y="32" textAnchor="middle">{upperLabel}</text>
        <text className={`cmos-combined-state${isConnected ? ' is-on' : ''}`} x="230" y="130">{device} · {isConnected ? 'ON' : 'OFF'}</text>
        <text className="cmos-combined-port-label" x="180" y="246" textAnchor="middle">{lowerLabel}</text>
      </svg>
    </section>
  );
}
