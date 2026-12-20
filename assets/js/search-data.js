// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "(*) Equal Contribution. (†) Corresponding Author.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-talks",
          title: "Talks",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/talk/";
          },
        },{id: "nav-service-amp-awards",
          title: "Service &amp; Awards",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/service/";
          },
        },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-got-three-papers-accepted-by-emnlp-2023-tada",
          title: 'Got three papers accepted by EMNLP 2023 :tada:',
          description: "",
          section: "News",},{id: "news-started-my-ph-d-study-at-the-nlp-group-polyu-supervised-by-prof-wenjie-li-sparkles",
          title: 'Started my Ph.D. study at the NLP Group @ PolyU, supervised by Prof....',
          description: "",
          section: "News",},{id: "news-got-two-papers-accepted-by-acl-2024-tada",
          title: 'Got two papers accepted by ACL 2024 :tada:',
          description: "",
          section: "News",},{id: "news-got-four-papers-accepted-by-emnlp-2024-2-main-2-findings-tada",
          title: 'Got four papers accepted by EMNLP 2024 (2 Main+2 Findings) :tada:',
          description: "",
          section: "News",},{id: "news-organized-a-tutorial-on-speculative-decoding-at-coling-2025-hugs",
          title: 'Organized a tutorial on Speculative Decoding at COLING 2025 :hugs:',
          description: "",
          section: "News",},{id: "news-got-one-paper-accepted-by-iclr-2025-tada",
          title: 'Got one paper accepted by ICLR 2025 :tada:',
          description: "",
          section: "News",},{id: "news-got-three-papers-accepted-by-acl-2025-1-oral-2-findings-tada",
          title: 'Got three papers accepted by ACL 2025 (1 Oral+2 Findings)​ :tada:',
          description: "",
          section: "News",},{id: "news-got-three-papers-accepted-by-emnlp-2025-2-main-1-findings-tada",
          title: 'Got three papers accepted by EMNLP 2025 (2 Main+1 Findings) :tada:',
          description: "",
          section: "News",},{id: "news-got-four-papers-accepted-by-acl-2026-1-main-3-findings-tada",
          title: 'Got four papers accepted by ACL 2026 (1 Main+3 Findings) :tada:',
          description: "",
          section: "News",},{id: "news-got-two-papers-accepted-by-emnlp-2026-1-main-1-findings-tada",
          title: 'Got two papers accepted by EMNLP 2026 (1 Main+1 Findings) :tada:',
          description: "",
          section: "News",},{id: "news-got-one-paper-accepted-by-iclr-2027-tada",
          title: 'Got one paper accepted by ICLR 2027 :tada:',
          description: "",
          section: "News",},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%68%65-%6D%69%6E%67.%78%69%61@%63%6F%6E%6E%65%63%74.%70%6F%6C%79%75.%68%6B", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/hemingkx", "_blank");
        },
      },{
        id: 'social-researchgate',
        title: 'ResearchGate',
        section: 'Socials',
        handler: () => {
          window.open("https://www.researchgate.net/profile/Xia-Heming/", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=6r2ESKkAAAAJ", "_blank");
        },
      },{
        id: 'social-semanticscholar',
        title: 'Semantic Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://www.semanticscholar.org/author/2093662286", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/hemingkx", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
