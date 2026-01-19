import { ParentNode } from "./ParentNode";

export const MergeNode = ({ id, data }) => (
  <ParentNode
    id={id}
    data={data}
    type="merge"
    title="Merge"
    color="#eab308"
    inputHandles={[
      { id: 'input1' },
      { id: 'input2' }
    ]}
    outputHandles={[{ id: 'merged' }]}
  >
    <div style={{ fontSize: '12px', textAlign: 'center' }}>Combines inputs</div>
  </ParentNode>
);
