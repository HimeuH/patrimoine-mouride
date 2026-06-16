# Image Improvement Guide for MCN Museum PWA

## Current State

The artworks currently use placeholder SVG images. While these are vector-based and scalable, they are simplified representations. This guide explains how to upgrade to high-quality museum images.

## Image Directory Structure

```
public/
  images/
    artworks/
      mcn-001-gelede.jpg          # Full-size images (800x1000px recommended)
      mcn-002-dan.jpg
      mcn-003-baule.jpg
      ...
      thumbnails/
        mcn-001-gelede.jpg        # Thumbnails (400x500px)
        mcn-002-dan.jpg
        ...
```

## Recommended Image Specifications

### Full-Size Images

- **Format**: WebP (primary), JPG (fallback)
- **Dimensions**: 800x1000px (4:5 ratio)
- **Quality**: 85% compression
- **File size**: < 150KB per image
- **Color profile**: sRGB

### Thumbnails

- **Format**: WebP (primary), JPG (fallback)
- **Dimensions**: 400x500px (4:5 ratio)
- **Quality**: 80% compression
- **File size**: < 50KB per image

## Where to Source High-Quality African Art Images

### 1. **Free & Open Sources**

#### Unsplash

- URL: https://unsplash.com/s/photos/african-mask
- License: Free to use
- Quality: Excellent photography
- Search terms:
  - "Yoruba mask"
  - "African sculpture"
  - "West African art"
  - "museum artifacts"

#### Pexels

- URL: https://www.pexels.com/search/african%20art/
- License: Free to use
- Quality: Good variety

#### Wikimedia Commons

- URL: https://commons.wikimedia.org/
- License: Various (check individual images)
- Quality: Museum-quality scans
- Search terms:
  - "Gelede mask"
  - "Dan mask Côte d'Ivoire"
  - "Baule mask"
  - "Nigerian sculpture"

#### The Metropolitan Museum of Art (Open Access)

- URL: https://www.metmuseum.org/art/collection
- Filter by: "Public Domain" + "Africa"
- Download: High-resolution images available
- License: CC0 (Public Domain)

#### Smithsonian Open Access

- URL: https://www.si.edu/openaccess
- Search: African art collection
- License: CC0 (Public Domain)

#### Cleveland Museum of Art (Open Access)

- URL: https://www.clevelandart.org/open-access
- Extensive African art collection
- License: CC0

### 2. **API Solutions**

#### Unsplash API

```bash
# Get API key from https://unsplash.com/developers
# Example API call
curl "https://api.unsplash.com/search/photos?query=african+mask&client_id=YOUR_ACCESS_KEY"
```

#### Metropolitan Museum API

```bash
# Free, no API key required
# Search for African objects
curl "https://collectionapi.metmuseum.org/public/collection/v1/search?hasImages=true&q=african%20mask"

# Get object details
curl "https://collectionapi.metmuseum.org/public/collection/v1/objects/[objectID]"
```

### 3. **Specific Artwork Recommendations**

For each artwork in the database, search for:

| Artwork ID | Search Terms                 | Alternative Terms               |
| ---------- | ---------------------------- | ------------------------------- |
| mcn-001    | "Gelede mask Yoruba"         | "Nigerian Gelede festival mask" |
| mcn-002    | "Dan mask polished wood"     | "Dan face mask Côte d'Ivoire"   |
| mcn-003    | "Baule mask female portrait" | "Baule spirit spouse mask"      |
| mcn-004    | "Dogon Kanaga mask"          | "Kanaga cross mask Mali"        |
| mcn-005    | "Senufo mask buffalo"        | "Senufo Kpelie mask"            |
| mcn-006    | "Nok terracotta head"        | "Ancient Nok sculpture Nigeria" |
| mcn-007    | "Benin bronze plaque"        | "Kingdom of Benin royal art"    |

## Image Optimization Workflow

### Option 1: Manual Process

1. Download high-resolution images from sources above
2. Resize using ImageMagick:

   ```bash
   # Install ImageMagick
   brew install imagemagick

   # Resize for full image
   magick input.jpg -resize 800x1000^ -gravity center -extent 800x1000 output.jpg

   # Resize for thumbnail
   magick input.jpg -resize 400x500^ -gravity center -extent 400x500 thumbnail.jpg

   # Convert to WebP
   magick output.jpg -quality 85 output.webp
   ```

3. Optimize with tools:

   ```bash
   # Install optimization tools
   brew install jpegoptim webp

   # Optimize JPG
   jpegoptim --size=150k output.jpg

   # Optimize WebP
   cwebp -q 85 output.jpg -o output.webp
   ```

### Option 2: Automated Script

Create a script `scripts/optimize-images.sh`:

```bash
#!/bin/bash
# Image optimization script

INPUT_DIR="./source-images"
OUTPUT_DIR="./public/images/artworks"
THUMB_DIR="$OUTPUT_DIR/thumbnails"

mkdir -p "$OUTPUT_DIR" "$THUMB_DIR"

for img in "$INPUT_DIR"/*.{jpg,jpeg,png}; do
  filename=$(basename "$img" | sed 's/\.[^.]*$//')

  # Full size
  magick "$img" -resize 800x1000^ -gravity center -extent 800x1000 \
    -quality 85 "$OUTPUT_DIR/$filename.jpg"
  cwebp -q 85 "$OUTPUT_DIR/$filename.jpg" -o "$OUTPUT_DIR/$filename.webp"

  # Thumbnail
  magick "$img" -resize 400x500^ -gravity center -extent 400x500 \
    -quality 80 "$THUMB_DIR/$filename.jpg"
  cwebp -q 80 "$THUMB_DIR/$filename.jpg" -o "$THUMB_DIR/$filename.webp"
done
```

### Option 3: Online Tools

- **Squoosh**: https://squoosh.app/ (Google's image optimizer)
- **TinyPNG**: https://tinypng.com/ (batch compression)
- **Cloudinary**: Free tier for image optimization & CDN

## Updating artworks.json

Once you have the images, update the JSON:

```json
{
  "id": "mcn-001",
  "imageUrl": "/images/artworks/mcn-001-gelede.webp",
  "thumbnailUrl": "/images/artworks/thumbnails/mcn-001-gelede.webp"
  // ... rest of artwork data
}
```

Or with fallbacks:

```json
{
  "id": "mcn-001",
  "imageUrl": "/images/artworks/mcn-001-gelede.jpg",
  "imageUrlWebP": "/images/artworks/mcn-001-gelede.webp",
  "thumbnailUrl": "/images/artworks/thumbnails/mcn-001-gelede.jpg",
  "thumbnailUrlWebP": "/images/artworks/thumbnails/mcn-001-gelede.webp"
  // ...
}
```

## React Component Update

Update your image rendering to support WebP with fallback:

```tsx
// components/ArtworkImage.tsx
interface ArtworkImageProps {
  imageUrl: string;
  imageUrlWebP?: string;
  alt: string;
  className?: string;
}

export function ArtworkImage({ imageUrl, imageUrlWebP, alt, className }: ArtworkImageProps) {
  return (
    <picture>
      {imageUrlWebP && <source srcSet={imageUrlWebP} type="image/webp" />}
      <img src={imageUrl} alt={alt} className={className} loading="lazy" />
    </picture>
  );
}
```

## Performance Tips

1. **Lazy Loading**: Already implemented with `loading="lazy"`
2. **Responsive Images**: Use `srcset` for different screen sizes
3. **CDN**: Consider using Cloudinary or Imgix for automatic optimization
4. **Service Worker**: Cache images for offline use (already configured in PWA)

## Legal Considerations

✅ **Safe to Use**:

- CC0 (Public Domain) images
- CC BY (with attribution)
- Museum open access collections
- Your own photography

⚠️ **Requires Attribution**:

- CC BY, CC BY-SA licenses
- Add attribution in artwork metadata

❌ **Avoid**:

- Copyrighted museum photography without permission
- Google Images (most are copyrighted)
- Stock photos without proper license

## Next Steps

1. ✅ Enhanced SVG placeholders created (current state)
2. 🔄 Source 2-3 test images from Unsplash/Met Museum
3. 🔄 Update JSON with new image paths
4. 🔄 Test loading and performance
5. 🔄 Gradually replace all 20+ artworks
6. 🔄 Add image attribution in UI if required

## Quick Start Commands

```bash
# Create a source images directory
mkdir -p source-images

# Download sample image from Unsplash (example)
curl -L "https://unsplash.com/photos/[photo-id]/download?force=true" -o source-images/gelede.jpg

# Process images (after creating the script above)
chmod +x scripts/optimize-images.sh
./scripts/optimize-images.sh
```

---

**Current Status**: Enhanced SVG placeholders are now in place. These provide better visual quality than the original placeholders while you source real museum images.
