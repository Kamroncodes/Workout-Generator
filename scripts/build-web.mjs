// Copies the web app (index.html and fonts) into www/, the folder Capacitor packages into the Android app.
import { rmSync, mkdirSync, cpSync } from 'node:fs';

rmSync('www', { recursive: true, force: true });
mkdirSync('www');
cpSync('index.html', 'www/index.html');
cpSync('fonts', 'www/fonts', { recursive: true });
console.log('Built www/');
