// Database class using LocalStorage
class Database {
    constructor() {
        this.storageKey = 'portfolioData';
        this.initDatabase();
    }

    initDatabase() {
        if (!localStorage.getItem(this.storageKey)) {
            const initialData = {
                profile: {
                    name: 'Your Name',
                    bio: 'Short introduction about yourself',
                    email: 'email@example.com',
                    phone: '+1 234 567 890',
                    birthday: '01/01/2000',
                    address: 'New York, USA',
                    avatar: 'https://via.placeholder.com/150'
                },
                about: {
                    text: 'Hello! I\'m passionate about technology and always eager to learn new things. I have experience in web development and want to contribute value to the community.'
                },
                timeline: [
                    {
                        id: Date.now(),
                        date: '2024',
                        title: 'First Project',
                        description: 'Completed my first web project using HTML, CSS and JavaScript.'
                    }
                ],
                contact: {
                    intro: 'Feel free to contact me if you have any questions or suggestions!'
                },
                texts: {
                    welcomeText: 'Welcome',
                    guestQuestion: 'Are you guest?',
                    yesBtn: 'Yes',
                    loginBtn: 'No, I will log in',
                    loginTitle: 'Login',
                    passwordLabel: 'Password:',
                    loginBtnText: 'Login',
                    emailLabel: 'Email',
                    phoneLabel: 'Phone Number',
                    birthdayLabel: 'Birthday',
                    addressLabel: 'Address',
                    saveBtnText: 'Save Changes',
                    logoutBtnText: 'Logout',
                    aboutTab: 'About',
                    resumeTab: 'Resume',
                    contactTab: 'Contact',
                    aboutTitle: 'About Me',
                    resumeTitle: 'Resume',
                    contactTitle: 'Contact',
                    fullNameLabel: 'Full Name',
                    emailAddressLabel: 'Email Address',
                    messageLabel: 'Your Message',
                    sendMessageBtnText: 'Send Message',
                    addTimelineBtnText: 'Add New Item'
                }
            };
            this.saveData(initialData);
        }
    }

    getData() {
        const data = localStorage.getItem(this.storageKey);
        return data ? JSON.parse(data) : null;
    }

    saveData(data) {
        localStorage.setItem(this.storageKey, JSON.stringify(data));
    }

    updateProfile(profile) {
        const data = this.getData();
        data.profile = { ...data.profile, ...profile };
        this.saveData(data);
    }

    updateAbout(text) {
        const data = this.getData();
        data.about.text = text;
        this.saveData(data);
    }

    updateContact(intro) {
        const data = this.getData();
        data.contact.intro = intro;
        this.saveData(data);
    }

    addTimelineItem(item) {
        const data = this.getData();
        data.timeline.unshift(item);
        this.saveData(data);
    }

    updateTimelineItem(id, updatedItem) {
        const data = this.getData();
        const index = data.timeline.findIndex(item => item.id === id);
        if (index !== -1) {
            data.timeline[index] = { ...data.timeline[index], ...updatedItem };
            this.saveData(data);
        }
    }

    deleteTimelineItem(id) {
        const data = this.getData();
        data.timeline = data.timeline.filter(item => item.id !== id);
        this.saveData(data);
    }

    getTimeline() {
        const data = this.getData();
        return data.timeline || [];
    }

    updateTexts(texts) {
        const data = this.getData();
        data.texts = { ...data.texts, ...texts };
        this.saveData(data);
    }

    getTexts() {
        const data = this.getData();
        return data.texts || {};
    }

    // Email sending simulation
    sendEmail(formData) {
        console.log('Email data:', formData);
        // In a real application, this would send to a backend API
        // For demonstration, we'll just log and show success
        return new Promise((resolve) => {
            setTimeout(() => {
                alert(`Message sent successfully!\n\nFrom: ${formData.fullName}\nEmail: ${formData.email}\nMessage: ${formData.message}`);
                resolve(true);
            }, 500);
        });
    }
}

// Create global database instance
const db = new Database();
