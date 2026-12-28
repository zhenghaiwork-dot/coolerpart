import { createHash } from 'node:crypto';
import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const [, , command = 'diff', arg1, arg2] = process.argv;

function walkFiles(dir, root = dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(fullPath, root, out);
    } else if (entry.isFile()) {
      const rel = path.relative(root, fullPath).split(path.sep).join('/');
      out.push({ rel, fullPath });
    }
  }
  return out;
}

function hashFile(filePath) {
  return createHash('sha256').update(readFileSync(filePath)).digest('hex');
}

function buildManifest(distDir) {
  const files = walkFiles(distDir).sort((a, b) => a.rel.localeCompare(b.rel));
  const manifest = {};
  for (const { rel, fullPath } of files) {
    const size = statSync(fullPath).size;
    manifest[rel] = { sha256: hashFile(fullPath), size };
  }
  return manifest;
}

function formatMB(bytes) {
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

if (command === 'snapshot') {
  const distDir = path.resolve(arg1 || 'dist');
  const manifestPath = path.resolve(arg2 || '.deploy-manifest.json');
  const relToDist = path.relative(distDir, manifestPath);
  if (relToDist === '' || (!relToDist.startsWith('..') && !path.isAbsolute(relToDist))) {
    console.error('Refusing to write deploy manifest inside distDir.');
    process.exit(1);
  }
  const manifest = buildManifest(distDir);
  mkdirSync(path.dirname(manifestPath), { recursive: true });
  writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  const totalBytes = Object.values(manifest).reduce((sum, entry) => sum + entry.size, 0);
  console.log(`Snapshot written: ${manifestPath} (${Object.keys(manifest).length} files, ${formatMB(totalBytes)})`);
} else if (command === 'diff') {
  const previousPath = path.resolve(arg1 || '.deploy-manifest.json');
  const distDir = path.resolve(arg2 || 'dist');
  const previous = JSON.parse(readFileSync(previousPath, 'utf8'));
  const current = buildManifest(distDir);

  const added = [];
  const changed = [];
  const deleted = [];
  let unchangedCount = 0;
  let totalBytes = 0;
  let uploadBytes = 0;

  for (const [rel, meta] of Object.entries(current)) {
    totalBytes += meta.size;
    if (!(rel in previous)) {
      added.push(rel);
      uploadBytes += meta.size;
    } else if (previous[rel].sha256 !== meta.sha256) {
      changed.push(rel);
      uploadBytes += meta.size;
    } else {
      unchangedCount++;
    }
  }

  for (const rel of Object.keys(previous)) {
    if (!(rel in current)) {
      deleted.push(rel);
    }
  }

  const ratio = uploadBytes > 0 ? `${(totalBytes / uploadBytes).toFixed(1)}x less transfer` : '0 bytes to upload';
  console.log(
    JSON.stringify(
      {
        totalFiles: Object.keys(current).length,
        totalSize: formatMB(totalBytes),
        unchanged: unchangedCount,
        added: added.length,
        changed: changed.length,
        deleted: deleted.length,
        uploadSize: formatMB(uploadBytes),
        savings: ratio,
        filesToUpload: [...added, ...changed],
        filesToDelete: deleted,
      },
      null,
      2
    )
  );
} else {
  console.error('Usage:');
  console.error('  node scripts/deploy-diff.mjs snapshot [distDir] [manifestPath]');
  console.error('  node scripts/deploy-diff.mjs diff [previousManifestPath] [distDir]');
  process.exit(1);
}
