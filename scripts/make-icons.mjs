// Rebuilds the app icons from the "d" in public/logo.png. Run: node scripts/make-icons.mjs
import sharp from 'sharp'
const [W, H] = [98, 140]
const raw = await sharp('public/logo.png').extract({ left: 0, top: 0, width: W, height: H }).extractChannel('alpha').raw().toBuffer()
// The "y" starts right after the "d": keep only the shape connected to the d itself
const keep = new Uint8Array(W * H), queue = []
let seed = 0
for (let i = 0; i < raw.length; i++) if (raw[i] > raw[seed]) seed = i
queue.push(seed); keep[seed] = 1
while (queue.length) {
  const i = queue.pop(), x = i % W, y = (i / W) | 0
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) {
    const a = x + dx, b = y + dy, j = b * W + a
    if (a >= 0 && b >= 0 && a < W && b < H && !keep[j] && raw[j] > 8) { keep[j] = 1; queue.push(j) }
  }
}
for (let i = 0; i < raw.length; i++) if (!keep[i]) raw[i] = 0
const box = await sharp(raw, { raw: { width: W, height: H, channels: 1 } }).png().toBuffer()
// Enlarge a lot, then sharpen the edge again so the letter stays crisp at every size
const cut = await sharp(box).trim({ background: '#000', threshold: 10 }).png().toBuffer()
const padded = await sharp(cut).extend({ top: 6, bottom: 6, left: 6, right: 6, background: '#000' }).png().toBuffer()
const smooth = await sharp(padded).resize({ height: 1500, kernel: 'cubic' }).blur(9).png().toBuffer()
const crisp = await sharp(smooth).linear(5, -510).extractChannel(0).png().toBuffer()
const big = await sharp(crisp).trim({ background: '#000', threshold: 10 }).png().toBuffer()

export async function icon(file, size, share, { bg, fg }) {
  const { data, info } = await sharp(big).resize({ height: Math.round(size * share) }).extractChannel(0).raw().toBuffer({ resolveWithObject: true })
  const { width, height } = info
  const letter = await sharp({ create: { width, height, channels: 3, background: fg } }).joinChannel(data, { raw: { width, height, channels: 1 } }).png().toBuffer()
  // Nudge left: the tall stem makes a "d" look too far right when it is centred by measurement
  await sharp({ create: { width: size, height: size, channels: 3, background: bg } })
    .composite([{ input: letter, left: Math.round((size - width) / 2 - size * 0.012), top: Math.round((size - height) / 2) }]).png().toFile(file)
}
if (!process.argv[2]) {
  const look = { bg: '#0b0b0b', fg: '#c6ab63' }
  await Promise.all([icon('public/icon-192.png', 192, 0.6, look), icon('public/icon-512.png', 512, 0.6, look), icon('public/icon-maskable.png', 512, 0.5, look), icon('public/apple-touch-icon.png', 180, 0.6, look)])
}
