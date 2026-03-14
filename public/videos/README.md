# How to Add Your Videos

## Steps:

1. **Place your video files here** (`/public/videos/`)
   - Supported formats: MP4, WebM, OGG
   - Recommended: MP4 (H.264) for best compatibility
   - Example files: `production-1.mp4`, `singing-1.mp4`, `performance-1.mp4`

2. **Add video thumbnails** in `/public/videos/thumbnails/`
   - Supported formats: JPG, PNG, WebP
   - Recommended size: 1280x720px or 1920x1080px
   - Example files: `production-1.jpg`, `singing-1.jpg`, `performance-1.jpg`

## File Structure:
```
public/
└── videos/
    ├── production-1.mp4          (your video file)
    ├── production-2.mp4
    ├── singing-1.mp4
    ├── performance-1.mp4
    └── thumbnails/
        ├── production-1.jpg      (video thumbnail)
        ├── production-2.jpg
        ├── singing-1.jpg
        └── performance-1.jpg
```

## Update the Code:

Edit `/src/App.jsx` and update the `videos` array (around line 4):

```javascript
const videos = [
  {
    id: 1,
    title: "My First Production",
    category: "production",
    thumbnail: "/videos/thumbnails/production-1.jpg",
    videoUrl: "/videos/production-1.mp4"
  },
  {
    id: 2,
    title: "Live Performance",
    category: "performance",
    thumbnail: "/videos/thumbnails/performance-1.jpg",
    videoUrl: "/videos/performance-1.mp4"
  },
  // Add more videos...
]
```

## Tips:

- **Compress your videos** to keep file sizes manageable (under 100MB each)
- **Use descriptive filenames** like `beat-making-session.mp4` instead of `video1.mp4`
- **Create custom thumbnails** by taking screenshots from your videos or designing graphics
- Categories available: `"production"`, `"singing"`, `"performance"`
