// Run when the page loads

document.addEventListener("DOMContentLoaded", function () {

    alert("👋 Welcome to my Portfolio Website!");

    

    // Get the audio element

    const audioPlayer = document.querySelector("audio");

    // Detect when user clicks play

    audioPlayer.addEventListener("play", function () {

        alert("🎵 Enjoy the music!");

    });

});