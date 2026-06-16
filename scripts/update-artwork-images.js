#!/usr/bin/env node

/**
 * Script to update artworks.json with new image paths
 * Replaces inline data URIs with file paths to SVG assets
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ARTWORKS_FILE = path.join(__dirname, '../src/data/artworks.json');
const IMAGES_DIR = '/images/artworks';
const THUMBNAILS_DIR = '/images/artworks/thumbnails';

// Mapping of artwork IDs to their new image filenames
const imageMapping = {
    'mcn-001': 'mcn-001-gelede.svg',
    'mcn-002': 'mcn-002-dan.svg',
    'mcn-003': 'mcn-003-baule.svg',
    'mcn-004': 'mcn-004-kanaga.svg',
    'mcn-005': 'mcn-005-senufo.svg',
    'mcn-006': 'mcn-006-nok.svg',
    'mcn-007': 'mcn-007-benin.svg',
    'mcn-008': 'mcn-008-bateba.svg',
    'mcn-009': 'mcn-009-akuaba.svg',
    'mcn-010': 'mcn-010-nkisi.svg',
    'mcn-011': 'mcn-011-kente.svg',
    'mcn-012': 'mcn-012-bogolan.svg',
    'mcn-013': 'mcn-013-adire.svg',
    'mcn-014': 'mcn-014-kuba.svg',
    'mcn-015': 'mcn-015-gold-weight.svg',
    'mcn-016': 'mcn-016-fulani-earrings.svg',
    'mcn-017': 'mcn-017-agadez-cross.svg',
    'mcn-018': 'mcn-018-mangbetu-pot.svg',
    'mcn-019': 'mcn-019-hausa-jar.svg',
    'mcn-020': 'mcn-020-shadow-masks.svg',
    'mcn-021': 'mcn-021-modern-griots.svg'
};

function updateArtworks() {
    try {
        // Read the artworks.json file
        const data = fs.readFileSync(ARTWORKS_FILE, 'utf8');
        const artworks = JSON.parse(data);

        let updatedCount = 0;

        // Update each artwork
        artworks.forEach(artwork => {
            const imageFile = imageMapping[artwork.id];

            if (imageFile) {
                // Update to new file paths
                artwork.imageUrl = `${IMAGES_DIR}/${imageFile}`;
                artwork.thumbnailUrl = `${THUMBNAILS_DIR}/${imageFile}`;
                updatedCount++;
                console.log(`✓ Updated ${artwork.id}: ${imageFile}`);
            } else {
                console.log(`- Skipped ${artwork.id}: No SVG file yet (keeping existing image)`);
            }
        });

        // Write back to file with pretty formatting
        fs.writeFileSync(
            ARTWORKS_FILE,
            JSON.stringify(artworks, null, 2),
            'utf8'
        );

        console.log(`\n✅ Successfully updated ${updatedCount} artworks`);
        console.log(`📝 File saved: ${ARTWORKS_FILE}`);

    } catch (error) {
        console.error('❌ Error updating artworks:', error.message);
        process.exit(1);
    }
}

// Run the update
updateArtworks();
