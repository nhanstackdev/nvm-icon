import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { join } from 'path';

console.log('🔨 Building icons...');

// 1. Đọc icons.json
const iconsData = JSON.parse(readFileSync('./icons.json', 'utf8'));

// 2. ĐỊNH NGHĨA srcDir Ở ĐÂY
const srcDir = './src';
const iconsDir = join(srcDir, 'icons');

// 3. Tạo thư mục
if (!existsSync(iconsDir)) {
    mkdirSync(iconsDir, { recursive: true });
    console.log('📁 Created directories');
}

// 4. Tạo từng icon file
const iconExports = [];

Object.entries(iconsData).forEach(([iconName, svgString]) => {
    console.log(`Creating ${iconName}...`);

    const pathMatch = svgString.match(/d="([^"]*)"/);
    const pathD = pathMatch ? pathMatch[1] : '';
    if (!pathD) return;

    // Icon component
    const iconCode = `import React from 'react';

const ${iconName} = ({ size = 24, color = 'currentColor', ...props }) => {
  return React.createElement('svg', {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: color,
    xmlns: 'http://www.w3.org/2000/svg',
    ...props
  }, 
    React.createElement('path', { d: '${pathD}' })
  );
};

export default ${iconName};
`;

    writeFileSync(join(iconsDir, `${iconName}.js`), iconCode);
    iconExports.push(`export { default as ${iconName} } from './${iconName}.js';`);
});

// 5. Tạo icons/index.js
writeFileSync(
    join(iconsDir, 'index.js'),
    `// Auto-generated\n${iconExports.join('\n')}\n`
);

// 6. Tạo NvnIcon.js
const imports = Object.keys(iconsData).map(name =>
    `import ${name} from './icons/${name}.js';`
).join('\n');

const registry = Object.keys(iconsData).map(name =>
    `  ${name},`
).join('\n');

const nvnIconCode = `import React from 'react';

${imports}

const iconRegistry = {
${registry}};

const NvnIcon = ({ name, size = 24, color = 'currentColor', ...props }) => {
  const Icon = iconRegistry[name];
  
  if (!Icon) {
    console.warn(\`Icon "\${name}" not found. Available: \${Object.keys(iconRegistry).join(', ')}\`);
    return null;
  }
  
  return React.createElement(Icon, { size, color, ...props });
};

export default NvnIcon;
export { NvnIcon };
`;

writeFileSync(join(srcDir, 'NvnIcon.js'), nvnIconCode);

// 7. Tạo src/index.js (FIXED - không trùng export)
const indexCode = `// Main entry point
export { NvnIcon } from './NvnIcon.js';
export * from './icons/index.js';
`;

writeFileSync(join(srcDir, 'index.js'), indexCode);

console.log(`✅ Built ${Object.keys(iconsData).length} icons!`);