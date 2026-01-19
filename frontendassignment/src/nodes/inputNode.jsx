import { useState } from 'react';
import { ParentNode } from "../assignment/ParentNode";

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data.inputType || 'Text');

  const handleNameChange = (e) => setCurrName(e.target.value);
  const handleTypeChange = (e) => setInputType(e.target.value);

  return (
    <ParentNode
      id={id}
      data={{ inputName: currName, inputType }}
      type="input"
      title="Input"
      color="#10b981"
      outputHandles={[{ id: 'value' }]}
      width={220}
    >
      <label>
        Name:
        <input value={currName} onChange={handleNameChange} />
      </label>
      <label>
        Type:
        <select value={inputType} onChange={handleTypeChange}>
          <option value="Text">Text</option>
          <option value="File">File</option>
        </select>
      </label>
    </ParentNode>
  );
};
