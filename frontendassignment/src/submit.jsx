// submit.js

import { useStore } from './store';
import { shallow } from 'zustand/shallow';



export const useSubmitPipeline = () => {
  const { nodes, edges } = useStore(
    (state) => ({ nodes: state.nodes, edges: state.edges }),
    shallow
  );

  const submitPipeline = async () => {
    try {
      const response = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const result = await response.json();
      
      alert(
         `Pipeline Analysis:\n\n` +
        ` Nodes: ${result.num_nodes}\n` +
        ` Edges: ${result.num_edges}\n` +
        ` Valid DAG: ${result.is_dag ? 'Yes' : 'No'}\n\n` +
        `${result.is_dag ? ' Ready to execute!' : ' Fix cycles first!'}`
      );
    } catch (error) {
      alert(` Error: ${error.message}\nBackend must be running on localhost:8000`);
    }
  };

  return { submitPipeline, nodes, edges };
};

//  SubmitButton component
export const SubmitButton = () => {
  const { submitPipeline } = useSubmitPipeline();
  
  return (
    <div className="flex justify-center items-center p-4">
      <button
        onClick={submitPipeline}
        className="bg-[#8b5cf6] hover:bg-[#5c3aac] text-white font-semibold py-3 px-6 rounded-full transition-all  hover:shadow-xl"
      >
        Submit
      </button>
    </div>
  );
};
