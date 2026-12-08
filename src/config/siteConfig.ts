export const siteConfig = {
  brand: {
    name: 'Styled by Oseh',
    shortName: 'SBO',
    handle: '@styled_byoseh',
    category: 'Luxury Hairstylist · Lace & Braids Specialist',
    citiesServed: ['Lekki, Lagos', 'Dubai'],
    travelNote: 'Available for travel',
    heroLocationLabel: 'LEKKI, LAGOS · AVAILABLE FOR TRAVEL',
  },

  contact: {
    whatsappNumber: '2348187716872',
    whatsappDisplay: '+234 818 771 6872',
    whatsappUrl: 'https://wa.me/2348187716872',
    instagramUrl: 'https://www.instagram.com/styled_byoseh/',
    instagramReviewsUrl: 'https://www.instagram.com/styled_byoseh/',
    address: 'Platinum Way, Jakande 1st Gate, Ikate, Lekki, Lagos, Nigeria',
    googleMapsDirectionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Platinum+Way,+Jakande+1st+Gate,+Ikate,+Lekki,+Lagos,+Nigeria',
  },

  policies: {
    noRefundsTitle: 'No Refunds Policy',
    noRefundsSummary:
      'All appointments and bookings are strictly non-refundable. Please confirm your preferred style, hair specifications, and schedule before finalizing.',
    advanceBookingNote:
      'Appointments must be booked in advance. Have questions about lace type, hair length, or travel bookings? Please message us on WhatsApp before submitting.',
  },

  booking: {
    timezone: 'Africa/Lagos',
    timezoneLabel: 'WAT (Africa/Lagos)',
    // Placeholder working hours & sample slots for frontend demonstration.
    // Replace or connect to a live backend schedule provider when ready.
    workingHoursLabel: 'Hours confirmed upon appointment request (Configurable)',
    closedWeekdays: [0] as number[], // 0 = Sunday (sample studio rest day; editable)
    sampleTimeSlots: [
      { id: '09:00', label: '9:00 AM', period: 'Morning' as const },
      { id: '11:30', label: '11:30 AM', period: 'Morning' as const },
      { id: '14:00', label: '2:00 PM', period: 'Afternoon' as const },
      { id: '16:30', label: '4:30 PM', period: 'Afternoon' as const },
    ],
    // Sample blocked day-of-month offsets or explicit YYYY-MM-DD dates for demo clarity
    blockedDates: [] as string[],
    // Sample rule: specific weekday slots marked unavailable to demonstrate live slot states
    sampleUnavailableRules: {
      wednesdayAfternoonDisabled: true,
    },
  },

  payments: {
    provider: 'paystack' as const,
    enabled: false,
    publicKeyConfigured: false,
    currency: 'NGN',
    statusLabel: 'Paystack Online Checkout — Coming Soon',
    note: 'Online deposit checkout via Paystack will be enabled once studio pricing and live schedule confirmation are connected.',
  },
} as const;
