export type PageRoute =
  | '/'
  | '/about'
  | '/subjects'
  | '/mathematics-tuition'
  | '/year-6-sats-preparation'
  | '/learning-approach'
  | '/contact';

export type SubjectSlug = 'mathematics' | 'english' | 'science';

export interface RouteSeoMeta {
  title: string;
  description: string;
  canonicalPath: PageRoute;
  keywords: string;
}

export const BUSINESS_INFO = {
  name: 'Lotus Tutorial Services',
  contactPerson: 'Gaurang Morjaria',
  streetAddress: '16 Highfield Avenue',
  locality: 'Kingsbury, London',
  postcode: 'NW9 0PA',
  country: 'United Kingdom',
  fullAddress: '16 Highfield Avenue, London NW9 0PA, United Kingdom',
  phoneDisplay: '+44 7984 237723',
  phoneHref: 'tel:+447984237723',
  email: 'lotustutorialservices@gmail.com',
  emailHref: 'mailto:lotustutorialservices@gmail.com',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=16+Highfield+Avenue,+London+NW9+0PA,+United+Kingdom',
  localAreas: 'Kingsbury · Colindale · Hendon · Queensbury · North West London',
} as const;

export const GENERATED_IMAGES = {
  heroTutoring: '/src/assets/images/hero_tutoring_session_1796216195685.jpg',
  introLearning: '/src/assets/images/intro_child_learning_1796216197672.jpg',
  mathematics: '/src/assets/images/subject_mathematics_1796216196622.jpg',
  english: '/src/assets/images/subject_english_1796216197306.jpg',
  science: '/src/assets/images/subject_science_1796216198960.jpg',
  satsDesk: '/src/assets/images/sats_study_desk_1796216198929.jpg',
} as const;

export const ROUTE_SEO: Record<PageRoute, RouteSeoMeta> = {
  '/': {
    title: 'Lotus Tutorial Services | Maths Tuition & Year 6 SATs Prep in Kingsbury, London',
    description:
      'Personalised Mathematics tuition, Year 6 SATs preparation, English, and Science tutoring in Kingsbury, London NW9. Helping children grow with confidence.',
    canonicalPath: '/',
    keywords:
      'Maths tuition Kingsbury, Maths tutor Kingsbury, SATs preparation London, Year 6 Maths tuition London, Private tutor NW9',
  },
  '/about': {
    title: 'About Us | Lotus Tutorial Services — Private Tutor in Kingsbury NW9',
    description:
      'Learn about Lotus Tutorial Services in Kingsbury, London NW9, our calm teaching philosophy, parent communication, and tutor profile for Gaurang Morjaria.',
    canonicalPath: '/about',
    keywords:
      "Private tutor NW9, Children's tutoring North West London, Maths tutor Kingsbury",
  },
  '/subjects': {
    title: 'Our Subjects — Mathematics, English & Science | Lotus Tutorial Services',
    description:
      'Explore Mathematics, English, and Science tuition in Kingsbury, London NW9. Structured academic support tailored to each student.',
    canonicalPath: '/subjects',
    keywords:
      'Maths tuition Kingsbury, English tuition Kingsbury, Science tuition Kingsbury, Private tutor NW9',
  },
  '/mathematics-tuition': {
    title: 'Mathematics Tuition in Kingsbury, London | Lotus Tutorial Services',
    description:
      'Focused Mathematics tuition in Kingsbury NW9. Strengthen foundational numeracy, reasoning, and problem-solving confidence step by step.',
    canonicalPath: '/mathematics-tuition',
    keywords:
      'Maths tuition Kingsbury, Maths tutor Kingsbury, Year 6 Maths tuition London, Private tutor NW9',
  },
  '/year-6-sats-preparation': {
    title: 'Year 6 SATs Preparation in London NW9 | Lotus Tutorial Services',
    description:
      'Calm, structured Year 6 SATs preparation in Kingsbury, London. Revisit key concepts, identify learning gaps, and build quiet confidence.',
    canonicalPath: '/year-6-sats-preparation',
    keywords:
      'SATs preparation London, Year 6 Maths tuition London, Maths tutor Kingsbury',
  },
  '/learning-approach': {
    title: 'Our Learning Approach | Lotus Tutorial Services — Kingsbury, London',
    description:
      'Discover our four-step tutoring approach: understand the student, build strong foundations, practise with purpose, and grow with confidence.',
    canonicalPath: '/learning-approach',
    keywords:
      "Children's tutoring North West London, Private tutor NW9, Maths tuition Kingsbury",
  },
  '/contact': {
    title: 'Contact & Enquiries | Lotus Tutorial Services — 16 Highfield Avenue, NW9',
    description:
      'Enquire about Mathematics, Year 6 SATs, English, or Science tuition in Kingsbury, London NW9. Call +44 7984 237723 or send an enquiry.',
    canonicalPath: '/contact',
    keywords:
      'Maths tutor Kingsbury, Private tutor NW9, Lotus Tutorial Services contact',
  },
};

export interface SubjectDetail {
  slug: SubjectSlug;
  name: string;
  headline: string;
  cardDescription: string;
  ctaLabel: string;
  targetRoute: PageRoute;
  image: string;
  imageAlt: string;
  highlights: string[];
  introduction: string;
  learningObjectives: string[];
  skillsDeveloped: string[];
  areasOfSupport: string[];
  editableAgeLevelPlaceholder: string;
  editableCurriculumPlaceholder: string;
}

export const SUBJECTS_DATA: SubjectDetail[] = [
  {
    slug: 'mathematics',
    name: 'Mathematics',
    headline: 'Making Mathematics Make Sense.',
    cardDescription:
      'Build mathematical understanding, strengthen problem-solving skills and develop confidence with numbers through focused tuition.',
    ctaLabel: 'Explore Mathematics',
    targetRoute: '/mathematics-tuition',
    image: GENERATED_IMAGES.mathematics,
    imageAlt:
      'Brass compass, wooden ruler, and neat fraction and geometry calculations in a cream grid notebook on a study desk',
    highlights: [
      'Understanding mathematical concepts.',
      'Strengthening foundational skills.',
      'Developing problem-solving ability.',
      'Building confidence in mathematics.',
    ],
    introduction:
      'Mathematics is often where a single missed concept early on makes later topics feel daunting. Tuition focuses on slowing down where needed, explaining the "why" behind each method, and turning uncertainty into steady, independent problem solving.',
    learningObjectives: [
      'Develop secure fluency with number operations, fractions, decimals, and percentages.',
      'Understand the reasoning behind mathematical procedures rather than relying on guesswork.',
      'Translate worded problems into clear, logical step-by-step workings.',
      'Revisit foundational concepts calmly whenever gaps appear.',
    ],
    skillsDeveloped: [
      'Mental arithmetic clarity and written calculation accuracy',
      'Multi-step reasoning and checking strategies',
      'Geometry, measurement, and data interpretation',
      'Calm resilience when tackling unfamiliar questions',
    ],
    areasOfSupport: [
      'Core arithmetic and number sense',
      'Fractions, ratio, proportion, and early algebra',
      'Worded problem comprehension and method selection',
      'Year 6 SATs mathematical foundations and revision',
    ],
    editableAgeLevelPlaceholder:
      '[Editable: Confirm specific Key Stages, primary/secondary year groups, and 11+ / GCSE scope with business owner]',
    editableCurriculumPlaceholder:
      '[Editable: Confirm exact exam boards, topic syllabus alignment, and session format details]',
  },
  {
    slug: 'english',
    name: 'English',
    headline: 'Building Stronger Language Skills.',
    cardDescription:
      'Support the development of reading, writing, comprehension and communication skills.',
    ctaLabel: 'Explore English',
    targetRoute: '/subjects',
    image: GENERATED_IMAGES.english,
    imageAlt:
      'Clothbound classic literature books stacked beside an open lined notebook with handwritten English comprehension notes and a fountain pen',
    highlights: [
      'Reading comprehension.',
      'Writing development.',
      'Vocabulary building.',
      'Language foundations.',
    ],
    introduction:
      'Clear reading and thoughtful writing underpin confidence across every school subject. English tuition encourages students to read attentively, express ideas clearly on paper, and build a richer vocabulary in a supportive environment.',
    learningObjectives: [
      'Read texts carefully for literal meaning, inference, and supporting evidence.',
      'Structure paragraphs and longer pieces of writing with clarity and purpose.',
      'Apply grammar, punctuation, and spelling accurately in everyday work.',
      'Expand vocabulary naturally through guided reading and discussion.',
    ],
    skillsDeveloped: [
      'Structured reading comprehension and inference',
      'Sentence variety, grammar control, and punctuation',
      'Planning and organising creative and non-fiction writing',
      'Articulate verbal and written expression',
    ],
    areasOfSupport: [
      'Reading fluency and comprehension question technique',
      'Spelling, punctuation, and grammar (SPaG) foundations',
      'Descriptive, narrative, and structured essay writing',
      'Vocabulary enrichment and proofreading habits',
    ],
    editableAgeLevelPlaceholder:
      '[Editable: Confirm suitable age range and school year groups for English tuition with business owner]',
    editableCurriculumPlaceholder:
      '[Editable: Confirm reading list focus, Year 6 English SATs support scope, and session arrangement]',
  },
  {
    slug: 'science',
    name: 'Science',
    headline: 'Discover the World Through Science.',
    cardDescription:
      'Develop a stronger understanding of scientific concepts and encourage curiosity through structured learning.',
    ctaLabel: 'Explore Science',
    targetRoute: '/subjects',
    image: GENERATED_IMAGES.science,
    imageAlt:
      'Open botanical and physics notebook with a brass magnifying glass and glass prism casting light across a sunlit wooden study desk',
    highlights: [
      'Understanding scientific principles.',
      'Developing subject knowledge.',
      'Building analytical thinking.',
      'Strengthening learning foundations.',
    ],
    introduction:
      'Science rewards curiosity paired with clear explanation. Tuition supports students in connecting scientific ideas to the world around them while learning how to explain observations accurately and think analytically.',
    learningObjectives: [
      'Grasp core scientific concepts across biology, chemistry, and physics topics.',
      'Use accurate scientific vocabulary to describe processes and observations.',
      'Interpret diagrams, simple data tables, and investigation outcomes.',
      'Develop structured analytical habits that support secondary readiness.',
    ],
    skillsDeveloped: [
      'Concept comprehension and scientific terminology',
      'Cause-and-effect reasoning and observation',
      'Reading charts, tables, and experimental methods',
      'Curiosity and structured questioning',
    ],
    areasOfSupport: [
      'Foundational biology, chemistry, and physical science concepts',
      'Clear explanation of scientific vocabulary and processes',
      'Structured question practice and diagram interpretation',
      'Bridging gaps between classroom topics and independent work',
    ],
    editableAgeLevelPlaceholder:
      '[Editable: Confirm Key Stage / year group availability for Science tuition with business owner]',
    editableCurriculumPlaceholder:
      '[Editable: Confirm specific science syllabus coverage and availability with business owner]',
  },
];

export interface SatsFeatureBlock {
  id: string;
  number: string;
  title: string;
  summary: string;
  expandedDetail: string;
}

export const SATS_FEATURES: SatsFeatureBlock[] = [
  {
    id: 'core-concepts',
    number: '01',
    title: 'Strengthen Core Concepts',
    summary: 'Focus on understanding important mathematical concepts.',
    expandedDetail:
      'Revisit essential building blocks—place value, written calculation methods, fractions, decimals, percentages, and core geometry—so students understand how methods work before tackling multi-step questions.',
  },
  {
    id: 'practice-purpose',
    number: '02',
    title: 'Practice with Purpose',
    summary: 'Encourage structured practice and familiarity with relevant question types.',
    expandedDetail:
      'Introduce arithmetic and reasoning questions in calm, manageable steps so the layout and phrasing of Year 6 assessments feel familiar rather than overwhelming.',
  },
  {
    id: 'identify-gaps',
    number: '03',
    title: 'Identify Learning Gaps',
    summary: 'Recognise areas where additional support may be useful.',
    expandedDetail:
      'Observe how a child approaches each topic to gently spot underlying gaps—whether in times-table recall, fraction equivalence, or reading worded questions carefully.',
  },
  {
    id: 'build-confidence',
    number: '04',
    title: 'Build Confidence',
    summary: 'Help children approach learning and assessments with a positive mindset.',
    expandedDetail:
      'Replace rushed guesswork with steady working habits, helping children feel calmer, better prepared, and proud of their own progress ahead of Year 6 assessments.',
  },
];

export const PROPOSED_VALUES = [
  {
    number: '01',
    title: 'Personalised Attention',
    description:
      'Every child arrives with different strengths and questions. Tuition adapts to the pace, explanations, and examples that help an individual learner make genuine sense of the topic.',
  },
  {
    number: '02',
    title: 'Supportive Learning Environment',
    description:
      'Children learn best when they feel comfortable asking questions aloud. Mistakes are treated calmly as clues to what needs revisiting, never as a source of embarrassment.',
  },
  {
    number: '03',
    title: 'Focus on Understanding',
    description:
      'Rather than rushing through worksheets or memorising shortcuts, sessions prioritise true conceptual understanding so students can apply what they learn independently.',
  },
  {
    number: '04',
    title: 'Encouraging Learning Experience',
    description:
      'Consistent encouragement helps shift how a child feels about schoolwork—turning hesitation into curiosity, steady effort, and lasting self-belief.',
  },
];

export const LEARNING_APPROACH_STEPS = [
  {
    step: '01',
    title: 'Understand the Student',
    summary: 'Identify learning needs and areas requiring additional support.',
    detail:
      'Begin by listening carefully to both parent and student, observing how the child currently approaches questions, and identifying where confidence is strong or hesitant.',
  },
  {
    step: '02',
    title: 'Build the Foundation',
    summary: 'Focus on developing a strong understanding of core concepts.',
    detail:
      'Revisit essential concepts clearly and patiently, using visual reasoning and structured explanations until the underlying idea genuinely clicks.',
  },
  {
    step: '03',
    title: 'Practice and Improve',
    summary: 'Reinforce learning through structured exercises.',
    detail:
      'Consolidate each new skill through thoughtfully paced exercises, gradually moving from guided examples to independent reasoning and problem solving.',
  },
  {
    step: '04',
    title: 'Grow with Confidence',
    summary: 'Encourage progress, independent thinking and a positive attitude towards learning.',
    detail:
      'Celebrate steady understanding and teach children how to check their own work calmly, helping them carry greater self-assurance back into the classroom.',
  },
];

export const TUTOR_PROFILE = {
  name: 'Gaurang Morjaria',
  role: 'Founder & Lead Tutor (Profile subject to owner approval)',
  introCopy:
    'At Lotus Tutorial Services, the focus is on helping children understand, enjoy and grow through learning. With an emphasis on mathematics and individual academic development, the aim is to make every learning experience meaningful and encouraging.',
  editableFields: [
    {
      label: 'Teaching Experience',
      placeholder:
        '[Editable: Add verified years of tutoring/teaching background and relevant experience upon owner confirmation.]',
    },
    {
      label: 'Educational Qualifications',
      placeholder:
        '[Editable: Add verified academic degrees, certifications, or DBS details upon owner confirmation.]',
    },
    {
      label: 'Teaching Philosophy',
      placeholder:
        'Patience, clear step-by-step explanation, and steady encouragement—helping children understand why a method works so they feel genuinely confident tackling new material.',
    },
    {
      label: 'Areas of Specialisation',
      placeholder:
        'Mathematics tuition, Year 6 SATs preparation, plus foundational academic support in English and Science. [Editable: Refine specific year groups and focus areas with owner.]',
    },
  ],
};

export interface TestimonialSlot {
  id: string;
  statusLabel: string;
  categoryLabel: string;
  placeholderNote: string;
  attributionPlaceholder: string;
}

export const TESTIMONIAL_SLOTS: TestimonialSlot[] = [
  {
    id: 'parent-1',
    statusLabel: 'Parent testimonial awaiting approval.',
    categoryLabel: 'Parent Feedback Slot 01',
    placeholderNote:
      'Space reserved for a verified parent review describing their child’s experience with Mathematics tuition and confidence growth.',
    attributionPlaceholder: 'Parent name & child’s year group — pending verification',
  },
  {
    id: 'student-1',
    statusLabel: 'Student testimonial awaiting approval.',
    categoryLabel: 'Student Feedback Slot 02',
    placeholderNote:
      'Space reserved for a verified student reflection on feeling calmer and clearer with challenging schoolwork.',
    attributionPlaceholder: 'Student first name & subject — pending verification',
  },
  {
    id: 'parent-2',
    statusLabel: 'Parent experience awaiting approval.',
    categoryLabel: 'Parent Feedback Slot 03',
    placeholderNote:
      'Space reserved for a verified parent experience sharing thoughts on Year 6 SATs preparation and tutor communication.',
    attributionPlaceholder: 'Parent name & location (Kingsbury / NW9) — pending verification',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'subjects',
    question: 'What subjects does Lotus Tutorial Services cover?',
    answer:
      'Lotus Tutorial Services places a primary focus on Mathematics tuition and Year 6 SATs preparation, alongside academic support in English and Science. Please get in touch to discuss the specific topics or year group your child needs help with.',
  },
  {
    id: 'sats',
    question: 'Do you provide Year 6 SATs preparation?',
    answer:
      'Yes. Year 6 SATs preparation is one of our core focuses. Sessions aim to strengthen foundational mathematical understanding, build familiarity with reasoning and arithmetic question styles, identify learning gaps, and help children approach assessments with greater calm and confidence.',
  },
  {
    id: 'enquire',
    question: 'How can I enquire about tuition?',
    answer:
      'You can submit an enquiry through our Contact page, call us directly on +44 7984 237723, or email lotustutorialservices@gmail.com with your child’s current school year and the areas where they would benefit from support.',
  },
  {
    id: 'individual-support',
    question: 'Is individual support available?',
    answer:
      'Our approach centres on personalised attention tailored to each child’s pace and learning needs. Format options (such as one-to-one or small-group arrangements, subject to current availability) can be confirmed directly when you enquire.',
  },
  {
    id: 'understand-needs',
    question: "How can parents understand their child's learning requirements?",
    answer:
      'Every learning journey begins with an initial conversation about your child’s current confidence, school topics, and areas of difficulty. Early sessions focus on observing understanding gently so both parent and tutor have a clear picture of where foundational support will help most.',
  },
  {
    id: 'location',
    question: 'Where is Lotus Tutorial Services located?',
    answer:
      'Lotus Tutorial Services is based at 16 Highfield Avenue, London NW9 0PA, in Kingsbury, North West London—convenient for families across Kingsbury, Colindale, Hendon, Queensbury, and surrounding areas.',
  },
  {
    id: 'fees-availability',
    question: 'How can I find out about fees and availability?',
    answer:
      'Because tuition depends on your child’s academic stage, subject focus, and preferred timing, fees and current session availability are shared directly upon enquiry. Please contact +44 7984 237723 or send a message via the Contact page for current details.',
  },
];
