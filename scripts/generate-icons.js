#!/usr/bin/env node
import sharp from 'sharp';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const svgPath = join(__dirname, '../public/icons/icon.svg');
const outputDir = join(__dirname, '../public/icons');

async function convertSvgToPng() {
    try {
        console.log('🎨 Converting SVG to PNG icons...\n');

        // Read SVG file
        const svgBuffer = readFileSync(svgPath);

        // Convert to 192x192 PNG
        console.log('📐 Creating 192x192 icon...');
        await sharp(svgBuffer)
            .resize(192, 192)
            .png({
                compressionLevel: 9,
                adaptiveFiltering: true,
                palette: true
            })
            .toFile(join(outputDir, 'icon-192x192.png'));
        console.log('✅ icon-192x192.png created');

        // Convert to 512x512 PNG
        console.log('📐 Creating 512x512 icon...');
        await sharp(svgBuffer)
            .resize(512, 512)
            .png({
                compressionLevel: 9,
                adaptiveFiltering: true,
                palette: true
            })
            .toFile(join(outputDir, 'icon-512x512.png'));
        console.log('✅ icon-512x512.png created');

        console.log('\n🎉 All icons generated successfully!');
        console.log('\nGenerated files:');
        console.log('  - public/icons/icon-192x192.png (192x192)');
        console.log('  - public/icons/icon-512x512.png (512x512)');
        console.log('  - public/icons/icon.svg (source)');

    } catch (error) {
        console.error('❌ Error converting SVG to PNG:', error);
        process.exit(1);
    }
}

convertSvgToPng();
