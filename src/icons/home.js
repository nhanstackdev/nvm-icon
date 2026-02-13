import React from 'react';

const home = ({ size = 24, color = 'currentColor', ...props }) => {
  return React.createElement('svg', {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: color,
    xmlns: 'http://www.w3.org/2000/svg',
    ...props
  }, 
    React.createElement('path', { d: 'M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z' })
  );
};

export default home;
