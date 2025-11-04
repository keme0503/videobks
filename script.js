// Get DOM elements
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const videoTextInput = document.getElementById('videoText');
const fontSizeInput = document.getElementById('fontSize');
const fontSizeValue = document.getElementById('fontSizeValue');
const textColorInput = document.getElementById('textColor');
const bgColorInput = document.getElementById('bgColor');
const animationTypeSelect = document.getElementById('animationType');
const durationInput = document.getElementById('duration');
const durationValue = document.getElementById('durationValue');
const videoQualitySelect = document.getElementById('videoQuality');
const previewBtn = document.getElementById('previewBtn');
const generateBtn = document.getElementById('generateBtn');
const downloadBtn = document.getElementById('downloadBtn');
const progressContainer = document.getElementById('progressContainer');
const progressBar = document.getElementById('progressBar');
const progressText = document.getElementById('progressText');
const videoPreview = document.getElementById('videoPreview');
const generatedVideo = document.getElementById('generatedVideo');

// Video settings
let videoSettings = {
    text: 'Hello World!',
    fontSize: 60,
    textColor: '#ffffff',
    bgColor: '#6366f1',
    animationType: 'fade',
    duration: 5,
    quality: 1080
};

// Set canvas size based on quality
function setCanvasSize() {
    const quality = parseInt(videoSettings.quality);
    if (quality === 1080) {
        canvas.width = 1920;
        canvas.height = 1080;
    } else {
        canvas.width = 1280;
        canvas.height = 720;
    }
}

// Initialize canvas
setCanvasSize();

// Update value displays
fontSizeInput.addEventListener('input', (e) => {
    fontSizeValue.textContent = e.target.value + 'px';
    videoSettings.fontSize = parseInt(e.target.value);
});

durationInput.addEventListener('input', (e) => {
    durationValue.textContent = e.target.value + 's';
    videoSettings.duration = parseInt(e.target.value);
});

// Update settings from inputs
videoTextInput.addEventListener('input', (e) => {
    videoSettings.text = e.target.value;
});

textColorInput.addEventListener('input', (e) => {
    videoSettings.textColor = e.target.value;
});

bgColorInput.addEventListener('input', (e) => {
    videoSettings.bgColor = e.target.value;
});

animationTypeSelect.addEventListener('change', (e) => {
    videoSettings.animationType = e.target.value;
});

videoQualitySelect.addEventListener('change', (e) => {
    videoSettings.quality = parseInt(e.target.value);
    setCanvasSize();
});

// Animation functions
function drawFrame(progress) {
    const { text, fontSize, textColor, bgColor, animationType } = videoSettings;
    
    // Clear canvas
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Set text properties
    ctx.fillStyle = textColor;
    ctx.font = `bold ${fontSize}px Inter, Arial, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    
    // Apply animation based on type
    ctx.save();
    
    switch (animationType) {
        case 'fade':
            ctx.globalAlpha = progress;
            ctx.fillText(text, centerX, centerY);
            break;
            
        case 'slide':
            const slideX = centerX - (canvas.width * (1 - progress));
            ctx.fillText(text, slideX, centerY);
            break;
            
        case 'zoom':
            const scale = progress;
            ctx.translate(centerX, centerY);
            ctx.scale(scale, scale);
            ctx.fillText(text, 0, 0);
            break;
            
        case 'rotate':
            const rotation = progress * Math.PI * 2;
            ctx.translate(centerX, centerY);
            ctx.rotate(rotation);
            ctx.globalAlpha = progress;
            ctx.fillText(text, 0, 0);
            break;
            
        case 'particles':
            drawParticles(progress);
            ctx.globalAlpha = progress;
            ctx.fillText(text, centerX, centerY);
            break;
            
        case 'wave':
            drawWaveText(text, progress);
            break;
    }
    
    ctx.restore();
}

function drawParticles(progress) {
    const particleCount = 50;
    const { textColor } = videoSettings;
    
    ctx.fillStyle = textColor;
    
    for (let i = 0; i < particleCount; i++) {
        const angle = (i / particleCount) * Math.PI * 2;
        const distance = progress * 300;
        const x = canvas.width / 2 + Math.cos(angle) * distance;
        const y = canvas.height / 2 + Math.sin(angle) * distance;
        const size = 5 * (1 - progress);
        
        ctx.globalAlpha = 1 - progress;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
    }
    
    ctx.globalAlpha = 1;
}

function drawWaveText(text, progress) {
    const { fontSize, textColor } = videoSettings;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    
    ctx.fillStyle = textColor;
    ctx.font = `bold ${fontSize}px Inter, Arial, sans-serif`;
    
    const metrics = ctx.measureText(text);
    const textWidth = metrics.width;
    const startX = centerX - textWidth / 2;
    
    for (let i = 0; i < text.length; i++) {
        const char = text[i];
        const charWidth = ctx.measureText(char).width;
        const x = startX + ctx.measureText(text.substring(0, i)).width + charWidth / 2;
        
        const wave = Math.sin((i * 0.5) + (progress * Math.PI * 2)) * 20;
        const y = centerY + wave;
        
        ctx.save();
        ctx.globalAlpha = Math.min(progress * 2, 1);
        ctx.fillText(char, x, y);
        ctx.restore();
    }
}

// Preview animation
let previewAnimationId = null;

function startPreview() {
    if (previewAnimationId) {
        cancelAnimationFrame(previewAnimationId);
    }
    
    const startTime = Date.now();
    const duration = videoSettings.duration * 1000;
    
    function animate() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        drawFrame(progress);
        
        if (progress < 1) {
            previewAnimationId = requestAnimationFrame(animate);
        } else {
            // Loop the preview
            previewAnimationId = requestAnimationFrame(() => startPreview());
        }
    }
    
    animate();
}

previewBtn.addEventListener('click', () => {
    startPreview();
});

// Generate video
async function generateVideo() {
    try {
        generateBtn.disabled = true;
        progressContainer.style.display = 'block';
        videoPreview.style.display = 'none';
        progressBar.style.width = '0%';
        progressText.textContent = 'Initializing...';
        
        // Stop preview animation
        if (previewAnimationId) {
            cancelAnimationFrame(previewAnimationId);
        }
        
        // Create media stream from canvas
        const stream = canvas.captureStream(30); // 30 FPS
        const mediaRecorder = new MediaRecorder(stream, {
            mimeType: 'video/webm;codecs=vp9',
            videoBitsPerSecond: 8000000
        });
        
        const chunks = [];
        
        mediaRecorder.ondataavailable = (e) => {
            if (e.data.size > 0) {
                chunks.push(e.data);
            }
        };
        
        mediaRecorder.onstop = () => {
            const blob = new Blob(chunks, { type: 'video/webm' });
            const url = URL.createObjectURL(blob);
            
            generatedVideo.src = url;
            videoPreview.style.display = 'block';
            progressContainer.style.display = 'none';
            generateBtn.disabled = false;
            
            // Setup download
            downloadBtn.onclick = () => {
                const a = document.createElement('a');
                a.href = url;
                a.download = `video-${Date.now()}.webm`;
                a.click();
            };
        };
        
        // Start recording
        mediaRecorder.start();
        progressText.textContent = 'Recording video...';
        
        // Animate and record
        const startTime = Date.now();
        const duration = videoSettings.duration * 1000;
        
        function animate() {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            drawFrame(progress);
            
            // Update progress bar
            progressBar.style.width = (progress * 100) + '%';
            progressText.textContent = `Recording video... ${Math.round(progress * 100)}%`;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                // Stop recording after a short delay to ensure last frame is captured
                setTimeout(() => {
                    mediaRecorder.stop();
                    progressText.textContent = 'Processing video...';
                }, 100);
            }
        }
        
        animate();
        
    } catch (error) {
        console.error('Error generating video:', error);
        alert('Error generating video. Please try again.');
        generateBtn.disabled = false;
        progressContainer.style.display = 'none';
    }
}

generateBtn.addEventListener('click', generateVideo);

// Initialize with a preview frame
drawFrame(1);
