import { useState } from 'react';
import { ParentNode } from "../assignment/ParentNode";

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data.outputType || 'Text');

  const handleNameChange = (e) => setCurrName(e.target.value);
  const handleTypeChange = (e) => setOutputType(e.target.value);

  return (
    <ParentNode
      id={id}
      data={{ outputName: currName, outputType }}
      type="output"
      title="Output"
      color="#f59e0b"
      inputHandles={[{ id: 'value' }]}
      width={220}
    >
      <label>
        Name:
        <input value={currName} onChange={handleNameChange} />
      </label>
      <label>
        Type:
        <select value={outputType} onChange={handleTypeChange}>
          <option value="Text">Text</option>
          <option value="File">Image</option>
        </select>
      </label>
    </ParentNode>
  );
};
