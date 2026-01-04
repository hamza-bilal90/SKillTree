const courseData = {
    "English": {
        icon: '<i class="fa-solid fa-book-open"></i>',
        color: "linear-gradient(135deg, #FF9F43, #f39c12)",
        outline: [
            "Grammar Essentials (Parts of Speech, Tenses)",
            "Creative Writing (Essays, Stories, Letters)",
            "Reading Comprehension",
            "Literature Analysis",
            "Vocabulary Builder",
            "Exam Preparation & Past Papers"
        ]
    },
    "Urdu": {
        icon: '<i class="fa-solid fa-feather-pointed"></i>',
        color: "linear-gradient(135deg, #2ecc71, #27ae60)",
        outline: [
            "Urdu Grammar (Qawaid)",
            "Essay Writing (Mazmoon Naveesi)",
            "Letter & Application Writing",
            "Prose & Poetry Analysis",
            "Reading Fluency",
            "Board Exam Techniques"
        ]
    },
    "Islamiyat": {
        icon: '<i class="fa-solid fa-moon"></i>',
        color: "linear-gradient(135deg, #0984e3, #74b9ff)",
        outline: [
            "Quranic Verses & Translation",
            "Hadith Studies",
            "Life of the Holy Prophet (PBUH)",
            "Islamic History & Caliphate",
            "Ethics & Morality in Islam",
            "Exam-focused Questions"
        ]
    },
    "Math": {
        icon: '<i class="fa-solid fa-square-root-variable"></i>',
        color: "linear-gradient(135deg, #e17055, #d63031)",
        outline: [
            "Algebraic Expressions & Equations",
            "Geometry & Mensuration",
            "Trigonometry Basics",
            "Sets & Functions",
            "Matrix & Determinants",
            "Problem Solving Strategies"
        ]
    },
    "Spoken English": {
        icon: '<i class="fa-solid fa-microphone-lines"></i>',
        color: "linear-gradient(135deg, #e84393, #fd79a8)",
        outline: [
            "Fluency Building Exercises",
            "Pronunciation & Accent Training",
            "Daily Conversation Practice",
            "Public Speaking Confidence",
            "Vocabulary for Daily Use",
            "Listening Skills Enhancement"
        ]
    }
};

// DOM Elements
const modal = document.getElementById('courseModal');
const closeModalBtn = document.getElementById('closeModal');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const modalIcon = document.getElementById('modalIcon');
const subjectCards = document.querySelectorAll('.subject-card');

// Open Modal logic
subjectCards.forEach(card => {
    card.addEventListener('click', () => {
        const subjectTitle = card.querySelector('h3').innerText;
        const data = courseData[subjectTitle];

        if (data) {
            modalTitle.innerText = subjectTitle;
            modalIcon.innerHTML = data.icon;
            modalIcon.style.background = data.color;

            // Generate List
            modalBody.innerHTML = `
                <ul class="course-list">
                    ${data.outline.map(item => `<li><i class="fa-solid fa-check"></i> ${item}</li>`).join('')}
                </ul>
            `;

            modal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        }
    });
});

// Close Modal Logic
function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

closeModalBtn.addEventListener('click', closeModal);

// Close on outside click
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});
