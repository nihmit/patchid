/* Patch ID — Patcher Browser
 * Memasang patch xdelta (VCDIFF) langsung di browser pemain.
 * ISO pemain tidak pernah diunggah: berkas dibaca lokal per potongan,
 * patch diterapkan lokal, hasil hanya ditawarkan sesudah checksum cocok.
 * Berkas ini murni JavaScript tanpa pustaka luar: dekoder VCDIFF,
 * dekoder XZ/LZMA2, MD5, CRC32, dan Adler32 ditulis di sini.
 */
"use strict";

/* ================= CRC32 ================= */
var CRC32_TABLE = (function () {
  var t = new Uint32Array(256);
  for (var n = 0; n < 256; n++) {
    var c = n;
    for (var k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    t[n] = c >>> 0;
  }
  return t;
})();
function Crc32() { this.crc = 0xFFFFFFFF; }
Crc32.prototype.update = function (buf) {
  var c = this.crc, t = CRC32_TABLE;
  for (var i = 0; i < buf.length; i++) c = t[(c ^ buf[i]) & 0xFF] ^ (c >>> 8);
  this.crc = c >>> 0;
};
Crc32.prototype.hex = function () {
  var v = (this.crc ^ 0xFFFFFFFF) >>> 0;
  var s = v.toString(16);
  while (s.length < 8) s = "0" + s;
  return s;
};

/* ================= Adler32 ================= */
function adler32(buf) {
  var a = 1, b = 0;
  for (var i = 0; i < buf.length; i++) {
    a = (a + buf[i]) % 65521;
    b = (b + a) % 65521;
  }
  return ((b << 16) | a) >>> 0;
}

/* ================= MD5 (streaming) ================= */
var MD5_S = [7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22,
             5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,
             4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23,
             6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21];
var MD5_K = [];
for (var _ki = 0; _ki < 64; _ki++) MD5_K.push(Math.floor(Math.abs(Math.sin(_ki + 1)) * 4294967296) | 0);
function md5Add(x, y) { return (x + y) | 0; }
function md5Block(state, block, off) {
  var m = new Int32Array(16);
  for (var i = 0; i < 16; i++) {
    m[i] = block[off + i * 4] | (block[off + i * 4 + 1] << 8) | (block[off + i * 4 + 2] << 16) | (block[off + i * 4 + 3] << 24);
  }
  var a = state[0], b = state[1], c = state[2], d = state[3];
  for (var j = 0; j < 64; j++) {
    var f, g;
    if (j < 16) { f = (b & c) | (~b & d); g = j; }
    else if (j < 32) { f = (d & b) | (~d & c); g = (5 * j + 1) % 16; }
    else if (j < 48) { f = b ^ c ^ d; g = (3 * j + 5) % 16; }
    else { f = c ^ (b | ~d); g = (7 * j) % 16; }
    var tmp = d; d = c; c = b;
    var x = md5Add(md5Add(a, f), md5Add(MD5_K[j], m[g]));
    var s = MD5_S[j];
    b = md5Add(b, (x << s) | (x >>> (32 - s)));
    a = tmp;
  }
  state[0] = md5Add(state[0], a); state[1] = md5Add(state[1], b);
  state[2] = md5Add(state[2], c); state[3] = md5Add(state[3], d);
}
function Md5() {
  this.state = new Int32Array([0x67452301, 0xEFCDAB89, 0x98BADCFE, 0x10325476]);
  this.buf = new Uint8Array(64);
  this.bufLen = 0;
  this.total = 0;
}
Md5.prototype.update = function (data) {
  this.total += data.length;
  var off = 0;
  if (this.bufLen > 0) {
    var take = Math.min(64 - this.bufLen, data.length);
    this.buf.set(data.subarray(0, take), this.bufLen);
    this.bufLen += take; off += take;
    if (this.bufLen === 64) { md5Block(this.state, this.buf, 0); this.bufLen = 0; }
  }
  while (off + 64 <= data.length) { md5Block(this.state, data, off); off += 64; }
  if (off < data.length) {
    this.buf.set(data.subarray(off), 0);
    this.bufLen = data.length - off;
  }
};
Md5.prototype.hex = function () {
  var state = new Int32Array(this.state);
  var bitLenLo = (this.total * 8) >>> 0;
  var bitLenHi = Math.floor(this.total / 536870912) >>> 0;
  var tail = new Uint8Array(128);
  tail.set(this.buf.subarray(0, this.bufLen), 0);
  var p = this.bufLen;
  tail[p++] = 0x80;
  var tailLen = (p <= 56) ? 64 : 128;
  tail[tailLen - 8] = bitLenLo & 0xFF; tail[tailLen - 7] = (bitLenLo >>> 8) & 0xFF;
  tail[tailLen - 6] = (bitLenLo >>> 16) & 0xFF; tail[tailLen - 5] = (bitLenLo >>> 24) & 0xFF;
  tail[tailLen - 4] = bitLenHi & 0xFF; tail[tailLen - 3] = (bitLenHi >>> 8) & 0xFF;
  tail[tailLen - 2] = (bitLenHi >>> 16) & 0xFF; tail[tailLen - 1] = (bitLenHi >>> 24) & 0xFF;
  md5Block(state, tail, 0);
  if (tailLen === 128) md5Block(state, tail, 64);
  var out = "";
  for (var i = 0; i < 4; i++) {
    for (var j = 0; j < 4; j++) {
      var byte = (state[i] >>> (j * 8)) & 0xFF;
      out += (byte < 16 ? "0" : "") + byte.toString(16);
    }
  }
  return out;
};

/* ================= Dekoder LZMA1 =================
 * Implementasi dari spesifikasi format LZMA (range coder + model konteks).
 * Dipakai di dalam lapisan LZMA2/XZ di bawah.
 */
function LzmaDecoder() {
  this.lc = 3; this.lp = 0; this.pb = 2;
  this.dictSize = 1 << 20;
  this.dict = null; this.dictPos = 0; this.dictFull = false;
  this.streamPos = 0;
  this.needDictReset = true;
  this.resetState();
  this.resetProps();
}
LzmaDecoder.prototype.resetProps = function () {
  var P = 1024;
  function arr(n) { var a = new Uint16Array(n); a.fill(P); return a; }
  this.isMatch = arr(12 << 4);
  this.isRep = arr(12);
  this.isRepG0 = arr(12);
  this.isRepG1 = arr(12);
  this.isRepG2 = arr(12);
  this.isRepLong = arr(12 << 4);
  this.posSlot = arr(4 * 64);
  this.specPos = arr(256);
  this.align = arr(16);
  this.lenChoice = arr(1); this.lenChoice2 = arr(1);
  this.lenLow = arr(16 * 8); this.lenMid = arr(16 * 8); this.lenHigh = arr(256);
  this.repLenChoice = arr(1); this.repLenChoice2 = arr(1);
  this.repLenLow = arr(16 * 8); this.repLenMid = arr(16 * 8); this.repLenHigh = arr(256);
  var nLit = 0x300 << (this.lc + this.lp);
  this.literal = arr(nLit);
};
LzmaDecoder.prototype.resetState = function () {
  this.state = 0;
  this.reps = [0, 0, 0, 0];
  this.prevIsMatch = false;
};
LzmaDecoder.prototype.resetDict = function () {
  this.dictPos = 0; this.dictFull = false;
  this.needDictReset = true;
  this.prevByte = 0;
  this.streamPos = 0;
};
LzmaDecoder.prototype.setProps = function (lc, lp, pb) {
  if (lc + lp > 4 || lc > 4 || lp > 4 || pb > 4) throw new Error("Properti LZMA tidak valid");
  this.lc = lc; this.lp = lp; this.pb = pb;
  this.resetProps();
};
LzmaDecoder.prototype.initDict = function (expectedOut) {
  var size = this.dictSize;
  if (size > 268435456) size = 268435456;
  if (size < 4096) size = 4096;
  this.dict = new Uint8Array(size);
  this.dictPos = 0; this.dictFull = false;
  this.streamPos = 0;
};
LzmaDecoder.prototype.dictByte = function (dist) {
  var idx = this.dictPos - dist - 1;
  if (idx < 0) idx += this.dict.length;
  return this.dict[idx];
};
LzmaDecoder.prototype.putByte = function (b, out, outPos) {
  this.dict[this.dictPos] = b;
  this.dictPos++;
  if (this.dictPos >= this.dict.length) { this.dictPos = 0; this.dictFull = true; }
  out[outPos] = b;
  this.prevByte = b;
  this.streamPos++;
};
/* Range decoder di atas Uint8Array input. */
function RangeDecoder(input, start, end) {
  this.input = input; this.pos = start; this.end = end;
  this.range = 0; this.code = 0;
  for (var i = 0; i < 5; i++) {
    this.range = ((this.range << 8) >>> 0);
    this.code = ((this.code << 8) | this.nextByte()) >>> 0;
  }
  this.range = 0xFFFFFFFF;
}
RangeDecoder.prototype.nextByte = function () {
  return this.pos < this.end ? this.input[this.pos++] : 0;
};
RangeDecoder.prototype.normalize = function () {
  if (this.range < 0x1000000) {
    this.range = (this.range << 8) >>> 0;
    this.code = ((this.code << 8) | this.nextByte()) >>> 0;
  }
};
RangeDecoder.prototype.bit = function (probs, idx) {
  var prob = probs[idx];
  var bound = (this.range >>> 11) * prob;
  var bit;
  if (this.code < bound) {
    this.range = bound;
    probs[idx] = prob + ((2048 - prob) >> 5);
    bit = 0;
  } else {
    this.code = (this.code - bound) >>> 0;
    this.range = (this.range - bound) >>> 0;
    probs[idx] = prob - (prob >> 5);
    bit = 1;
  }
  this.normalize();
  return bit;
};
RangeDecoder.prototype.directBits = function (n) {
  var v = 0;
  for (var i = 0; i < n; i++) {
    this.range = this.range >>> 1;
    if (this.code >= this.range) {
      this.code = (this.code - this.range) >>> 0;
      v = (v << 1) | 1;
    } else {
      v = v << 1;
    }
    this.normalize();
  }
  return v >>> 0;
};
RangeDecoder.prototype.bittree = function (probs, base, bits) {
  var m = 1;
  for (var i = 0; i < bits; i++) m = (m << 1) | this.bit(probs, base + m);
  return m - (1 << bits);
};
RangeDecoder.prototype.bittreeRev = function (probs, base, bits) {
  var m = 1, v = 0;
  for (var i = 0; i < bits; i++) {
    var bit = this.bit(probs, base + m);
    m = (m << 1) | bit;
    v |= bit << i;
  }
  return v;
};
LzmaDecoder.prototype.decodeLen = function (rc, choice, choice2, low, mid, high, posState) {
  if (rc.bit(choice, 0) === 0) return rc.bittree(low, posState * 8, 3);
  if (rc.bit(choice2, 0) === 0) return 8 + rc.bittree(mid, posState * 8, 3);
  return 16 + rc.bittree(high, 0, 8);
};
LzmaDecoder.prototype.decodeDist = function (rc, lenState) {
  var slot = rc.bittree(this.posSlot, lenState * 64, 6);
  if (slot < 4) return slot;
  var numDirectBits = (slot >> 1) - 1;
  var dist = ((2 | (slot & 1)) << numDirectBits) >>> 0;
  if (slot < 14) {
    dist = (dist + rc.bittreeRev(this.specPos, dist, numDirectBits)) >>> 0;
  } else {
    dist = (dist + ((rc.directBits(numDirectBits - 4) << 4) >>> 0)) >>> 0;
    dist = (dist + rc.bittreeRev(this.align, 0, 4)) >>> 0;
  }
  return dist;
};
/* Dekode satu chunk LZMA: hasilkan tepat outLen byte ke out[outPos..],
 * atau berhenti pada end marker. Mengembalikan jumlah byte terhasil. */
LzmaDecoder.prototype.decodeChunk = function (input, start, end, out, outPos, outLen) {
  var rc = new RangeDecoder(input, start, end);
  var produced = 0;
  var posMask = (1 << this.pb) - 1;
  var litPosMask = (1 << this.lp) - 1;
  while (produced < outLen) {
    var posState = this.streamPos & posMask;
    if (rc.bit(this.isMatch, (this.state << 4) + posState) === 0) {
      /* Literal */
      var litIdx = ((this.streamPos & litPosMask) << this.lc) + (this.lc > 0 ? (this.prevByte >> (8 - this.lc)) : 0);
      var probs = this.literal, base = litIdx * 0x300;
      var m = 1, byte;
      if (this.prevIsMatch) {
        var matchByte = this.dictByte(this.reps[0]);
        while (true) {
          var matchBit = (matchByte >> 7) & 1;
          matchByte = (matchByte << 1) & 0xFF;
          var bit = rc.bit(probs, base + 0x100 + (matchBit << 8) + m);
          m = (m << 1) | bit;
          if (matchBit !== bit || m >= 0x100) break;
        }
      }
      while (m < 0x100) m = (m << 1) | rc.bit(probs, base + m);
      byte = m - 0x100;
      this.putByte(byte, out, outPos + produced);
      produced++;
      this.state = this.state < 4 ? 0 : (this.state < 10 ? this.state - 3 : this.state - 6);
      this.prevIsMatch = false;
      this.needDictReset = false;
    } else {
      /* Match */
      var len, dist;
      if (rc.bit(this.isRep, this.state) === 1) {
        if (this.needDictReset) throw new Error("LZMA: rep match sebelum kamus terisi");
        if (rc.bit(this.isRepG0, this.state) === 0) {
          if (rc.bit(this.isRepLong, (this.state << 4) + posState) === 0) {
            /* Short rep */
            this.state = this.state < 7 ? 9 : 11;
            this.putByte(this.dictByte(this.reps[0]), out, outPos + produced);
            produced++;
            this.prevIsMatch = true;
            continue;
          }
          dist = this.reps[0];
        } else {
          if (rc.bit(this.isRepG1, this.state) === 0) {
            dist = this.reps[1];
          } else {
            if (rc.bit(this.isRepG2, this.state) === 0) {
              dist = this.reps[2];
            } else {
              dist = this.reps[3];
              this.reps[3] = this.reps[2];
            }
            this.reps[2] = this.reps[1];
          }
          this.reps[1] = this.reps[0];
          this.reps[0] = dist;
        }
        len = this.decodeLen(rc, this.repLenChoice, this.repLenChoice2, this.repLenLow, this.repLenMid, this.repLenHigh, posState);
        this.state = this.state < 7 ? 8 : 11;
      } else {
        len = this.decodeLen(rc, this.lenChoice, this.lenChoice2, this.lenLow, this.lenMid, this.lenHigh, posState);
        this.state = this.state < 7 ? 7 : 10;
        var lenState = len < 3 ? len : 3;
        dist = this.decodeDist(rc, lenState);
        if (dist === 0xFFFFFFFF) break; /* end marker */
        this.reps[3] = this.reps[2];
        this.reps[2] = this.reps[1];
        this.reps[1] = this.reps[0];
        this.reps[0] = dist;
        this.needDictReset = false;
      }
      len += 2;
      var avail = this.dictFull ? this.dict.length : this.dictPos;
      if (dist >= avail && !(this.dictFull && dist < this.dict.length)) {
        if (dist >= (this.dictFull ? this.dict.length : this.dictPos)) throw new Error("LZMA: jarak salin melebihi kamus");
      }
      for (var k = 0; k < len; k++) {
        this.putByte(this.dictByte(dist), out, outPos + produced);
        produced++;
        if (produced >= outLen) break;
      }
      this.prevIsMatch = true;
    }
  }
  return produced;
};

/* ================= Lapisan XZ + LZMA2 ================= */
function xzVarint(input, pos) {
  var v = 0, shift = 0, i = pos;
  while (true) {
    if (i >= input.length) throw new Error("XZ: varint terpotong");
    var b = input[i++];
    v += (b & 0x7F) * Math.pow(2, shift);
    shift += 7;
    if (!(b & 0x80)) break;
    if (shift > 63) throw new Error("XZ: varint terlalu panjang");
  }
  return [v, i];
}
function lzma2DictSize(prop) {
  if (prop > 40) throw new Error("XZ: properti kamus LZMA2 tidak valid");
  if (prop === 40) return 0xFFFFFFFF;
  return ((2 | (prop & 1)) << (prop / 2 + 11)) >>> 0;
}
/* Dekode aliran XZ yang berlanjut antar-bagian VCDIFF.
 * xdelta3 menjaga satu aliran sekunder per jenis bagian (data/instruksi/
 * alamat): bagian pertama membawa kepala aliran XZ, bagian berikutnya
 * melanjutkan chunk LZMA2 aliran yang sama. Kelas ini menjaga keadaan
 * dekoder LZMA (kamus + probabilitas) antar-bagian. */
function XzStream() {
  this.dec = new LzmaDecoder();
  this.started = false;      /* kepala aliran sudah dibaca */
  this.inBlock = false;      /* sedang di dalam blok */
  this.blockEnded = false;   /* blok selesai, padding/checksum belum dilewati */
  this.checkSize = 0;
  this.blockBytes = 0;       /* byte terpakai sejak awal blok (untuk padding) */
  this.needProps = true;
  this.dictReady = false;
  this.filterId = -1;
}
XzStream.prototype.beginStream = function (input, pos) {
  if (input.length - pos < 12 || input[pos] !== 0xFD || input[pos + 1] !== 0x37 || input[pos + 2] !== 0x7A ||
      input[pos + 3] !== 0x58 || input[pos + 4] !== 0x5A || input[pos + 5] !== 0x00) {
    throw new Error("XZ: kepala aliran tidak dikenali");
  }
  var checkType = input[pos + 7] & 0x0F;
  var checkSizes = { 0: 0, 1: 4, 4: 8, 10: 32 };
  this.checkSize = checkSizes[checkType];
  if (this.checkSize === undefined) this.checkSize = ((checkType + 1) >> 2) << 2;
  this.dec = new LzmaDecoder();
  this.started = true;
  this.inBlock = false;
  this.blockEnded = false;
  this.dictReady = false;
  return pos + 12;
};
XzStream.prototype.beginBlock = function (input, pos, expectedLen) {
  var headerSizeByte = input[pos];
  if (headerSizeByte === 0) return -1; /* indeks: aliran selesai */
  var headerSize = (headerSizeByte + 1) * 4;
  var hp = pos + 1;
  var blockFlags = input[hp++];
  var numFilters = (blockFlags & 0x03) + 1;
  var r;
  if (blockFlags & 0x40) { r = xzVarint(input, hp); hp = r[1]; }
  if (blockFlags & 0x80) { r = xzVarint(input, hp); hp = r[1]; }
  var filterId = -1, filterProps = null;
  for (var f = 0; f < numFilters; f++) {
    r = xzVarint(input, hp); var fid = r[0]; hp = r[1];
    r = xzVarint(input, hp); var psz = r[0]; hp = r[1];
    var props = input.subarray(hp, hp + psz); hp += psz;
    if (f === numFilters - 1) { filterId = fid; filterProps = props; }
  }
  this.filterId = filterId;
  if (filterId === 0x21) {
    if (!filterProps || filterProps.length !== 1) throw new Error("XZ: properti LZMA2 tidak valid");
    this.dec.dictSize = lzma2DictSize(filterProps[0]);
    if (!this.dictReady) { this.dec.initDict(expectedLen); this.dictReady = true; }
    this.dec.resetState(); this.dec.resetProps(); this.dec.resetDict();
    this.needProps = true;
  } else if (filterId === 0x4000000000000001) {
    if (!filterProps || filterProps.length !== 5) throw new Error("XZ: properti LZMA1 tidak valid");
    var pbByte = filterProps[0];
    var lc1 = pbByte % 9, rest1 = Math.floor(pbByte / 9);
    this.dec.dictSize = (filterProps[1] | (filterProps[2] << 8) | (filterProps[3] << 16) | (filterProps[4] << 24)) >>> 0;
    this.dec.setProps(lc1, rest1 % 5, Math.floor(rest1 / 5));
    this.dec.initDict(expectedLen); this.dictReady = true;
    this.dec.resetState(); this.dec.resetDict();
  } else {
    throw new Error("XZ: filter tidak didukung (id " + filterId + ")");
  }
  this.inBlock = true;
  this.blockEnded = false;
  this.blockBytes = headerSize;
  return pos + headerSize;
};
/* Hasilkan tepat expectedLen byte dari segmen ini (melanjutkan aliran). */
XzStream.prototype.feed = function (input, expectedLen) {
  var out = new Uint8Array(expectedLen);
  var outPos = 0;
  var pos = 0;
  if (input.length >= 6 && input[0] === 0xFD && input[1] === 0x37 && input[2] === 0x7A &&
      input[3] === 0x58 && input[4] === 0x5A && input[5] === 0x00) {
    pos = this.beginStream(input, 0);
  }
  if (!this.started) throw new Error("XZ: segmen lanjutan tanpa aliran awal");
  while (outPos < expectedLen) {
    if (this.blockEnded) {
      var pad = (4 - (this.blockBytes % 4)) % 4;
      pos += pad + this.checkSize;
      this.blockBytes = 0;
      this.blockEnded = false;
      this.inBlock = false;
    }
    if (!this.inBlock) {
      if (pos >= input.length) throw new Error("XZ: aliran berakhir sebelum hasil lengkap");
      var nb = this.beginBlock(input, pos, expectedLen);
      if (nb < 0) break;
      pos = nb;
      continue;
    }
    if (this.filterId === 0x4000000000000001) {
      var got1 = this.dec.decodeChunk(input, pos, input.length, out, outPos, expectedLen - outPos);
      outPos += got1;
      this.blockBytes += input.length - pos;
      pos = input.length;
      break;
    }
    /* LZMA2: baca chunk sampai hasil segmen lengkap. */
    if (pos >= input.length) throw new Error("XZ: chunk LZMA2 terpotong");
    var control = input[pos++]; this.blockBytes++;
    if (control === 0x00) { this.blockEnded = true; continue; }
    if (control === 0x01 || control === 0x02) {
      var usize = ((input[pos] << 8) | input[pos + 1]) + 1; pos += 2; this.blockBytes += 2;
      if (control === 0x01) { this.dec.resetDict(); this.needProps = true; }
      for (var u = 0; u < usize && outPos < expectedLen; u++) {
        this.dec.putByte(input[pos++], out, outPos++);
      }
      this.blockBytes += usize;
      this.dec.prevIsMatch = false;
      continue;
    }
    if (control < 0x80) throw new Error("XZ: byte kontrol LZMA2 tidak valid");
    var unpackedSize = (((control & 0x1F) << 16) | (input[pos] << 8) | input[pos + 1]) + 1; pos += 2;
    var compressedSize = ((input[pos] << 8) | input[pos + 1]) + 1; pos += 2;
    this.blockBytes += 4;
    var reset = (control >> 5) & 0x03;
    if (reset === 3) { this.dec.resetDict(); }
    if (reset >= 2) {
      var propsByte = input[pos++]; this.blockBytes++;
      if (propsByte >= 225) throw new Error("XZ: properti LZMA tidak valid");
      var lc = propsByte % 9, rest = Math.floor(propsByte / 9);
      this.dec.setProps(lc, rest % 5, Math.floor(rest / 5));
      this.dec.resetState();
      this.needProps = false;
    } else if (reset === 1) {
      this.dec.resetProps(); this.dec.resetState();
    }
    if (this.needProps) throw new Error("XZ: chunk LZMA tanpa properti");
    var chunkEnd = pos + compressedSize;
    var want = Math.min(unpackedSize, expectedLen - outPos);
    var got = this.dec.decodeChunk(input, pos, chunkEnd, out, outPos, want);
    outPos += got;
    this.blockBytes += compressedSize;
    pos = chunkEnd;
    if (got < want && outPos < expectedLen) throw new Error("XZ: chunk LZMA berakhir terlalu awal");
  }
  if (outPos !== expectedLen) throw new Error("XZ: hasil " + outPos + " byte, diharapkan " + expectedLen);
  return out;
};
/* Dekode aliran XZ mandiri (untuk pengujian). */
function xzDecompress(input, expectedLen) {
  return new XzStream().feed(input, expectedLen);
}
/* Bagian VCDIFF terkompresi sekunder: varint panjang hasil + segmen XZ.
 * stream adalah XzStream milik jenis bagian ini (data/instruksi/alamat). */
function decompressSection(section, stream) {
  var pos = 0, len = 0;
  while (true) {
    var b = section[pos++];
    len = len * 128 + (b & 0x7F);
    if (!(b & 0x80)) break;
  }
  return stream.feed(section.subarray(pos), len);
}

/* ================= Dekoder VCDIFF (xdelta3) ================= */
var INST_NOOP = 0, INST_ADD = 1, INST_RUN = 2, INST_COPY = 3;
function buildDefaultCodeTable() {
  var t = [];
  function e(t1, s1, m1, t2, s2, m2) { t.push([t1, s1, m1, t2, s2, m2]); }
  e(INST_RUN, 0, 0, INST_NOOP, 0, 0);
  e(INST_ADD, 0, 0, INST_NOOP, 0, 0);
  for (var s = 1; s <= 17; s++) e(INST_ADD, s, 0, INST_NOOP, 0, 0);
  for (var mode = 0; mode <= 8; mode++) {
    e(INST_COPY, 0, mode, INST_NOOP, 0, 0);
    for (var cs = 4; cs <= 18; cs++) e(INST_COPY, cs, mode, INST_NOOP, 0, 0);
  }
  for (var m2 = 0; m2 <= 5; m2++) {
    for (var as = 1; as <= 4; as++) for (var cs2 = 4; cs2 <= 6; cs2++) e(INST_ADD, as, 0, INST_COPY, cs2, m2);
  }
  for (var m3 = 6; m3 <= 8; m3++) {
    for (var as3 = 1; as3 <= 4; as3++) e(INST_ADD, as3, 0, INST_COPY, 4, m3);
  }
  for (var m4 = 0; m4 <= 8; m4++) e(INST_COPY, 4, m4, INST_ADD, 1, 0);
  return t;
}
var DEFAULT_CODE_TABLE = buildDefaultCodeTable();

function VcdiffReader(bytes) { this.b = bytes; this.pos = 0; }
VcdiffReader.prototype.varint = function () {
  var n = 0;
  while (true) {
    if (this.pos >= this.b.length) throw new Error("VCDIFF: varint terpotong");
    var x = this.b[this.pos++];
    n = n * 128 + (x & 0x7F);
    if (!(x & 0x80)) break;
  }
  return n;
};
VcdiffReader.prototype.byte = function () {
  if (this.pos >= this.b.length) throw new Error("VCDIFF: data terpotong");
  return this.b[this.pos++];
};

function parseVcdiffHeader(bytes) {
  var r = new VcdiffReader(bytes);
  if (r.byte() !== 0xD6 || r.byte() !== 0xC3 || r.byte() !== 0xC4) throw new Error("Berkas patch tidak dikenali (bukan xdelta)");
  var version = r.byte();
  if (version !== 0) throw new Error("Versi VCDIFF tidak didukung: " + version);
  var ind = r.byte();
  var secondaryId = -1;
  if (ind & 0x01) secondaryId = r.byte();
  var codeTable = DEFAULT_CODE_TABLE, nearSize = 4, sameSize = 3;
  if (ind & 0x02) {
    var ctLen = r.varint();
    var ctStart = r.pos;
    nearSize = r.byte(); sameSize = r.byte();
    codeTable = [];
    for (var i = 0; i < 256; i++) {
      codeTable.push([r.byte(), r.byte(), r.byte(), r.byte(), r.byte(), r.byte()]);
    }
    r.pos = ctStart + ctLen;
  }
  var appHeader = "";
  if (ind & 0x04) {
    var ahLen = r.varint();
    var ah = bytes.subarray(r.pos, r.pos + ahLen);
    r.pos += ahLen;
    var s = "";
    for (var j = 0; j < ah.length; j++) s += String.fromCharCode(ah[j]);
    appHeader = s;
  }
  return { reader: r, secondaryId: secondaryId, codeTable: codeTable, nearSize: nearSize, sameSize: sameSize, appHeader: appHeader };
}

/* Baca daftar jendela tanpa mendekode: untuk total target & progres. */
function scanWindows(bytes) {
  var h = parseVcdiffHeader(bytes);
  var r = h.reader;
  var windows = [];
  var totalTarget = 0;
  while (r.pos < bytes.length) {
    var winStart = r.pos;
    var winInd = r.byte();
    var srcLen = 0, srcOff = 0;
    if (winInd & 0x03) { srcLen = r.varint(); srcOff = r.varint(); }
    var deltaLen = r.varint();
    var deltaStart = r.pos;
    var targetLen = r.varint();
    windows.push({ winStart: winStart, winInd: winInd, srcLen: srcLen, srcOff: srcOff, deltaLen: deltaLen, deltaStart: deltaStart, targetLen: targetLen });
    totalTarget += targetLen;
    r.pos = deltaStart + deltaLen;
  }
  return { header: h, windows: windows, totalTarget: totalTarget };
}

/* Terapkan delta VCDIFF.
 * opts: {
 *   delta: Uint8Array,
 *   readSource: async (pos, len) => Uint8Array   // dari ISO pemain
 *   readTargetHistory: async (pos, len) => Uint8Array // untuk jendela VCD_TARGET (jarang)
 *   onOutput: async (chunk) => void
 *   onProgress: (produced, total) => void
 * }
 */
async function applyVcdiff(opts) {
  var bytes = opts.delta;
  var scan = scanWindows(bytes);
  var h = scan.header;
  var produced = 0;
  var secStreams = { data: new XzStream(), inst: new XzStream(), addr: new XzStream() };
  for (var wi = 0; wi < scan.windows.length; wi++) {
    var w = scan.windows[wi];
    var r = new VcdiffReader(bytes);
    r.pos = w.deltaStart;
    var targetLen = r.varint();
    var deltaInd = r.byte();
    var dataLen = r.varint(), instLen = r.varint(), addrLen = r.varint();
    var expectedAdler = -1;
    if (w.winInd & 0x04) {
      expectedAdler = ((bytes[r.pos] << 24) | (bytes[r.pos + 1] << 16) | (bytes[r.pos + 2] << 8) | bytes[r.pos + 3]) >>> 0;
      r.pos += 4;
    }
    var dataSec = bytes.subarray(r.pos, r.pos + dataLen); r.pos += dataLen;
    var instSec = bytes.subarray(r.pos, r.pos + instLen); r.pos += instLen;
    var addrSec = bytes.subarray(r.pos, r.pos + addrLen); r.pos += addrLen;
    if (deltaInd & 0x01) dataSec = decompressSection(dataSec, secStreams.data);
    if (deltaInd & 0x02) instSec = decompressSection(instSec, secStreams.inst);
    if (deltaInd & 0x04) addrSec = decompressSection(addrSec, secStreams.addr);

    var target = new Uint8Array(targetLen);
    var tpos = 0;
    var dataPos = 0, instPos = 0, addrPos = 0;
    var near = new Array(h.nearSize).fill(0);
    var same = new Array(h.sameSize * 256).fill(0);
    var nextNear = 0;
    var srcLen = w.srcLen;

    function instVarint() {
      var n = 0;
      while (true) {
        if (instPos >= instSec.length) throw new Error("VCDIFF: instruksi terpotong");
        var x = instSec[instPos++];
        n = n * 128 + (x & 0x7F);
        if (!(x & 0x80)) break;
      }
      return n;
    }
    function addrVarint() {
      var n = 0;
      while (true) {
        if (addrPos >= addrSec.length) throw new Error("VCDIFF: alamat terpotong");
        var x = addrSec[addrPos++];
        n = n * 128 + (x & 0x7F);
        if (!(x & 0x80)) break;
      }
      return n;
    }
    function decodeAddress(mode) {
      var a;
      if (mode === 0) a = addrVarint();
      else if (mode === 1) a = (srcLen + tpos) - addrVarint();
      else if (mode < 2 + h.nearSize) a = near[mode - 2] + addrVarint();
      else a = same[(mode - 2 - h.nearSize) * 256 + addrSec[addrPos++]];
      near[nextNear] = a;
      nextNear = (nextNear + 1) % h.nearSize;
      same[a % (h.sameSize * 256)] = a;
      return a;
    }
    async function execCopy(size, mode) {
      var a = decodeAddress(mode);
      if (a < 0) throw new Error("VCDIFF: alamat salin tidak valid");
      var remaining = size;
      var cur = a;
      while (remaining > 0) {
        if (cur < srcLen) {
          var n = Math.min(remaining, srcLen - cur);
          var chunk;
          if (w.winInd & 0x02) {
            if (!opts.readTargetHistory) throw new Error("VCDIFF: jendela target tidak didukung di sini");
            chunk = await opts.readTargetHistory(w.srcOff + cur, n);
          } else {
            chunk = await opts.readSource(w.srcOff + cur, n);
          }
          if (!chunk || chunk.length !== n) throw new Error("VCDIFF: gagal membaca ISO sumber");
          target.set(chunk, tpos);
          tpos += n; cur += n; remaining -= n;
        } else {
          var tIdx = cur - srcLen;
          if (tIdx >= tpos) throw new Error("VCDIFF: salin dari target yang belum terhasil");
          var avail = tpos - tIdx;
          if (avail >= remaining) {
            target.set(target.subarray(tIdx, tIdx + remaining), tpos);
            tpos += remaining; remaining = 0;
          } else {
            /* Salin tumpang tindih: pola berulang, salin per byte. */
            for (var k = 0; k < remaining; k++) {
              target[tpos] = target[tIdx + k];
              tpos++;
            }
            remaining = 0;
          }
        }
      }
    }
    async function execInst(type, size, mode) {
      if (type === INST_ADD) {
        if (dataPos + size > dataSec.length) throw new Error("VCDIFF: data ADD terpotong");
        target.set(dataSec.subarray(dataPos, dataPos + size), tpos);
        dataPos += size; tpos += size;
      } else if (type === INST_RUN) {
        var b = dataSec[dataPos++];
        target.fill(b, tpos, tpos + size);
        tpos += size;
      } else if (type === INST_COPY) {
        await execCopy(size, mode);
      }
    }
    while (tpos < targetLen) {
      if (instPos >= instSec.length) throw new Error("VCDIFF: instruksi habis sebelum jendela selesai");
      var op = instSec[instPos++];
      var e = h.codeTable[op];
      var size1 = e[1] === 0 ? instVarint() : e[1];
      var size2 = e[3] !== INST_NOOP ? (e[4] === 0 ? instVarint() : e[4]) : 0;
      await execInst(e[0], size1, e[2]);
      if (e[3] !== INST_NOOP) await execInst(e[3], size2, e[5]);
      if (tpos > targetLen) throw new Error("VCDIFF: hasil jendela melebihi target");
    }
    if (expectedAdler >= 0 && adler32(target) !== expectedAdler) {
      throw new Error("VCDIFF: checksum jendela tidak cocok (patch atau ISO tidak sesuai)");
    }
    produced += targetLen;
    if (opts.onOutput) await opts.onOutput(target);
    if (opts.onProgress) opts.onProgress(produced, scan.totalTarget);
  }
  return { totalTarget: scan.totalTarget, appHeader: h.appHeader };
}

/* Ekspor untuk pengujian Node (diabaikan browser). */
if (typeof module !== "undefined" && module.exports) {
  module.exports = { Md5: Md5, Crc32: Crc32, adler32: adler32, xzDecompress: xzDecompress, XzStream: XzStream, decompressSection: decompressSection, scanWindows: scanWindows, applyVcdiff: applyVcdiff };
}

/* ================= Antarmuka patcher (browser) ================= */
var PATCHER_RELEASES = [
  { slug: "popolocrois", name: "PoPoLoCrois", version: "v4",
    xdeltaUrl: "assets/patches/PoPoLoCrois_ID_v4.xdelta",
    xdeltaSize: 3737544, xdeltaMd5: "b38cbe37f8cbe8fc042e25769aff7de9",
    sourceMd5: "2881ef285d3ad2233237d7aa912155c5", sourceSize: 1259372544,
    targetCrc32: "6b4c9de3", outputName: "PoPoLoCrois_Indonesia_Full_v4.iso" },
  { slug: "mystic-chronicles", name: "Mystic Chronicles", version: "v11",
    xdeltaUrl: "assets/patches/Mystic_ID_v11.xdelta",
    xdeltaSize: 8724834, xdeltaMd5: "7fb15b2329f30d9dd974e5dbae8bdc69",
    sourceMd5: "e5e21ca5bc966878d859c32dee058908", sourceSize: 207257600,
    targetCrc32: "1749619d", outputName: "MysticChronicles_Indonesia_Full_v11.iso" },
  { slug: "brandish-the-dark-revenant", name: "Brandish - The Dark Revenant", version: "v8",
    xdeltaUrl: "assets/patches/Brandish_ID_v8.xdelta",
    xdeltaSize: 1955167, xdeltaMd5: "55cc98316b8c7921d0bfbb0e9bf279ff",
    sourceMd5: "e1917af29b9f1bd71dab6a975416ad78", sourceSize: 399835136,
    targetCrc32: "883ac659", outputName: "Brandish_Indonesia_Full_v8.iso" },
  { slug: "lunar-silver-star-harmony", name: "Lunar - Silver Star Harmony", version: "v4",
    xdeltaUrl: "assets/patches/LunarSilverStarHarmony_Indonesia_v4.xdelta",
    xdeltaSize: 5594014, xdeltaMd5: "500e90b5ded3c827ac14488c1b989ca3",
    sourceMd5: "8060253a45b50acc5bc088eba69b86d7", sourceSize: 978845696,
    targetCrc32: "6a9149b1", outputName: "Lunar_SilverStarHarmony_ID_v4.iso" },
  { slug: "persona-3-portable", name: "Persona 3 Portable", version: "v6",
    xdeltaUrl: "assets/patches/Persona3Portable_Indonesia_v6.xdelta",
    xdeltaSize: 16314019, xdeltaMd5: "d5fa2493495d20a201a2589552fb7303",
    sourceMd5: "72c194c04fbd2657acb418413c0de873", sourceSize: 1321861120,
    targetCrc32: "42b72989", outputName: "Persona3Portable_Indonesia_Full_v6.iso" },
  { slug: "star-ocean-second-evolution", name: "Star Ocean - Second Evolution", version: "v8",
    xdeltaUrl: "assets/patches/StarOceanSE_ID_v8.xdelta",
    xdeltaSize: 35618495, xdeltaMd5: "c79c75d60a785807932a3b9e1eac28e9",
    sourceMd5: "b5a7e82a0d01786b905a870a8d512b64", sourceSize: 1439825920,
    targetCrc32: "5f1b4abe", outputName: "StarOcean_Indonesia_v8.iso" }
];

function patcherFmtBytes(b) {
  if (b >= 1073741824) return (b / 1073741824).toFixed(2).replace(".", ",") + " GB";
  if (b >= 1048576) return (b / 1048576).toFixed(2).replace(".", ",") + " MB";
  return b + " B";
}
function patcherYield() {
  return new Promise(function (resolve) { setTimeout(resolve, 0); });
}

function initPatcher() {
  var root = document.getElementById("patcher");
  if (!root) return;
  var listEl = document.getElementById("patcher-list");
  var fileInput = document.getElementById("patcher-file");
  var fileLabel = document.getElementById("patcher-file-name");
  var startBtn = document.getElementById("patcher-start");
  var statusEl = document.getElementById("patcher-status");
  var barEl = document.getElementById("patcher-bar-fill");
  var barWrap = document.getElementById("patcher-bar");
  var resultEl = document.getElementById("patcher-result");
  var downloadEl = document.getElementById("patcher-download");
  var resultInfo = document.getElementById("patcher-result-info");
  var selected = null;
  var isoFile = null;
  var busy = false;
  var resultUrl = null;

  var toggleBtn = document.createElement("button");
  toggleBtn.type = "button";
  toggleBtn.className = "patcher-toggle";
  toggleBtn.setAttribute("aria-expanded", "false");
  var toggleName = document.createElement("span");
  toggleName.className = "patcher-toggle-name";
  toggleName.textContent = "Pilih game";
  var toggleVer = document.createElement("span");
  toggleVer.className = "patcher-ver";
  toggleVer.hidden = true;
  var toggleArrow = document.createElement("span");
  toggleArrow.className = "patcher-arrow";
  toggleArrow.textContent = "\u25BE";
  toggleBtn.appendChild(toggleName); toggleBtn.appendChild(toggleVer); toggleBtn.appendChild(toggleArrow);
  listEl.appendChild(toggleBtn);
  var rowsWrap = document.createElement("div");
  rowsWrap.className = "patcher-rows";
  rowsWrap.hidden = true;
  listEl.appendChild(rowsWrap);

  function setOpen(open) {
    rowsWrap.hidden = !open;
    toggleBtn.setAttribute("aria-expanded", open ? "true" : "false");
    toggleArrow.textContent = open ? "\u25B4" : "\u25BE";
  }
  toggleBtn.addEventListener("click", function () { setOpen(rowsWrap.hidden); });

  function renderReleases(list) {
    rowsWrap.textContent = "";
    list.forEach(function (rel) {
    var row = document.createElement("button");
    row.type = "button";
    row.className = "patcher-row";
    var name = document.createElement("span");
    name.className = "patcher-row-name";
    name.textContent = rel.name;
    var ver = document.createElement("span");
    ver.className = "patcher-ver";
    ver.textContent = rel.version;
    row.appendChild(name); row.appendChild(ver);
    row.addEventListener("click", function () {
      selected = rel;
      var rows = rowsWrap.querySelectorAll(".patcher-row");
      rows.forEach(function (r) { r.classList.remove("selected"); });
      row.classList.add("selected");
      toggleName.textContent = rel.name;
      toggleVer.textContent = rel.version;
      toggleVer.hidden = false;
      setOpen(false);
      refreshStart();
      setStatus(rel.name + " " + rel.version + " dipilih. Sekarang pilih ISO asli " + rel.name + " milikmu.", "");
    });
    rowsWrap.appendChild(row);
    });
  }
  renderReleases(PATCHER_RELEASES);

  /* Daftar otomatis: rilis terbaru per game dari data publik yang sama
     dengan kartu unduhan. Rilis baru otomatis muncul sesudah sinkronisasi;
     berkas xdelta tetap dilayani dari domain ini (assets/patches/). */
  (async function () {
    try {
      var base = "https://bwjjikmoumacnkybpmvz.supabase.co/rest/v1/";
      var key = "sb_publishable_zFK9s9Yi2jelI5gMr_XYfw_3Blygmvc";
      var hdr = { headers: { apikey: key } };
      var relResp = await fetch(base + "releases?select=project_id,version_label,file_name,file_size,md5_patch,md5_source_iso,crc32_patched_iso,source_iso_size,released_at&published=eq.true&order=released_at.desc", hdr);
      var projResp = await fetch(base + "projects?select=id,slug,name", hdr);
      if (!relResp.ok || !projResp.ok) return;
      var rels = await relResp.json();
      var projs = await projResp.json();
      var byId = {};
      projs.forEach(function (p) { byId[p.id] = p; });
      var seen = {};
      var list = [];
      for (var i = 0; i < rels.length; i++) {
        var r = rels[i];
        if (seen[r.project_id]) continue;
        seen[r.project_id] = true;
        var p = byId[r.project_id];
        if (!p || !r.file_name || !r.md5_source_iso || !r.crc32_patched_iso || !r.source_iso_size) continue;
        var url = "assets/patches/" + r.file_name;
        var head = await fetch(url, { method: "HEAD" }).catch(function () { return null; });
        if (!head || !head.ok) continue;
        list.push({
          slug: p.slug, name: p.name, version: r.version_label,
          xdeltaUrl: url, xdeltaSize: r.file_size, xdeltaMd5: r.md5_patch,
          sourceMd5: r.md5_source_iso, sourceSize: r.source_iso_size,
          targetCrc32: r.crc32_patched_iso,
          outputName: p.name.replace(/[^A-Za-z0-9]+/g, "") + "_Indonesia_" + r.version_label + ".iso"
        });
      }
      if (list.length) renderReleases(list);
    } catch (e) { /* daftar tertanam tetap dipakai */ }
  })();

  function setStatus(msg, kind) {
    statusEl.textContent = msg;
    statusEl.className = "patcher-status" + (kind ? " " + kind : "");
  }
  function setProgress(frac) {
    if (frac === null) { barWrap.hidden = true; return; }
    barWrap.hidden = false;
    barEl.style.width = Math.max(0, Math.min(100, Math.round(frac * 100))) + "%";
  }
  function refreshStart() {
    startBtn.disabled = busy || !selected || !isoFile;
  }
  fileInput.addEventListener("change", function () {
    isoFile = fileInput.files && fileInput.files[0] ? fileInput.files[0] : null;
    fileLabel.textContent = isoFile ? isoFile.name + " (" + patcherFmtBytes(isoFile.size) + ")" : "Belum ada ISO dipilih";
    refreshStart();
  });

  startBtn.addEventListener("click", function () {
    if (busy || !selected || !isoFile) return;
    runPatcher(selected, isoFile);
  });

  async function runPatcher(rel, file) {
    busy = true; refreshStart();
    resultEl.hidden = true;
    if (resultUrl) { URL.revokeObjectURL(resultUrl); resultUrl = null; }
    try {
      /* 1. Unduh xdelta resmi (satu-satunya unduhan; ISO tidak dikirim ke mana pun). */
      setStatus("Mengunduh patch " + rel.name + " " + rel.version + "…", "");
      setProgress(0);
      var resp;
      try { resp = await fetch(rel.xdeltaUrl); }
      catch (e) { throw new Error("Patch gagal diunduh. Periksa koneksimu lalu coba lagi."); }
      if (!resp.ok) throw new Error("Gagal mengunduh patch (HTTP " + resp.status + "). Periksa koneksimu lalu coba lagi.");
      var deltaBuf = await resp.arrayBuffer();
      var delta = new Uint8Array(deltaBuf);
      var dm = new Md5(); dm.update(delta);
      if (dm.hex() !== rel.xdeltaMd5) throw new Error("Berkas patch yang terunduh tidak cocok dengan checksum resmi. Coba lagi; bila tetap gagal, pakai cara UniPatcher di atas.");

      /* 2. Periksa ISO pemain: ukuran lalu MD5. ISO hanya dibaca lokal. */
      if (file.size !== rel.sourceSize) {
        throw new Error("ISO ini ukurannya " + patcherFmtBytes(file.size) + ", sedangkan ISO asli " + rel.name + " berukuran " + patcherFmtBytes(rel.sourceSize) + ". Patch tidak dipasang. Pastikan kamu memilih ISO asli versi USA yang bersih, bukan ISO yang sudah terpatch.");
      }
      setStatus("Memeriksa ISO-mu (MD5)… ISO tetap di perangkatmu, tidak diunggah.", "");
      var md5 = new Md5();
      var chunkSize = 4 * 1024 * 1024;
      for (var pos = 0; pos < file.size; pos += chunkSize) {
        var slice = await file.slice(pos, Math.min(file.size, pos + chunkSize)).arrayBuffer();
        md5.update(new Uint8Array(slice));
        setProgress(pos / file.size);
        await patcherYield();
      }
      var srcMd5 = md5.hex();
      if (srcMd5 !== rel.sourceMd5) {
        throw new Error("MD5 ISO-mu " + srcMd5 + " tidak sama dengan MD5 resmi " + rel.sourceMd5 + ". Patch tidak dipasang dan tidak ada berkas hasil. Pakai ISO asli versi USA yang MD5-nya cocok (lihat panel Checksum & kompatibilitas di kartu game).");
      }

      /* 3. Terapkan patch lokal. */
      setStatus("ISO cocok. Memasang patch… jangan tutup halaman ini.", "");
      setProgress(0);
      var parts = [];
      var crc = new Crc32();
      var cache = new Map();
      var CACHE_CHUNK = 4 * 1024 * 1024;
      async function readSource(pos, len) {
        var out = new Uint8Array(len);
        var written = 0;
        while (written < len) {
          var idx = Math.floor((pos + written) / CACHE_CHUNK);
          var chunk = cache.get(idx);
          if (!chunk) {
            var start = idx * CACHE_CHUNK;
            var buf = await file.slice(start, Math.min(file.size, start + CACHE_CHUNK)).arrayBuffer();
            chunk = new Uint8Array(buf);
            cache.set(idx, chunk);
            if (cache.size > 6) {
              var firstKey = cache.keys().next().value;
              cache.delete(firstKey);
            }
          }
          var off = (pos + written) - idx * CACHE_CHUNK;
          var n = Math.min(len - written, chunk.length - off);
          out.set(chunk.subarray(off, off + n), written);
          written += n;
        }
        return out;
      }
      var lastYield = 0;
      await applyVcdiff({
        delta: delta,
        readSource: readSource,
        onOutput: async function (chunk) {
          parts.push(chunk);
          crc.update(chunk);
        },
        onProgress: function (produced, total) {
          setProgress(total > 0 ? produced / total : 0);
          setStatus("Memasang patch… " + patcherFmtBytes(produced) + " dari " + patcherFmtBytes(total) + ".", "");
        }
      });

      /* 4. Periksa CRC32 hasil; hanya tawarkan unduhan bila cocok. */
      var resultCrc = crc.hex();
      if (resultCrc !== rel.targetCrc32) {
        parts = [];
        throw new Error("CRC32 hasil " + resultCrc + " tidak sama dengan CRC32 resmi " + rel.targetCrc32 + ". Berkas hasil tidak ditawarkan. Coba lagi, atau pakai cara UniPatcher di atas.");
      }
      setProgress(1);
      var blob = new Blob(parts, { type: "application/octet-stream" });
      parts = [];
      resultUrl = URL.createObjectURL(blob);
      downloadEl.href = resultUrl;
      downloadEl.setAttribute("download", rel.outputName);
      resultInfo.textContent = rel.outputName + " · " + patcherFmtBytes(blob.size) + " · CRC32 " + resultCrc + " cocok dengan nilai resmi.";
      resultEl.hidden = false;
      setStatus("Selesai! Patch terpasang dan CRC32 hasil cocok. Unduh berkas hasil di bawah, lalu buka di PPSSPP.", "ok");
    } catch (err) {
      setProgress(null);
      setStatus(err && err.message ? err.message : "Terjadi kesalahan tak terduga. Coba lagi, atau pakai cara UniPatcher di atas.", "error");
    } finally {
      busy = false; refreshStart();
    }
  }
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPatcher);
  } else {
    initPatcher();
  }
}
