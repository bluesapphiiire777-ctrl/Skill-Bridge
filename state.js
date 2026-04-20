const SkillBridgeState = {
    API_URL: 'http://localhost:3000/api',
    currentUser: null,
    currentRole: null,
    token: null,

    skillCards: [],
    jobPosts: [],
    sessions: [],
    matches: [],
    feedback: [],

    pendingSkillCards: [],
    pendingJobPosts: [],

    async init() {
        const savedToken = localStorage.getItem('skillbridge_token');
        const savedUser = localStorage.getItem('skillbridge_user');

        if (savedToken && savedUser) {
            this.token = savedToken;
            const user = JSON.parse(savedUser);
            this.currentUser = user.email;
            this.currentRole = user.role;
            this.userId = user.id;
            this.profilePhoto = user.profilePhoto;
        }

        await this.syncData();
        this.renderAllPages();
        window.addEventListener('popstate', () => this.renderAllPages());
    },

    async syncData() {
        try {
            const [cards, posts, sessions] = await Promise.all([
                fetch(`${this.API_URL}/skill-cards/approved`).then(res => res.json()),
                fetch(`${this.API_URL}/job-posts/approved`).then(res => res.json()),
                fetch(`${this.API_URL}/sessions/upcoming`).then(res => res.json())
            ]);

            if (cards.success) this.skillCards = cards.cards;
            if (posts.success) this.jobPosts = posts.posts;
            if (sessions.success) this.sessions = sessions.sessions;

            if (this.isLoggedIn()) {
                const [myCards, myPosts, myMatches] = await Promise.all([
                    this.apiFetch('/skill-cards/my'),
                    this.apiFetch('/job-posts/my'),
                    this.apiFetch('/match/my')
                ]);
                // Handle personal data sync if needed
            }
        } catch (error) {
            console.error('Data sync failed:', error);
        }
    },

    async apiFetch(endpoint, options = {}) {
        const url = `${this.API_URL}${endpoint}`;
        const headers = {
            'Content-Type': 'application/json',
            ...options.headers
        };
        if (this.token) {
            headers['Authorization'] = `Bearer ${this.token}`;
        }
        const response = await fetch(url, { ...options, headers });
        return response.json();
    },

    isLoggedIn() {
        return this.token !== null;
    },

    async login(email, password) {
        try {
            const data = await this.apiFetch('/auth/login', {
                method: 'POST',
                body: JSON.stringify({ email, password })
            });

            if (data.success) {
                this.token = data.token;
                this.currentUser = data.user.email;
                this.currentRole = data.user.role;
                this.userId = data.user.id;
                this.profilePhoto = data.user.profilePhoto;

                localStorage.setItem('skillbridge_token', data.token);
                localStorage.setItem('skillbridge_user', JSON.stringify(data.user));

                window.location.href = 'dashboard.html';
                return { success: true };
            } else {
                return { success: false, message: data.message };
            }
        } catch (error) {
            return { success: false, message: 'Login failed' };
        }
    },

    logout() {
        this.token = null;
        this.currentUser = null;
        this.currentRole = null;
        this.userId = null;
        localStorage.removeItem('skillbridge_token');
        localStorage.removeItem('skillbridge_user');
        window.location.href = 'index.html';
    },

    async updateProfilePhoto(file) {
        try {
            const formData = new FormData();
            formData.append('photo', file);

            const response = await fetch(`${this.API_URL}/users/profile-photo`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${this.token}`
                },
                body: formData
            });

            const data = await response.json();
            if (data.success) {
                this.profilePhoto = data.profilePhoto;
                const user = JSON.parse(localStorage.getItem('skillbridge_user'));
                user.profilePhoto = data.profilePhoto;
                localStorage.setItem('skillbridge_user', JSON.stringify(user));
                this.renderAllPages();
                return { success: true, photo: data.profilePhoto };
            }
            return { success: false, message: data.message };
        } catch (error) {
            return { success: false, message: 'Upload failed' };
        }
    },

    async submitSkillCard(data) {
        const result = await this.apiFetch('/skill-cards', {
            method: 'POST',
            body: JSON.stringify(data)
        });
        if (result.success) await this.syncData();
        return result;
    },

    async submitJobPost(data) {
        const result = await this.apiFetch('/job-posts', {
            method: 'POST',
            body: JSON.stringify(data)
        });
        if (result.success) await this.syncData();
        return result;
    },

    async submitFeedback(matchId, rating, comment) {
        const result = await this.apiFetch('/feedback', {
            method: 'POST',
            body: JSON.stringify({ matchId, rating, comment })
        });
        return result;
    },

    async createSession(data) {
        const result = await this.apiFetch('/sessions', {
            method: 'POST',
            body: JSON.stringify(data)
        });
        if (result.success) await this.syncData();
        return result;
    },

    async joinSession(sessionId) {
        const result = await this.apiFetch(`/sessions/${sessionId}/join`, {
            method: 'POST'
        });
        if (result.success) await this.syncData();
        return result;
    },

    requireAuth(redirectTo = '') {
        if (!this.isLoggedIn()) {
            if (redirectTo) {
                sessionStorage.setItem('redirectAfterLogin', redirectTo);
            }
            window.location.href = 'login.html';
        }
    },

    async createMatch(skillCardId, jobPostId) {
        const result = await this.apiFetch('/match', {
            method: 'POST',
            body: JSON.stringify({ skillCardId, jobPostId })
        });
        if (result.success) await this.syncData();
        return result;
    },

    getApprovedSkillCards() {
        return this.skillCards;
    },

    getApprovedJobPosts() {
        return this.jobPosts;
    },

    getUpcomingSessions() {
        return this.sessions;
    },

    renderAllPages() {
        document.querySelectorAll('[data-dynamic]').forEach(el => {
            const component = el.dataset.dynamic;
            if (component === 'nav' || component === 'header') {
                this.renderNav();
            }
            if (component === 'user-widget') {
                this.renderUserWidget();
            }
        });
    },

    renderNav() {
        const nav = document.getElementById('main-nav');
        if (nav && this.isLoggedIn()) {
            nav.innerHTML = `
                <a href="dashboard.html" class="hover:text-primary-container">Dashboard</a>
                <a href="hire-talent.html" class="hover:text-primary-container">Hire Talent</a>
                <a href="match.html" class="hover:text-primary-container">Find Jobs</a>
                <a href="community.html" class="hover:text-primary-container">Impact</a>
            `;
        }
    },

    renderUserWidget() {
        const widgets = document.querySelectorAll('[data-dynamic="user-widget"]');
        widgets.forEach(widget => {
            if (this.isLoggedIn()) {
                const photoHtml = this.profilePhoto
                    ? `<img src="${this.profilePhoto}" class="w-10 h-10 rounded-full object-cover border-2 border-primary-container">`
                    : `<div class="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container font-bold">
                        ${this.currentUser.charAt(0).toUpperCase()}
                       </div>`;

                widget.innerHTML = `
                    <div class="flex items-center gap-3">
                        <div class="cursor-pointer group relative" onclick="document.getElementById('profile-photo-input').click()">
                            ${photoHtml}
                            <div class="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                                <span class="material-symbols-outlined text-white text-xs">edit</span>
                            </div>
                            <input type="file" id="profile-photo-input" class="hidden" accept="image/*" onchange="SkillBridgeState.handlePhotoChange(this)">
                        </div>
                        <div class="hidden lg:block text-left">
                            <p class="text-sm font-bold text-inverse-surface leading-none">${this.currentUser.split('@')[0]}</p>
                            <p class="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest mt-1">${this.currentRole}</p>
                        </div>
                        <button onclick="SkillBridgeState.logout()" class="ml-4 p-2 hover:bg-error/10 text-error rounded-lg transition-colors" title="Logout">
                            <span class="material-symbols-outlined">logout</span>
                        </button>
                    </div>
                `;
            } else {
                widget.innerHTML = `<a href="login.html" class="bg-primary-container text-on-primary-container px-6 py-2.5 rounded-lg font-bold hover:scale-105 transition-all">Login</a>`;
            }
        });
    },

    async handlePhotoChange(input) {
        if (input.files && input.files[0]) {
            const result = await this.updateProfilePhoto(input.files[0]);
            if (result.success) {
                alert('Profile photo updated!');
            } else {
                alert('Failed to update photo: ' + result.message);
            }
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    SkillBridgeState.init();
});
