# Vertical Video Feed

A modern, mobile-first vertical video feed interface inspired by popular social media platforms. Built with vanilla HTML, CSS, and JavaScript.

## Features

- 📱 **Mobile-First Design**: Optimized for touch interactions and mobile viewing
- 🎥 **Smooth Video Playback**: Seamless transitions between videos with lazy loading
- 👆 **Intuitive Controls**: Swipe to navigate, tap to pause/play
- 🔊 **Audio Toggle**: Global sound control across all videos
- 📺 **Ad Integration**: Native ad placement with branded content
- 🎨 **Modern UI**: Clean interface with custom typography and smooth animations

## Demo

Visit the live demo: [Your Live URL Here]

## Technologies Used

- HTML5 Video API
- CSS3 Animations & Transforms
- Vanilla JavaScript
- Intersection Observer API
- Touch Event Handling

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/vertical-video-feed.git
   ```

2. Navigate to the project directory:
   ```bash
   cd vertical-video-feed
   ```

3. Start a local server:
   ```bash
   python3 -m http.server 8000
   ```

4. Open your browser and visit `http://localhost:8000`

## Mobile Testing

For mobile testing on the same network:
1. Find your computer's IP address
2. Visit `http://YOUR_IP_ADDRESS:8000` on your mobile device

## Project Structure

```
├── index.html          # Main HTML file
├── styles.css          # Styling and animations
├── script.js           # Core functionality
├── NYTFranklinSemibold.otf  # Custom font
├── sound-off.svg       # Muted state icon
├── sound-on.svg        # Unmuted state icon
├── disney-logo.png     # Ad brand logo
├── ad.mp4             # Advertisement video
└── video1-10.mp4      # Content videos
```

## Features in Detail

### Video Navigation
- **Swipe/Scroll**: Navigate between videos with smooth transitions
- **Auto-play**: Videos automatically play when in view
- **Lazy Loading**: Videos load as needed for optimal performance

### Audio Control
- **Global Mute**: Toggle sound for all videos simultaneously
- **Persistent State**: Audio preference maintained across navigation

### Mobile Optimization
- **Touch Gestures**: Responsive swipe detection
- **Viewport Handling**: Proper mobile viewport configuration
- **Performance**: Optimized for mobile browsers and networks

## Browser Support

- Modern mobile browsers (iOS Safari, Chrome Mobile, etc.)
- Desktop browsers (Chrome, Firefox, Safari, Edge)
- Requires JavaScript enabled

## License

MIT License - feel free to use this project for your own purposes.
