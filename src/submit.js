import { useStore } from './store';
import { useCallback } from 'react';

export const SubmitButton = () => {
  const { nodes, edges } = useStore();

  const handleSubmit = useCallback(async () => {
    try {
      const response = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
      });
      const result = await response.json();
      alert(
        `Nodes: ${result.nodeCount}\nEdges: ${result.edgeCount}\nIs DAG: ${result.isDAG}`
      );
    } catch (e) {
      alert(`Failed to submit pipeline. Error: ${e.message}`);
    }
  }, [nodes, edges]);

  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
      <button type="button" onClick={handleSubmit} style={{ minWidth: '120px' }}>
        Submit
      </button>
    </div>
  );
};
