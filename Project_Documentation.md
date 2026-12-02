# Madhurima Mindscape - Project Documentation

**Technical documentation covering the architecture, technologies, features, and development workflow of Madhurima Mindscape.**

## Introduction

Madhurima Mindscape is a Jekyll-powered personal blogging platform for publishing and organizing articles on personal reflections, technology, project experiences, poetry, and creative photography.

The website uses Jekyll's static site generation capabilities along with reusable Liquid templates, structured YAML data, responsive frontend design, and JavaScript for interactive features.

This document explains the technologies used in the project, its main features, Jekyll architecture, directory structure, and website generation process. It also covers local development, content management, and the steps involved in adding new blog posts.

## Documentation Overview

This document is intended as a technical reference for anyone who wants to understand, maintain, or extend Madhurima Mindscape.

It covers:

- **Technology Stack:** Languages, frameworks, tools, and browser APIs used in the project.
- **Features and Functionalities:** How the website's interactive and content-related features work.
- **Jekyll Architecture:** The role of layouts, includes, structured data, and content files.
- **Project Structure:** How directories, files, stylesheets, and scripts are organized.
- **Website Workflow:** How Jekyll processes the source files and generates the website.
- **Local Development:** Required tools, installation, and instructions for running the website locally.
- **Content Management:** How to create and publish new blog posts.
- **Contribution Guidelines:** Steps for suggesting changes and contributing to the project.

---

## Table of Contents

- [About the Project](#about-the-project)
- [Technology Stack](#technology-stack)
- [Bootstrap 4 to Bootstrap 5 Migration](#bootstrap-4-to-bootstrap-5-migration)
- [Features and Functionalities](#features-and-functionalities)
- [Blog Categories](#blog-categories)
- [Blog Reading Experience](#blog-reading-experience)
- [Blog Discovery and Management Tools](#blog-discovery-and-management-tools)
- [SEO and Website Optimization](#seo-and-website-optimization)
- [Jekyll Architecture](#jekyll-architecture)
- [Project Directory Structure](#project-directory-structure)
- [How the Website Works](#how-the-website-works)
- [Getting Started](#getting-started)
- [Running Locally](#running-locally)
- [Adding a New Blog Post](#adding-a-new-blog-post)
- [Contributing](#contributing)
- [Connect With Me](#connect-with-me)

---

## About the Project

Madhurima Mindscape is a personal space for documenting experiences, sharing technical knowledge, exploring creative interests, and learning through writing.

The website is built with Jekyll, a static site generator that converts content, data files, and reusable templates into a complete static website.

Moving the project to Jekyll helped organize its code and content more clearly. Blog posts, metadata, reusable components, layouts, stylesheets, and JavaScript functionality are maintained separately.

The website includes:

- Personal stories and reflections.
- Technical articles and tutorials.
- Project development experiences.
- Poetry and creative writing.
- Photography and visual content.
- Interactive features for reading and engaging with articles.
- Tools for discovering and bookmarking posts.
- Blog insights and reusable content templates.

---

## Technology Stack

Madhurima Mindscape uses Jekyll for static site generation and frontend technologies for its design and interactive features.

| Technology         | Version / Reference    | Purpose                                                                                                        |
| ------------------ | ---------------------- | -------------------------------------------------------------------------------------------------------------- |
| **Jekyll**         | Latest Stable          | Static site generation and blog management                                                                     |
| **Ruby**           | Environment Dependent  | Jekyll runtime and dependency environment                                                                      |
| **Liquid**         | Jekyll-integrated      | Templates, loops, conditions, and data rendering                                                               |
| **HTML5**          | HTML Living Standard   | Website structure and content                                                                                  |
| **CSS3**           | CSS3                   | Styling, responsive layouts, and visual design                                                                 |
| **JavaScript**     | ECMAScript             | Interactive components and client-side functionality                                                           |
| **YAML**           | YAML 1.2               | Website configuration, structured metadata, and SEO data                                                       |
| **Bootstrap**      | 5.3.9                  | Responsive layouts and interface components                                                                    |
| **Font Awesome**   | 7.3.1                  | Icons used in navigation and blog sections                                                                     |
| **jQuery**         | 4.0.0                  | JavaScript utilities for legacy and custom scripts                                                             |
| **Translate.js**   | Latest Available (CDN) | Full-page website translation into supported languages. [GitHub Repository](https://github.com/xnx3/translate) |
| **LocalStorage**   | Web Storage API        | Storing saved articles in the browser                                                                          |
| **Web Share API**  | Browser API            | Native content sharing where supported                                                                         |
| **Clipboard API**  | Browser API            | Copying blog links                                                                                             |
| **Web Speech API** | Browser API            | Browser-based multilingual Read Aloud functionality                                                            |
| **XML**            | XML 1.0                | RSS feed generation                                                                                            |
| **Git & GitHub**   | Latest Stable          | Version control and repository management                                                                      |
| **GitHub Pages**   | Managed Platform       | Website hosting and deployment                                                                                 |
| **Shepherd.js**  | v16                                   | Creates interactive, step-by-step guided website tours      |           

---

## Bootstrap 4 to Bootstrap 5 Migration

The website migration from **Bootstrap 4.6.1 to Bootstrap 5.3.9** and **Font Awesome 5.15.4 to 7.3.1** has been completed. The updates modernize the website's framework, styling, scripts, and carousel functionality while preserving its existing design, responsive layout, SEO structure, and overall user experience.

### **1. `index.html` and `blog.html` Layouts**

- Updated Bootstrap CSS and JavaScript imports to version 5.3.9.
- Upgraded Font Awesome to version 7.3.1.
- Reorganized stylesheet and JavaScript imports to support the updated framework.
- Replaced the separate Popper.js dependency with the Bootstrap bundle, which includes Popper.js 2.
- Retained the required jQuery dependency for legacy or custom scripts where applicable.
- Preserved the existing SEO metadata structure and page-specific content configuration.

### **2. `404.html` Layout**

- Updated Bootstrap and Font Awesome imports to their new versions.
- Retained the shared stylesheets and JavaScript functionality.
- Integrated the dedicated `404.css` stylesheet to preserve the error page's appearance.
- Maintained the existing SEO metadata and layout structure.

### **3. `slider-carousel.html` and `slider-carousel.css`**

- Updated the carousel HTML markup to follow Bootstrap 5 conventions.
- Replaced Bootstrap 4 carousel attributes with their Bootstrap 5 equivalents, including `data-bs-target`, `data-bs-slide`, and `data-bs-slide-to`.
- Updated carousel indicators from the older list-based structure to Bootstrap 5 button-based indicators.
- Revised the CSS to maintain the original margins, padding, spacing, and visual presentation across desktop, tablet, and mobile screen sizes.
- Preserved responsive styling, indicator appearance, hover and focus states, and reduced-motion support.

### **4. `slider-carousel.js`**

- Updated the carousel height-synchronization logic to work reliably with the migrated layout.
- Added safeguards to prevent zero or invalid hero-section heights from being applied to carousel slides.
- Improved height synchronization during initial page loading, window resizing, and dynamic content changes using `ResizeObserver`.
- Added error handling to make the script more robust and maintain consistent carousel slide dimensions.

### **5. Overall Migration Outcome**

- Modernized the website's frontend dependencies and Bootstrap implementation.
- Removed the need for a separate Popper.js import.
- Updated carousel markup, styling, and JavaScript for Bootstrap 5 compatibility.
- Preserved the existing visual identity, responsive behavior, page layouts, and SEO organization.
- Improved maintainability and reliability while keeping the website's original user experience intact.

**The migration is now complete**, with the main layouts, shared dependencies, error page, and special features carousel updated to work with the new framework.

---

### Development and Browser Technologies

Several browser-native APIs are used to provide interactive features without requiring a dedicated backend for each one.

These include:

- LocalStorage for saving articles in the browser.
- Web Share API for native sharing on supported devices and browsers.
- Clipboard API for copying article links.
- Speech synthesis for reading blog content aloud.
- CSS media queries and theme-aware styles for responsive presentation.

---

## Features and Functionalities

### 1. Responsive Website Design

- Adapts the interface to desktop, tablet, and mobile screen sizes.
- Uses flexible layouts to present content across different devices.
- Adjusts visual elements according to the active theme.
- Maintains consistent styling across website sections.

### 2. Multiple Website Themes

- Offers multiple themes to suit different visual preferences.
- Updates colors across website elements when the theme changes.
- Applies theme-aware styling to headings, icons, and hero sections.
- Keeps interactive components consistent with the selected theme.

### 3. Interactive Icon-Based Hero Section

- Displays Font Awesome icons linked to individual blog posts.
- Allows visitors to open the corresponding articles directly.
- Includes an interactive slider/carousel.
- Changes icon colors according to the active website theme and heading colors.
- Provides another way to browse and discover articles.

### 4. Reusable Blog Templates

- Uses a shared Jekyll layout for individual blog posts.
- Maintains a consistent structure and appearance across articles.
- Includes reusable components for post actions.
- Supports structured categories, tags, and metadata.
- Keeps common presentation logic in shared files rather than repeating it in every post.

### 5. Interactive Blog Post Actions

Each blog post uses a shared set of components for bookmarking, commenting, and sharing.

**Save Articles**

- Save and unsave individual blog posts.
- Store saved article information using browser LocalStorage.
- Keep saved articles available across browser sessions.
- View bookmarked posts on the Saved Articles page.

**Comment on Articles**

- Provides an interactive comment form.
- Offers predefined comment options.
- Allows visitors to enter custom comments.
- Supports email-based comment submission.

**Share Articles**

- Uses the native Web Share API where supported.
- Allows article URLs to be copied through the Clipboard API.
- Provides fallback sharing options when native sharing is unavailable.
- Displays status messages to indicate the result of an action.

### 6. Reading Time Estimation

- Shows an estimated reading time for individual blog posts.
- Displays the estimate through the reusable post-actions component.
- Gives readers an idea of how long an article may take to read.

### 7. Read Aloud Functionality

- Provides an option to listen to blog posts.
- Uses the browser's speech synthesis capabilities.
- Offers an alternative way to consume written content.

### 8. Explore the Blog

The Explore the Blog page provides a central place to browse published articles.

- Displays article preview images.
- Shows titles and descriptions.
- Links directly to individual blog posts.
- Organizes articles so visitors can browse available content more easily.

### 9. Saved Articles

The Saved Articles page brings together posts bookmarked by the reader.

- Displays previously saved articles.
- Retrieves saved information from LocalStorage.
- Allows readers to remove saved articles.
- Provides direct access to bookmarked content.
- - Sorted from new to old based on date saved.

### 10. Blog Insights Dashboard

The Blog Insights Dashboard presents an overview of the blog's content and metadata.

- Retrieves article information from structured Jekyll data.
- Displays blog categories and tags.
- Uses article permalinks to associate metadata with individual posts.
- Organizes content information for browsing and reference.
- Provides a central overview of the published blog collection.

### 11. Blog Template

The Blog Template page provides a reusable structure for creating future blog posts.

- Offers a predefined layout for drafting new articles.
- Includes structured sections, tags, and categories.
- Maintains template-specific values and metadata.
- Provides a consistent starting point for creating blog content.

### 12. Notice Board

The Notice Board provides a centralized space for viewing the latest updates across Madhurima Mindscape, including newly published blog articles and recently introduced website features.

- Displays the latest published blog articles and their descriptions.
- Highlights newly introduced website features and enhancements.
- Organizes updates chronologically by date, with the newest updates appearing first.
- Separates blog publications from feature announcements for easy navigation.
- Includes relevant icons, titles, descriptions, and links to access each update.
- Maintains a history of previous announcements, allowing visitors to explore past updates.
- Automatically displays available updates using dynamically generated notice cards.

### 13. Custom 404 Error Page

- Displays a dedicated page when a requested URL cannot be found.
- Uses a responsive design.
- Provides navigation back to the website and keeps the error page consistent with the rest of the site.

### 14. Automatic Table of Contents (TOC) and Floating Back to Top Button

- Automatically generates a Table of Contents (TOC) from blog post headings.
- Displays a glossy TOC card with curved corners, attractive styling, and hover effects.
- Provides smooth navigation to the corresponding sections when TOC links are clicked.
- Uses a responsive layout for desktop, tablet, and mobile devices.
- Includes keyboard-focus and accessibility enhancements for TOC navigation links.
- Displays a floating Back to Top button fixed in the bottom-right corner of the screen.
- Keeps the Back to Top button in a consistent position while scrolling.
- Provides smooth scrolling to the top of the page when clicked.
- Supports accessible reduced-motion preferences.

### 15. Full-Page Website Translation and Multilingual Read Aloud

- Integrates the **Translate.js** library to provide multilingual translation functionality across the website.
- Allows visitors to translate the entire webpage into **73 supported languages**.
- Supports major international and regional languages, including English, French, German, Spanish, Russian, Hindi, Marathi, Bengali, Japanese, Chinese, Arabic, Portuguese, and many more.
- Provides multilingual text-to-speech functionality through the Read Aloud feature.
- Implements language-specific voice selection and matching for more accurate pronunciation.
- Uses sequential voice retry handling when speech synthesis fails.
- Remembers successfully completed speech voices and prioritizes them for subsequent utterances.
- Includes timeout handling for unresponsive speech voices.
- Automatically falls back to English when voices for the selected language fail.
- Supports translated spoken instructions across supported languages.
- Prevents website translation scripts from modifying Read Aloud status messages.
- Improves speech error handling and session management for reliable playback.
- Highlights words during speech playback and automatically scrolls to keep the highlighted text visible.
- Supports pause, resume, and dynamic language switching during playback.
- Calculates and displays the estimated reading time.

**Translation Library:** Translate.js  
**Script Source:** https://res.zvo.cn/translate/translate.js

### **16. Automated YAML Image Extraction and Dynamic Picture Gallery**

- Introduces a Python automation script to recursively scan the `_data` directory and all its subdirectories for YAML files (`.yml` and `.yaml`).
- Extracts image URLs from YAML metadata to automatically populate the Picture Gallery.
- Generates blog permalinks using only the corresponding YAML filenames, excluding parent directories and file extensions.
- Ensures generated permalinks do not contain trailing slashes.
- Detects and removes duplicate image URLs before generating the output JSON.
- Sorts extracted gallery entries by publication date in descending order, displaying the newest images first.
- Uses the `date` field exclusively for sorting without including it in the generated JSON.
- Validates YAML content and skips files without valid image URLs.
- Handles YAML parsing and file-reading errors without interrupting the entire extraction process.
- Automatically creates the output directory if it does not exist.
- Generates a structured JSON file containing only `image` and `permalink` fields.
- Integrates the generated JSON with the Jekyll-based Picture Gallery for dynamically displaying clickable image thumbnails.
- Eliminates the need to manually maintain gallery image entries whenever new blog posts are added.

**Automation Script:** Extract_YML_Images_Link.py

**Script Source:** [GitHub - Extract_YML_Images_Link.py](https://raw.githubusercontent.com/madhurimarawat/Madhurima-Mindscape/main/Extract_YML_Images_Link.py)

**Output File:** `_data/json/images_preview_links.json`

**Requirement:** PyYAML (`pip install PyYAML`)

### **17. Dynamic Related Stories Recommendations**

- Introduces a Related Stories section at the end of every blog post using the `_layouts/blog.html` layout.
- Automatically searches all published blog posts across every category to identify relevant articles.
- Matches posts based on shared tags, allowing recommendations across different categories.
- Excludes the currently displayed blog post from the recommendations.
- Displays a maximum of three related articles for each blog post.
- Shows each recommended article's publication date, title, content preview, and category.
- Extracts the actual article content for previews while removing HTML markup and normalizing whitespace.
- Includes direct links to read recommended articles and an Explore All Articles link to browse the complete blog collection.
- Displays a friendly fallback message when no matching articles are available.
- Reuses the existing responsive story card styling for a consistent design across the website.
- Dynamically generates recommendations through Jekyll Liquid without requiring manually maintained related-post entries.

**Implementation File:** `_layouts/blog.html`
**Feature:** Automated, tag-based related article recommendations.

### **18. Shepherd.js Guided Website Tour**

- Introduces an interactive, step-by-step guided tour of Madhurima Mindscape using Shepherd.js v16.
- Adds a floating **Tour** button with a Font Awesome route icon to allow visitors to launch the tour whenever they wish.
- Welcomes visitors by introducing the website header, identity, and purpose.
- Explains the theme selector and its available themes, including Default, Sunset Vibes, Ocean Breeze, Lavender Dream, and Mysterious Night.
- Introduces the main navigation links, including Home, Saved Articles, and Blogs.
- Presents the Special Features Carousel and explains its navigation arrows, indicators, and highlighted website features.
- Introduces the 12 clickable blog category icons and explains how each icon provides direct access to its corresponding category.
- Guides visitors through the carousel's Explore the Blog, Notice Board, Saved Articles, and Blog Insights slides.
- Introduces the main website sections, including Introduction, Blog Tools, Personal Insights, Tech Insights, Tech Tutorials, Project Diaries, Poem Perspectives, Literature Lore, and Creative Clicks.
- Highlights relevant website elements using Shepherd.js attachment targets and a modal overlay.
- Provides Back, Next, and Finish navigation buttons, along with a close button to exit the tour.
- Automatically scrolls highlighted elements into view using smooth scrolling.
- Pauses the Bootstrap carousel when the guided tour starts to prevent automatic slide changes.
- Resumes carousel cycling when the tour is completed or cancelled.
- Initializes the tour after the DOM has loaded to ensure all required HTML elements are available.
- Uses ES module imports to load Shepherd.js v16 directly from jsDelivr without requiring a separate classic JavaScript import.
- Applies custom styling through the existing Shepherd CSS customizations to maintain consistency with the website's theme and design.

**Implementation Files:** `_layouts/index.html`, `js/website-tour.js`, `_includes/components/slider-carousel.html` and `_includes/components/header.html` stylesheet.

**Feature:** Interactive, Shepherd.js-powered guided website tour.

---

## Blog Categories

Articles on Madhurima Mindscape are organized into the following categories:

| Category                       | Description                                                                                                   |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| **Introduction**               | Personal introduction, background, and an overview of the blog                                                |
| **Personal Insights**          | Reflections, personal experiences, life lessons, and practical wisdom                                         |
| **Tech Insights**              | Technology-related ideas, developer perspectives, digital creativity, and reflections on programming          |
| **Tech Tutorials & Resources** | Practical technology tutorials, development guides, GitHub tips, Jekyll resources, and technical walkthroughs |
| **Project Diaries**            | Development experiences, project journeys, and behind-the-scenes documentation                                |
| **Creative Clicks**            | Photography, visual storytelling, and creative exploration through images                                     |
| **Poem Perspectives**          | Poetry, poetic interpretations, literary analysis, and creative perspectives                                  |
| **Literature Lore**            | Exploration and analysis of novels, plays, literary works, their themes, characters, and underlying ideas     |

Each article is stored in its corresponding category directory inside Jekyll's `_posts` directory.

---

## Blog Reading Experience

The individual blog layout provides a consistent structure for reading articles. Shared post-action components add features that readers can use while viewing a post.

These include:

- Estimated reading time.
- Read-aloud functionality.
- Comment submission.
- Article bookmarking.
- Link sharing.
- Structured article metadata.

The features are integrated into blog posts through reusable Jekyll includes, so their implementation does not need to be repeated for every article.

---

## Blog Discovery and Management Tools

Alongside published articles, the project includes separate pages for browsing and managing blog content.

| Tool                 | Functionality                                                                                                      |
| -------------------- | ------------------------------------------------------------------------------------------------------------------ |
| **Explore the Blog** | Browse articles through preview images, titles, and descriptions                                                   |
| **Saved Articles**   | View and manage bookmarked blog posts                                                                              |
| **Blog Insights**    | Explore article categories, tags, and associated metadata                                                          |
| **Blog Templates**   | Access reusable content templates with structured metadata                                                         |
| **Notice Board**     | Stay updated with the latest blog announcements, newly introduced features, and website updates                    |
| **Picture Gallery**  | Explore preview images from blog posts, with clickable thumbnails linking directly to their corresponding articles |

These tools are maintained separately from published articles in the `blog-tools` directory.

---

## SEO and Website Optimization

The project includes several features that help organize page metadata and make content easier for search engines to discover.

### SEO Features

- Individual YAML metadata files for blog posts.
- Structured article metadata.
- Category and tag information.
- Permalink-based association between articles and their metadata.
- XML sitemap.
- RSS feed for content updates.
- `robots.txt` for search engine crawling guidance.
- Custom 404 error page.

### Structured SEO Data

Each blog post has a corresponding YAML file inside `_data`, organized by category.

Keeping SEO metadata separate from article content makes it easier to update and maintain without changing the actual post files.

### RSS Feed

The website provides an RSS feed so readers can follow newly published content.

A link to the feed is also available in the website footer.

### Sitemap

The project includes a sitemap to help search engines discover website pages and published articles.

---

## Jekyll Architecture

Jekyll provides the structure used to manage content and generate the website. The project separates articles, data, layouts, reusable components, and frontend assets into different directories.

| Directory           | Responsibility                                      |
| ------------------- | --------------------------------------------------- |
| `_posts`            | Published blog articles organized by category       |
| `_data`             | Structured YAML metadata and website data           |
| `_layouts`          | Reusable page layouts                               |
| `_includes`         | Reusable HTML components and section imports        |
| `blog-tools`        | Standalone blog tools and utilities                 |
| `css`               | Stylesheets for individual sections and components  |
| `js`                | JavaScript functionality and interactions           |
| `images`            | Blog illustrations, photographs, and website assets |
| `website_snapshots` | Screenshots and animated website previews           |

### 1. Content Management with `_posts`

All published articles are stored inside Jekyll's `_posts` directory.

Articles are grouped into category-based subdirectories. Each post follows Jekyll's filename convention and uses front matter to define its layout, title, date, categories, tags, and other metadata.

### 2. Structured Data with `_data`

The `_data` directory contains YAML files used to store structured website and article information.

It includes:

- Category-wise SEO metadata.
- Blog insights data.
- Blog template information.
- Saved Articles page data.
- Homepage configuration data.
- Custom 404 page data.

Each published article has a corresponding YAML metadata file, organized using the same category and filename convention.

### 3. Reusable Layouts with `_layouts`

The `_layouts` directory contains the page layouts used across the website.

| Layout                  | Purpose                                 |
| ----------------------- | --------------------------------------- |
| `blog.html`             | Common layout for individual blog posts |
| `explore-the-blog.html` | Layout for the Explore the Blog page    |
| `blog-insights.html`    | Layout for the Blog Insights dashboard  |
| `index.html`            | Homepage layout                         |
| `404.html`              | Custom error page layout                |

### 4. Reusable Components with `_includes`

The `_includes` directory is divided into `components` and `imports`.

**Components**

These files contain interface elements that are reused across the website:

- `header.html` - Website navigation header.
- `footer.html` - Footer with navigation and social links.
- `icon-hero-section.html` - Icon-based hero section.
- `post-actions.html` - Reusable article actions.
- `slider-carousel.html` - Interactive slider and carousel component.

**Imports**

These files contain the HTML sections used to build individual pages:

- `404.html`
- `blog-insights.html`
- `blog.html`
- `explore-the-blog.html`
- `index.html`
- `saved-articles.html`

### 5. Separate Blog Tools

The `blog-tools` directory contains standalone utilities that are maintained separately from published articles.

It currently contains:

- Saved Articles.
- Blog Insights.
- Blog Template.

This keeps `_posts` focused on published blog content.

### 6. Modular Frontend Assets

The CSS and JavaScript files are grouped by website section and functionality.

**CSS**

- `404.css`
- `blog-insights.css`
- `contents.css`
- `explore.css`
- `icon-hero-section.css`
- `index.css`
- `post-actions.css`
- `saved-articles.css`
- `slider-carousel.css`
- `themes.css`

**JavaScript**

- `blog-insights.js`
- `explore.js`
- `index.js`
- `post-actions.js`
- `saved-articles.js`
- `slider-carousel.js`

Keeping these assets in separate files makes it easier to locate and update the code for a particular feature.

---

## Project Directory Structure

The following tree shows how the main directories and files in Madhurima Mindscape are organized.

```text
Madhurima-Mindscape/
│
├── _data/
│   ├── 404/
│   │   └── 404.yml
│   │
│   ├── creative-clicks/
│   │   └── floral-photography.yml
│   │
│   ├── introduction/
│   │   ├── about-me.yml
│   │   ├── explore-the-blog.yml
│   │   └── introduction.yml
│   │
│   ├── personal-insights/
│   │   ├── 2024-reflections.yml
│   │   ├── 2025-reflections.yml
│   │   └── practical-wisdom.yml
│   │
│   ├── poem-perspectives/
│   │   └── the-solitary-reaper.yml
│   │
│   ├── project-diaries/
│   │   └── library-management.yml
│   │
│   ├── tech-insights/
│   │   ├── data-stories.yml
│   │   ├── github-anniversary-month.yml
│   │   └── github-helpful-tips.yml
│   │
│   ├── blog-insights.yml
│   ├── blog-template.yml
│   ├── index.yml
│   └── saved-articles.yml
│
├── _includes/
│   ├── components/
│   │   ├── footer.html
│   │   ├── header.html
│   │   ├── icon-hero-section.html
│   │   ├── post-actions.html
│   │   └── slider-carousel.html
│   │
│   └── imports/
│       ├── 404.html
│       ├── blog-insights.html
│       ├── blog.html
│       ├── explore-the-blog.html
│       ├── index.html
│       └── saved-articles.html
│
├── _layouts/
│   ├── 404.html
│   ├── blog-insights.html
│   ├── blog.html
│   ├── explore-the-blog.html
│   └── index.html
│
├── _posts/
│   ├── creative-clicks/
│   │   └── 2024-12-18-floral-photography.html
│   │
│   ├── introduction/
│   │   ├── 2024-12-18-about-me.html
│   │   ├── 2024-12-19-introduction.html
│   │   └── 2026-10-30-explore-the-blog.html
│   │
│   ├── personal-insights/
│   │   ├── 2024-12-18-practical-wisdom.html
│   │   ├── 2024-12-31-2024-reflections.html
│   │   └── 2025-12-31-2025-reflections.html
│   │
│   ├── poem-perspectives/
│   │   ├── poems/
│   │   │   └── NCERT-Class-9-English-Poetry-Textbook-Unit-8-The-Solitary-Reaper.pdf
│   │   └── 2024-12-18-the-solitary-reaper.html
│   │
│   ├── project-diaries/
│   │   └── 2024-12-17-library-management.html
│   │
│   └── tech-insights/
│       ├── 2024-12-19-data-stories.html
│       ├── 2026-05-12-github-anniversary-month.html
│       └── 2026-10-24-github-helpful-tips.html
│
├── blog-tools/
│   ├── 2026-10-29-saved-articles.html
│   ├── 2026-11-01-blog-insights.html
│   └── 2026-11-01-blog-template.html
│
├── css/
│   ├── 404.css
│   ├── blog-insights.css
│   ├── contents.css
│   ├── explore.css
│   ├── icon-hero-section.css
│   ├── index.css
│   ├── post-actions.css
│   ├── saved-articles.css
│   ├── slider-carousel.css
│   └── themes.css
│
├── images/
│   ├── data-stories/
│   │   ├── Big_Data_Illustration.png
│   │   └── Big_Data_Illustration.webp
│   │
│   ├── github-anniversary-month/
│   │   ├── github-first-commit.png
│   │   └── logo_image.png
│   │
│   ├── the-solitary-reaper/
│   │   ├── Illustration_1.webp
│   │   └── Illustration_2.webp
│   │
│   └── Logo.png
│
├── js/
│   ├── blog-insights.js
│   ├── explore.js
│   ├── index.js
│   ├── post-actions.js
│   ├── saved-articles.js
│   └── slider-carousel.js
│
├── website_snapshots/
│   ├── website_1.png
│   ├── website_2.png
│   ├── website_3.png
│   ├── website_4.png
│   ├── website_5.png
│   ├── website_6.png
│   ├── website_7.png
│   ├── website_8.png
│   ├── Website_Themes.gif
│   └── Website_Working.gif
│
├── 404.html
├── _config.yml
├── Gemfile
├── Gemfile.lock
├── index.html
├── jekyll-localhost-setup.md
├── jekyll-localhost-setup.pdf
├── jekyll_link_cleaner_add_front_matter.py
├── LICENSE
├── localhost-setup.md
├── localhost-setup.pdf
├── README.md
└── robots.txt
```

---

## How the Website Works

Madhurima Mindscape uses Jekyll to process blog content, structured data, and reusable templates before generating the static website.

The general workflow is:

1. Blog articles are stored inside `_posts`.
2. Corresponding metadata is maintained in `_data` using YAML files.
3. Jekyll processes the content and data through Liquid templates.
4. Layouts and includes define the structure of the generated pages.
5. CSS and JavaScript handle the website's styling and interactive features.
6. Jekyll generates the static website inside the `_site` directory.
7. The generated website is deployed through GitHub Pages.

### Architecture Overview

```text
       Blog Articles
          (_posts)
              |
              v
       Structured Data
          (_data)
              |
              v
        Jekyll + Liquid
              |
        +-----+-----+
        |           |
        v           v
     Layouts     Includes
   (_layouts)  (_includes)
        |           |
        +-----+-----+
              |
              v
        Generated HTML
              |
        +-----+-----+
        |           |
        v           v
       CSS       JavaScript
        |           |
        +-----+-----+
              |
              v
        Complete Website
              |
              v
         GitHub Pages
```

---

## Getting Started

To run Madhurima Mindscape locally, make sure the following tools are installed:

- Git
- Ruby
- RubyGems
- Bundler
- Jekyll

### Prerequisites

Check that Ruby, RubyGems, and Bundler are available:

```bash
ruby --version
gem --version
bundle --version
```

### Clone the Repository

Clone the project from GitHub:

```bash
git clone https://github.com/madhurimarawat/Madhurima-Mindscape.git
```

Move into the project directory:

```bash
cd Madhurima-Mindscape
```

### Install Dependencies

Install the Ruby gems required by the project:

```bash
bundle install
```

---

## Running Locally

Start the Jekyll development server with:

```bash
bundle exec jekyll serve
```

Open the following address in your browser:

```text
http://127.0.0.1:4000/Madhurima-Mindscape/
```

Jekyll rebuilds the website when supported source files are changed.

To generate the website without starting the development server, run:

```bash
bundle exec jekyll build
```

The generated website files will be available in:

```text
_site/
```

### Local Development Documentation

For more detailed setup instructions, refer to:

- [Jekyll Localhost Setup (Markdown)](jekyll-localhost-setup.md)

---

## Adding a New Blog Post

New articles are added to Jekyll's `_posts` directory and organized under the appropriate category.

### Step 1: Create a Blog Post

Create a new HTML file inside the relevant category directory.

For example:

```text
_posts/
└── tech-insights/
    └── 2026-11-05-my-new-article.html
```

### Step 2: Add Front Matter

Add Jekyll front matter at the beginning of the file.

```yaml
---
layout: blog
title: "My New Article"
date: 2026-11-05
categories:
  - tech-insights
tags:
  - technology
  - learning
permalink: /my-new-article
seo: /tech-insight/my-new-article
---
```

### Step 3: Add Article Content

Write the article using HTML and the content structure supported by the existing blog layout.

### Step 4: Add Corresponding SEO Data

Create a matching YAML file in the corresponding category directory inside `_data`.

For example:

```text
_data/
└── tech-insights/
    └── my-new-article.yml
```

Follow the metadata structure used by the existing blog entries.

### Step 5: Update Content Discovery Data

After adding the article and its metadata, update the following three files so the new post appears in the relevant sections of the website.

**1. `_includes/components/icon-hero-section.html`**

Add a new icon entry inside the `icon-hero-grid` container. Follow the existing `icon-hero-item` structure and use an appropriate Font Awesome icon.

Example:

```html
<a target="_blank" rel="noopener noreferrer" href="{{ site.baseurl }}/article-url" class="icon-hero-item"
   aria-label="Article Title" title="Article Title">
    <i class="fas fa-icon-name"></i>
</a>
```

2. `index.html`

Add a new `path-item` link under the corresponding category in the homepage's blog discovery section.

For example, if the new article belongs to Tech Insights, add its link under the existing Tech Insights section in `index.html`.

3. `explore-the-blog.html`

Automatically fetches and displays blog categories and article links from `index.html`, requiring no manual updates.

### Step 6: Test Locally

Start the local development server:

```bash
bundle exec jekyll serve
```

Check that the new article appears in the correct sections. Also verify its metadata, navigation links, and interactive post actions before deploying the changes.

---

## Contributing

Suggestions, bug reports, and improvements are welcome!

If you would like to contribute:

1. Fork the repository.
2. Create a new feature branch.
3. Make your changes.
4. Test the changes locally.
5. Submit a pull request.

You can also report issues or share ideas through:

- [GitHub Issues](https://github.com/madhurimarawat/Madhurima-Mindscape/issues)
- [Pull Requests](https://github.com/madhurimarawat/Madhurima-Mindscape/pulls)
- [GitHub Discussions](https://github.com/madhurimarawat/Madhurima-Mindscape/discussions)

If you find the project useful or interesting, consider giving the repository a ⭐!

---

## Connect With Me

Thank you for taking the time to explore Madhurima Mindscape!

I enjoy learning, building projects, sharing experiences, and connecting with others who have similar interests.

Feel free to reach out:

<p align="center">
  <a href="https://www.linkedin.com/in/madhurima-rawat/">
    <img src="https://img.shields.io/badge/LinkedIn-Madhurima%20Rawat-blue?style=for-the-badge&logo=linkedin" alt="LinkedIn">
  </a>

  <a href="https://github.com/madhurimarawat">
    <img src="https://img.shields.io/badge/GitHub-Madhurima%20Rawat-black?style=for-the-badge&logo=github" alt="GitHub">
  </a>

  <a href="mailto:rawatmadhurima4@gmail.com">
    <img src="https://img.shields.io/badge/Email-Contact%20Me-red?style=for-the-badge&logo=gmail" alt="Email">
  </a>
</p>
