import { assetUrl } from "../utils/assetUrl.js";

// Professional Skills Learning Board data.
// Edit cards here when you want to update your viva board manually.
// For each card you can change: title, week, date, category, preview,
// description, whatILearned, activity, negativePoint, improvementPlan, skills, and image path.

export const boardCategories = [
  "All",
  "Learning",
  "Activity",
  "Evidence",
  "Weakness",
  "Improvement",
  "Reflection"
];

export const learningBoardData = [
  {
    id: "learning-notes",
    title: "Learning Notes",
    icon: "📘",
    cards: [
      {
        id: "week1-learning",
        week: "Week 1",
        title: "Employability & Workplace Skills",
        category: "Learning",
        date: "Add date here",
        tag: "Reflection",
        preview: "Professional skills are important for workplace success.",
        description:
          "During Week 1, I learned about professional skills, employability skills, workplace skills, values, beliefs, attitudes, character, and self-awareness.",
        whatILearned: [
          "Professional skills are non-technical interpersonal skills.",
          "Employability skills are qualities expected by employers.",
          "Communication, teamwork, problem-solving, adaptability, time management, and leadership are important workplace skills."
        ],
        activity:
          "Skills Match-Up activity, Role-Play Case Studies, Johari Window worksheet, and MCQ quiz.",
        negativePoint:
          "At first, I found it difficult to clearly understand the difference between soft skills, technical skills, and transferable skills.",
        improvementPlan:
          "I will improve by reading examples, connecting skills with job roles, and reflecting after each class activity.",
        skills: ["Communication", "Teamwork", "Self-awareness", "Time Management"],
        image: assetUrl("/assets/week1/photo1.jpg")
      },
      {
        id: "week2-learning",
        week: "Week 2",
        title: "Emotional Intelligence",
        category: "Learning",
        date: "Add date here",
        tag: "Learning",
        preview: "Emotional intelligence helps me understand and manage emotions.",
        description:
          "During Week 2, I learned that emotional intelligence supports self-awareness, self-regulation, motivation, empathy, social skills, leadership, teamwork, and professional relationships.",
        whatILearned: [
          "Emotions influence behaviour, decision-making, communication, and relationships.",
          "EQ supports emotional control, stress management, teamwork, and leadership.",
          "Self-awareness and empathy are important for professional growth."
        ],
        activity: "Class discussion on EQ, IQ, self-awareness, empathy, and social skills.",
        negativePoint:
          "I need more practice applying emotional control when facing stressful or challenging situations.",
        improvementPlan:
          "I will practise mindfulness, active listening, empathy, and calm communication.",
        skills: ["Self-awareness", "Empathy", "Communication", "Leadership"],
        image: assetUrl("/assets/week2/photo1.jpg")
      }
    ]
  },
  {
    id: "activities-completed",
    title: "Activities Completed",
    icon: "📝",
    cards: [
      {
        id: "week1-skills-match",
        week: "Week 1",
        title: "Skills Match-Up Activity",
        category: "Activity",
        date: "Add date here",
        tag: "Activity",
        preview: "Matched job roles with suitable workplace skills.",
        description:
          "This activity helped me connect different job roles with the workplace skills required for those roles.",
        whatILearned: [
          "Managers need leadership and decision-making.",
          "Sales representatives need communication and confidence.",
          "Project coordinators need time management and teamwork."
        ],
        activity: "Matched job roles with relevant workplace skills.",
        negativePoint: "I first found it difficult to choose the most suitable skill for each role.",
        improvementPlan: "I will compare real job descriptions with required skills.",
        skills: ["Leadership", "Communication", "Problem-solving"],
        image: assetUrl("/assets/week1/photo2.jpg")
      },
      {
        id: "week1-johari",
        week: "Week 1",
        title: "Johari Window Worksheet",
        category: "Activity",
        date: "Add date here",
        tag: "Activity",
        preview: "Identified self-awareness areas and personal strengths.",
        description:
          "The Johari Window worksheet helped me reflect on what I know about myself, what others know about me, and the areas I can develop.",
        whatILearned: [
          "Self-awareness helps professional behaviour.",
          "Feedback from others can reveal strengths and blind spots.",
          "Reflection supports personal improvement."
        ],
        activity: "Completed Johari Window worksheet and reflection notes.",
        negativePoint: "I found it difficult to identify hidden areas honestly.",
        improvementPlan: "I will ask for feedback and reflect after group activities.",
        skills: ["Self-awareness", "Reflection", "Communication"],
        image: assetUrl("/assets/week1/photo3.jpg")
      },
      {
        id: "week2-ei-discussion",
        week: "Week 2",
        title: "EI Concepts Discussion",
        category: "Activity",
        date: "Add date here",
        tag: "Activity",
        preview: "Discussed self-awareness, self-regulation, motivation, empathy, and social skills.",
        description:
          "The class discussion helped me understand the five main areas of emotional intelligence and how they apply in professional life.",
        whatILearned: [
          "Self-regulation supports emotional control.",
          "Empathy improves professional relationships.",
          "Social skills support teamwork and conflict management."
        ],
        activity: "Discussion on emotional intelligence concepts and workplace examples.",
        negativePoint: "I need to improve explaining emotional concepts with examples.",
        improvementPlan: "I will use real workplace situations when reflecting on EQ.",
        skills: ["Empathy", "Active listening", "Teamwork"],
        image: assetUrl("/assets/week2/photo2.jpg")
      }
    ]
  },
  {
    id: "evidence-photos",
    title: "Evidence & Photos",
    icon: "🖼️",
    cards: [
      {
        id: "week1-lecture-memories",
        week: "Week 1",
        title: "Lecture Memories",
        category: "Evidence",
        date: "Add date here",
        tag: "Evidence",
        preview: "Photo evidence and class materials from Week 1.",
        description:
          "This evidence supports my learning about employability and workplace skills.",
        whatILearned: ["Evidence collection helps prove learning.", "Photos and notes support portfolio reflection."],
        activity: "Collected lecture photo, worksheet evidence, and reflection notes.",
        negativePoint: "I need to organize evidence immediately after each class.",
        improvementPlan: "I will save evidence in weekly folders with clear names.",
        skills: ["Portfolio writing", "Organization", "Reflection"],
        image: assetUrl("/assets/week1/photo1.jpg")
      },
      {
        id: "week2-lecture-photos",
        week: "Week 2",
        title: "Emotional Intelligence Lecture Photos",
        category: "Evidence",
        date: "Add date here",
        tag: "Evidence",
        preview: "Lecture photo evidence for Emotional Intelligence.",
        description:
          "These photos support my Week 2 reflection about emotional intelligence and professional relationships.",
        whatILearned: ["Visual evidence makes my portfolio stronger.", "Lecture memories help me recall learning moments."],
        activity: "Collected lecture photos and emotional intelligence notes.",
        negativePoint: "I need to add captions to evidence more clearly.",
        improvementPlan: "I will write a short caption for every photo or document.",
        skills: ["Evidence collection", "Reflection", "Presentation"],
        image: assetUrl("/assets/week2/photo1.jpg")
      }
    ]
  },
  {
    id: "weaknesses",
    title: "Weaknesses / Negative Points",
    icon: "⚠️",
    cards: [
      {
        id: "week1-skill-categories",
        week: "Week 1",
        title: "Understanding Skill Categories",
        category: "Weakness",
        date: "Add date here",
        tag: "Need Improvement",
        preview: "I needed more clarity on technical, soft, and transferable skills.",
        description:
          "I noticed that I was not fully confident when separating technical skills, soft skills, and transferable skills.",
        whatILearned: ["Weaknesses can become improvement goals.", "Clear examples help me understand skill categories."],
        activity: "Reviewed examples from class activities.",
        negativePoint:
          "I was unsure about how to classify some skills into the correct category.",
        improvementPlan:
          "I will practise by matching real job responsibilities with technical, soft, and transferable skills.",
        skills: ["Critical thinking", "Self-awareness", "Employability"],
        image: ""
      },
      {
        id: "week2-managing-emotions",
        week: "Week 2",
        title: "Managing Emotions",
        category: "Weakness",
        date: "Add date here",
        tag: "Need Improvement",
        preview: "I need to improve emotional control in stressful situations.",
        description:
          "Week 2 helped me identify that emotional control is an area I should continue developing.",
        whatILearned: ["Stress can affect communication.", "Self-regulation is important in professional situations."],
        activity: "Reflected on EQ, self-regulation, and emotional leakage.",
        negativePoint:
          "I sometimes find it difficult to stay calm when I feel pressure or uncertainty.",
        improvementPlan:
          "I will practise breathing techniques, mindfulness, and careful communication before responding.",
        skills: ["Self-regulation", "Stress management", "Communication"],
        image: ""
      }
    ]
  },
  {
    id: "improvements",
    title: "Improvements / Action Plan",
    icon: "🌱",
    cards: [
      {
        id: "week1-readiness-plan",
        week: "Week 1",
        title: "Improve Workplace Readiness",
        category: "Improvement",
        date: "Add date here",
        tag: "Action Plan",
        preview: "Practice communication, teamwork, and time management.",
        description:
          "My action plan is to improve workplace readiness by practising professional behaviours in class and group tasks.",
        whatILearned: ["Improvement needs regular practice.", "Workplace readiness develops through repeated reflection."],
        activity: "Created improvement goals after Week 1 learning.",
        negativePoint: "I need more confidence when explaining my skills.",
        improvementPlan:
          "I will participate more in class discussions, manage deadlines carefully, and reflect after every activity.",
        skills: ["Communication", "Teamwork", "Time Management"],
        image: ""
      },
      {
        id: "week2-eq-plan",
        week: "Week 2",
        title: "Improve Emotional Intelligence",
        category: "Improvement",
        date: "Add date here",
        tag: "Action Plan",
        preview: "Practice mindfulness, empathy, and active listening.",
        description:
          "My action plan is to improve emotional intelligence through self-awareness, empathy, and calm communication.",
        whatILearned: ["EQ can be improved through practice.", "Empathy and listening support better relationships."],
        activity: "Planned personal emotional intelligence improvements.",
        negativePoint: "I need to become more aware of emotional reactions.",
        improvementPlan:
          "I will pause before responding, listen actively, and reflect on my emotional reactions.",
        skills: ["Empathy", "Active listening", "Self-awareness"],
        image: ""
      }
    ]
  },
  {
    id: "completed-reflections",
    title: "Completed Reflections",
    icon: "✅",
    cards: [
      {
        id: "week1-reflection",
        week: "Week 1",
        title: "Week 1 Reflection",
        category: "Reflection",
        date: "Add date here",
        tag: "Reflection",
        preview:
          "This week helped me understand that workplace success needs more than technical knowledge.",
        description:
          "Week 1 gave me a strong foundation for understanding why professional skills are important for my future career.",
        whatILearned: [
          "Employers expect communication, teamwork, problem-solving, and professional behaviour.",
          "Values, beliefs, attitudes, and character affect workplace behaviour."
        ],
        activity: "Reflected on Skills Match-Up, role-play activities, and Johari Window.",
        negativePoint: "I need to express my reflections more clearly and professionally.",
        improvementPlan: "I will write reflections using clear examples from each session.",
        skills: ["Reflection", "Professional behaviour", "Workplace readiness"],
        image: assetUrl("/assets/week1/photo4.jpg")
      },
      {
        id: "week2-reflection",
        week: "Week 2",
        title: "Week 2 Reflection",
        category: "Reflection",
        date: "Add date here",
        tag: "Reflection",
        preview: "This week helped me understand myself and others through emotions.",
        description:
          "Week 2 improved my understanding of emotional intelligence, emotional control, empathy, motivation, and professional relationships.",
        whatILearned: [
          "Emotions affect how people think, communicate, and make decisions.",
          "Self-awareness, self-regulation, empathy, and social skills support workplace success."
        ],
        activity: "Reflected on EQ concepts, self-awareness, and empathy.",
        negativePoint: "I need to improve emotional control in formal situations.",
        improvementPlan: "I will practise calm responses, empathy, and active listening.",
        skills: ["Emotional Intelligence", "Empathy", "Communication"],
        image: assetUrl("/assets/week2/photo4.jpg")
      }
    ]
  }
];

// Grow Green cards are merged into the existing board by column id.
const growGreenCards = {
  "learning-notes": [{ id: "growgreen-overview", week: "Special Project", title: "Grow Green Project Overview", category: "Learning", date: "Project Event", tag: "Grow Green", preview: "Four groups collaborated to promote plant adoption and environmental awareness.", description: "Grow Green was a collaborative plant adoption and awareness event.", whatILearned: ["Community activities can create awareness.", "Large teams require clear coordination."], activity: "Project planning and event delivery.", negativePoint: "Coordination across four groups was challenging.", improvementPlan: "Use clearer roles and timelines.", skills: ["Teamwork", "Communication", "Coordination"], image: assetUrl("/assets/growgreen/ps1.jpeg") }],
  "activities-completed": [
    { id: "growgreen-setup", week: "Special Project", title: "Plant Adoption Setup", category: "Activity", date: "Project Event", tag: "Activity", preview: "Prepared and arranged 50 plants for adoption.", description: "The team prepared the venue and plant adoption area.", whatILearned: ["Event setup requires planning."], activity: "Plant arrangement and participant flow.", negativePoint: "Setup required careful coordination.", improvementPlan: "Create a setup checklist.", skills: ["Event Planning", "Responsibility"], image: assetUrl("/assets/growgreen/ps1.jpeg") },
    { id: "growgreen-photo-booth", week: "Special Project", title: "Photo Booth Engagement", category: "Activity", date: "Project Event", tag: "Activity", preview: "Encouraged visitors to take photos and share #GrowGreen.", description: "The photo booth made the environmental campaign interactive.", whatILearned: ["Interactive ideas increase engagement."], activity: "Photo booth and participant engagement.", negativePoint: "Some visitors needed encouragement.", improvementPlan: "Assign dedicated engagement roles.", skills: ["Creativity", "Public Interaction"], image: assetUrl("/assets/growgreen/ps2.jpeg") },
    { id: "growgreen-social-media", week: "Special Project", title: "Social Media Awareness Activity", category: "Activity", date: "Project Event", tag: "Activity", preview: "Promoted the environmental campaign through the hashtag #GrowGreen.", description: "Participants were encouraged to share their photo booth memories and plant adoption moments online.", whatILearned: ["Social media can extend event awareness beyond the venue."], activity: "Promoted #GrowGreen and encouraged participants to share event photos.", negativePoint: "Not every visitor was comfortable posting online.", improvementPlan: "Prepare optional signs and clear social media instructions.", skills: ["Communication", "Creativity", "Public Engagement"], image: assetUrl("/assets/growgreen/ps4.jpeg") }
  ],
  "evidence-photos": [
    { id: "growgreen-evidence", week: "Special Project", title: "Grow Green Event Photos", category: "Evidence", date: "Project Event", tag: "Evidence", preview: "Photo evidence from the Grow Green event.", description: "Photos show the plants, photo booth, participants, and project team.", whatILearned: ["Photo evidence strengthens reflection."], activity: "Collected event photos.", negativePoint: "Captions should be recorded during events.", improvementPlan: "Organize evidence immediately.", skills: ["Evidence Collection", "Presentation"], image: assetUrl("/assets/growgreen/ps3.jpeg") },
    { id: "growgreen-plant-collection", week: "Special Project", title: "Plant Collection Photo", category: "Evidence", date: "Project Event", tag: "Evidence", preview: "Visual evidence of the plant collection prepared for adoption.", description: "The plant collection photo records the variety and presentation of plants prepared for the event.", whatILearned: ["Preparation evidence helps explain the scale of an event."], activity: "Photographed the plant collection before adoption.", negativePoint: "More individual plant labels would improve the evidence.", improvementPlan: "Label plant varieties clearly in future events.", skills: ["Organization", "Evidence Collection"], image: assetUrl("/assets/growgreen/ps1.jpeg") }
  ],
  weaknesses: [{ id: "growgreen-challenge", week: "Special Project", title: "Coordinating Four Groups", category: "Weakness", date: "Project Event", tag: "Need Improvement", preview: "Coordinating four groups was challenging.", description: "The larger combined team required clear communication and responsibility sharing.", whatILearned: ["Clear role division matters."], activity: "Cross-group event coordination.", negativePoint: "Communication could have been more structured.", improvementPlan: "Use role lists, timelines, and short progress meetings.", skills: ["Coordination", "Leadership"], image: "" }],
  improvements: [{ id: "growgreen-plan", week: "Special Project", title: "Improve Event Coordination", category: "Improvement", date: "Project Event", tag: "Action Plan", preview: "Improve role division and event coordination in future projects.", description: "Future events can be improved through clearer roles and task ownership.", whatILearned: ["Good planning reduces confusion."], activity: "Post-event reflection.", negativePoint: "Some responsibilities overlapped.", improvementPlan: "Assign clear owners and deadlines.", skills: ["Planning", "Problem-Solving"], image: "" }],
  "completed-reflections": [{ id: "growgreen-reflection", week: "Special Project", title: "Grow Green Final Reflection", category: "Reflection", date: "Project Event", tag: "Reflection", preview: "A memorable collaboration that improved my teamwork and communication.", description: "Grow Green helped me develop teamwork, event management, and communication skills.", whatILearned: ["Simple green actions can create participation."], activity: "Completed project reflection.", negativePoint: "Large-team coordination remains an improvement area.", improvementPlan: "Apply structured collaboration in future projects.", skills: ["Teamwork", "Communication", "Event Management"], image: assetUrl("/assets/growgreen/p7.jpeg") }]
};

const weekThreeCards = {
  "learning-notes": [
    { id: "week3-cv-learning", week: "Week 3", title: "Week 3 – Crafting an Effective CV", category: "Learning", date: "Add date here", tag: "Learning", preview: "I learned how to structure, format, and tailor a professional CV.", description: "This lesson explained how a professional CV and tailored cover letter create a positive first impression.", whatILearned: ["A CV should be clear, concise, accurate, and tailored.", "A cover letter connects my background to the employer’s needs."], activity: "Reviewed CV and cover-letter structure.", negativePoint: "Selecting only the most relevant information was challenging.", improvementPlan: "Regularly update and tailor my documents.", skills: ["CV writing", "Self-presentation", "Proofreading"], image: assetUrl("/assets/week3/photo1.jpg") }
  ],
  "activities-completed": [
    { id: "week3-cv-components", week: "Week 3", title: "Week 3 – CV Components Activity", category: "Activity", date: "Add date here", tag: "Activity", preview: "Matched CV sections with their correct purpose.", description: "The activity helped me identify the role of each important CV section.", whatILearned: ["Each CV section has a clear professional purpose."], activity: "Matched CV components and purposes.", negativePoint: "Some sections appeared similar at first.", improvementPlan: "Review professional CV examples.", skills: ["CV writing", "Attention to detail"], image: assetUrl("/assets/week3/photo2.jpg") },
    { id: "week3-cover-letter", week: "Week 3", title: "Week 3 – Cover Letter Exercise", category: "Activity", date: "Add date here", tag: "Activity", preview: "Practiced understanding the structure and paragraph functions of a cover letter.", description: "I practiced identifying how each cover-letter paragraph supports the application.", whatILearned: ["Cover letters must be individualized for each role."], activity: "Analyzed and practiced cover-letter structure.", negativePoint: "Connecting my experience to employer needs requires practice.", improvementPlan: "Research employers before writing.", skills: ["Cover letter writing", "Written communication"], image: assetUrl("/assets/week3/photo3.jpg") }
  ],
  "evidence-photos": [
    { id: "week3-documents", week: "Week 3", title: "Week 3 – My CV and Cover Letter", category: "Evidence", date: "Add date here", tag: "Evidence", preview: "Added my updated CV and cover letter as portfolio evidence.", description: "My updated CV and cover letter demonstrate my job application preparation.", whatILearned: ["Professional documents improve through review and feedback."], activity: "Updated CV and prepared cover letter.", negativePoint: "Documents need regular updates.", improvementPlan: "Review documents before every application.", skills: ["Professional formatting", "Proofreading"], image: assetUrl("/assets/week3/photo4.jpg") }
  ],
  weaknesses: [
    { id: "week3-tailoring", week: "Week 3", title: "Week 3 – Tailoring CV for Job Role", category: "Weakness", date: "Add date here", tag: "Need Improvement", preview: "I need to improve selecting the most relevant details for each job application.", description: "Tailoring a CV requires careful reading of job descriptions and selection of relevant details.", whatILearned: ["Not every detail belongs in every application."], activity: "Reflected on CV tailoring.", negativePoint: "Selecting the most relevant content is challenging.", improvementPlan: "Compare each CV with the job description.", skills: ["Research", "Attention to detail"], image: "" }
  ],
  improvements: [
    { id: "week3-improvement", week: "Week 3", title: "Week 3 – Improve Job Application Documents", category: "Improvement", date: "Add date here", tag: "Action Plan", preview: "I will update, proofread, and tailor my CV and cover letter for each opportunity.", description: "My action plan focuses on regular updates, proofreading, clear formatting, and tailoring.", whatILearned: ["Preparation improves application confidence."], activity: "Created job-document improvement plan.", negativePoint: "Rushing can create avoidable errors.", improvementPlan: "Use a checklist and request feedback.", skills: ["Career planning", "Proofreading"], image: "" }
  ],
  "completed-reflections": [
    { id: "week3-reflection", week: "Week 3", title: "Week 3 Reflection", category: "Reflection", date: "Add date here", tag: "Reflection", preview: "This week helped me understand how to present myself professionally to employers.", description: "Week 3 improved my confidence in preparing professional job application documents.", whatILearned: ["A CV and cover letter represent me before an interview."], activity: "Completed Week 3 reflection.", negativePoint: "I need more practice tailoring documents.", improvementPlan: "Update and review documents regularly.", skills: ["Self-presentation", "Professional communication"], image: assetUrl("/assets/week3/photo4.jpg") }
  ]
};

const portfolioManagementCards = {
  "learning-notes": [
    { id: "portfolio-management-learning", week: "Week 4", title: "Portfolio Management", category: "Learning", date: "Add date here", tag: "Learning", preview: "I learned how portfolios support personal branding, professional growth, and evidence-based learning.", description: "Portfolio Management helped me understand how a structured portfolio presents learning, achievements, evidence, reflection, and professional growth.", whatILearned: ["A portfolio is more than a collection of documents.", "Portfolios support personal branding and career development."], activity: "Reviewed portfolio purposes and uses.", negativePoint: "I initially thought portfolios were only document collections.", improvementPlan: "Add meaningful context and reflection to every evidence item.", skills: ["Portfolio organisation", "Personal branding", "Reflection writing"], image: assetUrl("/assets/portfolio-management/photo1.jpg") }
  ],
  "activities-completed": [
    { id: "portfolio-types-review", week: "Week 4", title: "Portfolio Types Review", category: "Activity", date: "Add date here", tag: "Activity", preview: "Studied personal, career/dossier, employment, and assessment portfolios.", description: "I reviewed the purposes and contents of different portfolio types.", whatILearned: ["Different portfolios serve different audiences and purposes."], activity: "Reviewed personal, career/dossier, employment, and assessment portfolios.", negativePoint: "Some portfolio types appeared similar at first.", improvementPlan: "Compare their audiences, purposes, and evidence.", skills: ["Portfolio planning", "Self-assessment"], image: assetUrl("/assets/portfolio-management/photo2.jpg") },
    { id: "assessment-portfolio-planning", week: "Week 4", title: "Assessment Portfolio Planning", category: "Activity", date: "Add date here", tag: "Activity", preview: "Learned how to define purpose, identify audience, collect evidence, and organise portfolio sections.", description: "I planned how an assessment portfolio should be organised with a clear purpose, audience, format, evidence, sections, and reflections.", whatILearned: ["Assessment portfolios should show progress and growth.", "Evidence needs clear context and reflection."], activity: "Planned the structure and evidence for an assessment portfolio.", negativePoint: "Organising evidence logically requires careful planning.", improvementPlan: "Use clear sections, captions, reflections, and a table of contents.", skills: ["Portfolio organisation", "Evidence collection", "Reflection writing"], image: assetUrl("/assets/portfolio-management/photo3.jpg") }
  ],
  "evidence-photos": [
    { id: "portfolio-management-evidence", week: "Week 4", title: "Portfolio Management Evidence", category: "Evidence", date: "Add date here", tag: "Evidence", preview: "Added lecture slides, portfolio planning notes, digital portfolio notes, and reflection evidence.", description: "This evidence demonstrates my understanding of portfolio purpose, structure, digital platforms, privacy, backup, and reflection.", whatILearned: ["Evidence needs clear context and reflection."], activity: "Collected portfolio planning, digital portfolio, and lecture evidence.", negativePoint: "Evidence can lose meaning without explanation.", improvementPlan: "Add clear captions, context, and reflections.", skills: ["Evidence collection", "Documentation skills"], image: assetUrl("/assets/portfolio-management/photo3.jpg") }
  ],
  weaknesses: [
    { id: "portfolio-explaining-evidence", week: "Week 4", title: "Explaining Evidence Clearly", category: "Weakness", date: "Add date here", tag: "Need Improvement", preview: "I need to improve how I explain the purpose and value of each portfolio item.", description: "Each evidence item should clearly explain why it is included and what it demonstrates.", whatILearned: ["Evidence alone does not fully explain learning."], activity: "Reflected on evidence presentation.", negativePoint: "My evidence explanations need more depth.", improvementPlan: "Write meaningful context and reflection for every item.", skills: ["Reflection writing", "Attention to detail"], image: "" }
  ],
  improvements: [
    { id: "portfolio-organisation-plan", week: "Week 4", title: "Improve Portfolio Organisation", category: "Improvement", date: "Add date here", tag: "Action Plan", preview: "I will update my portfolio regularly and organise evidence with reflections.", description: "My action plan is to maintain a clear, current, professional, and reflective portfolio.", whatILearned: ["Portfolios require continuous improvement."], activity: "Created a portfolio improvement plan.", negativePoint: "Outdated evidence reduces portfolio value.", improvementPlan: "Review, update, organise, and request feedback regularly.", skills: ["Goal setting", "Continuous improvement"], image: "" }
  ],
  "completed-reflections": [
    { id: "portfolio-management-reflection", week: "Week 4", title: "Portfolio Management Reflection", category: "Reflection", date: "Add date here", tag: "Reflection", preview: "This topic helped me understand how to present my learning journey professionally.", description: "The session helped me understand that my website can act as an interactive professional portfolio.", whatILearned: ["A portfolio demonstrates growth, skills, evidence, and reflection."], activity: "Completed Portfolio Management reflection.", negativePoint: "I need to explain evidence more clearly.", improvementPlan: "Maintain my digital portfolio as a continuous professional record.", skills: ["Professional presentation", "Digital portfolio planning"], image: assetUrl("/assets/portfolio-management/photo4.jpg") }
  ]
};

const interviewSkillsCards = {
  "learning-notes": [
    { id: "interview-skills-learning", week: "Week 6", title: "Interview Skills", category: "Learning", date: "Add date here", tag: "Learning", preview: "I learned how to prepare, communicate, and present myself confidently in job interviews.", description: "The session developed my understanding of preparation, communication, body language, active listening, and professional behaviour.", whatILearned: ["Interview success depends on preparation and communication.", "Verbal and non-verbal behaviours create a professional impression."], activity: "Reviewed interview strategies and communication techniques.", negativePoint: "I initially felt nervous answering formal questions.", improvementPlan: "Practise questions, STAR answers, and body language.", skills: ["Interview confidence", "Communication", "Self-presentation"], image: assetUrl("/assets/interview-skills/photo1.jpg") }
  ],
  "activities-completed": [
    { id: "interview-star-practice", week: "Week 6", title: "STAR Method Practice", category: "Activity", date: "Add date here", tag: "Activity", preview: "Practised structuring interview answers using Situation, Task, Action, and Result.", description: "STAR practice helped me answer behavioural questions with clear and specific examples.", whatILearned: ["Structured examples make answers clearer."], activity: "Practised STAR responses.", negativePoint: "Selecting strong examples requires preparation.", improvementPlan: "Prepare several STAR examples before interviews.", skills: ["STAR method", "Critical thinking"], image: assetUrl("/assets/interview-skills/photo2.jpg") },
    { id: "interview-mock-practice", week: "Week 6", title: "Mock Interview Practice", category: "Activity", date: "Add date here", tag: "Activity", preview: "Practised interview behaviour, body language, and professional responses.", description: "Mock interview practice helped me evaluate confidence, grooming, listening, eye contact, and answers.", whatILearned: ["Practice reduces nervousness and reveals improvement areas."], activity: "Completed mock interview practice.", negativePoint: "Nervousness affected some responses.", improvementPlan: "Repeat mock interviews and request feedback.", skills: ["Body language", "Active listening", "Confidence"], image: assetUrl("/assets/interview-skills/photo3.jpg") }
  ],
  "evidence-photos": [
    { id: "interview-skills-evidence", week: "Week 6", title: "Interview Skills Evidence", category: "Evidence", date: "Add date here", tag: "Evidence", preview: "Added lecture notes, interview questions, mock interview evaluation, and reflection evidence.", description: "This evidence documents my interview preparation and mock interview learning.", whatILearned: ["Evaluation evidence helps identify strengths and weaknesses."], activity: "Collected interview worksheets and evaluation evidence.", negativePoint: "Evidence should include clear reflection.", improvementPlan: "Add reflective notes to mock interview evidence.", skills: ["Evidence collection", "Reflection writing"], image: assetUrl("/assets/interview-skills/photo4.jpg") }
  ],
  weaknesses: [
    { id: "interview-nervousness", week: "Week 6", title: "Interview Nervousness", category: "Weakness", date: "Add date here", tag: "Need Improvement", preview: "I need to improve my confidence and reduce nervousness during formal interviews.", description: "Nervousness can affect clear answers, body language, and confidence.", whatILearned: ["Preparation and practice can reduce interview anxiety."], activity: "Reflected on mock interview performance.", negativePoint: "I sometimes give short or general answers when nervous.", improvementPlan: "Practise structured answers and mock interviews regularly.", skills: ["Stress management", "Confidence"], image: "" }
  ],
  improvements: [
    { id: "interview-confidence-plan", week: "Week 6", title: "Improve Interview Confidence", category: "Improvement", date: "Add date here", tag: "Action Plan", preview: "I will practise common questions, use the STAR method, and improve body language.", description: "My action plan focuses on preparation, company research, STAR examples, thoughtful questions, and professional body language.", whatILearned: ["Confidence improves through preparation and repetition."], activity: "Created an interview improvement plan.", negativePoint: "Formal interviews currently create nervousness.", improvementPlan: "Practise regularly and request feedback.", skills: ["Interview confidence", "Company research", "Body language"], image: "" }
  ],
  "completed-reflections": [
    { id: "interview-skills-reflection", week: "Week 6", title: "Interview Skills Reflection", category: "Reflection", date: "Add date here", tag: "Reflection", preview: "This topic helped me understand how to prepare and communicate professionally in interviews.", description: "Interview Skills improved my understanding of preparation, confidence, communication, and professional behaviour.", whatILearned: ["Interviews assess more than correct answers."], activity: "Completed Interview Skills reflection.", negativePoint: "I need more practice using specific examples.", improvementPlan: "Use STAR and practise mock interviews.", skills: ["Professional communication", "Reflection writing"], image: assetUrl("/assets/interview-skills/photo4.jpg") }
  ]
};

// Edit the Week 5 Professional Responsibilities and Code of Ethics board cards here.
const codeOfEthicsCards = {
  "learning-notes": [
    { id: "code-of-ethics-learning", week: "Week 5", title: "Professional Responsibilities and Code of Ethics", category: "Learning", date: "Add date here", tag: "Learning", preview: "I learned how ethics and professional responsibility guide computing professionals.", description: "This topic explained professional responsibilities, ethical conduct, and the importance of protecting clients, employers, colleagues, users, and society.", whatILearned: ["Computing professionals must act responsibly and avoid harm.", "Professional codes guide ethical behaviour and decision-making."], activity: "Reviewed professionalism, ethics, responsibilities, and professional codes.", negativePoint: "I initially viewed ethics mainly as general good behaviour.", improvementPlan: "Consider stakeholders, consequences, responsibilities, and public safety before technical decisions.", skills: ["Ethical awareness", "Professional responsibility", "Integrity"], image: assetUrl("/assets/code-of-ethics/photo1.jpg") }
  ],
  "activities-completed": [
    { id: "ethics-professionalism-discussion", week: "Week 5", title: "Ethics and Professionalism Discussion", category: "Activity", date: "Add date here", tag: "Activity", preview: "Discussed profession, professionalism, ethics, and code of ethics.", description: "The discussion helped me understand how professional standards, responsibility, accountability, and ethical behaviour are connected.", whatILearned: ["Professionalism includes quality, accountability, and ethical conduct."], activity: "Discussed profession, professional behaviour, ethics, and codes of ethics.", negativePoint: "Some professional and ethical concepts appeared similar at first.", improvementPlan: "Use practical workplace examples to distinguish each concept.", skills: ["Professional behaviour", "Ethical awareness", "Communication"], image: assetUrl("/assets/code-of-ethics/photo2.jpg") },
    { id: "ethical-dilemma-reflection", week: "Week 5", title: "Ethical Dilemma Reflection", category: "Activity", date: "Add date here", tag: "Activity", preview: "Reflected on computing issues such as privacy breaches, algorithm bias, intellectual property misuse, and untested software.", description: "I considered how computing decisions can affect users, organisations, privacy, safety, and society.", whatILearned: ["Ethical decisions require consideration of different stakeholders and consequences."], activity: "Reflected on realistic computing ethics scenarios.", negativePoint: "I need to analyse dilemmas beyond only their technical aspects.", improvementPlan: "Consider alternatives, legal duties, professional codes, and public safety.", skills: ["Critical thinking", "Decision-making", "Privacy awareness"], image: assetUrl("/assets/code-of-ethics/photo4.jpg") }
  ],
  "evidence-photos": [
    { id: "code-of-ethics-evidence", week: "Week 5", title: "Code of Ethics Evidence", category: "Evidence", date: "Add date here", tag: "Evidence", preview: "Added lecture notes, ethical responsibility notes, professional code notes, and reflection evidence.", description: "This evidence documents my learning about CSSL, IEEE, ACM, professional responsibilities, and ethical decision-making.", whatILearned: ["Professional codes provide practical ethical guidance."], activity: "Collected lecture notes, code summaries, and reflection evidence.", negativePoint: "Evidence needs clear links to professional practice.", improvementPlan: "Add context explaining how each code applies to computing work.", skills: ["Evidence collection", "Ethical awareness", "Reflection writing"], image: assetUrl("/assets/code-of-ethics/photo3.jpg") }
  ],
  weaknesses: [
    { id: "understanding-ethical-dilemmas", week: "Week 5", title: "Understanding Ethical Dilemmas", category: "Weakness", date: "Add date here", tag: "Need Improvement", preview: "I need to improve analysing ethical problems from different stakeholder perspectives.", description: "Ethical computing problems can affect users, organisations, public safety, privacy, and society in different ways.", whatILearned: ["Technical correctness alone does not guarantee an ethical decision."], activity: "Reflected on ethical dilemma analysis.", negativePoint: "I need to consider more stakeholder perspectives.", improvementPlan: "Evaluate stakeholders, consequences, alternatives, legal requirements, and professional codes.", skills: ["Critical thinking", "Ethical decision-making"], image: "" }
  ],
  improvements: [
    { id: "improve-ethical-decision-making", week: "Week 5", title: "Improve Ethical Decision-Making", category: "Improvement", date: "Add date here", tag: "Action Plan", preview: "I will consider stakeholders, consequences, responsibilities, alternatives, and public safety before making decisions.", description: "My action plan is to apply professional codes and ethical reasoning before making technical decisions.", whatILearned: ["Responsible decisions require reflection and awareness of impact."], activity: "Created an ethical decision-making improvement plan.", negativePoint: "Ethical impact can be overlooked when focusing only on technical work.", improvementPlan: "Protect data, respect confidentiality, avoid harm, and consult professional guidance.", skills: ["Accountability", "Decision-making", "Public safety awareness"], image: "" }
  ],
  "completed-reflections": [
    { id: "code-of-ethics-reflection", week: "Week 5", title: "Code of Ethics Reflection", category: "Reflection", date: "Add date here", tag: "Reflection", preview: "This topic helped me understand my responsibility as a future computing professional.", description: "The session showed me that technical knowledge must be supported by integrity, accountability, confidentiality, fairness, and responsibility.", whatILearned: ["Computing decisions can have significant effects on people and society."], activity: "Completed a personal professional ethics reflection.", negativePoint: "I need more practice analysing complex ethical situations.", improvementPlan: "Use professional codes and stakeholder analysis in future decisions.", skills: ["Professional responsibility", "Integrity", "Social responsibility"], image: assetUrl("/assets/code-of-ethics/photo4.jpg") }
  ]
};

// Edit the Week 9 Art of Negotiation board cards here.
const negotiationCards = {
  "learning-notes": [
    { id: "negotiation-learning", week: "Week 9", title: "The Art of Negotiation", category: "Learning", date: "Add date here", tag: "Learning", preview: "I learned how preparation, BATNA, communication, and strategy help create successful negotiations.", description: "This topic explained how preparation, interests, BATNA, communication, and relationship awareness support mutually acceptable agreements.", whatILearned: ["Negotiation is about balanced agreements, not only winning.", "Preparation and BATNA improve confidence and bargaining power."], activity: "Reviewed negotiation principles, process, strategies, and communication.", negativePoint: "I initially thought negotiation mainly meant convincing the other person.", improvementPlan: "Prepare goals, identify BATNA, understand interests, and focus on win-win outcomes.", skills: ["Negotiation skills", "Communication", "Strategic thinking"], image: assetUrl("/assets/negotiation/photo1.jpg") }
  ],
  "activities-completed": [
    { id: "negotiation-batna-discussion", week: "Week 9", title: "BATNA Discussion", category: "Activity", date: "Add date here", tag: "Activity", preview: "Learned how the Best Alternative to a Negotiated Agreement increases confidence and bargaining power.", description: "The discussion helped me understand how a clear fallback option supports negotiation decisions and establishes a walk-away threshold.", whatILearned: ["A strong BATNA provides confidence and bargaining power."], activity: "Identified and discussed possible BATNA options.", negativePoint: "Choosing the strongest realistic alternative requires careful evaluation.", improvementPlan: "List, evaluate, and reassess alternatives before negotiating.", skills: ["Strategic thinking", "Decision-making", "Planning"], image: assetUrl("/assets/negotiation/photo2.jpg") },
    { id: "negotiation-role-play", week: "Week 9", title: "Negotiation Role Play", category: "Activity", date: "Add date here", tag: "Activity", preview: "Practised negotiation using BATNA, interests, active listening, questioning, and strategy.", description: "The role-play provided practical experience applying negotiation preparation, communication techniques, interests, and strategy.", whatILearned: ["Staying calm and listening carefully improves negotiation discussions."], activity: "Participated in or reflected on a group negotiation role-play.", negativePoint: "Responding calmly during difficult discussion requires more practice.", improvementPlan: "Practise active listening, strategic empathy, and confident responses.", skills: ["Active listening", "Effective questioning", "Confidence"], image: assetUrl("/assets/negotiation/photo3.jpg") }
  ],
  "evidence-photos": [
    { id: "negotiation-evidence", week: "Week 9", title: "Negotiation Skills Evidence", category: "Evidence", date: "Add date here", tag: "Evidence", preview: "Added lecture slides, BATNA notes, role-play activity notes, and reflection evidence.", description: "This evidence records my learning about negotiation principles, BATNA, strategies, communication, role-play, and reflection.", whatILearned: ["Role-play evidence demonstrates practical negotiation learning."], activity: "Collected negotiation notes, role-play evidence, and reflections.", negativePoint: "Practical evidence needs clear explanation and reflection.", improvementPlan: "Add context showing how each item demonstrates negotiation skills.", skills: ["Evidence collection", "Reflection", "Negotiation skills"], image: assetUrl("/assets/negotiation/photo4.jpg") }
  ],
  weaknesses: [
    { id: "negotiation-staying-calm", week: "Week 9", title: "Staying Calm in Negotiation", category: "Weakness", date: "Add date here", tag: "Need Improvement", preview: "I need to improve my confidence and ability to respond calmly during difficult discussions.", description: "Emotional reactions can affect listening, communication, relationships, and decision quality during negotiation.", whatILearned: ["Calm communication supports fair and professional outcomes."], activity: "Reflected on difficult negotiation discussions.", negativePoint: "I need more confidence when responding under pressure.", improvementPlan: "Prepare carefully, pause before responding, and practise calm communication.", skills: ["Confidence", "Conflict resolution", "Self-management"], image: "" }
  ],
  improvements: [
    { id: "negotiation-preparation-plan", week: "Week 9", title: "Improve Negotiation Preparation", category: "Improvement", date: "Add date here", tag: "Action Plan", preview: "I will identify BATNA, prepare goals, understand interests, and practise active listening.", description: "My action plan focuses on preparation, alternatives, interests, communication, emotional control, and win-win outcomes.", whatILearned: ["Successful negotiation begins before the discussion starts."], activity: "Created a negotiation improvement plan.", negativePoint: "Insufficient preparation can weaken confidence and decisions.", improvementPlan: "Research, identify BATNA, plan questions, and reflect after each negotiation.", skills: ["Planning", "Active listening", "Relationship building"], image: "" }
  ],
  "completed-reflections": [
    { id: "negotiation-reflection", week: "Week 9", title: "Negotiation Reflection", category: "Reflection", date: "Add date here", tag: "Reflection", preview: "This topic helped me understand how to create win-win outcomes and maintain positive relationships.", description: "The session helped me understand negotiation as a professional process based on preparation, empathy, communication, and balanced solutions.", whatILearned: ["Negotiation is about fair agreements and positive relationships."], activity: "Completed The Art of Negotiation reflection.", negativePoint: "I need more practice staying calm and confident.", improvementPlan: "Apply BATNA, active listening, and strategic empathy in future discussions.", skills: ["Negotiation", "Problem-solving", "Conflict resolution"], image: assetUrl("/assets/negotiation/photo4.jpg") }
  ]
};

// Edit the Week 10 Grooming and Etiquette board cards here.
const groomingEtiquetteCards = {
  "learning-notes": [
    { id: "grooming-etiquette-learning", week: "Week 10", title: "Grooming and Etiquette", category: "Learning", date: "Add date here", tag: "Learning", preview: "I learned how grooming and etiquette support professionalism, respect, and first impressions.", description: "This topic explained how appearance, hygiene, behaviour, communication, punctuality, body language, and digital etiquette influence professional identity.", whatILearned: ["Grooming is maintenance and readiness, not beauty.", "Etiquette is about making others feel respected and comfortable."], activity: "Reviewed professional grooming, first impressions, personal branding, and etiquette.", negativePoint: "I initially viewed grooming mainly as dressing nicely.", improvementPlan: "Pay closer attention to readiness, behaviour, punctuality, and professional communication.", skills: ["Professional grooming", "Etiquette awareness", "Personal branding"], image: assetUrl("/assets/grooming-etiquette/photo1.jpg") }
  ],
  "activities-completed": [
    { id: "personal-grooming-checklist", week: "Week 10", title: "Personal Grooming Checklist", category: "Activity", date: "Add date here", tag: "Activity", preview: "Learned daily hygiene, oral care, hair care, nail care, dress code, and fragrance etiquette.", description: "The checklist helped me understand the small grooming habits that create a neat and professional appearance.", whatILearned: ["Professional grooming depends on cleanliness, neatness, appropriateness, and attention to detail."], activity: "Reviewed daily hygiene and professional grooming habits.", negativePoint: "Small preparation details can be overlooked.", improvementPlan: "Prepare clothing, documents, and grooming needs before formal events.", skills: ["Professional appearance", "Attention to detail", "Self-presentation"], image: assetUrl("/assets/grooming-etiquette/photo3.jpg") },
    { id: "social-etiquette-practice", week: "Week 10", title: "Social Etiquette Practice", category: "Activity", date: "Add date here", tag: "Activity", preview: "Practised professional greetings, listening etiquette, diversity respect, and boundary awareness.", description: "The activity developed my awareness of respectful greetings, introductions, listening, diversity, personal space, and digital boundaries.", whatILearned: ["Respectful behaviour makes professional interactions more comfortable."], activity: "Practised and discussed social etiquette behaviours.", negativePoint: "Greeting style, posture, and listening require consistent awareness.", improvementPlan: "Practise polite greetings, active listening, and respect for personal boundaries.", skills: ["Listening skills", "Respectful behaviour", "Diversity awareness"], image: assetUrl("/assets/grooming-etiquette/photo4.jpg") }
  ],
  "evidence-photos": [
    { id: "grooming-etiquette-evidence", week: "Week 10", title: "Grooming and Etiquette Evidence", category: "Evidence", date: "Add date here", tag: "Evidence", preview: "Added lecture slides, grooming notes, dress code notes, etiquette notes, and reflection evidence.", description: "This evidence records my learning about grooming habits, first impressions, personal branding, social etiquette, diversity, boundaries, and digital professionalism.", whatILearned: ["Evidence supports reflection on professional presentation and behaviour."], activity: "Collected grooming, etiquette, and reflection evidence.", negativePoint: "Evidence should clearly connect habits with professional impact.", improvementPlan: "Add captions and reflections explaining each evidence item.", skills: ["Evidence collection", "Reflection", "Professional presentation"], image: assetUrl("/assets/grooming-etiquette/photo2.jpg") }
  ],
  weaknesses: [
    { id: "grooming-small-details", week: "Week 10", title: "Paying Attention to Small Details", category: "Weakness", date: "Add date here", tag: "Need Improvement", preview: "I need to improve punctuality, posture, greeting style, neatness, and professional digital communication.", description: "Small repeated habits strongly influence first impressions and professional identity.", whatILearned: ["Professionalism is communicated through consistent details."], activity: "Reflected on personal presentation habits.", negativePoint: "I need to be more consistent with small professional details.", improvementPlan: "Use preparation checklists and reflect on communication and presentation habits.", skills: ["Punctuality", "Attention to detail", "Digital professionalism"], image: "" }
  ],
  improvements: [
    { id: "improve-professional-presentation", week: "Week 10", title: "Improve Professional Presentation", category: "Improvement", date: "Add date here", tag: "Action Plan", preview: "I will prepare before formal events, dress appropriately, communicate respectfully, and maintain positive habits.", description: "My action plan focuses on preparation, hygiene, neatness, punctuality, respectful communication, listening, boundaries, and consistency.", whatILearned: ["A professional personal brand develops through consistent habits."], activity: "Created a professional presentation improvement plan.", negativePoint: "Preparation can become rushed without advance planning.", improvementPlan: "Prepare outfits and documents early, arrive on time, and communicate respectfully offline and online.", skills: ["Personal branding", "Confidence", "Professional appearance"], image: "" }
  ],
  "completed-reflections": [
    { id: "grooming-etiquette-reflection", week: "Week 10", title: "Grooming and Etiquette Reflection", category: "Reflection", date: "Add date here", tag: "Reflection", preview: "This topic helped me understand that professionalism is shown through appearance, behaviour, respect, and readiness.", description: "The session increased my awareness of how repeated grooming, etiquette, communication, and digital habits shape my professional image.", whatILearned: ["Professionalism is shown through both appearance and behaviour."], activity: "Completed Grooming and Etiquette reflection.", negativePoint: "I need greater consistency with small professional habits.", improvementPlan: "Remain neat, respectful, prepared, dependable, and professional in physical and digital spaces.", skills: ["Reflection", "Professional behaviour", "Self-presentation"], image: assetUrl("/assets/grooming-etiquette/photo4.jpg") }
  ]
};

// Edit the Week 7 Meetings and Minutes Writing board cards here.
const meetingsMinutesCards = {
  "learning-notes": [
    {
      id: "meetings-minutes-learning",
      week: "Week 7",
      title: "Meetings and Minutes Writing",
      category: "Learning",
      date: "Add date here",
      tag: "Learning",
      preview: "I learned how meetings are planned, conducted, documented, and followed up professionally.",
      description: "This topic explained meeting types, planning, key documents, productive participation, and effective minutes writing.",
      whatILearned: ["Meetings need clear purpose, preparation, structure, and participation.", "Minutes are official records of decisions and assigned actions."],
      activity: "Reviewed meeting types, planning, documents, participation, and minutes.",
      negativePoint: "I need to improve speaking confidence and concise minutes writing.",
      improvementPlan: "Prepare before meetings, listen actively, speak clearly, and record decisions accurately.",
      skills: ["Meeting communication", "Minutes writing", "Planning"],
      image: assetUrl("/assets/meetings-minutes/photo1.jpg")
    }
  ],
  "activities-completed": [
    {
      id: "meeting-planning-checklist",
      week: "Week 7",
      title: "Meeting Planning Checklist",
      category: "Activity",
      date: "Add date here",
      tag: "Activity",
      preview: "Practised identifying purpose, attendees, date, time, place, equipment, documents, and possible problems.",
      description: "The checklist helped me understand how clear preparation supports focused and productive meetings.",
      whatILearned: ["Good meetings begin with a clear purpose and careful preparation."],
      activity: "Completed a meeting planning checklist.",
      negativePoint: "It is easy to overlook equipment, documents, or possible problems.",
      improvementPlan: "Use a structured checklist before organising meetings.",
      skills: ["Planning", "Organisation", "Time management"],
      image: assetUrl("/assets/meetings-minutes/photo2.jpg")
    },
    {
      id: "rehabilitation-centre-meeting",
      week: "Week 7",
      title: "Rehabilitation Centre Meeting Activity",
      category: "Activity",
      date: "Add date here",
      tag: "Activity",
      preview: "Practised a meeting scenario to discuss improvements and elect committee roles.",
      description: "The role-play helped me experience meeting roles, participation, decision-making, and responsibility sharing.",
      whatILearned: ["Clear roles and respectful participation help meetings reach useful decisions."],
      activity: "Participated in or reflected on the rehabilitation centre meeting scenario.",
      negativePoint: "Speaking confidently and keeping discussion focused requires practice.",
      improvementPlan: "Prepare discussion points and use productive meeting language.",
      skills: ["Leadership", "Teamwork", "Decision-making"],
      image: assetUrl("/assets/meetings-minutes/photo4.jpg")
    }
  ],
  "evidence-photos": [
    {
      id: "meetings-minutes-evidence",
      week: "Week 7",
      title: "Meetings and Minutes Evidence",
      category: "Evidence",
      date: "Add date here",
      tag: "Evidence",
      preview: "Added meeting types notes, planning checklist, document table, minutes writing notes, and reflection evidence.",
      description: "This evidence demonstrates my learning about meeting preparation, documentation, participation, and minutes writing.",
      whatILearned: ["Meeting evidence should record both preparation and outcomes."],
      activity: "Collected meeting notes, planning documents, activity evidence, and reflection.",
      negativePoint: "Evidence needs clear labels and factual context.",
      improvementPlan: "Organise meeting evidence with dates, captions, decisions, and actions.",
      skills: ["Evidence collection", "Formal writing", "Note-taking"],
      image: assetUrl("/assets/meetings-minutes/photo3.jpg")
    }
  ],
  weaknesses: [
    {
      id: "writing-concise-minutes",
      week: "Week 7",
      title: "Writing Concise Minutes",
      category: "Weakness",
      date: "Add date here",
      tag: "Need Improvement",
      preview: "I need to improve writing clear, neutral, and concise meeting minutes.",
      description: "Minutes must record important facts, decisions, owners, and deadlines without unnecessary detail or personal opinion.",
      whatILearned: ["Effective minutes require neutrality, accuracy, and careful selection of information."],
      activity: "Reflected on minutes writing practice.",
      negativePoint: "I need more practice deciding which discussion details should be recorded.",
      improvementPlan: "Focus on decisions, actions, responsible persons, and deadlines.",
      skills: ["Minutes writing", "Formal writing", "Attention to detail"],
      image: ""
    }
  ],
  improvements: [
    {
      id: "improve-meeting-participation",
      week: "Week 7",
      title: "Improve Meeting Participation",
      category: "Improvement",
      date: "Add date here",
      tag: "Action Plan",
      preview: "I will prepare with the agenda, listen actively, speak clearly, and record decisions accurately.",
      description: "My action plan focuses on preparation, confident participation, active listening, respectful language, and accurate notes.",
      whatILearned: ["Productive participation improves both meeting quality and confidence."],
      activity: "Created a meeting participation improvement plan.",
      negativePoint: "Speaking without preparation can reduce clarity and confidence.",
      improvementPlan: "Read documents beforehand, prepare points, listen carefully, and take structured notes.",
      skills: ["Active listening", "Professional speaking", "Confidence"],
      image: ""
    }
  ],
  "completed-reflections": [
    {
      id: "meetings-minutes-reflection",
      week: "Week 7",
      title: "Meetings and Minutes Reflection",
      category: "Reflection",
      date: "Add date here",
      tag: "Reflection",
      preview: "This topic helped me understand how professional meetings support teamwork and decision-making.",
      description: "The session developed my understanding of structured meetings, official minutes, roles, preparation, and productive participation.",
      whatILearned: ["Meetings help teams align, decide, assign tasks, and remain organised."],
      activity: "Completed Meetings and Minutes Writing reflection.",
      negativePoint: "I need greater confidence and more concise minutes writing.",
      improvementPlan: "Continue practising meeting participation and accurate minutes.",
      skills: ["Reflection", "Meeting communication", "Collaboration"],
      image: assetUrl("/assets/meetings-minutes/photo4.jpg")
    }
  ]
};

// Edit the Week 8 Telephone Etiquette board cards here.
const telephoneEtiquetteCards = {
  "learning-notes": [
    {
      id: "telephone-etiquette-learning",
      week: "Week 8",
      title: "7 Steps to Perfect Telephone Etiquette",
      category: "Learning",
      date: "Add date here",
      tag: "Learning",
      preview: "I learned how to answer, transfer, hold, message, and close professional phone calls.",
      description: "This topic explained how professional tone, listening, call handling, message taking, confidentiality, and polite language create a positive impression.",
      whatILearned: ["Answer calls promptly and professionally.", "Ask permission before placing callers on hold.", "Take complete and accurate messages."],
      activity: "Reviewed the seven steps of professional telephone etiquette.",
      negativePoint: "I need to improve confidence and fluency during professional calls.",
      improvementPlan: "Practise greetings, listening, polite language, message taking, and call closing.",
      skills: ["Telephone communication", "Active listening", "Professional tone"],
      image: assetUrl("/assets/telephone-etiquette/photo1.jpg")
    }
  ],
  "activities-completed": [
    {
      id: "telephone-call-handling",
      week: "Week 8",
      title: "Telephone Greeting and Call Handling",
      category: "Activity",
      date: "Add date here",
      tag: "Activity",
      preview: "Practised professional greetings, active listening, hold procedure, and polite call closing.",
      description: "The activity helped me understand how to greet callers, listen actively, use hold correctly, transfer responsibly, and close calls politely.",
      whatILearned: ["Every stage of a call affects the professional impression created."],
      activity: "Practised telephone greetings and professional call handling.",
      negativePoint: "Professional phrases require practice to use naturally.",
      improvementPlan: "Practise realistic call scenarios and polite phrases.",
      skills: ["Professional speaking", "Call handling", "Customer service communication"],
      image: assetUrl("/assets/telephone-etiquette/photo2.jpg")
    },
    {
      id: "telephone-message-taking",
      week: "Week 8",
      title: "Message Taking Practice",
      category: "Activity",
      date: "Add date here",
      tag: "Activity",
      preview: "Learned how to record complete caller details, message, date, time, and required action.",
      description: "Message-taking practice developed my ability to record accurate, complete, confidential, and useful telephone messages.",
      whatILearned: ["Accurate notes support effective follow-up and prevent misunderstanding."],
      activity: "Recorded caller details, contact number, date, time, message, and action required.",
      negativePoint: "Missing a small detail can reduce the value of a message.",
      improvementPlan: "Use a consistent message-taking checklist.",
      skills: ["Message taking", "Clarity", "Confidentiality awareness"],
      image: assetUrl("/assets/telephone-etiquette/photo3.jpg")
    }
  ],
  "evidence-photos": [
    {
      id: "telephone-etiquette-evidence",
      week: "Week 8",
      title: "Telephone Etiquette Evidence",
      category: "Evidence",
      date: "Add date here",
      tag: "Evidence",
      preview: "Added telephone etiquette notes, online etiquette notes, email etiquette notes, and reflection evidence.",
      description: "This evidence records my learning about call handling, telephone language, message taking, online etiquette, and email communication.",
      whatILearned: ["Evidence connects professional communication theory with reflective practice."],
      activity: "Collected telephone, online, email, and reflection evidence.",
      negativePoint: "Evidence should clearly explain the skill demonstrated.",
      improvementPlan: "Add captions and reflective context to each item.",
      skills: ["Evidence collection", "Email etiquette", "Online etiquette"],
      image: assetUrl("/assets/telephone-etiquette/photo4.jpg")
    }
  ],
  weaknesses: [
    {
      id: "telephone-call-confidence",
      week: "Week 8",
      title: "Confidence in Professional Calls",
      category: "Weakness",
      date: "Add date here",
      tag: "Need Improvement",
      preview: "I need to improve my confidence and fluency when speaking professionally on telephone calls.",
      description: "Professional calls require calm, clear, polite, and confident communication without relying on casual phrases.",
      whatILearned: ["Preparation and practice improve call confidence."],
      activity: "Reflected on professional telephone communication.",
      negativePoint: "I need more confidence and fluency during formal calls.",
      improvementPlan: "Practise scripts, call scenarios, listening, and polite responses.",
      skills: ["Confidence", "Professional speaking", "Active listening"],
      image: ""
    }
  ],
  improvements: [
    {
      id: "telephone-communication-plan",
      week: "Week 8",
      title: "Improve Telephone Communication",
      category: "Improvement",
      date: "Add date here",
      tag: "Action Plan",
      preview: "I will practise greetings, active listening, message taking, polite language, and professional call closing.",
      description: "My action plan focuses on clear speech, accurate notes, professional phrases, correct hold and transfer procedures, and confident call closing.",
      whatILearned: ["Telephone confidence develops through realistic practice."],
      activity: "Created a telephone communication improvement plan.",
      negativePoint: "Casual language can reduce professionalism.",
      improvementPlan: "Practise professional greetings, polite alternatives, and structured call handling.",
      skills: ["Call handling", "Professional tone", "Respectful communication"],
      image: ""
    }
  ],
  "completed-reflections": [
    {
      id: "telephone-etiquette-reflection",
      week: "Week 8",
      title: "Telephone Etiquette Reflection",
      category: "Reflection",
      date: "Add date here",
      tag: "Reflection",
      preview: "This topic helped me understand how call handling creates a professional impression.",
      description: "The topic increased my awareness of how tone, clarity, listening, messages, transfers, confidentiality, and polite closing affect professional communication.",
      whatILearned: ["Every call creates an impression about the person and organisation."],
      activity: "Completed Telephone Etiquette reflection.",
      negativePoint: "I need more confidence during professional calls.",
      improvementPlan: "Continue practising professional calls, messages, emails, and online communication.",
      skills: ["Reflection", "Telephone communication", "Workplace etiquette"],
      image: assetUrl("/assets/telephone-etiquette/photo4.jpg")
    }
  ]
};

// Edit the Week 11 Dining Etiquette and Table Manners board cards here.
const diningEtiquetteCards = {
  "learning-notes": [
    { id: "dining-etiquette-learning", week: "Week 11", title: "Dining Etiquette and Table Manners", category: "Learning", date: "Add date here", tag: "Learning", preview: "I learned how table manners support confidence, respect, and professional behaviour during meals.", description: "This topic explained table settings, napkin and utensil use, polite ordering, conversation, posture, cultural awareness, and phone-free dining.", whatILearned: ["Dining etiquette supports positive professional and social impressions.", "Etiquette is about respect and making others comfortable."], activity: "Reviewed casual, formal, professional, and cultural dining etiquette.", negativePoint: "I initially thought dining etiquette was only for formal dinners.", improvementPlan: "Practise table manners regularly and build confidence with formal settings.", skills: ["Dining etiquette", "Social confidence", "Professional behaviour"], image: "https://source.unsplash.com/900x600/?formal-dining,table-setting" }
  ],
  "activities-completed": [
    { id: "dining-bmw-rule", week: "Week 11", title: "Table Setting and BMW Rule", category: "Activity", date: "Add date here", tag: "Activity", preview: "Learned how to identify Bread, Meal, and Water positions at the table.", description: "The BMW rule helped me read table settings and understand the correct placement of plates, glasses, and utensils.", whatILearned: ["Bread is on the left, Meal is centred, and Water is on the right.", "Utensils are generally used from outside inward."], activity: "Reviewed and practised the BMW table-setting rule.", negativePoint: "Formal table settings can initially feel confusing.", improvementPlan: "Practise identifying settings and utensils before formal events.", skills: ["Attention to detail", "Formal dining confidence"], image: "https://source.unsplash.com/900x600/?cutlery,plate,table" },
    { id: "dinner-party-challenge", week: "Week 11", title: "Dinner Party Challenge", category: "Activity", date: "Add date here", tag: "Activity", preview: "Practised formal dining etiquette through a group role-play simulation.", description: "The group activity simulated arrival, seating, ordering, dining conversation, farewell, and identifying etiquette mistakes.", whatILearned: ["Role-play makes dining rules easier to apply in real situations."], activity: "Participated in or reflected on the Dinner Party Challenge.", negativePoint: "Formal dining requires awareness of many small behaviours.", improvementPlan: "Practise calm, polite, and attentive dining behaviour.", skills: ["Teamwork", "Observation skills", "Respectful communication"], image: "https://source.unsplash.com/900x600/?fine-dining,dinner" }
  ],
  "evidence-photos": [
    { id: "dining-image-gallery", week: "Week 11", title: "Dining Etiquette Image Gallery", category: "Evidence", date: "Add date here", tag: "Evidence", preview: "Added dining table setting, napkin etiquette, cutlery, formal dining, and phone-free dining images.", description: "The automatic image gallery visually supports my learning about table settings, utensils, napkins, dining conversation, and professional dining behaviour.", whatILearned: ["Visual examples make dining etiquette rules clearer."], activity: "Collected and reviewed dining etiquette image evidence.", negativePoint: "Online images may occasionally require a fallback.", improvementPlan: "Keep captions clear and add personal lecture photos later if available.", skills: ["Evidence collection", "Observation skills", "Reflection"], image: "https://source.unsplash.com/900x600/?restaurant,dining-table" }
  ],
  weaknesses: [
    { id: "formal-dining-confidence", week: "Week 11", title: "Confidence in Formal Dining", category: "Weakness", date: "Add date here", tag: "Need Improvement", preview: "I need to improve my confidence with utensils, multi-course meals, and formal table settings.", description: "Formal dining involves unfamiliar settings, course order, utensils, and behavioural expectations.", whatILearned: ["Confidence develops through observation and practice."], activity: "Reflected on formal dining confidence.", negativePoint: "I need more practice with multi-course meals and utensil selection.", improvementPlan: "Practise the BMW rule and utensil use during everyday meals.", skills: ["Formal dining confidence", "Self-presentation"], image: "" }
  ],
  improvements: [
    { id: "practise-table-manners", week: "Week 11", title: "Practise Table Manners", category: "Improvement", date: "Add date here", tag: "Action Plan", preview: "I will practise the BMW rule, napkin use, phone-free dining, polite ordering, and respectful conversation.", description: "My action plan focuses on regular practice, respectful communication, cultural awareness, and professional dining habits.", whatILearned: ["Everyday meals provide opportunities to practise etiquette."], activity: "Created a dining etiquette improvement plan.", negativePoint: "Dining rules are easy to forget without regular practice.", improvementPlan: "Use the BMW rule, keep phones away, use napkins correctly, and observe professional dining behaviour.", skills: ["Personal discipline", "Digital etiquette", "Cultural awareness"], image: "" }
  ],
  "completed-reflections": [
    { id: "dining-etiquette-reflection", week: "Week 11", title: "Dining Etiquette Reflection", category: "Reflection", date: "Add date here", tag: "Reflection", preview: "This topic helped me understand that dining etiquette is about respect, confidence, and making others comfortable.", description: "The session improved my awareness of how table behaviour communicates confidence, discipline, respect, and professionalism.", whatILearned: ["Dining etiquette is useful in everyday and professional situations."], activity: "Completed Dining Etiquette and Table Manners reflection.", negativePoint: "I need greater confidence in formal table settings.", improvementPlan: "Practise table manners and remain respectful, calm, and culturally aware.", skills: ["Reflection", "Dining etiquette", "Professional behaviour"], image: "https://source.unsplash.com/900x600/?dining,conversation" }
  ]
};

export const learningBoardWithGrowGreen = learningBoardData.map((column) => ({
  ...column,
  cards: [
    ...column.cards,
    ...(weekThreeCards[column.id] || []),
    ...(portfolioManagementCards[column.id] || []),
    ...(codeOfEthicsCards[column.id] || []),
    ...(interviewSkillsCards[column.id] || []),
    ...(meetingsMinutesCards[column.id] || []),
    ...(telephoneEtiquetteCards[column.id] || []),
    ...(negotiationCards[column.id] || []),
    ...(groomingEtiquetteCards[column.id] || []),
    ...(diningEtiquetteCards[column.id] || []),
    ...(growGreenCards[column.id] || [])
  ]
}));
