import { GenericNode } from './GenericNode';
import { Position } from 'reactflow';

export const CustomNode2 = ({ id, data }) => {
  const label = 'Custom Node 2';
  const fields = [
    { name: 'option', label: 'Option', type: 'select', options: ['One', 'Two', 'Three'] },
  ];
  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-input` },
    { type: 'source', position: Position.Right, id: `${id}-output1` },
    { type: 'source', position: Position.Right, id: `${id}-output2` },
  ];
  return <GenericNode id={id} label={label} fields={fields} handles={handles} initialData={data} />;
};
