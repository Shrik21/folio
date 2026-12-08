import fs from 'fs';

let content = fs.readFileSync('D:\\portfolio-builder\\src\\components\\portfolio-renderer.tsx', 'utf-8');

const rules = [
  { from: /\bbg-gray-50\b/g, to: 'bg-background' },
  { from: /\btext-gray-[89]00\b/g, to: 'text-foreground' },
  { from: /\btext-gray-[56]00\b/g, to: 'text-muted' },
  { from: /\bborder-gray-[23]00\b/g, to: 'border-border' },
  { from: /\bbg-white\b/g, to: 'bg-surface' },
  { from: /\btext-blue-[79]00\b/g, to: 'text-accent' },
  { from: /\bbg-blue-[51]00\b/g, to: 'bg-accent-muted' },
  { from: /\bbg-emerald-100\b/g, to: 'bg-success-bg' },
  { from: /\btext-emerald-[89]00\b/g, to: 'text-success-text' },
];

rules.forEach(rule => {
  content = content.replace(rule.from, rule.to);
});

fs.writeFileSync('D:\\portfolio-builder\\src\\components\\portfolio-renderer.tsx', content, 'utf-8');
