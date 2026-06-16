# MCN Museum PWA Icons

## Overview

Enhanced, culturally authentic icons for the MCN Museum Progressive Web App, featuring an African mask design that represents the museum's focus on African art and heritage.

## Icon Design

### Concept

The icon features a stylized African mask design that combines elements from various African artistic traditions:

- **Central Mask**: Traditional African mask with elongated features
- **Gold Accents**: Representing precious metalwork and cultural significance
- **Geometric Patterns**: Traditional scarifications and decorative elements
- **Crown/Headdress**: Symbolic of royalty and spiritual authority
- **Warm Color Palette**: Earth tones (terracotta, gold, brown) reflecting African art
- **Corner Symbols**: Adinkra-inspired geometric patterns

### Cultural Elements

1. **Facial Features**

   - Almond-shaped eyes (traditional mask style)
   - Elongated nose (common in West African masks)
   - Stylized mouth with decorative details
   - Facial scarifications (cultural markings)

2. **Decorative Elements**

   - Geometric forehead decoration (gold band with patterns)
   - Crown with zigzag pattern and circular ornaments
   - Side ornaments (circular gold medallions)
   - Cheek decorations (circular patterns)

3. **Color Symbolism**
   - **Terracotta/Brown** (#7C2D12, #991B1B): Earth, tradition, grounding
   - **Gold** (#F59E0B, #FCD34D): Wealth, prestige, spirituality
   - **Dark Brown** (#3E2723, #6B3410): Depth, mystery, wisdom

## Generated Files

### Source File

- **icon.svg** (5.7KB)
  - Vector source file
  - Scalable to any size
  - 512x512 viewBox
  - Editable in any vector graphics software

### PNG Icons

- **icon-192x192.png** (13KB)

  - Standard PWA icon size
  - Used for mobile home screen
  - Optimized with PNG compression

- **icon-512x512.png** (39KB)
  - High-resolution PWA icon
  - Used for splash screens
  - Better quality on high-DPI displays

## Technical Specifications

### SVG Features

- **ViewBox**: 512x512 (square format)
- **Rounded Corners**: 80px border-radius for modern look
- **Gradients**: Radial and linear gradients for depth
- **Filters**: Drop shadow for 3D effect
- **Stroke Width**: 2-8px for clear visibility at small sizes

### PNG Generation

- **Tool**: Sharp (Node.js image processing)
- **Compression**: Level 9 (maximum)
- **Format**: PNG with adaptive filtering
- **Color Depth**: Optimized palette

## Usage in PWA

### manifest.json

```json
{
  "icons": [
    {
      "src": "/icons/icon-192x192.png",
      "type": "image/png",
      "sizes": "192x192",
      "purpose": "any maskable"
    },
    {
      "src": "/icons/icon-512x512.png",
      "type": "image/png",
      "sizes": "512x512",
      "purpose": "any maskable"
    }
  ]
}
```

### HTML Link Tags

```html
<link rel="icon" type="image/svg+xml" href="/icons/icon.svg" />
<link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
```

## Regenerating Icons

If you need to modify the icon design and regenerate the PNG files:

1. **Edit the SVG**:

   ```bash
   # Open in any vector editor or text editor
   open public/icons/icon.svg
   ```

2. **Regenerate PNGs**:
   ```bash
   node scripts/generate-icons.js
   ```

The script will automatically create both 192x192 and 512x512 PNG versions.

## Design Rationale

### Why This Design?

1. **Cultural Authenticity**

   - Represents African art heritage
   - Recognizable mask symbolism
   - Traditional patterns and colors

2. **Visual Impact**

   - Bold, distinctive design
   - High contrast for visibility
   - Works well at small sizes

3. **Professional Quality**

   - Museum-appropriate aesthetic
   - Sophisticated color palette
   - Attention to detail

4. **Technical Excellence**
   - Scalable vector source
   - Optimized file sizes
   - Modern PWA standards

### Accessibility Considerations

- **High Contrast**: Gold on terracotta background
- **Clear Shapes**: Distinct features visible at all sizes
- **Color-Blind Safe**: Relies on luminosity contrast, not just color
- **Maskable**: Works as both standard and maskable icon

## Alternative Versions

You can create alternative versions by modifying `icon.svg`:

### Simplified Version (for Favicon)

- Remove decorative elements
- Increase stroke widths
- Simplify patterns

### Light Theme Version

- Change background to light colors
- Adjust mask colors for contrast
- Use darker accents

### Seasonal Variations

- Add seasonal decorative elements
- Modify color palette
- Keep core mask design

## File Locations

```
mcn-museum-pwa/
├── public/
│   └── icons/
│       ├── icon.svg              # Source SVG (5.7KB)
│       ├── icon-192x192.png      # Standard PWA (13KB)
│       └── icon-512x512.png      # High-res PWA (39KB)
└── scripts/
    └── generate-icons.js         # Conversion script
```

## Maintenance

### When to Update Icons

- Major redesign of museum branding
- New cultural exhibition themes
- Seasonal campaigns
- Accessibility improvements
- Platform-specific optimizations

### Best Practices

1. **Always edit SVG first**: Maintain vector source
2. **Test at multiple sizes**: Ensure clarity from 16px to 512px
3. **Validate colors**: Check contrast ratios
4. **Optimize files**: Keep file sizes small for fast loading
5. **Test on devices**: Verify appearance on actual mobile devices

## Credits

**Design**: Custom African mask icon for MCN Museum
**Inspiration**: Traditional West African masks (Gelede, Dan, Baoulé, Dogon)
**Tools**:

- SVG hand-coded
- Sharp for PNG conversion
- Optimized for web performance

## License

Part of MCN Museum PWA project. Cultural designs inspired by traditional African art.

---

**Last Updated**: October 6, 2024
**Icon Version**: 1.0
**Sizes**: 192x192, 512x512
**Format**: SVG (source), PNG (output)
