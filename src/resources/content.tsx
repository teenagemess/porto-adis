import {
  About,
  Blog,
  Gallery,
  Home,
  Newsletter,
  Person,
  Social,
  Work,
} from "@/types";
import { Logo } from "@once-ui-system/core";

const person: Person = {
  firstName: "Adisty Arya",
  lastName: "Putri",
  name: `Adisty Arya Putri`,
  role: "English Language Educator & Instructional Designer",
  avatar: "/images/adisty-arya.jpeg",
  email: "adistyaryaputri141003@gmail.com",
  location: "Asia/Jakarta", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: ["English", "Bahasa"], // optional: Leave the array empty if you don't want to display languages
};

const newsletter: Newsletter = {
  display: false,
  title: <>Subscribe to {person.name}'s Newsletter</>,
  description: (
    <>
      I occasionally write about design, technology, and share thoughts on the
      intersection of creativity and engineering.
    </>
  ),
};

const social: Social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  // TODO: tambahkan link GitHub/LinkedIn/Instagram Adisty di sini kalau ada
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/adisty-arya-putri-731589344/",
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing my work as a ${person.role}`,
  headline: (
    <>Designing curricula. Building environments. Empowering learners.</>
  ),
  featured: {
    display: true,
    title: (
      <>
        Recent project: <strong className="ml-4">Padi Melati</strong>
      </>
    ),
    href: "/work/building-once-ui-a-customizable-design-system",
  },
  subline: (
    <>
      I’m Adisty Arya Putri, an English language educator who loves turning
      lesson plans into experiences students actually look forward to — whether
      that's a classroom activity, a visual learning tool, or a full digital
      environment.
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} from ${person.location}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: true,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        I'm an English Language Education student who got tired of watching good
        lesson plans put students to sleep. So I started building the opposite —
        quizzes that feel like games, posters students actually stop to read,
        and lessons paced around how kids really learn a language, not just how
        a textbook says they should. Somewhere along the way that curiosity
        spilled over into building the digital tools that make those lessons
        possible.
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Experience",
    experiences: [
      {
        company: "Adi Luhur Vocational High School",
        timeframe: "Jul 2025 - Nov 2025",
        role: "Teaching Intern (PLP)",
        achievements: [
          <>
            Planned and ran lessons for 150+ vocational students, turning broad
            curriculum targets into lesson plans that actually fit a classroom
            period.
          </>,
          <>
            Swapped static slides for Kahoot and Wordwall sessions, which
            noticeably lifted how often students spoke up and joined in.
          </>,
          <>
            Built and graded assessments throughout the term to track how
            students were actually progressing, not just guess at it.
          </>,
        ],
        images: [
          // optional: leave the array empty if you don't want to display images
          {
            src: "/images/projects/project-01/plp.jpeg",
            alt: "Once UI Project",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        company: "Elementary Teaching Project",
        timeframe: "Jan 2026",
        role: "Volunteer Educator",
        achievements: [
          <>
            Reworked a full lesson plan to fit a much younger audience — same
            learning goals, completely different pacing and delivery.
          </>,
          <>
            Designed hands-on visual posters so younger students had something
            to look at and touch, not just listen to.
          </>,
          <>
            Ran the session around mini-games and songs, since keeping
            8-year-olds focused takes more than a whiteboard.
          </>,
        ],
      },
      {
        company: "Community Service Project",
        timeframe: "Jun 2024 - Jul 2024",
        role: "Speaker & Public Speaking Facilitator",
        achievements: [
          <>
            Led public speaking sessions for a university community program,
            helping students get comfortable presenting in front of others.
          </>,
          <>
            Mentored a small group through the program — they ended up walking
            away with the "Best Performer" award.
          </>,
        ],
        images: [
          // optional: leave the array empty if you don't want to display images
          {
            src: "/images/projects/project-01/pengmas.jpeg",
            alt: "Once UI Project",
            width: 16,
            height: 9,
          },
          {
            src: "/images/projects/project-01/pengmas-3.jpeg",
            alt: "Once UI Project",
            width: 16,
            height: 9,
          },
        ],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Studies",
    institutions: [
      {
        name: "Universitas Muhammadiyah Prof. Dr. Hamka",
        description: (
          <>
            Bachelor of Education, English Language Teaching — GPA 3.90/4.00
            (expected 2026). Wrote a research paper that made it into a Sinta 3
            accredited journal, and picked up an Honorable Mention for Best
            Writer in Literature along the way.
          </>
        ),
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Technical skills",
    skills: [
      {
        title: "Lesson & Curriculum Design",
        description: (
          <>
            Comfortable turning a curriculum outline into a lesson plan that
            actually works in the room — adjusting pace, activities, and
            difficulty depending on who's in front of me.
          </>
        ),
      },
      {
        title: "Interactive Teaching Tools",
        description: (
          <>
            Canva, Kahoot, and Wordwall are my go-to for making a lesson feel
            less like a lecture and more like something students want to be part
            of.
          </>
        ),
      },
      {
        title: "Academic Research & Writing",
        description: (
          <>
            Enjoy the slower work too — research and writing, including a paper
            published in a nationally accredited (Sinta 3) journal.
          </>
        ),
      },
      {
        title: "Digital & Creative Build Tools",
        description: (
          <>
            Outside the classroom, I like building things: a WordPress site from
            scratch, and a Roblox environment that ended up reaching over
            200,000 players.
          </>
        ),
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing about design and tech...",
  description: `Read what ${person.name} has been up to recently`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `Design and dev projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Certificate",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  // Images by https://lorant.one
  // These are placeholder images, replace with your own
  images: [
    {
      src: "/images/gallery/sertifikat-1.jpeg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/sertifikat-2.jpeg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/sertifikat-3.jpeg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/sertifikat-4.jpeg",
      alt: "image",
      orientation: "horizontal",
    },
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery };
