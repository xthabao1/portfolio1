// Global state
let isAdmin = false;
const PASSWORD = 'abcdxyz2003';

// DOM Elements
const welcomeModal = document.getElementById('welcomeModal');
const guestModal = document.getElementById('guestModal');
const loginModal = document.getElementById('loginModal');
const mainContainer = document.getElementById('mainContainer');
const yesBtn = document.getElementById('yesBtn');
const loginBtn = document.getElementById('loginBtn');
const loginForm = document.getElementById('loginForm');
const passwordInput = document.getElementById('password');
const loginError = document.getElementById('loginError');
const saveBtn = document.getElementById('saveBtn');
const logoutBtn = document.getElementById('logoutBtn');
const changeAvatarBtn = document.getElementById('changeAvatarBtn');
const avatarInput = document.getElementById('avatarInput');
const contactForm = document.getElementById('contactForm');
const addTimelineBtn = document.getElementById('addTimelineBtn');
const imageModal = document.getElementById('imageModal');
const imageModalClose = document.getElementById('imageModalClose');
const imageModalImg = document.getElementById('imageModalImg');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadTexts();
    setupEventListeners();
    
    // Auto-transition welcome modal after 3 seconds
    setTimeout(() => {
        showGuestModal();
    }, 3000);
});

// Load all texts from database
function loadTexts() {
    const texts = db.getTexts();
    
    // Update all text elements
    Object.keys(texts).forEach(key => {
        const element = document.getElementById(key);
        if (element) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.value = texts[key];
            } else {
                element.textContent = texts[key];
            }
        }
    });
}

// Setup event listeners
function setupEventListeners() {
    yesBtn.addEventListener('click', enterAsGuest);
    loginBtn.addEventListener('click', showLoginModal);
    loginForm.addEventListener('submit', handleLogin);
    saveBtn.addEventListener('click', saveChanges);
    logoutBtn.addEventListener('click', logout);
    changeAvatarBtn.addEventListener('click', () => avatarInput.click());
    avatarInput.addEventListener('change', handleAvatarChange);
    contactForm.addEventListener('submit', handleContactSubmit);
    addTimelineBtn.addEventListener('click', addNewTimelineItem);
    imageModalClose.addEventListener('click', closeImageModal);
    imageModal.addEventListener('click', (e) => {
        if (e.target === imageModal) closeImageModal();
    });
    
    // Tab navigation
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });
    
    // Make text editable on double-click in admin mode
    setupEditableElements();
}

// Modal functions
function showGuestModal() {
    welcomeModal.classList.add('hidden');
    guestModal.classList.remove('hidden');
}

function showLoginModal() {
    guestModal.classList.add('hidden');
    loginModal.classList.remove('hidden');
}

function enterAsGuest() {
    isAdmin = false;
    guestModal.classList.add('hidden');
    mainContainer.classList.remove('hidden');
    loadData();
}

function handleLogin(e) {
    e.preventDefault();
    const password = passwordInput.value;
    
    if (password === PASSWORD) {
        isAdmin = true;
        loginModal.classList.add('hidden');
        mainContainer.classList.remove('hidden');
        enableAdminMode();
        loadData();
    } else {
        loginError.textContent = 'Incorrect password!';
    }
}

// Enable admin mode
function enableAdminMode() {
    // Show admin buttons
    saveBtn.classList.remove('hidden');
    logoutBtn.classList.remove('hidden');
    changeAvatarBtn.classList.remove('hidden');
    addTimelineBtn.classList.remove('hidden');
    
    // Enable contenteditable
    document.getElementById('displayName').contentEditable = true;
    document.getElementById('shortBio').contentEditable = true;
    document.getElementById('emailValue').contentEditable = true;
    document.getElementById('phoneValue').contentEditable = true;
    document.getElementById('birthdayValue').contentEditable = true;
    document.getElementById('addressValue').contentEditable = true;
    document.getElementById('aboutText').contentEditable = true;
    document.getElementById('contactIntro').contentEditable = true;
    
    // Make all text labels editable
    makeLabelsEditable();
    
    // Make timeline items editable
    makeTimelineEditable();
}

// Make labels editable in admin mode
function makeLabelsEditable() {
    const editableLabels = [
        'welcomeText', 'guestQuestion', 'loginTitle', 'passwordLabel', 
        'loginBtnText', 'emailLabel', 'phoneLabel', 'birthdayLabel', 
        'addressLabel', 'saveBtnText', 'logoutBtnText', 'aboutTab', 
        'resumeTab', 'contactTab', 'aboutTitle', 'resumeTitle', 
        'contactTitle', 'fullNameLabel', 'emailAddressLabel', 
        'messageLabel', 'sendMessageBtnText', 'addTimelineBtnText'
    ];
    
    editableLabels.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.contentEditable = true;
            element.style.cursor = 'text';
            element.addEventListener('blur', saveTexts);
        }
    });
}

// Save all texts
function saveTexts() {
    const texts = {};
    const editableLabels = [
        'welcomeText', 'guestQuestion', 'loginTitle', 'passwordLabel', 
        'loginBtnText', 'emailLabel', 'phoneLabel', 'birthdayLabel', 
        'addressLabel', 'saveBtnText', 'logoutBtnText', 'aboutTab', 
        'resumeTab', 'contactTab', 'aboutTitle', 'resumeTitle', 
        'contactTitle', 'fullNameLabel', 'emailAddressLabel', 
        'messageLabel', 'sendMessageBtnText', 'addTimelineBtnText'
    ];
    
    editableLabels.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            texts[id] = element.textContent;
        }
    });
    
    db.updateTexts(texts);
}

// Setup editable elements
function setupEditableElements() {
    const editableElements = document.querySelectorAll('[contenteditable]');
    editableElements.forEach(element => {
        element.addEventListener('focus', function() {
            if (isAdmin) {
                this.style.outline = '2px solid var(--primary-blue)';
            }
        });
        element.addEventListener('blur', function() {
            this.style.outline = 'none';
        });
    });
}

// Load data from database
function loadData() {
    const data = db.getData();
    
    // Load profile
    document.getElementById('avatarImg').src = data.profile.avatar;
    document.getElementById('displayName').textContent = data.profile.name;
    document.getElementById('shortBio').textContent = data.profile.bio;
    document.getElementById('emailValue').textContent = data.profile.email;
    document.getElementById('phoneValue').textContent = data.profile.phone;
    document.getElementById('birthdayValue').textContent = data.profile.birthday;
    document.getElementById('addressValue').textContent = data.profile.address;
    
    // Load about
    document.getElementById('aboutText').innerHTML = data.about.text;
    
    // Load contact
    document.getElementById('contactIntro').innerHTML = data.contact.intro;
    
    // Load timeline
    loadTimeline();
}

// Load timeline items
function loadTimeline() {
    const timeline = db.getTimeline();
    const container = document.getElementById('timelineContainer');
    container.innerHTML = '';
    
    timeline.forEach(item => {
        const timelineItem = createTimelineElement(item);
        container.appendChild(timelineItem);
    });
}

// Create timeline element
function createTimelineElement(item) {
    const div = document.createElement('div');
    div.className = 'timeline-item';
    div.dataset.id = item.id;
    
    let imageHTML = '';
    if (item.image) {
        imageHTML = `
            <div class="timeline-image-container">
                <img src="${item.image}" class="timeline-image-thumbnail" alt="Timeline image" onclick="openImageModal('${item.image}')">
            </div>
        `;
    }
    
    div.innerHTML = `
        <h3 class="timeline-title">${item.title}</h3>
        <span class="date">${item.date}</span>
        <p class="timeline-desc">${item.description}</p>
        ${imageHTML}
        ${isAdmin ? `
            <button class="add-image-btn" onclick="addImageToTimeline(${item.id})">
                <i class="fas fa-image"></i> ${item.image ? 'Change Image' : 'Add Image'}
            </button>
            <button class="delete-timeline-btn" onclick="deleteTimelineItem(${item.id})">
                <i class="fas fa-trash"></i> Delete
            </button>
            <input type="file" id="imageInput-${item.id}" accept="image/*" class="hidden">
        ` : ''}
    `;
    
    if (isAdmin) {
        const title = div.querySelector('.timeline-title');
        const date = div.querySelector('.date');
        const desc = div.querySelector('.timeline-desc');
        
        title.contentEditable = true;
        date.contentEditable = true;
        desc.contentEditable = true;
        
        // Save on blur
        [title, date, desc].forEach(el => {
            el.addEventListener('blur', () => saveTimelineItem(item.id));
        });
        
        // Setup image input
        const imageInput = div.querySelector(`#imageInput-${item.id}`);
        if (imageInput) {
            imageInput.addEventListener('change', (e) => handleTimelineImageChange(e, item.id));
        }
    }
    
    return div;
}

// Make timeline editable
function makeTimelineEditable() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => {
        const title = item.querySelector('.timeline-title');
        const date = item.querySelector('.date');
        const desc = item.querySelector('.timeline-desc');
        
        if (title) title.contentEditable = true;
        if (date) date.contentEditable = true;
        if (desc) desc.contentEditable = true;
    });
}

// Add new timeline item
function addNewTimelineItem() {
    const newItem = {
        id: Date.now(),
        date: new Date().getFullYear().toString(),
        title: 'New Title',
        description: 'Detailed description of this item...'
    };
    
    db.addTimelineItem(newItem);
    loadTimeline();
    makeTimelineEditable();
}

// Save timeline item
function saveTimelineItem(id) {
    const item = document.querySelector(`[data-id="${id}"]`);
    if (item) {
        const updatedItem = {
            title: item.querySelector('.timeline-title').textContent,
            date: item.querySelector('.date').textContent,
            description: item.querySelector('.timeline-desc').textContent
        };
        
        // Get existing image if any
        const currentData = db.getTimeline().find(t => t.id === id);
        if (currentData && currentData.image) {
            updatedItem.image = currentData.image;
        }
        
        db.updateTimelineItem(id, updatedItem);
    }
}

// Delete timeline item - make it global
window.deleteTimelineItem = function(id) {
    if (confirm('Are you sure you want to delete this item?')) {
        db.deleteTimelineItem(id);
        loadTimeline();
        makeTimelineEditable();
    }
}

// Add image to timeline - make it global
window.addImageToTimeline = function(id) {
    const imageInput = document.querySelector(`#imageInput-${id}`);
    if (imageInput) {
        imageInput.click();
    }
}

// Handle timeline image change
function handleTimelineImageChange(e, id) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            const updatedItem = { image: event.target.result };
            db.updateTimelineItem(id, updatedItem);
            loadTimeline();
            makeTimelineEditable();
        };
        reader.readAsDataURL(file);
    }
}

// Open image modal - make it global
window.openImageModal = function(imageSrc) {
    imageModalImg.src = imageSrc;
    imageModal.classList.add('active');
}

// Close image modal
function closeImageModal() {
    imageModal.classList.remove('active');
}

// Save changes
function saveChanges() {
    // Save profile
    const profile = {
        name: document.getElementById('displayName').textContent,
        bio: document.getElementById('shortBio').textContent,
        email: document.getElementById('emailValue').textContent,
        phone: document.getElementById('phoneValue').textContent,
        birthday: document.getElementById('birthdayValue').textContent,
        address: document.getElementById('addressValue').textContent,
        avatar: document.getElementById('avatarImg').src
    };
    db.updateProfile(profile);
    
    // Save about
    const aboutText = document.getElementById('aboutText').innerHTML;
    db.updateAbout(aboutText);
    
    // Save contact intro
    const contactIntro = document.getElementById('contactIntro').innerHTML;
    db.updateContact(contactIntro);
    
    // Save all texts
    saveTexts();
    
    alert('Changes saved successfully!');
}

// Handle avatar change
function handleAvatarChange(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            document.getElementById('avatarImg').src = event.target.result;
        };
        reader.readAsDataURL(file);
    }
}

// Handle contact form submit
async function handleContactSubmit(e) {
    e.preventDefault();
    
    const formData = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('emailAddress').value,
        message: document.getElementById('message').value
    };
    
    await db.sendEmail(formData);
    contactForm.reset();
}

// Switch tab
function switchTab(tabName) {
    // Update buttons
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.tab === tabName) {
            btn.classList.add('active');
        }
    });
    
    // Update content
    const tabPanes = document.querySelectorAll('.tab-pane');
    tabPanes.forEach(pane => {
        pane.classList.remove('active');
    });
    
    document.getElementById(tabName + 'Content').classList.add('active');
}

// Logout
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        location.reload();
    }
}
