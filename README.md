# Video Generator Website

A modern, browser-based video generation tool that creates custom videos with animations using HTML5 Canvas and MediaRecorder API.

## Features

- **Multiple Animation Types**: Choose from 6 different animation styles:
  - Fade In
  - Slide In
  - Zoom In
  - Rotate
  - Particles
  - Wave

- **Customization Options**:
  - Custom text content
  - Adjustable font size (20px - 120px)
  - Text color picker
  - Background color picker
  - Video duration (2-10 seconds)
  - Video quality (720p or 1080p)

- **Real-time Preview**: See your animation in real-time before generating
- **Video Export**: Download generated videos in WebM format
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## How to Use

1. Open `index.html` in a modern web browser (Chrome, Firefox, Edge, or Safari)
2. Customize your video settings:
   - Enter your desired text
   - Adjust font size and colors
   - Select an animation type
   - Set the duration
   - Choose video quality
3. Click "Preview" to see the animation in action
4. Click "Generate Video" to create your video
5. Once generated, click "Download Video" to save it

## Technical Details

- **No Server Required**: Runs entirely in the browser
- **Technologies Used**:
  - HTML5 Canvas for rendering
  - MediaRecorder API for video capture
  - Vanilla JavaScript (no frameworks)
  - CSS3 for modern styling
- **Video Format**: WebM with VP9 codec
- **Frame Rate**: 30 FPS
- **Bitrate**: 8 Mbps for high quality

## Browser Compatibility

Works best in modern browsers that support:
- HTML5 Canvas
- MediaRecorder API
- ES6+ JavaScript

Recommended browsers:
- Chrome 49+
- Firefox 29+
- Edge 79+
- Safari 14.1+

## File Structure

```
/vercel/sandbox/
├── index.html      # Main HTML structure
├── styles.css      # Styling and responsive design
├── script.js       # Video generation logic
└── README.md       # Documentation
```

## Notes

- Videos are generated client-side, so performance depends on your device
- Longer durations and higher quality settings may take more time to process
- The generated video format (WebM) is widely supported but may need conversion for some platforms

## Future Enhancements

Possible improvements:
- More animation types
- Multiple text layers
- Image/logo overlay support
- Audio track integration
- MP4 export option
- Custom fonts
- Gradient backgrounds
