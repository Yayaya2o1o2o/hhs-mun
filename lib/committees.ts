export const COMMITTEES = [
  {
    slug: 'ga',
    short: 'GA',
    name: 'General Assembly',
    topic: 'Regulating the Role of Private Technology Companies in the Collection, Storage, and Management of Migration and Refugee Data',
    overview: 'The General Assembly is the principal deliberative, policymaking and representative organ of the United Nations. Comprising all 193 Member States, it provides a unique forum for multilateral discussion of the full spectrum of international issues. This committee examines how private technology firms collect, store, and leverage data from some of the world\'s most vulnerable populations — refugees and migrants — and what regulatory frameworks are needed to protect their rights and dignity.',
    chairs: [
      { name: 'Rachan', email: 'koradararachan@gmail.com' },
      { name: 'Naisha', email: 'naisha.kumar.518@k12.friscoisd.org' },
    ],
    pdf: '/pdfs/ga-background-guide.pdf',
    num: '01',
  },
  {
    slug: 'who',
    short: 'WHO',
    name: 'World Health Organization',
    topic: 'Coordination of International Responses to Infectious Disease Outbreaks in Refugee Camps and Displacement Zones',
    overview: 'The World Health Organization is the leading global authority on public health, responsible for coordinating international responses to health emergencies and promoting equitable access to care. Refugee camps and displacement zones — often marked by inadequate sanitation, overcrowding, and limited healthcare infrastructure — create conditions where infectious disease can spread rapidly. This committee will craft international frameworks to prevent and respond to outbreaks in these uniquely high-risk environments.',
    chairs: [
      { name: 'Anaya' },
      { name: 'Selin Dorttepe', email: 'selin.dorttepe.033@k12.friscoisd.org' },
    ],
    pdf: '/pdfs/who-background-guide.pdf',
    num: '02',
  },
  {
    slug: 'arab-league',
    short: 'AL',
    name: 'Arab League',
    topic: 'Addressing Displacement and Humanitarian Access in Gaza and Its Regional Implications',
    overview: 'The Arab League is a regional organization of Arab states that seeks to coordinate political, social, and economic policies among its members. The Gaza Strip faces one of the most severe humanitarian crises in the Middle East. Decades of conflict, repeated escalations, and ongoing restrictions on access have left millions dependent on international aid. This committee will explore strategies to deliver aid, facilitate reconstruction, and advance multilateral diplomacy to stabilize Gaza while balancing political realities.',
    chairs: [
      { name: 'Manit', email: 'manit.guliani.225@k12.friscoisd.org' },
      { name: 'Yaalini Vivekanand', email: 'yaalini.vivekanand.169@k12.friscoisd.org' },
    ],
    pdf: '/pdfs/arab-league-background-guide.pdf',
    num: '03',
  },
  {
    slug: 'security-council',
    short: 'SC',
    name: 'Security Council',
    topic: 'The Exploitation of Refugee Camps and Migrant Populations by State, Armed Groups, and Transnational Criminal Networks',
    overview: 'The United Nations Security Council is responsible for maintaining international peace and security. With over 100 million people forcibly displaced worldwide, refugee camps and migration routes have become vulnerable spaces where exploitation occurs at the hands of armed groups, state actors, and organized criminal networks. This committee will examine these patterns of exploitation and explore international strategies to protect displaced populations and hold perpetrators accountable.',
    chairs: [
      { name: 'Srijaya', email: 'srijaya.bollavaram.266@k12.friscoisd.org' },
    ],
    pdf: '/pdfs/sc-background-guide.pdf',
    num: '04',
  },
  {
    slug: 'ecosoc',
    short: 'ECOSOC',
    name: 'Economic and Social Council',
    topic: 'Developing Sustainable Livelihood Systems for Refugees and Migrants in Protracted Displacement Settings, with a Focus on Labor Market Integration, Resource Constraints, and Host Community Stability',
    overview: 'The United Nations Economic and Social Council is responsible for promoting international economic and social cooperation and development. Forced displacement has increasingly shifted from a short-term humanitarian issue to a generational challenge, with many refugees remaining displaced for decades. This committee focuses on transitioning from emergency aid to sustainable economic inclusion — exploring labor market integration, educational access, and host community resilience.',
    chairs: [
      { name: 'Anya Laharia', email: 'anya.laharia.987@k12.friscoisd.org' },
    ],
    pdf: '/pdfs/ecosoc-background-guide.pdf',
    num: '05',
  },
]

export type Committee = typeof COMMITTEES[0]
