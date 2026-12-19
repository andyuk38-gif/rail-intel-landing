/**
 * Phase 3 per-page SEO — titles, descriptions, FAQs and internal links
 * for add-ons and features that do not carry them inline in site.mjs.
 */

export const seoExtensions = {
  /* --------------------------------------------------------------- add-ons */

  "task-assignment": {
    seoTitle: "Rail Task Assignment Software | Follow-up Actions on Records",
    seoDescription:
      "Assign owned follow-up actions to rail staff, link tasks to employee records and track completion from the dashboard — so findings do not live in email.",
    seoKeywords: "rail task management, competence follow-up, safety action tracking, employee record tasks",
    faq: [
      {
        question: "Can tasks be linked to an employee record?",
        answer:
          "Yes. Each task can optionally reference the employee it concerns, so follow-ups stay visible on the profile and in the company-wide task list.",
      },
      {
        question: "Who can raise and complete tasks?",
        answer:
          "Any user in the company can raise a task when the module is active. Assignees update status from open through to completion according to their permissions.",
      },
      {
        question: "How do you get notified of a task?",
        answer:
          "When a task is assigned to you, Rail Intel's communications hub picks it up and notifies you by email and with an in-app system notification, so the follow-up reaches you even if you are not already in the application.",
      },
    ],
    relatedLinks: [],
  },

  "safety-briefs": {
    seoTitle: "Rail Safety Briefs Software | Attendance Evidence per Employee",
    seoDescription:
      "Record rail safety brief attendance per employee with delivery method and provider — in person or remote — for audit-ready evidence on every record.",
    seoKeywords: "rail safety briefs, safety briefing records, competence compliance, driver briefing evidence",
    faq: [
      {
        question: "Does Safety Briefs track individual attendance?",
        answer:
          "Yes. Each brief is recorded against the employee, not a circulation list, with delivery method and provider details where applicable.",
      },
      {
        question: "Does briefing coverage appear in reporting?",
        answer:
          "When the module is active, safety-brief coverage surfaces in Reporting alongside medical and competency metrics.",
      },
    ],
    relatedLinks: [],
  },

  "trainee-driver": {
    seoTitle: "Trainee Driver Programme Software | Rail Intel Trainee Module",
    seoDescription:
      "Run a full rail trainee driver programme: policies, schedules, cohorts, enrolment, training cycles, portfolios, train logs and signed feedback.",
    seoKeywords: "trainee driver software rail, driver training programme, trainee hours rail, competence portfolio",
    faq: [
      {
        question: "What is included in the Trainee Driver module?",
        answer:
          "Policies and agreements, training schedules with automatic calendar projection, groups, enrolment, training-cycle assignment and a live trainee portfolio with train logs and reporting.",
      },
      {
        question: "Does core Rail Intel already track trainee hours?",
        answer:
          "Yes. Experience Records cover trainee hours and daylight or darkness progress. The Trainee Driver module adds programme management around that core capability.",
      },
      {
        question: "How are bank holidays and non-working days excluded from the training schedule?",
        answer:
          "When you set a start date for a training schedule, Rail Intel projects the full pathway forward from that day. Upcoming bank holidays are picked up automatically, and each module's working-day rules determine which days count as training days, weekends and other non-working days are skipped so sessions are not placed on them. The calendar updates instantly, with holidays and skipped days marked, so you do not need to rebuild the timeline manually when a bank holiday changes.",
      },
    ],
    relatedLinks: [
      { name: "Competency & Cycles", href: "features/competency-cycles.html" },
      { name: "QA Verifications", href: "products/qa-verifications.html" },
    ],
  },

  "driver-reports": {
    seoTitle: "Driver Reports for Rail | Signed Operational Event Records",
    seoDescription:
      "Capture structured, signed driver reports with operational context — turn, headcode and conditions — exportable to your investigations system.",
    seoKeywords: "driver report software rail, operational event report, signed driver statement, rail investigations export",
    faq: [
      {
        question: "What does a driver report capture?",
        answer:
          "Structured operational context, turn, headcode, conditions and narrative, signed by the driver and retained on their employee record.",
      },
      {
        question: "Can reports export to Investigations?",
        answer:
          "Where the Investigations connector is configured, driver reports can export to Rail Intel Investigations without re-keying.",
      },
    ],
    relatedLinks: [],
  },

  "leave-absence": {
    seoTitle: "Rail Leave & Absence Software | Entitlements with Audit Trail",
    seoDescription:
      "Track rail leave entitlements, sickness and absence with manager approval, balances on the employee record and reporting that sits beside competence data. Managing for Attendance is fully flexible: set your parameters and the system monitors sickness.",
    seoKeywords: "rail leave absence, driver absence management, managing for attendance, competence return to work, safety critical absence",
    faq: [
      {
        question: "Can an employee request leave?",
        answer:
          "Yes. Employees can request leave. Once submitted, the assigned manager is alerted by email and system notification to approve or reject the request.",
      },
      {
        question: "How flexible is leave year policy configuration?",
        answer:
          "The leave year and its policy are configurable, so the module reflects how your organisation actually operates. You set entitlements, carry-over rules and how absence types are handled; those settings drive the balances maintained on each employee record and the reporting available across the company.",
      },
      {
        question: "Why is absence tracked beside competence?",
        answer:
          "Long-term absence can affect fitness to work. Holding leave data on the same record as competency and medicals keeps return-to-work decisions visible.",
      },
      {
        question: "Is there an approval workflow?",
        answer:
          "Yes. Employees raise requests; assessing managers approve according to permissions, with email notification and a full audit trail on the record.",
      },
      {
        question: "How does Managing for Attendance work?",
        answer:
          "Managing for Attendance is fully flexible. You set your company parameters — days in a row, incidents within a period, days in a rolling window, and how long a completed stage stays current — and the system monitors sickness against them. When a trigger is reached, the driver manager is emailed and the employee receives the Stage 1 letter.",
      },
      {
        question: "Can we change the Managing for Attendance triggers?",
        answer:
          "Yes. The triggers apply to your company only. You set the parameters, save them, and Rail Intel monitors attendance against those settings. Stage 1 is informal; later stages follow the same company expiry and notice rules.",
      },
      {
        question: "Is Leave & Absence part of core Rail Intel or a purchased add-on?",
        answer:
          "Leave & Absence is a purchased add-on module, not part of core Rail Intel CMS. Core covers competency, medicals and workforce records; this module adds entitlements, leave requests, approval workflow, absence reporting and Managing for Attendance on the same employee record when you activate it from the in-app Add-ons library. Like other add-ons, it can be trialled for 14 days or subscribed annually.",
      },
    ],
    relatedLinks: [
      { name: "Medicals & Licences", href: "features/medicals-licensing.html" },
    ],
  },

  "medication-checks": {
    seoTitle: "Rail Medication Checks | Declarations on the Medical Record",
    seoDescription:
      "Medication declarations and occupational health outcomes on the rail medical record, with optional employee self-submission and manager review.",
    seoKeywords: "rail medication declaration, fitness for duty medication, occupational health rail, medical record software",
    faq: [
      {
        question: "What does the Medication Checks add-on provide?",
        answer:
          "Medication Checks adds medication declaration and occupational health check workflows to the medical record, including optional employee self-submission for manager review. It is a separate paid module. Core Rail Intel already includes the medical section and company Medicals page without it.",
      },
      {
        question: "Can employees submit their own declarations?",
        answer:
          "Optionally. Employees can submit a declaration for manager review, keeping medication position with fitness data on the record.",
      },
    ],
    relatedLinks: [],
  },


  /* ------------------------------------------------------------- features */

  "tunnel-mode": {
    seoTitle: "Tunnel Mode for In-Cab Assessment | Rail Intel",
    seoDescription:
      "Dark, dimmable in-cab assessing for rail — one-tap dark mode and manual brightness on tablet so assessors cut windscreen glare in tunnels and at night.",
    seoKeywords: "in-cab assessment dark mode, tunnel assessment rail, cab assessing software, windscreen glare tablet",
    faq: [
      {
        question: "Does Tunnel Mode detect tunnels automatically?",
        answer:
          "No. The assessor switches dark mode and adjusts brightness manually, designed for the person in the cab to decide when glare is a problem.",
      },
      {
        question: "Which devices support brightness control?",
        answer:
          "Mobile and tablet assessments include a brightness slider under the header, from full daylight down to a cab-friendly level.",
      },
      {
        question: "Do assessors need to change device settings?",
        answer:
          "No. When an assessment starts on a mobile or tablet, Rail Intel prompts the assessor to switch to dark mode in the app, there is no need to open the device settings. A brightness slider under the assessment header lets them dim the screen further, to the level they need, without leaving the assessment.",
      },
      {
        question: "Why don't I see the cab safety warning on my laptop?",
        answer:
          "The cab safety notice is shown at the start of an assessment on mobile and tablet only. Rail Intel surfaces it when you are assessing in the cab on a portable device, where windscreen glare from a bright screen is a genuine risk. Most assessors complete in-cab work on a tablet; laptop assessments, which are usually done away from the cab, do not trigger the prompt.",
      },
      {
        question: "Is Tunnel Mode a paid add-on?",
        answer:
          "No. Tunnel Mode is included in core Rail Intel at no extra cost. Safety-related assessment features are part of the standard platform, we do not charge separately for tools that help assessors work safely in the cab.",
      },
    ],
    relatedLinks: [],
  },

  "communications-hub": {
    seoTitle: "Rail Communications Hub | Automated Emails & System Notifications",
    seoDescription:
      "Automate alert emails and in-app system notifications from conditional rules — competency expiries, medical renewals, incidents, welfare follow-up and on-record messaging.",
    seoKeywords:
      "rail competency notifications, automated compliance alerts, workforce email notifications, system notifications rail software",
    faq: [
      {
        question: "What triggers automated communications in Rail Intel?",
        answer:
          "Conditional rules across competency, medicals, licensing, incidents, monitoring and messaging drive both email alerts and in-app system notifications when configured criteria are met.",
      },
      {
        question: "Can we control the emails that are sent?",
        answer:
          "You control which events trigger communications and who receives them through permissions and module configuration. Email template wording is maintained by Rail Intel, companies do not create or override templates in Administration.",
      },
    ],
    relatedLinks: [],
  },

  "printable-profile": {
    seoTitle: "Printable Rail Employee Profiles | Rail Intel",
    seoDescription:
      "Generate full-colour, print-friendly or dark-mode employee profiles from live rail competence records — with a data protection checkpoint before print or PDF export.",
    seoKeywords:
      "rail employee profile print, competence profile PDF, printable driver record, audit employee profile, GDPR employee profile",
    faq: [
      {
        question: "Can I print an employee profile?",
        answer:
          "Yes. Rail Intel generates a full-colour brochure, print-friendly layout or dark-mode PDF from the live record. A data protection notice and confirmation are required before the print dialog opens.",
      },
      {
        question: "How does Rail Intel support data protection when printing?",
        answer:
          "Before export, users see a data protection notice and must confirm they have a lawful basis and business need to handle the information. The notice references UK GDPR and the Data Protection Act 2018, and the same checkpoint applies for international deployments under your applicable data protection laws.",
      },
      {
        question: "What data is included on the profile?",
        answer:
          "The profile draws from the live record, competencies, medicals, licensing and supporting sections in one document, generated at the moment you create it.",
      },
      {
        question: "What is the difference between full-colour, print-friendly and dark mode?",
        answer:
          "Full-colour is branded for formal packs and on-screen circulation. Print-friendly is plain black on white to save ink on paper. Dark mode is high-contrast for reading as a PDF on screen and is not recommended for printing. All three use the same underlying record data.",
      },
    ],
    relatedLinks: [],
  },

  "profile-lock": {
    seoTitle: "Employee Profile Lock for Rail Investigations | Rail Intel",
    seoDescription:
      "Company administrators can lock rail employee profiles to preserve a point-in-time record for ORR, RAIB or internal investigations, with a required reason and full audit trail.",
    seoKeywords:
      "rail employee profile lock, investigation evidence preservation, ORR audit record, RAIB investigation, competence record freeze",
    faq: [
      {
        question: "Who can lock an employee profile?",
        answer:
          "Only a company administrator can lock or unlock a profile. General users cannot apply or release a lock.",
      },
      {
        question: "What happens while a profile is locked?",
        answer:
          "Every section of the record becomes read-only for all users, medicals, competence, training, incidents, cycles, notes and documents cannot be added, changed or deleted until an administrator unlocks the profile.",
      },
      {
        question: "Is a reason recorded when a profile is locked?",
        answer:
          "Yes. The administrator must enter a reason before the lock is applied. The lock, their name and the reason are written to the audit trail.",
      },
      {
        question: "Why does Rail Intel include profile lock?",
        answer:
          "When an employee record may become material to an investigation, its evidential value depends on it not changing while reviewers examine it. Profile lock supports that requirement for inquiries led by the Office of Rail and Road (ORR), the Rail Accident Investigation Branch (RAIB) and your own internal investigations. During a RAIB inquiry, your organisation nominates a Single Point of Contact (SPOC), the person investigators liaise with on evidence and access. In Rail Intel CMS, that responsibility sits with the company administrator: only they can apply or release a profile lock, and they must record a documented reason when they do. The record is then preserved at a point in time and every section becomes read-only until the lock is released. That gives regulators, investigators and your assurance team a stable artefact to work from, not a record that has been amended under review.",
      },
      {
        question: "What is a SPOC in a RAIB inquiry?",
        answer:
          "SPOC stands for Single Point of Contact. During a RAIB inquiry, your organisation nominates a SPOC as the person investigators liaise with on evidence and access. That role would normally be the company administrator, the same role that applies and releases profile lock in Rail Intel CMS.",
      },
    ],
  },

  "medicals-licensing": {
    seoTitle: "Rail Medicals & Licences Software | ORR Medicals and Licences",
    seoDescription:
      "Track ORR medicals, fitness status, train driving licences, categories and complementary certificates with expiry monitoring before anyone signs on.",
    seoKeywords: "rail medical records, ORR medical, train driving licence software, complementary certificate rail",
    faq: [
      {
        question: "What happens when a medical or licence expires?",
        answer:
          "Expired or unfit medicals mark the employee as not safe to work, surfacing on the dashboard and in reporting rather than waiting to be noticed manually.",
      },
      {
        question: "Are complementary certificates supported?",
        answer:
          "Yes. Part B certificates are held with the licence, covering infrastructure, traction and routes the driver is certified for.",
      },
      {
        question: "What happens if a licence is in poor condition and cannot be digitally scanned?",
        answer:
          "If the image cannot be read reliably, you enter the licence details manually. The record remains complete without depending on the scan.",
      },
      {
        question: "Can I photograph a licence using a phone or tablet?",
        answer:
          "Yes. You can capture the licence on a mobile device or tablet. Rail Intel checks the image and gives you the opportunity to crop it before submission.",
      },
      {
        question: "What if the ORR doctor or psychologist is not listed when recording a medical?",
        answer:
          "If the assessing clinician is not yet on the register, company administrators can add them from the medical form, keeping your panel current without waiting for a system update.",
      },
    ],
    relatedLinks: [],
  },

  "incidents-monitoring": {
    seoTitle: "Rail Incidents & Monitoring | CDPs Linked to Competence",
    seoDescription:
      "Record rail incidents, allocate them to people, raise competence development plans and performance support — one thread from event to close-out.",
    seoKeywords: "rail incident management, competence development plan, CDP monitoring, performance support plan rail",
    faq: [
      {
        question: "How do incidents connect to competence?",
        answer:
          "Incidents allocate to employees and can raise competence development plans on the Monitoring tab, keeping the thread from event to improvement visible.",
      },
      {
        question: "Is CDP monitoring a separate add-on?",
        answer:
          "No. Monitoring and CDPs are core Rail Intel. See the CDP Monitoring feature page for carryover and permissions detail.",
      },
      {
        question: "What details are captured when recording an incident?",
        answer:
          "Each incident records type, severity, date, a summary of what happened and the action taken, then can be allocated to the employees involved so it appears on their Monitoring tab.",
      },
      {
        question: "Where do I see incidents for the whole company versus one person?",
        answer:
          "The Incident Management list gives the company-wide operational picture. Allocated incidents also appear on the employee record under Monitoring & Incidents, so managers can work from either view.",
      },
      {
        question: "What are performance and support plans?",
        answer:
          "Where a trainee needs additional support or has not met a competence standard, a performance and support plan captures the reason, agreed actions and review date. Plans must be signed by both trainer and trainee, and are available on the Monitoring tab when the Trainee Driver module is active.",
      },
      {
        question: "Can an open CDP carry into the next competency cycle?",
        answer:
          "Yes. If a competence development plan is still open when a continuous cycle renews, it can carry over so the development point is not lost at the cycle boundary. Closed plans stay on the record for audit.",
      },
    ],
    relatedLinks: [],
  },

  "cdp-monitoring": {
    seoTitle: "CDP Monitoring for Rail | Competence Development Plans",
    seoDescription:
      "Track rail competence development plans on the Monitoring tab, carry open CDPs across continuous cycles and govern access by company role.",
    seoKeywords: "competence development plan rail, CDP monitoring, continuous competency cycle, rail monitoring tab",
    faq: [
      {
        question: "When do open CDPs carry over at cycle renewal?",
        answer:
          "Carryover applies only where continuous cycle rules are in place. Rail Intel runs automated checks against the nested continuous requirements and the parent cycle they sit within before renewal completes. If the record qualifies, outstanding CDP items and scheduled assessment events move forward automatically. Where continuous is not configured, or those checks are not met, the system prompts you, and outstanding work is not carried over by default.",
      },
      {
        question: "Who can view and edit CDPs?",
        answer:
          "Access is controlled by company role permissions, assessors, line managers, drivers with own-record access and administrators each see what their role allows.",
      },
      {
        question: "Can more than one CDP be linked to the same incident?",
        answer:
          "No. Rail Intel enforces one competence development plan per incident. If a plan is already linked to the incident you select, creation is blocked and the system explains why, preventing duplicate development plans on the same finding.",
      },
      {
        question: "How is a CDP raised in Rail Intel?",
        answer:
          "Assessors raise a CDP from the Monitoring tab when a competence gap is identified, typically after assessment criteria are flagged or following an incident or monitoring review. Plan type, start date, duration and linked incident are captured in one form, and the end date is calculated automatically from the duration you set.",
      },
      {
        question: "Are closed CDPs retained on the employee record?",
        answer:
          "Yes. Closed plans remain on the Monitoring tab and previous cycle periods stay in history for audit. Carryover applies only to outstanding live work at renewal; completed or closed items are preserved on the record either way.",
      },
    ],
    relatedLinks: [
      { name: "Competency & Cycles", href: "features/competency-cycles.html" },
      { name: "Incidents & Monitoring", href: "features/incidents-monitoring.html" },
    ],
  },

  administration: {
    seoTitle: "Rail Intel Administration | Roles, Standards & Module Config",
    seoDescription:
      "Configure organisation structure, role permissions, competency standards, traction, routes, add-on modules and the Investigations connector — without vendor change requests.",
    seoKeywords: "rail CMS administration, competence standards configuration, role permissions rail, traction routes setup",
    faq: [
      {
        question: "Can we configure standards without custom development?",
        answer:
          "Yes. Frameworks, grading scales, company standards, timing rules, traction, routes and permissions are all configured in Administration by your administrators.",
      },
      {
        question: "How are optional modules activated?",
        answer:
          "From the in-app Add-ons library. Each module can be trialled for 14 days or subscribed annually without a separate procurement workflow.",
      },
      {
        question: "Can we tailor permissions to how our depots and teams work?",
        answer:
          "Yes. Custom job roles and granular permissions let you match access to each role, including own-record access for employees and line-manager scope so managers see only their reportees.",
      },
      {
        question: "Where are traction, routes and depots configured?",
        answer:
          "Once in Administration under Company configuration. Those values are then reused across route competence, complementary certificates and assessment records, so the vocabulary stays consistent everywhere.",
      },
      {
        question: "How does the Investigations connector work?",
        answer:
          "Where Rail Intel Investigations is in use, the API connector in Administration binds one Investigations company to one CMS tenant with dual-approval, so workforce context can sit on a live case.",
      },
    ],
    relatedLinks: [],
  },

  "reporting-administration": {
    seoTitle: "Rail Compliance Reporting | Incidents, Medicals & Competence KPIs",
    seoDescription:
      "Live rail compliance reporting — on-track and off-track counts, incident trends, medical and competency expiry windows, plus QA and safety-brief metrics when modules are active.",
    seoKeywords: "rail compliance reporting, competence analytics, incident KPIs rail, medical expiry dashboard",
    faq: [
      {
        question: "What does the reporting dashboard cover?",
        answer:
          "Incidents, monitoring, medicals and competencies with totals, trends and breakdowns by type and role. Add-on modules add safety-brief and QA verification metrics.",
      },
      {
        question: "Is reporting included in core CMS?",
        answer:
          "Yes. Reporting and the administration configuration behind it are part of core Rail Intel, not a separate analytics product.",
      },
      {
        question: "Is QA verification reporting included in core CMS?",
        answer:
          "No. The team compliance and QA verification metrics on the reporting dashboard come from the QA Verifications add-on module, which is purchased separately from core Rail Intel.",
      },
      {
        question:
          "What is the difference between Live compliance overview and Reporting and analytics?",
        answer:
          "Live compliance overview is the home screen managers see when they sign in to Rail Intel. The compliance counts at the top reflect company-wide data; the two panes below are scoped to the signed-in user, My progress for your own messages, tasks and reminders, and Your team's compliance for live QA results on employees in your assigned team only. Reporting and analytics is opened from the main navigation and goes deeper: incident trends, medical and competency breakdowns, charts and filters across the operation, not just the home-screen summary.",
      },
    ],
    relatedLinks: [],
  },

  "digital-cab-passes": {
    seoTitle: "Digital Cab Passes for Rail | QR Verification",
    seoDescription:
      "Issue digital rail cab passes with colour status and QR verification anyone can scan — validity tracked on the employee record and in reporting.",
    seoKeywords: "digital cab pass rail, QR cab pass verification, cab authority software, driver cab access",
    faq: [
      {
        question: "How are cab passes verified?",
        answer:
          "Each pass includes QR code verification that anyone can scan to validate authority and status against the live record.",
      },
      {
        question: "Are pass colour classifications supported?",
        answer:
          "Yes. Issue workflow captures colour classification and validity so the pass in the pocket matches the system of record.",
      },
      {
        question: "Does someone need a Rail Intel login to check a pass?",
        answer:
          "No. Scanning the QR code opens the live pass in a browser with no sign-in, so gate staff or other checkers can validate authority without a Rail Intel account.",
      },
      {
        question: "Is Digital Cab Passes included in core Rail Intel?",
        answer:
          "Yes. Issuing and managing digital cab passes is part of core Rail Intel. Showing pass status on verification reports requires the QA Verifications add-on.",
      },
      {
        question: "What happens when a cab pass expires?",
        answer:
          "Expired passes stay on the employee record with status clear at a glance, and the QR remains available for audit. From the pass preview you can renew, revoke, edit or delete without leaving the Cab Passes tab.",
      },
      {
        question: "Can I print a physical credit-card cab pass?",
        answer:
          "Yes. From Pass layout & print on the Cab Passes tab, Print credit-card size opens a two-page A4 preview (front and reverse) at ISO ID-1 size with cut guides. Print double-sided with flip on long edge, then cut along the dotted line.",
      },
    ],
    relatedLinks: [],
  },

  languages: {
    seoTitle: "Rail Intel Languages | Multi-language CMS Interface",
    seoDescription:
      "Rail Intel CMS supports multiple interface languages including English, Welsh, French, German, Spanish, Italian and Arabic for diverse rail workforces.",
    seoKeywords: "rail software languages, multilingual competence system, Welsh rail CMS, Arabic interface rail",
    faq: [
      {
        question: "Which languages does Rail Intel support?",
        answer:
          "English, Spanish, French, Welsh, Italian, German and Arabic interface languages are available for the CMS experience.",
      },
      {
        question: "Are assessment records translated automatically?",
        answer:
          "The interface can be switched per user. Competency criteria and company-configured content remain under your administrator's control.",
      },
      {
        question: "Does the whole CMS translate?",
        answer:
          "Rail Intel translates the product interface globally, navigation, screens, prompts and standard system wording follow each user's language choice. Content your organisation configures (criteria names, bespoke labels and free-text records) is not rewritten automatically; it remains as administrators and users entered it unless you maintain separate translations.",
      },
    ],
    relatedLinks: [],
  },
};

/** Merge extension fields onto a content item (non-destructive). */
export function mergeItemSeo(item, slug) {
  const ext = seoExtensions[slug];
  if (!ext) return item;
  return { ...item, ...ext };
}
