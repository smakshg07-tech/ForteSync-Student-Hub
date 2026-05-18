const fs = require('fs');
const files = ['index.html', 'classmate.html', 'skillswap.html', 'expensetracker.html', 'chillzone.html', 'roadmap.html'];
const folder = 'c:/Users/DELL/Desktop/Forte/';

const replacement = `<div class="career-goal-widget mt-auto">
                <div class="icon-box"><i class="fa-solid fa-bullseye"></i></div>
                <div class="goal-info">
                    <span class="goal-label">Target:</span>
                    <strong class="goal-title">AI/Machine Learning Engineer</strong>
                </div>
            </div>
        </aside>

        <!-- Main Content Area -->
        <main class="main-content">
            <!-- Header -->
            <header class="top-header">
                <div class="search-bar">
                    <i class="fa-solid fa-magnifying-glass"></i>
                    <input type="text" placeholder="Search resources, tasks...">
                </div>

                <div class="header-right">
                    <button class="icon-btn" id="theme-toggle" title="Toggle Theme"><i class="fa-solid fa-moon"></i></button>
                    <button class="icon-btn" title="View Notifications"><i class="fa-solid fa-bell"></i></button>
                    <button class="icon-btn" id="quick-admin-btn" title="Owner Portal"><i class="fa-solid fa-shield-halved"></i></button>
                    <button class="icon-btn" title="Settings"><i class="fa-solid fa-gear"></i></button>

                    <div class="user-profile" id="edit-profile-btn" title="Edit Profile" style="cursor: pointer; padding: 4px 8px; border-radius: 8px; transition: background 0.2s;">
                        <div class="user-info">
                            <span class="user-name">Alex Johnson</span>
                            <span class="user-role">Junior • Computer Science</span>
                        </div>
                        <img src="https://i.pravatar.cc/150?img=11" alt="Profile" class="avatar user-avatar" style="border: 2px solid var(--accent-purple);">
                    </div>
                </div>
            </header>

            <div class="content-scrollable">`;

files.forEach(file => {
    let content = fs.readFileSync(folder + file, 'utf8');

    // Find start (exclusive of the search string for finding, inclusive for replacement)
    const startStr = '<div class="career-goal-widget mt-auto">';
    const endStr = '<div class="content-scrollable">';

    const startIdx = content.indexOf(startStr);
    const endIdx = content.indexOf(endStr);

    if (startIdx !== -1 && endIdx !== -1 && startIdx < endIdx) {
        const before = content.substring(0, startIdx);
        const after = content.substring(endIdx + endStr.length);
        const newContent = before + replacement + after;
        fs.writeFileSync(folder + file, newContent);
        console.log('Fixed:', file);
    } else {
        console.log('Failed to match:', file);
    }
});
