import React, { useState } from 'react';
import CmosNmosLogicSwitch from './CmosNmosLogicSwitch';
import CmosPmosLogicSwitch from './CmosPmosLogicSwitch';
import CmosPullRepresentation from './CmosPullRepresentation';
import CmosCombinedCircuit from './CmosCombinedCircuit';


export default function CmosTab() {
  const [nmosGateVoltage, setNmosGateVoltage] = useState(0.2);
  const [pmosGateVoltage, setPmosGateVoltage] = useState(0);
  const nmosInput = nmosGateVoltage >= 0.5 ? 1 : 0;
  const pmosInput = pmosGateVoltage >= 0.5 ? 0 : 1;

  return (
    <>
      <div className="cmos-pair">
        <div className="cmos-transistor-column">
          <CmosNmosLogicSwitch
            gateVoltage={nmosGateVoltage}
            onGateVoltageChange={setNmosGateVoltage}
            isSchematicView
          />
          <CmosPullRepresentation type="down" input={nmosInput} />
        </div>
        <div className="cmos-transistor-column">
          <CmosPmosLogicSwitch
            gateVoltage={pmosGateVoltage}
            onGateVoltageChange={setPmosGateVoltage}
          />
          <CmosPullRepresentation type="up" input={pmosInput} />
        </div>
      </div>
      <section className="cmos-power-panel" aria-labelledby="cmos-power-title">
        <p className="tutorial-kicker">COMPLEMENTARY LOGIC</p>
        <h2 id="cmos-power-title">The Power of CMOS</h2>
        <p>PMOS and NMOS respond to opposite input levels. Together, they can pull an output high or low: the PMOS connects it to VDD when the input is 0, and the NMOS connects it to ground when the input is 1.</p>
        <p>The inverter below is just the simplest example—one complementary pair implements NOT. Arrange more transistors in series and parallel to build NAND, NOR, AND, OR, and combinations that realize virtually any digital logic.</p>
      </section>
      <CmosCombinedCircuit />
    </>
  );
}
