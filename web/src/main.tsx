import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import MarginaliaPortfolioTemplate from "./marginalia-portfolio-template"
import { EXPERIENCE } from "./profile"

// Image paths are relative to the built index.html at the repo root.
const W = "./assets/work/"
const L = W + "logos/"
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
      bio={
        "I'm a Senior Software Engineer based in Surat, India, with " +
        EXPERIENCE +
        " of experience designing and delivering high-performance web applications with *Ruby on Rails, React and GraphQL*. My work spans microservices, third-party API integrations and test-driven development, from unifying more than seven advertising platforms to [event-driven Kafka pipelines that process millions of records every day]. I also mentor engineers, contribute to architectural decisions and hold a high bar for clean, well-tested code."
      }
      educationIntro={EXPERIENCE + " across three companies and five client products in Australia, the US and the UK, built on a degree in Computer Engineering."}
      education={[
        { title: "Sr. Software Engineer", place: "Momentive Software, Pune (Remote)", period: "Jul 2025 — Present", circled: true },
        { title: "Sr. Software Engineer", place: "Tagline Infotech LLP, Surat", period: "Jul 2020 — Present" },
        { title: "Software Engineer", place: "LogicUs Solutions, Surat", period: "Jul 2019 — Jul 2020" },
        { title: "B.E. Computer Engineering", place: "SSAIET, Gujarat Technological University", period: "2016 — 2020", circled: true },
      ]}
      cvUrl="https://sohamtejani.com/assets/Soham-Tejani-Resume.pdf"
      cvNote="scan for my resume"
      languages={[]}
      tools={[
        { name: "Ruby", mark: "Rb", logo: L + "ruby.png", bg: "#ffffff", fg: "#cc342d", note: "my primary language since day one" },
        { name: "Rails", mark: "RoR", logo: L + "rails.png", bg: "#ffffff", fg: "#cc0000", note: "MVC, microservices and domain-driven design" },
        { name: "React", mark: "Re", logo: L + "react-js.png", bg: "#20232a", fg: "#61dafb", note: "data-rich reporting UIs with Redux and GraphQL" },
        { name: "PostgreSQL", mark: "Pg", logo: L + "postgresql.png", bg: "#ffffff", fg: "#336791", note: "queries tuned for 2M-row datasets" },
        { name: "MySQL", mark: "My", logo: L + "mysql.png", bg: "#ffffff", fg: "#00758f", note: "relational modelling and query optimisation" },
        { name: "Kafka", mark: "Kf", logo: L + "kafka.png", bg: "#ffffff", fg: "#231f20", note: "event streaming for 2M+ products a day" },
        { name: "Docker", mark: "Dk", logo: L + "docker.png", bg: "#ffffff", fg: "#2496ed", note: "containerised development and deployment" },
        { name: "AWS", mark: "AWS", logo: L + "aws.png", bg: "#ffffff", fg: "#ff9900", note: "with Google Cloud, Heroku and DigitalOcean" },
      ]}
      toolNote="hover a tool"
      skillsIntro="Back-end focused and full-stack in practice: scalable APIs, real-time systems, thorough test suites and the observability that keeps production healthy."
      skills={[
        "Ruby on Rails", "React & Redux", "GraphQL APIs", "Microservices", "Apache Kafka", "Sidekiq & Redis",
        "PostgreSQL & MySQL", "Elasticsearch", "RSpec & Capybara", "TDD", "AWS & Docker", "Datadog & OpenTelemetry",
      ]}
      books={[]}
      projectsNote="products I've helped build"
      projects={[
        {
          name: "Digivizer",
          tagline: "Social, paid and web analytics in one place.",
          kind: "Sr. Software Engineer · Sydney (Remote)",
          summary:
            "Built data-rich reporting views in React and Redux, with charts and tables covering a full year of history. Designed GraphQL APIs backed by Protocol Buffers, *reducing payload sizes by 30%*, and integrated [seven-plus paid advertising platforms], including Google, Meta, LinkedIn, Bing and Twitter.",
          challenge: "Keep seven ad platform APIs reliable through constant version and schema changes.",
          stats: [
            { value: 90, suffix: "%", label: "fewer API failures within 3 months" },
            { value: 30, suffix: "%", label: "smaller API payloads" },
            { value: 50, suffix: "%", label: "better operational insight from reporting" },
          ],
          images: [W + "digivizer-1.jpg", W + "digivizer-2.jpg", W + "digivizer-3.jpg"],
          screens: ["stats", "cover", "detail"],
          accent: "#18c3a5",
          tag: "React · GraphQL",
          href: "https://digivizer.com/",
        },
        {
          name: "HandelNine",
          tagline: "Multi-marketplace commerce, kept in sync.",
          kind: "Sr. Software Engineer · Delaware (Remote)",
          summary:
            "Introduced Apache Kafka for [reliable, event-driven processing of more than two million products a day]. Built scheduled inventory reconciliation across eBay and Facebook Marketplace, optimised SQL over datasets of two million rows, and *extended the Spree e-commerce engine* for bespoke business rules.",
          challenge: "Keep millions of listings consistent across marketplaces without drift.",
          stats: [
            { value: 2, suffix: "M+", label: "products processed daily" },
            { value: 40, suffix: "%", label: "higher inventory sync accuracy" },
            { value: 30, suffix: "%", label: "faster query execution" },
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
            "Delivered analytics dashboards that *improved event performance tracking and engagement by 25%*, and built CRM integrations with Salesforce and HubSpot. Automated recurring workflows with Tray.io and Zapier, and [introduced Sorbet type checking] to the Ruby codebase.",
          stats: [
            { value: 40, suffix: "%", label: "less manual data processing" },
            { value: 30, suffix: "%", label: "fewer runtime errors" },
            { value: 25, suffix: "%", label: "better event tracking and engagement" },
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
            "Integrated a private Ruby gem that connects the platform to [more than 20 email service providers], including Mailchimp, SendGrid and Mailjet. Built a shared service layer for consistent API error handling and responses, and *strengthened account security with OTP-based multi-factor authentication*.",
          stats: [
            { value: 20, suffix: "+", label: "email providers supported" },
            { value: 50, suffix: "%", label: "less time per new integration" },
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
            "Led marketplace integrations with Amazon and eBay, *making order and fulfilment workflows 35% more efficient*. Built real-time product, order and fulfilment updates, ran the background job platform, and delivered [live customer support chat with Rails Action Cable].",
          stats: [
            { value: 35, suffix: "%", label: "more efficient order fulfilment" },
            { value: 30, suffix: "%", label: "faster support response times" },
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
        { label: "Resume", href: "./resume.html" },
        { label: "+91 78741 73543", href: "tel:+917874173543" },
      ]}
      letter={
        "Thank you for taking the time to read this far.\n\nIf you're building a product that has to scale reliably, from APIs and integrations to real-time data pipelines, I'd be glad to hear about it.\n\nI'm open to select opportunities and always happy to talk Rails, React or system architecture."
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
