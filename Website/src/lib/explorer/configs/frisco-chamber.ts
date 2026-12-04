// Explorer Config: Frisco Chamber of Commerce
// Event kiosk for Chamber gatherings (Chamber Works weekly networking, State
// of the City, Development Summit, Annual Awards Gala, RED Conference). The
// experience is framed around the Chamber's own four reasons to join:
// connect, grow, lead and give back. Visitors pick who they are and what they
// care about, then save programs, membership levels and events for follow-up.
// Brand: navy #1E3768 + red #DC2129 (intake, matches the logo). Navy is too
// dark to read as an accent on a navy background, so the on-screen accent is
// a lifted Frisco red, with a light navy-blue as the support tone.
// Site font is Cabin (headings) + Nunito Sans (body); neither is in the
// curated loadable list, so the closest humanist sans, Source Sans 3, is used.
// Logos: the intake badge is a stacked lockup with a tagline line on top and
// "of commerce" underneath, both of which smudge at top-bar size. The top
// bar uses only the FRISCO + mark and CHAMBER rows cut from that badge. The
// reverse logo is all white, matching the Chamber's own white logo; the gate
// uses the full white badge.
// Content sourced from friscochamber.com (About, Join the Chamber, Advocacy,
// Strategic Plan, Leadership Frisco, YEA!, Procurement Pathways, Chamber
// Works, Ribbon Cuttings, signature event pages) and the Frisco Chamber
// YouTube videos embedded on those pages.

import type { ExplorerConfig, ThemeColors } from '../types';

const FC_DARK: ThemeColors = {
  // Frisco navy, deepened toward the corners.
  bg: '#0B1530',
  bgGradient: 'linear-gradient(135deg, #1E3768 0%, #12234A 55%, #0B1530 100%)',
  surface: 'rgba(255,255,255,0.06)',
  surfaceHover: 'rgba(255,255,255,0.10)',
  border: 'rgba(255,255,255,0.12)',
  borderFocus: '#FF4D55',
  text1: '#FFFFFF',
  text2: 'rgba(255,255,255,0.78)',
  text3: 'rgba(255,255,255,0.52)',
  inputBg: 'rgba(255,255,255,0.08)',
  inputText: '#FFFFFF',
  inputPlaceholder: 'rgba(255,255,255,0.40)',
  logoText: '#FFFFFF',
  focusRing: 'rgba(255,77,85,0.25)',
};

const FC_LIGHT: ThemeColors = {
  bg: '#F4F6FA',
  bgGradient: 'linear-gradient(180deg, #F6F7FB 0%, #F0F3F8 100%)',
  surface: 'rgba(255,255,255,0.92)',
  surfaceHover: 'rgba(255,255,255,1.00)',
  border: 'rgba(15,30,61,0.10)',
  borderFocus: '#1E3768',
  text1: '#0F1E3D',
  text2: 'rgba(15,30,61,0.66)',
  text3: 'rgba(15,30,61,0.46)',
  inputBg: '#FFFFFF',
  inputText: '#0F1E3D',
  inputPlaceholder: 'rgba(15,30,61,0.36)',
  logoText: '#0F1E3D',
  focusRing: 'rgba(30,55,104,0.15)',
};

const ROLES = ['prospective', 'member', 'owner', 'corporate', 'entrepreneur', 'young-pro', 'nonprofit', 'civic'];
const glow = (a: string, b: string, x: number, y: number) =>
  `radial-gradient(ellipse 90% 70% at 50% 70%, ${a} 0%, transparent 65%), radial-gradient(ellipse 70% 60% at ${x}% ${y}%, ${b} 0%, transparent 55%)`;
const GLOWS = [
  glow('rgba(220,33,41,0.16)', 'rgba(127,166,240,0.10)', 15, 15),
  glow('rgba(127,166,240,0.14)', 'rgba(220,33,41,0.10)', 85, 15),
  glow('rgba(220,33,41,0.14)', 'rgba(30,55,104,0.18)', 25, 15),
  glow('rgba(127,166,240,0.12)', 'rgba(220,33,41,0.12)', 85, 25),
  glow('rgba(220,33,41,0.14)', 'rgba(127,166,240,0.08)', 15, 25),
  glow('rgba(127,166,240,0.14)', 'rgba(220,33,41,0.10)', 75, 15),
  glow('rgba(220,33,41,0.12)', 'rgba(127,166,240,0.10)', 20, 20),
  glow('rgba(127,166,240,0.12)', 'rgba(220,33,41,0.08)', 85, 25),
];

const ALL = ROLES;
const BUSINESS = ['prospective', 'member', 'owner', 'corporate', 'entrepreneur'];
const SITE = 'https://friscochamber.com';
const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`;

export const FRISCO_CHAMBER_CONFIG: ExplorerConfig = {
  id: 'frisco-chamber',
  name: 'Frisco Chamber Explorer',
  version: 1,
  createdAt: '2026-12-04T00:00:00.000Z',
  updatedAt: '2026-12-04T00:00:00.000Z',

  branding: {
    logo: {
      dark: '/brand/assets/frisco-chamber-logo-reverse.png',
      light: '/brand/assets/frisco-chamber-logo.png',
    },
    // Two-line FRISCO / CHAMBER lockup cut from the badge (~2.1:1). 50px keeps
    // both words legible and clears the registration mode buttons.
    logoHeight: 50,
    icon: '/brand/assets/frisco-chamber-icon.png',
    colors: {
      primary: '#FF4D55',   // lifted Frisco red, legible accent on navy
      secondary: '#DC2129', // Frisco red
      teal: '#FF4D55',
      blue: '#7FA6F0',      // light Frisco navy-blue
      deepBlue: '#1E3768',  // Frisco navy
      navy: '#12234A',
      midnight: '#0B1530',
      plum: '#A8161D',      // deep red, gradient support
      bgDark: '#0B1530',
      dark: FC_DARK,
      light: FC_LIGHT,
    },
    font: 'Source Sans 3',
    backgroundPattern: 'none',
    auroraOrbs: {
      orb1: 'rgba(220,33,41,0.16)',
      orb2: 'rgba(127,166,240,0.14)',
      orb3: 'rgba(30,55,104,0.20)',
    },
    // White on #DC2129 → #B5161D passes AA.
    ctaGradient: 'linear-gradient(135deg, #DC2129 0%, #B5161D 100%)',
    ctaTextColor: '#FFFFFF',
    gradientWord: 'linear-gradient(135deg, #FF8A8F 0%, #FF4D55 45%, #9DBBF5 100%)',
    // Light mode: the pale blue end washes out on white, so run Frisco red
    // into Frisco navy instead.
    gradientWordLight: 'linear-gradient(135deg, #E8333B 0%, #DC2129 45%, #1E3768 100%)',
    roleBackgrounds: Object.fromEntries(ROLES.map((r, i) => [r, GLOWS[i]])),
  },

  registration: {
    modes: ['form', 'scan', 'search'],
    defaultMode: 'form',
    formTitle: 'Welcome to the Frisco Chamber',
    formSubtitle: 'A quick hello so our team can follow up on the programs, events and memberships you pick.',
    scanLabel: 'Scan Your Badge',
    scanHint: 'Hold the QR code in front of the camera',
    searchPlaceholder: 'Search by last name...',
    optInText: 'By sharing your information you consent to the Frisco Chamber of Commerce contacting you about membership, events and the items you select.',
    showLocaleButton: false,
    idleTimeoutMs: 10000,
    skipEnabled: true,
    fields: [
      { id: 'firstName', label: 'First Name', type: 'text', placeholder: 'First name', required: true, halfWidth: true },
      { id: 'lastName', label: 'Last Name', type: 'text', placeholder: 'Last name', required: true, halfWidth: true },
      { id: 'email', label: 'Email', type: 'email', placeholder: 'name@company.com', required: true, halfWidth: true },
      { id: 'phone', label: 'Phone', type: 'tel', placeholder: '(972) 555-0100', required: false, halfWidth: true },
      { id: 'company', label: 'Business / Organization', type: 'text', placeholder: 'Business or organization', required: false, halfWidth: true },
      { id: 'title', label: 'Title', type: 'text', placeholder: 'Your role', required: false, halfWidth: true },
    ],
  },

  steps: [
    {
      type: 'splash',
      id: 'welcome',
      title: 'Connect. Grow. Lead.',
      gradientWord: 'Give Back.',
      subtitle: 'The Frisco Chamber of Commerce creates opportunities to grow and prosper in the community. Tap to find the programs, events and connections made for you.',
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
      title: 'What brings you to the Chamber?',
      subtitle: 'Select the option that fits you best.',
      showGreeting: true,
      showSelectAll: false,
      options: [
        { value: 'prospective', label: 'Exploring Membership', icon: 'search', iconType: 'lucide' },
        { value: 'member', label: 'Chamber Member', icon: 'shield-check', iconType: 'lucide' },
        { value: 'owner', label: 'Small Business Owner', icon: 'store', iconType: 'lucide' },
        { value: 'corporate', label: 'Corporate Leader', icon: 'building-2', iconType: 'lucide' },
        { value: 'entrepreneur', label: 'Entrepreneur or Startup', icon: 'rocket', iconType: 'lucide' },
        { value: 'young-pro', label: 'Young Professional', icon: 'trending-up', iconType: 'lucide' },
        { value: 'nonprofit', label: 'Nonprofit Leader', icon: 'heart', iconType: 'lucide' },
        { value: 'civic', label: 'Civic or Education Partner', icon: 'landmark', iconType: 'lucide' },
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
        { value: 'networking', label: 'Networking & Connections', icon: 'users', iconType: 'lucide' },
        { value: 'membership', label: 'Membership Benefits', icon: 'award', iconType: 'lucide' },
        { value: 'grow', label: 'Growing My Business', icon: 'line-chart', iconType: 'lucide' },
        { value: 'leadership', label: 'Leadership Development', icon: 'graduation-cap', iconType: 'lucide' },
        { value: 'advocacy', label: 'Advocacy & Public Policy', icon: 'megaphone', iconType: 'lucide' },
        { value: 'events', label: 'Signature Events', icon: 'calendar', iconType: 'lucide' },
        { value: 'workforce', label: 'Workforce & Youth', icon: 'briefcase', iconType: 'lucide' },
        { value: 'browsing', label: 'Just Browsing', icon: 'compass', iconType: 'lucide' },
      ],
    },
    {
      type: 'results',
      id: 'results',
      title: 'Your Frisco Chamber',
      subtitle: 'Programs, events and ways to get involved, matched to you.',
      tabs: [
        { id: 'outcomes', label: 'Impact', icon: 'trending-up' },
        {
          id: 'learn',
          label: 'Watch & Learn',
          icon: 'play-circle',
          filters: [
            { label: 'All', value: 'all' },
            { label: 'Video', value: 'video' },
            { label: 'PDF', value: 'pdf' },
            { label: 'Website', value: 'website' },
          ],
        },
        { id: 'solutions', label: 'Get Involved', icon: 'handshake' },
      ],
      cardsPerPage: 6,
      defaultView: 'small',
    },
    {
      type: 'summary',
      id: 'summary',
      title: 'Your Saved Items',
      subtitle: 'Review your picks and the Chamber team will follow up.',
    },
    {
      type: 'content-library',
      id: 'library',
      title: 'Explore Everything',
      subtitle: 'Browse every Frisco Chamber program, event and membership level.',
    },
    {
      type: 'thank-you',
      id: 'thanks',
      title: 'Thank You!',
      subtitle: 'Enjoy the event. The Frisco Chamber team will be in touch about the items you picked.',
      showNewSessionButton: true,
      showAddNotesButton: true,
    },
  ],

  content: [
    // ── Impact (9) ──────────────────────────────────────────────────
    {
      id: 'o1',
      title: '1,100 Member Businesses',
      cardType: 'outcome', icon: 'store', iconType: 'lucide', stat: '1,100',
      url: `${SITE}/about-the-chamber/`,
      description: {
        small: 'The Voice of Business in Frisco, Texas.',
        medium: 'The Frisco Chamber partners with approximately 1,100 member businesses across the community.',
        large: 'Known as the Voice of Business, the Chamber partners with approximately 1,100 member businesses and acts as a liaison and problem-solver for them.',
        overlay: 'The Frisco Chamber of Commerce is the Voice of Business and a leader in the business community, partnering with approximately 1,100 member businesses. Chamber staff meet regularly with business owners and leaders, elected officials and community partners, so the Chamber can be a liaison and a problem-solver when needed.',
      },
      tags: ['membership', 'networking'], targetRoles: ALL,
      targetInterests: ['membership', 'networking', 'browsing'],
    },
    {
      id: 'o2',
      title: '75,000+ Employees Represented',
      cardType: 'outcome', icon: 'users', iconType: 'lucide', stat: '75K+',
      url: `${SITE}/about-the-chamber/`,
      description: {
        small: 'Chamber members employ more than 75,000 people.',
        medium: 'Together, the Chamber\'s member businesses represent over 75,000 employees in and around Frisco.',
        large: 'Member businesses represent over 75,000 employees, and every membership covers all employees at the member\'s location.',
        overlay: 'The Chamber\'s roughly 1,100 member businesses represent over 75,000 employees. Membership includes all employees at the member location, so an entire team can attend weekly networking, join community groups like Frisco Young Professionals and Women Enhancing Business, and take part in workshops.',
      },
      tags: ['membership', 'advocacy'], targetRoles: ALL,
      targetInterests: ['membership', 'advocacy', 'workforce'],
    },
    {
      id: 'o3',
      title: '50 Years of Frisco Business',
      cardType: 'outcome', icon: 'history', iconType: 'lucide', stat: '50',
      url: yt('DWJhuxP0NKI'),
      description: {
        small: 'The Chamber celebrated 50 years with a new logo.',
        medium: 'The Frisco Chamber marked its 50th anniversary with a celebration and the reveal of its new logo.',
        large: 'Fifty years of serving the Frisco business community, marked with a 50th anniversary celebration and a new logo reveal.',
        overlay: 'The Frisco Chamber of Commerce celebrated its 50th anniversary with a new logo reveal. Its tagline sums up why members join: connect, grow, lead and give back. Some come for one reason, and many join for all four.',
      },
      tags: ['membership'], targetRoles: ALL,
      targetInterests: ['membership', 'browsing'],
    },
    {
      id: 'o4',
      title: '200,000+ Frisco Residents',
      cardType: 'outcome', icon: 'map-pin', iconType: 'lucide', stat: '200K+',
      url: `${SITE}/about-frisco/`,
      description: {
        small: 'From 33,714 people in 2000 to over 200,000 today.',
        medium: 'Frisco grew from 33,714 residents in 2000 to more than 200,000, and the growth is expected to continue.',
        large: 'Named the No. 1 Best Place to Live in America by Money Magazine in 2018, Frisco has grown from 33,714 people in 2000 to over 200,000.',
        overlay: 'Frisco began as a retail and shipping point with cotton gins and grain elevators, reaching 1,000 people by 1914. By 2000 there were 33,714 residents, and today the population is over 200,000. Money Magazine named Frisco the No. 1 Best Place to Live in America in 2018. The city spans Collin and Denton counties.',
      },
      tags: ['grow', 'advocacy'], targetRoles: ALL,
      targetInterests: ['grow', 'advocacy', 'browsing'],
    },
    {
      id: 'o5',
      title: '80 to 100 Owners Every Thursday',
      cardType: 'outcome', icon: 'handshake', iconType: 'lucide', stat: '80+',
      url: `${SITE}/networking-events/`,
      description: {
        small: 'Chamber Works brings 80 to 100 business owners together weekly.',
        medium: 'Chamber Works weekly networking draws 80 to 100 local business owners every Thursday morning.',
        large: 'Breakfast, open networking and 30-second business commercials, wrapped up by 9:00 AM so you can get back to work.',
        overlay: 'Chamber Works is the Chamber\'s Thursday morning networking event: breakfast and open networking at 7:15 AM, 30-second business commercials at 7:45 AM, and done by 9:00 AM. Expect 80 to 100 local business owners. No registration required, and guests are welcome up to two times before membership is required.',
      },
      tags: ['networking'], targetRoles: ALL,
      targetInterests: ['networking', 'events', 'grow'],
    },
    {
      id: 'o6',
      title: '600+ Leaders at the Annual Gala',
      cardType: 'outcome', icon: 'trophy', iconType: 'lucide', stat: '600+',
      url: `${SITE}/annual-awards/`,
      description: {
        small: 'Frisco\'s most influential leaders celebrate together.',
        medium: 'The Annual Awards Gala is attended by over 600 of Frisco\'s most influential business and community leaders.',
        large: 'The Gala honors outstanding businesses, organizations and citizens, judged by a cross-section of Frisco business professionals.',
        overlay: 'Each year the Frisco Chamber honors outstanding businesses, organizations and citizens at its Annual Awards Gala, attended by over 600 of Frisco\'s most influential business and community leaders. Nominations are accepted each fall and judged by a review committee of Frisco business professionals.',
      },
      tags: ['events'], targetRoles: ALL,
      targetInterests: ['events', 'networking'],
    },
    {
      id: 'o7',
      title: 'First Chamber in Texas to Offer YEA!',
      cardType: 'outcome', icon: 'rocket', iconType: 'lucide', stat: '1st',
      url: `${SITE}/young-entrepreneurs/`,
      description: {
        small: 'Students ages 11 to 18 launch real businesses.',
        medium: 'Frisco was the first chamber in Texas to offer the Young Entrepreneurs Academy for students ages 11 to 18.',
        large: 'Over a full academic year, students write business plans, pitch to investors, register their businesses and build a brand.',
        overlay: 'The Young Entrepreneurs Academy (YEA!) takes students ages 11 to 18 through starting and running real businesses or social movements over a full academic year. Working with local industry leaders and educators, they write business plans, pitch to investors, register with government agencies and exhibit at a tradeshow. The Frisco Chamber was the first chamber in Texas to offer it.',
      },
      tags: ['workforce'], targetRoles: ALL,
      targetInterests: ['workforce', 'leadership'],
    },
    {
      id: 'o8',
      title: '30 Classes of Leadership Frisco',
      cardType: 'outcome', icon: 'graduation-cap', iconType: 'lucide', stat: '30',
      url: `${SITE}/leadership-frisco/`,
      description: {
        small: 'A nine-month community leadership program.',
        medium: 'Leadership Frisco has reached Class 30, a nine-month program exploring how the city works.',
        large: 'Each class spends a full day a month inside Frisco\'s government, schools, economic development, health services and public safety.',
        overlay: 'Leadership Frisco is a nine-month community leadership program sponsored by the Frisco Chamber. Each class starts with a team-building day and spends a full day each month exploring Frisco\'s government, education, economic development, service organizations, culture, health services and public safety, then completes a project that benefits Frisco. Class 30 is underway.',
      },
      tags: ['leadership'], targetRoles: ALL,
      targetInterests: ['leadership'],
    },
    {
      id: 'o9',
      title: '$1.5B to $2B World Cup Impact',
      cardType: 'outcome', icon: 'globe', iconType: 'lucide', stat: '$2B',
      url: `${SITE}/up-close/`,
      description: {
        small: 'FIFA World Cup 26 brought a global spotlight to North Texas.',
        medium: 'Nine North Texas matches were expected to bring 100,000 visitors a day and $1.5 to $2 billion in economic impact.',
        large: 'Frisco served as Sweden\'s base camp, and the Chamber helped local businesses prepare to welcome international visitors.',
        overlay: 'With nine FIFA World Cup 26 matches across North Texas, an estimated 100,000 visitors per day and an economic impact of $1.5 to $2 billion, Frisco businesses had a unique chance to step into the global spotlight. Frisco served as the base camp for Sweden, and the Chamber ran programs like UP CLOSE and Procurement Pathways to help members prepare.',
      },
      tags: ['grow'], targetRoles: BUSINESS,
      targetInterests: ['grow', 'events'],
    },

    // ── Watch & Learn (12) ───────────────────────────────────────────
    {
      id: 'l1',
      title: 'Celebrate You: Frisco\'s Business Community',
      cardType: 'learn', icon: 'play-circle', iconType: 'lucide', mediaType: 'video',
      url: yt('MpumJcITY54'),
      description: {
        small: 'A look at the Frisco business community.',
        medium: 'The Chamber\'s celebration of the people and businesses that make Frisco a great place to work.',
        large: 'See the members, programs and community the Frisco Chamber brings together, and why so many businesses join.',
        overlay: 'A short Frisco Chamber video celebrating the Frisco, Texas business community: the owners, leaders and volunteers behind it, and the connections the Chamber makes possible. A great introduction for anyone exploring membership. Save the card and the link arrives in your follow-up email.',
      },
      tags: ['membership', 'networking'], targetRoles: ALL,
      targetInterests: ['membership', 'networking', 'browsing'],
    },
    {
      id: 'l2',
      title: '50th Anniversary and New Logo Reveal',
      cardType: 'learn', icon: 'play-circle', iconType: 'lucide', mediaType: 'video',
      url: yt('DWJhuxP0NKI'),
      description: {
        small: 'Fifty years of the Frisco Chamber, and a new look.',
        medium: 'The Chamber marks 50 years serving Frisco business and reveals its new logo.',
        large: 'A celebration of five decades of the Frisco Chamber, and the first look at its new brand.',
        overlay: 'The Frisco Chamber of Commerce celebrates its 50th anniversary and reveals its new logo, alongside the tagline that sums up membership: connect, grow, lead and give back. Save the card and the video arrives in your follow-up email.',
      },
      tags: ['membership'], targetRoles: ALL,
      targetInterests: ['membership', 'browsing'],
    },
    {
      id: 'l3',
      title: 'State of the City 2025',
      cardType: 'learn', icon: 'landmark', iconType: 'lucide', mediaType: 'video',
      url: yt('K-ZF_frKnGE'),
      description: {
        small: 'The Chamber\'s most popular luncheon of the year.',
        medium: 'City leaders share Frisco\'s priorities, progress and vision with the business community.',
        large: 'An inside look at the opportunities shaping Frisco\'s future and what they mean for local business.',
        overlay: 'The State of the City Luncheon is the Chamber\'s most popular luncheon of the year, where Frisco\'s business and civic leaders hear timely insights on the city\'s priorities, progress and vision for the year ahead. Watch the 2025 edition, and save the card to hear about the next one.',
      },
      tags: ['events', 'advocacy'], targetRoles: ALL,
      targetInterests: ['events', 'advocacy', 'browsing'],
    },
    {
      id: 'l4',
      title: '2025 RED Conference',
      cardType: 'learn', icon: 'play-circle', iconType: 'lucide', mediaType: 'video',
      url: yt('AfyehBEFbTg'),
      description: {
        small: 'Reigniting leadership, empowering teams, delivering results.',
        medium: 'Highlights from the RED Conference, the Chamber\'s half-day leadership and talent event.',
        large: 'RED helps organizations strengthen their talent pipeline and develop future leaders, with Mentor Moments for direct access to local leaders.',
        overlay: 'Workforce is the number one challenge businesses face today. The RED Conference helps organizations strengthen their talent pipeline, develop future leaders and build workplaces where people want to stay. Mentor Moments give attendees direct time with local leaders. Watch the 2025 highlights.',
      },
      tags: ['leadership', 'workforce', 'events'], targetRoles: ALL,
      targetInterests: ['leadership', 'workforce', 'events'],
    },
    {
      id: 'l5',
      title: 'Leadership Frisco Anniversary',
      cardType: 'learn', icon: 'graduation-cap', iconType: 'lucide', mediaType: 'video',
      url: yt('8WJ6LSe29b8'),
      description: {
        small: 'Graduating into leadership.',
        medium: 'Alumni reflect on Leadership Frisco, the Chamber\'s nine-month community leadership program.',
        large: 'See how the program builds civic responsibility and a pool of motivated leaders who give back to Frisco.',
        overlay: 'Leadership Frisco develops a pool of qualified, highly motivated people who want to expand their leadership skills, deepen their sense of civic responsibility and become more involved in the community. This anniversary video shares the program\'s story. Applications for Class 31 open May 15, 2027.',
      },
      tags: ['leadership'], targetRoles: ALL,
      targetInterests: ['leadership'],
    },
    {
      id: 'l6',
      title: 'YEA! Success Stories',
      cardType: 'learn', icon: 'rocket', iconType: 'lucide', mediaType: 'video',
      url: yt('KscA8DA9Ckw'),
      description: {
        small: 'Student entrepreneurs share what they built.',
        medium: 'Graduates of the Frisco Young Entrepreneurs Academy share the businesses they launched.',
        large: 'Students ages 11 to 18 went from idea to business plan to investor pitch, with local leaders as mentors.',
        overlay: 'Graduates of the Frisco Young Entrepreneurs Academy share their stories of starting and running real businesses and social movements, guided by local industry leaders, community members and educators. A great watch for anyone interested in mentoring or supporting the next generation of Frisco entrepreneurs.',
      },
      tags: ['workforce'], targetRoles: ALL,
      targetInterests: ['workforce', 'leadership'],
    },
    {
      id: 'l7',
      title: 'FIFA Procurement: World Cup Opportunities',
      cardType: 'learn', icon: 'globe', iconType: 'lucide', mediaType: 'video',
      url: yt('nXyo7CZK17c'),
      description: {
        small: 'How local businesses could work with FIFA World Cup 26.',
        medium: 'A Procurement Pathways session on doing business with FIFA World Cup 26.',
        large: 'Procurement leaders walk through processes, timelines and contracting opportunities for small and medium businesses.',
        overlay: 'Procurement Pathways connects small and medium-sized businesses directly with high-level procurement decision makers. In this session, leaders from FIFA World Cup 26 gave a behind-the-scenes look at how to do business with a large-scale global organization. Save the card for the video and news on the next session.',
      },
      tags: ['grow'], targetRoles: BUSINESS,
      targetInterests: ['grow'],
    },
    {
      id: 'l8',
      title: 'Universal Kids Resort Procurement',
      cardType: 'learn', icon: 'store', iconType: 'lucide', mediaType: 'video',
      url: yt('9ZVkLkDrV_s'),
      description: {
        small: 'Learn how to do business with a major national brand.',
        medium: 'Decision makers from Universal Kids Resort explain how local businesses can become suppliers.',
        large: 'Gain clarity on procurement processes and position your business for future opportunities with a major Frisco attraction.',
        overlay: 'As Frisco attracts major corporations and global attractions, Procurement Pathways makes sure local businesses grow alongside that momentum. In this session, decision makers from Universal Kids Resort explained how to do business with a major national brand. Save the card for the video.',
      },
      tags: ['grow'], targetRoles: BUSINESS,
      targetInterests: ['grow'],
    },
    {
      id: 'l9',
      title: 'Public Sector Procurement',
      cardType: 'learn', icon: 'landmark', iconType: 'lucide', mediaType: 'video',
      url: yt('epofX_Xyjm0'),
      description: {
        small: 'Selling to the City of Frisco, Frisco ISD and more.',
        medium: 'Public sector buyers including the City of Frisco and Frisco ISD explain how they purchase.',
        large: 'Explore current and upcoming contracting opportunities with public sector partners and a national purchasing cooperative.',
        overlay: 'Public sector partners including the City of Frisco, Frisco ISD and a national purchasing cooperative shared how they buy and what businesses need to know to compete for contracts. Part of the Chamber\'s Procurement Pathways series, held twice a year. Save the card for the video.',
      },
      tags: ['grow', 'advocacy'], targetRoles: [...BUSINESS, 'civic'],
      targetInterests: ['grow'],
    },
    {
      id: 'l10',
      title: 'Entrepreneur Success Stories',
      cardType: 'learn', icon: 'sparkles', iconType: 'lucide', mediaType: 'video',
      url: yt('KuhaEfs2c1Y'),
      description: {
        small: 'Insights from the entrepreneurs shaping Frisco.',
        medium: 'Reliable Technology shares the story of building a business in Frisco.',
        large: 'Insights and inspiration from the entrepreneurs shaping the community, in their own words.',
        overlay: 'The Chamber\'s Entrepreneur Success Stories series shares insights and inspiration from the entrepreneurs shaping the Frisco community. This episode features Reliable Technology. A good watch for anyone starting or growing a small business. Save the card for the video.',
      },
      tags: ['grow'], targetRoles: ['entrepreneur', 'owner', 'prospective', 'member', 'young-pro'],
      targetInterests: ['grow', 'browsing'],
    },
    {
      id: 'l11',
      title: '2027 Legislative Priorities',
      cardType: 'learn', icon: 'file-text', iconType: 'lucide', mediaType: 'pdf',
      url: 'https://friscochamber.sfo3.digitaloceanspaces.com/wp-content/uploads/2026/11/29135326/2027-Legislative-Priorities-1.pdf',
      description: {
        small: 'Where the Chamber stands on issues that matter to business.',
        medium: 'The Chamber\'s 2027 Legislative Priorities, adopted by Government Relations and the Board of Directors.',
        large: 'The Chamber informs, educates, engages and advocates, including meeting directly with state elected officials in Austin.',
        overlay: 'The Frisco Chamber Government Affairs division works to inform, educate, engage and advocate for the business community on relevant public policy, in Frisco, across North Texas and in Austin. Read the 2027 Legislative Priorities to see where the Chamber stands. Save the card for the PDF.',
      },
      tags: ['advocacy'], targetRoles: ALL,
      targetInterests: ['advocacy'],
    },
    {
      id: 'l12',
      title: '2026 to 2029 Strategic Plan',
      cardType: 'learn', icon: 'target', iconType: 'lucide', mediaType: 'website',
      url: `${SITE}/strategic-plan/`,
      description: {
        small: 'Four pillars guiding the Chamber through 2029.',
        medium: 'Talent and Workforce, Business Ecosystems, Community Vision Leadership and a World Class Chamber.',
        large: 'Shaped by two board retreats and extensive member survey results, the plan sets a focused roadmap for the next several years.',
        overlay: 'In 2025 the Frisco Chamber Board and Foundation Board of Trustees held two strategic planning retreats, informed by member surveys, to set the 2026 to 2029 Strategic Plan. Its four pillars: Talent and Workforce, Business Ecosystems, Community Vision Leadership and a World Class Chamber.',
      },
      tags: ['advocacy', 'membership'], targetRoles: ALL,
      targetInterests: ['advocacy', 'membership', 'workforce', 'browsing'],
    },

    // ── Get Involved (13) ────────────────────────────────────────────
    {
      id: 's1',
      title: 'Business Partner Membership',
      cardType: 'solution', icon: 'store', iconType: 'lucide',
      url: `${SITE}/join-the-chamber/#levels`,
      description: {
        small: '$425 a year. All core member benefits.',
        medium: 'The Business Partner level includes every core benefit, from weekly networking to a directory listing.',
        large: 'Covers all employees at your location, with networking invitations, a directory listing, workshops and member discounts.',
        overlay: 'The Business Partner level is $425 a year (plus a one-time $25 activation fee for new members). It includes all employees at your location, weekly networking, community groups, a member placard and window sticker, an online directory listing, quarterly How To workshops, the job board and member-to-member discounts. Save to talk with the membership team.',
      },
      tags: ['membership'], targetRoles: ['prospective', 'owner', 'entrepreneur', 'nonprofit'],
      targetInterests: ['membership', 'networking', 'grow'],
    },
    {
      id: 's2',
      title: 'Corporate Partner Membership',
      cardType: 'solution', icon: 'building-2', iconType: 'lucide',
      url: `${SITE}/join-the-chamber/#levels`,
      description: {
        small: '$725 a year. Two locations and a ribbon cutting.',
        medium: 'Everything in Business Partner, plus up to two locations, an enhanced listing and a ribbon cutting.',
        large: 'Celebrate your milestones with a ribbon cutting ceremony and an enhanced online listing linked to your website.',
        overlay: 'The Corporate Partner level is $725 a year. It includes every core benefit plus membership for up to two locations, an enhanced online listing with a link to your website, and a ribbon cutting ceremony run by Chamber Ambassadors. Save to talk with the membership team.',
      },
      tags: ['membership'], targetRoles: ['prospective', 'owner', 'corporate', 'entrepreneur'],
      targetInterests: ['membership', 'grow'],
    },
    {
      id: 's3',
      title: 'Investor Memberships',
      cardType: 'solution', icon: 'crown', iconType: 'lucide',
      url: `${SITE}/join-the-chamber/#levels`,
      description: {
        small: 'Executive, Chairman and Trustee levels from $1,300.',
        medium: 'Investor levels add Elite Leaders events, a custom member plaque and special recognition.',
        large: 'Executive ($1,300), Chairman ($2,750) and Trustee ($7,500) Investors help shape the future of the Chamber and the community.',
        overlay: 'Investor levels include all Partner benefits plus a customized member plaque and invitations to exclusive Elite Leaders events. Executive Investor is $1,300 a year, Chairman Investor is $2,750 and Trustee Investor is $7,500, with Chairman and Trustee Investors receiving special recognition on the Chamber website and at events. Save to talk with the team.',
      },
      tags: ['membership'], targetRoles: ['corporate', 'member', 'owner', 'prospective'],
      targetInterests: ['membership', 'events'],
    },
    {
      id: 's4',
      title: 'Chamber Works Weekly Networking',
      cardType: 'solution', icon: 'users', iconType: 'lucide',
      url: `${SITE}/networking-events/`,
      description: {
        small: 'Thursday mornings, 7:15 to 9:00 AM. Just show up.',
        medium: 'Breakfast, open networking and 30-second business commercials with 80 to 100 local owners.',
        large: 'Starting January 7, 2027, Chamber Works moves to the Chamber\'s new home at 7511 Main Street, Frisco.',
        overlay: 'Chamber Works meets every Thursday morning: breakfast and networking at 7:15 AM, 30-second commercials at 7:45 AM, finished by 9:00 AM. Bring business cards. No registration required, and guests can attend twice before membership is required. Starting January 7, 2027, it moves to the Chamber\'s new location at 7511 Main Street.',
      },
      tags: ['networking'], targetRoles: ALL,
      targetInterests: ['networking', 'grow', 'browsing'],
    },
    {
      id: 's14',
      title: 'State of Texas Luncheon',
      cardType: 'solution', icon: 'landmark', iconType: 'lucide',
      url: `${SITE}/state-of-the-state/`,
      description: {
        small: 'December 10, 2026. Bringing Austin to Frisco.',
        medium: 'The inaugural State of Texas: Business & the Economy Luncheon, December 10 at Embassy Suites Dallas-Frisco.',
        large: 'Frisco business leaders connect with elected officials and decision makers from Austin. Think State of the City, with a statewide lens.',
        overlay: 'The inaugural State of Texas: Business & the Economy Luncheon is December 10, 2026, 11:00 AM to 1:00 PM at the Embassy Suites Dallas-Frisco Hotel Conference Center. It connects Frisco business leaders with elected officials and key decision makers from Austin for timely updates and direct access, so Frisco\'s voice is part of the conversations shaping Texas. Individual tickets are $100 and tables for 8 start at $1,000.',
      },
      tags: ['events', 'advocacy'], targetRoles: ALL,
      targetInterests: ['events', 'advocacy', 'networking', 'browsing'],
    },
    {
      id: 's5',
      title: 'Apply to Leadership Frisco',
      cardType: 'solution', icon: 'graduation-cap', iconType: 'lucide',
      url: `${SITE}/leadership-frisco/`,
      description: {
        small: 'Class 31 applications open May 15, 2027.',
        medium: 'A nine-month program for people who want to lead in the community. Class 31 applications open May 15, 2027.',
        large: 'Explore how Frisco works, practice working with volunteers, and complete a class project that benefits the city.',
        overlay: 'Leadership Frisco is a nine-month program sponsored by the Chamber, with a full day each month inside Frisco\'s government, schools, economic development, service organizations, health services and public safety. Classes complete a project that benefits Frisco. Applications for Class 31 open May 15, 2027. Save for a reminder.',
      },
      tags: ['leadership'], targetRoles: ALL,
      targetInterests: ['leadership'],
    },
    {
      id: 's6',
      title: 'Book a Ribbon Cutting',
      cardType: 'solution', icon: 'sparkles', iconType: 'lucide',
      url: `${SITE}/ribbon-cuttings/`,
      description: {
        small: 'Celebrate a grand opening or milestone with the Ambassadors.',
        medium: 'Chamber Ambassadors bring the ribbon, giant scissors and a crowd to your grand opening or milestone.',
        large: 'Included once with Corporate, Executive, Chairman and Trustee levels. Additional ribbon cuttings are $300.',
        overlay: 'Opening a new business or reaching a milestone? Chamber Ambassadors arrive 20 to 30 minutes early with the ribbon and giant scissors, run a ceremony of about 10 minutes, then mingle with your team and guests. One ribbon cutting is included with Corporate Partner and all Investor levels; additional ones are $300.',
      },
      tags: ['grow', 'membership'], targetRoles: BUSINESS,
      targetInterests: ['grow', 'membership'],
    },
    {
      id: 's7',
      title: 'Procurement Pathways',
      cardType: 'solution', icon: 'file-text', iconType: 'lucide',
      url: `${SITE}/procurement-pathways/`,
      description: {
        small: 'Meet the buyers behind Frisco\'s biggest projects.',
        medium: 'Held twice a year, connecting small and medium businesses with high-level procurement decision makers.',
        large: 'Gain clarity on procurement processes, explore contracting opportunities and ask buyers questions in real time.',
        overlay: 'When access is intentional, opportunity expands. Procurement Pathways connects small and medium-sized businesses directly with procurement decision makers, with past sessions featuring Universal Kids Resort, FIFA World Cup 26, the City of Frisco and Frisco ISD. Held twice a year. Save to hear about the next session.',
      },
      tags: ['grow'], targetRoles: BUSINESS,
      targetInterests: ['grow'],
    },
    {
      id: 's8',
      title: 'Join a Community Group',
      cardType: 'solution', icon: 'handshake', iconType: 'lucide',
      url: `${SITE}/our-committees/`,
      description: {
        small: 'Frisco Young Professionals, Women Enhancing Business and more.',
        medium: 'Members can join groups like Frisco Young Professionals, Women Enhancing Business and the Ambassadors.',
        large: 'Find your people, from young professionals to the Leadership Frisco Alumni Club, and grow your network faster.',
        overlay: 'Chamber membership includes invitations to community groups including Frisco Young Professionals, Women Enhancing Business, the Ambassadors and the Leadership Frisco Alumni Club. Each brings members together around shared goals, events and service. Save to learn which group fits you.',
      },
      tags: ['networking', 'leadership'], targetRoles: ALL,
      targetInterests: ['networking', 'leadership'],
    },
    {
      id: 's9',
      title: 'Sponsor a Signature Event',
      cardType: 'solution', icon: 'award', iconType: 'lucide',
      url: `${SITE}/development/`,
      description: {
        small: 'Put your brand in front of Frisco\'s business leaders.',
        medium: 'Sponsor the Development Summit, State of the City, the Annual Awards Gala and more.',
        large: 'Sponsorships include tables, on-screen ads, logo recognition and social media mentions, with levels from $3,000.',
        overlay: 'Signature event sponsorships put your company in front of Frisco\'s business and community leaders, with packages that include reserved tables, on-screen ads and logos, video placements and social recognition. Innovator sponsorships start at $3,000 for events like the Development Summit and State of the City. Save to talk with the events team.',
      },
      tags: ['events', 'grow'], targetRoles: ['corporate', 'member', 'owner', 'prospective'],
      targetInterests: ['events', 'grow'],
    },
    {
      id: 's10',
      title: '2027 Development Summit',
      cardType: 'solution', icon: 'calendar', iconType: 'lucide',
      url: `${SITE}/development/`,
      description: {
        small: 'April 20, 2027 at Collin College Frisco.',
        medium: 'A look ahead at Frisco\'s developments and redevelopments, with 300+ professionals in the room.',
        large: 'Hear from Frisco EDC, The Mix, FC Dallas and Firefly Park on the projects shaping the city.',
        overlay: 'The 2027 Development Summit, Unveiling Frisco\'s Future, is April 20, 2027, 8:00 to 10:00 AM at the Collin College Conference Center, Frisco Campus. Presenters from Frisco EDC, The Mix, FC Dallas and Firefly Park share what is coming, and over 300 real estate, construction and business professionals attend. Save for registration details.',
      },
      tags: ['events', 'grow'], targetRoles: ALL,
      targetInterests: ['events', 'grow'],
    },
    {
      id: 's11',
      title: '2027 Annual Awards Gala',
      cardType: 'solution', icon: 'trophy', iconType: 'lucide',
      url: `${SITE}/annual-awards/`,
      description: {
        small: 'March 5, 2027 at Omni PGA Frisco Resort.',
        medium: 'One business community coming together to celebrate each other\'s successes.',
        large: 'Over 600 of Frisco\'s most influential leaders honor outstanding businesses, organizations and citizens.',
        overlay: 'The Annual Awards Gala, presented by Omni PGA Frisco Resort, is March 5, 2027. Over 600 business and community leaders celebrate outstanding businesses, organizations and citizens, plus honorees chosen by the Chamber President and Board Chair. Save for registration and sponsorship details.',
      },
      tags: ['events', 'networking'], targetRoles: ALL,
      targetInterests: ['events', 'networking'],
    },
    {
      id: 's12',
      title: 'Hire, Host or Mentor',
      cardType: 'solution', icon: 'briefcase', iconType: 'lucide',
      url: `${SITE}/workforce/`,
      description: {
        small: 'Job board, intern/mentor database and YEA! mentoring.',
        medium: 'Post jobs and internships, mentor students, and help shape Frisco\'s future workforce.',
        large: 'Use the Chamber job board and Intern/Mentor database, or welcome summer interns through the Frisco Talent Experience.',
        overlay: 'Workforce development is a key Chamber initiative. Members get free access to the Chamber job board, can list internships in the Intern/Mentor database, mentor Young Entrepreneurs Academy students, and connect summer interns with Frisco through the Frisco Talent Experience led by Frisco Young Professionals. Save to join the workforce email list.',
      },
      tags: ['workforce'], targetRoles: ['corporate', 'owner', 'member', 'civic', 'young-pro', 'nonprofit'],
      targetInterests: ['workforce', 'leadership'],
    },
    {
      id: 's13',
      title: 'Your New Home Campaign',
      cardType: 'solution', icon: 'heart', iconType: 'lucide',
      url: 'https://yournewhome.friscochamber.com/',
      description: {
        small: 'Help build the Chamber\'s new home on Main Street.',
        medium: 'Make a lasting impact on the Frisco Chamber\'s new home, where businesses connect for generations.',
        large: 'Support a vibrant, forward-thinking space where ideas flourish, through the Chamber and its 501(c)(3) Foundation.',
        overlay: 'The Frisco Chamber is moving to a new home at 7511 Main Street. The Your New Home campaign invites members and partners to help create a vibrant, forward-thinking space where businesses connect, ideas flourish and opportunities grow for generations. The Frisco Chamber Foundation, the Chamber\'s 501(c)(3) arm, offers tax-exempt giving. Save to learn more.',
      },
      tags: ['membership', 'advocacy'], targetRoles: ALL,
      targetInterests: ['membership', 'advocacy', 'browsing'],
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
