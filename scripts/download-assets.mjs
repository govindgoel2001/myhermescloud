import { writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');

const assets = [
  // Hero
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/69d86fcc1951eb5722bf3d21_hermes-title.png', out: 'public/images/hermes-title.png' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/69d870ae4a413a2b1d4a916c_hermes-hero-img.webp', out: 'public/images/hermes-hero-img.webp' },
  // Section 2 - Full Hermes Power
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/69d871477ab054f019702d6a_hermes-img2.png', out: 'public/images/hermes-img2.png' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/698412f7f29ce1cb39e42d8f_openclaw-stars-left.svg', out: 'public/images/stars-left.svg' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/69841400dcb69fdcdc941ba2_openclaw-stars-right.svg', out: 'public/images/stars-right.svg' },
  // Logos
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/6985eb9279cafba183ffa498_Atomic%20Bot%20Logo%20(full).svg', out: 'public/images/atomic-bot-logo.svg' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/69d872396ebfa81ccdf1aa27_hermes-logo.svg', out: 'public/images/hermes-logo.svg' },
  // VS section
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/6985ec11f1845ed2085e89f6_vs.svg', out: 'public/images/vs.svg' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/6984d079df3f5a9d72849e52_Checkmark%20Icon.svg', out: 'public/images/checkmark-icon.svg' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/6984d071464acd0f37aeb8c2_X%20Icon.svg', out: 'public/images/x-icon.svg' },
  // Testimonial avatars
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/69df96946c56b009ad5f2dca_hermes-review_photo-01.webp', out: 'public/images/review-01.webp' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/69df96944b104886b646467b_hermes-review_photo-02.webp', out: 'public/images/review-02.webp' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/69df9694d9b2d7830233d3c3_hermes-review_photo-03.webp', out: 'public/images/review-03.webp' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/69df969387d9d4a518e07823_hermes-review_photo-04.webp', out: 'public/images/review-04.webp' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/69df9694d73b5ea48df62129_hermes-review_photo-05.webp', out: 'public/images/review-05.webp' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/69df9693f678dff1c43cbbb5_hermes-review_photo-06.webp', out: 'public/images/review-06.webp' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/69df96938cad4875d6c661b4_hermes-review_photo-07.webp', out: 'public/images/review-07.webp' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/69df9693231c0cbb580c0ddf_hermes-review_photo-08.webp', out: 'public/images/review-08.webp' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/69df969f9677f67205c577ab_hermes-review_photo-09.webp', out: 'public/images/review-09.webp' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/69df9693b033ccb068e66b3d_hermes-review_photo-10.webp', out: 'public/images/review-10.webp' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/69df9694d73b5ea48df62134_hermes-review_photo-11.webp', out: 'public/images/review-11.webp' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/69df96944def6bf6570b01ff_hermes-review_photo-12.webp', out: 'public/images/review-12.webp' },
  // Feature images
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/6984e7360ce010d4cfb8abb8_featured%201.webp', out: 'public/images/featured-1.webp' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/6984e736e85cadeb478f03a7_featured%202.webp', out: 'public/images/featured-2.webp' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/6984e7366082657016f0fb62_featured%203.webp', out: 'public/images/featured-3.webp' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/6984e736d1295b19d084cf5f_featured%204.webp', out: 'public/images/featured-4.webp' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/6984e73688cb63b401eb043d_featured%205.webp', out: 'public/images/featured-5.webp' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/6984e736d279815aecf24f38_featured%206.webp', out: 'public/images/featured-6.webp' },
  // How it works images
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/6985ed83e7bae9a4de13c4e0_Card1.webp', out: 'public/images/how-card1-computer.webp' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/698cc374753a0b7fbea5eef9_Card1.webp', out: 'public/images/how-card1-cloud.webp' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/6985ed83cebaba63a1e92ba7_Card2.webp', out: 'public/images/how-card2.webp' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/6984dc7c687cf8e3b1ca2546_Card1%20(2).webp', out: 'public/images/how-card3.webp' },
  // Download section - iPhone mockup
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/698df9f5780aedf2442a21e1_Frame%202131329714%20(1).webp', out: 'public/images/iphone-mockup.webp' },
  // Apps grid
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/6984ed44a7e76a7375ce30c4_gmail.webp', out: 'public/images/app-gmail.webp' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/6984ed449b4a85619b036276_gcalendar.webp', out: 'public/images/app-gcalendar.webp' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/6984ed449757ab3ff9183263_disc.webp', out: 'public/images/app-drive.webp' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/6984ed44993147abf516a150_figma.webp', out: 'public/images/app-figma.webp' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/6984ed4917aef1de78c25f57_trello.webp', out: 'public/images/app-trello.webp' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/6984f23a688397ae031e394c_whatsup.webp', out: 'public/images/app-whatsapp.webp' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/6984f23a4640613ced28e25a_telegram.webp', out: 'public/images/app-telegram.webp' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/6984f23a833022e8c4ca9f18_slack.webp', out: 'public/images/app-slack.webp' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/6984f23d4ba1a26310780e8a_ghitup.webp', out: 'public/images/app-github.webp' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/6984f23a3a08519a51508c52_signal.webp', out: 'public/images/app-signal.webp' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/6984f23d8e50d277acc4122d_discord.webp', out: 'public/images/app-discord.webp' },
  // CTA section decorations
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/6985d498cf4bd9c3b3fb66b1_left%20logos.svg', out: 'public/images/cta-left-logos.svg' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/6985d49a72913624d3945585_right%20logos.svg', out: 'public/images/cta-right-logos.svg' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/6985092e1b1b1406691529d1_Vector.svg', out: 'public/images/cta-arrow.svg' },
  // Banner bg
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/6984d885eab37335354f8c14_Frame.webp', out: 'public/images/banner-bg.webp' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/6984eace55279aaea3a31e01_big%20logo.webp', out: 'public/images/big-logo.webp' },
  // Favicons
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/698cc4b2a5a66c503e352bba_32.png', out: 'public/seo/favicon-32.png' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/698cc4b59604aa05a4f40e82_256.png', out: 'public/seo/apple-touch-icon.png' },
  // Platform icons for download section
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/69a1b16faa9891b26cf92835_apple%20logo.svg', out: 'public/images/icon-apple.svg' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/69a1c87493bebd3453d15ee7_windows11-original%20logo.svg', out: 'public/images/icon-windows.svg' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/69a1c86e158695d08ec84e02_cloud.svg', out: 'public/images/icon-cloud.svg' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/69a1c8782cdad07c6b07a8a6_apple-app-store%20logo.svg', out: 'public/images/icon-appstore.svg' },
  // FAQ expand icon
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/69850762668ba2eb7120001d_Arrows%20(1).svg', out: 'public/images/faq-arrow.svg' },
  // Social icons for footer
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/69c399b46e9407982acda9eb_Frame%202131329787.svg', out: 'public/images/social-discord.svg' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/69c399b448e648609132fd86_Group.svg', out: 'public/images/social-x.svg' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/69c399b4c41aeac32f516b76_linkedin%20logo.svg', out: 'public/images/social-linkedin.svg' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/69c399b466f89d2792262fbe_GitHub.svg', out: 'public/images/social-github.svg' },
  { url: 'https://cdn.prod.website-files.com/6981cca3fe2c3f562a2ad751/69d3a98b09d542d514293fc9_Facebook.svg', out: 'public/images/social-facebook.svg' },
];

async function downloadAsset(url, outPath) {
  const fullPath = join(ROOT, outPath);
  mkdirSync(dirname(fullPath), { recursive: true });
  try {
    const res = await fetch(url);
    if (!res.ok) { console.error(`FAIL ${res.status}: ${url}`); return; }
    const buf = await res.arrayBuffer();
    writeFileSync(fullPath, Buffer.from(buf));
    console.log(`OK: ${outPath}`);
  } catch (e) {
    console.error(`ERR: ${outPath} — ${e.message}`);
  }
}

// Download in batches of 4
async function run() {
  for (let i = 0; i < assets.length; i += 4) {
    const batch = assets.slice(i, i + 4);
    await Promise.all(batch.map(a => downloadAsset(a.url, a.out)));
  }
  console.log('Done.');
}
run();
