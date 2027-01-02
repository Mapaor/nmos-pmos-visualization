import React from 'react';

export default function SemiconductorPhysicsTab() {
  return (
    <section className="resource-page" aria-labelledby="semiconductor-physics-title">
      <p className="tutorial-kicker">BEFORE LOGIC · 00</p>
      <h2 id="semiconductor-physics-title">Semiconductor Physics</h2>
      <p>
        What is really an NMOS or PMOS? To fully understand it, learn semiconductor physics. These interactive visual chapters explain the topics very well, from the energy levels of the hydrogen atom to Silicon crystalls, dielectrics, doping, drift and difussion currents, PN junction, diode, etc. being MOSFET the last chapter of the series.
      </p>
      <a
        className="resource-link"
        href="https://learnqm.gatech.edu/Semiconductor-Physics-Visualization/index.html"
        target="_blank"
        rel="noreferrer"
      >
        https://learnqm.gatech.edu/Semiconductor-Physics-Visualization/index.html
      </a>
    </section>
  );
}
