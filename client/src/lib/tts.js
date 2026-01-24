export function speak(text) {
    if (!('speechSynthesis' in window)) {
        console.warn("TTS not supported");
        return;
    }
    // Cancel previous
    window.speechSynthesis.cancel();

    // Strip markdown symbols for cleaner speech (basic)
    const cleanText = text.replace(/[*#`_]/g, '');

    const utterance = new SpeechSynthesisUtterance(cleanText);

    // Wait for voices to load if needed (this is async in some browsers, but simple check works often)
    let voices = window.speechSynthesis.getVoices();
    if (voices.length === 0) {
        window.speechSynthesis.onvoiceschanged = () => {
            voices = window.speechSynthesis.getVoices();
            setVoice(utterance, voices);
            window.speechSynthesis.speak(utterance);
        };
    } else {
        setVoice(utterance, voices);
        window.speechSynthesis.speak(utterance);
    }
}

function setVoice(utterance, voices) {
    const preferredVoice = voices.find(v => v.name.includes("Google US English") || v.name.includes("Samantha")) || voices.find(v => v.lang.startsWith("en")) || voices[0];
    if (preferredVoice) utterance.voice = preferredVoice;
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
}

export function stopSpeaking() {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
    }
}
