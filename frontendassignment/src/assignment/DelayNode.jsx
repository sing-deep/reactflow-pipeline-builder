import { ParentNode } from './ParentNode';
import { useState } from 'react';

export const DelayNode = ({ id, data }) => {
  const [delayMs, setDelayMs] = useState(data?.delay || 1000);
  
  return (
    <ParentNode
      id={id}
      data={{ delay: delayMs }}
      type="delay"
      title="Delay"
      color="#06b6d4"
      inputHandles={[{ id: 'input' }]}
      outputHandles={[{ id: 'output' }]}
    >
      <label>
        Delay (ms):
        <input 
          type="number" 
          value={delayMs} 
          onChange={(e) => setDelayMs(Number(e.target.value))} 
        />
      </label>
    </ParentNode>
  );
};
