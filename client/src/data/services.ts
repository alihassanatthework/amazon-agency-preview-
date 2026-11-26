/**
 * The six service categories and their items — client-approved wording, used
 * verbatim rather than rewritten. Every count on the site derives from this
 * array so the published figure cannot drift.
 *
 * Descriptions are intentionally omitted where none were supplied — the item
 * names below are the exact, complete source of truth for each service.
 */
export interface ServiceItem { name: string; description?: string; additionalCost?: boolean }
/** A named stage of how a discipline is actually run, shown on its page. */
export interface ServiceApproach { heading: string; body: string }
/** Per-discipline override of the Weekly/Monthly/Ongoing cards. */
export interface ServiceCadence { label: string; body: string }
export interface ServiceGroup {
  slug: string; title: string; short: string; icon: string;
  summary: string; problem: string[]; additionalCost?: boolean;
  items: ServiceItem[];
  /**
   * Optional, and only Advertising & Marketing carries them today. Both were
   * added so the advertising page could describe its own work in the detail
   * Amazon's Solution Provider review asks for, instead of inheriting the
   * generic account-health cadence every discipline shared. The other five
   * fall back to the shared copy in pages/ServiceDetail until written.
   */
  approach?: ServiceApproach[];
  cadence?: ServiceCadence[];
}

export const services: ServiceGroup[] = [
  {
    slug: 'account-setup', icon: 'settings',
    title: 'Account Setup', short: 'Account Setup',
    summary: 'Everything set up right from day one — Brand Registry, settings, notifications and a seller and brand profile built to reduce fees and returns.',
    problem: ['It becomes a second job', "There's no one to call"],
    items: [
      { name: 'Amazon Brand Registry',
        description: 'We enrol the brand in Brand Registry and see the application through, including the trademark evidence Amazon asks for. Registry is what unlocks A+ content, Brand Story, Posts, Brand Tailored Promotions and the reporting the rest of the account work depends on, so it is done first rather than left as an afterthought.' },
      { name: 'All Setting Reconfiguration',
        description: 'Every account setting is reviewed against how you actually sell: shipping templates and handling times, returns settings, tax and business details, user permissions, and the marketplace and fulfilment options that are switched on. Defaults are set for an average seller and quietly cost money on accounts that are not average.' },
      { name: 'Amazon Money Back Programs',
        description: 'Amazon owes most sellers money they never claim — lost and damaged inventory, overcharged weight and dimension fees, reimbursements for returns that never arrived back. We identify what is recoverable on your account and file the cases to recover it.' },
      { name: 'Notifications/Customer Setup for Team',
        description: 'Account notifications are routed to the people who can act on them, with user permissions set so each person has the access their role needs and no more. An account health alert that lands in an unread shared mailbox is the same as no alert at all.' },
      { name: 'Settings Reduce Return Rate',
        description: 'Return reasons are read to find what is actually driving them — sizing, expectations set by the listing, packaging, the wrong variation being bought — and the settings and listing details that cause avoidable returns are corrected.' },
      { name: 'Build Seller & Brand Profile',
        description: 'The storefront, brand profile and seller profile are built out properly: brand description, logo, imagery and the policies and contact details buyers see. These are the pages Amazon and buyers use to judge whether a brand is established.' },
      { name: 'Reduce Amazon Fees',
        description: 'We check the fee classification on every ASIN — size tier, weight and dimensions, referral category, FBA versus FBM — and challenge what is wrong. Mis-measured items and mis-assigned categories are common and are charged on every single unit until corrected.' },
    ],
  },
  {
    slug: 'listing-optimization', icon: 'brand-image',
    title: 'Listing Optimization', short: 'Listing Optimization',
    summary: 'Listings built to convert — organised catalogue structure, imagery, AI-assisted copy, A+ content and the bundle and variation work beneath them.',
    problem: ['Listings drift', 'The rules change constantly'],
    items: [
      { name: 'Create new listings (FBA & FBM)',
        description: 'New listings are built complete rather than published and patched: category and browse node chosen deliberately, every attribute filled, compliance fields answered, and fulfilment set as FBA or FBM to suit the product. A listing created properly the first time avoids the suppressions and search-invisibility that follow an incomplete one.' },
      { name: 'Organize all products in Parent-Child relationships based on similarity',
        description: 'Catalogues are restructured so related products sit under the right parent, with sizes, colours and counts as child variations. This consolidates reviews and ranking signals onto one page instead of splitting them across near-duplicate listings, and it is how GRINDS went from four variety packs to ten without fragmenting the catalogue.' },
      { name: 'Synchronize Product Reviews',
        description: 'When variations are merged or restructured, reviews can be stranded on the wrong child or lost entirely. We make sure review history follows the products it belongs to, so a restructure does not cost you the social proof you already earned.' },
      { name: 'Create infographics',
        description: 'Listing images are designed to answer the questions that stop a purchase — dimensions, materials, what is in the box, how it is used, how it compares to the alternative. Each image in the gallery is given a job rather than being another angle of the same product on white.' },
      { name: 'Using Tools with AI Advances to Write Titles, bullet points, product descriptions',
        description: 'Titles, bullets and descriptions are written against current keyword research, with AI tooling used to draft and test variants and a person deciding what ships. Copy is written for the shopper reading it and the terms they search, not stuffed to the character limit.' },
      { name: 'Build Brand Story & Premium A+ Content',
        description: 'A+ content and Brand Story modules are built across the catalogue — comparison charts, brand narrative, cross-sell modules — so the detail page sells beyond the bullets and visitors move between your products rather than back to search.' },
      { name: '3D Images of all products',
        description: '3D and rendered product imagery where the catalogue supports it, giving shoppers an interactive view of the product and giving the gallery assets that photography alone cannot produce.' },
      { name: 'Case work',
        description: 'Listings get suppressed, merged, hijacked, flagged for compliance or silently changed by Amazon. We open and pursue the cases to get them fixed, including the escalations that go beyond a first-line reply — the work Pyro Putty describes as "quick problem solving when things go south on listings".' },
      { name: 'Product recommendations (bundles, colors, sizes)',
        description: 'We read the catalogue and the demand data for what is missing: bundles that raise order value, variations that capture searches you are not present for, and sizes or counts competitors offer and you do not.' },
    ],
    approach: [
      { heading: 'Audit the catalogue as it stands',
        body: 'Every ASIN is reviewed before anything is edited — suppressed and stranded listings, incomplete attributes, variations that should be grouped and are not, images that do not answer the obvious objection, and copy that is not targeting terms the product can realistically rank for. That assessment is part of the free audit and you keep it either way.' },
      { heading: 'Fix the structure first',
        body: 'Parent-child relationships are corrected before copy or imagery, because a well-written listing in the wrong place in the catalogue still competes with itself. Reviews and ranking signals are consolidated onto the pages that should carry them.' },
      { heading: 'Rebuild the page',
        body: 'Titles, bullets and descriptions are rewritten against current keyword research; the image gallery is rebuilt so each slot answers a specific question; A+ and Brand Story modules are added so the page keeps selling past the fold.' },
      { heading: 'Then let advertising compound it',
        body: 'Paid traffic is pointed at listings that are already converting, not used to compensate for ones that are not. Optimised listings first, organic position second, advertising third — in that order, because the alternative is paying to send shoppers to a page that loses them.' },
      { heading: 'Keep it from drifting',
        body: 'Amazon changes categories, merges variations and suppresses listings without warning, and competitors edit shared detail pages. The catalogue is monitored and corrected on a schedule rather than revisited when sales drop.' },
    ],
    cadence: [
      { label: 'Weekly',
        body: 'Catalogue checks for suppressed, stranded or altered listings, open case work pursued, and a 30-minute call with your account manager — with email throughout the week.' },
      { label: 'Monthly',
        body: 'Keyword and conversion review across the catalogue, copy and imagery updated where the data says it should be, and new listings, bundles and variations built as the range changes.' },
      { label: 'Ongoing',
        body: 'A+ and Brand Story rollout across the catalogue, 3D and infographic production, review consolidation after restructures, and the recommendations for bundles, colours and sizes worth adding next.' },
    ],
  },
  {
    slug: 'account-health', icon: 'rudder',
    title: 'Account Health', short: 'Account Health',
    summary: 'Account health monitored and protected — performance notifications, IPI, negative review removal and Voice of the Customer, checked on a schedule.',
    problem: ["There's no one to call", 'The rules change constantly'],
    items: [
      { name: 'Check Account Health Regularly & Fix Issues',
        description: 'The Account Health dashboard is reviewed on a schedule, not when something breaks: Order Defect Rate, late shipment and cancellation rates, valid tracking, policy violations and the Account Health Rating itself. Problems are addressed while they are still warnings, because the gap between a warning and a suspension is often days.' },
      { name: 'Review all Performance notifications & address them as needed',
        description: 'Every performance notification is read and answered — intellectual-property complaints, listing policy violations, restricted-product flags, safety and documentation requests. Where a plan of action or appeal is needed, we write it and submit it, with the evidence Amazon asks for in the form it expects.' },
      { name: 'Inventory Performance Index Review & Resolve issues',
        description: 'IPI is monitored and the things that move it are worked on: excess and aged inventory, stranded and unfulfillable units, sell-through, and in-stock rate on the products that matter. A low IPI costs you storage limits and higher fees before it costs you anything else.' },
      { name: 'Monthly Negative Seller Reviews Removal',
        description: 'Seller feedback is reviewed monthly and the entries that breach Amazon’s own guidelines — product reviews left as seller feedback, feedback for FBA issues Amazon caused, abusive or irrelevant comments — are challenged and removed where the policy allows it.' },
      { name: 'Voice of the Customer Checks & Provide Recommendations',
        description: 'The Voice of the Customer dashboard is checked for listings slipping toward Poor or Very Poor CX health, the underlying complaint is traced to its cause, and the listing, packaging or settings behind it are corrected before the NCX rate starts suppressing the product.' },
    ],
    approach: [
      { heading: 'Know the state of the account',
        body: 'We start with a full read of account health: current rating, every open violation and notification, ODR and shipping metrics, IPI, and the Voice of the Customer position on each listing. Most sellers discover problems when Amazon escalates them; the point of this is to find them first.' },
      { heading: 'Clear what is already open',
        body: 'Existing violations, suppressions and flags are worked through in order of what threatens selling privileges soonest. Where Amazon requires a plan of action or an appeal, we write and submit it with the supporting evidence rather than sending a reply that gets a template response.' },
      { heading: 'Monitor on a schedule',
        body: 'Account health, performance notifications and IPI are checked on a fixed cadence so issues are caught as warnings. This is what Health As It Ought To Be describes as "all I have to do is let Blake know something is going on and then it gets fixed".' },
      { heading: 'Escalate properly when it matters',
        body: 'Some cases are not resolved by the first reply. We pursue escalations through the right channels — including reinstatements after a product has been wrongly removed, as RV Bug Stop was when a product name was mistaken for a pesticide class.' },
      { heading: 'Fix the cause, not just the case',
        body: 'A resolved violation that recurs next quarter is not resolved. Where a complaint traces back to listing accuracy, packaging, shipping settings or a supplier, that is corrected too, so the same case does not reopen under a different number.' },
    ],
    cadence: [
      { label: 'Weekly',
        body: 'Account health dashboard and performance notifications reviewed, open cases and appeals pursued, and a 30-minute call with your account manager — with email throughout the week.' },
      { label: 'Monthly',
        body: 'Negative seller feedback reviewed and challenged where policy allows, IPI and stranded-inventory review, Voice of the Customer check across the catalogue, and a written summary of what was raised and what was resolved.' },
      { label: 'Ongoing',
        body: 'Appeals and plans of action as they are needed, reinstatement work, escalation to Amazon contacts where a case stalls, and the listing or settings corrections that stop the same issue recurring.' },
    ],
  },
  {
    slug: 'advertising-marketing', icon: 'marketing',
    title: 'Advertising & Marketing', short: 'Advertising & Marketing',
    summary: 'Advertising optimisation measured against profit, not impressions — campaign structure, keyword targeting, bids and budget rebuilt around contribution margin, then run on a weekly cadence against your targets.',
    problem: ['Fees keep climbing', 'Opportunities stay invisible'],
    /**
     * Descriptions and the approach/cadence below describe how BLAZON already
     * ran the published case studies — every claim traces to one of them:
     * Aloha Bay (branded-search waste, contribution margin over raw ACOS, 14%
     * ACOS while raising prices), GRINDS (campaign and keyword restructuring
     * taking TACOS 20%→9% on an unchanged $40,000 budget, weekly PPC cadence,
     * monthly TACOS review, per-launch keyword plans), VetRx (campaigns
     * structured to reach an efficient TACOS rather than spending broadly),
     * plus the published $3,000/month managed ceiling and 5–10%-of-gross
     * budget guidance. Nothing here asserts a service the site cannot already
     * evidence. AWAITING CLIENT SIGN-OFF before this is treated as final.
     */
    items: [
      { name: 'Optimize ad campaigns',
        description: 'We audit the account first — where spend is going, which campaigns earn it and which are defending search terms you already own. Then we rebuild the structure: campaigns and ad groups organised so budget can be steered, keyword and product targeting set deliberately, wasteful search terms excluded, and bids and budgets managed against the targets we agree. Performance is judged on contribution margin rather than raw ACOS, because a low ACOS on a product that does not pay for itself is not a result.' },
      { name: 'Implement BLAZON’s Organic Growth Strategy using ads',
        description: 'Paid is the third step, not the first. Listings are cleaned and optimised, organic position is built, and only then is advertising pointed at the places where it compounds that work rather than substituting for it. New products and variations launch with their own keyword and positioning plan instead of being added to an existing campaign.' },
      { name: 'Create Promotions for Event Days (Prime Day)',
        description: 'Prime Day, Black Friday and the other event days are planned ahead — deals submitted to deadline, inventory and budget set for the traffic, and pricing checked so a discount does not land on a product that cannot carry it.' },
      { name: 'B2B Pricing discounts, Brand Tailored Promotions, & Coupons',
        description: 'The promotional mechanics most accounts leave switched off: business pricing and quantity discounts for Amazon Business buyers, Brand Tailored Promotions aimed at your own audiences, and coupons — each used where it moves volume or rank, not run continuously until it only discounts sales you would have made anyway.' },
      { name: 'Create Amazon Posts',
        description: 'Posts are free placement on your own and competitors’ listings. We publish them on a schedule against your brand imagery so the surface is working rather than sitting empty.' },
      { name: 'Manage Amazon Influencers',
        description: 'Finding and briefing Amazon influencers for your catalogue, and running the relationship — so the content lands on your listings and in the Inspire feed rather than being a one-off post that disappears.' },
    ],
    approach: [
      { heading: 'Audit before spend',
        body: 'We start by reading the account as it is: where the budget actually goes, which search terms you are paying to defend, what the current ACOS and TACOS are, and which products can carry ad spend at all once fees are counted. That assessment is part of the free audit, and you keep it whether or not you work with us.' },
      { heading: 'Rebuild the structure',
        body: 'Campaigns and ad groups are reorganised so that budget can be moved deliberately rather than spread evenly. Keyword and product targeting is set per campaign, search-term reports drive what gets excluded, and spend is moved off branded defence and into categories where the brand is not yet present — which is exactly what took Aloha Bay to a 14% ACOS while prices went up.' },
      { heading: 'Manage to a target, weekly',
        body: 'Bids and budgets are reviewed weekly against the target we agree with you, not adjusted reactively. On GRINDS that cadence took TACOS from 20% to 9% without changing the $40,000 monthly budget — the same spend, structured better.' },
      { heading: 'Report in numbers you can check',
        body: 'You get the figures that decide whether advertising is working: spend, ACOS and TACOS against target, what changed in the account and why, and what is planned next. Monthly reviews also cover referral and FBA costs, because ad efficiency gained and then lost to fees is not efficiency.' },
      { heading: 'Know the ceiling, and say so',
        body: 'Ad management is included up to $3,000 per month in spend. Above that we hand off to a specialist partner rather than pretend we are one, and we will tell you when you are approaching it. We generally recommend an ad budget of 5–10% of monthly gross sales.' },
    ],
    cadence: [
      { label: 'Weekly',
        body: 'PPC optimisation — bid and budget review against target, search-term review and negative targeting, plus a 30-minute call with your account manager and email throughout the week.' },
      { label: 'Monthly',
        body: 'A written review of spend, ACOS and TACOS against the agreed target, what changed and why, and what is planned next — alongside referral-fee and FBA-cost checks so efficiency is not quietly given back.' },
      { label: 'Ongoing',
        body: 'Event-day and promotional planning, launch plans for new products and variations, and Posts and influencer work running against the same calendar. Most clients see meaningful movement around months four to six.' },
    ],
  },
  {
    slug: 'value-adds', icon: 'increase',
    title: 'Value Adds', short: 'Value Adds',
    summary: 'The extras that compound — reviews, badges, financing, beta programs, store followers and testing, run alongside the core account work.',
    problem: ['Opportunities stay invisible', 'It becomes a second job'],
    items: [
      { name: '3rd Party Tools & Service Recommendations',
        description: 'We tell you which tools are worth paying for on an account your size and which are not, and where a specialist partner is the right answer instead of us. We would rather say a tool is unnecessary than let you carry a subscription that duplicates work we already do.' },
      { name: 'Increase Product Reviews',
        description: 'Reviews are built through the routes Amazon permits — the Vine programme, Request a Review on eligible orders, and inserts and follow-up that stay inside policy. Nothing here involves incentivised or manipulated reviews, which is the fastest way to lose an account.' },
      { name: 'Unlocking Badges on Listings',
        description: 'Badges such as Amazon’s Choice, Best Seller and Climate Pledge Friendly are driven by criteria you can influence — pricing, availability, conversion, certification. We identify which are reachable on your catalogue and work toward them deliberately.' },
      { name: 'Customer Financing',
        description: 'Where it is available for your category and price point, buyer financing options are enabled so a higher-priced product is not losing sales at the final step.' },
      { name: 'Participating Amazon Programs & Events',
        description: 'Deal events, seasonal programmes and category promotions are planned against their deadlines — submissions made in time, inventory and budget set for the traffic, pricing checked so a discount lands on a product that can carry it.' },
      { name: 'Unlocking Amazon Beta Programs',
        description: 'Amazon opens new programmes and placements to limited sets of sellers. We watch for the ones relevant to your catalogue and get the account enrolled while the surface is still uncontested.' },
      { name: 'Increase Store Followers',
        description: 'Store followers are an audience you can reach later through Posts and Brand Tailored Promotions. We build that audience through the storefront, Posts and follow campaigns rather than treating the store as a static page.' },
      { name: 'A/B Testing',
        description: 'Manage Your Experiments is used to test titles, main images and A+ content against each other on live traffic, so a change ships because it measurably converted better, not because it looked better in a review meeting.' },
      { name: 'Amazon Global Selling',
        description: 'Expansion into other marketplaces where the product and the margin support it — listing creation and translation, fulfilment route, and the compliance and tax registration each marketplace requires before you can sell there.' },
    ],
  },
  {
    slug: 'team-trainings', icon: 'network',
    title: 'Team Trainings', short: 'Team Trainings',
    summary: 'Your team trained on the specifics — claims, compliance, shipping plans and the seller mistakes that are easiest to avoid.',
    problem: ['It becomes a second job', "There's no one to call"],
    items: [
      { name: 'Customer Services',
        description: 'Your team is trained on Amazon’s buyer-messaging rules and response-time expectations, and on handling the message types that turn into negative feedback or claims when answered badly.' },
      { name: 'A-Z Claims',
        description: 'How A-to-z Guarantee claims work, what evidence actually wins one, the deadlines that decide the outcome, and how a claim affects Order Defect Rate — so your team responds correctly rather than conceding by default.' },
      { name: 'Safe-T Claims',
        description: 'SAFE-T claims are how an FBM seller recovers the cost of a return Amazon decided in the buyer’s favour. We train your team on when a claim is available, what evidence to keep at dispatch, and how to file inside the window.' },
      { name: 'Compliance',
        description: 'The policies that actually suspend accounts: restricted products, category and documentation requirements, intellectual-property rules, product safety and labelling, and the review and communication policies people break without realising. Taught against your catalogue, not in the abstract.' },
      { name: 'Best Practices',
        description: 'The operating habits that keep an account healthy — listing hygiene, inventory and replenishment discipline, how to read account health metrics, and what to escalate to whom and when.' },
      { name: 'Things to Avoid',
        description: 'The common errors that cost sellers money or standing: editing live listings carelessly, mishandling variations, pricing moves that trigger suppression, and the shortcuts that read as manipulation to Amazon even when they are not intended that way.' },
      { name: 'Shipping Plans',
        description: 'Building FBA shipments correctly — box content and labelling, prep requirements, routing and carrier selection, and the receiving problems that create stranded or reimbursable inventory when a plan is built wrong.' },
      { name: 'Seller Misconduct Mistakes to Avoid',
        description: 'What Amazon classes as seller misconduct — review manipulation, multiple-account policy, misuse of buyer data, diverted sales and search manipulation — and how teams cross those lines without intending to. This is the training that prevents the violations that are hardest to appeal.' },
    ],
  },
];

export const totalServices = services.reduce((n, g) => n + g.items.length, 0);

/**
 * The "what's included every month" checklist — shown on the Services and
 * Pricing pages. Five of its six blocks predate this restructure and keep
 * their existing wording; "Team Trainings" is added using the exact items
 * above so the checklist reflects all six categories.
 */
export const included = [
  { group: 'Account Setup', items: [
    'Amazon Brand Registry', 'FBA setting reconfiguration', 'All setting reconfiguration',
    'Amazon money-back programs', 'Notifications and customer setup for your team',
    'Settings to reduce return rate', 'Build seller and brand profile',
  ]},
  { group: 'Listing Optimization', items: [
    'Create new listings (FBA & FBM) and organise products in parent–child relationships with synchronised reviews',
    'Get the Prime badge (2-day shipping)', 'Create infographics for product images',
    'Write titles, bullet points and descriptions using our tools with AI assistance',
    'Build brand story and Premium A+ content', '3D images of all products',
    'Upload all content and make any necessary changes', 'Case work to fix listings',
    'Product recommendations (bundles, colours, sizes)', 'Pricing strategy',
  ]},
  { group: 'Account Health', items: [
    'Check account health regularly and fix issues',
    'Review all performance notifications and address them as needed',
    'Inventory Performance Index review and issue resolution',
    'Monthly negative seller review removal', 'Voice of the Customer checks and recommendations',
  ]},
  { group: 'Advertising & Marketing', items: [
    'Optimise ad campaigns', 'Implement BLAZON’s organic growth strategy using ads',
    'Create promotions for event days (Prime Day)',
    'B2B pricing discounts, brand-tailored promotions and coupons',
    'Create Amazon Posts', 'Manage Amazon influencers',
  ]},
  { group: 'Value Adds', items: [
    'Third-party tools and service recommendations', 'Increase product reviews',
    'Unlocking badges on listings', 'Customer financing',
    'Participating Amazon programs and events', 'Unlocking Amazon beta programs',
    'Increase store followers', 'A/B testing', 'Amazon global selling',
  ]},
  { group: 'Team Trainings', items: [
    'Customer services', 'A-Z claims', 'Safe-T claims', 'Compliance',
    'Best practices', 'Things to avoid', 'Shipping plans', 'Seller misconduct mistakes to avoid',
  ]},
];
