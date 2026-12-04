export type CategoryCluster = 'all' | 'search' | 'paid-data' | 'content-ai';

export interface LessonModule {
  title: string;
  summary: string;
  keyTakeaways: string[];
}

export interface LearningCategory {
  id: string;
  name: string;
  cluster: Exclude<CategoryCluster, 'all'>;
  level: string;
  lessonCount: number;
  tagline: string;
  focusMetric: string;
  accentHex: string;
  globeNodeLabel: string;
  modules: LessonModule[];
  beginnerMistake: string;
  practiceTargetId: string;
}

export interface McqQuestion {
  id: string;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface InterviewItem {
  id: string;
  topic: string;
  question: string;
  whatInterviewerChecks: string;
  sampleAnswer: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  duration: string;
  objective: string;
  deliverables: string[];
  checklist: string[];
  portfolioTip: string;
}

export interface ResourceTemplate {
  id: string;
  title: string;
  format: 'CSV' | 'Markdown';
  category: string;
  description: string;
  filename: string;
  content: string;
}

export interface RoadmapStage {
  stage: number;
  title: string;
  timeframe: string;
  focus: string;
  skills: string[];
  outcome: string;
  recommendedLab: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const LEARNING_CATEGORIES: LearningCategory[] = [
  {
    id: 'seo',
    name: 'SEO',
    cluster: 'search',
    level: 'Beginner to Intermediate',
    lessonCount: 4,
    tagline: 'Help search engines crawl, understand, and rank useful web pages organically.',
    focusMetric: 'Organic Impressions & CTR',
    accentHex: '#38BDF8',
    globeNodeLabel: 'SEO',
    practiceTargetId: 'seo-optimizer',
    beginnerMistake: 'Stuffing exact-match keywords unnaturally instead of answering the searcher’s real question.',
    modules: [
      {
        title: '01. How Search Engines Crawl, Index, and Rank',
        summary: 'Understand how Googlebot discovers pages via links and sitemaps, renders HTML, and evaluates page helpfulness.',
        keyTakeaways: [
          'Ensure important pages are linked internally and listed in sitemap.xml.',
          'Use robots.txt only to manage crawl directives, never to hide sensitive content.',
          'Confirm a single canonical URL per page to prevent duplicate indexing.'
        ]
      },
      {
        title: '02. On-Page Structure & Semantic HTML',
        summary: 'Craft clear title tags, meta descriptions, single H1 headings, and logical H2/H3 hierarchies.',
        keyTakeaways: [
          'Keep title tags around 50–60 characters with the primary topic early.',
          'Write meta descriptions (130–155 characters) that accurately preview value and earn clicks.',
          'Use descriptive alt attributes on images for accessibility and image search.'
        ]
      },
      {
        title: '03. Technical Foundations & Core Web Vitals',
        summary: 'Measure loading speed (LCP), visual stability (CLS), and responsiveness (INP) on mobile devices.',
        keyTakeaways: [
          'Compress hero images and lazy-load below-the-fold sections.',
          'Reserve image dimensions to avoid sudden layout shifts.',
          'Prioritize clean mobile navigation and readable typography.'
        ]
      },
      {
        title: '04. Structured Data & Search Appearance',
        summary: 'Use Schema.org JSON-LD markup to clarify page entities like FAQs, articles, and organizations.',
        keyTakeaways: [
          'Only mark up content that is genuinely visible on the page.',
          'Validate JSON-LD syntax carefully to prevent rich-result errors.'
        ]
      }
    ]
  },
  {
    id: 'google-ads',
    name: 'Google Ads',
    cluster: 'paid-data',
    level: 'Beginner to Practical',
    lessonCount: 4,
    tagline: 'Capture high-intent search demand with structured campaigns, match types, and clear ad copy.',
    focusMetric: 'CPC, CTR & Conversion Rate',
    accentHex: '#7C3AED',
    globeNodeLabel: 'Ads',
    practiceTargetId: 'ads-copy',
    beginnerMistake: 'Sending paid search traffic to a generic homepage instead of a dedicated, intent-matched landing page.',
    modules: [
      {
        title: '01. Account, Campaign & Ad Group Architecture',
        summary: 'Organize campaigns by goal and budget, and tightly theme ad groups around closely related keywords.',
        keyTakeaways: [
          'Separate Search, Display, and Performance Max campaigns for clean budget control.',
          'Group 5–15 tightly related keywords per ad group so ad copy stays relevant.'
        ]
      },
      {
        title: '02. Keyword Match Types & Negative Keywords',
        summary: 'Balance reach and control using Exact, Phrase, and Broad match paired with negative keyword lists.',
        keyTakeaways: [
          'Start beginner search campaigns with Phrase and Exact match for tighter spend control.',
          'Audit Search Terms regularly and exclude irrelevant queries using negative keywords.'
        ]
      },
      {
        title: '03. Writing Responsive Search Ads (RSAs)',
        summary: 'Write clear 30-character headlines and 90-character descriptions that highlight benefits and next steps.',
        keyTakeaways: [
          'Respect character caps strictly so headlines never truncate awkwardly.',
          'Include a clear call to action and match the promise on your landing page.'
        ]
      },
      {
        title: '04. Quality Score & Conversion Tracking',
        summary: 'Lower cost-per-click by improving Expected CTR, Ad Relevance, and Landing Page Experience.',
        keyTakeaways: [
          'Never run paid ads without verified conversion tracking.',
          'Optimize for leads or sales rather than raw clicks alone.'
        ]
      }
    ]
  },
  {
    id: 'social-media',
    name: 'Social Media',
    cluster: 'content-ai',
    level: 'Beginner Friendly',
    lessonCount: 3,
    tagline: 'Build consistent brand presence, short-form storytelling, and community trust across platforms.',
    focusMetric: 'Saves, Shares & Profile Visits',
    accentHex: '#60A5FA',
    globeNodeLabel: 'Social',
    practiceTargetId: 'keyword-intent',
    beginnerMistake: 'Posting identically across LinkedIn, Instagram, and YouTube without adapting format and audience intent.',
    modules: [
      {
        title: '01. Platform Fit & Audience Formats',
        summary: 'Match visual carousels, short-form reels, and conversational text posts to each platform’s native behavior.',
        keyTakeaways: [
          'Hook attention within the first 2 seconds or first 2 lines of caption text.',
          'Focus on 1–2 primary platforms consistently rather than stretching across six.'
        ]
      },
      {
        title: '02. Content Pillars & Weekly Cadence',
        summary: 'Plan repeatable pillars—educational tips, breakdowns, behind-the-scenes, and proof—so you never run out of ideas.',
        keyTakeaways: [
          'Balance educational value (80%) with direct offers or calls to action (20%).',
          'Batch-create and schedule posts weekly to keep quality steady.'
        ]
      },
      {
        title: '03. Community Engagement & Meaningful Metrics',
        summary: 'Look past vanity likes and track saves, shares, comments, and referral clicks.',
        keyTakeaways: [
          'Reply to thoughtful comments quickly to encourage real conversations.',
          'Tag outbound social links with UTM parameters to measure website traffic accurately.'
        ]
      }
    ]
  },
  {
    id: 'content-marketing',
    name: 'Content Marketing',
    cluster: 'content-ai',
    level: 'Beginner Friendly',
    lessonCount: 4,
    tagline: 'Create helpful guides, comparisons, and case studies that attract and educate buyers.',
    focusMetric: 'Engaged Time & Assisted Leads',
    accentHex: '#C4B5FD',
    globeNodeLabel: 'Content',
    practiceTargetId: 'seo-optimizer',
    beginnerMistake: 'Publishing generic surface-level articles without examples, clear structure, or a next step for the reader.',
    modules: [
      {
        title: '01. Audience Pain Points & Topic Clusters',
        summary: 'Map beginner, comparison, and decision-stage questions into connected pillar pages and supporting guides.',
        keyTakeaways: [
          'Interview support questions and search suggestions to find real reader struggles.',
          'Link supporting articles back to a central pillar guide.'
        ]
      },
      {
        title: '02. Formatting for Scannability & Clarity',
        summary: 'Use concise paragraphs, descriptive subheadings, numbered lists, and real examples so readers stay engaged.',
        keyTakeaways: [
          'Lead every section with the main takeaway before diving into nuance.',
          'Break dense concepts into visual steps or comparison tables.'
        ]
      },
      {
        title: '03. Content Distribution & Repurposing',
        summary: 'Turn one strong research guide into newsletter highlights, short carousels, and checklist templates.',
        keyTakeaways: [
          'Spend equal effort distributing a piece as you spent writing it.',
          'Update evergreen guides periodically instead of letting them go stale.'
        ]
      }
    ]
  },
  {
    id: 'keyword-research',
    name: 'Keyword Research',
    cluster: 'search',
    level: 'Beginner Friendly',
    lessonCount: 3,
    tagline: 'Discover what your audience actually searches and classify queries by real user intent.',
    focusMetric: 'Search Intent Fit & Topical Coverage',
    accentHex: '#38BDF8',
    globeNodeLabel: 'Keywords',
    practiceTargetId: 'keyword-intent',
    beginnerMistake: 'Chasing high search volume keywords while ignoring search intent and realistic ranking difficulty.',
    modules: [
      {
        title: '01. Seed Topics & Long-Tail Discovery',
        summary: 'Start from core customer problems and expand into specific long-tail queries with clearer intent.',
        keyTakeaways: [
          'Long-tail phrases often have lower competition and higher conversion clarity.',
          'Use Google Autocomplete and People Also Ask to capture real phrasing.'
        ]
      },
      {
        title: '02. The Four Types of Search Intent',
        summary: 'Classify keywords as Informational, Navigational, Commercial Investigation, or Transactional.',
        keyTakeaways: [
          'Inspect the live top-10 search results before deciding what format to create.',
          'Never force a product page onto an informational query.'
        ]
      },
      {
        title: '03. Keyword Clustering & Page Mapping',
        summary: 'Group synonyms and closely related queries onto one strong page instead of creating overlapping thin pages.',
        keyTakeaways: [
          'Assign one primary target keyword cluster per URL to prevent keyword cannibalization.'
        ]
      }
    ]
  },
  {
    id: 'backlinks',
    name: 'Backlinks',
    cluster: 'search',
    level: 'Intermediate',
    lessonCount: 3,
    tagline: 'Earn credible editorial links through linkable assets, partnerships, and helpful outreach.',
    focusMetric: 'Referring Domains & Relevance',
    accentHex: '#818CF8',
    globeNodeLabel: 'Backlinks',
    practiceTargetId: 'seo-optimizer',
    beginnerMistake: 'Buying cheap spam links or sending copy-paste outreach emails with no value for the publisher.',
    modules: [
      {
        title: '01. Why Link Quality Beats Link Quantity',
        summary: 'Evaluate domain relevance, editorial placement, natural anchor text, and follow vs nofollow attributes.',
        keyTakeaways: [
          'One editorial link from a relevant industry publication outweighs dozens of directory links.',
          'Keep anchor text natural rather than forcing exact keywords everywhere.'
        ]
      },
      {
        title: '02. Creating Linkable Assets',
        summary: 'Build original checklists, calculators, beginner glossaries, or data studies that writers naturally cite.',
        keyTakeaways: [
          'Free practical templates and interactive tools consistently attract organic references.'
        ]
      },
      {
        title: '03. Ethical Outreach & Broken Link Building',
        summary: 'Write concise, personalized pitches offering genuine replacements for dead resources or useful citations.',
        keyTakeaways: [
          'Mention the exact article and section where your resource helps their readers.'
        ]
      }
    ]
  },
  {
    id: 'email-marketing',
    name: 'Email Marketing',
    cluster: 'content-ai',
    level: 'Beginner Friendly',
    lessonCount: 3,
    tagline: 'Grow a permission-based subscriber list and nurture trust through helpful automated sequences.',
    focusMetric: 'Click-Through & Unsubscribe Rate',
    accentHex: '#A78BFA',
    globeNodeLabel: 'Email',
    practiceTargetId: 'ads-copy',
    beginnerMistake: 'Sending constant promotional blasts to unsegmented lists without delivering consistent value.',
    modules: [
      {
        title: '01. Permission-Based List Building & Lead Magnets',
        summary: 'Offer genuinely useful checklists or starter templates in exchange for voluntary opt-in.',
        keyTakeaways: [
          'Use double opt-in and clear expectations to keep list quality healthy.',
          'Never purchase or scrape email lists.'
        ]
      },
      {
        title: '02. Welcome Sequences & Segmentation',
        summary: 'Greet new subscribers with a focused 3-email onboarding sequence tailored to their goal.',
        keyTakeaways: [
          'Keep each email focused on one clear idea and one primary link.'
        ]
      },
      {
        title: '03. Deliverability & Subject Line Clarity',
        summary: 'Protect sender reputation with clean authentication (SPF, DKIM, DMARC) and honest subject lines.',
        keyTakeaways: [
          'Avoid clickbait subjects—clarity builds long-term open and click habits.'
        ]
      }
    ]
  },
  {
    id: 'analytics',
    name: 'Analytics',
    cluster: 'paid-data',
    level: 'Beginner to Practical',
    lessonCount: 4,
    tagline: 'Measure user journeys, campaign attribution, and conversions accurately with GA4 and UTM tags.',
    focusMetric: 'Conversion Rate & Channel Attribution',
    accentHex: '#38BDF8',
    globeNodeLabel: 'Analytics',
    practiceTargetId: 'keyword-intent',
    beginnerMistake: 'Tracking pageviews without defining key conversion events or tagging external campaign links.',
    modules: [
      {
        title: '01. Event-Based Measurement in GA4',
        summary: 'Understand how sessions, engaged sessions, events, and key conversions work together.',
        keyTakeaways: [
          'Define 2–3 core business actions (form submit, download, purchase) as Key Events.'
        ]
      },
      {
        title: '02. UTM Tagging Discipline',
        summary: 'Label utm_source, utm_medium, and utm_campaign consistently so social and email traffic never shows as Unassigned.',
        keyTakeaways: [
          'Always use lowercase and hyphens consistently across team links.',
          'Never put UTM parameters on internal website navigation links.'
        ]
      },
      {
        title: '03. Funnel Drop-Off & Landing Page Diagnosis',
        summary: 'Spot where visitors hesitate—high bounce on slow pages, unclear offers, or broken mobile forms.',
        keyTakeaways: [
          'Segment metrics by mobile vs desktop to catch device-specific UX friction.'
        ]
      }
    ]
  },
  {
    id: 'ai-marketing',
    name: 'AI Marketing',
    cluster: 'content-ai',
    level: 'Modern Workflow',
    lessonCount: 3,
    tagline: 'Use AI responsibly for research synthesis, outlining, ad variations, and workflow speed without losing human voice.',
    focusMetric: 'Research Speed & Editorial Quality',
    accentHex: '#C084FC',
    globeNodeLabel: 'AI',
    practiceTargetId: 'ads-copy',
    beginnerMistake: 'Publishing raw unedited AI output without fact-checking, brand voice, or original human insight.',
    modules: [
      {
        title: '01. Prompting for Audience Research & Clustering',
        summary: 'Use structured prompts to brainstorm customer objections, cluster raw keywords, and outline briefs.',
        keyTakeaways: [
          'Always verify search demand and facts against real tools and primary sources.'
        ]
      },
      {
        title: '02. Ad Copy & A/B Angle Brainstorming',
        summary: 'Generate distinct value-proposition angles for testing, then refine character limits and tone manually.',
        keyTakeaways: [
          'Keep human judgment in charge of accuracy, compliance, and brand tone.'
        ]
      },
      {
        title: '03. Ethical Disclosure & Original Value',
        summary: 'Pair AI productivity with real examples, firsthand observations, and verifiable data.',
        keyTakeaways: [
          'Search engines reward helpful, original content regardless of tooling—sloppy automation never wins.'
        ]
      }
    ]
  }
];

export const MCQ_QUESTIONS: McqQuestion[] = [
  {
    id: 'mcq-1',
    topic: 'SEO',
    question: 'What is the primary purpose of a canonical link tag (<link rel="canonical">) on a webpage?',
    options: [
      'To tell search engines which URL is the preferred master version when similar or duplicate URLs exist',
      'To force Google to rank a page #1 within 24 hours',
      'To block search engines from crawling images on the page',
      'To compress JavaScript bundles for faster mobile loading'
    ],
    correctIndex: 0,
    explanation: 'A canonical tag prevents duplicate-content confusion by signaling the authoritative URL you want indexed and credited with ranking signals.'
  },
  {
    id: 'mcq-2',
    topic: 'SEO',
    question: 'Which HTML heading structure follows best SEO and accessibility practices for a homepage?',
    options: [
      'Using five H1 tags for every section headline',
      'Skipping H1 and starting directly with H4 tags for styling',
      'One clear H1 for the primary page topic, followed by logical H2 and H3 subheadings',
      'Wrapping the navigation logo and footer copyright in H1 tags'
    ],
    correctIndex: 2,
    explanation: 'A single descriptive H1 paired with nested H2 and H3 headings helps both screen readers and search engines understand page hierarchy.'
  },
  {
    id: 'mcq-3',
    topic: 'Keyword Research',
    question: 'A user searches "best budget DSLR camera under 40000 comparison". Which search intent does this represent?',
    options: [
      'Navigational intent',
      'Commercial investigation intent',
      'Local navigational intent',
      'Purely brand support intent'
    ],
    correctIndex: 1,
    explanation: 'Queries with "best", "comparison", or "review" show Commercial Investigation intent—the user is actively evaluating options before buying.'
  },
  {
    id: 'mcq-4',
    topic: 'Google Ads',
    question: 'Why should advertisers add negative keywords to a Google Search campaign?',
    options: [
      'To increase cost-per-click intentionally',
      'To prevent ads from showing on irrelevant searches that waste budget',
      'To bypass Google Ads editorial character limits',
      'To automatically double organic search rankings'
    ],
    correctIndex: 1,
    explanation: 'Negative keywords filter out mismatched queries (for example excluding "free" or "jobs" when selling paid services), protecting budget and improving CTR.'
  },
  {
    id: 'mcq-5',
    topic: 'Google Ads',
    question: 'In a standard Google Responsive Search Ad (RSA), what is the maximum character limit per headline?',
    options: [
      '15 characters',
      '30 characters',
      '60 characters',
      '120 characters'
    ],
    correctIndex: 1,
    explanation: 'Each RSA headline supports up to 30 characters, while descriptions support up to 90 characters.'
  },
  {
    id: 'mcq-6',
    topic: 'Analytics',
    question: 'Where should you NEVER place UTM tracking parameters?',
    options: [
      'Links inside an email newsletter',
      'Links in an Instagram bio or social post',
      'Internal links pointing from one page of your own website to another',
      'Links used in influencer or partner campaigns'
    ],
    correctIndex: 2,
    explanation: 'Adding UTMs to internal links overwrites the visitor’s original acquisition source in analytics and fragments session attribution.'
  },
  {
    id: 'mcq-7',
    topic: 'Analytics',
    question: 'In GA4, what does the "utm_medium" parameter typically identify?',
    options: [
      'The exact keyword someone typed into Chrome',
      'The marketing channel category such as cpc, email, social, or referral',
      'The physical server location of the website host',
      'The total revenue generated in a quarter'
    ],
    correctIndex: 1,
    explanation: 'utm_source names the platform (e.g., linkedin, newsletter), whereas utm_medium identifies the channel type (e.g., social, email, cpc).'
  },
  {
    id: 'mcq-8',
    topic: 'Backlinks',
    question: 'Which backlink profile characteristic carries the highest long-term SEO value?',
    options: [
      '500 automated comments on unrelated blogs',
      'Editorial links from topically relevant, trustworthy websites',
      'Hidden footer links bought in bulk packages',
      'Identical exact-match commercial anchor text on every link'
    ],
    correctIndex: 1,
    explanation: 'Search engines value natural, editorially earned links from credible sites within a relevant topic space over volume-based spam.'
  },
  {
    id: 'mcq-9',
    topic: 'Content Marketing',
    question: 'What is "keyword cannibalization"?',
    options: [
      'Using internal links between a pillar guide and a supporting post',
      'Having multiple pages on the same site competing for the exact same search intent and keyword',
      'Adding alt text to product photography',
      'Refreshing last year’s blog post with updated examples'
    ],
    correctIndex: 1,
    explanation: 'When two or more pages target the identical intent, search engines split ranking signals between them instead of ranking one strong page.'
  },
  {
    id: 'mcq-10',
    topic: 'Email Marketing',
    question: 'Which practice directly improves long-term email deliverability and inbox placement?',
    options: [
      'Buying third-party contact lists and blasting daily offers',
      'Using all-caps deceptive "RE:" subject lines',
      'Sending only to opt-in subscribers, authenticating SPF/DKIM/DMARC, and removing inactive bounces',
      'Hiding the unsubscribe link in tiny white text'
    ],
    correctIndex: 2,
    explanation: 'Permission-based lists, proper DNS authentication, and low complaint/bounce rates build strong sender reputation.'
  },
  {
    id: 'mcq-11',
    topic: 'Social Media',
    question: 'When evaluating educational carousels on LinkedIn or Instagram, which engagement signal most strongly shows lasting value?',
    options: [
      'Saves and shares to peers',
      'Raw impression count alone',
      'Number of hashtags stuffed at the bottom',
      'Posting at random hours without a hook'
    ],
    correctIndex: 0,
    explanation: 'Saves and shares indicate readers found the resource worth revisiting or recommending, which drives deeper organic distribution.'
  },
  {
    id: 'mcq-12',
    topic: 'AI Marketing',
    question: 'What is the safest, highest-impact way for a beginner marketer to use AI tools?',
    options: [
      'Publishing unedited AI drafts directly without checking claims or tone',
      'Using AI to outline, brainstorm angles, and cluster data while verifying facts and adding human examples',
      'Asking AI to invent client statistics and testimonials',
      'Replacing analytics tracking completely with AI guesses'
    ],
    correctIndex: 1,
    explanation: 'AI accelerates research synthesis and drafting, while human verification, brand voice, and real examples ensure trust and quality.'
  }
];

export const INTERVIEW_PREP: InterviewItem[] = [
  {
    id: 'int-1',
    topic: 'SEO',
    question: 'How would you approach SEO for a brand-new website from day one?',
    whatInterviewerChecks: 'Structured thinking across technical crawlability, search intent research, and realistic prioritization.',
    sampleAnswer:
      'First, I verify technical foundations: clean URLs, HTTPS, mobile responsiveness, XML sitemap, robots.txt, and analytics/Search Console setup. Next, I map customer problems into keyword clusters sorted by intent, create dedicated helpful pages with clear titles/H1s, connect them via logical internal links, and gradually build credibility through shareable guides or partnerships.'
  },
  {
    id: 'int-2',
    topic: 'SEO',
    question: 'Explain the difference between On-Page SEO, Off-Page SEO, and Technical SEO.',
    whatInterviewerChecks: 'Clear foundational definitions without buzzword confusion.',
    sampleAnswer:
      'On-Page SEO focuses on content helpfulness, keyword alignment, headings, meta tags, and internal links on the page itself. Technical SEO ensures search engines can crawl, index, and load the site quickly and cleanly (Core Web Vitals, canonicals, schema, mobile UX). Off-Page SEO builds external authority and trust signals such as relevant backlinks and brand mentions.'
  },
  {
    id: 'int-3',
    topic: 'Google Ads',
    question: 'Your Google Search ad has a high Click-Through Rate (CTR) but very few conversions. What do you check first?',
    whatInterviewerChecks: 'Diagnostic ability across search terms, message match, and landing page UX.',
    sampleAnswer:
      'High CTR with low conversions usually points to a mismatch after the click or unqualified search terms. I inspect the Search Terms report to add negative keywords, confirm the landing page headline fulfills the exact promise of the ad, check mobile page load speed and form usability, and verify that conversion tracking fires properly.'
  },
  {
    id: 'int-4',
    topic: 'Analytics',
    question: 'How do you track whether an Instagram reel or email newsletter actually drove signups?',
    whatInterviewerChecks: 'Practical familiarity with UTM parameters and GA4 key events.',
    sampleAnswer:
      'I tag every outbound campaign link with consistent UTM parameters—specifying utm_source, utm_medium, and utm_campaign—and configure a clear conversion event (like lead_form_submit) in GA4. Then I compare Traffic Acquisition reports by campaign to measure both visits and completed actions.'
  },
  {
    id: 'int-5',
    topic: 'Content Marketing',
    question: 'How do you decide what content topic to create next for a business?',
    whatInterviewerChecks: 'Alignment with audience needs and business goals rather than guessing.',
    sampleAnswer:
      'I start with real audience questions from sales or support conversations, combine them with search intent research to spot gaps competitors missed, and prioritize topics that naturally connect to what the business solves.'
  },
  {
    id: 'int-6',
    topic: 'Social Media',
    question: 'How would you prove social media ROI to a skeptical founder?',
    whatInterviewerChecks: 'Ability to connect engagement metrics to website traffic and business pipeline.',
    sampleAnswer:
      'Rather than reporting only likes or follower counts, I track meaningful engagement (saves, shares, meaningful replies), UTM-tagged profile/post clicks, assisted conversions in analytics, and inbound inquiries mentioning social content.'
  },
  {
    id: 'int-7',
    topic: 'AI Marketing',
    question: 'How do you use AI in digital marketing without making content sound generic?',
    whatInterviewerChecks: 'Editorial discipline, prompt specificity, and fact verification.',
    sampleAnswer:
      'I treat AI as a research and structuring assistant—using it to summarize audience objections, test headline angles, or cluster keyword lists—while writing the final examples, case nuances, and brand voice manually and verifying every statistic or claim.'
  },
  {
    id: 'int-8',
    topic: 'Email Marketing',
    question: 'Why is open rate alone no longer enough to judge an email campaign?',
    whatInterviewerChecks: 'Awareness of privacy mail pre-fetching and focus on real action metrics.',
    sampleAnswer:
      'Mail privacy features can pre-load tracking pixels and inflate open rates. Click-through rate (CTR), reply rate, conversion rate on the destination page, and list health (low bounces/unsubscribes) provide far more reliable signals of genuine engagement.'
  }
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'proj-seo-audit',
    title: 'Local Business SEO Audit Case Study',
    category: 'SEO & Technical Audit',
    duration: 'Weekend Project · 4–6 Hours',
    objective: 'Pick a real local business website and document actionable fixes for crawlability, on-page structure, and local search visibility.',
    deliverables: [
      'Title tag & meta description rewrite sheet for 5 key pages',
      'Heading hierarchy (H1/H2/H3) and alt-text gap audit',
      'Mobile speed & Core Web Vitals observations with priority fixes'
    ],
    checklist: [
      'Select a real local café, clinic, or tuition center website',
      'Inspect homepage and service pages for duplicate or missing H1/meta tags',
      'Draft improved 50–60 char titles and 140–155 char meta descriptions',
      'Check sitemap.xml, robots.txt, and mobile layout usability',
      'Package findings into a crisp 4-slide PDF or Notion case study'
    ],
    portfolioTip: 'Show before-and-after title tag rewrites side by side so recruiters immediately see your practical judgment.'
  },
  {
    id: 'proj-keyword-map',
    title: 'Search Intent & Keyword Architecture Blueprint',
    category: 'Keyword & Content Strategy',
    duration: '3–4 Hours',
    objective: 'Build a structured 30-keyword research workbook grouped by topic cluster, search intent, and recommended content format.',
    deliverables: [
      '30 researched keywords organized into 4–5 topic clusters',
      'Search intent classification (Informational / Commercial / Transactional)',
      '1-page content brief for the highest-priority pillar guide'
    ],
    checklist: [
      'Pick an industry niche (e.g., fitness coaching, SaaS invoicing, or EdTech)',
      'Gather 30 real queries using Google Autocomplete and People Also Ask',
      'Classify each query by search intent and map to one target URL',
      'Write a full H1/H2/H3 outline for the top pillar article'
    ],
    portfolioTip: 'Explain why you excluded certain high-volume keywords due to mismatched intent—recruiters love strategic restraint.'
  },
  {
    id: 'proj-ads-blueprint',
    title: 'Google Search Campaign & Ad Copy Mockup',
    category: 'Google Ads & Paid Search',
    duration: '4 Hours',
    objective: 'Design a complete beginner search campaign structure with tightly themed ad groups, match types, negative keywords, and RSA copy.',
    deliverables: [
      'Campaign blueprint with 2 tightly themed ad groups',
      'Starter negative keyword exclusion list (15+ terms)',
      'Responsive Search Ad variations adhering to 30/90 character limits'
    ],
    checklist: [
      'Define a single measurable campaign goal (lead form or demo signup)',
      'Select 8–10 Phrase/Exact match keywords split into 2 ad groups',
      'Draft 5 headlines (<= 30 chars) and 3 descriptions (<= 90 chars) per ad group',
      'List 15 negative keywords to prevent wasted beginner ad spend'
    ],
    portfolioTip: 'Highlight your negative keyword list—it demonstrates cost discipline from day one.'
  },
  {
    id: 'proj-analytics-utm',
    title: 'GA4 Conversion & UTM Tracking Plan',
    category: 'Analytics & Attribution',
    duration: '2–3 Hours',
    objective: 'Create a clean measurement plan mapping business goals to GA4 events and standardized UTM naming conventions.',
    deliverables: [
      'Event taxonomy table (Event Name, Trigger, Parameters, Key Event status)',
      'Standardized UTM link sheet for Social, Email, and Search campaigns',
      'Sample weekly KPI review template'
    ],
    checklist: [
      'Define 3 meaningful user actions (e.g., syllabus_open, lab_complete, contact_submit)',
      'Create consistent lowercase UTM rules for source, medium, and campaign',
      'Generate 6 test campaign URLs and verify formatting',
      'Document how you diagnose high bounce vs low conversion'
    ],
    portfolioTip: 'Attach screenshots of your cleanly structured spreadsheet—clean tracking plans immediately stand out for entry-level roles.'
  }
];

export const RESOURCE_TEMPLATES: ResourceTemplate[] = [
  {
    id: 'res-seo-checklist',
    title: 'On-Page & Technical SEO Audit Sheet',
    format: 'CSV',
    category: 'SEO',
    description: 'Ready-to-use spreadsheet checklist covering title tags, meta descriptions, H1 hierarchy, canonicals, alt text, and crawl checks.',
    filename: 'seekho-digital-seo-audit-checklist.csv',
    content: `Category,Check Item,Target Standard,Priority,Status,Notes
Crawlability,XML Sitemap present and valid,All indexable URLs included,High,Pending,Verify /sitemap.xml loads HTTP 200
Crawlability,Robots.txt configured properly,No accidental Disallow: /,High,Pending,Confirm sitemap reference included
Canonicalization,Self-referencing canonical tag,One preferred URL per page,High,Pending,Check query parameter duplicates
On-Page,Unique Title Tag,50-60 characters with core topic early,High,Pending,Avoid duplicate titles across pages
On-Page,Compelling Meta Description,130-155 characters matching page value,Medium,Pending,Include clear reader benefit
Structure,Single H1 per page,One H1 matching primary page intent,High,Pending,Use H2 and H3 sequentially below
Media,Descriptive Image Alt Text,Accurate plain-language description,Medium,Pending,Leave decorative icons empty alt=""
Performance,Mobile Viewport & Core Web Vitals,No horizontal scroll; fast LCP,High,Pending,Test on 360px mobile screen`
  },
  {
    id: 'res-keyword-sheet',
    title: 'Keyword Intent & Content Mapping Template',
    format: 'CSV',
    category: 'Keyword Research',
    description: 'Structured template to organize search queries by cluster, search intent, target URL, and recommended page format.',
    filename: 'seekho-digital-keyword-research-template.csv',
    content: `Topic Cluster,Target Keyword,Search Intent,Recommended Format,Target URL Slug,Priority
SEO Basics,how search engines index websites,Informational,Beginner Guide,/learn/how-search-engines-work,High
SEO Basics,on page seo checklist for beginners,Informational,Checklist Template,/resources/seo-checklist,High
Paid Search,google ads match types explained,Informational,Comparison Guide,/learn/google-ads-match-types,Medium
Paid Search,google search ads copy template,Commercial,Interactive Tool & Guide,/practice/ad-copy-lab,High
Analytics,utm campaign builder guide,Transactional,Interactive Utility,/resources/utm-builder,Medium`
  },
  {
    id: 'res-content-calendar',
    title: '30-Day Digital Marketing Content Calendar',
    format: 'CSV',
    category: 'Content & Social',
    description: 'Organize weekly content pillars across Blog, LinkedIn, Instagram, and Email with built-in UTM tracking columns.',
    filename: 'seekho-digital-content-calendar.csv',
    content: `Week,Publish Date,Channel,Content Pillar,Working Title / Hook,Primary CTA,UTM Campaign
Week 1,Monday,Blog,Foundations,How Search Intent Shapes Every Ranking Page,Try the Intent Lab,week1_seo_intent
Week 1,Wednesday,LinkedIn,Practical Breakdown,5 On-Page Fixes Beginners Miss Before Launching,Download Checklist,week1_linkedin_seo
Week 1,Friday,Email,Weekly Digest,Your First Practical SEO Audit Step-by-Step,Open Free Lab,week1_newsletter
Week 2,Tuesday,Instagram,Carousel,30 vs 90 Characters: Writing Clear Google Search Ads,Practice Ad Copy,week2_ig_ads`
  },
  {
    id: 'res-backlink-guide',
    title: 'Ethical Backlink & Outreach Starter Guide',
    format: 'Markdown',
    category: 'Backlinks',
    description: 'Beginner-friendly framework for building linkable resources and writing respectful, relevant outreach emails without spam.',
    filename: 'seekho-digital-outreach-guide.md',
    content: `# Ethical Backlink & Outreach Starter Guide — SEEKHO DIGITAL

## 1. Before You Send Any Email
- Confirm the site is genuinely relevant to your topic.
- Verify you have created a genuinely helpful resource (guide, checklist, original breakdown, or broken-link replacement).
- Find the real editor or content owner rather than blasting generic inboxes.

## 2. Three-Part Respectful Pitch Structure
1. **Specific Context**: Reference the exact article and section you read.
2. **Clear Value**: Point out a broken link or a missing beginner explanation where your resource directly helps their readers.
3. **Zero Pressure**: Keep it under 90 words and never demand a link.

## 3. Sample Outreach Template
Subject: Quick note on your [Topic] guide

Hi [Name],

I was reading your guide on [Article Title] and really appreciated how clearly you explained [Specific Point].

I noticed the link in the section on [Subtopic] currently returns a 404. If you are updating that page, I put together a free [Checklist/Guide Name] that covers the exact steps for beginners: [URL].

Either way, thanks for putting together such a practical resource!

Best,
[Your Name]`
  }
];

export const ROADMAP_STAGES: RoadmapStage[] = [
  {
    stage: 1,
    title: 'Stage 01. Digital Foundations & Search Intent',
    timeframe: 'Weeks 1–2',
    focus: 'Understand how websites, search engines, audiences, and customer journeys connect before touching complex tools.',
    skills: [
      'How crawling, indexing, and organic search work',
      'Identifying Informational, Commercial, and Transactional intent',
      'Writing clear value propositions and page headlines',
      'Core marketing vocabulary (CTR, CPC, Impressions, Conversions)'
    ],
    outcome: 'You can evaluate any webpage and identify who it serves and what search intent it answers.',
    recommendedLab: 'Keyword Intent Classifier'
  },
  {
    stage: 2,
    title: 'Stage 02. Organic Growth: SEO & Content Systems',
    timeframe: 'Weeks 3–5',
    focus: 'Build search-friendly pages, conduct structured keyword research, and organize helpful content clusters.',
    skills: [
      'Title tags, meta descriptions, semantic H1–H3 structure',
      'Keyword clustering and avoiding cannibalization',
      'Internal linking and ethical link-building principles',
      'Repurposing long-form guides for social channels'
    ],
    outcome: 'You complete a full Local Business SEO Audit case study for your portfolio.',
    recommendedLab: 'On-Page SEO Snippet Optimizer'
  },
  {
    stage: 3,
    title: 'Stage 03. Paid Acquisition, Email & Analytics',
    timeframe: 'Weeks 6–8',
    focus: 'Launch structured Google Search ad concepts, build permission-based email flows, and measure every click cleanly.',
    skills: [
      'Google Ads campaign/ad group structure & match types',
      'Negative keyword discipline & 30/90-char ad copywriting',
      'GA4 conversion events & consistent UTM campaign tagging',
      'Welcome email sequences and deliverability basics'
    ],
    outcome: 'You assemble a Google Search Campaign Blueprint and GA4 UTM Tracking Plan.',
    recommendedLab: 'Google Search Ad Copy Lab & UTM Builder'
  },
  {
    stage: 4,
    title: 'Stage 04. AI Workflows, Portfolio & Interview Readiness',
    timeframe: 'Weeks 9–12',
    focus: 'Combine AI productivity with human judgment, polish 2–3 portfolio case studies, and practice structured interview answers.',
    skills: [
      'Using AI for research clustering & copy variation responsibly',
      'Diagnosing traffic vs conversion bottlenecks',
      'Presenting before-and-after portfolio work clearly',
      'Answering scenario-based digital marketing interview questions'
    ],
    outcome: 'You walk into beginner digital marketing roles or freelance discovery calls with verifiable practical work.',
    recommendedLab: 'MCQ Mastery & Interview Prep Deck'
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Is SEEKHO DIGITAL really free for beginners?',
    answer:
      'Yes. All foundational lessons, interactive lab exercises, MCQ practice quizzes, interview prep guides, and downloadable templates on SEEKHO DIGITAL are completely free to access—with no login wall or hidden fees.'
  },
  {
    question: 'Do I need coding or prior marketing experience to start?',
    answer:
      'Not at all. Everything starts from zero in plain language. Where basic HTML concepts like Title Tags, H1s, or alt attributes appear in SEO, you learn them through hands-on visual previews.'
  },
  {
    question: 'How does the Practical Learning Lab help me get ready for real work?',
    answer:
      'Watching tutorials alone rarely builds confidence. Our Practical Lab lets you write real SEO snippets, check Google Ads character limits, classify search intent, and build valid UTM campaign links with instant feedback.'
  },
  {
    question: 'Does SEEKHO DIGITAL issue paid certificates?',
    answer:
      'No. Hiring teams care far more about what you can actually produce than generic completion badges. Instead of selling certificates, SEEKHO DIGITAL guides you to build tangible portfolio projects—like SEO audits, keyword maps, and tracking plans.'
  },
  {
    question: 'How much time should I dedicate each week?',
    answer:
      'Studying 45 to 60 minutes a day—reading one lesson module, completing one lab check, and working steadily through a weekend portfolio project—allows most beginners to build strong foundational confidence within 8 to 12 weeks.'
  }
];
