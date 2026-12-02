// Explorer Config — LXG Dallas (The League of Extraordinary Gentlemen of Texas)
// Event kiosk for LXG's invitation-only events (e.g. New Year at the Park,
// Hall of State at Fair Park). LXG is a private forum for business owners,
// corporate executives and community leaders to network and socialize in an
// environment of trust and friendship, with a Charity Spotlight at every event.
// Its ethos is explicitly anti "card hawking": the experience is framed around
// introductions, giving back and getting involved, not lead capture.
// Brand: LXG red #C10000 (intake). #116DFF in the intake is the site
// builder's default link blue, not an LXG brand color, so it is not used.
// Site font is Raleway (loadable). Logos: the intake badges are square
// stacked lockups, so the top bar uses the badge's three-line wordmark only;
// the full white badge is used on the gate.
// Content sourced from leagueofextraordinarygentlementx.org (Who We Are,
// Executive Board, Charity Spotlight, Be a Sponsor, Previous Event).

import type { ExplorerConfig, ThemeColors } from '../types';

const LXG_DARK: ThemeColors = {
  // Warm charcoal with a faint red cast: black-tie, not generic dark.
  bg: '#0E0A0B',
  bgGradient: 'linear-gradient(135deg, #2B0708 0%, #160E0F 55%, #0E0A0B 100%)',
  surface: 'rgba(255,255,255,0.06)',
  surfaceHover: 'rgba(255,255,255,0.10)',
  border: 'rgba(255,255,255,0.12)',
  borderFocus: '#FF4D4D',
  text1: '#FFFFFF',
  text2: 'rgba(255,255,255,0.78)',
  text3: 'rgba(255,255,255,0.52)',
  inputBg: 'rgba(255,255,255,0.08)',
  inputText: '#FFFFFF',
  inputPlaceholder: 'rgba(255,255,255,0.40)',
  logoText: '#FFFFFF',
  focusRing: 'rgba(255,77,77,0.25)',
};

const LXG_LIGHT: ThemeColors = {
  bg: '#F6F4F4',
  bgGradient: 'linear-gradient(180deg, #F8F6F6 0%, #F2EFEF 100%)',
  surface: 'rgba(255,255,255,0.92)',
  surfaceHover: 'rgba(255,255,255,1.00)',
  border: 'rgba(26,20,22,0.10)',
  borderFocus: '#C10000',
  text1: '#1A1416',
  text2: 'rgba(26,20,22,0.66)',
  text3: 'rgba(26,20,22,0.46)',
  inputBg: '#FFFFFF',
  inputText: '#1A1416',
  inputPlaceholder: 'rgba(26,20,22,0.36)',
  logoText: '#1A1416',
  focusRing: 'rgba(193,0,0,0.15)',
};

const ROLES = ['member', 'guest', 'sponsor', 'owner', 'executive', 'investor', 'nonprofit', 'exploring'];
const glow = (a: string, b: string, x: number, y: number) =>
  `radial-gradient(ellipse 90% 70% at 50% 70%, ${a} 0%, transparent 65%), radial-gradient(ellipse 70% 60% at ${x}% ${y}%, ${b} 0%, transparent 55%)`;
const GLOWS = [
  glow('rgba(193,0,0,0.18)', 'rgba(255,77,77,0.10)', 15, 15),
  glow('rgba(255,77,77,0.14)', 'rgba(193,0,0,0.10)', 85, 15),
  glow('rgba(193,0,0,0.16)', 'rgba(120,100,100,0.10)', 25, 15),
  glow('rgba(255,77,77,0.12)', 'rgba(193,0,0,0.12)', 85, 25),
  glow('rgba(193,0,0,0.14)', 'rgba(255,77,77,0.08)', 15, 25),
  glow('rgba(120,100,100,0.14)', 'rgba(193,0,0,0.12)', 75, 15),
  glow('rgba(255,77,77,0.12)', 'rgba(120,100,100,0.10)', 20, 20),
  glow('rgba(193,0,0,0.12)', 'rgba(120,100,100,0.08)', 85, 25),
];

const ALL = ROLES;
const SITE = 'https://www.leagueofextraordinarygentlementx.org';

export const LXG_DALLAS_CONFIG: ExplorerConfig = {
  id: 'lxg-dallas',
  name: 'LXG Dallas Explorer',
  version: 1,
  createdAt: '2026-12-02T00:00:00.000Z',
  updatedAt: '2026-12-02T00:00:00.000Z',

  branding: {
    logo: {
      dark: '/brand/assets/lxg-dallas-logo-reverse.png',
      light: '/brand/assets/lxg-dallas-logo.png',
    },
    // LXG's own three-line wordmark (cut from the intake badge, no flourish or
    // tagline). ~2.1:1, so 54px keeps each line legible and clears the
    // registration mode buttons.
    logoHeight: 54,
    icon: '/brand/assets/lxg-dallas-icon.png',
    colors: {
      primary: '#FF4D4D',   // lifted LXG red, legible accent on charcoal
      secondary: '#C10000', // LXG red
      teal: '#FF4D4D',
      blue: '#8A7F80',      // warm gray
      deepBlue: '#3A3233',
      navy: '#1A1113',
      midnight: '#0E0A0B',
      plum: '#7A0000',      // deep red, gradient support
      bgDark: '#0E0A0B',
      dark: LXG_DARK,
      light: LXG_LIGHT,
    },
    font: 'Raleway',
    backgroundPattern: 'none',
    auroraOrbs: {
      orb1: 'rgba(193,0,0,0.20)',
      orb2: 'rgba(255,77,77,0.12)',
      orb3: 'rgba(138,127,128,0.12)',
    },
    // White on #D11414 → #A30000 passes AA.
    ctaGradient: 'linear-gradient(135deg, #D11414 0%, #A30000 100%)',
    ctaTextColor: '#FFFFFF',
    gradientWord: 'linear-gradient(135deg, #FF8A8A 0%, #FF4D4D 50%, #D11414 100%)',
    roleBackgrounds: Object.fromEntries(ROLES.map((r, i) => [r, GLOWS[i]])),
  },

  registration: {
    modes: ['form', 'scan', 'search'],
    defaultMode: 'form',
    formTitle: 'Welcome to LXG',
    formSubtitle: 'A quick hello so the Executive Board can follow up on the introductions, events and causes you pick.',
    scanLabel: 'Scan Your Badge',
    scanHint: 'Hold the QR code in front of the camera',
    searchPlaceholder: 'Search by last name...',
    optInText: 'By sharing your information you consent to The League of Extraordinary Gentlemen of Texas contacting you about its events and the items you select.',
    showLocaleButton: false,
    idleTimeoutMs: 10000,
    skipEnabled: true,
    fields: [
      { id: 'firstName', label: 'First Name', type: 'text', placeholder: 'First name', required: true, halfWidth: true },
      { id: 'lastName', label: 'Last Name', type: 'text', placeholder: 'Last name', required: true, halfWidth: true },
      { id: 'email', label: 'Email', type: 'email', placeholder: 'name@company.com', required: true, halfWidth: true },
      { id: 'phone', label: 'Phone', type: 'tel', placeholder: '(555) 555-5555', required: false, halfWidth: true },
      { id: 'company', label: 'Company / Organization', type: 'text', placeholder: 'Company or organization', required: false, halfWidth: true },
      { id: 'title', label: 'Title', type: 'text', placeholder: 'Your role', required: false, halfWidth: true },
    ],
  },

  steps: [
    {
      type: 'splash',
      id: 'welcome',
      title: 'An Organization for',
      gradientWord: 'Extraordinary People.',
      subtitle: 'Business owners, executives and community leaders, together in an environment of trust and friendship. Tap to explore tonight\'s introductions, causes and ways to get involved.',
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
      title: 'What brings you to LXG?',
      subtitle: 'Select the option that fits you best.',
      showGreeting: true,
      showSelectAll: false,
      options: [
        { value: 'member', label: 'LXG Member', icon: 'crown', iconType: 'lucide' },
        { value: 'guest', label: 'Invited Guest', icon: 'mail', iconType: 'lucide' },
        { value: 'sponsor', label: 'Event Sponsor', icon: 'award', iconType: 'lucide' },
        { value: 'owner', label: 'Business Owner', icon: 'store', iconType: 'lucide' },
        { value: 'executive', label: 'Corporate Executive', icon: 'building-2', iconType: 'lucide' },
        { value: 'investor', label: 'Private Equity / Finance', icon: 'trending-up', iconType: 'lucide' },
        { value: 'nonprofit', label: 'Nonprofit & Community Leader', icon: 'heart', iconType: 'lucide' },
        { value: 'exploring', label: 'Just Exploring', icon: 'compass', iconType: 'lucide' },
      ],
    },
    {
      type: 'trait-selection',
      id: 'interests',
      selectionMode: 'multi',
      title: 'What interests you tonight?',
      subtitle: 'Select all that apply.',
      showGreeting: false,
      showSelectAll: true,
      options: [
        { value: 'introductions', label: 'Meeting Extraordinary People', icon: 'users', iconType: 'lucide' },
        { value: 'events', label: 'Upcoming Events', icon: 'calendar', iconType: 'lucide' },
        { value: 'giving', label: 'Giving Back', icon: 'gift', iconType: 'lucide' },
        { value: 'sponsorship', label: 'Sponsoring an Event', icon: 'award', iconType: 'lucide' },
        { value: 'refer', label: 'Suggesting a Guest', icon: 'handshake', iconType: 'lucide' },
        { value: 'growth', label: 'Personal & Professional Growth', icon: 'sparkles', iconType: 'lucide' },
        { value: 'charity', label: 'Featuring a Charity', icon: 'heart-pulse', iconType: 'lucide' },
        { value: 'browsing', label: 'Just Browsing', icon: 'compass', iconType: 'lucide' },
      ],
    },
    {
      type: 'results',
      id: 'results',
      title: 'Your Evening at LXG',
      subtitle: 'People, causes and ways to get involved, matched to you.',
      tabs: [
        { id: 'outcomes', label: 'Impact', icon: 'trending-up' },
        {
          id: 'learn',
          label: 'About LXG',
          icon: 'book-open',
          filters: [
            { label: 'All', value: 'all' },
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
      subtitle: 'Review your picks and the Executive Board will follow up.',
    },
    {
      type: 'content-library',
      id: 'library',
      title: 'Explore Everything',
      subtitle: 'Browse all LXG events, causes and ways to get involved.',
    },
    {
      type: 'thank-you',
      id: 'thanks',
      title: 'Thank You!',
      subtitle: 'Enjoy the evening. The Executive Board will be in touch about the items you picked.',
      showNewSessionButton: true,
      showAddNotesButton: true,
    },
  ],

  content: [
    // ── Impact (7) ──────────────────────────────────────────────────
    {
      id: 'o1',
      title: 'A Decade of Extraordinary Events',
      cardType: 'outcome', icon: 'history', iconType: 'lucide', stat: '2016',
      url: `${SITE}/who-we-are`,
      description: {
        small: 'Started informally in 2014, founded as LXG in 2016.',
        medium: 'Three executives started LXG in 2014 as an alternative to pushy networking groups, then founded it formally in 2016.',
        large: 'Tired of networking groups plagued by pushy service providers, three executives created something different in 2014. Its quick growth led them to found LXG in 2016.',
        overlay: 'LXG was informally created in 2014 by three executives who were tired of traditional networking organizations plagued by pushy service providers. The immediate success of their idea led them to officially found The League of Extraordinary Gentlemen in 2016, a forum for business owners, executives and community leaders to network and socialize in trust and friendship.',
      },
      tags: ['introductions'], targetRoles: ALL,
      targetInterests: ['introductions', 'events', 'browsing'],
    },
    {
      id: 'o2',
      title: '100% Invitation Only',
      cardType: 'outcome', icon: 'shield-check', iconType: 'lucide', stat: '100%',
      url: `${SITE}/who-we-are`,
      description: {
        small: 'Every guest is referred by a member and vetted by the Board.',
        medium: 'LXG events are exclusive and private. Guests are referred by existing members and reviewed by the Executive Board.',
        large: 'Every LXG event is invitation only, so the room is filled with people of high character and a history of servant leadership in the community.',
        overlay: 'All LXG events are exclusively invitation only. Attendees are referred through existing members and vetted by the Executive Board, creating an environment of extraordinary individuals with a high quality of character and a history of servant leadership. Guests are formally suggested to the Board for review ahead of future events.',
      },
      tags: ['refer', 'introductions'], targetRoles: ALL,
      targetInterests: ['refer', 'introductions', 'browsing'],
    },
    {
      id: 'o3',
      title: 'No Card Hawking. Ever.',
      cardType: 'outcome', icon: 'handshake', iconType: 'lucide', stat: '0',
      url: `${SITE}/who-we-are`,
      description: {
        small: 'Not a lead generation group. No solicitation, no pushiness.',
        medium: 'LXG is not a lead generation group. Members and guests can be approachable without the fear of being sold.',
        large: 'Card hawking, solicitation and general pushiness have become pervasive at open business events. LXG is built to be the opposite.',
        overlay: 'LXG is not a traditional networking group or a lead generation group where attendees should fear solicitation, card hawking or general pushiness. The organization prides itself on being a place where professional men and women can be approachable without the fear of being sold, focused on personal and professional growth.',
      },
      tags: ['introductions', 'growth'], targetRoles: ALL,
      targetInterests: ['introductions', 'growth', 'browsing'],
    },
    {
      id: 'o4',
      title: 'C-Suite Leaders Across 6 Industries',
      cardType: 'outcome', icon: 'building-2', iconType: 'lucide', stat: '6',
      url: `${SITE}/be-a-sponsor`,
      description: {
        small: 'Private equity, banking, media, retail, technology and family offices.',
        medium: 'LXG brings together decision makers from private equity, investment banking, media and entertainment, retail, technology and family offices.',
        large: 'Members and guests include C-suite executives and decision makers across six industries, from private equity and investment banking to retail and technology.',
        overlay: 'LXG members are influential leaders in the community, with C-suite executives and decision makers from a wide range of industries including private equity, investment banking, media and entertainment, retail, technology and family offices.',
      },
      tags: ['introductions', 'sponsorship'], targetRoles: ['sponsor', 'executive', 'investor', 'owner', 'guest', 'exploring'],
      targetInterests: ['introductions', 'sponsorship'],
    },
    {
      id: 'o5',
      title: '13 Charities in the Spotlight',
      cardType: 'outcome', icon: 'heart', iconType: 'lucide', stat: '13',
      url: `${SITE}/charities`,
      description: {
        small: 'Every LXG event features a local nonprofit in the Charity Spotlight.',
        medium: 'Each event highlights a local nonprofit making an impact, from Patriot PAWS to Dallas CASA and Camp Esperanza.',
        large: 'The Charity Spotlight has featured 13 causes, including Patriot PAWS, the Dallas Zoo, Dallas CASA, Hope Cottage, Make-A-Wish and 22KILL.',
        overlay: 'Every LXG event features a Charity Spotlight on a local nonprofit making an impact in the community. Featured causes include Patriot PAWS, the Dallas Zoo, Dallas CASA, Hope Cottage, Make-A-Wish, Exodus Ministries, Mercury One, Kids Matter International, Toys for Tots, Camp Esperanza, 22KILL, Fossil Rim and Austin Street Center.',
      },
      tags: ['giving', 'charity'], targetRoles: ALL,
      targetInterests: ['giving', 'charity', 'browsing'],
    },
    {
      id: 'o6',
      title: '3,100+ Children Served by Dallas CASA',
      cardType: 'outcome', icon: 'users', iconType: 'lucide', stat: '3,100+',
      url: `${SITE}/charities`,
      description: {
        small: 'A Charity Spotlight partner advocating for children in Dallas County.',
        medium: 'More than 1,300 Dallas CASA volunteers served more than 3,100 children in Dallas County last year.',
        large: 'Judges appoint Dallas CASA volunteers to advocate for abused and neglected children, helping them reach safe, permanent homes as quickly as possible.',
        overlay: 'Dallas CASA, featured in the LXG Charity Spotlight, trains volunteers whom judges appoint to advocate for the best interests of abused and neglected children. Last year more than 1,300 volunteers served more than 3,100 children in Dallas County, helping them gain safe, permanent homes as quickly as possible.',
      },
      tags: ['giving'], targetRoles: ['nonprofit', 'member', 'guest', 'exploring'],
      targetInterests: ['giving', 'charity'],
    },
    {
      id: 'o7',
      title: '16,000+ Children Placed by Hope Cottage',
      cardType: 'outcome', icon: 'gift', iconType: 'lucide', stat: '16,000+',
      url: `${SITE}/charities`,
      description: {
        small: 'A Charity Spotlight partner building families since 1918.',
        medium: 'Since 1918 Hope Cottage has helped more than 30,000 women and children and placed more than 16,000 children in loving homes.',
        large: 'Hope Cottage Pregnancy and Adoption Center nurtures and builds families through education, counseling and adoption services.',
        overlay: 'Hope Cottage, featured in the LXG Charity Spotlight, has helped more than 30,000 women and their children since 1918 and placed more than 16,000 children in permanent and loving homes. It builds families through education, counseling and adoption services, and supports adoption as a lifelong process.',
      },
      tags: ['giving'], targetRoles: ['nonprofit', 'member', 'guest', 'exploring'],
      targetInterests: ['giving', 'charity'],
    },

    // ── About LXG (6) ────────────────────────────────────────────────
    {
      id: 'l1',
      title: 'Who We Are',
      cardType: 'learn', icon: 'users', iconType: 'lucide', mediaType: 'website',
      url: `${SITE}/who-we-are`,
      description: {
        small: 'A forum for leaders to connect in trust and friendship.',
        medium: 'Why LXG exists, how guests are invited, and what makes it different from traditional networking groups.',
        large: 'LXG gives business owners, executives and community leaders a place to network and socialize, with a goal of personal and professional growth.',
        overlay: 'The League of Extraordinary Gentlemen provides a forum for business owners, corporate executives and outstanding community leaders to network and socialize within an environment of trust and friendship. Its events also showcase select charitable and philanthropic causes. Learn how LXG works and who it is for.',
      },
      tags: ['introductions', 'growth'], targetRoles: ALL,
      targetInterests: ['introductions', 'growth', 'browsing'],
    },
    {
      id: 'l2',
      title: 'What Makes a Gentleman',
      cardType: 'learn', icon: 'crown', iconType: 'lucide', mediaType: 'website',
      url: `${SITE}/who-we-are`,
      description: {
        small: 'Not a gender, but a way of behavior.',
        medium: 'To LXG, being a gentleman is not gender specific. It is a way of behaving: honorable, sincere and considerate.',
        large: 'One who speaks with frankness but always with sincerity, whose deeds follow their word, and who thinks of the rights and feelings of others.',
        overlay: 'At LXG, to be a "Gentleman" is not a gender-specific attribute but a way of behavior: a chivalrous, courteous and honorable person who does not flatter wealth or boast of their own achievements, who speaks with frankness but always with sincerity, whose deeds follow their word, and who thinks of the rights and feelings of others.',
      },
      tags: ['growth'], targetRoles: ALL,
      targetInterests: ['growth', 'introductions', 'browsing'],
    },
    {
      id: 'l3',
      title: 'New Year at the Park',
      cardType: 'learn', icon: 'calendar', iconType: 'lucide', mediaType: 'website',
      url: `${SITE}/previous-event`,
      description: {
        small: 'LXG\'s annual kickoff party at the Hall of State, Fair Park.',
        medium: 'The annual kickoff party, most recently hosted at the historic Hall of State in Fair Park.',
        large: 'LXG events bring extraordinary people together at world-class venues. See the annual New Year at the Park kickoff and its sponsors.',
        overlay: 'New Year at the Park is LXG\'s annual kickoff party, most recently hosted at the incredible Hall of State in Fair Park, home of the Dallas Historical Society since 1938. LXG events focus on bringing together extraordinary people at world-class venues, with sponsors and a Charity Spotlight at every event.',
      },
      tags: ['events'], targetRoles: ALL,
      targetInterests: ['events', 'introductions', 'browsing'],
    },
    {
      id: 'l4',
      title: 'Charity Spotlight',
      cardType: 'learn', icon: 'heart', iconType: 'lucide', mediaType: 'website',
      url: `${SITE}/charities`,
      description: {
        small: 'Meet the local nonprofits LXG has featured.',
        medium: 'Every event highlights a local nonprofit making an impact in the community. Meet them all.',
        large: 'From service dogs for veterans to camp for kids with cancer, see the causes LXG members and sponsors have rallied behind.',
        overlay: 'Each LXG event features a Charity Spotlight on a local nonprofit making an impact in the community. Event sponsors can work with LXG to recommend a local charity to feature. Browse every featured cause, from Patriot PAWS and Dallas CASA to Camp Esperanza and Austin Street Center.',
      },
      tags: ['giving', 'charity'], targetRoles: ALL,
      targetInterests: ['giving', 'charity', 'browsing'],
    },
    {
      id: 'l5',
      title: 'The Executive Board',
      cardType: 'learn', icon: 'landmark', iconType: 'lucide', mediaType: 'website',
      url: `${SITE}/the-executive-committee`,
      description: {
        small: 'The founders and leaders who curate every LXG event.',
        medium: 'Meet the Executive Board that founded LXG, reviews every guest and works with sponsors on each event.',
        large: 'Founded by John Pelletier, Kevin Dahlberg and Kevin Bogenreif, the Board vets attendees and tailors invitation lists with sponsors.',
        overlay: 'LXG was founded in 2016 by John Pelletier, Kevin Dahlberg and Kevin Bogenreif. Today the Executive Board vets every attendee, reviews guest suggestions from members, and works hand in hand with sponsors to tailor invitation lists for each event. Meet the people behind the League.',
      },
      tags: ['refer', 'introductions'], targetRoles: ALL,
      targetInterests: ['refer', 'introductions', 'browsing'],
    },
    {
      id: 'l6',
      title: 'Previous Sponsors',
      cardType: 'learn', icon: 'award', iconType: 'lucide', mediaType: 'website',
      url: `${SITE}/previous-sponsors`,
      description: {
        small: 'The firms that have partnered with LXG events.',
        medium: 'Law firms, insurers, jewelers and more have sponsored LXG events to reach its exclusive membership.',
        large: 'See the companies that have sponsored LXG events, from Greenberg Traurig to Lipscomb Insurance Group and William Noble Jewels.',
        overlay: 'LXG sponsors have included Greenberg Traurig, Lipscomb Insurance Group and William Noble Jewels, alongside partners such as the Dallas Historical Society and Fair Park. Sponsors gain exposure to an exclusive membership of influential community leaders and work with the Board on their invitation lists.',
      },
      tags: ['sponsorship'], targetRoles: ['sponsor', 'owner', 'executive', 'investor', 'exploring'],
      targetInterests: ['sponsorship'],
    },

    // ── Get Involved (10) ────────────────────────────────────────────
    {
      id: 's1',
      title: 'Become an Event Sponsor',
      cardType: 'solution', icon: 'award', iconType: 'lucide',
      url: `${SITE}/be-a-sponsor`,
      description: {
        small: 'Put your brand in front of LXG\'s exclusive membership.',
        medium: 'Sponsors gain exposure to influential community leaders and direct access to C-suite decision makers.',
        large: 'The Executive Board works hand in hand with sponsors to custom-tailor invitation lists and reach the audience they want.',
        overlay: 'Sponsoring an LXG event puts your brand in front of an exclusive membership of influential community leaders, with access to C-suite executives across private equity, investment banking, media and entertainment, retail, technology and family offices. The Executive Board works with each sponsor to tailor the invitation list. Save this card to start the conversation.',
      },
      tags: ['sponsorship'], targetRoles: ['sponsor', 'owner', 'executive', 'investor', 'exploring'],
      targetInterests: ['sponsorship'],
    },
    {
      id: 's2',
      title: 'Suggest a Guest',
      cardType: 'solution', icon: 'handshake', iconType: 'lucide',
      url: `${SITE}/contact-us`,
      description: {
        small: 'Know someone extraordinary? Suggest them to the Board.',
        medium: 'Guests are referred by members and reviewed by the Executive Board ahead of future events.',
        large: 'Suggest a business owner, executive or community leader with a history of servant leadership for a future LXG invitation.',
        overlay: 'LXG events are exclusive and private. Members can formally suggest a guest to the Executive Board for review and consideration for future events, looking for people of high character with a history of servant leadership in the community. Save this card and the Board will follow up.',
      },
      tags: ['refer'], targetRoles: ['member', 'guest', 'sponsor', 'owner', 'executive', 'investor', 'nonprofit'],
      targetInterests: ['refer', 'introductions'],
    },
    {
      id: 's3',
      title: 'Feature Your Charity',
      cardType: 'solution', icon: 'heart-pulse', iconType: 'lucide',
      url: `${SITE}/charities`,
      description: {
        small: 'Recommend a local nonprofit for a future Charity Spotlight.',
        medium: 'Sponsors and members can recommend a local charity to feature at an upcoming LXG event.',
        large: 'Each event spotlights one local nonprofit. If yours is making an impact in the community, the Executive Board wants to hear about it.',
        overlay: 'Every LXG event features a Charity Spotlight. Event sponsors can work with LXG to recommend a local charity, and anyone who would like a charity featured can contact an Executive Board member. Save this card and the Board will follow up about an upcoming spotlight.',
      },
      tags: ['charity', 'giving'], targetRoles: ['nonprofit', 'sponsor', 'member', 'guest', 'exploring'],
      targetInterests: ['charity', 'giving'],
    },
    {
      id: 's4',
      title: 'Join Us at the Next Event',
      cardType: 'solution', icon: 'calendar', iconType: 'lucide',
      url: `${SITE}/contact-us`,
      description: {
        small: 'Hear about upcoming LXG events at world-class venues.',
        medium: 'Ask the Executive Board about upcoming events, from the annual New Year at the Park kickoff onward.',
        large: 'LXG gatherings bring extraordinary people together at world-class venues. Save this card to hear about the next one.',
        overlay: 'LXG events are focused on bringing together extraordinary people at world-class venues, from the annual New Year at the Park kickoff at the Hall of State onward. Invitations are extended through members and the Executive Board. Save this card and the Board will be in touch about upcoming events.',
      },
      tags: ['events'], targetRoles: ALL,
      targetInterests: ['events', 'introductions', 'browsing'],
    },
    {
      id: 's5',
      title: 'Patriot PAWS',
      cardType: 'solution', icon: 'shield-check', iconType: 'lucide',
      url: `${SITE}/charities`,
      description: {
        small: 'Service dogs for disabled veterans, at no cost.',
        medium: 'Patriot PAWS trains and provides service dogs at no cost to disabled American veterans and others with mobile disabilities.',
        large: 'A Charity Spotlight partner helping veterans restore their physical and emotional independence.',
        overlay: 'Patriot PAWS trains and provides service dogs of the highest quality at no cost to disabled American veterans and others with mobile disabilities, helping restore their physical and emotional independence. It builds partnerships with state and community organizations to support that goal. Save to learn how to help.',
      },
      tags: ['giving', 'charity'], targetRoles: ALL,
      targetInterests: ['giving', 'charity'],
    },
    {
      id: 's6',
      title: 'Dallas CASA',
      cardType: 'solution', icon: 'users', iconType: 'lucide',
      url: `${SITE}/charities`,
      description: {
        small: 'Volunteer advocates for abused and neglected children.',
        medium: 'Judges appoint Dallas CASA volunteers to advocate for children and help them reach safe, permanent homes.',
        large: 'More than 1,300 volunteers served more than 3,100 children in Dallas County last year.',
        overlay: 'Dallas CASA volunteers are appointed by judges to advocate for the best interests of abused and neglected children, helping them gain safe, permanent homes as quickly as possible. Last year more than 1,300 volunteers served more than 3,100 children in Dallas County. Save to learn how to volunteer or give.',
      },
      tags: ['giving', 'charity'], targetRoles: ALL,
      targetInterests: ['giving', 'charity'],
    },
    {
      id: 's7',
      title: 'Hope Cottage',
      cardType: 'solution', icon: 'gift', iconType: 'lucide',
      url: `${SITE}/charities`,
      description: {
        small: 'Building families through adoption since 1918.',
        medium: 'Hope Cottage Pregnancy and Adoption Center supports families through education, counseling and adoption.',
        large: 'More than 30,000 women and children helped and more than 16,000 children placed in loving homes.',
        overlay: 'Since 1918, Hope Cottage has helped more than 30,000 women and their children and placed more than 16,000 children in permanent and loving homes. The Pregnancy and Adoption Center nurtures and builds families through education, counseling and adoption services. Save to learn how to support it.',
      },
      tags: ['giving', 'charity'], targetRoles: ALL,
      targetInterests: ['giving', 'charity'],
    },
    {
      id: 's8',
      title: 'Camp Esperanza',
      cardType: 'solution', icon: 'sparkles', iconType: 'lucide',
      url: `${SITE}/charities`,
      description: {
        small: 'A week of camp for kids with cancer.',
        medium: 'Camp Esperanza gives children ages 6 to 15 treated at Children\'s Medical Center of Dallas a week to play and explore.',
        large: 'Campers share their journeys, build friendships and realize just how normal they still can be. "Esperanza" means hope.',
        overlay: 'Camp Esperanza offers kids with cancer a week of camp to play and explore. It is a unique summer camp for children ages 6 to 15 who have cancer or have been treated for cancer at Children\'s Medical Center of Dallas, where campers build friendships and encourage one another. Save to learn how to help.',
      },
      tags: ['giving', 'charity'], targetRoles: ALL,
      targetInterests: ['giving', 'charity'],
    },
    {
      id: 's9',
      title: '22KILL',
      cardType: 'solution', icon: 'shield-check', iconType: 'lucide',
      url: `${SITE}/charities`,
      description: {
        small: 'Bridging the gap between veterans and civilians.',
        medium: '22KILL raises awareness of veteran suicide and connects veterans with mental health programs and services.',
        large: 'A global movement building a community of support, and a resource that connects veterans with local programs.',
        overlay: '22KILL is a global movement bridging the gap between veterans and civilians to build a community of support. It raises awareness of the veteran suicide epidemic, educates the public on mental health issues such as PTS, and funds partner programs for veteran empowerment, treatment and counseling. Save to learn how to support it.',
      },
      tags: ['giving', 'charity'], targetRoles: ALL,
      targetInterests: ['giving', 'charity'],
    },
    {
      id: 's10',
      title: 'Talk With the Executive Board',
      cardType: 'solution', icon: 'mail', iconType: 'lucide',
      url: `${SITE}/contact-us`,
      description: {
        small: 'Questions about LXG? The Board is here to help.',
        medium: 'Reach the Executive Board about membership, sponsorship, guests or a future Charity Spotlight.',
        large: 'Whether you want to sponsor, suggest a guest or feature a cause, the Board will follow up personally.',
        overlay: 'The Executive Board curates every LXG event, reviews guest suggestions and works with sponsors and charities. Save this card with any of your other picks and a Board member will follow up personally about what interests you, without any pressure or sales pitch.',
      },
      tags: ['introductions', 'refer', 'sponsorship'], targetRoles: ALL,
      targetInterests: ['introductions', 'refer', 'sponsorship', 'browsing'],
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
