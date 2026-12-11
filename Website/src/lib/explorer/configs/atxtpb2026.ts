// Explorer Config — ATX Tech Prayer Breakfast (ATX Technology Prayer Breakfast)
// Austin counterpart to DFW Technology Prayer Breakfast. A community of
// Austin tech professionals, executives and founders that gathers year round
// (monthly Builders' Meetings, Switchboard prayer circle) and culminates in
// the inaugural annual Prayer Breakfast: April 23, 2027, 7:30 to 10:00 AM,
// Archer Hotel, Austin, with keynote Mark McClain (CEO & Founder, SailPoint).
// Framing: a kiosk at the breakfast and community gatherings. The experience
// is about next steps (pray, build, volunteer, support, attend), written in
// the organization's own voice, not lead capture.
// Brand: red #A53235 + navy #2B3D54 (intake, matches the logo). Red is lifted
// to #E25A5D as the dark-mode accent for contrast. The site uses Libre
// Baskerville / Almarai (not loadable); the logo lettering and tagline are
// Montserrat, which is loadable, so Montserrat is used.
// Logos: intake logos were usable. The top bar drops the "Faith ✦ Leadership
// ✦ Community" tagline (illegible at top-bar size); the gate keeps it.
// Content sourced only from atxtechpb.org (Home, About, Events, Get Involved,
// Support the Mission). The site has no videos, webinars or downloads, so the
// About (learn) tab is website pages only.

import type { ExplorerConfig, ThemeColors } from '../types';

const ATX_DARK: ThemeColors = {
  // Deep navy from the logo, with red carried by the orbs and accents.
  bg: '#0B121C',
  bgGradient: 'linear-gradient(135deg, #22324A 0%, #121C2A 55%, #0B121C 100%)',
  surface: 'rgba(255,255,255,0.06)',
  surfaceHover: 'rgba(255,255,255,0.10)',
  border: 'rgba(255,255,255,0.12)',
  borderFocus: '#E25A5D',
  text1: '#FFFFFF',
  text2: 'rgba(255,255,255,0.78)',
  text3: 'rgba(255,255,255,0.52)',
  inputBg: 'rgba(255,255,255,0.08)',
  inputText: '#FFFFFF',
  inputPlaceholder: 'rgba(255,255,255,0.40)',
  logoText: '#FFFFFF',
  focusRing: 'rgba(226,90,93,0.25)',
};

const ATX_LIGHT: ThemeColors = {
  bg: '#F5F6F9',
  bgGradient: 'linear-gradient(180deg, #F6F7FA 0%, #F1F3F7 100%)',
  surface: 'rgba(255,255,255,0.92)',
  surfaceHover: 'rgba(255,255,255,1.00)',
  border: 'rgba(20,32,47,0.10)',
  borderFocus: '#A53235',
  text1: '#14202F',
  text2: 'rgba(20,32,47,0.66)',
  text3: 'rgba(20,32,47,0.46)',
  inputBg: '#FFFFFF',
  inputText: '#14202F',
  inputPlaceholder: 'rgba(20,32,47,0.36)',
  logoText: '#14202F',
  focusRing: 'rgba(165,50,53,0.15)',
};

const ROLES = ['executive', 'founder', 'professional', 'ministry', 'sponsor', 'volunteer', 'guest', 'exploring'];
const glow = (a: string, b: string, x: number, y: number) =>
  `radial-gradient(ellipse 90% 70% at 50% 70%, ${a} 0%, transparent 65%), radial-gradient(ellipse 70% 60% at ${x}% ${y}%, ${b} 0%, transparent 55%)`;
const GLOWS = [
  glow('rgba(165,50,53,0.18)', 'rgba(127,147,173,0.10)', 15, 15),
  glow('rgba(226,90,93,0.14)', 'rgba(43,61,84,0.16)', 85, 15),
  glow('rgba(43,61,84,0.20)', 'rgba(165,50,53,0.10)', 25, 15),
  glow('rgba(165,50,53,0.14)', 'rgba(127,147,173,0.12)', 85, 25),
  glow('rgba(226,90,93,0.12)', 'rgba(43,61,84,0.14)', 15, 25),
  glow('rgba(127,147,173,0.14)', 'rgba(165,50,53,0.12)', 75, 15),
  glow('rgba(165,50,53,0.12)', 'rgba(127,147,173,0.10)', 20, 20),
  glow('rgba(43,61,84,0.16)', 'rgba(226,90,93,0.08)', 85, 25),
];

const ALL = ROLES;
const SITE = 'https://www.atxtechpb.org';
const SWITCHBOARD = 'https://app.globalswitchboard.io/prayer/circle/atxtechpb-prayercircle';

export const ATXTPB2026_CONFIG: ExplorerConfig = {
  id: 'atxtpb2026',
  name: 'ATX Tech PB Explorer',
  version: 1,
  createdAt: '2026-12-11T00:00:00.000Z',
  updatedAt: '2026-12-11T00:00:00.000Z',

  branding: {
    logo: {
      dark: '/brand/assets/atxtpb2026-logo-reverse.png',
      light: '/brand/assets/atxtpb2026-logo.png',
    },
    // Skyline + cross + ATXTECHPB lettering, tagline removed. ~2.9:1, so 46px
    // keeps the lettering legible and clears the registration mode buttons.
    logoHeight: 46,
    icon: '/brand/assets/atxtpb2026-icon.png',
    colors: {
      primary: '#E25A5D',   // lifted ATX red, legible accent on navy
      secondary: '#A53235', // ATX red (logo)
      teal: '#E25A5D',
      blue: '#7F93AD',      // lifted steel navy
      deepBlue: '#2B3D54',  // ATX navy (logo)
      navy: '#15202E',
      midnight: '#0B121C',
      plum: '#6E1F22',      // deep red, gradient support
      bgDark: '#0B121C',
      dark: ATX_DARK,
      light: ATX_LIGHT,
    },
    font: 'Montserrat',
    backgroundPattern: 'none',
    auroraOrbs: {
      orb1: 'rgba(165,50,53,0.18)',
      orb2: 'rgba(43,61,84,0.20)',
      orb3: 'rgba(226,90,93,0.10)',
    },
    // White on #B8383B → #8F2629 passes AA (5.7:1 and up).
    ctaGradient: 'linear-gradient(135deg, #B8383B 0%, #8F2629 100%)',
    ctaTextColor: '#FFFFFF',
    gradientWord: 'linear-gradient(135deg, #F4A3A4 0%, #E25A5D 50%, #B8383B 100%)',
    roleBackgrounds: Object.fromEntries(ROLES.map((r, i) => [r, GLOWS[i]])),
  },

  registration: {
    modes: ['form', 'scan', 'search'],
    defaultMode: 'form',
    formTitle: 'Glad You Are Here',
    formSubtitle: 'A quick hello so the ATX Tech PB team can follow up on the next steps you pick.',
    scanLabel: 'Scan Your Ticket',
    scanHint: 'Hold the QR code in front of the camera',
    searchPlaceholder: 'Search by last name...',
    optInText: 'By sharing your information you consent to ATX Tech Prayer Breakfast contacting you about its events and the items you select.',
    showLocaleButton: false,
    idleTimeoutMs: 10000,
    skipEnabled: true,
    fields: [
      { id: 'firstName', label: 'First Name', type: 'text', placeholder: 'First name', required: true, halfWidth: true },
      { id: 'lastName', label: 'Last Name', type: 'text', placeholder: 'Last name', required: true, halfWidth: true },
      { id: 'email', label: 'Email', type: 'email', placeholder: 'name@company.com', required: true, halfWidth: true },
      { id: 'phone', label: 'Phone', type: 'tel', placeholder: '(555) 555-5555', required: false, halfWidth: true },
      { id: 'company', label: 'Company / Organization', type: 'text', placeholder: 'Company or church', required: false, halfWidth: true },
      { id: 'title', label: 'Title', type: 'text', placeholder: 'Your role', required: false, halfWidth: true },
    ],
  },

  steps: [
    {
      type: 'splash',
      id: 'welcome',
      title: 'One Morning.',
      gradientWord: 'Big Impact.',
      subtitle: 'Bringing Austin\'s tech community together to encounter Jesus, encourage one another, and make an impact that extends far beyond our workplaces. Tap to find your next step.',
      buttonText: 'Tap to Begin',
    },
    {
      type: 'registration',
      id: 'registration',
    },
    {
      type: 'trait-selection',
      id: 'role',
      selectionMode: 'single',
      title: 'What brings you here?',
      subtitle: 'Select the option that fits you best.',
      showGreeting: true,
      showSelectAll: false,
      options: [
        { value: 'executive', label: 'Tech Executive', icon: 'building-2', iconType: 'lucide' },
        { value: 'founder', label: 'Founder / Entrepreneur', icon: 'rocket', iconType: 'lucide' },
        { value: 'professional', label: 'Tech Professional', icon: 'cpu', iconType: 'lucide' },
        { value: 'ministry', label: 'Pastor / Ministry Leader', icon: 'landmark', iconType: 'lucide' },
        { value: 'sponsor', label: 'Sponsor / Partner', icon: 'award', iconType: 'lucide' },
        { value: 'volunteer', label: 'Builder / Volunteer', icon: 'hammer', iconType: 'lucide' },
        { value: 'guest', label: 'Invited Guest', icon: 'mail', iconType: 'lucide' },
        { value: 'exploring', label: 'Just Exploring', icon: 'compass', iconType: 'lucide' },
      ],
    },
    {
      type: 'trait-selection',
      id: 'interests',
      selectionMode: 'multi',
      title: 'What would you like to explore?',
      subtitle: 'Select all that apply.',
      showGreeting: false,
      showSelectAll: true,
      options: [
        { value: 'attend', label: 'The Annual Prayer Breakfast', icon: 'calendar', iconType: 'lucide' },
        { value: 'prayer', label: 'Praying Together', icon: 'heart', iconType: 'lucide' },
        { value: 'connect', label: 'Connecting With Tech Leaders', icon: 'users', iconType: 'lucide' },
        { value: 'faith-work', label: 'Faith at Work', icon: 'briefcase', iconType: 'lucide' },
        { value: 'meetings', label: 'Builders\' Meetings', icon: 'clipboard-list', iconType: 'lucide' },
        { value: 'serve', label: 'Volunteering', icon: 'handshake', iconType: 'lucide' },
        { value: 'support', label: 'Sponsoring or Giving', icon: 'gift', iconType: 'lucide' },
        { value: 'browsing', label: 'Just Browsing', icon: 'sparkles', iconType: 'lucide' },
      ],
    },
    {
      type: 'results',
      id: 'results',
      title: 'Your Next Steps',
      subtitle: 'Ways to connect, pray and build together, matched to you.',
      tabs: [
        { id: 'outcomes', label: 'Impact', icon: 'trending-up' },
        {
          id: 'learn',
          label: 'About',
          icon: 'book-open',
          filters: [
            { label: 'All', value: 'all' },
            { label: 'Website', value: 'website' },
          ],
        },
        { id: 'solutions', label: 'Join Us', icon: 'handshake' },
      ],
      cardsPerPage: 6,
      defaultView: 'small',
    },
    {
      type: 'summary',
      id: 'summary',
      title: 'Your Saved Items',
      subtitle: 'Review your picks and the ATX Tech PB team will follow up.',
    },
    {
      type: 'content-library',
      id: 'library',
      title: 'Explore Everything',
      subtitle: 'Browse every event, story and way to get involved.',
    },
    {
      type: 'thank-you',
      id: 'thanks',
      title: 'Thank You!',
      subtitle: 'We are grateful you are here. The ATX Tech PB team will be in touch about the items you picked.',
      showNewSessionButton: true,
      showAddNotesButton: true,
    },
  ],

  content: [
    // ── Impact (7) ─────────────────────────────────────────────
    {
      id: 'o1',
      title: 'The Inaugural Prayer Breakfast',
      cardType: 'outcome', icon: 'calendar', iconType: 'lucide', stat: '1st',
      url: `${SITE}/events`,
      description: {
        small: 'April 23, 2027 at the Archer Hotel, Austin.',
        medium: 'The first annual ATX Technology Prayer Breakfast: April 23, 2027, 7:30 to 10:00 AM at the Archer Hotel, Austin.',
        large: 'Everything the community builds during the year culminates in one special morning of faith, fellowship and community impact for Austin\'s technology community.',
        overlay: 'The inaugural ATX Technology Prayer Breakfast takes place April 23, 2027, from 7:30 to 10:00 AM at the Archer Hotel in Austin. While the community grows and gathers throughout the year, it all culminates in this one special morning when the broader Austin technology community comes together for faith, fellowship and community impact.',
      },
      tags: ['attend'], targetRoles: ALL,
      targetInterests: ['attend', 'connect', 'browsing'],
    },
    {
      id: 'o2',
      title: 'Five Moments in One Morning',
      cardType: 'outcome', icon: 'clock', iconType: 'lucide', stat: '5',
      url: `${SITE}/events`,
      description: {
        small: 'Network, share breakfast, hear a keynote, reflect and pray.',
        medium: 'Connect with tech leaders, share breakfast around the table, hear a keynote, reflect on your relationship with God, and pray.',
        large: 'The morning moves through five parts: network, breakfast, keynote, reflect and pray for our industry, our city and its leaders.',
        overlay: 'What to expect at the Prayer Breakfast: network with tech professionals, executives and founders; share breakfast with others around the table; listen to an impactful keynote from a leader in business and faith; reflect on your relationship with God; and join in prayer for our industry, our city and its leaders.',
      },
      tags: ['attend', 'prayer'], targetRoles: ALL,
      targetInterests: ['attend', 'prayer', 'connect', 'browsing'],
    },
    {
      id: 'o3',
      title: 'Keynote: Mark McClain',
      cardType: 'outcome', icon: 'mic', iconType: 'lucide', stat: 'CEO',
      url: 'https://markmcclain.me/about/',
      description: {
        small: 'CEO & Founder of SailPoint, the leader in identity security.',
        medium: 'Mark McClain, CEO & Founder of SailPoint, brings a compelling perspective on how faith and purpose shape lasting impact.',
        large: 'With a career rooted in innovation, leadership and a deep commitment to people, Mark speaks to faith and purpose in the tech industry and beyond.',
        overlay: 'The 2027 keynote speaker is Mark McClain, CEO and Founder of SailPoint, the leader in identity security. With a career rooted in innovation, leadership and a deep commitment to people, Mark brings a compelling perspective on how faith and purpose shape lasting impact in the tech industry and beyond.',
      },
      tags: ['attend', 'faith-work'], targetRoles: ALL,
      targetInterests: ['attend', 'faith-work', 'connect'],
    },
    {
      id: 'o4',
      title: 'Three Leaders. One Vision.',
      cardType: 'outcome', icon: 'users', iconType: 'lucide', stat: '3',
      url: `${SITE}/about`,
      description: {
        small: 'Co-founded by Brooke Fleming, Paige Martin and Ryan O\'Keefe.',
        medium: 'Three members of the Austin tech community co-founded ATX Tech PB to create space for leaders to connect, pray and pursue purpose.',
        large: 'President Brooke Fleming (Myriad360), Treasurer Paige Martin (Clough Solutions) and Vice President Ryan O\'Keefe (Cyera) lead the work.',
        overlay: 'ATX Tech Prayer Breakfast was co-founded by three leaders in Austin\'s technology community: President Brooke Fleming, Senior Account Executive at Myriad360; Treasurer Paige Martin, President of Clough Solutions, LLC; and Vice President Ryan O\'Keefe, Enterprise Account Executive at Cyera. Together they create space for Austin\'s tech leaders to connect, pray and pursue purpose.',
      },
      tags: ['connect', 'faith-work'], targetRoles: ALL,
      targetInterests: ['connect', 'faith-work', 'browsing'],
    },
    {
      id: 'o5',
      title: 'Five Values That Guide Us',
      cardType: 'outcome', icon: 'shield-check', iconType: 'lucide', stat: '5',
      url: `${SITE}/about`,
      description: {
        small: 'Faith First, Eternal Impact, Community, Integrity, Servant Leadership.',
        medium: 'Faith First, Eternal Impact, Community Over Competition, Integrity in Action and Servant Leadership.',
        large: 'We unite leaders and innovators around shared faith rather than corporate titles or market share, and live out our faith in our workplaces, families and city.',
        overlay: 'Our values: Faith First, because life transformation begins with a personal relationship with Jesus Christ. Eternal Impact, because people are eternal. Community Over Competition, uniting leaders around shared faith rather than titles or market share. Integrity in Action in our workplaces, families and city. And Servant Leadership, loving and serving others as Christ did for us.',
      },
      tags: ['faith-work'], targetRoles: ALL,
      targetInterests: ['faith-work', 'browsing'],
    },
    {
      id: 'o6',
      title: 'Builders Gather Every Month',
      cardType: 'outcome', icon: 'clipboard-list', iconType: 'lucide', stat: 'Monthly',
      url: `${SITE}/events`,
      description: {
        small: 'Monthly Builders\' Meetings help shape what ATX Tech PB becomes.',
        medium: 'Monthly Builders\' Meetings bring together people who want to pray, plan and build the community together.',
        large: 'Whether you are already serving or simply curious about the mission, there is a seat for you at the next Builders\' Meeting.',
        overlay: 'ATX Tech PB holds monthly Builders\' Meetings where you can help shape what the community becomes, and partners with other organizations at events throughout the year. Whether you are already serving or simply curious about the mission, you are welcome to join as we pray, plan and build together.',
      },
      tags: ['meetings', 'serve'], targetRoles: ALL,
      targetInterests: ['meetings', 'serve', 'connect'],
    },
    {
      id: 'o7',
      title: 'Four Volunteer Roles Open',
      cardType: 'outcome', icon: 'handshake', iconType: 'lucide', stat: '4',
      url: `${SITE}/get-involved#volunteer`,
      description: {
        small: 'Outreach, partnerships, marketing and guest experience.',
        medium: 'Volunteers are the heart of ATX Tech PB. Four chair roles are open, from donor outreach to hospitality.',
        large: 'Donor & Partner Outreach, Church & Community Partnerships, Marketing & Communications, and Hospitality & Guest Experience.',
        overlay: 'Volunteers are the heart of the ATX Tech Prayer Breakfast. Needed positions: Donor & Partner Outreach Chair, Church & Community Partnerships Chair, Marketing & Communications Chair, and Hospitality & Guest Experience. By giving your time and talents you help create meaningful events and encourage the community.',
      },
      tags: ['serve'], targetRoles: ['volunteer', 'ministry', 'professional', 'founder', 'executive', 'exploring'],
      targetInterests: ['serve', 'meetings'],
    },

    // ── About (7) ─────────────────────────────────────────────────
    {
      id: 'l1',
      title: 'Who We Are',
      cardType: 'learn', icon: 'users', iconType: 'lucide', mediaType: 'website',
      url: `${SITE}/about`,
      description: {
        small: 'Members of Austin\'s tech community, passionate about faith at work.',
        medium: 'Fellow members of the Austin technology community driven to create business environments where Jesus can be discovered and embraced.',
        large: 'Our mission: to bring faith in Jesus and a Kingdom perspective into the Austin technology community, one life, one conversation, one prayer at a time.',
        overlay: 'We are fellow members of the Austin technology community driven by a passion to create business environments where Jesus can be discovered and embraced. Our mission is to bring faith in Jesus and a Kingdom perspective into the Austin technology community, one life, one conversation, one prayer at a time.',
      },
      tags: ['faith-work', 'connect'], targetRoles: ALL,
      targetInterests: ['faith-work', 'connect', 'browsing'],
    },
    {
      id: 'l2',
      title: 'Our Vision',
      cardType: 'learn', icon: 'target', iconType: 'lucide', mediaType: 'website',
      url: `${SITE}/about`,
      description: {
        small: 'Leaders transformed by Christ, influencing their city.',
        medium: 'To see leaders across Austin\'s technology community transformed by Christ and influencing their workplaces, families and city.',
        large: 'Because we can\'t take material success to heaven, but we can take people.',
        overlay: 'Our vision is to see leaders across Austin\'s technology community transformed by Christ and influencing their workplaces, families and city for eternal impact, because we can\'t take material success to heaven, but we can take people.',
      },
      tags: ['faith-work'], targetRoles: ALL,
      targetInterests: ['faith-work', 'browsing'],
    },
    {
      id: 'l3',
      title: 'Meet the Team',
      cardType: 'learn', icon: 'user', iconType: 'lucide', mediaType: 'website',
      url: `${SITE}/about`,
      description: {
        small: 'Brooke Fleming, Paige Martin and Ryan O\'Keefe.',
        medium: 'Meet the three co-founders who lead ATX Tech PB, and the scripture that anchors each of them.',
        large: 'Brooke, Paige and Ryan bring experience in technology, business and ministry to build authentic relationships and create space for prayer.',
        overlay: 'Meet the co-founders. Brooke Fleming, President, brings a people-first approach rooted in service and authentic relationships. Paige Martin, Treasurer, leads with boldness, intentionality and a deep faith in Jesus. Ryan O\'Keefe, Vice President, combines experience in technology and ministry to create space for prayer, connection and meaningful conversation.',
      },
      tags: ['connect'], targetRoles: ALL,
      targetInterests: ['connect', 'faith-work', 'browsing'],
    },
    {
      id: 'l4',
      title: 'The Annual Prayer Breakfast',
      cardType: 'learn', icon: 'calendar-days', iconType: 'lucide', mediaType: 'website',
      url: `${SITE}/events`,
      description: {
        small: 'Come hungry. Leave fed.',
        medium: 'One special morning when the broader Austin technology community gathers for faith, fellowship and community impact.',
        large: 'An annual gathering in a business environment where attendees hear the gospel and have the opportunity to respond to Jesus.',
        overlay: 'ATX Tech Prayer Breakfast is an annual gathering of Austin\'s technology community in a business environment where attendees hear the gospel and have the opportunity to respond to Jesus. Come hungry, leave fed: the inaugural breakfast is April 23, 2027, 7:30 to 10:00 AM at the Archer Hotel, Austin.',
      },
      tags: ['attend'], targetRoles: ALL,
      targetInterests: ['attend', 'prayer', 'browsing'],
    },
    {
      id: 'l5',
      title: 'About Mark McClain',
      cardType: 'learn', icon: 'mic', iconType: 'lucide', mediaType: 'website',
      url: 'https://markmcclain.me/about/',
      description: {
        small: 'Read more about the 2027 keynote speaker.',
        medium: 'Learn more about Mark McClain, CEO and Founder of SailPoint and keynote speaker at the inaugural breakfast.',
        large: 'Mark brings a perspective on how faith and purpose shape lasting impact in the tech industry and beyond.',
        overlay: 'Mark McClain is the CEO and Founder of SailPoint, the leader in identity security, and the keynote speaker at the inaugural ATX Technology Prayer Breakfast. Read more about his career rooted in innovation, leadership and a deep commitment to people, and his perspective on faith and purpose.',
      },
      tags: ['faith-work', 'attend'], targetRoles: ALL,
      targetInterests: ['faith-work', 'attend'],
    },
    {
      id: 'l6',
      title: 'Upcoming Events',
      cardType: 'learn', icon: 'map-pin', iconType: 'lucide', mediaType: 'website',
      url: `${SITE}/events`,
      description: {
        small: 'Builders\' Meetings and gatherings throughout the year.',
        medium: 'From monthly Builders\' Meetings to the annual prayer breakfast, every event is a chance to build authentic relationships.',
        large: 'Builders\' Meetings meet at Austin Christian Fellowship, with coffee provided, and online for the holiday season.',
        overlay: 'From monthly Builders\' Meetings to the annual prayer breakfast, every event is an opportunity to build authentic relationships and encourage one another in faith and leadership. Builders\' Meetings gather at Austin Christian Fellowship with coffee provided, and the holiday meeting for November and December meets online.',
      },
      tags: ['meetings', 'connect'], targetRoles: ALL,
      targetInterests: ['meetings', 'connect', 'browsing'],
    },
    {
      id: 'l7',
      title: 'Thankful for Our Sponsors',
      cardType: 'learn', icon: 'award', iconType: 'lucide', mediaType: 'website',
      url: `${SITE}/support`,
      description: {
        small: 'The people and partners who make the gathering possible.',
        medium: 'Every contribution helps bring together technology leaders for prayer, connection and shared purpose.',
        large: 'The Prayer Breakfast is made possible through the generosity of people and organizations who believe in faith and technology together.',
        overlay: 'ATX Tech Prayer Breakfast is made possible through the generosity of people and organizations who believe in building a stronger community at the intersection of faith and technology. Every contribution helps bring together technology leaders for prayer, connection and shared purpose, and strengthens a growing community.',
      },
      tags: ['support'], targetRoles: ['sponsor', 'executive', 'founder', 'ministry', 'exploring'],
      targetInterests: ['support'],
    },

    // ── Join Us (12) ────────────────────────────────────────────
    {
      id: 's1',
      title: 'Get Tickets for April 23',
      cardType: 'solution', icon: 'calendar', iconType: 'lucide',
      url: `${SITE}/events#tickets`,
      description: {
        small: 'Reserve your seat at the inaugural Prayer Breakfast.',
        medium: 'Join Austin\'s tech community on April 23, 2027, 7:30 to 10:00 AM at the Archer Hotel, Austin.',
        large: 'Let\'s build a stronger community and lead with faith, together. Save this card and we will send you the ticket link.',
        overlay: 'Attend the ATX Tech Prayer Breakfast on April 23, 2027, from 7:30 to 10:00 AM at the Archer Hotel, Austin. Network with tech professionals, executives and founders, share breakfast, hear Mark McClain\'s keynote, and pray together for our industry, our city and its leaders. Save this card for the ticket link.',
      },
      tags: ['attend'], targetRoles: ALL,
      targetInterests: ['attend', 'connect', 'browsing'],
    },
    {
      id: 's2',
      title: 'Pray With Us on Switchboard',
      cardType: 'solution', icon: 'heart', iconType: 'lucide',
      url: SWITCHBOARD,
      description: {
        small: 'Stay connected beyond the room through prayer.',
        medium: 'Join the ATX Tech PB prayer circle on Switchboard to pray for one another, our workplaces, our leaders and our city.',
        large: 'Through Switchboard you can stay connected beyond the room by joining others in prayer throughout the year.',
        overlay: 'Through Switchboard, you can stay connected beyond the room by joining others in prayer: praying for one another, our workplaces, our leaders and our city. Save this card and we will send you the link to join the ATX Tech PB prayer circle.',
      },
      tags: ['prayer'], targetRoles: ALL,
      targetInterests: ['prayer', 'faith-work', 'browsing'],
    },
    {
      id: 's3',
      title: 'Build With Us',
      cardType: 'solution', icon: 'clipboard-list', iconType: 'lucide',
      url: `${SITE}/events`,
      description: {
        small: 'Join a monthly Builders\' Meeting.',
        medium: 'Help shape what ATX Tech PB becomes at a monthly Builders\' Meeting, as we pray, plan and build together.',
        large: 'Whether you are already serving or simply curious about the mission, we would love to have you in the room.',
        overlay: 'We hold monthly Builders\' Meetings where you can help shape what ATX Tech PB becomes, and we partner with other organizations at events throughout the year. Whether you are already serving or simply curious about the mission, we would love to have you in the room as we pray, plan and build together.',
      },
      tags: ['meetings'], targetRoles: ALL,
      targetInterests: ['meetings', 'serve', 'connect'],
    },
    {
      id: 's4',
      title: 'Donor & Partner Outreach Chair',
      cardType: 'solution', icon: 'handshake', iconType: 'lucide',
      url: `${SITE}/get-involved#volunteer`,
      description: {
        small: 'Build relationships with sponsors and financial partners.',
        medium: 'Communicate the vision, secure funding commitments and help partners feel valued and aligned with the mission.',
        large: 'A group effort, with this volunteer owning communications and follow-ups with sponsors and partners.',
        overlay: 'The Donor & Partner Outreach Chair leads relationship-building with potential sponsors and financial partners, communicates the vision, secures funding commitments, and ensures partners feel valued and aligned with the mission. It is a group effort, with this volunteer owning communications and follow-ups. Save this card to start the conversation.',
      },
      tags: ['serve'], targetRoles: ['volunteer', 'professional', 'executive', 'founder', 'sponsor', 'exploring'],
      targetInterests: ['serve'],
    },
    {
      id: 's5',
      title: 'Church & Community Partnerships Chair',
      cardType: 'solution', icon: 'landmark', iconType: 'lucide',
      url: `${SITE}/get-involved#volunteer`,
      description: {
        small: 'Connect ATX Tech PB with local churches.',
        medium: 'Serve as liaison to local churches and faith communities, building relationships with pastors and ministry leaders.',
        large: 'Help connect attendees back into healthy local church environments after the breakfast.',
        overlay: 'The Church & Community Partnerships Chair serves as liaison to local churches and faith communities, builds relationships with pastors and ministry leaders, and helps connect attendees back into healthy local church environments. Save this card to start the conversation.',
      },
      tags: ['serve'], targetRoles: ['ministry', 'volunteer', 'professional', 'exploring'],
      targetInterests: ['serve', 'prayer'],
    },
    {
      id: 's6',
      title: 'Marketing & Communications Chair',
      cardType: 'solution', icon: 'megaphone', iconType: 'lucide',
      url: `${SITE}/get-involved#volunteer`,
      description: {
        small: 'Keep the message consistent and visible.',
        medium: 'Manage weekly social media posts, support email communications and help coordinate monthly meetings and events.',
        large: 'Oversee consistent messaging and visibility so more of Austin\'s tech community hears about what is happening.',
        overlay: 'The Marketing & Communications Chair oversees consistent messaging and visibility, manages weekly social media posts, supports email communications, and helps coordinate logistics for monthly planning meetings and events. Save this card to start the conversation.',
      },
      tags: ['serve'], targetRoles: ['volunteer', 'professional', 'founder', 'exploring'],
      targetInterests: ['serve'],
    },
    {
      id: 's7',
      title: 'Hospitality & Guest Experience',
      cardType: 'solution', icon: 'sparkles', iconType: 'lucide',
      url: `${SITE}/get-involved#volunteer`,
      description: {
        small: 'Help every attendee feel welcomed.',
        medium: 'Oversee the full guest and volunteer experience on the day of the event.',
        large: 'Make sure every attendee feels welcomed and every volunteer feels equipped to serve with excellence.',
        overlay: 'The Hospitality & Guest Experience role oversees the full guest and volunteer experience, ensuring that every attendee feels welcomed and every volunteer feels equipped to serve with excellence on the day of the event. Save this card to start the conversation.',
      },
      tags: ['serve'], targetRoles: ['volunteer', 'professional', 'ministry', 'guest', 'exploring'],
      targetInterests: ['serve', 'attend'],
    },
    {
      id: 's8',
      title: 'Bronze Sponsorship',
      cardType: 'solution', icon: 'award', iconType: 'lucide',
      url: `${SITE}/support#sponsorship-info`,
      description: {
        small: '$1,000: logo and verbal recognition.',
        medium: 'Website logo recognition, verbal recognition, post-event LinkedIn recognition and your logo on the event slide.',
        large: 'An accessible way for your organization to help create space for Austin\'s tech community to connect, pray and pursue purpose.',
        overlay: 'Bronze Sponsorship, $1,000: website recognition with your logo, verbal recognition, post-event LinkedIn recognition, and logo display on the event slide. Help create space for Austin\'s technology community to connect, pray and pursue purpose together. Save this card and the team will follow up.',
      },
      tags: ['support'], targetRoles: ['sponsor', 'executive', 'founder', 'professional', 'exploring'],
      targetInterests: ['support'],
    },
    {
      id: 's9',
      title: 'Silver Sponsorship',
      cardType: 'solution', icon: 'trophy', iconType: 'lucide',
      url: `${SITE}/support#sponsorship-info`,
      description: {
        small: '$3,000: a table of 10 and a video reel.',
        medium: 'Everything in Bronze, plus one table of 10 seats and a ~45 second video reel during transition times.',
        large: 'Bring your team to the table and showcase your business or offering on screen during the morning.',
        overlay: 'Silver Sponsorship, $3,000: website logo recognition, verbal recognition, post-event LinkedIn recognition and logo display on the event slide, plus one table with 10 seats and a ~45 second video reel during transition times showcasing your business or offering. Save this card and the team will follow up.',
      },
      tags: ['support'], targetRoles: ['sponsor', 'executive', 'founder', 'exploring'],
      targetInterests: ['support', 'connect'],
    },
    {
      id: 's10',
      title: 'Gold Sponsorship',
      cardType: 'solution', icon: 'crown', iconType: 'lucide',
      url: `${SITE}/support#sponsorship-info`,
      description: {
        small: '$5,000: a table of 10, video reel and QR signage.',
        medium: 'Everything in Silver, plus a dedicated QR code display on on-site signage.',
        large: 'The fullest way for an organization to stand with the inaugural ATX Tech Prayer Breakfast.',
        overlay: 'Gold Sponsorship, $5,000: website logo recognition, verbal recognition, post-event LinkedIn recognition, logo display on the event slide, one table with 10 seats, a dedicated QR code display on on-site signage, and a ~45 second video reel during transition times showcasing your business or offering. Save this card and the team will follow up.',
      },
      tags: ['support'], targetRoles: ['sponsor', 'executive', 'founder', 'exploring'],
      targetInterests: ['support', 'connect'],
    },
    {
      id: 's11',
      title: 'Make a Donation',
      cardType: 'solution', icon: 'gift', iconType: 'lucide',
      url: `${SITE}/support#donation`,
      description: {
        small: 'Build community, support events, make an impact.',
        medium: 'Your generosity helps create space for Austin\'s technology community to connect, pray and pursue purpose together.',
        large: 'Your support helps build the community today and gather us around the table for the Prayer Breakfast each year.',
        overlay: 'Your generosity helps us create space for Austin\'s technology community to connect, pray and pursue purpose together: building community, supporting events, and creating opportunities to connect faith, work and purpose. Your support helps build the community today and gather us around the table each year. Save this card for the donation link.',
      },
      tags: ['support'], targetRoles: ALL,
      targetInterests: ['support', 'browsing'],
    },
    {
      id: 's12',
      title: 'Talk With the Team',
      cardType: 'solution', icon: 'message-circle', iconType: 'lucide',
      url: `${SITE}/contact`,
      description: {
        small: 'Questions, ideas or want to get involved? We are here to help.',
        medium: 'Reach the ATX Tech PB team about the breakfast, Builders\' Meetings, volunteering or sponsorship.',
        large: 'Whether you have a question, want more information, or want to get involved, the team will follow up personally.',
        overlay: 'Whether you have a question, want more information, or want to get involved, we are here to help. Save this card with any of your other picks and someone from the ATX Tech PB team will follow up personally about what interests you.',
      },
      tags: ['connect', 'serve', 'support'], targetRoles: ALL,
      targetInterests: ['connect', 'serve', 'support', 'faith-work', 'browsing'],
    },
  ],

  features: {
    screensaver: false,
    darkMode: true,
    lightMode: true,
    defaultTheme: 'dark',
    briefcase: true,
    share: { email: true, text: true, qr: true },
    notes: true,
    voiceCapture: true,
    mediaCapture: true,
    calculator: false,
    captureInfo: true,
  },
};
