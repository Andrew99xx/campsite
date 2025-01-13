import defaultConfig from '@campsite/ui/tailwind.config'
import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

/** @type {import('tailwindcss').Config} */

const config = {

  ...defaultConfig,

  content: ['./src/**/*.{ts,tsx}', '../../packages/ui/**/*.{ts,tsx}'],

  darkMode: ['class', '.figma-dark']

}



export default config;
