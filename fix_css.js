import fs from 'fs';
import path from 'path';

let css = fs.readFileSync('artifacts/tsai-travel/src/index.css', 'utf-8');

// The replacements to apply to BOTH :root and .dark
const cssVars = {
  '--background': '40 27% 96%',
  '--foreground': '213 76% 15%',
  '--border': '213 20% 80%',
  '--card': '40 27% 96%',
  '--card-foreground': '213 76% 15%',
  '--card-border': '213 20% 85%',
  '--sidebar': '213 76% 15%',
  '--sidebar-foreground': '40 27% 96%',
  '--sidebar-border': '213 60% 25%',
  '--sidebar-primary': '18 89% 57%',
  '--sidebar-primary-foreground': '0 0% 100%',
  '--sidebar-accent': '213 60% 22%',
  '--sidebar-accent-foreground': '40 27% 96%',
  '--sidebar-ring': '18 89% 57%',
  '--popover': '40 27% 96%',
  '--popover-foreground': '213 76% 15%',
  '--popover-border': '213 20% 85%',
  '--primary': '18 89% 57%',
  '--primary-foreground': '0 0% 100%',
  '--secondary': '213 76% 15%',
  '--secondary-foreground': '40 27% 96%',
  '--muted': '40 20% 92%',
  '--muted-foreground': '213 30% 45%',
  '--accent': '22 89% 73%',
  '--accent-foreground': '213 76% 15%',
  '--destructive': '0 72% 51%',
  '--destructive-foreground': '0 0% 100%',
  '--input': '213 20% 75%',
  '--ring': '18 89% 57%',
  '--chart-1': '18 89% 57%',
  '--chart-2': '213 76% 15%',
  '--chart-3': '22 89% 73%',
  '--chart-4': '40 27% 96%',
  '--chart-5': '213 30% 45%',
};

for (const [key, value] of Object.entries(cssVars)) {
  const regex = new RegExp(`(${key}):\\s*red;\\s*\\/\\*.*?\\*\\/`, 'g');
  css = css.replace(regex, `$1: ${value};`);
}

// Update fonts
css = css.replace(/--app-font-sans:\s*'Inter',\s*sans-serif;/, "--app-font-sans: 'Inter', sans-serif;");
css = css.replace(/--app-font-serif:\s*Georgia,\s*serif;/, "--app-font-serif: 'Playfair Display', Georgia, serif;");
css = css.replace(/--app-font-mono:\s*Menlo,\s*monospace;/, "--app-font-mono: 'DM Sans', Menlo, monospace;");

fs.writeFileSync('artifacts/tsai-travel/src/index.css', css);
