const fs = require('fs');
const files = ['classmate.html', 'skillswap.html', 'expensetracker.html', 'chillzone.html', 'roadmap.html', 'admin.html', 'gpa.html'];
const folder = 'c:/Users/DELL/Desktop/Forte/smaksh/drive-download-20260424T100412Z-3-001/';

const replacement = `<nav class="nav-menu">
                <a href="index.html" class="nav-item">
                    <i class="fa-solid fa-house"></i>
                    <span>Dashboard</span>
                </a>
                <a href="classmate.html" class="nav-item">
                    <i class="fa-solid fa-graduation-cap"></i>
                    <span>Classmate</span>
                </a>
                <a href="skillswap.html" class="nav-item">
                    <i class="fa-solid fa-user-group"></i>
                    <span>SkillSwap</span>
                </a>
                <a href="expensetracker.html" class="nav-item">
                    <i class="fa-solid fa-wallet"></i>
                    <span>Expense Tracker</span>
                </a>
                <a href="chillzone.html" class="nav-item">
                    <i class="fa-solid fa-mug-hot"></i>
                    <span>Chill Zone</span>
                </a>
                <a href="roadmap.html" class="nav-item">
                    <i class="fa-solid fa-map-location-dot"></i>
                    <span>AI Roadmap</span>
                </a>
                <a href="gpa.html" class="nav-item">
                    <i class="fa-solid fa-calculator"></i>
                    <span>GPA Calculator</span>
                </a>
            </nav>`;

files.forEach(file => {
    let content;
    try {
        content = fs.readFileSync(folder + file, 'utf8');
    } catch(e) {
        console.log('Skipping ' + file);
        return;
    }

    const startStr = '<nav class="nav-menu">';
    const endStr = '</nav>';

    const startIdx = content.indexOf(startStr);
    const endIdx = content.indexOf(endStr);

    if (startIdx !== -1 && endIdx !== -1 && startIdx < endIdx) {
        const before = content.substring(0, startIdx);
        const after = content.substring(endIdx + endStr.length);
        
        let fileReplacement = replacement;
        
        // Add the active class to the current page link
        fileReplacement = fileReplacement.replace(`href="${file}" class="nav-item"`, `href="${file}" class="nav-item active"`);
        
        const newContent = before + fileReplacement + after;
        fs.writeFileSync(folder + file, newContent);
        console.log('Fixed:', file);
    } else {
        console.log('Failed to match:', file);
    }
});
