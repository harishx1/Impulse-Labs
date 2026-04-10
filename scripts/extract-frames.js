const ffmpeg = require('fluent-ffmpeg');
const ffmpegStatic = require('ffmpeg-static');
const ffprobeStatic = require('ffprobe-static');
const path = require('path');
const fs = require('fs');

// Tell fluent-ffmpeg to use the static binary
ffmpeg.setFfmpegPath(ffmpegStatic);
ffmpeg.setFfprobePath(ffprobeStatic.path);

const videoPath = path.join(__dirname, '..', 'public', 'chip_raw.mp4');
const outputPath = path.join(__dirname, '..', 'public', 'assets', 'chip-sequence');

// Ensure output directory exists
if (!fs.existsSync(outputPath)) {
  fs.mkdirSync(outputPath, { recursive: true });
}

console.log('Starting extraction of 30 frames...');

// Execute extraction using fluent-ffmpeg's built-in evenly-spaced screenshots logic
ffmpeg(videoPath)
  .on('end', () => {
    console.log('Successfully extracted 30 frames to /public/assets/chip-sequence/');
  })
  .on('error', (err) => {
    console.error('Error during extraction:', err);
  })
  // 'screenshots' takes evenly spaced frames mapped between the video start and end
  .screenshots({
    count: 30,
    folder: outputPath,
    filename: 'frame-%i.webp', // Outputs frame-1.webp to frame-30.webp
    // Optional: add a size parameter if you want to downscale or ensure consistent dimensions
    // size: '1920x?' 
  });
