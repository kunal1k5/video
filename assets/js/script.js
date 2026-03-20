document.addEventListener('DOMContentLoaded', () => {
    const video = document.getElementById('my-video');

    video.addEventListener('play', () => {
        console.log('Video started playing');
    });

    video.addEventListener('pause', () => {
        console.log('Video paused');
    });
});