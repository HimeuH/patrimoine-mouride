# Quick Reference: Managing Artwork Images

## Files You'll Work With

- **Artwork Images**: `public/images/artworks/*.svg` (or `.jpg`, `.webp`)
- **Thumbnails**: `public/images/artworks/thumbnails/*.svg` (or `.jpg`, `.webp`)
- **Data File**: `src/data/artworks.json`
- **Update Script**: `scripts/update-artwork-images.js`

## Quick Commands

### View Your Work

```bash
pnpm dev
# Visit http://localhost:5173
# Navigate to Gallery to see artwork images
```

### Update Image Paths in JSON

```bash
# 1. Add new SVG files to public/images/artworks/
# 2. Copy to thumbnails folder
cp public/images/artworks/mcn-XXX-name.svg public/images/artworks/thumbnails/

# 3. Edit scripts/update-artwork-images.js
# Add to imageMapping:
# 'mcn-XXX': 'mcn-XXX-name.svg',

# 4. Run the update script
node scripts/update-artwork-images.js
```

### Create New SVG Artwork

1. **Copy an existing SVG as template**:

   ```bash
   cp public/images/artworks/mcn-001-gelede.svg public/images/artworks/mcn-XXX-newname.svg
   ```

2. **Edit the SVG** with your code editor or design tool

3. **Update the script mapping** (step 3 above)

4. **Run the update** (step 4 above)

## SVG Template Structure

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500">
  <defs>
    <!-- Gradients, patterns, filters here -->
  </defs>

  <!-- Background -->
  <rect width="100%" height="100%" fill="..."/>

  <!-- Main artwork content -->
  <g id="main-artwork">
    <!-- Your artwork paths, shapes, etc. -->
  </g>

  <!-- Title at bottom -->
  <text x="200" y="435" text-anchor="middle" fill="white"
        font-family="Georgia, serif" font-size="32" font-weight="bold">
    Artwork Name
  </text>
  <text x="200" y="465" text-anchor="middle" fill="white"
        font-family="Arial, sans-serif" font-size="18">
    Origin • Period
  </text>
</svg>
```

## Getting Real Museum Images

### Option 1: Metropolitan Museum API

```bash
# Search for African masks
curl "https://collectionapi.metmuseum.org/public/collection/v1/search?hasImages=true&q=african%20mask"

# Get specific object (replace OBJECT_ID)
curl "https://collectionapi.metmuseum.org/public/collection/v1/objects/OBJECT_ID"
```

### Option 2: Download from Unsplash

```bash
# Visit https://unsplash.com/s/photos/african-mask
# Find image, click download
# Or use Unsplash API (requires free API key)
```

### Option 3: Wikimedia Commons

```bash
# Visit https://commons.wikimedia.org/
# Search for specific mask types
# Download high-resolution versions
# Check license (prefer CC0 or CC BY)
```

## Image Optimization (if using JPG/WebP)

```bash
# Install tools (macOS)
brew install imagemagick webp

# Resize and optimize
magick input.jpg -resize 800x1000^ -gravity center -extent 800x1000 -quality 85 output.jpg

# Convert to WebP
cwebp -q 85 output.jpg -o output.webp

# Create thumbnail
magick input.jpg -resize 400x500^ -gravity center -extent 400x500 -quality 80 thumbnail.jpg
```

## Troubleshooting

### Images not showing?

1. Check browser console for 404 errors
2. Verify file paths in `artworks.json` match actual files
3. Make sure files are in `public/images/artworks/` (not `src/`)
4. Restart dev server: `Ctrl+C` then `pnpm dev`

### SVG looks wrong?

1. Validate SVG syntax: paste into https://validator.w3.org/
2. Check `viewBox` attribute: should be `"0 0 400 500"`
3. Ensure all paths are closed
4. Check for special characters (properly escape them)

### JSON errors after running update script?

1. Validate JSON: `cat src/data/artworks.json | jq .` (requires jq)
2. Or use online validator: https://jsonlint.com/
3. Check for trailing commas

## Best Practices

✅ **DO**:

- Use semantic filenames: `mcn-001-gelede.svg`
- Keep SVG viewBox at `0 0 400 500` for consistency
- Add cultural details and authentic patterns
- Include artist attribution if using real photos
- Test on mobile (responsive images)

❌ **DON'T**:

- Use special characters in filenames (stick to: `a-z`, `0-9`, `-`)
- Embed large images inline as data URIs
- Forget to copy thumbnails
- Use copyrighted images without permission
- Mix file formats unnecessarily (consistency is good)

## Next Steps

1. **Create more SVG artwork** (19 remaining)

   - Use existing ones as templates
   - Research each artwork type for cultural accuracy
   - Add appropriate colors, patterns, symbols

2. **Source real museum images** (optional, but recommended)

   - Follow IMAGE_SOURCING_GUIDE.md
   - Start with featured artworks
   - Maintain attribution

3. **Optimize performance**
   - Use WebP format for photos
   - Keep file sizes under 150KB
   - Implement lazy loading (already done in React)

## Resources

- **Documentation**: `docs/IMAGE_SOURCING_GUIDE.md`
- **Summary**: `docs/IMAGE_IMPROVEMENTS_SUMMARY.md`
- **Met Museum API**: https://metmuseum.github.io/
- **Unsplash API**: https://unsplash.com/developers
- **SVG Reference**: https://developer.mozilla.org/en-US/docs/Web/SVG

---

**Questions?** Check the documentation files or review the existing SVG files for examples.
