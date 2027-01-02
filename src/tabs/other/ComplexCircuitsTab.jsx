import React from 'react';

const resources = [
  {
    title: 'Nand Game',
    description:
      "Very cool game to learn the basics of arithmetics, relays, processing, memory, etc. The only caveat is you cannot play advanced levels if you don't do the initial ones first.",
    href: 'https://nandgame.com/',
  },
  {
    title: 'Ben Eater',
    description:
      'Ben Eater’s channel is awesome. I discovered it once thanks to a 3Blue1Brown video on quaternions. In this he has a series of building an 8-bit computer, quite crazy.',
    href: 'https://eater.net/8bit',
  },
];

export default function ComplexCircuitsTab() {
  return (
    <section className="resource-page" aria-labelledby="complex-circuits-title">
      <p className="tutorial-kicker">BEYOND LOGIC GATES · 08</p>
      <h2 id="complex-circuits-title">Complex Circuits</h2>
      <p>
        Here are a couple of resources I’ve found useful to understand the immense amount of things you can do if you combine logic gates, clocks, LEDs and other physical elements. At the end of the day all phones and computers consist of a microchip with lots and lots of logic gates.
      </p>
      <div className="resource-list">
        {resources.map((resource) => (
          <article className="resource-item" key={resource.href}>
            <h3>{resource.title}</h3>
            <p>{resource.description}</p>
            <a className="resource-link" href={resource.href} target="_blank" rel="noreferrer">
              {resource.href}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
