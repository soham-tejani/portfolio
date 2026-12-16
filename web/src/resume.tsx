import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import SidebarPortfolioTemplate from "./sidebar-portfolio-template"

// Content follows assets/Soham-Tejani-Resume.pdf. Paths are relative to the
// built resume.html at the repo root.
const PDF = "./assets/Soham-Tejani-Resume.pdf"

function Resume() {
  return (
    <SidebarPortfolioTemplate
      name="Soham Tejani"
      role="Sr. Software Engineer"
      bio="Building scalable, high-performance web applications with Ruby on Rails, React, PostgreSQL and MySQL."
      avatarSrc="./assets/work/portrait.jpg"
      details={[
        { icon: "pin", label: "Surat, Gujarat, India" },
        { icon: "briefcase", label: "5+ years in software engineering" },
        { icon: "globe", label: "Remote & onsite" },
      ]}
      socials={[
        { label: "LinkedIn", href: "https://www.linkedin.com/in/soham-tejani-160171191/", icon: "linkedin" },
        { label: "GitHub", href: "https://github.com/soham-tejani", icon: "github" },
        { label: "Portfolio", href: "https://sohamtejani.com/", icon: "globe" },
      ]}
      email="sametejani123@gmail.com"
      cvUrl={PDF}
      headline="Sr. Software Engineer"
      tagline="Microservices, API integrations and test-driven development: efficient, reliable, client-focused software, plus mentoring the team around it."
      heroQuips={["deployed ✓", "specs green", "Kafka lag: 0", "p95 → 120ms", "merged to main"]}
      about={[
        "With over 5 years of experience, I specialize in building scalable, high-performance web applications using Ruby on Rails, React, and advanced database systems like PostgreSQL and MySQL.",
        "I'm skilled in microservices architecture, API integrations, and test-driven development, and I deliver efficient, reliable, client-focused solutions while mentoring teams and driving innovation.",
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
                "Led the design, development, and maintenance of mission-critical Ruby on Rails applications and APIs, using MVC, microservices, and domain-driven design (DDD) for scalability, performance, and security.",
                "Implemented React.js for front-end development and GraphQL for efficient data querying and high availability.",
                "Conducted thorough code reviews with GitHub Actions and Codecov for automated testing and code quality, mentoring junior developers.",
                "Championed TDD with comprehensive RSpec and Capybara test suites.",
                "Acted as a technical authority, troubleshooting complex issues with advanced debugging techniques.",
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
              type: "Onsite · Surat, Gujarat",
              start: "Jul 2020",
              end: "Present",
              highlights: [
                "Led the design, development, and maintenance of mission-critical Ruby on Rails applications and APIs, using MVC, microservices, and DDD.",
                "Implemented React.js on the front end and GraphQL for efficient, highly available data querying.",
                "Conducted code reviews with GitHub Actions and Codecov, and mentored junior developers.",
                "Championed TDD with RSpec and Capybara, and contributed to architectural design discussions.",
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
              type: "Onsite · Surat, Gujarat",
              start: "Jul 2019",
              end: "Jul 2020",
              highlights: [
                "Designed, developed, and maintained Ruby on Rails applications and APIs for high performance and security.",
                "Collaborated with cross-functional teams to deliver high-quality solutions on time and within budget.",
                "Enforced best practices and coding standards, and ran code reviews for quality and consistency.",
                "Implemented test-driven development for reliable, stable code.",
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
                "Developed and maintained front-end pages in React.js and Redux, with graphs, charts and tables over a year of historical data.",
                "Enhanced Social, Paid and Web performance reporting modules, improving operational insights by 50%.",
                "Developed GraphQL APIs with Protocol Buffers for client communication, reducing payload sizes by 30%.",
                "Integrated 7+ paid ad provider APIs (LinkedIn, Google, Meta, Bing, Twitter and more), managing version and schema changes and reducing API failures by 90% within 3 months.",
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
                "Introduced Apache Kafka for real-time, event-driven communication, increasing processing reliability for 2M+ daily products.",
                "Designed cron jobs reconciling inventory across eBay and Facebook Marketplace, boosting sync accuracy by 40%.",
                "Developed error notification systems, reducing failure recovery times by 25%.",
                "Optimized SQL over 2M-product datasets, reducing execution time by 30%.",
                "Customized Spree behaviour via monkey patching, and implemented role-based authorization.",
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
                "Integrated a private Ruby gem supporting 20+ Email Service Providers (MailChimp, SendGrid, MailJet), reducing implementation time by 50%.",
                "Built a common service class for API communication with consistent error handling and response structures.",
                "Enhanced platform security with OTP-based multi-factor authentication.",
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
                "Developed and maintained features of the event platform.",
                "Created analytics dashboards, improving event performance tracking and engagement by 25%.",
                "Developed CRM integrations (Salesforce, HubSpot), reducing manual data processing by 40%.",
                "Built front-end components with React.js, jQuery and Bootstrap, and automated workflows with Tray.io and Zapier.",
                "Implemented Sorbet type checking, reducing runtime errors by 30%.",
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
                "Led API integrations across Amazon and eBay, improving order and fulfillment workflows by 35%.",
                "Built live updates of products, orders and fulfillments for high redundancy across platforms.",
                "Managed, scheduled and monitored background jobs with attention to efficiency, error handling and security.",
                "Migrated customer marketplaces, including order histories and sales data, increasing customer retention.",
                "Implemented customer–admin live chat with Rails Action Cable, reducing response times by 30%.",
              ],
              skills: ["Ruby on Rails", "API integrations"],
            },
          ],
        },
      ]}
      education={[
        {
          school: "SSAIET, Gujarat Technological University",
          degree: "Bachelor in Computer Engineering",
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
      contactText="Open to select opportunities. Email me, or download the PDF resume from the sidebar."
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
