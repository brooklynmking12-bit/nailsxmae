/**
 * Nails x Mae — Studio & Square Appointments Configuration ($0/month Static Hosting)
 * -------------------------------------------------------------------------------
 * Customize your studio info here and connect your free Square Appointments account.
 *
 * MODES:
 *   - 'appointments_redirect' : Opens your Square Appointments online booking page
 *                               in a new tab when clients click the booking CTA.
 *   - 'appointments_embed'    : Embeds Square's official booking widget directly
 *                               inside the booking drawer (with a fallback link).
 */

window.STUDIO_CONFIG = {
  brandName: 'Nails x Mae',
  brandWordmark: 'NAILS × MAE',
  brandDescriptor: 'Private Nail Studio · New Braunfels, TX',
  domain: 'nailsxmae.com',
  cityLine: 'New Braunfels, TX · By Appointment Only',
  studioIntro:
    'Focused exclusively on natural nail integrity, structured gel work, soft Gel-X extensions, and quiet one-on-one appointments.',
  locationDetail: 'Oak Creek Apartments · New Braunfels, TX',
  locationHelper: 'Exact building & unit sent after booking',
  hoursDetail: 'Daily (Mon–Sun) · 11:00 AM – 7:00 PM',
  instagramHandle: '@nailsxm4e',
  instagramUrl: 'https://instagram.com/nailsxm4e',
  acceptedPaymentsShort: 'Square · Apple Cash · Cash (No Cash App / Zelle)',

  square: {
    // 'appointments_redirect' | 'appointments_embed'
    mode: 'appointments_redirect',

    // Non-refundable base deposit (Tier 3 sets add +$5 -> $20 total)
    depositAmount: 15,
    depositMethod: 'Square',

    // Live Square Appointments online booking URL
    // (Square Dashboard -> Appointments -> Online Booking -> Share)
    bookingUrl: 'https://squareup.com/appointments/book/LAMQZGQZ7EHS3',

    // Official Square Appointments booking widget script URL
    // (Square Dashboard -> Appointments -> Online Booking -> Website Embed)
    embedScriptUrl: ''
  }
};
