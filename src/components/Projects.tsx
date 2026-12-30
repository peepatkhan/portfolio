import Image from "next/image";
import { FaExternalLinkAlt } from "react-icons/fa";

const roobillFeatures = [
  "Record a card charge by typing it in chat, like a message to a friend",
  "Track several cards, including cards that share one credit limit",
  "Follow installment plans: current month and amount remaining",
  "Get a summary for each billing cycle and reminders before the due date",
  "Categorize spending automatically and compare it month by month",
  "Estimate how long paying only the minimum takes, and the interest",
  "Edit or delete records in a web app opened from the chat",
];

const roobillStack = ["TypeScript", "Hono", "React", "LINE LIFF", "PostgreSQL", "Drizzle", "Cloudflare Workers"];

const experiences = [
  {
    title: "Real Estate CRM",
    stack: "Kotlin, Spring Boot, PostgreSQL, Next.js",
    tasks: [
      "Recurring payment collection: direct debit and card files for several Thai banks",
      "Migrated reports from the legacy system to PDF and Excel",
      "Billing features: invoices, credit notes and VAT rate settings",
      "Built a tool that produces the Thai user manual with screenshots",
    ],
  },
  {
    title: "Construction Management System",
    stack: "Java, Kotlin, Spring Boot, PostgreSQL, React",
    tasks: [
      "Built an offline-first inspection web app: QC checklists, photos, signatures, QR scan and sync",
      "Added verify codes and QR codes to check printed documents",
      "Developed purchasing and contract features with approval flows",
      "Connected the system with ERP and other internal systems",
    ],
  },
  {
    title: "Delegation of Authority System",
    stack: "Kotlin, Spring Boot, PostgreSQL, Next.js",
    tasks: [
      "Calculated approval flows, including acting and delegated approvers",
      "Synchronized employee data from another system",
      "Added API monitoring logs, Excel export and email with OAuth",
    ],
  },
];

const card = "bg-neutral-50/50 dark:bg-neutral-900/50 backdrop-blur-sm border border-neutral-300 dark:border-gray-800 rounded-2xl p-8 hover:border-neutral-400 dark:hover:border-gray-600 transition-all duration-300";
const heading = "text-2xl font-semibold mb-8 text-neutral-800 dark:text-gray-200 underline underline-offset-8 decoration-4 decoration-neutral-500 dark:decoration-gray-500";

export function Projects() {
  return (
    <>
      <div id="projects" className="max-w-6xl mx-auto mb-20 animate-fade-in-up scroll-mt-24" style={{ animationDelay: "0.6s" }}>
        <div className={card}>
          <h2 className={heading}>Personal Project</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div>
              <a href="https://roobill.com" target="_blank" rel="noopener noreferrer" className="group block">
                <div className="rounded-xl overflow-hidden border border-neutral-300 dark:border-gray-700 group-hover:border-neutral-400 dark:group-hover:border-gray-500 transition-all duration-300">
                  <Image src="/work-roobill.png" alt="RooBill landing image" width={1200} height={630} className="w-full h-auto" />
                </div>
                <div className="flex items-center gap-2 mt-4 text-neutral-600 dark:text-gray-400 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors">
                  <span>roobill.com</span>
                  <FaExternalLinkAlt className="text-sm" />
                </div>
              </a>
              <div className="flex flex-wrap gap-2 mt-4">
                {roobillStack.map((name) => (
                  <span key={name} className="text-sm px-3 py-1 rounded-full bg-neutral-200 dark:bg-neutral-800 text-neutral-600 dark:text-gray-400">{name}</span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-neutral-800 dark:text-gray-200 mb-2">RooBill (Creditor)</h3>
              <p className="text-neutral-600 dark:text-gray-400 mb-4">A LINE chatbot that tracks credit card spending before the bill arrives. I designed and built it myself.</p>
              <ul className="list-disc pl-5 space-y-2 text-neutral-600 dark:text-gray-400">
                {roobillFeatures.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div id="experience" className="max-w-6xl mx-auto mb-20 animate-fade-in-up scroll-mt-24" style={{ animationDelay: "0.6s" }}>
        <div className={card}>
          <h2 className={heading}>Experience</h2>
          <p className="text-neutral-600 dark:text-gray-400 mb-6">Client systems I have worked on with the team at Smart Shift Solution.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {experiences.map(({ title, stack, tasks }) => (
              <div key={title} className="bg-neutral-100 dark:bg-neutral-800 rounded-xl border border-neutral-300 dark:border-gray-700 p-5">
                <h3 className="text-lg font-semibold text-neutral-800 dark:text-gray-200 mb-1">{title}</h3>
                <p className="text-sm text-neutral-500 dark:text-gray-500 mb-4">{stack}</p>
                <ul className="list-disc pl-5 space-y-2 text-sm text-neutral-600 dark:text-gray-400">
                  {tasks.map((task) => (
                    <li key={task}>{task}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
