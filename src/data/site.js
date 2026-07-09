/**
 * EMWA Information Architecture — single source of truth.
 * Preserves the existing EMWA sections (About, Programs, News, Membership,
 * Contact) and expands them to an international-standard IA.
 * Each section also declares a *visual archetype* (`layout`) so no two
 * sections render the same. Full rationale: docs/INFORMATION-ARCHITECTURE.md
 */

export const org = {
  name: 'EMWA',
  fullName: 'Ethiopian Media Women Association',
  amharicName: 'የኢትዮጵያ መገናኛ ብዙሃን ባለሙያ ሴቶች ማህበር',
  tagline: 'The voice of women shaping Ethiopian media.',
  amharicTagline: 'የሴቶች ድምጽ በኢትዮጵያ መገናኛ ብዙሃን',
  founded: 1999,
  email: 'info@emwa.org.et',
  phone: '+251 11 000 0000',
  address: 'Bole Sub-city, Addis Ababa, Ethiopia',
}

export const sections = [
  {
    slug: 'about',
    label: 'About',
    icon: 'journalism',
    layout: 'editorial',
    title: 'Who we are',
    image: 'emwa-about-newsroom',
    purpose:
      'Establish credibility and transparency: history, mission, governance, people, partners and public accountability documents.',
    audience: 'Donors, partners, journalists, government, new members',
    intro:
      'Founded in 1999 by a circle of women journalists, EMWA is the professional home for the women telling Ethiopia’s stories — advancing gender equality, ethical journalism and professional excellence.',
    highlights: [
      { year: '1999', title: 'Founded in Addis Ababa', text: 'Fourteen women journalists formalise a network into a national association.' },
      { year: '2008', title: 'First national training program', text: 'The training arm launches, reaching newsrooms beyond the capital.' },
      { year: '2019', title: 'Newsroom Leadership Fellowship', text: 'A structured pipeline moving women reporters into editing and management.' },
      { year: '2026', title: '800+ members, 11 regions', text: 'A federated association with chapters and a research and advocacy voice.' },
    ],
    children: [
      { slug: 'history', label: 'Our History', desc: 'From a founding circle of women journalists in 1999 to a national association.' },
      { slug: 'mission-vision', label: 'Mission, Vision & Values', desc: 'What we work toward, the future we see, and the principles that guide us.' },
      { slug: 'strategic-plan', label: 'Strategic Plan', desc: 'Our multi-year strategy: priorities, outcomes and how we measure progress.' },
      { slug: 'leadership', label: 'Leadership & Board', desc: 'The board, executive team and staff who govern and run the association.' },
      { slug: 'partners', label: 'Partners', desc: 'The national and international organizations we work alongside.' },
      { slug: 'annual-reports', label: 'Annual Reports', desc: 'Yearly public reporting on programs, finances and impact.' },
      { slug: 'policies', label: 'Policies & Governance', desc: 'Bylaws, safeguarding, editorial-independence and financial policies.' },
    ],
  },
  {
    slug: 'programs',
    label: 'Programs',
    icon: 'leadership',
    layout: 'gallery',
    title: 'What we do',
    image: 'emwa-programs-training',
    purpose:
      'Present EMWA’s program portfolio so funders, trainees and partners can find and join the work.',
    audience: 'Media professionals, trainees, donors, partners',
    intro:
      'Eight program areas, one goal: more women reporting, leading and shaping Ethiopian media — from newsroom training to national advocacy.',
    children: [
      { slug: 'womens-leadership', label: 'Women’s Leadership', desc: 'Building the pipeline of women editors, producers and media executives.' },
      { slug: 'media-development', label: 'Media Development', desc: 'Strengthening newsrooms to be safer, fairer workplaces.' },
      { slug: 'training', label: 'Training & Capacity Building', desc: 'Practical journalism, digital safety and management training.' },
      { slug: 'research', label: 'Research', desc: 'Evidence on representation, safety and pay for women in Ethiopian media.' },
      { slug: 'advocacy', label: 'Advocacy & Gender Equality', desc: 'Policy engagement for gender-responsive media law and practice.' },
      { slug: 'community-outreach', label: 'Community Outreach', desc: 'Media literacy and mentorship reaching women beyond the capital.' },
      { slug: 'current-projects', label: 'Current Projects', desc: 'The initiatives running now — objectives, funders, timelines.' },
      { slug: 'past-projects', label: 'Past Projects', desc: 'Completed work and what it achieved.' },
    ],
  },
  {
    slug: 'news',
    label: 'Newsroom',
    icon: 'media',
    layout: 'magazine',
    title: 'News & media',
    image: 'emwa-news-press',
    purpose:
      'The public voice of EMWA: announcements, press materials, campaigns and the stories of the women we serve.',
    audience: 'Journalists, the public, members, partners',
    intro:
      'Announcements, press materials and the stories behind the association — reported the way we teach it: accurately, fairly, and in her voice.',
    children: [
      { slug: 'latest', label: 'Latest News', desc: 'Announcements and updates from the association.' },
      { slug: 'press-releases', label: 'Press Releases', desc: 'Official statements for media use.' },
      { slug: 'media-coverage', label: 'EMWA in the Media', desc: 'Coverage of our work by national and international outlets.' },
      { slug: 'success-stories', label: 'Success Stories', desc: 'Members whose careers our programs helped shape.' },
      { slug: 'campaigns', label: 'Campaigns', desc: 'Ongoing public campaigns — safety of women journalists, equal bylines.' },
      { slug: 'photo-gallery', label: 'Photo Gallery', desc: 'Images from trainings, events and campaigns.' },
      { slug: 'video-podcasts', label: 'Video & Podcasts', desc: 'Interviews, panels and the EMWA podcast.' },
    ],
  },
  {
    slug: 'publications',
    label: 'Publications',
    icon: 'publications',
    layout: 'library',
    title: 'The library',
    image: 'emwa-pub-library',
    purpose:
      'A searchable library of everything EMWA publishes — each with a stable, citable page.',
    audience: 'Researchers, journalists, policymakers, students',
    intro:
      'Everything we publish, in one library — research papers, monitoring reports, practical guidelines and policy briefs, free to download and cite.',
    children: [
      { slug: 'research-papers', label: 'Research Papers', desc: 'Peer-informed studies on gender and Ethiopian media.' },
      { slug: 'reports', label: 'Reports', desc: 'Program, monitoring and evaluation reports.' },
      { slug: 'guidelines-manuals', label: 'Guidelines & Manuals', desc: 'Practical handbooks — gender-sensitive reporting, newsroom policy.' },
      { slug: 'policy-briefs', label: 'Policy Briefs', desc: 'Short, actionable briefs for lawmakers and regulators.' },
      { slug: 'newsletters', label: 'Newsletters', desc: 'The EMWA quarterly, archived.' },
      { slug: 'case-studies', label: 'Case Studies', desc: 'Deep dives into what worked, and what didn’t.' },
    ],
  },
  {
    slug: 'events',
    label: 'Events',
    icon: 'events',
    layout: 'agenda',
    title: 'Convening',
    image: 'emwa-events-forum',
    purpose:
      'Everything EMWA convenes — with registration, a calendar, and an archive of past events.',
    audience: 'Members, media professionals, trainers, partners',
    intro:
      'Workshops, conferences and webinars that bring Ethiopia’s media women together — most free for members.',
    children: [
      { slug: 'upcoming', label: 'Upcoming Events', desc: 'What’s next — with dates, venues and registration.' },
      { slug: 'calendar', label: 'Calendar', desc: 'The full schedule at a glance.' },
      { slug: 'workshops-training', label: 'Workshops & Training', desc: 'Hands-on skills sessions, in person and online.' },
      { slug: 'conferences', label: 'Conferences', desc: 'Annual convenings and national forums.' },
      { slug: 'webinars', label: 'Webinars', desc: 'Online sessions, open across regions.' },
      { slug: 'past-events', label: 'Past Events', desc: 'Archive with recordings and materials.' },
    ],
  },
  {
    slug: 'resources',
    label: 'Resources',
    icon: 'training',
    layout: 'library',
    title: 'Resource center',
    image: 'emwa-resources-toolkit',
    purpose:
      'Self-service learning: toolkits, templates and training materials, plus FAQs and press assets.',
    audience: 'Members, students, trainers, journalists',
    intro:
      'Toolkits, templates and training materials — built in our programs, free for the profession.',
    children: [
      { slug: 'toolkits', label: 'Toolkits', desc: 'Digital safety, harassment reporting, newsroom equity audits.' },
      { slug: 'training-materials', label: 'Training Materials', desc: 'Curricula and slide decks from EMWA courses.' },
      { slug: 'templates', label: 'Templates', desc: 'Ready-to-use policy and editorial templates for newsrooms.' },
      { slug: 'media-resources', label: 'Media Resources', desc: 'Logos, photos and press kit for journalists covering EMWA.' },
      { slug: 'faqs', label: 'FAQs', desc: 'Common questions about membership, programs and the association.' },
    ],
  },
  {
    slug: 'membership',
    label: 'Membership',
    icon: 'membership',
    layout: 'action',
    title: 'Join the association',
    image: 'emwa-membership-women',
    purpose:
      'Convert interest into membership: benefits, eligibility, application, and (future) member portal.',
    audience: 'Women media professionals, journalism students',
    intro:
      'If you are a woman working in Ethiopian media — journalism, production, communication, academia — this association is yours.',
    children: [
      { slug: 'benefits', label: 'Why Join', desc: 'Training, legal support, network and professional standing.' },
      { slug: 'eligibility', label: 'Eligibility', desc: 'Who can join, and membership categories.' },
      { slug: 'apply', label: 'Apply', desc: 'The application, step by step.' },
      { slug: 'member-directory', label: 'Member Directory', desc: 'Find fellow members by region and specialty. (Members only)' },
    ],
  },
  {
    slug: 'get-involved',
    label: 'Get Involved',
    icon: 'community',
    layout: 'action',
    title: 'Stand with her',
    image: 'emwa-getinvolved-hands',
    purpose:
      'Channel every kind of support — volunteering, partnership, sponsorship, donations, careers.',
    audience: 'Donors, volunteers, partner organizations, job seekers',
    intro:
      'The work runs on more than membership. Volunteer your skills, partner with us, fund a program, or join the team.',
    children: [
      { slug: 'volunteer', label: 'Volunteer', desc: 'Mentor, train, translate — give time and skill.' },
      { slug: 'partner', label: 'Partner With Us', desc: 'Institutional partnership and program collaboration.' },
      { slug: 'donate', label: 'Donate', desc: 'Fund trainings, research and legal support for women journalists.' },
      { slug: 'careers', label: 'Careers & Internships', desc: 'Open positions and internship placements.' },
    ],
  },
  {
    slug: 'contact',
    label: 'Contact',
    icon: 'communication',
    layout: 'contact',
    title: 'Talk to us',
    image: 'emwa-contact-office',
    purpose: 'Route every inquiry — general, media, membership — to the right person, fast.',
    audience: 'Everyone',
    intro:
      'One office in Addis Ababa, one inbox that gets answered. Tell us who you are and we’ll route you to the right desk.',
    children: [
      { slug: 'general', label: 'General Inquiries', desc: 'Questions, feedback, requests.' },
      { slug: 'media-contact', label: 'Media Contact', desc: 'Interviews, statements and press requests.' },
      { slug: 'visit', label: 'Visit Us', desc: 'Office location, hours and map.' },
    ],
  },
]

export const utilityNav = [
  { label: 'አማርኛ', href: '#', note: 'language' },
  { label: 'Member Login', href: '/membership/member-directory' },
]

export const footerLegal = [
  { label: 'Privacy Policy', to: '/about/policies' },
  { label: 'Terms of Use', to: '/about/policies' },
  { label: 'Accessibility Statement', to: '/about/policies' },
]

/* ---- Home content ---- */

export const newsItems = [
  {
    date: '2026-06-28',
    tag: 'Announcement',
    image: 'emwa-awards-2026',
    title: 'EMWA opens nominations for the 2026 Women in Media Awards',
    excerpt:
      'Nominations are open across five categories honoring reporting, editing and newsroom leadership by Ethiopian women.',
  },
  {
    date: '2026-06-12',
    tag: 'Press Release',
    image: 'emwa-safety-protocol',
    title: 'New safety protocol for women journalists covering elections',
    excerpt:
      'Developed with regional press councils, the protocol sets minimum newsroom duties of care for field assignments.',
  },
  {
    date: '2026-05-30',
    tag: 'Program Update',
    image: 'emwa-fellowship-graduates',
    title: 'Forty-two graduates complete the newsroom leadership fellowship',
    excerpt:
      'The third cohort — reporters and producers from six regions — completed six months of management training.',
  },
]

export const featuredStory = {
  tag: 'Success Story',
  image: 'emwa-feature-hiwot',
  title: 'From a district radio desk to running the newsroom',
  dek: 'Hiwot joined EMWA as a junior reporter in a regional station. Six years, one fellowship and a legal-defense case later, she runs a national news desk — and mentors the next cohort.',
  to: '/news/success-stories',
}

export const featuredPrograms = [
  { icon: 'leadership', title: 'Women’s Leadership', to: '/programs/womens-leadership', image: 'emwa-p-leadership', desc: 'A fellowship pipeline moving women reporters into editor and executive roles.' },
  { icon: 'training', title: 'Training & Capacity', to: '/programs/training', image: 'emwa-p-training', desc: 'Practical journalism, digital safety and management training, in Amharic and English.' },
  { icon: 'research', title: 'Research', to: '/programs/research', image: 'emwa-p-research', desc: 'The evidence base on representation, safety and pay for women in Ethiopian media.' },
  { icon: 'advocacy', title: 'Advocacy', to: '/programs/advocacy', image: 'emwa-p-advocacy', desc: 'Policy work for gender-responsive media law — from newsroom policy to parliament.' },
]

export const stats = [
  { value: '1999', label: 'Founded in Addis Ababa' },
  { value: '800+', label: 'Members across Ethiopia' },
  { value: '120+', label: 'Trainings delivered' },
  { value: '11', label: 'Regions reached' },
]

export const upcomingEvents = [
  { date: '2026-07-18', kind: 'Workshop', title: 'Digital safety for field reporters', where: 'EMWA Office, Addis Ababa' },
  { date: '2026-08-02', kind: 'Webinar', title: 'Covering gender-based violence: ethics and care', where: 'Online — open to all regions' },
  { date: '2026-09-14', kind: 'Conference', title: 'Annual Women in Media Forum 2026', where: 'Skylight Hotel, Addis Ababa' },
]

export const featuredPublications = [
  { kind: 'Research Paper', year: '2026', title: 'The State of Women in Ethiopian Newsrooms', desc: 'A national survey of representation, pay and safety across 60 outlets.' },
  { kind: 'Guideline', year: '2025', title: 'Gender-Sensitive Reporting Handbook', desc: 'Practical editorial guidance, in Amharic and English, for daily news work.' },
  { kind: 'Policy Brief', year: '2025', title: 'Safety of Women Journalists: Five Measures for Regulators', desc: 'Actionable recommendations for media regulators and press councils.' },
]

export const quote = {
  text: 'EMWA gave me the training no newsroom offered and the network no newsroom could. I walked in a junior reporter; I run the desk now.',
  name: 'Hiwot A.',
  role: 'News Editor · EMWA member since 2019',
  image: 'emwa-quote-portrait',
}

export const partners = [
  'UN Women', 'UNESCO', 'IWMF', 'DW Akademie', 'BBC Media Action', 'Fojo Media', 'Article 19', 'Ethiopian Press',
]
