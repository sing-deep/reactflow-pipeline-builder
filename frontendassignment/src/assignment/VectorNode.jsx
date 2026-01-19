import { ParentNode } from "./ParentNode";
import { useState } from 'react';
export const VectorNode = ({ id, data }) => {
    const [operation, setOperation] = useState(data?.op || '+');
   return (
    <ParentNode
      id={id}
    data={data}
    type="vector"
    title="Vector"
    color="#7c3aed"
    inputHandles={[{ id: 'vector' }]}
    outputHandles={[
      { id: 'normalized' },
      { id: 'magnitude' }
    ]}
    height={90}
  >
    <div style={{ fontSize: '12px', color: '#666' }}>Vector operations</div>
    </ParentNode>
  );
  
};
