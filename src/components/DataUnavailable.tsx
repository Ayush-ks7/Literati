import { FileQuestion } from 'lucide-react';

interface DataUnavailableProps {
  note?: string;
  compact?: boolean;
}

export function DataUnavailable({ note, compact = false }: DataUnavailableProps) {
  if (compact) {
    return (
      <span className="data-unavailable-inline">
        <FileQuestion size={14} aria-hidden="true" />
        <span>Data unavailable</span>
      </span>
    );
  }

  return (
    <div className="data-unavailable" role="status">
      <div className="data-unavailable-icon" aria-hidden="true">
        <FileQuestion size={18} />
      </div>
      <div>
        <div className="data-unavailable-label">Data unavailable</div>
        {note && <p className="data-unavailable-note">{note}</p>}
      </div>
    </div>
  );
}

