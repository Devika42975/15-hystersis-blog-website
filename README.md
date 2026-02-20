# TechBlog - Modern Responsive Blog Website

A fully-featured, modern blog website built with **HTML5**, **CSS3** (Flexbox + Grid), and **ES6 JavaScript**. This project demonstrates professional web development practices with clean, semantic code and a polished user experience.

## Features

### 1. **Layout & Navigation**
- ✅ Sticky navbar with logo and navigation links (Home, Blogs, Categories, About, Contact)
- ✅ Responsive hamburger menu for mobile devices
- ✅ Hero section with eye-catching title and call-to-action
- ✅ Smooth scroll behavior and navigation link highlighting

### 2. **Blog Display**
- ✅ Responsive blog grid with beautiful card design
- ✅ Blog cards featuring:
  - High-quality featured images
  - Category badges
  - Title, excerpt, author, and date
  - "Read More" button for detailed view
- ✅ Modal window for full blog content with rich formatting
- ✅ Support for headings, images, blockquotes, and code blocks

### 3. **Data & Filtering**
- ✅ 10 pre-loaded blog posts with sample content
- ✅ Stored in JavaScript array for immediate use
- ✅ **Dynamic search** - search blogs by title or content
- ✅ **Category filtering** - filter posts by categories
- ✅ **Sorting options** - sort by newest or oldest first
- ✅ **Pagination** - Load More button for progressive loading

### 4. **Sidebar Widgets**
- ✅ **Search Widget** - real-time search functionality
- ✅ **Categories Widget** - browse posts by category with post count
- ✅ **Recent Posts Widget** - quick access to latest blog posts
- ✅ **Subscribe Widget** - email subscription form

### 5. **User Experience**
- ✅ **Dark Mode Toggle** - switch between light and dark themes with localStorage persistence
- ✅ **Scroll-to-Top Button** - appears when scrolling down, helps quick navigation
- ✅ **Smooth Animations** - elegant transitions and hover effects
- ✅ **Mobile Responsive** - fully responsive design from mobile to desktop
- ✅ **Touch Friendly** - optimized for touch devices

### 6. **Additional Sections**
- ✅ **About Section** - information about the blog
- ✅ **Contact Section** - contact form for visitor inquiries
- ✅ **Footer** - social media links (Twitter, Facebook, LinkedIn, GitHub) and copyright info

### 7. **Code Quality**
- ✅ Semantic HTML5 structure
- ✅ Modular, readable ES6 JavaScript with comprehensive comments
- ✅ CSS3 with Flexbox and Grid layouts
- ✅ CSS custom properties (variables) for easy theming
- ✅ No external dependencies - pure vanilla JavaScript and CSS

## File Structure

```
blog-website/
├── index.html      # Semantic HTML structure
├── style.css       # Modern CSS with Flexbox/Grid and responsive design
├── script.js       # ES6 JavaScript with all functionality
└── README.md       # This file
```

## How to Use

### 1. **Open the Blog**
Simply open `index.html` in a modern web browser. The website works entirely in the browser without any server requirements.

```bash
# Using a local server (recommended for better performance)
# Python 3:
python -m http.server 8000

# Node.js with http-server:
npx http-server

# Then navigate to: http://localhost:8000
```

### 2. **Navigate the Blog**
- **Home**: Click the logo or "Home" link to return to the hero section
- **Blogs**: View all blog posts with filtering and sorting
- **Categories**: Filter posts by selecting from the filter dropdown
- **About**: Learn more about TechBlog
- **Contact**: Send a message or subscribe to the newsletter

### 3. **Features in Action**
- **Search**: Type in the search box to find blogs by title or content
- **Filter**: Use the category dropdown to show posts from specific categories
- **Sort**: Toggle between newest and oldest first
- **Load More**: Click "Load More Blogs" to load additional posts
- **Dark Mode**: Toggle the moon/sun icon to switch themes
- **Read More**: Click any blog card to view the full article
- **Subscribe**: Enter your email to subscribe (demo form)

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Customization

### Add New Blog Posts
Edit `script.js` and add new posts to the `blogPosts` array:

```javascript
const blogPosts = [
    {
        id: 11,
        title: 'Your Blog Title',
        content: `<h3>Content Here</h3><p>Your blog content...</p>`,
        author: 'Author Name',
        date: new Date('2026-02-20'),
        category: 'Category Name',
        excerpt: 'Short excerpt for card preview',
        image: 'https://images.unsplash.com/...'
    },
    // ... more posts
];
```

### Customize Colors
Edit CSS custom properties in `style.css`:

```css
:root {
    --accent-color: #2563eb;
    --bg-primary: #ffffff;
    --text-primary: #1a1a1a;
    /* Modify other colors as needed */
}
```

### Add Categories
Add new category options to the `<select id="category-filter">` in `index.html`:

```html
<option value="New Category">New Category</option>
```

## Features Explanation

### Pagination
The blog uses a smart pagination system showing 6 posts per page. Click "Load More Blogs" to load the next set without page refresh.

### Search & Filter
The search function checks blog titles, content, and excerpts in real-time. Filters and searches work together seamlessly.

### Dark Mode
Dark mode preference is saved to localStorage, so it persists across sessions.

### Responsive Design
- **Desktop**: Full layout with sidebar on the right
- **Tablet**: Single column, adjusted spacing
- **Mobile**: Hamburger menu, stacked layout, optimized images

## Performance Optimization

- Lightweight CSS with minimal animations
- Lazy-loading compatible (images use standard HTML img tag)
- Efficient DOM manipulation
- No external CDN dependencies
- Fast initial page load

## Future Enhancements

Potential additions for a production blog:
- Backend API integration with database
- User authentication and comments
- Markdown support for blog content
- Image upload and optimization
- Analytics integration
- Email newsletter system
- Social sharing buttons
- SEO optimization (meta tags, sitemap)

## License

This project is open source and available for personal and commercial use.

## Author

Created as a modern web development showcase project demonstrating HTML5, CSS3, and ES6 JavaScript best practices.

---

**Enjoy exploring TechBlog! 🚀**
