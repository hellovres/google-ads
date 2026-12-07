export const seasonMagazineSections = [
  { id: 'season-quick-answer', label: 'Quick answer' },
  { id: 'season-by-season', label: 'Four seasons' },
  { id: 'season-travel-style', label: 'By travel style' },
  { id: 'season-months', label: 'Month by month' },
  { id: 'season-weather', label: 'Weather realities' },
  { id: 'season-crowds', label: 'Crowd calendar' },
  { id: 'season-packing', label: 'What to pack' },
  { id: 'season-photography', label: 'Photography' },
  { id: 'season-planning-rule', label: 'Final decision' },
] as const;

export const seasonQuickAnswer = {
  eyebrow: 'The short answer',
  title: 'Choose autumn for the easiest first trip.',
  body:
    'October and November offer the best balance of comfortable walking, clearer river views and manageable heat. March to May is the greener but wetter alternative.',
  secondary:
    'Summer rewards early starts and late nights. Winter is quieter, food-focused and prone to fog.',
  points: [
    ['Easiest first trip', 'October–November'],
    ['Best walking', 'March–May or October'],
    ['Best photography', 'Late October–November'],
    ['Most demanding', 'July–August'],
  ],
};

export const seasonTravelStyles = [
  {
    label: 'Photography',
    months: 'Late October–November',
    reason: 'The clearest balance of visibility, blue-hour timing and comfortable evening walks.',
  },
  {
    label: 'Walking',
    months: 'March–May or October',
    reason: 'Spring is greener; October is more stable. Both make stairs and hills more manageable.',
  },
  {
    label: 'Food trips',
    months: 'December–February',
    reason: 'Cooler weather suits hotpot, tea houses and long indoor meals.',
  },
  {
    label: 'Slow travel',
    months: 'March–April or October',
    reason: 'Softer temperatures leave room for parks, neighborhoods and unscheduled afternoons.',
  },
] as const;

export const seasonMonths = [
  { month: 'Jan', temp: '8–13°C', weather: 'Cool and grey', crowd: 'Low', note: 'Food and indoor plans' },
  { month: 'Feb', temp: '8–15°C', weather: 'Cool, holiday risk', crowd: 'Variable', note: 'Check Spring Festival' },
  { month: 'Mar', temp: '12–20°C', weather: 'Mild and wet', crowd: 'Moderate', note: 'Bring rain protection' },
  { month: 'Apr', temp: '16–24°C', weather: 'Comfortable, wet', crowd: 'Moderate', note: 'Strong walking month' },
  { month: 'May', temp: '20–28°C', weather: 'Warm, holiday-heavy', crowd: 'High', note: 'Book around Labour Day' },
  { month: 'Jun', temp: '24–32°C', weather: 'Hot and humid', crowd: 'Moderate', note: 'Use early and late hours' },
  { month: 'Jul', temp: '27–36°C', weather: 'Very hot', crowd: 'High', note: 'Reduce stair-heavy routes' },
  { month: 'Aug', temp: '27–36°C', weather: 'Hot with storms', crowd: 'High', note: 'Keep indoor backups' },
  { month: 'Sep', temp: '22–30°C', weather: 'Cooler late', crowd: 'Moderate', note: 'Late month is better' },
  { month: 'Oct', temp: '17–25°C', weather: 'Comfortable', crowd: 'Very high early', note: 'Avoid National Day week' },
  { month: 'Nov', temp: '12–20°C', weather: 'Clear and cool', crowd: 'Low–moderate', note: 'Excellent first-visit month' },
  { month: 'Dec', temp: '8–14°C', weather: 'Cool and quiet', crowd: 'Low', note: 'Good for food and night views' },
] as const;

export const weatherRealities = [
  {
    id: 'heat',
    title: 'Heat',
    eyebrow: 'June–August',
    impact: 'Repeated stairs, exposed bridges and long station walks drain energy faster than the temperature suggests.',
    advice: 'Move outdoor sightseeing before 10:00 and after 18:00. Use taxis for vertical connections.',
  },
  {
    id: 'rain',
    title: 'Rain',
    eyebrow: 'Year-round',
    impact: 'Wet stone steps and bridge surfaces change the difficulty of routes that look easy on a map.',
    advice: 'Carry a compact rain layer and keep one indoor or food-led backup each day.',
  },
  {
    id: 'fog',
    title: 'Fog',
    eyebrow: 'Winter and spring',
    impact: 'Skyline views can disappear completely even when the city remains pleasant at street level.',
    advice: 'Keep two possible river-view evenings instead of tying the trip to one photo window.',
  },
] as const;

export const crowdCalendar = [
  { period: 'Spring Festival', level: 'Very high', advice: 'Book hotels and rail early; expect closed or crowded local businesses.' },
  { period: 'Labour Day', level: 'High', advice: 'Reserve hotels and use metro for headline sights.' },
  { period: 'National Day', level: 'Very high', advice: 'Avoid if flexible; otherwise book everything before arrival.' },
  { period: 'Ordinary weekends', level: 'Moderate', advice: 'Start early at Hongyadong, Liziba and the cableway.' },
] as const;

export const packingCapsules = [
  { season: 'Spring', items: ['Light layers', 'Rain shell', 'Walking shoes', 'Small umbrella'] },
  { season: 'Summer', items: ['Breathable clothing', 'Sun protection', 'Water bottle', 'Spare shirt'] },
  { season: 'Autumn', items: ['Light layers', 'Walking shoes', 'Evening layer', 'Power bank'] },
  { season: 'Winter', items: ['Warm layers', 'Rain-resistant shoes', 'Waterproof jacket', 'Thermal base'] },
] as const;

export const photographyNotes = [
  { title: 'Blue hour', note: 'Plan around sunset rather than full dark so the skyline keeps detail.' },
  { title: 'Clear evenings', note: 'Autumn and late spring offer the best chance of a visible river horizon.' },
  { title: 'Rain and fog', note: 'Switch from skyline chasing to streets, food and layered atmospheric views.' },
] as const;

export const finalSeasonRules = [
  { label: 'Easiest first trip', value: 'Choose October or November.' },
  { label: 'Best value of comfort', value: 'Choose March to May if you accept rain.' },
  { label: 'Best food weather', value: 'Choose December to February.' },
  { label: 'Avoid if flexible', value: 'Avoid National Day week and the hottest afternoons.' },
] as const;
