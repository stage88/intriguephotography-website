export const services = {
  family: {
    label: 'Family',
    heading: 'Family photography',
    description:
      'Family portraits on the NSW South Coast and in Canberra with Nina Lange. Explore beach and bush settings and plan a session for your family.',
    intro:
      'Some families head straight for the waves. Others prefer a picnic in the shade. Where would your children take us if they got to choose?',
    questions: [
      [
        'Beach or bush?',
        'The shoreline leaves room to run and gives us reflections in the wet sand. A track through the trees brings everyone closer together. Think about where your family likes to spend a free afternoon.',
      ],
      [
        'What should we wear?',
        'Start with one favourite outfit. Pick up one or two colours from it for the rest of the family. Try sitting, running and picking up the kids in what you plan to wear.',
      ],
      [
        'Can we bring the whole family?',
        'Tell me how many adults and children will be there, the ages of the children and which groups you want photographed together. Include your preferred month, location and any access needs so we can plan around everyone.',
      ],
    ],
    related: ['children', 'newborn'],
  },
  newborn: {
    label: 'Newborn',
    heading: 'Newborn photography',
    description:
      'See newborn portraits, tiny details and the first cuddles with siblings. Ask Nina Lange about newborn photography on the NSW South Coast or in Canberra.',
    intro:
      'A hand tucked up under a cheek. The way a big sister holds the baby with both arms. These are the little details I look for in the first family portraits.',
    questions: [
      [
        'When should we get in touch?',
        'You can enquire while you are expecting. A due date and your suburb are enough to start a conversation about timing. If your baby is already here, let me know their age and when you would like the photographs taken.',
      ],
      [
        'Can parents and siblings be in the photographs?',
        'Yes. Tell me who you would like in the frame, the ages of any siblings and whether there is a particular portrait you have in mind.',
      ],
      [
        'What should we have on hand?',
        "Think about a wrap you use every day or a blanket someone made for your baby. If you have questions about feeds, settling or fitting in a sibling's nap, include them in your email.",
      ],
    ],
    related: ['maternity', 'family'],
  },
  maternity: {
    label: 'Maternity',
    heading: 'Maternity photography',
    description:
      'Explore coastal and underwater pregnancy portraits by Nina Lange. Discuss timing and ideas for maternity photography on the NSW South Coast or in Canberra.',
    intro:
      'At the shore, a little hand in yours tells a story about the family growing around you. Underwater, the movement of a dress can fill the entire frame.',
    questions: [
      [
        'What kind of portrait would suit me?',
        'Look through the coastal and underwater photographs and choose one or two you keep coming back to. Tell me what you like about the light, movement or setting so we can discuss what is possible.',
      ],
      [
        'When should we plan the session?',
        'Send your due date, preferred month and where you will be. Let me know what feels comfortable for you, especially if you are considering a walk on the sand or a portrait in the water.',
      ],
      [
        'Can my family join me?',
        'A portrait can be just of you, or include a partner or older children. Tell me who you would like involved and the ages of any children so we can choose a setting together.',
      ],
    ],
    related: ['newborn'],
  },
  children: {
    label: 'Children',
    heading: "Children's photography",
    description:
      "Individual portraits and siblings at play on the NSW South Coast and in Canberra. Explore children's photography with Nina Lange and plan around their interests.",
    intro:
      'For one child it might be a quiet moment with a pony. For another it is that last dash across the sand with a brother or sister.',
    questions: [
      [
        'A child portrait or a family session?',
        'Choose a child portrait if you want the focus on one child or the way siblings play together. If you want to be in the photographs too, take a look at the family collection.',
      ],
      [
        'Where should we go?',
        'Think of a place your child knows well. A favourite tree, a stretch of beach or a garden they explore every day gives them something familiar to do while I photograph them.',
      ],
      [
        'What should we bring?',
        'A well-loved toy, a book or something from a favourite game can be a good starting point. Send me their ages, what they love doing, your preferred dates and where you would like to meet.',
      ],
    ],
    related: ['family'],
  },
  weddings: {
    label: 'Weddings',
    heading: 'Wedding photography',
    description:
      'From getting ready to the first dance, see wedding photography by Nina Lange on the NSW South Coast and in Canberra. Enquire with your date and venue.',
    intro:
      'The dress waiting by a window, a small hand reaching up during the vows, a first dance under the lights. Which parts of your day do you want to remember most?',
    questions: [
      [
        'How do we check your availability?',
        'Start with your wedding date and the town or venue. If you are still deciding between dates, include each one in your enquiry.',
      ],
      [
        'What should we include for a quote?',
        'Tell me where you will get ready, where the ceremony and reception will be and when you would like photography to start and finish. A rough running order is helpful, even if the details are still changing.',
      ],
      [
        'Can we plan group portraits?',
        'Make a short list of the people you want together in each photograph. Let me know if anyone needs seating or an easy walk from the ceremony.',
      ],
    ],
    related: ['family'],
  },
} as const;

export type Category = keyof typeof services;
export const categories = Object.keys(services) as Category[];
export const serviceUrl = (category: Category) =>
  '/photography/' + category + '/';
