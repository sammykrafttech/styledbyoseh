export interface ReviewPlaceholderSlot {
  id: string;
  label: string;
  serviceTag: string;
  placeholderNote: string;
}

/**
 * Intentionally contains NO fabricated client names, quotes, or star ratings.
 * Populate this array with verified client reviews exported from @styled_byoseh
 * Instagram "Review" story highlight when ready.
 */
export const reviewHighlightSlots: ReviewPlaceholderSlot[] = [
  {
    id: 'review-slot-1',
    label: 'Client Review Highlight · 01',
    serviceTag: 'Frontal Installation',
    placeholderNote:
      'Reserved for verified client feedback from @styled_byoseh Instagram "Review" highlight.',
  },
  {
    id: 'review-slot-2',
    label: 'Client Review Highlight · 02',
    serviceTag: 'Bridal & Travel Styling',
    placeholderNote:
      'Reserved for verified bridal client feedback (Lekki & Dubai travel appointments).',
  },
  {
    id: 'review-slot-3',
    label: 'Client Review Highlight · 03',
    serviceTag: 'Braids & 1-on-1 Training',
    placeholderNote:
      'Reserved for verified braids or mentorship student review from Instagram.',
  },
];
