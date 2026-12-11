const region = 'Dallas/Fort Worth';
const regionBroad = 'North Texas';

export const site = {
  name: 'Ensight Creatives',
  shortName: 'Ensight',
  tagline: 'Perspective with purpose.',
  descriptor: 'Commercial video, imagery, and creative media',
  description: `Part 107 licensed studio for commercial video, imagery, and creative media, serving ${region} and ${regionBroad}. Aerial, ground, and 360° work, including visual inspections and virtual tours, with editing, delivery, and branded sites when the work needs to go further.`,
  url: 'https://www.ensightcreatives.com',
  region,
  regionBroad,
  regionLabel: `${region} · ${regionBroad}`,
  serviceCounties: ['Denton County', 'Dallas County', 'Tarrant County', 'Collin County'],
  part107: true,
} as const;
