import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {
  return (
    <div style={{
      padding: '15px',
      backgroundColor: '#283e68',
      borderRadius: '6px',
      maxWidth: '400px',
      margin: '10px auto',
      display: 'flex',
      flexWrap: 'wrap',
      gap: '12px',
      justifyContent: 'center',
    }}>
      <DraggableNode type='customInput' label='Input' />
      <DraggableNode type='llm' label='LLM' />
      <DraggableNode type='customOutput' label='Output' />
      <DraggableNode type='text' label='Text' />
      <DraggableNode type='customNode1' label='Custom Node 1' />
      <DraggableNode type='customNode2' label='Custom Node 2' />
      <DraggableNode type='customNode3' label='Custom Node 3' />
      <DraggableNode type='customNode4' label='Custom Node 4' />
      <DraggableNode type='customNode5' label='Custom Node 5' />
    </div>
  );
};
