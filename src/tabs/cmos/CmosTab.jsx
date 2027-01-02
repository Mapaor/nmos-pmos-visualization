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
      <CmosCombinedCircuit />
    </>
  );
}
