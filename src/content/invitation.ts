/**
 * ============================================================
 *  EDIT EVERYTHING HERE.  This is the only file you need to touch
 *  to update names, events, venue, RSVP number and photos.
 *  Anything written as "[TBD]" is shown as-is on the page.
 * ============================================================
 */
export const TBD = '[TBD]';

export const content = {
  couple: { first: 'Aman', second: 'Jaya', monogram: ['A', 'J'] as [string, string] },

  /** Used for the link preview (WhatsApp, etc.) and browser tab. */
  seo: {
    title: 'Aman & Jaya · Engagement Invitation',
    description:
      'With the blessings of our elders, we joyfully invite you to the engagement (Roka) of Aman & Jaya, Friday, 4 December 2026, Jaipur.',
    siteName: 'Aman & Jaya',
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
   * Replace 00:00 with the muhurat time once confirmed.
   */
  eventStart: '2026-12-04T00:00:00+05:30',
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
      names: ['Shri Gopal Dutt Tiwari', 'Smt. Ganga Tiwari'],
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
        date: TBD, // display text
        time: TBD,
        venue: TBD,
        address: TBD,
        // Fill these once known (Directions / Add to Calendar switch on automatically):
        mapsUrl: '', // e.g. 'https://maps.app.goo.gl/xxxx'
        calendar: null as null | { start: string; end: string; allDay?: boolean }, // 'YYYY-MM-DDTHH:mm' IST
      },
      {
        id: 'ring-ceremony',
        title: 'Ring Ceremony',
        date: 'Fri, 4 Dec 2026',
        time: TBD,
        venue: TBD,
        address: TBD,
        mapsUrl: '',
        // Date is fixed, time is not: add to calendar as an all-day entry for now.
        calendar: { start: '2026-12-04', end: '2026-12-05', allDay: true } as null | {
          start: string;
          end: string;
          allDay?: boolean;
        },
      },
      {
        id: 'lunch-dinner',
        title: 'Lunch / Dinner',
        date: TBD,
        time: TBD,
        venue: TBD,
        address: TBD,
        mapsUrl: '',
        calendar: null as null | { start: string; end: string; allDay?: boolean },
      },
    ],
    orderOfEvents: TBD,
    dressCode: TBD,
    calendarCity: 'Jaipur, Rajasthan',
    calendarTitleSuffix: ': Aman & Jaya (Roka)',
  },

  gallery: {
    heading: 'Moments',
    /**
     * Put your photos in /public/photos and list them here.
     * Any file that is missing shows a tasteful placeholder instead.
     * Tip: portrait JPG/WebP, about 900 x 1200 px, under 250 KB each.
     */
    photos: [
      { src: '/photos/photo-1.jpg', alt: 'Aman and Jaya, photo 1' },
      { src: '/photos/photo-2.jpg', alt: 'Aman and Jaya, photo 2' },
      { src: '/photos/photo-3.jpg', alt: 'Aman and Jaya, photo 3' },
      { src: '/photos/photo-4.jpg', alt: 'Aman and Jaya, photo 4' },
      { src: '/photos/photo-5.jpg', alt: 'Aman and Jaya, photo 5' },
    ],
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
    button: 'RSVP',
    /** WhatsApp number, digits only with country code, e.g. '919876543210'. Leave '' while TBD. */
    whatsappNumber: '',
    detailsLabel: 'RSVP details: [TBD]',
    message:
      'Namaste! We are happy to confirm our presence at the engagement of Aman & Jaya on 4 December 2026, Jaipur.\n\nName: \nNumber of guests: ',
  },

  toasts: {
    directions: 'Venue [TBD]. Directions will be added soon.',
    calendar: 'Date and time [TBD]. Calendar entry will be added soon.',
    rsvp: 'RSVP number [TBD]',
    musicUnavailable: 'Music is unavailable on this device',
  },
};

export type Content = typeof content;
