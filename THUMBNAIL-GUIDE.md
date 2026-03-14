# Adding a Custom Billie Eilish Thumbnail for "Birds of a Feather"

## Quick Steps:

### Option 1: Use an Image from the Internet

1. **Find a Billie Eilish / Birds of a Feather image:**
   - Search Google Images for "Billie Eilish Birds of a Feather"
   - Or use official album artwork
   - Download a high-quality image (1280x720 or 1920x1080 recommended)

2. **Save the image:**
   - Save it as `birds-of-a-feather.jpg` or `.png`
   - Place it in: `portfolio/public/videos/thumbnails/`

3. **Update the code:**
   Edit `portfolio/src/App.jsx` (line 7-12) and change the thumbnail line to:
   ```javascript
   thumbnail: "/videos/thumbnails/birds-of-a-feather.jpg",
   ```

### Option 2: Create a Custom Thumbnail

1. **Use Canva (free):**
   - Go to canva.com
   - Create a 1920x1080 design
   - Add Billie Eilish's photo or album art
   - Add text: "Birds of a Feather - Karaoke"
   - Download as JPG/PNG

2. **Save to your portfolio:**
   - Place in `portfolio/public/videos/thumbnails/birds-of-a-feather.jpg`
   - Update the code as shown above

### Option 3: Use a Screenshot from Your Video

1. **Take a screenshot:**
   - Open your video in VLC or any video player
   - Pause at a good frame
   - Take a screenshot (Windows: Win + Shift + S)

2. **Save it:**
   - Save as `birds-of-a-feather.jpg`
   - Place in `portfolio/public/videos/thumbnails/`

---

## Current Status:
✅ Video copied: `birds-of-a-feather-production.mp4` (67MB)
⏳ Using temporary music thumbnail (generic)
📝 Replace thumbnail following steps above

## Code Location:
File: `portfolio/src/App.jsx`
Lines: 7-12 (videos array)
