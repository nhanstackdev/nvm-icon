import React from 'react';

import home from './icons/home.js';
import user from './icons/user.js';
import search from './icons/search.js';
import settings from './icons/settings.js';

const iconRegistry = {
  home,
  user,
  search,
  settings,};

const NvnIcon = ({ name, size = 24, color = 'currentColor', ...props }) => {
  const Icon = iconRegistry[name];
  
  if (!Icon) {
    console.warn(`Icon "${name}" not found. Available: ${Object.keys(iconRegistry).join(', ')}`);
    return null;
  }
  
  return React.createElement(Icon, { size, color, ...props });
};

export default NvnIcon;
export { NvnIcon };
