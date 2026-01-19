import { ParentNode } from './ParentNode';

export const ConditionNode = (props) => {
  return (
    <ParentNode
      {...props}
      type="condition"
      title="Condition"
      color="#f59e0b"
      inputHandles={[{ id: 'in' }]}
      outputHandles={[
        { id: 'true' },
        { id: 'false' },
      ]}
      width={260}
    >
      <span className="text-sm text-gray-600">
        True / False branching
      </span>
    </ParentNode>
  );
};
