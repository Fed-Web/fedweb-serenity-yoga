export const avatars: string[] = [
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
  'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=200&q=80',
  'https://images.unsplash.com/photo-1502685104226-ee32379fefbe?auto=format&fit=crop&w=200&q=80',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80',
  'https://images.unsplash.com/photo-1548142813-c348350df52b?auto=format&fit=crop&w=200&q=80',
];

export interface Quote {
  body: string;
  name: string;
  role: string;
}

export const quote: Quote = {
  body: '"Joining this yoga community has been life-changing. The instructors are incredibly knowledgeable, and the classes have helped me find inner peace and improve my flexibility."',
  name: 'Emily R.',
  role: 'Graphic Designer',
};
