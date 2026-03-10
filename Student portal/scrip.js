const subjectData = [
    { name: "Quantum Physics", code: "PH-101", progress: 75, color: "#f43f5e" },
    { name: "Neural Networks", code: "CS-502", progress: 92, color: "#8b5cf6" },
    { name: "Ethical Hacking", code: "CS-404", progress: 40, color: "#06b6d4" }
];

const container = document.getElementById('subjects-container');

subjectData.forEach(sub => {
    container.innerHTML += `
        <div class="sub-card" style="border-left: 5px solid ${sub.color}">
            <div>
                <h4 style="margin:0">${sub.name}</h4>
                <small style="color:#94a3b8">${sub.code}</small>
            </div>
            <div class="progress-pill">${sub.progress}% Done</div>
        </div>
    `;
});
// Add to your existing script.js
const attendanceValue = 88;

function updateAttendanceUI(value) {
    const circle = document.querySelector('.circular-progress');
    const msg = document.querySelector('.status-msg');
    
    // Change color based on percentage
    if (value < 75) {
        circle.style.background = `conic-gradient(#f43f5e ${value * 3.6}deg, #334155 0deg)`;
        msg.innerHTML = "⚠️ Attendance critical. You risk debarment.";
        msg.style.color = "#f43f5e";
    } else {
        circle.style.background = `conic-gradient(#10b981 ${value * 3.6}deg, #334155 0deg)`;
        msg.innerHTML = "✅ Your attendance is healthy.";
        msg.style.color = "#10b981";
    }
}

// Subject detail expanded: Adding Teacher Profile mini-data
const subjectDetails = [
    { name: "Quantum Physics", teacher: "Dr. Manhattan", room: "Lab 4", credits: 4 },
    { name: "Neural Networks", teacher: "Prof. Vance", room: "Online", credits: 3 }
];

// Display a notification alert when the page loads
window.onload = () => {
    updateAttendanceUI(attendanceValue);
    console.log("Portal Active: Student Data Synced.");
};s