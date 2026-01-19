import { useState } from 'react';
import { Handle, Position } from 'reactflow';
import '../ParentNode.css'; 
import { Table2 } from 'lucide-react';

export const ParentNode = ({ 
  id, 
  data = {}, 
  type = 'default',
  title,
  color = '#64748b',
  inputHandles = [],
  outputHandles = [],
  children,
  height = 'auto',
  width = 200
}) => {
  // Merge default state with node data
  const mergedData = { ...data };

  return (
    <div 
      className={`relative flex flex-col  border border-(--node-color) rounded-lg node-${type}`} 
      style={{ 
        width, 
        height,
      }}
    >
      {/* Title Bar */}
      <div className="flex items-center gap-2 bg-[color-mix(in_srgb,var(--node-color)_15%,transparent)]
      text-(--node-color) m-1 py-2 px-3 font-medium text-sm rounded-t-md">
        <Table2 />
        <span className=' text-lg'> {title}</span>
      </div>

      {/* Content Area */}
      <div className="flex flex-col  gap-2 p-3">
        {children}
      </div>

      {/* Input Handles */}
      <div>
        {inputHandles.map((handle, index) => (
          <Handle
            key={`${id}-${handle.id || `input-${index}`}`}
            type="target"
            position={Position.Left}
            id={`${id}-${handle.id || `input-${index}`}`}
            style={{
              position: 'absolute',
              width: 12,
              height: 12,
              borderRadius: 10,
              border: '2px solid gray',
              background: 'white',
              transform: 'translateX(-20%) translateY(-50%)',
              top:
                handle.top ??
                `${(100 / (inputHandles.length || 1)) * (index + 0.5)}%`,
            }}

          />
        ))}
      </div>

      {/* Output Handles */}
      <div className=" absolute top-0 w-3 h-full right-0">
        {outputHandles.map((handle, index) => (
          <Handle
            key={`${id}-${handle.id || `output-${index}`}`}
            type="source"
            position={Position.Right}
            id={`${id}-${handle.id || `output-${index}`}`}
            style={{ 
              width: 12,
              height: 12,
               borderRadius: 10,
               border: '2px solid gray',
              background: 'white',
              transform: 'translateX(20%) translateY(-50%)',
              top: handle.top || `${(100 / (outputHandles.length || 1)) * (index + 0.5)}%` }}
          />
        ))}
      </div>
    </div>
  );
};
