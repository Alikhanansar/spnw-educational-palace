import fs from 'fs';
import path from 'path';

export function ensureTeachersSheet() {
  try {
    const cwd = process.cwd();
    const instructorsDir = path.join(cwd, 'public', 'instructors');
    if (!fs.existsSync(instructorsDir)) {
      fs.mkdirSync(instructorsDir, { recursive: true });
    }
  } catch {
    // Silently continue if filesystem operations are restricted
  }
}
