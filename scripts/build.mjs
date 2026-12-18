// Builds the iOS web bundle in www/ from index.html, with Three.js bundled locally so 3D works offline.
import { mkdirSync, readFileSync, writeFileSync, copyFileSync } from 'node:fs';
mkdirSync('www', { recursive: true });
copyFileSync('node_modules/three/build/three.min.js', 'www/three.min.js');
writeFileSync('www/index.html', readFileSync('index.html', 'utf8').replace('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js', 'three.min.js'));
console.log('Built www/');
