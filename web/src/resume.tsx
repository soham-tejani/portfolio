import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import SidebarPortfolioTemplate from "./sidebar-portfolio-template"
import { EXPERIENCE } from "./profile"

// Content follows assets/Soham-Tejani-Resume.pdf. Paths are relative to the
// built resume.html at the repo root.
const PDF = "./assets/Soham-Tejani-Resume.pdf"

// Hand-drawn cursive "Soham" (one subpath per stroke, 52 units tall, baseline
// at y=38). The template animates it as if written with a pen.
const SIGNATURE = {
  width: 104,
  d: [
    "M22 13 C19 8 9 8 8 14 C7 20 21 21 21 29 C21 36 11 40 4 35",
    "M38 28 C36 24 28 24 27 31 C26 37 35 39 37 33 C38 30 37 27 35 26 C38 28 41 29 43 27",
    "C46 22 50 12 48 9 C46 7 43 10 43 16 L43 38 C44 30 47 26 50 26 C54 26 54 30 54 34 C54 37 56 38 58 36",
    "M68 28 C66 24 59 25 59 32 C59 37 66 38 68 31 L68 26 C68 30 67 35 68 37 C69 38 71 38 73 35",
    "C74 29 75 26 76 26 C76 30 76 34 76 38 C76 30 79 26 81 26 C84 26 84 30 84 38 C84 30 87 26 89 26 C92 26 92 30 92 35 C92 38 95 38 98 35",
    "M6 45 C30 42 70 42 100 44",
  ].join(" "),
}

function Resume() {
  return (
    <SidebarPortfolioTemplate
      name="Soham Tejani"
      role="Sr. Software Engineer"
      bio="Designing and delivering scalable, high-performance web applications with Ruby on Rails, React, PostgreSQL and MySQL."
      avatarSrc="./assets/work/portrait.jpg"
      signaturePath={SIGNATURE}
      details={[
        { icon: "pin", label: "Surat, Gujarat, India" },
        { icon: "briefcase", label: EXPERIENCE + " of professional experience" },
        { icon: "globe", label: "Remote and on-site" },
      ]}
      socials={[
        { label: "LinkedIn", href: "https://www.linkedin.com/in/soham-tejani-160171191/", icon: "linkedin" },
        { label: "GitHub", href: "https://github.com/soham-tejani", icon: "github" },
        { label: "Portfolio", href: "https://sohamtejani.com/", icon: "globe" },
      ]}
      email="sametejani123@gmail.com"
      cvUrl={PDF}
      headline="Sr. Software Engineer"
      tagline="Microservices, API integrations and test-driven development: dependable software for clients, and mentorship for the engineers who build it."
      heroQuips={["deployed ✓", "specs green", "Kafka lag: 0", "merged to main", "code review done"]}
      about={[
        "I'm a Senior Software Engineer with " +
          EXPERIENCE +
          " of experience designing, building and maintaining scalable, high-performance web applications with Ruby on Rails, React, PostgreSQL and MySQL.",
        "I specialise in microservices architecture, third-party API integrations and test-driven development. I focus on delivering reliable, efficient solutions that serve clients' goals, while mentoring engineers and contributing to technical direction.",
      ]}
      keySkills={["Ruby on Rails", "React", "GraphQL", "Kafka", "TDD", "API integrations", "Microservices"]}
      experience={[
        {
          company: "Momentive Software",
          logo: { color: "#e5553b", glyph: "orbit" },
          roles: [
            {
              title: "Sr. Software Engineer",
              type: "Remote · Pune, Maharashtra",
              start: "Jul 2025",
              end: "Present",
              highlights: [
                "Lead the design, development and maintenance of mission-critical Ruby on Rails applications and APIs, applying MVC, microservices and domain-driven design for scalability, performance and security.",
                "Build front-end features in React and expose data through GraphQL for efficient, highly available querying.",
                "Review code with automated quality gates in GitHub Actions and Codecov, and mentor junior engineers to raise the team's skills and productivity.",
                "Champion test-driven development with comprehensive RSpec and Capybara suites.",
                "Serve as a technical authority in architecture discussions and resolve complex production issues through in-depth debugging.",
              ],
              skills: ["Ruby on Rails", "Microservices", "React", "GraphQL", "TDD"],
            },
          ],
        },
        {
          company: "Tagline Infotech LLP",
          logo: { color: "#2f6fed", glyph: "hash" },
          roles: [
            {
              title: "Sr. Software Engineer",
              type: "On-site · Surat, Gujarat",
              start: "Jul 2020",
              end: "Present",
              highlights: [
                "Lead development of mission-critical Ruby on Rails applications and APIs built on MVC, microservices and domain-driven design.",
                "Deliver React front ends backed by GraphQL APIs for efficient, highly available data access.",
                "Maintain code quality through structured reviews, with automated testing and coverage in GitHub Actions and Codecov.",
                "Promote test-driven development with RSpec and Capybara, contribute to architecture decisions and mentor junior developers.",
              ],
              skills: ["Ruby on Rails", "Microservices", "React", "GraphQL", "TDD"],
            },
          ],
        },
        {
          company: "LogicUs Solutions",
          logo: { color: "#8a5a2b", glyph: "cube" },
          roles: [
            {
              title: "Software Engineer",
              type: "On-site · Surat, Gujarat",
              start: "Jul 2019",
              end: "Jul 2020",
              highlights: [
                "Designed, developed and maintained Ruby on Rails applications and APIs with a focus on performance and security.",
                "Partnered with cross-functional teams to deliver high-quality solutions on schedule and within budget.",
                "Upheld coding standards and best practices, and gave code review feedback that improved quality and consistency.",
                "Applied test-driven development to keep the codebase reliable and stable.",
              ],
              skills: ["Ruby on Rails", "TDD"],
            },
          ],
        },
        {
          company: "Digivizer",
          logo: { color: "#18c3a5", glyph: "spark" },
          roles: [
            {
              title: "Sr. Software Engineer",
              type: "Project · Sydney, Australia (Remote)",
              start: "",
              end: "",
              highlights: [
                "Built and maintained React and Redux reporting views, with charts and tables covering a full year of historical data.",
                "Enhanced the Social, Paid and Web performance reporting modules, improving operational insight by 50%.",
                "Designed GraphQL APIs that use Protocol Buffers for client communication, reducing payload sizes by 30%.",
                "Integrated more than seven paid advertising APIs, including LinkedIn, Google, Meta, Bing and Twitter, and managed their version and schema changes, cutting API failures by 90% within three months.",
              ],
              skills: ["React", "GraphQL", "API integrations"],
            },
          ],
        },
        {
          company: "HandelNine",
          logo: { color: "#f26b3a", glyph: "bolt" },
          roles: [
            {
              title: "Sr. Software Engineer",
              type: "Project · Lewes, Delaware (Remote)",
              start: "",
              end: "",
              highlights: [
                "Introduced Apache Kafka for real-time, event-driven communication, improving processing reliability for more than two million products a day.",
                "Designed scheduled jobs that reconcile inventory across eBay and Facebook Marketplace, increasing sync accuracy by 40%.",
                "Built error notification systems that reduced failure recovery time by 25%.",
                "Optimised SQL queries over a two-million-product dataset, reducing execution time by 30%.",
                "Extended the Spree e-commerce engine for bespoke business requirements, and implemented role-based authorization.",
              ],
              skills: ["Ruby on Rails", "Kafka", "API integrations"],
            },
          ],
        },
        {
          company: "Paved",
          logo: { color: "#3a3f8f", glyph: "book" },
          roles: [
            {
              title: "Software Engineer",
              type: "Project · New York, NY (Remote)",
              start: "",
              end: "",
              highlights: [
                "Integrated a private Ruby gem supporting more than 20 email service providers, including Mailchimp, SendGrid and Mailjet, reducing integration time by 50%.",
                "Built a shared service layer for API communication with consistent error handling and response structures.",
                "Strengthened platform security with OTP-based multi-factor authentication.",
              ],
              skills: ["Ruby on Rails", "API integrations"],
            },
          ],
        },
        {
          company: "Hopin",
          logo: { color: "#6b5bff", glyph: "flower" },
          roles: [
            {
              title: "Software Engineer (Integration POD)",
              type: "Project · UK (Remote)",
              start: "",
              end: "",
              highlights: [
                "Developed and maintained features across the virtual events platform.",
                "Built analytics dashboards that improved event performance tracking and engagement by 25%.",
                "Delivered CRM integrations with Salesforce and HubSpot, reducing manual data processing by 40%.",
                "Built front-end components with React, jQuery and Bootstrap, and automated recurring workflows with Tray.io and Zapier, significantly reducing manual developer effort.",
                "Introduced Sorbet type checking, reducing runtime errors by 30%.",
              ],
              skills: ["Ruby on Rails", "React", "API integrations"],
            },
          ],
        },
        {
          company: "FeedOps",
          logo: { color: "#1f9d55", glyph: "leaf" },
          roles: [
            {
              title: "Backend Engineer",
              type: "Project · Adelaide, South Australia (Remote)",
              start: "",
              end: "",
              highlights: [
                "Led marketplace API integrations with Amazon and eBay, making order and fulfilment workflows 35% more efficient.",
                "Built real-time synchronisation of products, orders and fulfilments to keep data consistent across platforms.",
                "Scheduled and monitored background jobs, with attention to efficiency, error handling and security.",
                "Worked directly with customers to migrate their marketplace accounts, including order history and sales data, improving customer retention.",
                "Delivered live chat between customers and administrators with Rails Action Cable, reducing response times by 30%.",
              ],
              skills: ["Ruby on Rails", "API integrations"],
            },
          ],
        },
      ]}
      education={[
        {
          school: "SSAIET, Gujarat Technological University",
          degree: "Bachelor of Engineering, Computer Engineering",
          start: "Jul 2016",
          end: "Jul 2020",
          summary: "Navsari, Gujarat",
          logo: { color: "#1f1512", glyph: "cap" },
        },
      ]}
      skills={[
        {
          name: "Backend",
          items: [
            { name: "Ruby", level: 95 },
            { name: "Ruby on Rails", level: 95 },
            { name: "Sidekiq & Redis", level: 85 },
            { name: "Kafka", level: 75 },
            { name: "GraphQL & REST APIs", level: 88 },
            { name: "Elasticsearch", level: 70 },
          ],
        },
        {
          name: "Frontend",
          items: [
            { name: "React & Redux", level: 82 },
            { name: "JavaScript / TypeScript", level: 80 },
            { name: "HTML5 & CSS", level: 80 },
            { name: "jQuery", level: 75 },
          ],
        },
        {
          name: "Data",
          items: [
            { name: "PostgreSQL", level: 88 },
            { name: "MySQL", level: 85 },
            { name: "MongoDB", level: 65 },
            { name: "BigQuery", level: 60 },
          ],
        },
        {
          name: "Cloud & Ops",
          items: [
            { name: "Docker", level: 80 },
            { name: "AWS", level: 75 },
            { name: "Google Cloud", level: 65 },
            { name: "Kubernetes", level: 60 },
            { name: "Datadog / New Relic / OpenTelemetry", level: 75 },
          ],
        },
        {
          name: "Testing",
          items: [
            { name: "RSpec", level: 92 },
            { name: "Capybara", level: 85 },
            { name: "Selenium", level: 70 },
            { name: "VCR", level: 80 },
          ],
        },
      ]}
      contactTitle="Let's build something that scales."
      contactText="I'm open to select opportunities. Send me an email, or download my resume as a PDF from the sidebar."
      timeZone="Asia/Kolkata"
      city="Surat"
      labels={{ downloadCv: "Download Resume", experience: "Experience & Projects" }}
      accent="#e5553b"
    />
  )
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Resume />
  </StrictMode>,
)
