export type Accent = 'teal' | 'coral' | 'gold' | 'blue' | 'plum';

export type User = {
  id: string;
  name: string;
  initials: string;
  accent: Accent;
  role: string;
  location: string;
  bio: string;
  teaches: string[];
  learns: string[];
  interests: string[];
  availability: string;
  match: number;
  verified?: boolean;
};

export type DiscoveryItem = {
  id: string;
  type: 'person' | 'community' | 'session' | 'prompt';
  eyebrow: string;
  title: string;
  description: string;
  accent: Accent;
  person?: User;
  tags: string[];
  meta: string;
  actionLabel?: string;
};

export type Community = {
  id: string;
  name: string;
  description: string;
  members: number;
  accent: Accent;
  joined: boolean;
  topic: string;
  nextEvent: string;
  discussion: string;
};

export type Conversation = {
  id: string;
  user: User;
  preview: string;
  timestamp: string;
  unread: number;
  messages: { id: string; text: string; from: 'me' | 'them'; time: string }[];
};

export const currentUser: User = {
  id: 'me',
  name: 'Aarav Mehta',
  initials: 'AM',
  accent: 'teal',
  role: 'Product designer',
  location: 'Bengaluru, India',
  bio: 'I turn curious questions into useful things. Currently learning to make better coffee and better interfaces.',
  teaches: ['Figma', 'UI/UX', 'Design systems'],
  learns: ['Photography', 'Spanish', 'Creative writing'],
  interests: ['Weekend hikes', 'Coffee culture', 'Indie music'],
  availability: 'Weeknights & weekends',
  match: 100,
  verified: true,
};

export const people: User[] = [
  { id: 'aarav', name: 'Aarav Shah', initials: 'AS', accent: 'blue', role: 'Frontend engineer', location: 'Delhi, India', bio: 'Building kinder corners of the internet. Happy to trade React patterns for a new creative ritual.', teaches: ['React', 'Python', 'Web accessibility'], learns: ['Machine learning', 'Illustration'], interests: ['Cycling', 'Street food'], availability: 'Weekends', match: 95, verified: true },
  { id: 'diya', name: 'Diya Kapoor', initials: 'DK', accent: 'coral', role: 'Brand strategist', location: 'Mumbai, India', bio: 'Storyteller, amateur ceramicist, and believer in small creative experiments.', teaches: ['Brand strategy', 'Writing', 'Research'], learns: ['Python', 'Web development'], interests: ['Pottery', 'Film photography'], availability: 'Tue & Thu evenings', match: 92 },
  { id: 'rohan', name: 'Rohan Nair', initials: 'RN', accent: 'gold', role: 'Data scientist', location: 'Kochi, India', bio: 'I make data less intimidating and dosa on Sundays. Always up for a thoughtful exchange.', teaches: ['Data science', 'SQL', 'Public speaking'], learns: ['Motion design', 'Guitar'], interests: ['Cooking', 'Board games'], availability: 'Sunday mornings', match: 88 },
  { id: 'maya', name: 'Maya Chen', initials: 'MC', accent: 'plum', role: 'Editorial illustrator', location: 'Singapore', bio: 'Drawing my way through the world. Looking for people who like learning out loud.', teaches: ['Procreate', 'Visual storytelling', 'Sketching'], learns: ['Product thinking', 'French'], interests: ['Museums', 'Zines'], availability: 'Friday afternoons', match: 84 },
  { id: 'leo', name: 'Leo Martins', initials: 'LM', accent: 'teal', role: 'Music producer', location: 'Lisbon, Portugal', bio: 'Making tiny songs with big feelings. I can help you find your rhythm, literally.', teaches: ['Ableton', 'Music theory', 'Guitar'], learns: ['Photography', 'Cooking'], interests: ['Vinyl', 'Surfing'], availability: 'Flexible', match: 81 },
];

export const discoveryItems: DiscoveryItem[] = [
  { id: 'd1', type: 'person', eyebrow: 'Suggested for you', title: 'Swap skills, not small talk', description: 'Aarav teaches React and wants to learn machine learning. You both have a weekend window.', accent: 'blue', person: people[0], tags: ['React', 'Python', 'Machine learning'], meta: '95% match', actionLabel: 'Connect' },
  { id: 'd2', type: 'prompt', eyebrow: 'Community prompt', title: 'What are you learning slowly?', description: 'Share the hobby you keep coming back to. The best exchanges start with a little honesty.', accent: 'coral', tags: ['Creative practice', 'Open discussion'], meta: '48 people joined', actionLabel: 'Join prompt' },
  { id: 'd3', type: 'session', eyebrow: 'Open session · Today', title: 'Design a calmer morning', description: 'A 45-minute co-working session with Diya. Bring one ritual you want to make stick.', accent: 'gold', person: people[1], tags: ['Habits', 'Co-working'], meta: '6 spots left', actionLabel: 'View session' },
  { id: 'd4', type: 'community', eyebrow: 'Growing community', title: 'The Sunday Sketchbook', description: 'Low-pressure weekly drawing sprints for curious beginners and returning artists.', accent: 'plum', tags: ['Sketching', 'Accountability'], meta: '1.2k members', actionLabel: 'Explore' },
  { id: 'd5', type: 'person', eyebrow: 'New on SkillSwap', title: 'Meet Rohan', description: 'Swap your design eye for his data brain. He is hosting a tiny SQL study group this weekend.', accent: 'teal', person: people[2], tags: ['Data science', 'SQL', 'Motion design'], meta: '88% match', actionLabel: 'Connect' },
];

export const communities: Community[] = [
  { id: 'c1', name: 'The Sunday Sketchbook', description: 'A gentle corner for drawing badly, consistently, and together.', members: 1240, accent: 'plum', joined: true, topic: 'Sketching', nextEvent: 'Sunday, 10:00 AM', discussion: 'What is on your desk right now?' },
  { id: 'c2', name: 'Tiny Experiments Club', description: 'Make one small thing each week and share what surprised you.', members: 864, accent: 'teal', joined: false, topic: 'Creative practice', nextEvent: 'Tuesday, 7:30 PM', discussion: 'Show us your 20-minute experiment.' },
  { id: 'c3', name: 'No-Code, Big Ideas', description: 'Curious builders swapping prototypes, feedback, and momentum.', members: 2130, accent: 'gold', joined: false, topic: 'Building', nextEvent: 'Thursday, 6:00 PM', discussion: 'Which idea deserves a weekend build?' },
  { id: 'c4', name: 'Language Lunch Table', description: 'Practice a language over lunch with people who are learning too.', members: 689, accent: 'coral', joined: true, topic: 'Languages', nextEvent: 'Saturday, 1:00 PM', discussion: 'The phrase you use all the time in your language.' },
];

export const conversations: Conversation[] = [
  { id: 'aarav', user: people[0], preview: 'Would Sunday work for a quick exchange?', timestamp: '9:42 AM', unread: 2, messages: [{ id: 'm1', text: 'Hey! Your design systems note made me curious. Are you open to trading a Figma walkthrough for a React pairing?', from: 'them', time: '9:32 AM' }, { id: 'm2', text: 'Absolutely. I would love to see how you structure components in the wild.', from: 'me', time: '9:36 AM' }, { id: 'm3', text: 'Would Sunday work for a quick exchange?', from: 'them', time: '9:42 AM' }] },
  { id: 'diya', user: people[1], preview: 'I saved a reference for your moodboard.', timestamp: 'Yesterday', unread: 0, messages: [{ id: 'm4', text: 'I saved a reference for your moodboard.', from: 'them', time: 'Yesterday' }] },
  { id: 'rohan', user: people[2], preview: 'The SQL study group is live.', timestamp: 'Mon', unread: 0, messages: [{ id: 'm5', text: 'The SQL study group is live. You might enjoy the first prompt.', from: 'them', time: 'Mon' }] },
];

export const sessions = [
  { id: 's1', title: 'Portfolio feedback circle', host: 'Maya Chen', time: 'Today · 6:30 PM', duration: '45 min', attendees: 8, accent: 'plum' as Accent, type: 'Group room' },
  { id: 's2', title: 'React patterns, gently explained', host: 'Aarav Shah', time: 'Tomorrow · 11:00 AM', duration: '30 min', attendees: 2, accent: 'blue' as Accent, type: 'Skill exchange' },
  { id: 's3', title: 'Sunday creative reset', host: 'SkillSwap community', time: 'Sun · 10:00 AM', duration: '60 min', attendees: 24, accent: 'gold' as Accent, type: 'Community room' },
];

export const categories = ['For you', 'Design', 'Technology', 'Creative', 'Languages', 'Wellbeing'];


