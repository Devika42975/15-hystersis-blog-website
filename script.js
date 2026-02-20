// ==================== Blog Data ==================== //
/**
 * Sample blog posts array containing all blog data
 * Each blog object contains: id, title, content, author, date, category, excerpt, image
 */
const blogPosts = [
    {
        id: 1,
        title: 'Getting Started with HTML5',
        content: `
            <h3>Introduction to HTML5</h3>
            <p>HTML5 is the latest standard for hypertext markup language. It introduces many new semantic elements that make markup more meaningful.</p>
            <p>Key features of HTML5 include:</p>
            <ul style="margin: 1rem 0; padding-left: 2rem;">
                <li>Semantic HTML elements</li>
                <li>Canvas and SVG for graphics</li>
                <li>Video and audio support</li>
                <li>Better form elements</li>
                <li>APIs for offline storage and geolocation</li>
            </ul>
            <h3>Semantic Elements</h3>
            <p>Semantic elements like &lt;header&gt;, &lt;footer&gt;, &lt;article&gt;, and &lt;section&gt; make your code more readable and improve SEO.</p>
            <blockquote>Semantic HTML is not just about markup; it's about making your content meaningful and accessible.</blockquote>
        `,
        author: 'John Smith',
        date: new Date('2026-02-15'),
        category: 'Web Development',
        excerpt: 'Learn the fundamentals of HTML5 and discover semantic elements that improve your markup quality.',
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop'
    },
    {
        id: 2,
        title: 'Mastering CSS Flexbox',
        content: `
            <h3>What is Flexbox?</h3>
            <p>CSS Flexbox is a powerful layout design method that makes it easy to design flexible responsive layout structures.</p>
            <h3>Flex Container and Items</h3>
            <p>To use Flexbox, you first need to define a flex container with display: flex. All direct children become flex items.</p>
            <blockquote>Flexbox makes horizontal and vertical alignment effortless compared to traditional methods.</blockquote>
            <h3>Common Properties</h3>
            <p>Key properties include justify-content, align-items, flex-direction, and flex-wrap which control alignment and direction of flex items.</p>
        `,
        author: 'Sarah Johnson',
        date: new Date('2026-02-14'),
        category: 'CSS',
        excerpt: 'Master the art of CSS Flexbox and create responsive layouts without breaking a sweat.',
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop'
    },
    {
        id: 3,
        title: 'JavaScript ES6 Features Explained',
        content: `
            <h3>Arrow Functions</h3>
            <p>Arrow functions provide a concise syntax for writing functions and lexically bind the this value.</p>
            <p>Example: <code>const add = (a, b) => a + b;</code></p>
            <h3>Destructuring</h3>
            <p>Destructuring allows you to extract values from objects and arrays in a clean and convenient way.</p>
            <blockquote>ES6 features make JavaScript code more readable and maintainable.</blockquote>
            <h3>Promises and Async/Await</h3>
            <p>Promises and async/await patterns provide elegant ways to handle asynchronous operations.</p>
        `,
        author: 'Mike Chen',
        date: new Date('2026-02-13'),
        category: 'JavaScript',
        excerpt: 'Explore essential ES6 features that will transform the way you write JavaScript code.',
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop'
    },
    {
        id: 4,
        title: 'React Hooks for Beginners',
        content: `
            <h3>What are React Hooks?</h3>
            <p>React Hooks are functions that let you "hook into" React features. They were introduced to allow you to use state without writing class components.</p>
            <h3>useState Hook</h3>
            <p>The useState hook allows you to add state to functional components. It returns an array with the current state and a function to update it.</p>
            <h3>useEffect Hook</h3>
            <p>The useEffect hook lets you perform side effects in function components like fetching data, updating the DOM, or setting up subscriptions.</p>
            <blockquote>Hooks make React components more reusable and easier to understand.</blockquote>
        `,
        author: 'Emily Davis',
        date: new Date('2026-02-12'),
        category: 'React',
        excerpt: 'Understand React Hooks and learn how to write modern, functional React components.',
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop'
    },
    {
        id: 5,
        title: 'Python for Web Development',
        content: `
            <h3>Why Python for Web?</h3>
            <p>Python is an excellent choice for web development due to its simplicity, readability, and powerful frameworks like Django and Flask.</p>
            <h3>Django Framework</h3>
            <p>Django is a full-featured framework that includes an ORM, authentication, and an admin interface out of the box.</p>
            <blockquote>Python's clean syntax makes it ideal for rapid development and prototyping.</blockquote>
            <h3>Flask Microframework</h3>
            <p>Flask is a lightweight microframework that gives you flexibility in building web applications of any size.</p>
        `,
        author: 'Alex Wong',
        date: new Date('2026-02-11'),
        category: 'Python',
        excerpt: 'Discover how to use Python for web development with popular frameworks.',
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop'
    },
    {
        id: 6,
        title: 'CSS Grid: The Complete Guide',
        content: `
            <h3>Understanding CSS Grid</h3>
            <p>CSS Grid is a two-dimensional layout system for web pages. It's particularly useful for creating complex layouts with rows and columns.</p>
            <h3>Grid Container and Items</h3>
            <p>Define a grid container with display: grid and use grid-template-columns and grid-template-rows to define your layout.</p>
            <h3>Placing Items</h3>
            <p>Use grid-column and grid-row properties to place items exactly where you want them in your grid.</p>
            <blockquote>Grid and Flexbox work together beautifully for creating modern layouts.</blockquote>
        `,
        author: 'Lisa Anderson',
        date: new Date('2026-02-10'),
        category: 'CSS',
        excerpt: 'Master CSS Grid and create complex, responsive layouts with ease.',
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop'
    },
    {
        id: 7,
        title: 'Advanced JavaScript Patterns',
        content: `
            <h3>Design Patterns in JavaScript</h3>
            <p>Design patterns are reusable solutions to common programming problems. They provide templates for writing maintainable code.</p>
            <h3>Singleton Pattern</h3>
            <p>The Singleton pattern ensures that a class has only one instance and provides a global access point to it.</p>
            <h3>Observer Pattern</h3>
            <p>The Observer pattern allows you to define a one-to-many dependency between objects so that when one changes state, all dependents are notified.</p>
            <blockquote>Understanding design patterns elevates your JavaScript development skills.</blockquote>
        `,
        author: 'James Wilson',
        date: new Date('2026-02-09'),
        category: 'JavaScript',
        excerpt: 'Learn powerful JavaScript design patterns to write better, more maintainable code.',
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop'
    },
    {
        id: 8,
        title: 'Responsive Web Design Techniques',
        content: `
            <h3>Mobile-First Approach</h3>
            <p>Start designing for mobile devices first, then progressively enhance the design for larger screens.</p>
            <h3>Media Queries</h3>
            <p>Media queries allow you to apply styles based on device characteristics like screen width, height, and orientation.</p>
            <blockquote>Responsive design is no longer optional—it's essential for modern web development.</blockquote>
            <h3>Flexible Layouts</h3>
            <p>Use relative units like percentages and ems instead of fixed pixel values to create flexible layouts.</p>
        `,
        author: 'Maria Garcia',
        date: new Date('2026-02-08'),
        category: 'Web Development',
        excerpt: 'Master responsive web design techniques and build websites that work on all devices.',
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop'
    },
    {
        id: 9,
        title: 'Introduction to React Components',
        content: `
            <h3>Functional vs Class Components</h3>
            <p>React components can be written as functions or classes. Modern React favors functional components with hooks.</p>
            <h3>Props and State</h3>
            <p>Props are used to pass data from parent to child components, while state manages component-specific data.</p>
            <blockquote>React's component-based architecture makes building UI predictable and manageable.</blockquote>
            <h3>Lifecycle Methods</h3>
            <p>Understand component lifecycle methods to execute code at specific points in a component's existence.</p>
        `,
        author: 'David Kim',
        date: new Date('2026-02-07'),
        category: 'React',
        excerpt: 'Build dynamic user interfaces with React components and learn component fundamentals.',
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop'
    },
    {
        id: 10,
        title: 'Web Performance Optimization',
        content: `
            <h3>Why Performance Matters</h3>
            <p>Fast-loading websites provide better user experience and rank higher in search engine results.</p>
            <h3>Key Metrics</h3>
            <p>Focus on metrics like First Contentful Paint (FCP), Largest Contentful Paint (LCP), and Cumulative Layout Shift (CLS).</p>
            <h3>Optimization Techniques</h3>
            <p>Minimize CSS and JavaScript, optimize images, use caching, and employ CDNs for content delivery.</p>
            <blockquote>Performance optimization is an ongoing process, not a one-time task.</blockquote>
        `,
        author: 'Rachel Brown',
        date: new Date('2026-02-06'),
        category: 'Web Development',
        excerpt: 'Learn essential techniques to optimize your website performance and delight users.',
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop'
    }
];

// ==================== State Management ==================== //
/**
 * Application state object maintaining current UI state
 */
const state = {
    currentPage: 1,
    postsPerPage: 6,
    currentCategory: 'all',
    currentSort: 'newest',
    searchQuery: '',
    filteredPosts: [...blogPosts],
    darkMode: localStorage.getItem('darkMode') === 'true' || false
};

// ==================== DOM Elements Cache ==================== //
/**
 * Cache frequently accessed DOM elements for better performance
 */
const elements = {
    blogGrid: document.getElementById('blog-grid'),
    loadMoreBtn: document.getElementById('load-more-btn'),
    noResults: document.getElementById('no-results'),
    searchInput: document.getElementById('search-input'),
    categoryFilter: document.getElementById('category-filter'),
    sortFilter: document.getElementById('sort-filter'),
    categoriesList: document.getElementById('categories-list'),
    recentPosts: document.getElementById('recent-posts'),
    modal: document.getElementById('blog-modal'),
    modalClose: document.getElementById('modal-close'),
    scrollToTop: document.getElementById('scroll-to-top'),
    darkModeToggle: document.getElementById('dark-mode-toggle'),
    hamburger: document.getElementById('hamburger'),
    navLinks: document.querySelector('.nav-links'),
    contactForm: document.getElementById('contact-form'),
    subscribeForm: document.getElementById('subscribe-form')
};

// ==================== Utility Functions ==================== //
/**
 * Escapes HTML special characters to prevent XSS attacks
 * @param {string} text - Text to escape
 * @returns {string} - Escaped text
 */
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, char => map[char]);
}

/**
 * Formats a date object to a readable string
 * @param {Date} date - Date to format
 * @returns {string} - Formatted date
 */
function formatDate(date) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(date).toLocaleDateString('en-US', options);
}

// ==================== Blog Logic ==================== //
/**
 * Filters and sorts blog posts based on current state
 */
function updateFilteredPosts() {
    let filtered = [...blogPosts];

    // Apply category filter
    if (state.currentCategory !== 'all') {
        filtered = filtered.filter(post => post.category === state.currentCategory);
    }

    // Apply search filter
    if (state.searchQuery.trim()) {
        const query = state.searchQuery.toLowerCase();
        filtered = filtered.filter(post =>
            post.title.toLowerCase().includes(query) ||
            post.content.toLowerCase().includes(query) ||
            post.excerpt.toLowerCase().includes(query)
        );
    }

    // Apply sorting
    filtered.sort((a, b) => {
        if (state.currentSort === 'newest') {
            return new Date(b.date) - new Date(a.date);
        } else {
            return new Date(a.date) - new Date(b.date);
        }
    });

    state.filteredPosts = filtered;
    state.currentPage = 1; // Reset to first page when filters change
}

/**
 * Gets posts for current page based on pagination
 * @returns {Array} - Posts for current page
 */
function getPaginatedPosts() {
    const start = (state.currentPage - 1) * state.postsPerPage;
    const end = start + state.postsPerPage;
    return state.filteredPosts.slice(start, end);
}

/**
 * Checks if more posts are available to load
 * @returns {boolean} - True if more posts exist
 */
function hasMorePosts() {
    return state.currentPage * state.postsPerPage < state.filteredPosts.length;
}

/**
 * Renders blog cards to the DOM
 */
function renderBlogCards() {
    const posts = getPaginatedPosts();
    const isFirstPage = state.currentPage === 1;

    if (isFirstPage) {
        elements.blogGrid.innerHTML = '';
    }

    if (posts.length === 0 && isFirstPage) {
        elements.blogGrid.innerHTML = '';
        elements.noResults.classList.remove('hidden');
        elements.loadMoreBtn.classList.add('hidden');
        return;
    }

    elements.noResults.classList.add('hidden');

    posts.forEach(post => {
        const card = createBlogCard(post);
        elements.blogGrid.appendChild(card);
    });

    // Update load more button visibility
    if (hasMorePosts()) {
        elements.loadMoreBtn.classList.remove('hidden');
    } else {
        elements.loadMoreBtn.classList.add('hidden');
    }
}

/**
 * Creates a blog card element
 * @param {Object} post - Blog post object
 * @returns {HTMLElement} - Blog card element
 */
function createBlogCard(post) {
    const card = document.createElement('div');
    card.className = 'blog-card';
    card.innerHTML = `
        <img src="${escapeHtml(post.image)}" alt="${escapeHtml(post.title)}" class="blog-image">
        <div class="blog-content">
            <span class="blog-category">${escapeHtml(post.category)}</span>
            <h3 class="blog-title">${escapeHtml(post.title)}</h3>
            <p class="blog-excerpt">${escapeHtml(post.excerpt)}</p>
            <div class="blog-meta">
                <span class="blog-author">${escapeHtml(post.author)}</span>
                <span class="blog-date">${formatDate(post.date)}</span>
            </div>
            <button class="read-more-btn">Read More</button>
        </div>
    `;

    card.querySelector('.read-more-btn').addEventListener('click', () => openBlogModal(post));
    return card;
}

/**
 * Opens modal with blog details
 * @param {Object} post - Blog post object
 */
function openBlogModal(post) {
    document.getElementById('modal-title').textContent = post.title;
    document.getElementById('modal-image').src = post.image;
    document.getElementById('modal-author').textContent = `By ${post.author}`;
    document.getElementById('modal-date').textContent = formatDate(post.date);
    document.getElementById('modal-category').textContent = post.category;
    document.getElementById('modal-content').innerHTML = post.content;

    elements.modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

/**
 * Closes blog modal
 */
function closeBlogModal() {
    elements.modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

// ==================== Sidebar Logic ==================== //
/**
 * Populates categories widget
 */
function populateCategories() {
    const categories = [...new Set(blogPosts.map(post => post.category))];

    elements.categoriesList.innerHTML = '<li><a href="#" class="category-link" data-category="all">All Categories <span class="category-count">' + blogPosts.length + '</span></a></li>';

    categories.forEach(category => {
        const count = blogPosts.filter(post => post.category === category).length;
        const li = document.createElement('li');
        li.innerHTML = `<a href="#" class="category-link" data-category="${category}">${category} <span class="category-count">${count}</span></a>`;
        elements.categoriesList.appendChild(li);
    });

    // Add category click handlers
    document.querySelectorAll('.category-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            state.currentCategory = link.dataset.category;
            state.currentPage = 1;
            updateFilteredPosts();
            renderBlogCards();
        });
    });
}

/**
 * Populates recent posts widget
 */
function populateRecentPosts() {
    const recent = [...blogPosts].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);

    elements.recentPosts.innerHTML = '';
    recent.forEach(post => {
        const li = document.createElement('li');
        li.innerHTML = `
            <a href="#" class="recent-post-link">${escapeHtml(post.title)}</a>
            <div class="recent-post-date">${formatDate(post.date)}</div>
        `;
        li.querySelector('.recent-post-link').addEventListener('click', (e) => {
            e.preventDefault();
            openBlogModal(post);
        });
        elements.recentPosts.appendChild(li);
    });
}

// ==================== Dark Mode Logic ==================== //
/**
 * Toggles dark mode
 */
function toggleDarkMode() {
    state.darkMode = !state.darkMode;
    document.body.classList.toggle('dark-mode', state.darkMode);
    localStorage.setItem('darkMode', state.darkMode);

    // Update icon
    const icon = elements.darkModeToggle.querySelector('.mode-icon');
    icon.textContent = state.darkMode ? '☀️' : '🌙';
}

/**
 * Initializes dark mode from localStorage
 */
function initializeDarkMode() {
    if (state.darkMode) {
        document.body.classList.add('dark-mode');
        elements.darkModeToggle.querySelector('.mode-icon').textContent = '☀️';
    }
}

// ==================== Mobile Navigation Logic ==================== //
/**
 * Toggles mobile menu
 */
function toggleMobileMenu() {
    elements.navLinks.classList.toggle('active');
    elements.hamburger.classList.toggle('active');
}

/**
 * Closes mobile menu on link click
 */
function closeMobileMenu() {
    elements.navLinks.classList.remove('active');
    elements.hamburger.classList.remove('active');
}

// ==================== Scroll-to-Top Logic ==================== //
/**
 * Shows/hides scroll-to-top button based on scroll position
 */
function updateScrollToTop() {
    if (window.scrollY > 300) {
        elements.scrollToTop.classList.remove('hidden');
    } else {
        elements.scrollToTop.classList.add('hidden');
    }
}

/**
 * Scrolls page to top smoothly
 */
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== Navigation Link Highlighting ==================== //
/**
 * Updates active nav link based on scroll position
 */
function updateNavLinks() {
    const scrollPosition = window.scrollY + 100;
    const sections = document.querySelectorAll('section[id], div[id]');

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });

    sections.forEach(section => {
        if (section.offsetTop <= scrollPosition && section.offsetTop + section.offsetHeight > scrollPosition) {
            const link = document.querySelector(`a[href="#${section.id}"]`);
            if (link) {
                link.classList.add('active');
            }
        }
    });
}

// ==================== Form Event Listeners ==================== //
/**
 * Handles contact form submission
 */
function handleContactSubmit(e) {
    e.preventDefault();
    alert('Thank you for your message! We\'ll get back to you soon.');
    elements.contactForm.reset();
}

/**
 * Handles subscribe form submission
 */
function handleSubscribeSubmit(e) {
    e.preventDefault();
    const email = e.target.querySelector('.subscribe-input').value;
    alert(`Great! You're subscribed with: ${email}`);
    e.target.reset();
}

// ==================== Event Listeners Setup ==================== //
/**
 * Sets up all event listeners for the application
 */
function setupEventListeners() {
    // Search input
    elements.searchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        updateFilteredPosts();
        renderBlogCards();
    });

    // Category filter
    elements.categoryFilter.addEventListener('change', (e) => {
        state.currentCategory = e.target.value;
        updateFilteredPosts();
        renderBlogCards();
    });

    // Sort filter
    elements.sortFilter.addEventListener('change', (e) => {
        state.currentSort = e.target.value;
        updateFilteredPosts();
        renderBlogCards();
    });

    // Load more button
    elements.loadMoreBtn.addEventListener('click', () => {
        state.currentPage++;
        renderBlogCards();
        // Scroll to new posts
        setTimeout(() => {
            document.querySelector('.blog-grid').scrollIntoView({ behavior: 'smooth' });
        }, 100);
    });

    // Modal close button
    elements.modalClose.addEventListener('click', closeBlogModal);

    // Modal background click
    elements.modal.addEventListener('click', (e) => {
        if (e.target === elements.modal) {
            closeBlogModal();
        }
    });

    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !elements.modal.classList.contains('hidden')) {
            closeBlogModal();
        }
    });

    // Dark mode toggle
    elements.darkModeToggle.addEventListener('click', toggleDarkMode);

    // Scroll-to-top button
    elements.scrollToTop.addEventListener('click', scrollToTop);
    window.addEventListener('scroll', updateScrollToTop);
    window.addEventListener('scroll', updateNavLinks);

    // Mobile navigation
    elements.hamburger.addEventListener('click', toggleMobileMenu);
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // Forms
    elements.contactForm.addEventListener('submit', handleContactSubmit);
    elements.subscribeForm.addEventListener('submit', handleSubscribeSubmit);
}

// ==================== Initialization ==================== //
/**
 * Initializes the application on page load
 */
function init() {
    // Initialize dark mode
    initializeDarkMode();

    // Update filtered posts
    updateFilteredPosts();

    // Render initial content
    renderBlogCards();
    populateCategories();
    populateRecentPosts();

    // Setup event listeners
    setupEventListeners();

    // Update nav links on load
    updateNavLinks();

    console.log('Blog website initialized successfully!');
}

// Start application when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
