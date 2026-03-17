
function scrollToSearch() {
    document.getElementById('mainHeader').scrollIntoView({ 
        behavior: 'smooth' 
    });
}


window.onload = () => {
    displayScholarships(scholarshipsData);
};

// Database of 28 States + Central + Private
const scholarshipsData = [
    // --- Central Government ---
    { name: "National Means Cum Merit Scholarship", provider: "Ministry of Education", eligibility: "Class 8th students with >55% marks", amount: "₹12,000 / year", type: "Central Government", state: "All India", link: "#" },
    { name: "Post Matric Scholarship for Minorities", provider: "Govt of India", eligibility: "Minority community students (Class 11 to PhD)", amount: "Up to ₹10,000 / year", type: "Central Government", state: "All India", link: "#" },
    
    // --- Private Companies ---
    { name: "Reliance Foundation Undergraduate Scholarships", provider: "Reliance Foundation", eligibility: "1st year UG students with family income < 15L", amount: "Up to ₹2,00,000", type: "Private Companies", state: "All India", link: "#" },
    { name: "Tata Trust Medical and Healthcare Scholarship", provider: "Tata Trusts", eligibility: "Undergraduates in Medical fields", amount: "Partial fee waiver", type: "Private Companies", state: "All India", link: "#" },
    { name: "HDFC Badhte Kadam Scholarship", provider: "HDFC Bank", eligibility: "General/Special category students", amount: "Up to ₹1,00,000", type: "Private Companies", state: "All India", link: "#" },

    // --- State Government (28 States) ---
    { name: "Jnanabhumi Post Matric", provider: "Andhra Pradesh Gov", eligibility: "SC/ST/BC students", amount: "Full fee reimbursement", type: "State Government", state: "Andhra Pradesh", link: "#" },
    { name: "Umbrella Scheme for Education", provider: "Arunachal Pradesh Gov", eligibility: "ST students", amount: "Varies", type: "State Government", state: "Arunachal Pradesh", link: "#" },
    { name: "Pre-Matric Scholarship for OBC", provider: "Assam Gov", eligibility: "OBC students (Class 1-10)", amount: "₹1,000 / year", type: "State Government", state: "Assam", link: "#" },
    { name: "Mukhyamantri Kanya Utthan Yojana", provider: "Bihar Gov", eligibility: "Girl students (Graduation pass)", amount: "₹50,000", type: "State Government", state: "Bihar", link: "#" },
    { name: "BPL Scholarship Scheme", provider: "Chhattisgarh Gov", eligibility: "College students from BPL families", amount: "₹5,000 / year", type: "State Government", state: "Chhattisgarh", link: "#" },
    { name: "Post Matric Scholarship ST", provider: "Goa Gov", eligibility: "ST students in higher ed", amount: "Maintenance grant", type: "State Government", state: "Goa", link: "#" },
    { name: "MYSY Scholarship", provider: "Gujarat Gov", eligibility: "Students with 80 percentile in 12th", amount: "Up to ₹2,00,000", type: "State Government", state: "Gujarat", link: "#" },
    { name: "Dr. Ambedkar Medhavi Chhattar", provider: "Haryana Gov", eligibility: "SC/BC meritorious students", amount: "Up to ₹12,000", type: "State Government", state: "Haryana", link: "#" },
    { name: "Kalpana Chawla Chatravriti", provider: "Himachal Pradesh Gov", eligibility: "Top 2000 girl students", amount: "₹15,000 / year", type: "State Government", state: "Himachal Pradesh", link: "#" },
    { name: "E-Kalyan Jharkhand", provider: "Jharkhand Gov", eligibility: "SC/ST/BC categories", amount: "Tuition fee waiver", type: "State Government", state: "Jharkhand", link: "#" },
    { name: "Vidyasiri Scholarship", provider: "Karnataka Gov", eligibility: "OBC/SC/ST students", amount: "₹1,500 / month", type: "State Government", state: "Karnataka", link: "#" },
    { name: "Snehapoorvam Scheme", provider: "Kerala Gov", eligibility: "Vulnerable children/Orphans", amount: "₹10,000 / year", type: "State Government", state: "Kerala", link: "#" },
    { name: "Medhavi Vidyarthi Yojana", provider: "Madhya Pradesh Gov", eligibility: "70%+ in State Board", amount: "Full tuition fee", type: "State Government", state: "Madhya Pradesh", link: "#" },
    { name: "MahaDBT Post Matric", provider: "Maharashtra Gov", eligibility: "Domicile students, reserved category", amount: "Fee Waiver", type: "State Government", state: "Maharashtra", link: "#" },
    { name: "Minority Scholarship Manipur", provider: "Manipur Gov", eligibility: "Minority students (Class 1-10)", amount: "Admission fee support", type: "State Government", state: "Manipur", link: "#" },
    { name: "Post Matric Scholarship ST", provider: "Meghalaya Gov", eligibility: "ST students", amount: "Maintenance allowance", type: "State Government", state: "Meghalaya", link: "#" },
    { name: "Mizoram State Technical", provider: "Mizoram Gov", eligibility: "Technical students", amount: "Varies", type: "State Government", state: "Mizoram", link: "#" },
    { name: "Nagaland State Merit", provider: "Nagaland Gov", eligibility: "Academic toppers", amount: "₹8,000 / year", type: "State Government", state: "Nagaland", link: "#" },
    { name: "Prerana Scholarship", provider: "Odisha Gov", eligibility: "SC/ST/OBC students", amount: "Course fee coverage", type: "State Government", state: "Odisha", link: "#" },
    { name: "Ashirwad Scheme", provider: "Punjab Gov", eligibility: "SC/BC students", amount: "Varies", type: "State Government", state: "Punjab", link: "#" },
    { name: "Mukhyamantri Uchh Shiksha", provider: "Rajasthan Gov", eligibility: "Income < 2.5L", amount: "₹5,000 / year", type: "State Government", state: "Rajasthan", link: "#" },
    { name: "Sikkim Pre-Matric ST", provider: "Sikkim Gov", eligibility: "ST/SC students", amount: "Maintenance grant", type: "State Government", state: "Sikkim", link: "#" },
    { name: "Pudhumai Penn Scheme", provider: "Tamil Nadu Gov", eligibility: "Girl students (Govt Schools)", amount: "₹1,000 / month", type: "State Government", state: "Tamil Nadu", link: "#" },
    { name: "TS ePASS", provider: "Telangana Gov", eligibility: "SC/ST/BC students", amount: "Full Fee Reimbursement", type: "State Government", state: "Telangana", link: "#" },
    { name: "Tripura Merit Award", provider: "Tripura Gov", eligibility: "SC academic toppers", amount: "Cash reward", type: "State Government", state: "Tripura", link: "#" },
    { name: "UP Scholarship Portal", provider: "Uttar Pradesh Gov", eligibility: "All categories, Pre/Post matric", amount: "Fee + Allowance", type: "State Government", state: "Uttar Pradesh", link: "#" },
    { name: "Gaura Devi Kanya Dhan", provider: "Uttarakhand Gov", eligibility: "BPL girls (Class 12 pass)", amount: "₹50,000", type: "State Government", state: "Uttarakhand", link: "#" },
    { name: "SVMCM Scholarship", provider: "West Bengal Gov", eligibility: "Meritorious students", amount: "Up to ₹60,000 / year", type: "State Government", state: "West Bengal", link: "#" }
];

// Elements
const searchInput = document.getElementById("searchInput");
const stateSelect = document.getElementById("stateSelect");
const typeSelect = document.getElementById("typeSelect");
const searchBtn = document.getElementById("searchBtn");
const resultsContainer = document.getElementById("resultsContainer");
const counterArea = document.getElementById("counterArea");

// Display Function
function displayScholarships(list) {
    resultsContainer.innerHTML = "";
    counterArea.innerText = `Showing ${list.length} scholarships`;

    if (list.length === 0) {
        resultsContainer.innerHTML = `<div class="message">No matches found. Try changing your filters.</div>`;
        return;
    }

    list.forEach(item => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.innerHTML = `
            <h3>${item.name}</h3>
            <p><strong>By:</strong> ${item.provider}</p>
            <p><strong>Eligibility:</strong> ${item.eligibility}</p>
            <p><strong>Benefit:</strong> ${item.amount}</p>
            <p><strong>Category:</strong> ${item.type} | ${item.state}</p>
            <a href="${item.link}" class="apply-btn">Apply Online</a>
        `;
        resultsContainer.appendChild(card);
    });
}

// Logic
searchBtn.addEventListener("click", () => {
    const text = searchInput.value.toLowerCase();
    const state = stateSelect.value;
    const type = typeSelect.value;

    if (!text && !state && !type) {
        alert("Please choose a state or type to filter results!");
        return;
    }

    const filtered = scholarshipsData.filter(item => {
        const matchName = item.name.toLowerCase().includes(text) || item.provider.toLowerCase().includes(text);
        const matchState = !state || item.state === state || item.state === "All India";
        const matchType = !type || item.type === type;
        return matchName && matchState && matchType;
    });

    displayScholarships(filtered);
});


displayScholarships(scholarshipsData);

function displayScholarships(list) {
    const resultsContainer = document.getElementById("resultsContainer");
    const counterArea = document.getElementById("counterArea");
    
    resultsContainer.innerHTML = "";
    counterArea.innerText = `Showing ${list.length} scholarships`;

    if (list.length === 0) {
        resultsContainer.innerHTML = `<div class="message">No matches found. Try changing your filters.</div>`;
        return;
    }

    list.forEach((item, index) => {
        const card = document.createElement("div");
        card.classList.add("card");
        
        // We use 'javascript:void(0)' to prevent the page from jumping
        // and attach an onclick event instead
        card.innerHTML = `
            <h3>${item.name}</h3>
            <p><strong>By:</strong> ${item.provider}</p>
            <p><strong>Eligibility:</strong> ${item.eligibility}</p>
            <p><strong>Benefit:</strong> ${item.amount}</p>
            <p><strong>Category:</strong> ${item.type} | ${item.state}</p>
            <button class="apply-btn" onclick="handleApply('${item.name}')">Apply Online</button>
        `;
        resultsContainer.appendChild(card);
    });
}

// Function to make the buttons "Work"
function handleApply(scholarshipName) {
    // 1. Show a confirmation to the user
    const confirmApply = confirm(`You are about to be redirected to the official portal for: \n"${scholarshipName}"\n\nDo you wish to proceed?`);

    if (confirmApply) {
        const btn = event.target;
        const originalText = btn.innerText;
        
        btn.innerText = "Redirecting...";
        btn.style.backgroundColor = "#f39c12"; // Change color to orange while "loading"
        btn.disabled = true;

        setTimeout(() => {
            alert(`Redirecting to the ${scholarshipName} Application Form... \n\n(Note: In a real app, this would open the government URL).`);
            
            btn.innerText = originalText;
            btn.style.backgroundColor = ""; 
            btn.disabled = false;

            window.open(`https://www.google.com/search?q=${encodeURIComponent(scholarshipName)}+official+website`, '_blank');
        }, 1500);
    }
}

function scrollToSearch() {
    document.getElementById('mainHeader').scrollIntoView({ behavior: 'smooth' });
}

searchBtn.addEventListener("click", () => {
    const text = searchInput.value.toLowerCase();
    const state = stateSelect.value;
    const type = typeSelect.value;

    const filtered = scholarshipsData.filter(item => {
        const matchName = item.name.toLowerCase().includes(text) || item.provider.toLowerCase().includes(text);
        const matchState = !state || item.state === state || item.state === "All India";
        const matchType = !type || item.type === type;
        return matchName && matchState && matchType;
    });

    displayScholarships(filtered);
});

window.onload = () => {
    displayScholarships(scholarshipsData);
};