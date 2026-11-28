/**
 * ============================================================
 *  EDIT EVERYTHING HERE.  This is the only file you need to touch
 *  to update names, events, venue.
 *  Anything written as "[TBD]" is shown as-is on the page.
 * ============================================================
 */
export const TBD = '[TBD]';

export const content = {
  couple: { first: 'Jaya', second: 'Aman', monogram: ['J', 'A'] as [string, string] },

  /** Used for the link preview (WhatsApp, etc.) and browser tab. */
  seo: {
    title: 'Jaya & Aman · Engagement Invitation',
    description:
      'With the blessings of our elders, we joyfully invite you to the engagement (Roka) of Jaya & Aman, Friday, 4 December 2026, Jaipur.',
    siteName: 'Jaya & Aman',
  },

  opening: {
    tapLabel: 'Tap to open',
    mantra: '|| Shree Ganeshaya Namah ||',
  },

  invocation:
    'By the grace of God and the blessings of our elders, we joyfully invite you to celebrate the engagement of',

  /** Display line under the names. */
  dateLine: 'Friday, 4 December 2026 · Jaipur',

  /**
   * Countdown target. Written with the +05:30 offset so it is always
   * India time, whatever the guest's phone is set to.
   * Set to 6:00 PM (Ganesh Puja start).
   */
  eventStart: '2026-12-04T18:00:00+05:30',
  countdown: {
    dateLabel: 'Friday, 4 December 2026',
    titleBefore: 'Counting the Days',
    titleDay: 'The Auspicious Day',
    titleAfter: 'With Gratitude',
  },

  families: {
    heading: 'With the blessings of',
    jaya: {
      label: 'Parents of Jaya',
      names: ['Smt. Ganga Tiwari', 'Shri Gopal Dutt Tiwari'],
    },
    aman: {
      label: 'Parents of Aman',
      father: 'Shri Bharat Bhushan',
      lateMother: 'Late Smt. Urmil Sharma',
      lateNote: 'with blessings from above',
    },
  },

  events: {
    kicker: 'Jaipur, Rajasthan',
    heading: 'The Celebrations',
    list: [
      {
        id: 'ganesh-puja',
        title: 'Ganesh Puja',
        date: 'Fri, 4 Dec 2026',
        time: '6:00 PM',
        venue: 'Party Hall @ Clubhouse',
        address: '4th Floor, Anukampa Sky Lounges, Arjun Rd, Kankha Ki Dhani, Jaipur, Rajasthan 302029',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Party+Hall+%40+Clubhouse%2C+Anukampa+Sky+Lounges%2C+Arjun+Rd%2C+Kankha+Ki+Dhani%2C+Jaipur%2C+Rajasthan+302029',
      },
      {
        id: 'ring-ceremony',
        title: 'Ring Ceremony',
        date: 'Fri, 4 Dec 2026',
        time: '7:00 PM',
        venue: 'Party Hall @ Clubhouse',
        address: '4th Floor, Anukampa Sky Lounges, Arjun Rd, Kankha Ki Dhani, Jaipur, Rajasthan 302029',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Party+Hall+%40+Clubhouse%2C+Anukampa+Sky+Lounges%2C+Arjun+Rd%2C+Kankha+Ki+Dhani%2C+Jaipur%2C+Rajasthan+302029',
      },
      {
        id: 'dinner',
        title: 'Dinner',
        date: 'Fri, 4 Dec 2026',
        time: '8:00 PM',
        venue: 'Party Hall @ Clubhouse',
        address: '4th Floor, Anukampa Sky Lounges, Arjun Rd, Kankha Ki Dhani, Jaipur, Rajasthan 302029',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Party+Hall+%40+Clubhouse%2C+Anukampa+Sky+Lounges%2C+Arjun+Rd%2C+Kankha+Ki+Dhani%2C+Jaipur%2C+Rajasthan+302029',
      },
    ],
    orderOfEvents: '', // cards are already in order; type text here to show an extra line,
    dressCode: TBD,
  },

  /** Optional files. If present they are used; otherwise built-in fallbacks. */
  assets: {
    /** Your own Ganesha art (PNG/WebP/SVG, gold on transparent looks best). */
    ganesha: '/images/ganesha.png',
    /** Your own music (MP3). Loops softly. */
    music: '/audio/instrumental.mp3',
  },

  rsvp: {
    closing: 'Thank you for being part of our joy with your presence and blessings.',
  },

  toasts: {
    directions: 'Venue [TBD]. Directions will be added soon.',
    musicUnavailable: 'Music is unavailable on this device',
  },
};

export type Content = typeof content;
