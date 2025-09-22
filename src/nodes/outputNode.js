import { GenericNode } from './GenericNode';
import { Position } from 'reactflow';

export const OutputNode = ({ id, data }) => {
  const label = 'Output';
  const fields = [
    { name: 'outputName', label: 'Name', type: 'text' },
    { name: 'outputType', label: 'Type', type: 'select', options: ['Text', 'Image'] },
  ];
  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-value` },
  ];

  return <GenericNode id={id} label={label} fields={fields} handles={handles} initialData={data} />;
};
