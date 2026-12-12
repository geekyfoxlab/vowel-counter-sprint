// Vowel Counter Sprint: Fastest Node 22 Code Wins (v2: Aligned 8-Byte Unrolled 16-Bit Pair LUT)
//
// 算法核心：
// 1. 将输入文件一次性读入 8 字节对齐的 ArrayBuffer，建立零拷贝 Uint16Array 视图。
// 2. 构建 64 KiB L1/L2 缓存常驻的 16-bit 字节对查找表 PAIR[65536]：
//    - 若两个字节均不是 LF (10)，存储两字节的 ASCII 元音总数 (0, 1 或 2)；
//    - 若任意一字节是 LF (10)，置标志位 4。
// 3. 主循环 4 路展开（每次吞吐 8 字节）：当 ((c0 | c1 | c2 | c3) & 4) === 0 时，8 字节内无换行符，
//    仅用一次分支判断与整数累加同时更新全文元音数与当前行元音数；遇到含 LF 的 8 字节块再精确逐字节结算无元音行。
const fs = require('node:fs');

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const entries = fs.readdirSync(inDir);
let inName = '';
for (let i = 0; i < entries.length; i++) {
  const name = entries[i];
  if (name.length > 3 && name.endsWith('.in')) {
    inName = name;
    break;
  }
}

const fd = fs.openSync(inDir + '/' + inName, 'r');
const size = fs.fstatSync(fd).size;

let totalVowels = 0;
let noVowelLines = 0;

if (size > 0) {
  const ab = new ArrayBuffer(size);
  const buf = Buffer.from(ab);
  let off = 0;
  while (off < size) {
    const r = fs.readSync(fd, buf, off, size - off, off);
    if (r <= 0) break;
    off += r;
  }
  fs.closeSync(fd);

  const VOWEL = new Uint8Array(256);
  VOWEL[65] = 1; VOWEL[69] = 1; VOWEL[73] = 1; VOWEL[79] = 1; VOWEL[85] = 1;
  VOWEL[97] = 1; VOWEL[101] = 1; VOWEL[105] = 1; VOWEL[111] = 1; VOWEL[117] = 1;

  // 仅在文件较大时构建 64 KiB 16-bit 字节对查找表，小文件直接走单字节紧凑循环省去建表耗时
  let lineVowels = 0;
  let bytePos = 0;

  if (size >= 16384) {
    const PAIR = new Uint8Array(65536);
    const vowelCodes = [65, 69, 73, 79, 85, 97, 101, 105, 111, 117];
    for (let a = 0; a < 10; a++) {
      const va = vowelCodes[a];
      const hiBase = va << 8;
      for (let x = 0; x < 256; x++) {
        PAIR[va | (x << 8)] += 1;
        PAIR[x | hiBase] += 1;
      }
    }
    for (let x = 0; x < 256; x++) {
      PAIR[10 | (x << 8)] = 4;
      PAIR[x | (10 << 8)] = 4;
    }

    const u16Len = size >> 1;
    const u16 = new Uint16Array(ab, 0, u16Len);
    const unrollEnd = u16Len & ~3;
    let i = 0;
    for (; i < unrollEnd; i += 4) {
      const c0 = PAIR[u16[i]];
      const c1 = PAIR[u16[i + 1]];
      const c2 = PAIR[u16[i + 2]];
      const c3 = PAIR[u16[i + 3]];
      if (((c0 | c1 | c2 | c3) & 4) === 0) {
        const s = c0 + c1 + c2 + c3;
        totalVowels += s;
        lineVowels += s;
      } else {
        const base = i << 1;
        for (let k = base; k < base + 8; k++) {
          const b = buf[k];
          if (b === 10) {
            if (lineVowels === 0) noVowelLines += 1;
            lineVowels = 0;
          } else {
            const v = VOWEL[b];
            totalVowels += v;
            lineVowels += v;
          }
        }
      }
    }
    bytePos = i << 1;
  }

  for (; bytePos < size; bytePos++) {
    const b = buf[bytePos];
    if (b === 10) {
      if (lineVowels === 0) noVowelLines += 1;
      lineVowels = 0;
    } else {
      const v = VOWEL[b];
      totalVowels += v;
      lineVowels += v;
    }
  }

  if (buf[size - 1] !== 10 && lineVowels === 0) {
    noVowelLines += 1;
  }
} else {
  fs.closeSync(fd);
}

fs.writeFileSync(outDir + '/' + inName.slice(0, -3) + '.out', totalVowels + '\n' + noVowelLines + '\n');

