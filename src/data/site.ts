const region = 'Dallas/Fort Worth';
const regionBroad = 'North Texas';

export const site = {
  name: 'Ensight Creatives',
  shortName: 'Ensight',
  tagline: `Aerial storytelling for ${region}`,
  description: `Part 107 licensed commercial drone service and creative media studio serving ${region} and ${regionBroad}. Aerial and ground video, photography, and project documentation, with produced films and branded sites when the work needs to go further.`,
  url: 'https://www.ensightcreatives.com',
  region,
  regionBroad,
  regionLabel: `${region} · ${regionBroad}`,
  serviceCounties: ['Denton County', 'Dallas County', 'Tarrant County', 'Collin County'],
  part107: true,
} as const;
