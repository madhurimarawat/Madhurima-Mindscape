
/*
*********************************************************************************************
* File: website-tour.js
* Author: Madhurima Rawat
* Date: December 02, 2026
*
* Description:
*   Shepherd.js guided website tour for Madhurima Mindscape.
*
* Features:
*   - Starts the tour using the floating Tour button.
*   - Introduces the website header and navigation.
*   - Explains the theme selector.
*   - Introduces the Special Features Carousel.
*   - Explains the 12 clickable blog category icons.
*   - Introduces the carousel feature slides.
*   - Explores the remaining website sections.
*   - Displays a modal overlay.
*   - Smooth scrolling to highlighted elements.
*   - Back, Next and Finish navigation.
*   - Close button support.
*   - Pauses the Bootstrap carousel during the tour.
*
* Dependencies:
*   - Shepherd.js v16 (ES module import).
*   - Bootstrap 5.3.9 JavaScript.
*   - Floating button: #tour-toggle
*********************************************************************************************
*/


// ==========================================================
// 1. IMPORT SHEPHERD.JS
// ==========================================================

import Shepherd from
    'https://cdn.jsdelivr.net/npm/shepherd.js@16/dist/js/shepherd.mjs';


// ==========================================================
// 2. INITIALIZE WEBSITE TOUR
// ==========================================================

function initializeWebsiteTour() {

    // ------------------------------------------------------
    // Get the floating Tour button.
    // ------------------------------------------------------

    const startButton = document.getElementById('tour-toggle');

    if (!startButton) {

        console.error(
            'Shepherd Tour: #tour-toggle button not found.'
        );

        return;
    }


    // ------------------------------------------------------
    // Create Shepherd tour instance.
    // ------------------------------------------------------

    const tour = new Shepherd.Tour({

        useModalOverlay: true,

        defaultStepOptions: {

            cancelIcon: {
                enabled: true
            },

            scrollTo: {
                behavior: 'smooth',
                block: 'center'
            },

            classes: 'mindscape-tour'

        }

    });


    // ======================================================
    // 3. BOOTSTRAP CAROUSEL CONTROL
    // ======================================================

    const carouselElement = document.getElementById(
        'specialFeaturesCarousel'
    );

    const carouselInstance =
        carouselElement && window.bootstrap
            ? window.bootstrap.Carousel.getOrCreateInstance(
                carouselElement
            )
            : null;


    // ------------------------------------------------------
    // Pause carousel when tour starts.
    // ------------------------------------------------------

    tour.on('start', () => {

        carouselInstance?.pause();

    });


    // ------------------------------------------------------
    // Resume carousel when tour finishes.
    // ------------------------------------------------------

    tour.on('complete', () => {

        carouselInstance?.cycle();

    });


    // ------------------------------------------------------
    // Resume carousel when tour is cancelled.
    // ------------------------------------------------------

    tour.on('cancel', () => {

        carouselInstance?.cycle();

    });


    // ======================================================
    // 4. DEFINE WEBSITE TOUR STEPS
    // ======================================================

    const steps = [

        // --------------------------------------------------
        // STEP 1: WEBSITE HEADER
        // --------------------------------------------------

        {
            id: 'website-header',

            title: 'Welcome to Madhurima Mindscape!',

            text:
                'Welcome to Madhurima Mindscape, a space for ' +
                'Modules, Materials, Moments, Memories, and More. ' +
                'This is the main website header, introducing the ' +
                'identity and purpose of the website.',

            attachTo: {
                element: '#tour-header',
                on: 'bottom'
            }
        },


        // --------------------------------------------------
        // STEP 2: THEME SELECTOR
        // --------------------------------------------------

        {
            id: 'theme-selector',

            title: 'Choose Your Favourite Theme',

            text:
                'Personalise your browsing experience using the ' +
                'Select Theme menu. Choose from Default, Sunset Vibes, ' +
                'Ocean Breeze, Lavender Dream, and Mysterious Night ' +
                'to change the website background.',

            attachTo: {
                element: '#tour-dropdown-themes',
                on: 'bottom'
            }
        },


        // --------------------------------------------------
        // STEP 3: HOME NAVIGATION
        // --------------------------------------------------

        {
            id: 'home-navigation',

            title: 'Home',

            text:
                'Use the Home link to return to the main page of ' +
                'Madhurima Mindscape whenever you want to start ' +
                'exploring again.',

            attachTo: {
                element: '#tour-home',
                on: 'bottom'
            }
        },


        // --------------------------------------------------
        // STEP 4: SAVED ARTICLES NAVIGATION
        // --------------------------------------------------

        {
            id: 'saved-navigation',

            title: 'Saved Articles',

            text:
                'Visit Saved to access articles you have bookmarked ' +
                'and want to revisit later.',

            attachTo: {
                element: '#tour-saved-articles',
                on: 'bottom'
            }
        },


        // --------------------------------------------------
        // STEP 5: BLOG NAVIGATION
        // --------------------------------------------------

        {
            id: 'blogs-navigation',

            title: 'Explore the Blog',

            text:
                'Select Blogs to browse published articles and ' +
                'discover the different topics and categories ' +
                'available on the website.',

            attachTo: {
                element: '#tour-blogs',
                on: 'bottom'
            }
        },


        // --------------------------------------------------
        // STEP 6: SPECIAL FEATURES CAROUSEL
        // --------------------------------------------------

        {
            id: 'special-carousel',

            title: 'Discover Special Features',

            text:
                'This is the Special Features Carousel. It displays ' +
                'highlighted sections of Madhurima Mindscape. You can ' +
                'also use the arrow controls and indicators to explore ' +
                'the available slides.',

            attachTo: {
                element: '#tour-carousel',
                on: 'top'
            }
        },


        // --------------------------------------------------
        // STEP 7: ICON HERO SECTION
        // --------------------------------------------------

        {
            id: 'icon-hero',

            title: 'Explore Through 12 Category Icons',

            text:
                'Discover the 12 clickable category icons displayed ' +
                'in this section. Each icon provides a direct route ' +
                'to its selected blog category. Simply click an icon ' +
                'to explore its corresponding blog content.',

            attachTo: {
                element: '#tour-icons',
                on: 'bottom'
            }
        },


        // --------------------------------------------------
        // STEP 8: EXPLORE THE BLOG SLIDE
        // --------------------------------------------------

        {
            id: 'explore-blog',

            title: 'Explore the Blog',

            text:
                'Browse published articles, read engaging descriptions, ' +
                'preview featured images, and discover fresh stories, ' +
                'helpful insights, and ideas across Madhurima Mindscape.',

            attachTo: {
                element: '#tour-explore',
                on: 'top'
            }
        },


        // --------------------------------------------------
        // STEP 9: NOTICE BOARD SLIDE
        // --------------------------------------------------

        {
            id: 'notice-board',

            title: 'Notice Board',

            text:
                'Stay informed about recent blog publications, ' +
                'important announcements, newly introduced features, ' +
                'and website updates.',

            attachTo: {
                element: '#tour-notice-board',
                on: 'top'
            }
        },


        // --------------------------------------------------
        // STEP 10: SAVED ARTICLES CAROUSEL SLIDE
        // --------------------------------------------------

        {
            id: 'saved-articles-slide',

            title: 'Saved Articles',

            text:
                'Keep your favourite articles organised in one ' +
                'convenient place. Revisit useful ideas, rediscover ' +
                'inspiration, and continue reading whenever you like.',

            attachTo: {
                element: '#tour-saved-slide',
                on: 'top'
            }
        },


        // --------------------------------------------------
        // STEP 11: BLOG STATISTICS
        // --------------------------------------------------

        {
            id: 'blog-statistics',

            title: 'Blog Insights',

            text:
                'Discover the story behind Madhurima Mindscape through ' +
                'publishing totals, category breakdowns, topic trends, ' +
                'and other interesting insights about the blog over time.',

            attachTo: {
                element: '#tour-blog-statistics',
                on: 'top'
            }
        },


        // --------------------------------------------------
        // STEP 12: INTRODUCTION
        // --------------------------------------------------

        {
            id: 'introduction',

            title: 'Introduction',

            text:
                'Start here to explore the blog, learn about its ' +
                'purpose, and get to know the author.',

            attachTo: {
                element: '#tour-introduction',
                on: 'bottom'
            }
        },


        // --------------------------------------------------
        // STEP 13: BLOG TOOLS
        // --------------------------------------------------

        {
            id: 'tools',

            title: 'Blog Tools',

            text:
                'Explore useful features such as the picture gallery, ' +
                'notice board, saved articles, and blog insights.',

            attachTo: {
                element: '#tour-tools',
                on: 'bottom'
            }
        },


        // --------------------------------------------------
        // STEP 14: PERSONAL INSIGHTS
        // --------------------------------------------------

        {
            id: 'personal',

            title: 'Personal Insights',

            text:
                'Explore reflections, experiences, lessons, and ' +
                'thoughts about life, personal growth, and everyday moments.',

            attachTo: {
                element: '#tour-personal',
                on: 'bottom'
            }
        },


        // --------------------------------------------------
        // STEP 15: TECH INSIGHTS
        // --------------------------------------------------

        {
            id: 'tech',

            title: 'Tech Insights',

            text:
                'Discover articles about technology, programming, ' +
                'development, and the relationship between creativity and code.',

            attachTo: {
                element: '#tour-tech',
                on: 'bottom'
            }
        },


        // --------------------------------------------------
        // STEP 16: TECH TUTORIALS
        // --------------------------------------------------

        {
            id: 'tutorials',

            title: 'Tech Tutorials & Resources',

            text:
                'Find practical tutorials, development guides, ' +
                'GitHub resources, and technical learning materials.',

            attachTo: {
                element: '#tour-tutorials',
                on: 'bottom'
            }
        },


        // --------------------------------------------------
        // STEP 17: PROJECT DIARIES
        // --------------------------------------------------

        {
            id: 'projects',

            title: 'Project Diaries',

            text:
                'Explore academic work, projects, and learning ' +
                'experiences documented along the way.',

            attachTo: {
                element: '#tour-projects',
                on: 'bottom'
            }
        },


        // --------------------------------------------------
        // STEP 18: POEM PERSPECTIVES
        // --------------------------------------------------

        {
            id: 'poems',

            title: 'Poem Perspectives',

            text:
                'Explore poetry, literary interpretations, and ' +
                'perspectives on timeless poems.',

            attachTo: {
                element: '#tour-poems',
                on: 'bottom'
            }
        },


        // --------------------------------------------------
        // STEP 19: LITERATURE LORE
        // --------------------------------------------------

        {
            id: 'literature',

            title: 'Literature Lore',

            text:
                'Discover literary works, stories, plays, and ' +
                'discussions about classic and modern literature.',

            attachTo: {
                element: '#tour-literature',
                on: 'bottom'
            }
        },


        // --------------------------------------------------
        // STEP 20: CREATIVE CLICKS
        // --------------------------------------------------

        {
            id: 'creative',

            title: 'Creative Clicks',

            text:
                'Explore creative photography and visual expression, ' +
                'including the floral photography collection.',

            attachTo: {
                element: '#tour-creative',
                on: 'bottom'
            }
        }

    ];


    // ======================================================
    // 5. ADD TOUR STEPS AND NAVIGATION BUTTONS
    // ======================================================

    steps.forEach((step, index) => {

        tour.addStep({

            ...step,

            buttons: [

                // Back button on every step except the first.
                ...(index > 0 ? [

                    {
                        text: 'Back',
                        classes: 'shepherd-button-secondary',
                        action: () => tour.back()
                    }

                ] : []),


                // Next button or Finish button.
                {
                    text: index === steps.length - 1
                        ? 'Finish'
                        : 'Next',

                    action: () => {

                        if (index === steps.length - 1) {

                            tour.complete();

                        } else {

                            tour.next();

                        }

                    }
                }

            ]

        });

    });


    // ======================================================
    // 6. START TOUR USING FLOATING BUTTON
    // ======================================================

    startButton.addEventListener('click', () => {

        console.log(
            'Starting Madhurima Mindscape guided tour...'
        );

        tour.start();

    });


    // ======================================================
    // 7. TOUR INITIALIZATION COMPLETE
    // ======================================================

    console.log(
        'Shepherd Tour initialized successfully.'
    );

}


// ==========================================================
// 8. INITIALIZE AFTER DOM CONTENT IS LOADED
// ==========================================================

if (document.readyState === 'loading') {

    document.addEventListener(
        'DOMContentLoaded',
        initializeWebsiteTour,
        { once: true }
    );

} else {

    initializeWebsiteTour();

}
