const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const configs = [
  { size: 36, dir: 'mipmap-ldpi' },
  { size: 48, dir: 'mipmap-mdpi' },
  { size: 72, dir: 'mipmap-hdpi' },
  { size: 96, dir: 'mipmap-xhdpi' },
  { size: 144, dir: 'mipmap-xxhdpi' },
  { size: 192, dir: 'mipmap-xxxhdpi' }
];

async function createRoundedIcons() {
  for (const config of configs) {
    const inputPath = path.join('android', 'app', 'src', 'main', 'res', config.dir, 'ic_launcher.png');
    const outputPath = path.join('android', 'app', 'src', 'main', 'res', config.dir, 'ic_launcher_round.png');

    if (!fs.existsSync(inputPath)) {
      console.error('Source not found:', inputPath);
      continue;
    }

    const radius = config.size / 2;
    // Using a circle for a perfect round icon
    const svgMask = Buffer.from(
      `<svg width="${config.size}" height="${config.size}">
        <circle cx="${radius}" cy="${radius}" r="${radius}" fill="white"/>
      </svg>`
    );

    try {
      await sharp(inputPath)
        .resize(config.size, config.size)
        .composite([{
          input: svgMask,
          blend: 'dest-in'
        }])
        .toFile(outputPath);
      console.log('Created:', outputPath);
    } catch (err) {
      console.error('Error processing', inputPath, ':', err);
    }
  }
}

createRoundedIcons();
