import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';

function App() {
  return (
    <div className='w-full h-full flex flex-col bg-gray-100'>
      <div className='flex justify-between mx-5  mt-2'>
        <PipelineToolbar />
        <SubmitButton />
      </div>
      <PipelineUI />
      
    </div>
  );
}

export default App;
