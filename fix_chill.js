const fs = require('fs');
const file = 'c:/Users/DELL/Desktop/Forte/chillzone.html';
let content = fs.readFileSync(file, 'utf8');

const anchorBefore = `            <div class="content-scrollable">`;
const anchorAfter = `                                <!-- Simple visualizer using CSS animation -->`;

const replacement = `
                <section id="view-chillzone" class="view-section active" style="padding: 24px;">
                    <div class="welcome-section" style="margin-bottom: 24px;">
                        <h1 style="color:var(--text-primary); font-size: 28px; margin-bottom: 8px;">Chill Zone Hub</h1>
                        <p style="color:var(--text-secondary);">Relax, take a breath, and focus with customized ambient sounds or your Spotify playlists.</p>
                    </div>
                    
                    <div style="display: flex; gap: 20px; flex-wrap: wrap;">
                        <!-- Full Dedicated LoFi Music Player -->
                        <div class="music-player card" style="flex: 2; min-width: 300px; background: linear-gradient(135deg, #a855f7, #ec4899); color: white; border:none; box-shadow:0 10px 30px rgba(168, 85, 247, 0.2);">
                            <span class="live-tag" style="background: rgba(255,255,255,0.2); padding: 4px 8px; border-radius: 4px; display:inline-block; font-size:12px; font-weight:600; letter-spacing:1px;">📻 LIVE STREAM</span>
                            
                            <div style="display:flex; justify-content:center; margin: 20px 0;">
`;

const idx1 = content.indexOf(anchorBefore) + anchorBefore.length;
const idx2 = content.indexOf(anchorAfter);

if (idx1 !== -1 && idx2 !== -1 && idx1 < idx2) {
    const before = content.substring(0, idx1);
    const after = content.substring(idx2);
    fs.writeFileSync(file, before + replacement + after);
    console.log("Chillzone layout perfectly restored.");
} else {
    console.log("Anchors not found.", content.indexOf(anchorBefore), content.indexOf(anchorAfter));
}
