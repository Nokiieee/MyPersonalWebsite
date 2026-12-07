import { LuArrowUpRight, LuHammer } from "react-icons/lu";
import financeTrackerImg from "../assets/FinanceTracker.png";
import mcdonaldsImg from "../assets/McDonalds.png";
import quizReviewerImg from "../assets/QuizReviewer.png";
import movieTrackerImg from "../assets/MovieTracker.jpg";
import packlyImg from "../assets/Packly.jpg";
import cafePosImg from "../assets/CafePOS.jpg";
import wearlyImg from "../assets/Wearly.jpg";

// An optional `status` shows as a badge over the screenshot (e.g. "In progress").
const projects = [
  {
    image: cafePosImg,
    imgClassName: "object-top",
    title: "Cafe POS",
    description:
      "A touch-friendly point-of-sale app for a cafe. Cashiers sign in and build dine-in or take-out bills by category; admins manage the menu, review and void orders, and see sales summaries by day or date range.",
    tags: ["Next.js", "TypeScript", "Supabase", "Tailwind"],
    url: "https://cafee-pos.vercel.app/",
  },
  {
    image: wearlyImg,
    imgClassName: "object-top",
    title: "Wearly",
    status: "In progress",
    description:
      "An online apparel store for developers, selling tees, hoodies, and caps printed with programmer in-jokes. The storefront and category pages are live; the cart and Stripe test-mode checkout are next.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    url: "https://outfit-store-eight.vercel.app/",
  },
  {
    image: movieTrackerImg,
    imgClassName: "object-center",
    title: "Movie Tracker",
    description:
      "A personal movie watchlist with sign-up and email confirmation. Sort movies into Want to Watch, Watching, or Watched, add star ratings and notes — each list kept private with row-level security.",
    tags: ["Next.js", "TypeScript", "Supabase", "Tailwind"],
    url: "https://movie-tracker-pied-omega.vercel.app/",
  },
  {
    image: packlyImg,
    imgClassName: "object-top",
    title: "Packly",
    description:
      "A travel companion that answers what you're doing, wearing, eating, and bringing today. Accounts and the packing checklist are live; outfit and food planners are next.",
    tags: ["Next.js", "TypeScript", "Supabase", "Tailwind"],
    url: "https://packly-nine.vercel.app/",
  },
  {
    image: financeTrackerImg,
    imgClassName: "object-top",
    title: "Personal Finance Tracker",
    description:
      "A full-stack MERN app to track income and expenses, manage transactions, and see where your money goes.",
    tags: ["React", "Node.js", "Express", "MongoDB"],
    url: "https://personal-finance-tracker-five-tawny.vercel.app/",
  },
  {
    image: mcdonaldsImg,
    imgClassName: "object-top",
    title: "McDonald's Landing Page",
    description:
      "A responsive McDonald's landing page built with React — a clean recreation of the brand's modern web experience.",
    tags: ["React", "CSS3"],
    url: "https://mc-donald-s-five.vercel.app/",
  },
  {
    image: quizReviewerImg,
    imgClassName: "origin-top scale-[1.75] object-top",
    title: "Quiz Reviewer",
    description:
      "A study tool for building custom flashcard sets and reviewing them with term/definition pairs and progress tracking.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    url: "https://quiz-reviewer-cjcz.vercel.app/",
  },
];

function Projects() {
  return (
    <section className="section" id="projects">
      <div className="section-head reveal">
        <span className="eyebrow">Recent work</span>
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-lead">
          A few things I've built while sharpening my craft as a developer.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-[26px] max-[960px]:grid-cols-2 max-[720px]:grid-cols-1">
        {projects.map((p, i) => (
          <article
            className="card flex flex-col overflow-hidden rounded-card-lg shadow-soft transition hover:-translate-y-2 hover:shadow-hover reveal"
            key={p.title}
            style={{ "--reveal-delay": `${i * 100}ms` }}
          >
            <div className="relative h-[190px] overflow-hidden bg-brand">
              <img
                src={p.image}
                alt={`${p.title} screenshot`}
                loading="lazy"
                className={`h-full w-full object-cover ${p.imgClassName}`}
              />
              {p.status && (
                <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-line bg-white/90 px-3 py-[5px] text-xs font-semibold text-purple-deep shadow-soft backdrop-blur-[6px] dark:bg-[rgba(36,29,21,0.92)]">
                  <LuHammer size={13} aria-hidden="true" />
                  {p.status}
                </span>
              )}
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="mb-2.5 text-[21px] font-bold text-ink">
                {p.title}
              </h3>
              <p className="mb-[18px] flex-1 text-[15px] leading-[1.6] text-ink-soft">
                {p.description}
              </p>
              <div className="mb-5 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-ink/8 px-3 py-[5px] text-xs font-semibold text-purple-deep"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex gap-2.5">
                <a
                  href={p.url}
                  className="btn btn-primary btn-sm inline-flex items-center gap-1.5"
                  target="_blank"
                  rel="noreferrer"
                >
                  View Project
                  <LuArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
