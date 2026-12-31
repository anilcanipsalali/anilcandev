import { Ps1 } from '../Ps1';

export const CommandLine: React.FC<{ command: string; cwd: string }> = ({
  command,
  cwd,
}) => (
  <div className="flex flex-row space-x-2">
    <div className="flex-shrink">
      <Ps1 cwd={cwd} />
    </div>

    <div className="flex-grow">{command}</div>
  </div>
);
