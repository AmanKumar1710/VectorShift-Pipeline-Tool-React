import { GenericNode } from './GenericNode';
import { Position } from 'reactflow';

export const InputNode = ({ id, data }) => {
  const label = 'Input';
  const fields = [
    { name: 'inputName', label: 'Name', type: 'text' },
    { name: 'inputType', label: 'Type', type: 'select', options: ['Text', 'File'] },
  ];
  const handles = [
    { type: 'source', position: Position.Right, id: `${id}-value` },
  ];

  return <GenericNode id={id} label={label} fields={fields} handles={handles} initialData={data} />;
};
