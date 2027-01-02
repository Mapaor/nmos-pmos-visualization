import React, { useState } from 'react';
import './AllGatesTab.css';

const gates = [
  {
    id: 'and',
    name: 'AND',
    construction: 'NAND + NOT',
    explanation: 'The NAND output is 1 for inputs 00, 01, and 10, so the following NOT gate makes the final output 0. For inputs 11, NAND outputs 0 and NOT turns it into 1. The final AND output is 1 only when both inputs are 1.',
  },
  {
    id: 'or',
    name: 'OR',
    construction: 'NOR + NOT',
    explanation: 'NOR gives the opposite of OR. Add a NOT gate to invert it again: the output is 1 when either input is 1, including when both inputs are 1.',
  },
  {
    id: 'xor',
    name: 'XOR',
    construction: 'FOUR NAND GATES',
    explanation: 'XOR means exclusive OR: the output is 1 when the inputs are different. The first NAND produces a shared intermediate signal. The next two NANDs combine it with A and B, and the final NAND combines their outputs.',
  },
  {
    id: 'xnor',
    name: 'XNOR',
    construction: 'FOUR NAND GATES + NOT',
    explanation: 'XNOR is the opposite of XOR. Add a NOT gate to the XOR circuit and the output becomes 1 when the two inputs are the same: both 0 or both 1.',
  },
  {
    id: 'buffer',
    name: 'Buffer',
    construction: 'NOT + NOT',
    explanation: 'The first NOT flips the input, and the second flips it back. Two inversions cancel, so the output always matches the input.',
  },
  {
    id: 'not',
    name: 'NOT from NOR',
    construction: 'NOR WITH TIED INPUTS',
    explanation: 'Connect A to both inputs of a NOR gate. When A is 0, both NOR inputs are 0 and the output is 1. When A is 1, both NOR inputs are 1 and the output is 0. The result is NOT A.',
  },
];

function Wire({ d, value }) {
  return <path className={`all-gates-wire${value ? ' is-high' : ''}`} d={d} />;
}

function Junction({ x, y, value }) {
  return <circle className={`all-gates-junction${value ? ' is-high' : ''}`} cx={x} cy={y} r="4" />;
}

function GateSymbol({ type, x, y }) {
  return (
    <g className="all-gates-symbol" transform={`translate(${x} ${y})`}>
      {type === 'not' ? (
        <>
          <path d="M0 -30 L72 0 L0 30 Z M84 0 H96" />
          <circle cx="78" cy="0" r="6" />
        </>
      ) : (
        <>
          {type === 'nand' ? (
            <path d="M0 -32 H48 A32 32 0 0 1 48 32 H0 Z" />
          ) : (
            <path d="M0 -16 H4.25 M0 16 H4.25 M-10 -32 Q48 -32 80 0 Q48 32 -10 32 Q28 0 -10 -32 Z" />
          )}
          <circle cx="86" cy="0" r="6" />
          <path d="M92 0 H96" />
        </>
      )}
      <text x="38" y="52" textAnchor="middle">{type.toUpperCase()}</text>
    </g>
  );
}

function GateDiagram({ id, name, inputA, inputB, output }) {
  const isXor = id === 'xor' || id === 'xnor';
  const firstNand = Number(!(inputA && inputB));
  const firstNor = Number(!(inputA || inputB));
  const upperNand = Number(!(inputA && firstNand));
  const lowerNand = Number(!(inputB && firstNand));
  const xorOutput = Number(!(upperNand && lowerNand));

  return (
    <div className="all-gates-diagram-scroll" role="region" aria-label={`${name} circuit diagram`} tabIndex={0}>
      <svg className={`all-gates-diagram${isXor ? ' is-wide' : ''}`} viewBox={isXor ? '0 0 900 330' : '0 0 620 210'} role="img" aria-labelledby={`all-${id}-diagram-title all-${id}-diagram-description`}>
        <title id={`all-${id}-diagram-title`}>{`${name} built from known logic gates`}</title>
        <desc id={`all-${id}-diagram-description`}>{gates.find((gate) => gate.id === id).explanation} Input A is {inputA}.{id !== 'buffer' && id !== 'not' ? ` Input B is ${inputB}.` : ''} Output is {output}. Green wires carry 1; gray wires carry 0.</desc>
        {isXor ? (
          <>
            <Wire d="M60 80 H120 V144 H150 M120 80 H290 V74 H330" value={inputA} />
            <Wire d="M60 240 H100 V176 H150 M100 240 V280 H290 V246 H330" value={inputB} />
            <Wire d="M246 160 H270 V106 H330 M270 160 V214 H330" value={firstNand} />
            <Wire d="M426 90 H470 V144 H510" value={upperNand} />
            <Wire d="M426 230 H490 V176 H510" value={lowerNand} />
            <Wire d={id === 'xnor' ? 'M606 160 H680' : 'M606 160 H800'} value={xorOutput} />
            {id === 'xnor' && <Wire d="M776 160 H800" value={output} />}
            <Junction x={120} y={80} value={inputA} />
            <Junction x={100} y={240} value={inputB} />
            <Junction x={270} y={160} value={firstNand} />
            <GateSymbol type="nand" x={150} y={160} />
            <GateSymbol type="nand" x={330} y={90} />
            <GateSymbol type="nand" x={330} y={230} />
            <GateSymbol type="nand" x={510} y={160} />
            {id === 'xnor' && <GateSymbol type="not" x={680} y={160} />}
            <text x="15" y="85">A = {inputA}</text>
            <text x="15" y="245">B = {inputB}</text>
            <text x="815" y="165">OUT = {output}</text>
          </>
        ) : (
          <>
            {id === 'and' || id === 'or' ? (
              <>
                <Wire d="M80 60 H150 V89 H200" value={inputA} />
                <Wire d="M80 150 H150 V121 H200" value={inputB} />
                <Wire d="M296 105 H360" value={id === 'and' ? firstNand : firstNor} />
                <Wire d="M456 105 H510" value={output} />
                <GateSymbol type={id === 'and' ? 'nand' : 'nor'} x={200} y={105} />
                <GateSymbol type="not" x={360} y={105} />
                <text x="30" y="65">A = {inputA}</text>
                <text x="30" y="155">B = {inputB}</text>
                <text x="328" y="91" textAnchor="middle">{id === 'and' ? firstNand : firstNor}</text>
              </>
            ) : id === 'not' ? (
              <>
                <Wire d="M80 105 H180 M180 105 V89 H260 M180 105 V121 H260" value={inputA} />
                <Wire d="M356 105 H510" value={output} />
                <Junction x={180} y={105} value={inputA} />
                <GateSymbol type="nor" x={260} y={105} />
                <text x="30" y="110">A = {inputA}</text>
              </>
            ) : (
              <>
                <Wire d="M80 105 H200" value={inputA} />
                <Wire d="M296 105 H360" value={Number(!inputA)} />
                <Wire d="M456 105 H510" value={output} />
                <GateSymbol type="not" x={200} y={105} />
                <GateSymbol type="not" x={360} y={105} />
                <text x="30" y="110">A = {inputA}</text>
              </>
            )}
            <text x="525" y="110">OUT = {output}</text>
          </>
        )}
      </svg>
    </div>
  );
}

function LogicSymbol({ type }) {
  const isUnary = type === 'not' || type === 'buffer';
  const isExclusive = type === 'xor' || type === 'xnor';
  const descriptions = {
    and: 'An AND gate with a flat input side and a rounded output side. The output is A AND B.',
    or: 'An OR gate with a curved input side and a pointed output side. The output is A OR B.',
    xor: 'An XOR gate shaped like OR with an extra curved line at its inputs. The output is 1 when A and B differ.',
    xnor: 'An XOR gate with a small inversion circle at its output. The output is 1 when A and B are the same.',
    buffer: 'A triangle without an inversion circle. The output equals input A.',
    not: 'A triangle with a small inversion circle at its output. The output is NOT A.',
  };
  const outputLabel = type === 'buffer' ? 'A' : type === 'not' ? 'NOT A' : `A ${type.toUpperCase()} B`;

  return (
    <div className="all-gates-logic-symbol-wrap">
      <p className="tutorial-kicker">LOGIC SYMBOL</p>
      <svg className="all-gates-logic-symbol" viewBox="0 0 360 120" role="img" aria-labelledby={`all-${type}-symbol-title all-${type}-symbol-description`}>
        <title id={`all-${type}-symbol-title`}>{`${type === 'buffer' ? 'Buffer' : type.toUpperCase()} logic symbol`}</title>
        <desc id={`all-${type}-symbol-description`}>{descriptions[type]}</desc>
        {isUnary ? (
          <>
            <path d="M55 60 H112 M112 20 L112 100 L181.3 60 Z" />
            {type === 'not' ? (
              <>
                <circle cx="193.3" cy="60" r="12" />
                <path d="M205.3 60 H305" />
              </>
            ) : <path d="M181.3 60 H305" />}
          </>
        ) : (
          <>
            {type === 'and' ? (
              <path d="M55 40 H112 M55 80 H112 M112 20 H152 A40 40 0 0 1 152 100 H112 Z M192 60 H250" />
            ) : (
              <>
                <path d="M55 40 H116.5 M55 80 H116.5 M106 20 Q160 20 198 60 Q160 100 106 100 Q134 60 106 20 Z" />
                {isExclusive && <path d="M96 20 Q124 60 96 100" />}
                {type === 'xnor' ? (
                  <>
                    <circle cx="210" cy="60" r="12" />
                    <path d="M222 60 H250" />
                  </>
                ) : <path d="M198 60 H250" />}
              </>
            )}
            <text x="35" y="85" textAnchor="end">B</text>
          </>
        )}
        <text x="35" y={isUnary ? 65 : 45} textAnchor="end">A</text>
        <text x={isUnary ? 320 : 260} y="65">{outputLabel}</text>
      </svg>
    </div>
  );
}

function GateCard({ gate }) {
  const [inputA, setInputA] = useState(0);
  const [inputB, setInputB] = useState(0);
  const isUnary = gate.id === 'buffer' || gate.id === 'not';
  const output = gate.id === 'and' ? Number(Boolean(inputA && inputB))
    : gate.id === 'or' ? Number(Boolean(inputA || inputB))
      : gate.id === 'xor' ? Number(inputA !== inputB)
        : gate.id === 'xnor' ? Number(inputA === inputB)
          : gate.id === 'not' ? Number(!inputA) : inputA;

  return (
    <section className="all-gates-card" aria-labelledby={`all-${gate.id}-title`}>
      <header className="all-gates-card-heading">
        <p className="tutorial-kicker">{gate.construction}</p>
        <h3 id={`all-${gate.id}-title`}>{gate.name}{gate.id === 'buffer' ? ' (NOT NOT)' : gate.id === 'not' ? '' : ' gate'}</h3>
      </header>
      <div className="all-gates-controls">
        {(isUnary ? [['A', inputA, setInputA]] : [['A', inputA, setInputA], ['B', inputB, setInputB]]).map(([label, value, setValue]) => (
          <div className="all-gates-input" key={label}>
            <span id={`all-${gate.id}-input-${label}`}>Input {label}</span>
            <div className="all-gates-segmented" role="group" aria-labelledby={`all-${gate.id}-input-${label}`}>
              {[0, 1].map((option) => (
                <button type="button" key={option} aria-pressed={value === option} onClick={() => setValue(option)}>{option}</button>
              ))}
            </div>
          </div>
        ))}
        <div className="all-gates-output" aria-live="polite">
          <span>Output</span>
          <output>{output}</output>
          <small>{output ? 'HIGH' : 'LOW'}</small>
        </div>
      </div>
      <GateDiagram id={gate.id} name={gate.name} inputA={inputA} inputB={inputB} output={output} />
      <div className="all-gates-explanation">
        <p className="tutorial-kicker">HOW IT WORKS</p>
        <p>{gate.explanation}</p>
      </div>
      <LogicSymbol type={gate.id} />
    </section>
  );
}

export default function AllGatesTab() {
  return (
    <section className="all-gates-panel" aria-labelledby="all-gates-title">
      <header className="all-gates-heading">
        <p className="tutorial-kicker">FROM GATES TO GATES</p>
        <h2 id="all-gates-title">All Gates</h2>
        <p>Use the NOT, NAND, and NOR symbols you already know as building blocks. Change the inputs to see how these combinations work. Green wires carry 1; gray wires carry 0.</p>
      </header>
      {gates.map((gate) => <GateCard key={gate.id} gate={gate} />)}
    </section>
  );
}
