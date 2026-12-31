'use client';

import config from '../../config.json';
import { promptPath } from '../utils/filesystem';

export const Ps1: React.FC<{ cwd: string }> = ({ cwd }) => {
  return (
    <div data-prompt className="whitespace-nowrap">
      <span className="text-light-yellow dark:text-dark-yellow">
        {config.ps1_username}
      </span>
      <span className="text-light-gray dark:text-dark-gray">@</span>
      <span className="text-light-green dark:text-dark-green">
        {config.ps1_hostname}
      </span>
      <span className="text-light-gray dark:text-dark-gray">
        :$ {promptPath(cwd)}{' '}
      </span>
    </div>
  );
};

export default Ps1;
