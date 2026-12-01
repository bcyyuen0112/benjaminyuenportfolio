/* ============================================================
   EDIT THIS FILE to put your own details and work on the site.
   Everything on the page is generated from the object below.
   ============================================================ */

window.PORTFOLIO = {
  name: "Benjamin Yuen",
  role: "UX/UI & Graphic Designer",
  tagline: "I bring people’s visions to life on the web.",
  intro:
    "I design apps, brands and packaging that are bold to look at and simple to use.",
  about: [
    "Hey, I’m Benjamin, a UX/UI designer based in Queens, New York. Some of my first designs were in crayon on the walls at home. These days, I’m curious about how things work and where people get stuck using them.",
    "Working at a CVS pharmacy, I see how confusing a routine task can get when someone can’t tell why their prescription claim was rejected or what to do next. I’m drawn to design problems like that. At Chat With Menu, I worked on an AI chatbot that helps diners find dishes that fit their dietary needs. I talked to users, prototyped ideas in Figma, and refined the experience based on testing. Beyond UX, I also create advertising, from posters and social ads to packaging, where the challenge is getting a message across in just a few seconds.",
    "I’m open to UX/UI, graphic design and advertising roles where I can turn confusing moments into simple ones and ideas into work people remember. Outside of design, you’ll usually find me playing pickup basketball or following the Knicks.",
  ],
  email: "byuen0112@gmail.com",
  resume: "", // e.g. "assets/resume.pdf" — leave empty to hide the button

  skills: ["UI/UX Design", "Figma", "Branding", "Adobe Illustrator", "Adobe Photoshop", "Microsoft Excel", "Microsoft PowerPoint", "Microsoft Word"],

  socials: [
    { label: "GitHub", url: "https://github.com/" },
    { label: "LinkedIn", url: "https://linkedin.com/" },
  ],

  /* PROJECTS — shown in the order listed here (strongest first).

     Card (on the main grid):
     - title, year, category (used for the filter buttons), summary
     - image: the card picture, e.g. "assets/project.webp"
     - imagePosition: optional, which part of the card picture to keep ("top", "center", "bottom", "left", "right")
     - imageFit: optional, "contain" shows the whole picture on the card (good for logos)

     Case study (opens when the card is clicked), read top to bottom:
     - deliverables: what you made, shown under the title
     - tags: tools and skills
     - brief: the problem or goal the project started from
     - steps: the process, in order. Each step has a title, text and images.
       Each image is { src: "assets/...", caption: "..." }. Several images in one step sit side by side.
     - solution: the final design, with text and images. The case study ends here.
       It can also hold an embed: { src, title, caption } to show a live page (like an app) in a phone frame.
     - link / linkLabel: optional button to a live site or prototype
     - links: optional list of buttons, each { url, label } */
  projects: [
    {
      title: "Peak Rhythm Festival",
      year: 2026,
      category: "Advertising",
      summary: "Posters, website and social ads for a winter music festival that takes you from the slopes to the DJ set.",
      image: "assets/pr-website.webp",
      imagePosition: "left",
      deliverables: ["Poster series", "Social ad", "Website"],
      tags: ["Adobe Illustrator", "Poster Design", "Web Design", "Social Media"],
      brief:
        "Peak Rhythm is a music festival in Banff Valley that combines snowboarding and skiing with DJ sets, taking people from the slopes straight into the music. The campaign had to make the festival feel like both a mountain trip and a music event, and get people to buy tickets.",
      steps: [
        {
          title: "Build the look with a poster series",
          text: "I started with print. Three posters share one flat, illustrated style: a sky-blue palette, white snow, a pop of yellow on each rider, and bold italic type for the name. Each poster tells part of the story with its own tagline, from the descent to the gondola ride to the view from the top.",
          images: [
            { src: "assets/pr-poster-skier.webp", caption: "“Mountains. Music. Momentum.”" },
            { src: "assets/pr-poster-gondola.webp", caption: "“Ride in. Tune in. Peak Rhythm.”" },
            { src: "assets/pr-poster-snowboarder.webp", caption: "“One peak. Two days. Endless rhythm.”" },
          ],
        },
        {
          title: "Take it to social",
          text: "For Instagram, I turned the gondola poster's tagline into a Reel ad. A DJ set against the mountains shows the music side of the festival, and a Get Tickets button sends viewers straight to buy.",
          images: [{ src: "assets/pr-reel.webp", caption: "Instagram Reel ad with a ticket button" }],
        },
      ],
      solution: {
        text: "The website brings the campaign together. It uses the same name lockup, dates and blue palette as the posters, with action photography, a lineup and clear Get Tickets and Watch Trailer buttons. Print, social and web now feel like one festival.",
        images: [{ src: "assets/pr-website.webp", caption: "Festival website, home page" }],
      },
      link: "",
    },
    {
      title: "ION",
      year: 2026,
      category: "Branding",
      summary: "Can design and ad campaign for a zero-sugar sparkling electrolyte seltzer.",
      image: "assets/ion-ad.webp",
      imagePosition: "top",
      deliverables: ["Can design", "Instagram story ad", "Campaign ad"],
      tags: ["Adobe Illustrator", "Figma", "Packaging Design", "Advertising"],
      brief:
        "ION is a sparkling electrolyte seltzer I created to curb sugar cravings while keeping you hydrated, so people stay on track with their fitness and health goals. The design had to look clean and scientific enough to trust, but still feel as tempting as the sugary drinks it replaces.",
      steps: [
        {
          title: "Explore the can",
          text: "I tried two directions first. The first used a bold gradient wave with boxes for sodium, potassium and magnesium. The second simplified the can and introduced the molecule graphic and the flavor name.",
          images: [
            { src: "assets/ion-can-v1.webp", caption: "Round 1: gradient wave and element boxes" },
            { src: "assets/ion-can-v2.webp", caption: "Round 2: molecule graphic and flavor name" },
          ],
        },
        {
          title: "Refine the final can",
          text: "The final can combines the best of both: the wave moves to the top, the vertical ION+ wordmark and molecule graphic take the center, and the electrolytes are spelled out with zero sugar and zero calories called out in the band.",
          images: [{ src: "assets/ion-can-final.webp", caption: "Final can, Blueberry flavor" }],
        },
        {
          title: "Write the ad",
          text: "The ad leads with the line “It's not sugar you're craving.” and answers with “Hydrate smarter.” My first draft placed a flat render of the can into the scene; the final version makes the can part of the photo, so the ad reads as one image.",
          images: [
            { src: "assets/ion-story-v1.webp", caption: "First draft" },
            { src: "assets/ion-story-final.webp", caption: "Final Instagram story ad" },
          ],
        },
      ],
      solution: {
        text: "The finished campaign ad: a cold, dripping can in a lab-like setting with blueberries, so it says clean, scientific and refreshing at a glance.",
        images: [{ src: "assets/ion-ad.webp", caption: "Final campaign ad" }],
      },
      link: "",
    },
    {
      title: "Rx Buddy",
      year: 2026,
      category: "App",
      summary: "A gamified study app that helps busy medical students learn in bite-sized lessons, with friends. Now a working app you can try.",
      image: "assets/rx-style-guide.webp",
      imageFit: "contain",
      deliverables: ["User flows", "Wireframes", "Style guide", "Figma prototype", "Working web app"],
      tags: ["Figma", "UX Design", "User Flows", "Wireframing", "UI Design", "Prototyping"],
      brief:
        "Medical students have a huge amount to memorize and very little free time. Rx Buddy is a gamified learning app that delivers bite-sized medical lessons, encourages a daily study habit, and keeps students motivated by learning together with friends.",
      steps: [
        {
          title: "Map the user flows",
          text: "I mapped two core flows. In the first, a new user picks a topic and takes a short quiz that recommends a beginner, intermediate or advanced starting level. In the second, a user picks a topic from the dashboard, answers questions and gets instant feedback and an explanation before moving on.",
          images: [{ src: "assets/rx-user-flow.webp", caption: "Onboarding flow (top) and lesson flow (bottom)" }],
        },
        {
          title: "Sketch the key screens",
          text: "I sketched three screens on paper to work out layout quickly: the sign-up page, a lesson map that shows progress as a path, and a group study session.",
          images: [{ src: "assets/rx-lofi.webp", caption: "Low-fidelity sketches" }],
        },
        {
          title: "Wireframe the group session",
          text: "I chose the group study chat to develop further, since it carries the social idea. The mid-fidelity wireframe sets the structure: the Rx Buddy mascot asks a question, answer options sit below, and classmates can join and talk it through.",
          images: [{ src: "assets/rx-midfi.webp", caption: "Mid-fidelity wireframe" }],
        },
        {
          title: "Create the visual system",
          text: "The style guide keeps the app friendly rather than clinical: Inter for type, a warm orange, green and cream palette, rounded buttons and toggles, simple icons, and Rx Buddy, a flask mascot shown in happy and worried moods.",
          images: [{ src: "assets/rx-style-guide.webp", caption: "Style guide" }],
        },
        {
          title: "Design and prototype in high fidelity",
          text: "I brought the screens to high fidelity in Figma and linked them into a clickable prototype. In the Social Study Squad chat, Rx Buddy asks what Atorvastatin helps with, and when Nadya gets stuck, Amber shares a memory trick: drugs ending in “statin” usually treat cholesterol.",
          images: [{ src: "assets/rx-hifi.webp", caption: "High-fidelity Social Study Squad screen" }],
        },
      ],
      solution: {
        text: "The design is now a working app you can use right here. Log in or continue as a guest, pick Pharmacology, and work through a unit map of four levels that unlock in order. Each level is a five-question quiz where Rx Buddy explains every answer, and correct answers earn EXP that ranks you on the leaderboard against friends. You can invite friends to the Social Study Squad and ask Rx Buddy about any drug in the chat. Progress is saved in your browser.",
        embed: { src: "rx-buddy/index.html", title: "Rx Buddy app", caption: "Try it: the app is fully interactive" },
      },
      links: [
        { url: "rx-buddy/index.html", label: "Open the app full screen" },
        { url: "https://www.figma.com/proto/vunIieAkcrNMGwK7TkrT9q/Untitled?node-id=149-202&t=FFDqB6F7jPa41yBi-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2%3A83", label: "View the Figma prototype" },
      ],
    },
    {
      title: "YOLK'D",
      year: 2026,
      category: "Branding",
      summary: "Packaging for a high-protein chip made from chicken and egg whites, printed and built as a real box.",
      image: "assets/yolkd-angle-front.webp",
      deliverables: ["Packaging design", "Mascot illustration", "Printed prototype"],
      tags: ["Adobe Illustrator", "Packaging Design", "Illustration"],
      brief:
        "YOLK'D is a high-protein snack for people getting into shape who miss their snack cravings but don't want to feel guilty about them. The chips are made with real ingredients, chicken breast and egg whites, and come in a box so they're easy to share with friends and family working toward the same goal.",
      steps: [
        {
          title: "Design the flat artwork",
          text: "I laid out every panel of the box. The front stars a flexing chicken mascot in a ring of flames for the Fiery Sriracha flavor, with egg-shaped badges for protein, real ingredients and no artificial preservatives. Flames wrap the sides, and the back carries the nutrition facts and the “Wholesome Meets Bold” story.",
          images: [{ src: "assets/yolkd-dieline.webp", caption: "Flat artwork for the front, back and side panels" }],
        },
        {
          title: "Print and build it",
          text: "I printed the artwork and assembled the box to test it as a real object, checking how the panels line up and how the colors hold up in print.",
          images: [
            { src: "assets/yolkd-front.webp", caption: "Front" },
            { src: "assets/yolkd-back.webp", caption: "Back" },
          ],
        },
      ],
      solution: {
        text: "The finished box. The bold yellow, red and orange read as spicy from across the room, and the mascot makes a protein snack feel fun instead of like a diet product.",
        images: [
          { src: "assets/yolkd-angle-front.webp", caption: "Finished box, front" },
          { src: "assets/yolkd-angle-back.webp", caption: "Finished box, back" },
        ],
      },
      link: "",
    },
    {
      title: "Ad Council Smoking PSA",
      year: 2026,
      category: "Advertising",
      summary: "An anti-smoking poster that turns cravings into phone notifications you can't switch off.",
      image: "assets/smoking-psa-mockup.webp",
      deliverables: ["PSA poster", "Outdoor mockup"],
      tags: ["Adobe Illustrator", "Figma", "Poster Design"],
      brief:
        "Raise awareness of how addictive smoking is, and reach high school and university students before they start. Young people often believe they can quit anytime, so the poster needed to challenge that idea in a few seconds.",
      steps: [
        {
          title: "Find the idea",
          text: "Students live on their phones, so I showed cravings as phone notifications. Three “Time for your next hit” alerts stack up minutes apart, the same way the urge keeps coming back. The headline sets up the myth (“They say you can quit anytime”), and the bottom line answers it: “It controls you.” Red marks the words that matter on a black-and-white photo.",
          images: [{ src: "assets/smoking-psa-poster.webp", caption: "Final poster" }],
        },
      ],
      solution: {
        text: "I placed the poster in a street mockup where students walk past every day, to show how it would work in the place it's meant for.",
        images: [{ src: "assets/smoking-psa-mockup.webp", caption: "Poster in a street setting" }],
      },
      link: "",
    },
    {
      title: "Beat the Streets",
      year: 2025,
      category: "Branding",
      summary: "Crest logo, donation website and Instagram stories for a nonprofit wrestling program.",
      image: "assets/bts-website.webp",
      imagePosition: "top",
      deliverables: ["Logo", "Instagram stories", "Donation website"],
      tags: ["Adobe Illustrator", "Figma", "Logo Design", "Web Design", "Social Media"],
      brief:
        "Beat the Streets is a nonprofit program that keeps students away from bad habits and trouble on the streets. Students learn to wrestle and are guided by responsible adult mentors, who steer them away from bad influences and toward a better future. The brand needed to feel proud and strong, and to bring in donations.",
      steps: [
        {
          title: "Design the crest",
          text: "I built the identity around a crest: a shield with a wrestling figure, wrapped in laurels, with “Est. 2005” on the banner. Crimson, gold and orange give it the feel of a team that's earned its place.",
          images: [{ src: "assets/bts-logo.webp", caption: "Crest logo" }],
        },
        {
          title: "Spread the message on social",
          text: "For Instagram, I set the line “Overcoming adversities, on and off the mat” over a duotone wrestling photo in the brand's orange, and tested two type treatments: a bold italic all-caps version and a lighter title-case one.",
          images: [
            { src: "assets/bts-story-bold.webp", caption: "Bold italic version" },
            { src: "assets/bts-story-title.webp", caption: "Title-case version" },
          ],
        },
      ],
      solution: {
        text: "The donation website asks visitors to “Back a Champion in the Making” and explains that every dollar supports mentorship, training and academic development. Below, the mentors are introduced by name, so donors can see who they're supporting.",
        images: [{ src: "assets/bts-website.webp", caption: "Donation website" }],
      },
      link: "",
    },
  ],
};
