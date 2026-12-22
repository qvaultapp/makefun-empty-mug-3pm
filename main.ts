// Empty Mug, 3 PM: one text, 160 characters max. Revised guard below.
const fs = require('fs');
const path = require('path');
const text = "3:00 PM. Still empty. You walked past me four times with water for a plant. A PLANT. Refill me, or I start telling people about the oat milk.";
function writeText(value) {
  if (!value || value !== value.trim()) throw new Error('text must be non-empty with no stray padding');
  if (value.length > 160) throw new Error('text over 160 characters');
  if (value.includes('\n') || value.includes('\r')) throw new Error('text must be one line');
  const dir = process.env.OUTPUT_DIR || '/output';
  try {
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'entry.txt'), value, 'utf8');
    fs.writeFileSync(path.join(dir, 'output.txt'), value, 'utf8');
    return dir;
  } catch (err) {
    const fallback = path.join(process.cwd(), 'output');
    fs.mkdirSync(fallback, { recursive: true });
    fs.writeFileSync(path.join(fallback, 'entry.txt'), value, 'utf8');
    fs.writeFileSync(path.join(fallback, 'output.txt'), value, 'utf8');
    return fallback;
  }
}
const dir = writeText(text);
console.log(`entry written to ${dir} (${text.length} characters)`);
