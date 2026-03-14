# Voice Acting Portfolio

A professional, modern portfolio website showcasing music production, singing, and performance videos.

## Features

- 🎨 Sleek, minimalist design with dark theme
- 📱 Fully responsive layout
- 🎬 Video gallery with category filtering
- ✨ Smooth animations and transitions
- 🚀 Fast performance with React + Vite

## Getting Started

### Development

```bash
npm install
npm run dev
```

Visit `http://localhost:5173` to see your portfolio.

### Customization

1. **Update Personal Information:**
   - Edit `src/App.jsx` and update the hero section with your name/title
   - Update the About section with your bio
   - Add your contact information (email, phone) in the Contact section

2. **Add Your Local Videos:**

   **Step 1: Copy your video files**
   - Place your video files in `/public/videos/`
   - Place thumbnail images in `/public/videos/thumbnails/`
   - Supported formats: MP4 (recommended), WebM, OGG

   **Step 2: Update the code**
   - Edit `src/App.jsx` (around line 4)
   - Update the `videos` array with your video details:

   ```javascript
   const videos = [
     {
       id: 1,
       title: "Beat Making Session",
       category: "production",
       thumbnail: "/videos/thumbnails/beat-making.jpg",
       videoUrl: "/videos/beat-making.mp4"
     },
     {
       id: 2,
       title: "Live Performance",
       category: "performance",
       thumbnail: "/videos/thumbnails/live-show.jpg",
       videoUrl: "/videos/live-show.mp4"
     }
   ]
   ```

   **Categories:** `"production"`, `"singing"`, `"performance"`

3. **Social Media Links:**
   - Update the social media links in the Contact section

4. **Alternative: Using YouTube Videos**

   If you prefer YouTube hosting, update the video modal section (line 237):
   ```jsx
   <iframe
     className="w-full h-full"
     src={`https://www.youtube.com/embed/${selectedVideo.videoUrl}`}
     title={selectedVideo.title}
     allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
     allowFullScreen
   />
   ```
   Then use YouTube video IDs in your videos array: `videoUrl: "dQw4w9WgXcQ"`

## Deployment to Netlify

### Option 1: Deploy via Git (Recommended)

1. Push your code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. Go to [Netlify](https://app.netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect your GitHub account and select your repository
5. Netlify will automatically detect the settings from `netlify.toml`
6. Click "Deploy site"

### Option 2: Deploy via Drag & Drop

1. Build your project:
   ```bash
   npm run build
   ```

2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag and drop the `dist` folder
4. Your site will be live immediately!

## Tech Stack

- **React** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Netlify** - Hosting

## License

MIT
