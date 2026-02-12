import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Clear existing data
  await prisma.auditLog.deleteMany();
  await prisma.note.deleteMany();
  await prisma.review.deleteMany();
  await prisma.contact.deleteMany();
  await prisma.application.deleteMany();

  // ========== APPLICATIONS ==========
  const apps = await Promise.all([
    // Search Engine Applications
    prisma.application.create({
      data: {
        companyName: "DuckDuckGo",
        applicationType: "search_engine",
        website: "https://duckduckgo.com",
        description: "Privacy-focused search engine that doesn't track users. Seeks inclusion in Android choice screen across EU markets.",
        country: "EU - All Markets",
        status: "approved",
        submittedAt: new Date("2025-09-15"),
      },
    }),
    prisma.application.create({
      data: {
        companyName: "Ecosia",
        applicationType: "search_engine",
        website: "https://ecosia.org",
        description: "Eco-friendly search engine that plants trees with ad revenue. Applying for choice screen in Germany, France, and UK.",
        country: "EU - Germany, France, UK",
        status: "approved",
        submittedAt: new Date("2025-10-01"),
      },
    }),
    prisma.application.create({
      data: {
        companyName: "Qwant",
        applicationType: "search_engine",
        website: "https://qwant.com",
        description: "European privacy-focused search engine headquartered in France. Applying for all EU choice screen markets.",
        country: "EU - All Markets",
        status: "under_review",
        submittedAt: new Date("2025-11-20"),
      },
    }),
    prisma.application.create({
      data: {
        companyName: "Brave Search",
        applicationType: "search_engine",
        website: "https://search.brave.com",
        description: "Independent search engine with its own index. Seeking placement on choice screens in EU and UK.",
        country: "EU - All Markets, UK",
        status: "under_review",
        submittedAt: new Date("2025-12-05"),
      },
    }),
    prisma.application.create({
      data: {
        companyName: "Yandex",
        applicationType: "search_engine",
        website: "https://yandex.com",
        description: "Russian search engine seeking inclusion in Eastern European Android choice screens.",
        country: "EU - Eastern Europe",
        status: "rejected",
        submittedAt: new Date("2025-08-10"),
      },
    }),
    prisma.application.create({
      data: {
        companyName: "Startpage",
        applicationType: "search_engine",
        website: "https://startpage.com",
        description: "Privacy search engine serving Google results without tracking. Based in Netherlands.",
        country: "EU - Netherlands, Belgium, Germany",
        status: "pending",
        submittedAt: new Date("2026-01-15"),
      },
    }),
    prisma.application.create({
      data: {
        companyName: "Mojeek",
        applicationType: "search_engine",
        website: "https://mojeek.com",
        description: "UK-based independent search engine with its own crawler. Applying for UK choice screen.",
        country: "UK",
        status: "pending",
        submittedAt: new Date("2026-02-01"),
      },
    }),
    prisma.application.create({
      data: {
        companyName: "Info.com",
        applicationType: "search_engine",
        website: "https://info.com",
        description: "Metasearch engine aggregating results from multiple sources. Applying for select EU markets.",
        country: "EU - Spain, Italy, Portugal",
        status: "pending",
        submittedAt: new Date("2026-02-08"),
      },
    }),

    // Browser Applications
    prisma.application.create({
      data: {
        companyName: "Mozilla Firefox",
        applicationType: "browser",
        website: "https://firefox.com",
        description: "Open-source browser by Mozilla Foundation. Seeking placement on all EU Android choice screens.",
        country: "EU - All Markets",
        status: "approved",
        submittedAt: new Date("2025-09-01"),
      },
    }),
    prisma.application.create({
      data: {
        companyName: "Opera",
        applicationType: "browser",
        website: "https://opera.com",
        description: "Norwegian-origin browser with built-in VPN and ad blocker. Applying for EU-wide choice screen.",
        country: "EU - All Markets",
        status: "approved",
        submittedAt: new Date("2025-09-20"),
      },
    }),
    prisma.application.create({
      data: {
        companyName: "Brave Browser",
        applicationType: "browser",
        website: "https://brave.com",
        description: "Privacy-first browser with built-in ad blocking and crypto rewards. Applying for EU and UK markets.",
        country: "EU - All Markets, UK",
        status: "under_review",
        submittedAt: new Date("2025-11-15"),
      },
    }),
    prisma.application.create({
      data: {
        companyName: "Vivaldi",
        applicationType: "browser",
        website: "https://vivaldi.com",
        description: "Highly customizable browser founded by former Opera CEO. Applying for Nordic and EU markets.",
        country: "EU - Nordics, Germany, Austria",
        status: "under_review",
        submittedAt: new Date("2025-12-20"),
      },
    }),
    prisma.application.create({
      data: {
        companyName: "Samsung Internet",
        applicationType: "browser",
        website: "https://samsung.com/internet",
        description: "Samsung's mobile browser pre-installed on Galaxy devices. Seeking choice screen inclusion.",
        country: "EU - All Markets",
        status: "approved",
        submittedAt: new Date("2025-08-25"),
      },
    }),
    prisma.application.create({
      data: {
        companyName: "DuckDuckGo Browser",
        applicationType: "browser",
        website: "https://duckduckgo.com/app",
        description: "Privacy-focused mobile browser by DuckDuckGo. Companion to their search engine offering.",
        country: "EU - All Markets, UK",
        status: "pending",
        submittedAt: new Date("2026-01-20"),
      },
    }),
    prisma.application.create({
      data: {
        companyName: "Puffin Browser",
        applicationType: "browser",
        website: "https://puffin.com",
        description: "Cloud-based browser with server-side rendering. Applying for Southern European markets.",
        country: "EU - Italy, Spain, Greece",
        status: "rejected",
        submittedAt: new Date("2025-10-10"),
      },
    }),
    prisma.application.create({
      data: {
        companyName: "Ecosia Browser",
        applicationType: "browser",
        website: "https://ecosia.org/browser",
        description: "Tree-planting browser companion to Ecosia search engine. Applying for German and EU markets.",
        country: "EU - Germany, France, Austria",
        status: "pending",
        submittedAt: new Date("2026-02-05"),
      },
    }),
  ]);

  // ========== CONTACTS ==========
  const contacts = await Promise.all([
    // DuckDuckGo contacts
    prisma.contact.create({
      data: {
        firstName: "Gabriel",
        lastName: "Weinberg",
        email: "gweinberg@duckduckgo.com",
        phone: "+1-610-555-0101",
        company: "DuckDuckGo",
        title: "CEO & Founder",
        role: "primary",
        applicationId: apps[0].id,
      },
    }),
    prisma.contact.create({
      data: {
        firstName: "Sarah",
        lastName: "Mitchell",
        email: "smitchell@duckduckgo.com",
        phone: "+1-610-555-0102",
        company: "DuckDuckGo",
        title: "VP of Business Development",
        role: "primary",
        applicationId: apps[0].id,
      },
    }),
    prisma.contact.create({
      data: {
        firstName: "Thomas",
        lastName: "Krause",
        email: "tkrause@duckduckgo.com",
        company: "DuckDuckGo",
        title: "Legal Counsel",
        role: "legal",
        applicationId: apps[0].id,
      },
    }),
    // Ecosia contacts
    prisma.contact.create({
      data: {
        firstName: "Christian",
        lastName: "Kroll",
        email: "ckroll@ecosia.org",
        phone: "+49-30-555-0201",
        company: "Ecosia GmbH",
        title: "CEO",
        role: "primary",
        applicationId: apps[1].id,
      },
    }),
    prisma.contact.create({
      data: {
        firstName: "Hannah",
        lastName: "Metzger",
        email: "hmetzger@ecosia.org",
        company: "Ecosia GmbH",
        title: "Partnerships Director",
        role: "primary",
        applicationId: apps[1].id,
      },
    }),
    // Qwant contacts
    prisma.contact.create({
      data: {
        firstName: "Jean-Claude",
        lastName: "Ghinozzi",
        email: "jcghinozzi@qwant.com",
        phone: "+33-1-555-0301",
        company: "Qwant SAS",
        title: "CEO",
        role: "primary",
        applicationId: apps[2].id,
      },
    }),
    prisma.contact.create({
      data: {
        firstName: "Marie",
        lastName: "Dupont",
        email: "mdupont@qwant.com",
        company: "Qwant SAS",
        title: "Technical Director",
        role: "technical",
        applicationId: apps[2].id,
      },
    }),
    // Brave Search contacts
    prisma.contact.create({
      data: {
        firstName: "Brendan",
        lastName: "Eich",
        email: "beich@brave.com",
        phone: "+1-415-555-0401",
        company: "Brave Software",
        title: "CEO",
        role: "primary",
        applicationId: apps[3].id,
      },
    }),
    prisma.contact.create({
      data: {
        firstName: "Josep",
        lastName: "Pujol",
        email: "jpujol@brave.com",
        company: "Brave Software",
        title: "VP of Search",
        role: "technical",
        applicationId: apps[3].id,
      },
    }),
    // Yandex contacts
    prisma.contact.create({
      data: {
        firstName: "Arkady",
        lastName: "Volkov",
        email: "avolkov@yandex.com",
        phone: "+7-495-555-0501",
        company: "Yandex N.V.",
        title: "Director of International Markets",
        role: "primary",
        applicationId: apps[4].id,
      },
    }),
    // Startpage contacts
    prisma.contact.create({
      data: {
        firstName: "Robert",
        lastName: "Beens",
        email: "rbeens@startpage.com",
        phone: "+31-20-555-0601",
        company: "Startpage BV",
        title: "CEO",
        role: "primary",
        applicationId: apps[5].id,
      },
    }),
    // Mojeek contacts
    prisma.contact.create({
      data: {
        firstName: "Colin",
        lastName: "Hayhurst",
        email: "chayhurst@mojeek.com",
        phone: "+44-1onal-555-0701",
        company: "Mojeek Ltd",
        title: "CEO",
        role: "primary",
        applicationId: apps[6].id,
      },
    }),
    // Firefox contacts
    prisma.contact.create({
      data: {
        firstName: "Laura",
        lastName: "Chambers",
        email: "lchambers@mozilla.org",
        phone: "+1-650-555-0801",
        company: "Mozilla Foundation",
        title: "CEO",
        role: "primary",
        applicationId: apps[8].id,
      },
    }),
    prisma.contact.create({
      data: {
        firstName: "David",
        lastName: "Koenig",
        email: "dkoenig@mozilla.org",
        company: "Mozilla Foundation",
        title: "VP Mobile Engineering",
        role: "technical",
        applicationId: apps[8].id,
      },
    }),
    // Opera contacts
    prisma.contact.create({
      data: {
        firstName: "Song",
        lastName: "Lin",
        email: "slin@opera.com",
        phone: "+47-22-555-0901",
        company: "Opera Software",
        title: "Co-CEO",
        role: "primary",
        applicationId: apps[9].id,
      },
    }),
    // Brave Browser contacts (same company as Brave Search)
    prisma.contact.create({
      data: {
        firstName: "Brian",
        lastName: "Bondy",
        email: "bbondy@brave.com",
        phone: "+1-415-555-0402",
        company: "Brave Software",
        title: "CTO",
        role: "technical",
        applicationId: apps[10].id,
      },
    }),
    // Vivaldi contacts
    prisma.contact.create({
      data: {
        firstName: "Jon",
        lastName: "von Tetzchner",
        email: "jvt@vivaldi.com",
        phone: "+47-22-555-1001",
        company: "Vivaldi Technologies",
        title: "CEO",
        role: "primary",
        applicationId: apps[11].id,
      },
    }),
    // Samsung Internet contacts
    prisma.contact.create({
      data: {
        firstName: "Jungkee",
        lastName: "Song",
        email: "jksong@samsung.com",
        phone: "+82-2-555-1101",
        company: "Samsung Electronics",
        title: "Senior VP, Mobile Division",
        role: "primary",
        applicationId: apps[12].id,
      },
    }),
    // DuckDuckGo Browser contacts
    prisma.contact.create({
      data: {
        firstName: "Peter",
        lastName: "Dolanjski",
        email: "pdolanjski@duckduckgo.com",
        company: "DuckDuckGo",
        title: "Director of Product",
        role: "primary",
        applicationId: apps[13].id,
      },
    }),
    // Standalone contacts (no application yet)
    prisma.contact.create({
      data: {
        firstName: "Alex",
        lastName: "Kontos",
        email: "akontos@nicenet.com",
        phone: "+30-21-555-1201",
        company: "NiceNet Technologies",
        title: "Founder",
        role: "primary",
      },
    }),
    prisma.contact.create({
      data: {
        firstName: "Katarina",
        lastName: "Novak",
        email: "knovak@searchpilot.eu",
        phone: "+386-1-555-1301",
        company: "SearchPilot EU",
        title: "Managing Director",
        role: "primary",
      },
    }),
  ]);

  // ========== REVIEWS ==========
  await Promise.all([
    // DuckDuckGo Search - approved
    prisma.review.create({
      data: {
        applicationId: apps[0].id,
        reviewerName: "Maria Santos",
        status: "completed",
        decision: "eligible",
        reviewDate: new Date("2025-10-15"),
        meetsMarketShare: true,
        meetsTechnical: true,
        meetsCompliance: true,
        meetsUserExperience: true,
        meetsPrivacy: true,
        notes: "Excellent privacy track record. Strong independent search engine with growing market share. Meets all eligibility criteria for EU choice screen.",
      },
    }),
    // Ecosia - approved
    prisma.review.create({
      data: {
        applicationId: apps[1].id,
        reviewerName: "James Chen",
        status: "completed",
        decision: "eligible",
        reviewDate: new Date("2025-11-01"),
        meetsMarketShare: true,
        meetsTechnical: true,
        meetsCompliance: true,
        meetsUserExperience: true,
        meetsPrivacy: true,
        notes: "Unique value proposition with environmental mission. Solid technical infrastructure. Approved for all requested markets.",
      },
    }),
    // Qwant - under review
    prisma.review.create({
      data: {
        applicationId: apps[2].id,
        reviewerName: "Maria Santos",
        status: "in_progress",
        decision: null,
        reviewDate: new Date("2025-12-10"),
        meetsMarketShare: true,
        meetsTechnical: true,
        meetsCompliance: true,
        meetsUserExperience: false,
        meetsPrivacy: true,
        notes: "Pending UX audit for mobile search experience. All other criteria met. Need to verify mobile rendering performance.",
      },
    }),
    // Brave Search - under review
    prisma.review.create({
      data: {
        applicationId: apps[3].id,
        reviewerName: "James Chen",
        status: "in_progress",
        decision: null,
        reviewDate: new Date("2026-01-10"),
        meetsMarketShare: false,
        meetsTechnical: true,
        meetsCompliance: true,
        meetsUserExperience: true,
        meetsPrivacy: true,
        notes: "Strong technical implementation. Market share documentation still being verified. Awaiting Q4 2025 comScore data.",
      },
    }),
    // Yandex - rejected
    prisma.review.create({
      data: {
        applicationId: apps[4].id,
        reviewerName: "Maria Santos",
        status: "completed",
        decision: "not_eligible",
        reviewDate: new Date("2025-09-25"),
        meetsMarketShare: true,
        meetsTechnical: true,
        meetsCompliance: false,
        meetsUserExperience: true,
        meetsPrivacy: false,
        notes: "Does not meet EU data protection compliance requirements. Privacy audit revealed data transfers to non-adequate jurisdictions without proper safeguards.",
      },
    }),
    // Firefox - approved
    prisma.review.create({
      data: {
        applicationId: apps[8].id,
        reviewerName: "Lisa Park",
        status: "completed",
        decision: "eligible",
        reviewDate: new Date("2025-10-10"),
        meetsMarketShare: true,
        meetsTechnical: true,
        meetsCompliance: true,
        meetsUserExperience: true,
        meetsPrivacy: true,
        notes: "Well-established open-source browser with strong privacy practices. Extensive track record. Approved for all EU markets.",
      },
    }),
    // Opera - approved
    prisma.review.create({
      data: {
        applicationId: apps[9].id,
        reviewerName: "Lisa Park",
        status: "completed",
        decision: "eligible",
        reviewDate: new Date("2025-10-25"),
        meetsMarketShare: true,
        meetsTechnical: true,
        meetsCompliance: true,
        meetsUserExperience: true,
        meetsPrivacy: true,
        notes: "European-origin browser with solid mobile experience. VPN and ad-blocker features are compelling. Meets all criteria.",
      },
    }),
    // Brave Browser - under review
    prisma.review.create({
      data: {
        applicationId: apps[10].id,
        reviewerName: "Lisa Park",
        status: "in_progress",
        decision: null,
        reviewDate: new Date("2025-12-15"),
        meetsMarketShare: true,
        meetsTechnical: true,
        meetsCompliance: true,
        meetsUserExperience: true,
        meetsPrivacy: false,
        notes: "Reviewing crypto wallet integration and privacy implications. Ad blocking features are strong. Need clarification on BAT token data collection.",
      },
    }),
    // Vivaldi - under review
    prisma.review.create({
      data: {
        applicationId: apps[11].id,
        reviewerName: "James Chen",
        status: "in_progress",
        decision: null,
        reviewDate: new Date("2026-01-15"),
        meetsMarketShare: false,
        meetsTechnical: true,
        meetsCompliance: true,
        meetsUserExperience: true,
        meetsPrivacy: true,
        notes: "Excellent customization features. Market share is below threshold but showing growth. Requesting updated download metrics.",
      },
    }),
    // Samsung Internet - approved
    prisma.review.create({
      data: {
        applicationId: apps[12].id,
        reviewerName: "Maria Santos",
        status: "completed",
        decision: "eligible",
        reviewDate: new Date("2025-09-30"),
        meetsMarketShare: true,
        meetsTechnical: true,
        meetsCompliance: true,
        meetsUserExperience: true,
        meetsPrivacy: true,
        notes: "Major mobile browser with significant Android market share. Full compliance with all criteria.",
      },
    }),
    // Puffin - rejected
    prisma.review.create({
      data: {
        applicationId: apps[14].id,
        reviewerName: "Lisa Park",
        status: "completed",
        decision: "not_eligible",
        reviewDate: new Date("2025-11-20"),
        meetsMarketShare: false,
        meetsTechnical: false,
        meetsCompliance: true,
        meetsUserExperience: false,
        meetsPrivacy: false,
        notes: "Cloud rendering approach raises significant privacy concerns. Server-side processing means all traffic passes through their infrastructure. Insufficient market presence.",
      },
    }),
  ]);

  // ========== NOTES ==========
  await Promise.all([
    prisma.note.create({
      data: {
        applicationId: apps[0].id,
        author: "Maria Santos",
        content: "DuckDuckGo team has been very responsive. All documentation submitted on time. Clean privacy audit.",
        createdAt: new Date("2025-10-10"),
      },
    }),
    prisma.note.create({
      data: {
        applicationId: apps[0].id,
        author: "James Chen",
        content: "Confirmed market share data with Statcounter. DDG shows consistent growth in EU markets.",
        createdAt: new Date("2025-10-12"),
      },
    }),
    prisma.note.create({
      data: {
        applicationId: apps[2].id,
        author: "Maria Santos",
        content: "Qwant has been restructuring. Need to verify current technical infrastructure capabilities post-reorganization.",
        createdAt: new Date("2025-12-05"),
      },
    }),
    prisma.note.create({
      data: {
        applicationId: apps[3].id,
        author: "James Chen",
        content: "Brave Search index size has grown significantly. Independent crawling covers ~90% of common queries.",
        createdAt: new Date("2026-01-08"),
      },
    }),
    prisma.note.create({
      data: {
        applicationId: apps[4].id,
        author: "Maria Santos",
        content: "Yandex legal team disputes our compliance findings. Scheduled follow-up meeting to review documentation.",
        createdAt: new Date("2025-09-28"),
      },
    }),
    prisma.note.create({
      data: {
        applicationId: apps[4].id,
        author: "Legal Team",
        content: "After reviewing Yandex's additional documentation, the compliance concerns remain. Decision stands.",
        createdAt: new Date("2025-10-15"),
      },
    }),
    prisma.note.create({
      data: {
        applicationId: apps[8].id,
        author: "Lisa Park",
        content: "Mozilla provided comprehensive documentation. Their open-source model makes technical review straightforward.",
        createdAt: new Date("2025-10-08"),
      },
    }),
    prisma.note.create({
      data: {
        applicationId: apps[10].id,
        author: "Lisa Park",
        content: "Brave team provided detailed breakdown of BAT token mechanics. Need to assess if crypto features affect user choice neutrality.",
        createdAt: new Date("2025-12-20"),
      },
    }),
    prisma.note.create({
      data: {
        applicationId: apps[11].id,
        author: "James Chen",
        content: "Vivaldi CEO Jon von Tetzchner presented at EU Digital Markets forum. Strong advocacy for browser diversity.",
        createdAt: new Date("2026-01-20"),
      },
    }),
  ]);

  // ========== AUDIT LOG ==========
  await Promise.all([
    prisma.auditLog.create({
      data: {
        entityType: "application",
        entityId: apps[0].id,
        action: "created",
        details: "New search engine application from DuckDuckGo",
        performedBy: "System",
        createdAt: new Date("2025-09-15"),
      },
    }),
    prisma.auditLog.create({
      data: {
        entityType: "application",
        entityId: apps[0].id,
        action: "status_changed",
        details: "Status changed from pending to under_review",
        performedBy: "Maria Santos",
        createdAt: new Date("2025-09-20"),
      },
    }),
    prisma.auditLog.create({
      data: {
        entityType: "application",
        entityId: apps[0].id,
        action: "status_changed",
        details: "Status changed from under_review to approved",
        performedBy: "Maria Santos",
        createdAt: new Date("2025-10-15"),
      },
    }),
    prisma.auditLog.create({
      data: {
        entityType: "application",
        entityId: apps[4].id,
        action: "status_changed",
        details: "Status changed from under_review to rejected. Compliance and privacy criteria not met.",
        performedBy: "Maria Santos",
        createdAt: new Date("2025-09-25"),
      },
    }),
    prisma.auditLog.create({
      data: {
        entityType: "application",
        entityId: apps[8].id,
        action: "status_changed",
        details: "Status changed from pending to approved. All criteria met.",
        performedBy: "Lisa Park",
        createdAt: new Date("2025-10-10"),
      },
    }),
    prisma.auditLog.create({
      data: {
        entityType: "application",
        entityId: apps[14].id,
        action: "status_changed",
        details: "Status changed from under_review to rejected. Technical and privacy concerns.",
        performedBy: "Lisa Park",
        createdAt: new Date("2025-11-20"),
      },
    }),
    prisma.auditLog.create({
      data: {
        entityType: "contact",
        entityId: contacts[0].id,
        action: "created",
        details: "Primary contact added for DuckDuckGo application",
        performedBy: "System",
        createdAt: new Date("2025-09-15"),
      },
    }),
  ]);

  console.log("Seed data created successfully!");
  console.log(`  - ${apps.length} applications`);
  console.log(`  - ${contacts.length} contacts`);
  console.log("  - 11 reviews");
  console.log("  - 9 notes");
  console.log("  - 7 audit log entries");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
