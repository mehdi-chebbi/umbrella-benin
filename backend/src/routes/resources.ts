import { Router, Request, Response } from 'express';
import { readdirSync, statSync } from 'fs';
import { join } from 'path';

const router = Router();

const RESOURCES_DIR = join(process.cwd(), 'resources');

const CATEGORIES = [
  { key: 'project-reference-documents', label: 'Project Documents' },
  { key: 'national-strategies', label: 'Strategies & Plans' },
  { key: 'multimedia', label: 'Multimedia' },
  { key: 'maps-geospatial', label: 'Maps & Geospatial' },
] as const;

function getFileExtension(filename: string): string {
  const ext = filename.split('.').pop()?.toLowerCase() || '';
  return ext;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

// GET /api/resources — list all files grouped by category
router.get('/', (_req: Request, res: Response) => {
  try {
    const result = CATEGORIES.map((cat) => {
      const dirPath = join(RESOURCES_DIR, cat.key);
      let files: { name: string; size: string; ext: string }[] = [];

      try {
        const entries = readdirSync(dirPath).filter((f) => !f.startsWith('.'));
        files = entries.map((name) => {
          const stat = statSync(join(dirPath, name));
          return {
            name,
            size: formatFileSize(stat.size),
            ext: getFileExtension(name),
          };
        });
      } catch {
        // directory might not exist yet
      }

      return { ...cat, files };
    });

    res.json(result);
  } catch (error) {
    console.error('Error reading resources:', error);
    res.status(500).json({ error: 'Failed to read resources' });
  }
});

export default router;