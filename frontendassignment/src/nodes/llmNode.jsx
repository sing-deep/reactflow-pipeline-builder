import { ParentNode } from "../assignment/ParentNode";

export const LLMNode = ({ id, data }) => (
  <ParentNode
    id={id}
    data={data}
    type="llm"
    title="LLM"
    color="#8b5cf6"
    inputHandles={[
      { id: 'system' },
      { id: 'prompt' }
    ]}
    outputHandles={[{ id: 'response' }]}
    height={100}
  >
    <div>This is a LLM node</div>
  </ParentNode>
);
