const sharp = require('sharp');
const fs = require('fs').promises;
const path = require('path');

async function getFileSize(filePath) {
  const stats = await fs.stat(filePath);
  return stats.size;
}

function formatBytes(bytes) {
  if (bytes < 1024) return bytes + ' B';
  return (bytes / 1024).toFixed(2) + ' KB';
}

async function optimizeImage(inputPath, outputPath, options = {}) {
  try {
    console.log(`\n📸 Processing: ${path.basename(inputPath)}`);

    // Get original size
    const originalSize = await getFileSize(inputPath);
    console.log(`   Original size: ${formatBytes(originalSize)}`);

    // Process image
    let pipeline = sharp(inputPath);

    if (options.resize) {
      pipeline = pipeline.resize(options.resize.width, options.resize.height, {
        fit: 'cover',
        position: 'center'
      });
    }

    if (options.format === 'webp') {
      pipeline = pipeline.webp({ quality: options.quality || 85 });
    } else if (options.format === 'jpeg' || options.format === 'jpg') {
      pipeline = pipeline.jpeg({ quality: options.quality || 85, mozjpeg: true });
    } else {
      pipeline = pipeline.png({ quality: options.quality || 85, compressionLevel: 9 });
    }

    await pipeline.toFile(outputPath);

    // Get optimized size
    const optimizedSize = await getFileSize(outputPath);
    const reduction = ((originalSize - optimizedSize) / originalSize * 100).toFixed(1);

    console.log(`   Optimized size: ${formatBytes(optimizedSize)}`);
    console.log(`   Reduction: ${reduction}%`);
    console.log(`   ✅ Saved to: ${path.basename(outputPath)}`);

    return { originalSize, optimizedSize, reduction };
  } catch (error) {
    console.error(`   ❌ Error: ${error.message}`);
    throw error;
  }
}

async function main() {
  console.log('🚀 Starting image optimization...\n');

  const publicDir = path.join(__dirname, '../public');

  const images = [
    // Icon files
    {
      input: path.join(publicDir, 'icon.png'),
      output: path.join(publicDir, 'icon.webp'),
      options: {
        resize: { width: 192, height: 192 },
        format: 'webp',
        quality: 85
      }
    },
    {
      input: path.join(publicDir, 'icon-light-32x32.png'),
      output: path.join(publicDir, 'icon-light-32x32.webp'),
      options: {
        format: 'webp',
        quality: 85
      }
    },
    {
      input: path.join(publicDir, 'icon-dark-32x32.png'),
      output: path.join(publicDir, 'icon-dark-32x32.webp'),
      options: {
        format: 'webp',
        quality: 85
      }
    },
    // Apple icon
    {
      input: path.join(publicDir, 'apple-icon.png'),
      output: path.join(publicDir, 'apple-icon-optimized.png'),
      options: {
        resize: { width: 180, height: 180 },
        format: 'png',
        quality: 90
      }
    },
    {
      input: path.join(publicDir, 'apple-icon.png'),
      output: path.join(publicDir, 'apple-icon.webp'),
      options: {
        resize: { width: 180, height: 180 },
        format: 'webp',
        quality: 85
      }
    },
    // Profile picture - optimize heavily (841 KB is too large!)
    {
      input: path.join(publicDir, 'eddiespinoProfilePicture.jpg'),
      output: path.join(publicDir, 'eddiespinoProfilePicture-optimized.jpg'),
      options: {
        format: 'jpg',
        quality: 85
      }
    },
    {
      input: path.join(publicDir, 'eddiespinoProfilePicture.jpg'),
      output: path.join(publicDir, 'eddiespinoProfilePicture.webp'),
      options: {
        format: 'webp',
        quality: 85
      }
    },
    // Placeholder images
    {
      input: path.join(publicDir, 'placeholder-logo.png'),
      output: path.join(publicDir, 'placeholder-logo.webp'),
      options: {
        format: 'webp',
        quality: 80
      }
    },
    {
      input: path.join(publicDir, 'placeholder-user.jpg'),
      output: path.join(publicDir, 'placeholder-user.webp'),
      options: {
        format: 'webp',
        quality: 80
      }
    },
    {
      input: path.join(publicDir, 'placeholder.jpg'),
      output: path.join(publicDir, 'placeholder.webp'),
      options: {
        format: 'webp',
        quality: 80
      }
    }
  ];

  let totalOriginal = 0;
  let totalOptimized = 0;
  let processedCount = 0;

  for (const image of images) {
    try {
      // Check if input file exists
      await fs.access(image.input);

      const result = await optimizeImage(image.input, image.output, image.options);
      totalOriginal += result.originalSize;
      totalOptimized += result.optimizedSize;
      processedCount++;
    } catch (error) {
      if (error.code === 'ENOENT') {
        console.log(`\n⚠️  File not found: ${path.basename(image.input)}`);
      } else {
        console.error(`\n❌ Error processing ${path.basename(image.input)}:`, error.message);
      }
    }
  }

  if (processedCount > 0) {
    const totalReduction = ((totalOriginal - totalOptimized) / totalOriginal * 100).toFixed(1);

    console.log('\n' + '='.repeat(50));
    console.log('📊 Summary:');
    console.log('='.repeat(50));
    console.log(`Total images processed: ${processedCount}`);
    console.log(`Total original size: ${formatBytes(totalOriginal)}`);
    console.log(`Total optimized size: ${formatBytes(totalOptimized)}`);
    console.log(`Total reduction: ${totalReduction}%`);
    console.log('='.repeat(50));
    console.log('\n✨ Optimization complete!\n');
  } else {
    console.log('\n⚠️  No images were processed.\n');
  }
}

main().catch(error => {
  console.error('\n❌ Script failed:', error);
  process.exit(1);
});
