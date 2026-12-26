/**
 * Studio & Square Appointments Configuration ($0/month Static Hosting)
 * -------------------------------------------------------------------
 * Customize your studio info here and connect your free Square Appointments account.
 *
 * MODES:
 *   - 'demo'                  : Preview mode until your live Square links are pasted.
 *   - 'appointments_redirect' : Opens your Square Appointments online booking page
 *                               in a new tab when clients click "Continue to Square".
 *   - 'appointments_embed'    : Embeds Square's official booking widget directly
 *                               inside the booking drawer (with a fallback link).
 */

window.STUDIO_CONFIG = {
  brandWordmark: 'MAREN',
  brandDescriptor: 'Private Nail Studio',
  cityLine: 'Austin, TX · By Appointment Only',
  studioIntro:
    'Focused exclusively on natural nail integrity, structured gel work, soft Gel-X extensions, and quiet one-on-one appointments.',
  locationDetail: 'South Congress · Full suite address sent upon confirmation',
  hoursDetail: 'Tue–Sat · 10 AM – 6:30 PM',
  instagramHandle: '@maren.nailstudio',
  contactEmail: 'appointments@marenstudio.example',

  square: {
    // 'demo' | 'appointments_redirect' | 'appointments_embed'
    mode: 'appointments_redirect',

    // Non-refundable base deposit (Tier 3 sets add +$5 -> $15 total)
    depositAmount: 10,
    depositMethod: 'Apple Pay / Card',

    // Live Square Appointments online booking URL
    // (Square Dashboard -> Appointments -> Online Booking -> Share)
    bookingUrl: 'https://squareup.com/appointments/book/LAMQZGQZ7EHS3',

    // Official Square Appointments booking widget script URL
    // (Square Dashboard -> Appointments -> Online Booking -> Website Embed)
    embedScriptUrl: ''
  }
};
