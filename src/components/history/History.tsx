'use client';

import type { HistoryEntry } from './interface';
import { CommandLine } from './CommandLine';

export const History: React.FC<{ history: HistoryEntry[] }> = ({ history }) => {
  return (
    <>
      {history.map((entry) => (
        <div key={entry.id}>
          <CommandLine command={entry.command} cwd={entry.cwd} />

          <p
            className="whitespace-pre-wrap mb-2"
            style={{ lineHeight: 'normal' }}
            dangerouslySetInnerHTML={{ __html: entry.output }}
          />
        </div>
      ))}
    </>
  );
};

export default History;
