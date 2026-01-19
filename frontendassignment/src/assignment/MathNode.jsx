import { ParentNode } from "../assignment/ParentNode";
import { useState } from 'react';

export const MathNode = ({ id, data }) => {
  const [operation, setOperation] = useState(data?.op || '+');
  
  return (
    <ParentNode
      id={id}
      data={{ op: operation }}
      type="math"
      title="Math"
      color="#ef44e6"
      inputHandles={[
        { id: 'a' },
        { id: 'b' }
      ]}
      outputHandles={[{ id: 'result' }]}
    >
      <label>
        Operation:
        <select value={operation} onChange={(e) => setOperation(e.target.value)}>
          <option>+</option><option>-</option><option>*</option><option>/</option>
        </select>
      </label>
    </ParentNode>
  );
};
