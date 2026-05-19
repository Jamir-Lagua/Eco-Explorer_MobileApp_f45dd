const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const source = 'public/logo.png';
const sizes = [
  { path: 'android/app/src/main/res/mipmap-ldpi/ic_launcher.png', size: 36 },
  { path: 'android/app/src/main/res/mipmap-mdpi/ic_launcher.png', size: 48 },
  { path: 'android/app/src/main/res/mipmap-hdpi/ic_launcher.png', size: 72 },
  { path: 'android/app/src/main/res/mipmap-xhdpi/ic_launcher.png', size: 96 },
  { path: 'android/app/src/main/res/mipmap-xxhdpi/ic_launcher.png', size: 144 },
  { path: 'android/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png', size: 192 }
];

async function createIcons() {
  for (const item of sizes) {
    const dir = path.dirname(item.path);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    await sharp(source)
      .resize(item.size, item.size)
      .toFile(item.path);
    console.log('Created: ' + item.path);
  }
  console.log('All icons created successfully.');
}

createIcons().catch(err => {
  console.error(err);
  process.exit(1);
});
