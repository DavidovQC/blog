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
  },{id: "nav-posts",
          title: "Posts",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/posts/index.html";
          },
        },{id: "nav-resume",
          title: "Resume",
          description: "Below you&#39;ll find the technologies I&#39;m familiar with, along with some projects I&#39;ve completed.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/Resume/";
          },
        },{id: "post-one-bit-of-indeterminism",
        
          title: "One Bit of Indeterminism",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/one-bit-of-indeterminism/";
          
        },
      },{id: "post-two-buttons-suffice-the-best-or-worst-calculator-eml-calculator",
        
          title: "Two Buttons Suffice - The Best (or Worst?) Calculator - Eml Calculator",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/eml-calculator-two-buttons-suffice/";
          
        },
      },{id: "post-the-eml-calculator-or-quot-the-two-button-calculator-quot",
        
          title: "The eml Calculator (or, &quot;The Two Button Calculator&quot;)",
        
        description: "Building a scientific calculator that can perform any computation using just 2 buttons",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/eml-calculator/";
          
        },
      },{id: "post-gradated-multiplication",
        
          title: "Gradated Multiplication",
        
        description: "A nifty generalization of multiplication.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/gradated-multiplication/";
          
        },
      },{id: "post-1-1-1-part-1",
        
          title: "1+1+1+... (part 1)",
        
        description: "The first part in a long series.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/one-plus-one-plus-one/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-i-created-a-blog",
          title: 'I created a blog!',
          description: "",
          section: "News",},{id: "news-i-added-a-rectangle-tool-in-poly-tikz",
          title: 'I added a rectangle tool in poly-tikz.',
          description: "",
          section: "News",},{id: "news-i-began-work-on-a-custom-physics-engine",
          title: 'I began work on a custom physics engine.',
          description: "",
          section: "News",},{id: "news-poly-tikz-2d-graph-workspace-is-now-in-open-beta",
          title: 'poly-tikz 2D Graph workspace is now in open beta!',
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
          window.open("mailto:%4E%61%74%68%61%6E%44%61%76%69%64%6F%76%57%6F%72%6B@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/DavidovQC", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/nathan-davidov-1b5b4b192", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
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
