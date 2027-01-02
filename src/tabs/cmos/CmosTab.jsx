import React, { useState } from 'react';
import CmosNmosLogicSwitch from './CmosNmosLogicSwitch';
import CmosPmosLogicSwitch from './CmosPmosLogicSwitch';


export default function CmosTab() {
  const [nmosGateVoltage, setNmosGateVoltage] = useState(0.2);

  const [pmosGateVoltage, setPmosGateVoltage] = useState(0);


  return (
    <div className="cmos-pair">
      <CmosNmosLogicSwitch
        gateVoltage={nmosGateVoltage}

        onGateVoltageChange={setNmosGateVoltage}

        isSchematicView
      />
      <CmosPmosLogicSwitch
        gateVoltage={pmosGateVoltage}

        onGateVoltageChange={setPmosGateVoltage}

      />
    </div>
  );
}
