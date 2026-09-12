#!/usr/bin/env node
/**
 * 批量把 src/assets 下的 PNG 转成 WebP 展示图（cwebp -q 82 -resize 2048 0）。
 *
 * 约定：
 * - 原图（.png / .jpg）全部保留，用于「图片查看器」展示和下载
 * - 同目录下生成同名 .webp 作为列表/正文用的展示图，体积约为原图的 1/9
 * - 新增图片后重跑本脚本即可（已存在且比原图新的 webp 会跳过）
 *
 * 用法（在本目录 FrontEnd 下执行）：
 *   node scripts/generate-webp.mjs          只转换缺失或过期的
 *   node scripts/generate-webp.mjs --force  强制全部重新转换
 *
 * 依赖：本机需安装 cwebp（macOS: brew install webp）
 */
import { execFileSync, execSync } from 'node:child_process';
import { readdirSync, statSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const QUALITY = '82';
//最长边上限：超过则等比缩放到该尺寸（内容型图片保留足够细节）
const MAX_SIZE = '2048';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const ASSETS_DIR = path.resolve(scriptDir, '../src/assets');
const force = process.argv.includes('--force');

function findPngFiles(dir) {
  const result = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      result.push(...findPngFiles(fullPath));
    } else if (entry.name.toLowerCase().endsWith('.png')) {
      result.push(fullPath);
    }
  }
  return result;
}

function ensureCwebp() {
  try {
    execSync('cwebp -version', { stdio: 'ignore' });
  } catch {
    console.error('未找到 cwebp，请先安装：macOS 执行 brew install webp');
    process.exit(1);
  }
}

ensureCwebp();

if (!existsSync(ASSETS_DIR)) {
  console.error('找不到资源目录：' + ASSETS_DIR);
  process.exit(1);
}

const pngFiles = findPngFiles(ASSETS_DIR).sort();
let converted = 0;
let skipped = 0;
let pngBytes = 0;
let webpBytes = 0;

for (const pngPath of pngFiles) {
  const webpPath = pngPath.replace(/\.png$/i, '.webp');
  const pngSize = statSync(pngPath).size;
  pngBytes += pngSize;

  const webpExists = existsSync(webpPath);
  const needsConvert = force
    || !webpExists
    || statSync(webpPath).mtimeMs < statSync(pngPath).mtimeMs;

  if (needsConvert) {
    try {
      execFileSync('cwebp', ['-quiet', '-q', QUALITY, '-resize', MAX_SIZE, '0', pngPath, '-o', webpPath]);
      converted++;
    } catch (error) {
      console.error('转换失败：' + pngPath, error.message);
      continue;
    }
  } else {
    skipped++;
  }
  webpBytes += statSync(webpPath).size;
}

const mb = bytes => (bytes / 1024 / 1024).toFixed(1) + ' MB';
console.log(`共 ${pngFiles.length} 张 PNG：转换 ${converted}，跳过 ${skipped}`);
console.log(`PNG 合计 ${mb(pngBytes)} -> WebP 合计 ${mb(webpBytes)}（省下 ${(100 - (webpBytes / pngBytes) * 100).toFixed(1)}%）`);
