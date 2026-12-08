import fs from 'fs';
import path from 'path';

const rules = [
  { from: /\bbg-gray-50(?!\/)\b/g, to: 'bg-background' },
  { from: /\bbg-white\b/g, to: 'bg-surface' },
  { from: /\btext-gray-[89]00\b/g, to: 'text-foreground' },
  { from: /\btext-gray-700\b/g, to: 'text-foreground' },
  { from: /\btext-gray-[56]00\b/g, to: 'text-muted' },
  { from: /\bborder-gray-[23]00\b/g, to: 'border-border' },
  { from: /\bhover:bg-gray-50\b/g, to: 'hover:bg-surface-raised' },
  { from: /\bhover:bg-gray-100\b/g, to: 'hover:bg-surface-raised' },
  { from: /\bbg-gray-[89]00\b/g, to: 'bg-foreground' },
  { from: /\btext-white\b/g, to: 'text-background' },
  { from: /\bbg-red-50\b/g, to: 'bg-error-bg' },
  { from: /\btext-red-800\b/g, to: 'text-error-text' },
  { from: /\btext-blue-[67]00\b/g, to: 'text-accent' },
  { from: /\bbg-blue-(50|100)\b/g, to: 'bg-accent-muted' },
  { from: /\bbg-green-50\b/g, to: 'bg-success-bg' },
  { from: /\btext-green-800\b/g, to: 'text-success-text' },
  { from: /\b(ring|focus:ring)-gray-900\b/g, to: '$1-foreground' },
  // Dashboard sidebar specific mappings can be manual or rule based if safe
];

const sidebarRules = [
  { from: /\bbg-slate-900\b/g, to: 'bg-sidebar-bg' },
  { from: /\btext-slate-100\b/g, to: 'text-sidebar-text' },
  { from: /\btext-slate-[34]00\b/g, to: 'text-sidebar-muted' },
  { from: /\bhover:bg-slate-800\b/g, to: 'hover:bg-sidebar-hover' },
  { from: /\bbg-slate-800\b/g, to: 'bg-sidebar-active' },
  { from: /\bborder-gray-800\b/g, to: 'border-border' }, // For footer
];

function walk(dir, callback) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const p = path.join(dir, file);
    if (fs.statSync(p).isDirectory()) {
      walk(p, callback);
    } else {
      if (p.endsWith('.tsx') || p.endsWith('.ts')) {
        callback(p);
      }
    }
  }
}

walk('D:\\portfolio-builder\\src', (filePath) => {
  // Do not touch developer template specific colors in portfolio-renderer if possible, but actually let's just do a blanket replace and fix portfolio-renderer manually.
  let content = fs.readFileSync(filePath, 'utf-8');
  let newContent = content;

  // Apply general rules
  if (!filePath.includes('portfolio-renderer.tsx')) {
    rules.forEach(rule => {
      newContent = newContent.replace(rule.from, rule.to);
    });
  }

  // Specific for dashboard-shell and footer
  if (filePath.includes('dashboard-shell.tsx') || filePath.includes('footer.tsx')) {
    sidebarRules.forEach(rule => {
      newContent = newContent.replace(rule.from, rule.to);
    });
    // In sidebar, we also want text-white on active state to be text-sidebar-text
    newContent = newContent.replace(/text-background/g, 'text-sidebar-text'); // revert text-white replacement in dashboard-shell
  }

  if (content !== newContent) {
    fs.writeFileSync(filePath, newContent, 'utf-8');
    console.log(`Updated ${filePath}`);
  }
});
