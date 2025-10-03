const documents = [
    {
        id: 1,
        title: "Treaty of Liberation",
        type: "treaty",
        date: "1971-12-16",
        relevance: "high",
        description: "Official treaty marking the end of the Liberation War.",
        source: "National Archives"
    },
    {
        id: 2,
        title: "Declaration of Independence",
        type: "declaration",
        date: "1971-03-26",
        relevance: "high",
        description: "Declaration of independence by Bangladesh.",
        source: "Government Records"
    },
    {
        id: 3,
        title: "Correspondence between leaders",
        type: "correspondence",
        date: "1971-04-10",
        relevance: "medium",
        description: "Letters exchanged between key leaders during the war.",
        source: "Private Collection"
    }
];

const interviews = [
    {
        id: 1,
        name: "Abdul Rahman",
        bio: "Freedom fighter and war veteran.",
        summary: "Shared his experiences during the Liberation War and the challenges faced.",
        audioSrc: "media/abdul_rahman_interview.mp3"
    },
    {
        id: 2,
        name: "Fatima Begum",
        bio: "Witness and survivor of key events.",
        summary: "Described the impact of the war on civilians and her personal story.",
        audioSrc: "media/fatima_begum_interview.mp3"
    }
];

const photographs = [
    {
        id: 1,
        title: "Victory Day Parade",
        category: "events",
        src: "media/victory_day.jpg",
        alt: "Victory Day Parade in Dhaka",
        description: "Celebration of Victory Day in Dhaka, 1971."
    },
    {
        id: 2,
        title: "War Memorial",
        category: "locations",
        src: "media/war_memorial.jpg",
        alt: "Liberation War Memorial",
        description: "The Liberation War Memorial in Dhaka."
    },
    {
        id: 3,
        title: "Freedom Fighters",
        category: "themes",
        src: "media/freedom_fighters.jpg",
        alt: "Group of freedom fighters",
        description: "Portrait of freedom fighters during the war."
    }
];

// Utility function to create elements with attributes and children
function createElement(tag, attrs = {}, children = []) {
    const el = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) {
        if (key === "className") {
            el.className = value;
        } else if (key.startsWith("aria")) {
            el.setAttribute(key.replace(/[A-Z]/g, m => "-" + m.toLowerCase()), value);
        } else if (key === "html") {
            el.innerHTML = value;
        } else {
            el.setAttribute(key, value);
        }
    }
    children.forEach(child => {
        if (typeof child === "string") {
            el.appendChild(document.createTextNode(child));
        } else {
            el.appendChild(child);
        }
    });
    return el;
}

// Documents Section
const documentsList = document.getElementById("documents-list");
const documentDetail = document.getElementById("document-detail");
const docTitle = document.getElementById("doc-title");
const docDescription = document.getElementById("doc-description");
const docPubDate = document.getElementById("doc-pubdate");
const docSource = document.getElementById("doc-source");
const closeDocDetailBtn = document.getElementById("close-doc-detail");

function renderDocuments(filter = {}) {
    documentsList.innerHTML = "";
    let filteredDocs = documents;
    if (filter.type && filter.type !== "all") {
        filteredDocs = filteredDocs.filter(d => d.type === filter.type);
    }
    if (filter.date) {
        filteredDocs = filteredDocs.filter(d => d.date === filter.date);
    }
    if (filter.relevance && filter.relevance !== "all") {
        filteredDocs = filteredDocs.filter(d => d.relevance === filter.relevance);
    }
    filteredDocs.forEach(doc => {
        const li = createElement("li", { tabindex: "0", role: "button", "aria-pressed": "false" }, [doc.title]);
        li.addEventListener("click", () => showDocumentDetail(doc));
        li.addEventListener("keydown", e => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                showDocumentDetail(doc);
            }
        });
        documentsList.appendChild(li);
    });
}

function showDocumentDetail(doc) {
    docTitle.textContent = doc.title;
    docDescription.textContent = doc.description;
    docPubDate.textContent = doc.date;
    docSource.textContent = doc.source;
    documentDetail.hidden = false;
    documentDetail.focus();
}

closeDocDetailBtn.addEventListener("click", () => {
    documentDetail.hidden = true;
});

// Filters event listeners
document.getElementById("doc-type").addEventListener("change", e => {
    renderDocuments(getDocumentFilters());
});
document.getElementById("doc-date").addEventListener("change", e => {
    renderDocuments(getDocumentFilters());
});
document.getElementById("doc-relevance").addEventListener("change", e => {
    renderDocuments(getDocumentFilters());
});

function getDocumentFilters() {
    return {
        type: document.getElementById("doc-type").value,
        date: document.getElementById("doc-date").value,
        relevance: document.getElementById("doc-relevance").value
    };
}

// Interviews Section
const interviewList = document.getElementById("interview-list");
const interviewDetail = document.getElementById("interview-detail");
const interviewName = document.getElementById("interview-name");
const interviewBio = document.getElementById("interview-bio");
const interviewSummary = document.getElementById("interview-summary");
const interviewAudio = document.getElementById("interview-audio");
const closeInterviewDetailBtn = document.getElementById("close-interview-detail");

function renderInterviews() {
    interviewList.innerHTML = "";
    interviews.forEach(interview => {
        const li = createElement("li", { tabindex: "0", role: "button", "aria-pressed": "false" }, [interview.name]);
        li.addEventListener("click", () => showInterviewDetail(interview));
        li.addEventListener("keydown", e => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                showInterviewDetail(interview);
            }
        });
        interviewList.appendChild(li);
    });
}

function showInterviewDetail(interview) {
    interviewName.textContent = interview.name;
    interviewBio.textContent = interview.bio;
    interviewSummary.textContent = interview.summary;
    interviewAudio.src = interview.audioSrc;
    interviewDetail.hidden = false;
    interviewDetail.focus();
}

closeInterviewDetailBtn.addEventListener("click", () => {
    interviewDetail.hidden = true;
    interviewAudio.pause();
    interviewAudio.src = "";
});

// Photographs Section
const photoGallery = document.getElementById("photo-gallery");
const photoCategory = document.getElementById("photo-category");
const photoModal = document.getElementById("photo-modal");
const modalTitle = document.getElementById("modal-title");
const modalImage = document.getElementById("modal-image");
const downloadPhoto = document.getElementById("download-photo");
const closePhotoModalBtn = document.getElementById("close-photo-modal");

function renderPhotos(category = "all") {
    photoGallery.innerHTML = "";
    let filteredPhotos = photographs;
    if (category !== "all") {
        filteredPhotos = filteredPhotos.filter(photo => photo.category === category);
    }
    filteredPhotos.forEach(photo => {
        const img = createElement("img", {
            src: photo.src,
            alt: photo.alt,
            tabindex: "0",
            role: "button",
            "aria-pressed": "false",
            title: photo.title
        });
        img.addEventListener("click", () => openPhotoModal(photo));
        img.addEventListener("keydown", e => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openPhotoModal(photo);
            }
        });
        photoGallery.appendChild(img);
    });
}

function openPhotoModal(photo) {
    modalTitle.textContent = photo.title;
    modalImage.src = photo.src;
    modalImage.alt = photo.alt;
    downloadPhoto.href = photo.src;
    photoModal.hidden = false;
    photoModal.focus();
}

closePhotoModalBtn.addEventListener("click", () => {
    photoModal.hidden = true;
    modalImage.src = "";
});

// Photo category filter
photoCategory.addEventListener("change", e => {
    renderPhotos(e.target.value);
});

// Contact Form
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", e => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name) {
        alert("Please enter your name.");
        document.getElementById("name").focus();
        return;
    }
    if (!email) {
        alert("Please enter your email.");
        document.getElementById("email").focus();
        return;
    }
    if (!validateEmail(email)) {
        alert("Please enter a valid email address.");
        document.getElementById("email").focus();
        return;
    }
    if (!subject) {
        alert("Please enter the subject.");
        document.getElementById("subject").focus();
        return;
    }
    if (!message) {
        alert("Please enter your message.");
        document.getElementById("message").focus();
        return;
    }

    alert("Thank you for your message. We will get back to you shortly.");
    contactForm.reset();
});

function validateEmail(email) {
    const re = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/;
    return re.test(String(email).toLowerCase());
}

// Initial render
renderDocuments();
renderInterviews();
renderPhotos();


// Hamburger menu toggle
const hamburger = document.getElementById("hamburger");
const navList = document.getElementById("nav-list");

hamburger.addEventListener("click", () => {
    const expanded = hamburger.getAttribute("aria-expanded") === "true" || false;
    hamburger.setAttribute("aria-expanded", !expanded);
    navList.classList.toggle("show");
});

// Hide nav menu when a nav link is clicked (for mobile)
const navLinks = navList.querySelectorAll("a");
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        if (navList.classList.contains("show")) {
            navList.classList.remove("show");
            hamburger.setAttribute("aria-expanded", false);
        }
    });
});
