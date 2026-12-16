import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import MarginaliaPortfolioTemplate from "./marginalia-portfolio-template"

// Image paths are relative to the built index.html at the repo root.
const W = "./assets/work/"
// Stock photos (Unsplash License) for projects without screenshots of their own.
const U = "https://images.unsplash.com/photo-"

// Always start at the top: GSAP "once" ScrollTriggers created while the page
// is already scrolled past them crash ScrollTrigger.refresh() on reload.
if ("scrollRestoration" in history) history.scrollRestoration = "manual"
window.scrollTo(0, 0)

function App() {
  return (
    <MarginaliaPortfolioTemplate
      name="Soham Tejani"
      role="Sr. Software Engineer"
      year={String(new Date().getFullYear())}
      location="Surat"
      title="Portfolio"
      docLabel="Curriculum Vitae"
      portrait={W + "portrait.jpg"}
      traits={["full stack", "test-driven", "mentor", "Rails + React", "systems thinker", "clean code"]}
      greeting="Hello."
      bio="I'm a Full Stack Developer based in Surat, Gujarat, India, with 5+ years building high-performance web applications in *Ruby on Rails, React and GraphQL*. I work across microservices, API integrations and test-driven development, from integrating 7+ paid ad provider APIs to [Kafka-driven systems processing millions of records daily]. Beyond code, I enjoy mentoring engineers, driving architectural decisions and championing clean, well-tested software."
      educationIntro="5+ years, 5 companies served, and a Computer Engineering degree before that."
      education={[
        { title: "Sr. Software Engineer", place: "Momentive Software, Pune (Remote)", period: "Jul 2025 — Present", circled: true },
        { title: "Software Engineer", place: "Tagline Infotech LLP, Surat", period: "Jul 2020 — Present" },
        { title: "Ruby on Rails Developer", place: "LogicUs Solutions, Surat", period: "Jul 2019 — Jul 2020" },
        { title: "B.E. Computer Engineering", place: "SSAIET, Gujarat Technological University", period: "2016 — 2020", circled: true },
      ]}
      cvUrl="https://sohamtejani.com/assets/Soham-Tejani-Resume.pdf"
      cvNote="scan for my resume"
      languages={[]}
      tools={[
        { name: "Ruby", mark: "Rb", bg: "#cc342d", fg: "#ffffff", note: "my first language, still my favourite" },
        { name: "Rails", mark: "RoR", bg: "#1a1a1a", fg: "#ff5a52", note: "MVC, microservices and DDD at scale" },
        { name: "React", mark: "Re", bg: "#20232a", fg: "#61dafb", note: "reporting UIs with Redux and GraphQL" },
        { name: "PostgreSQL", mark: "Pg", bg: "#336791", fg: "#ffffff", note: "queries tuned on 2M-row tables" },
        { name: "Kafka", mark: "Kf", bg: "#231f20", fg: "#ffffff", note: "event-driven, 2M+ products a day" },
        { name: "Docker", mark: "Dk", bg: "#2496ed", fg: "#ffffff", note: "plus AWS, GCP and Kubernetes" },
      ]}
      toolNote="hover a tool"
      skillsIntro="Back-end first, full stack in practice: scalable APIs, real-time systems, solid test suites and the monitoring that keeps them honest."
      skills={[
        "Ruby on Rails", "React & Redux", "GraphQL APIs", "Microservices", "Apache Kafka", "Sidekiq & Redis",
        "PostgreSQL & MySQL", "Elasticsearch", "RSpec & Capybara", "TDD", "AWS & Docker", "Datadog & OpenTelemetry",
      ]}
      books={[]}
      projectsNote="the products I've helped build"
      projects={[
        {
          name: "Digivizer",
          tagline: "Social, paid and web analytics in one place.",
          kind: "Sr. Software Engineer · Sydney (Remote)",
          summary:
            "Built front-end reporting pages in React and Redux with historical graphs, charts and tables. Developed GraphQL APIs with Protocol Buffers, *cutting payload sizes by 30%*, and integrated [7+ paid ad platforms] including Google, Meta, LinkedIn, Bing and Twitter.",
          challenge: "Keep seven ad platform APIs reliable at once.",
          stats: [
            { value: 90, suffix: "%", label: "fewer API failures in 3 months" },
            { value: 30, suffix: "%", label: "smaller payloads" },
            { value: 7, suffix: "+", label: "ad platforms integrated" },
          ],
          images: [W + "digivizer-1.jpg", W + "digivizer-2.jpg", W + "digivizer-3.jpg"],
          screens: ["stats", "cover", "detail"],
          accent: "#18c3a5",
          tag: "React · GraphQL",
          href: "https://digivizer.com/",
        },
        {
          name: "HandelNine",
          tagline: "Multi-marketplace commerce, in sync.",
          kind: "Sr. Software Engineer · Delaware (Remote)",
          summary:
            "Introduced Apache Kafka for [real-time, event-driven processing of 2M+ daily products]. Built cron-based reconciliation across eBay and Facebook Marketplace, optimised SQL on 2M-row datasets, and *customised the Spree e-commerce engine*.",
          challenge: "Sync millions of products across marketplaces without drift.",
          stats: [
            { value: 2, suffix: "M+", label: "products processed daily" },
            { value: 40, suffix: "%", label: "better sync accuracy" },
            { value: 30, suffix: "%", label: "faster SQL" },
          ],
          images: [W + "handelnine-1.jpg", W + "handelnine-2.jpg", W + "handelnine-3.jpg"],
          screens: ["feed", "cover", "stats"],
          accent: "#f26b3a",
          tag: "Rails · Kafka",
          href: "https://handelnine.com",
        },
        {
          name: "Hopin",
          tagline: "Virtual events, measured properly.",
          kind: "Software Engineer, Integration POD · UK (Remote)",
          summary:
            "Built analytics dashboards that *improved event performance tracking by 25%* and CRM integrations with Salesforce and HubSpot. Automated workflows with Tray.io and Zapier, and [introduced Sorbet type checking] to the Ruby codebase.",
          stats: [
            { value: 40, suffix: "%", label: "less manual data processing" },
            { value: 30, suffix: "%", label: "fewer runtime errors" },
            { value: 25, suffix: "%", label: "better event tracking" },
          ],
          images: [W + "hopin-1.jpg", W + "hopin-2.jpg", W + "hopin-3.jpg"],
          screens: ["cover", "stats", "feed"],
          accent: "#6b5bff",
          tag: "CRM integrations",
          href: "https://hopin.com",
        },
        {
          name: "Paved",
          tagline: "Newsletter sponsorships at scale.",
          kind: "Software Engineer · New York (Remote)",
          summary:
            "Integrated a private Ruby gem supporting [20+ Email Service Providers] such as MailChimp, SendGrid and MailJet. Built a common service class for consistent API error handling, and *added OTP-based multi-factor authentication*.",
          stats: [
            { value: 20, suffix: "+", label: "ESPs supported" },
            { value: 50, suffix: "%", label: "faster new integrations" },
          ],
          images: [U + "1596526131083-e8c633c948d2", U + "1557200134-90327ee9fafa", W + "aboutme.jpg"],
          screens: ["detail", "cover", "feed"],
          accent: "#2f6fed",
          tag: "Ruby gem",
        },
        {
          name: "FeedOps",
          tagline: "Marketplace orders, fulfilled faster.",
          kind: "Backend Engineer · Adelaide (Remote)",
          summary:
            "Led API integrations across Amazon and eBay, *improving order and fulfilment workflows by 35%*. Built live product and order updates, managed background job scheduling, and shipped [real-time customer–admin chat with Action Cable].",
          stats: [
            { value: 35, suffix: "%", label: "smoother fulfilment" },
            { value: 30, suffix: "%", label: "faster response times" },
          ],
          images: [U + "1553413077-190dd305871c", U + "1586528116311-ad8dd3c8310d", U + "1498050108023-c5249f4df085"],
          screens: ["cover", "detail", "stats"],
          accent: "#1f9d55",
          tag: "Action Cable",
        },
      ]}
      sections={["cover", "hello", "education", "skills", "projects", "cases", "thanks"]}
      thanks="Thank you"
      email="sametejani123@gmail.com"
      links={[
        { label: "LinkedIn", href: "https://www.linkedin.com/in/soham-tejani-160171191/" },
        { label: "GitHub", href: "https://github.com/soham-tejani" },
        { label: "Resume (PDF)", href: "./assets/Soham-Tejani-Resume.pdf" },
        { label: "+91 78741 73543", href: "tel:+917874173543" },
      ]}
      letter={
        "Thanks for scrolling this far.\n\nIf you're building a product that needs to scale without falling over, from APIs and integrations to real-time pipelines, I'd love to hear about it.\n\nI'm open to select opportunities and always happy to talk Rails, React or architecture."
      }
      signature="Soham"
    />
  )
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
