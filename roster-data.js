// The roster shown on index.html (top 5) and roster.html (everyone).
// One entry per lifter; lifts and total in kilograms, matching their BarPath page.
// TODO: replace these placeholders with the real roster before this goes live.
window.ROSTER = Array.from({ length: 10 }, () => ({
  name: '[Lifter name]', weightClass: '[class]', squat: '[kg]', bench: '[kg]', deadlift: '[kg]', total: '[kg]', dots: '[score]',
}));
