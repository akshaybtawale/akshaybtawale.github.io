export const CV_PDF_URL = `${import.meta.env.BASE_URL}assets/aistudio/Akshay_B_Tawale_CV.pdf`;

export const PROFILE_PHOTO_URL = `${import.meta.env.BASE_URL}assets/aistudio/IMG_2877_Copy_Copy_b6ed580e.jpg`;

export interface Author {
  name: string;
  isSelf?: boolean;
  coFirst?: boolean;
}

export type PublicationCategory = 'peer-reviewed' | 'submitted' | 'preprint';

export interface Publication {
  id: string;
  category: PublicationCategory;
  statusLabel: string;
  roleLabel?: string;
  authors: Author[];
  hasEqualContribution?: boolean;
  year: string;
  title: string;
  venue: string;
  volumePages?: string;
  doi?: string;
  themeIds: string[];
  bibtex: string;
}

export interface ResearchTheme {
  id: string;
  index: string;
  title: string;
  summary: string;
  methods: string[];
  filterCategory?: PublicationCategory;
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  hostNote?: string;
  location: string;
  grade?: string;
  thesisLabel: string;
  thesisTitle: string;
  supervisors: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  group: string;
  institution: string;
  location: string;
  summary: string;
  groupPhotoUrl?: string;
  groupPhotoCaption?: string;
}

export interface HonorItem {
  year: string;
  title: string;
  organization: string;
  location: string;
  description: string;
}

export interface ConferencePhoto {
  url: string;
  label?: string;
  caption?: string;
  objectPosition?: 'top' | 'center';
}

export interface ConferenceItem {
  date: string;
  event: string;
  location: string;
  format: string;
  title?: string;
  authors?: string;
  upcoming?: boolean;
  photos?: ConferencePhoto[];
}

export interface OutreachItem {
  period: string;
  role: string;
  organization: string;
  location: string;
  description: string;
}

export interface ToolkitCategory {
  title: string;
  description: string;
  items: string[];
}

export type LabPhotoCategory = 'lab' | 'field' | 'outreach';

export interface LabPhotoItem {
  id: string;
  url: string;
  category: LabPhotoCategory;
  categoryLabel: string;
  title: string;
  caption: string;
  aspect: 'portrait' | 'landscape' | 'wide';
  objectPosition?: 'top' | 'upper' | 'center';
}

export const profile = {
  fullName: 'Akshay Babasaheb Tawale',
  shortName: 'Akshay B. Tawale',
  pronouns: 'He/Him',
  role: 'PhD Researcher',
  affiliation: 'IPK Gatersleben & Georg-August-Universität Göttingen',
  labName: 'Genetics and Physiology of Root Development Lab',
  instituteFull: 'Leibniz Institute of Plant Genetics and Crop Plant Research (IPK)',
  address: 'Corrensstraße 3, 06466 Seeland, OT Gatersleben, Germany',
  email: 'tawale@ipk-gatersleben.de',
  tagline:
    'Dissecting the genetic architecture and anatomical patterning of cereal root systems.',
  bioLead:
    'I am a plant biologist investigating how root anatomical traits and developmental timing shape resource acquisition and stress resilience in temperate cereals. As a doctoral researcher supervised by Prof. Dr. Hannah Schneider and Dr. Dylan H. Jones, I integrate stain-free UV autofluorescence microscopy, allometric scaling, mixed-effects modeling, and GWAS to uncover how wheat nodal roots vary across genotypes and environments.',
  bioPrior:
    'Earlier, I completed an integrated BS–MS in Biology at IISER Tirupati, carrying out my master’s thesis at IPK Gatersleben with Prof. Dr. Thorsten Schnurbusch and Dr. Guy Golan on durum wheat spike morphogenesis and transcriptomics.',
  postdocNote:
    'Looking ahead to postdoctoral research, I am keen to combine high-resolution root anatomical phenotyping with functional genomics, multi-environment modeling, and crop breeding pipelines to translate below-ground trait discovery into climate-resilient cereal ideotypes.',
  links: {
    scholar:
      'https://scholar.google.com/citations?user=BwlzcMoAAAAJ&hl=en&oi=ao',
    orcid: 'https://orcid.org/0009-0002-9153-0228',
    orcidId: '0009-0002-9153-0228',
    researchgate:
      'https://www.researchgate.net/profile/Akshay-Babasaheb-Tawale',
    linkedin: 'https://www.linkedin.com/in/akshay-babasaheb-tawale-728005209',
    github: 'https://github.com/akshaybtawale?tab=repositories',
  },
};

export const researchThemes: ResearchTheme[] = [
  {
    id: 'anatomy-gwas',
    index: '01',
    title: 'Root Anatomical Patterning & Genetic Architecture',
    summary:
      'Dissecting natural variation in wheat nodal root anatomy across field and greenhouse trials by pairing high-throughput UV autofluorescence imaging with allometric size-correction and association mapping.',
    methods: [
      'Rapid Anatomics Tool (RAT)',
      'SMA / OLS allometry',
      'FarmCPU & MLMM GWAS',
      'Candidate gene prioritization',
    ],
    filterCategory: 'preprint',
  },
  {
    id: 'dynamics-plasticity',
    index: '02',
    title: 'Developmental Dynamics & Phenotypic Plasticity',
    summary:
      'Applying thermal-time frameworks and generalized linear mixed-effects models to quantify how distinct cereal root classes coordinate with shoot development and stabilize grain yield.',
    methods: [
      'Thermal-time modeling',
      'GLMMs (glmmTMB / lme4)',
      'Root class coordination',
      'Yield stability analysis',
    ],
    filterCategory: 'submitted',
  },
  {
    id: 'functional-genomics',
    index: '03',
    title: 'Crop Functional Genomics & Transcriptional Regulation',
    summary:
      'Linking morphological traits to transcriptional outputs through bulk RNA-seq pipelines, gene ontology enrichment, and molecular cloning workflows in wheat and plant-microbe systems.',
    methods: [
      'Bulk RNA-seq (Galaxy)',
      'GO enrichment (clusterProfiler)',
      'Gateway & Golden Gate cloning',
      'Stereomicroscopic dissection',
    ],
    filterCategory: 'peer-reviewed',
  },
];

export const publications: Publication[] = [
  {
    id: 'jones2026',
    category: 'peer-reviewed',
    statusLabel: 'Peer-reviewed article',
    authors: [
      { name: 'Jones DH' },
      { name: 'Tawale AB', isSelf: true },
      { name: 'Schneider HM' },
    ],
    year: '2026',
    title:
      'An introduction to the fundamentals of root systems research in cultivated plants.',
    venue: 'Annals of Botany',
    volumePages: '138(2), 291–306',
    doi: 'https://doi.org/10.1093/aob/mcag155',
    themeIds: ['anatomy-gwas', 'functional-genomics'],
    bibtex: `@article{jones2026introduction,
  title={An introduction to the fundamentals of root systems research in cultivated plants},
  author={Jones, Dylan H and Tawale, Akshay Babasaheb and Schneider, Hannah M},
  journal={Annals of Botany},
  volume={138},
  number={2},
  pages={291--306},
  year={2026},
  doi={10.1093/aob/mcag155}
}`,
  },
  {
    id: 'schierenbeck2026submitted',
    category: 'submitted',
    statusLabel: 'Submitted manuscript',
    roleLabel: 'Co-first author',
    hasEqualContribution: true,
    authors: [
      { name: 'Schierenbeck M', coFirst: true },
      { name: 'Tawale AB', isSelf: true, coFirst: true },
      { name: 'Lopez-Valdivia I' },
      { name: 'Jones DH' },
      { name: 'Wolf A' },
      { name: 'Linow P' },
      { name: 'Trautewig C' },
      { name: 'Schneider HM' },
    ],
    year: '2026',
    title:
      'Thermal time reveals the dynamic contribution of root classes in temperate cereals.',
    venue: 'Submitted manuscript',
    themeIds: ['dynamics-plasticity'],
    bibtex: `@unpublished{schierenbeck2026thermal,
  title={Thermal time reveals the dynamic contribution of root classes in temperate cereals},
  author={Schierenbeck, Matias and Tawale, Akshay Babasaheb and Lopez-Valdivia, Ivan and Jones, Dylan H and Wolf, A and Linow, P and Trautewig, C and Schneider, Hannah M},
  note={Submitted manuscript; equal first-author contribution},
  year={2026}
}`,
  },
  {
    id: 'tawale2026biorxiv',
    category: 'preprint',
    statusLabel: 'Preprint',
    roleLabel: 'First author',
    authors: [
      { name: 'Tawale AB', isSelf: true },
      { name: 'Schierenbeck M' },
      { name: 'Jones DH' },
      { name: 'Fusi R' },
      { name: 'Lopez-Valdivia I' },
      { name: 'Wolf A' },
      { name: 'Linow P' },
      { name: 'Sandoni D' },
      { name: "D'Oria A" },
      { name: 'Arkoun M' },
      { name: 'Dietz JI' },
      { name: 'Campos PE' },
      { name: 'Börner A' },
      { name: 'Golan G' },
      { name: 'Schneider HM' },
    ],
    year: '2026',
    title:
      'Allometric analysis reveals distinct anatomical patterning and genetic architecture across wheat nodal roots.',
    venue: 'bioRxiv',
    volumePages: '2026.11.16.766962',
    doi: 'https://doi.org/10.64898/2026.11.16.766962',
    themeIds: ['anatomy-gwas'],
    bibtex: `@article{tawale2026allometric,
  title={Allometric analysis reveals distinct anatomical patterning and genetic architecture across wheat nodal roots},
  author={Tawale, Akshay Babasaheb and Schierenbeck, Matias and Jones, Dylan H and Fusi, R and Lopez-Valdivia, Ivan and Wolf, A and Linow, P and Sandoni, D and D'Oria, A and Arkoun, M and Dietz, JI and Campos, PE and B{\\"o}rner, A and Golan, Guy and Schneider, Hannah M},
  journal={bioRxiv},
  year={2026},
  doi={10.64898/2026.11.16.766962}
}`,
  },
  {
    id: 'lopez2026biorxiv',
    category: 'preprint',
    statusLabel: 'Preprint',
    authors: [
      { name: 'Lopez-Valdivia I' },
      { name: 'Tawale AB', isSelf: true },
      { name: 'Schierenbeck M' },
      { name: 'Sandoni D' },
      { name: 'Jones DH' },
      { name: 'Kirschner GK' },
      { name: 'Schneider HM' },
    ],
    year: '2026',
    title:
      'Root phenotypic plasticity improves yield stability when directed toward an adaptive integrated phenotype.',
    venue: 'bioRxiv',
    volumePages: '2026.08.10.744026',
    doi: 'https://doi.org/10.64898/2026.08.10.744026',
    themeIds: ['dynamics-plasticity'],
    bibtex: `@article{lopez2026plasticity,
  title={Root phenotypic plasticity improves yield stability when directed toward an adaptive integrated phenotype},
  author={Lopez-Valdivia, Ivan and Tawale, Akshay Babasaheb and Schierenbeck, Matias and Sandoni, D and Jones, Dylan H and Kirschner, GK and Schneider, Hannah M},
  journal={bioRxiv},
  year={2026},
  doi={10.64898/2026.08.10.744026}
}`,
  },
  {
    id: 'schierenbeck2026biorxiv',
    category: 'preprint',
    statusLabel: 'Preprint',
    authors: [
      { name: 'Schierenbeck M' },
      { name: 'Tawale AB', isSelf: true },
      { name: 'Lopez-Valdivia I' },
      { name: 'Jones DH' },
      { name: 'Wolf A' },
      { name: 'Linow P' },
      { name: 'Trautewig C' },
      { name: 'Schneider HM' },
    ],
    year: '2026',
    title:
      'A thermal time framework drives coordinated below- and above-ground development in temperate cereal crops.',
    venue: 'bioRxiv',
    volumePages: '2026.04.24.720680',
    doi: 'https://doi.org/10.64898/2026.04.24.720680',
    themeIds: ['dynamics-plasticity'],
    bibtex: `@article{schierenbeck2026framework,
  title={A thermal time framework drives coordinated below- and above-ground development in temperate cereal crops},
  author={Schierenbeck, Matias and Tawale, Akshay Babasaheb and Lopez-Valdivia, Ivan and Jones, Dylan H and Wolf, A and Linow, P and Trautewig, C and Schneider, Hannah M},
  journal={bioRxiv},
  year={2026},
  doi={10.64898/2026.04.24.720680}
}`,
  },
];

export const education: EducationItem[] = [
  {
    period: 'Jan 2025 – Present',
    degree: 'Doctor of Philosophy (PhD) in Biology',
    institution: 'Georg-August-Universität Göttingen',
    hostNote: 'Host Institute: IPK Gatersleben',
    location: 'Göttingen / Gatersleben, Germany',
    thesisLabel: 'Dissertation',
    thesisTitle:
      'Efficient Anatomical Root Traits for Harvest: Optimizing wheat performance through root anatomical phenotypes for efficient soil resource acquisition',
    supervisors: 'Prof. Dr. Hannah Schneider · Dr. Dylan H. Jones',
  },
  {
    period: 'Aug 2019 – Jul 2024',
    degree: 'Integrated BS–MS in Biology',
    institution: 'Indian Institute of Science Education and Research (IISER) Tirupati',
    hostNote: 'Thesis conducted at IPK Gatersleben, Germany',
    location: 'Tirupati, India',
    grade: 'CGPA 8.2/10 · Thesis 9.0/10',
    thesisLabel: 'Master’s thesis',
    thesisTitle:
      'Phenotype and transcriptome analysis of an ancestral allele’s effect on the durum wheat spike',
    supervisors: 'Prof. Dr. Thorsten Schnurbusch · Dr. Guy Golan',
  },
];

export const researchExperience: ExperienceItem[] = [
  {
    period: 'Jan 2025 – Present',
    role: 'PhD Researcher',
    group: 'Genetics and Physiology of Root Development Lab',
    institution: 'IPK Gatersleben',
    location: 'Germany',
    summary:
      'Leading experimental design and genetic dissection of wheat nodal root anatomical variation across field and greenhouse trials.',
    groupPhotoUrl: `${import.meta.env.BASE_URL}assets/aistudio/Genetics_and_Physiology_of_Root_Development_Lab_0e1afec8.webp`,
    groupPhotoCaption:
      'Genetics and Physiology of Root Development Lab, IPK Gatersleben.',
  },
  {
    period: 'Jun 2023 – Dec 2024',
    role: 'Master’s Thesis Researcher & Research Assistant',
    group: 'Plant Architecture Lab',
    institution: 'IPK Gatersleben',
    location: 'Germany',
    summary:
      'Directed field phenotyping, stereomicroscopic dissections across four spike stages, and a custom Galaxy bulk RNA-seq pipeline on durum wheat rachis tissue.',
    groupPhotoUrl: `${import.meta.env.BASE_URL}assets/aistudio/Plant_Architecture_Lab_e8235e57.webp`,
    groupPhotoCaption: 'Plant Architecture Lab, IPK Gatersleben.',
  },
  {
    period: 'May 2022 – Apr 2023',
    role: 'Undergraduate Research Intern',
    group: 'Plant Functional Genomics Lab (Dr. Eswarayya Ramireddy)',
    institution: 'IISER Tirupati',
    location: 'India',
    summary:
      'Executed Gateway cloning and candidate virulence-gene knockout workflows in Fusarium oxysporum f.sp. lycopersici (Score: 9.5/10).',
    groupPhotoUrl: `${import.meta.env.BASE_URL}assets/aistudio/Plant_Functional_Genomics_Lab_7fe1dbc6.webp`,
    groupPhotoCaption:
      'Plant Functional Genomics Lab (Dr. Eswarayya Ramireddy), IISER Tirupati.',
  },
  {
    period: 'Oct 2020 – Oct 2021',
    role: 'Wet Lab Researcher',
    group: 'iGEM Synthetic Biology Team',
    institution: 'IISER Tirupati',
    location: 'India',
    summary:
      'Performed Golden Gate cloning workflows in Bacillus subtilis for an international undergraduate synthetic biology project.',
    groupPhotoUrl: `${import.meta.env.BASE_URL}assets/aistudio/igem_99a0e710.webp`,
    groupPhotoCaption:
      'iGEM 2021 Synthetic Biology Team idea discussion, IISER Tirupati (Oct 2021).',
  },
];

export const honors: HonorItem[] = [
  {
    year: '2021',
    title: 'Gold Medal — iGEM Competition (Undergraduate Category)',
    organization: 'iGEM Foundation',
    location: 'Cambridge, MA, USA',
    description:
      'Awarded to the iGEM IISER Tirupati synthetic biology team.',
  },
  {
    year: '2019 – 2024',
    title: 'INSPIRE Fellowship',
    organization: 'Department of Science & Technology (DST), Government of India',
    location: 'New Delhi, India',
    description:
      'Five-year national merit-based fellowship supporting undergraduate and master’s training in basic sciences.',
  },
];

export const conferences: ConferenceItem[] = [
  {
    date: 'Sep 2027',
    event: '13th International Symposium of the International Society of Root Research (ISRR)',
    location: 'Beijing, China',
    format: 'Planned attendance',
    upcoming: true,
  },
  {
    date: 'May 2026',
    event: '11th International Symposium on Root Development',
    location: 'Specchiolla, Italy',
    format: 'Poster presentation',
    title: 'Wheat nodal roots: anatomy is defined by emergence position on stem',
    authors: 'Tawale AB, Schierenbeck M, Jones DH, Schneider HM',
    photos: [
      {
        url: `${import.meta.env.BASE_URL}assets/aistudio/11th_International_Symposium_on_Root_Development_d4613e8d.webp`,
        label: 'Poster',
        caption:
          'Poster presentation — 11th International Symposium on Root Development, Specchiolla, Italy.',
        objectPosition: 'top',
      },
    ],
  },
  {
    date: 'Feb 2026',
    event: '68th Annual Maize Genetics Meeting',
    location: 'Cologne (Köln), Germany',
    format: 'Workshop talk & poster',
    title: 'Wheat nodal root anatomical variations and allometric scaling',
    authors: 'Tawale AB, Schierenbeck M, Schneider HM',
    photos: [
      {
        url: `${import.meta.env.BASE_URL}assets/aistudio/68th_Annual_Maize_Genetics_Meeting_Workshop_Talk_272534ca.webp`,
        label: 'Talk',
        caption:
          'Workshop talk — 68th Annual Maize Genetics Meeting, Cologne, Germany.',
        objectPosition: 'center',
      },
      {
        url: `${import.meta.env.BASE_URL}assets/aistudio/68th_Annual_Maize_Genetics_Meeting_1c3f4150.webp`,
        label: 'Poster',
        caption:
          'Poster presentation — 68th Annual Maize Genetics Meeting, Cologne, Germany.',
        objectPosition: 'top',
      },
    ],
  },
  {
    date: 'Sep 2024',
    event: 'Botanik Tagung 2024 — German Society for Plant Sciences',
    location: 'Halle (Saale), Germany',
    format: 'Poster presentation',
    title:
      'Phenotypic and transcriptional outputs of an ancestral wheat allele on spike morphogenesis',
    authors: 'Tawale AB, Abbai R, Schnurbusch T, Golan G',
    photos: [
      {
        url: `${import.meta.env.BASE_URL}assets/aistudio/Botanik_Tagung_2024_dc485b97.webp`,
        label: 'Poster',
        caption:
          'Poster presentation (P-339) — Botanik Tagung 2024, Halle (Saale), Germany.',
        objectPosition: 'top',
      },
    ],
  },
];

export const outreach: OutreachItem[] = [
  {
    period: '2023 – 2026',
    role: 'Volunteer & Organizer',
    organization: 'IPK Open-Door Day',
    location: 'Gatersleben, Germany',
    description:
      'Coordinating hands-on plant genetics demonstrations, science communication, and public outreach activities.',
  },
  {
    period: '2019 – 2023',
    role: 'Student Volunteer',
    organization: 'IISER Tirupati',
    location: 'Tirupati, India',
    description:
      'Supporting institutional science festivals and community outreach events.',
  },
];

export const toolkitCategories: ToolkitCategory[] = [
  {
    title: 'Genomics & Bioinformatics',
    description: 'Association mapping, enrichment, and transcriptomics.',
    items: [
      'GAPIT v3.0 (FarmCPU, MLMM)',
      'PLINK LD pruning',
      'clusterProfiler & GenomicRanges',
      'Ensembl Plants / BioMart & PLAZA 5.0',
      'Wheat eFP Browser & UniProt',
      'Bulk RNA-seq (Galaxy)',
      'PyMOL & Cytoscape',
    ],
  },
  {
    title: 'Statistical Modeling',
    description: 'Reproducible inference in R for complex field designs.',
    items: [
      'R & RStudio (tidyverse, ggplot2, patchwork)',
      'glmmTMB, lme4, DHARMa, emmeans',
      'Allometric scaling (SMA / smatr, OLS, GLM, ANCOVA)',
      'BLUEs & genotypic repeatability',
      'Multivariate PCA (FactoMineR)',
    ],
  },
  {
    title: 'Microscopy & Phenotyping',
    description: 'High-throughput anatomical and whole-plant trials.',
    items: [
      'Rapid Anatomics Tool (RAT)',
      'Stain-free UV autofluorescence microscopy',
      'ImageJ / Fiji quantitative analysis',
      'Stereomicroscopic tissue dissection',
      'Shovelomics & hydroponics',
      'Field & greenhouse RCBD trials',
    ],
  },
  {
    title: 'Molecular Biology & Graphics',
    description: 'Bench workflows and publication-grade figure design.',
    items: [
      'Gateway & Golden Gate cloning',
      'Primer & gRNA design, PCR, plasmid isolation',
      'Plant DNA & fungal/plant RNA extraction',
      'SnapGene & Benchling',
      'Inkscape, BioRender & Affinity Suite V2',
    ],
  },
];

export const labPhotoBunch: LabPhotoItem[] = [
  // Column 1 (landscape + portrait + wide + portrait)
  {
    id: 'root-washing-station',
    url: `${import.meta.env.BASE_URL}assets/aistudio/IMG_2030_00fb0b79.webp`,
    category: 'lab',
    categoryLabel: 'Greenhouse',
    title: 'Root washing station',
    caption:
      'Washing wheat root systems cleanly in the greenhouse before sampling nodal whorls.',
    aspect: 'landscape',
    objectPosition: 'center',
  },
  {
    id: 'root-system-harvest',
    url: `${import.meta.env.BASE_URL}assets/aistudio/IMG-20250401-WA0014_bc1155ec.webp`,
    category: 'lab',
    categoryLabel: 'Greenhouse',
    title: 'Full cereal root harvest',
    caption:
      'Inspecting a washed cereal plant and intact root system during greenhouse harvest.',
    aspect: 'portrait',
    objectPosition: 'top',
  },
  {
    id: 'wheat-trial-panorama',
    url: `${import.meta.env.BASE_URL}assets/aistudio/IMG_1150_d8076d91_web.webp`,
    category: 'field',
    categoryLabel: 'Fieldwork',
    title: 'Experimental wheat field',
    caption:
      'Standing with a shovel among labeled wheat trial plots during field sampling.',
    aspect: 'wide',
    objectPosition: 'center',
  },
  {
    id: 'wheat-grow-lights',
    url: `${import.meta.env.BASE_URL}assets/aistudio/IMG_20231009_123454_fd11bc11.webp`,
    category: 'lab',
    categoryLabel: 'Greenhouse',
    title: 'Under the grow lights',
    caption:
      'Checking developing wheat plants during greenhouse growth and phenotyping trials.',
    aspect: 'portrait',
    objectPosition: 'upper',
  },

  // Column 2 (landscape + portrait + landscape + wide)
  {
    id: 'ipk-open-door-outreach',
    url: `${import.meta.env.BASE_URL}assets/aistudio/IMG_4670_f1de2233.webp`,
    category: 'outreach',
    categoryLabel: 'Outreach',
    title: 'Open-Door Day & cultural stall',
    caption:
      'Volunteering with colleagues and community members at the outdoor cultural and science outreach stall.',
    aspect: 'landscape',
    objectPosition: 'center',
  },
  {
    id: 'wheat-field-excavation',
    url: `${import.meta.env.BASE_URL}assets/aistudio/IMG_0978_8ea33d58.webp`,
    category: 'field',
    categoryLabel: 'Fieldwork',
    title: 'Excavating wheat plots',
    caption:
      'Inspecting freshly dug wheat plants and tillers during field sampling.',
    aspect: 'portrait',
    objectPosition: 'top',
  },
  {
    id: 'greenhouse-wheat-grid',
    url: `${import.meta.env.BASE_URL}assets/aistudio/IMG20250807132525_d03640e4.webp`,
    category: 'lab',
    categoryLabel: 'Greenhouse',
    title: 'Greenhouse trial setup',
    caption:
      'Organized rows of staked wheat plants alongside hydroponic tubs in the greenhouse.',
    aspect: 'landscape',
    objectPosition: 'center',
  },
  {
    id: 'wet-lab-bench',
    url: `${import.meta.env.BASE_URL}assets/aistudio/IMG-20231016-WA0014_4c45ff29.webp`,
    category: 'lab',
    categoryLabel: 'Wet Lab',
    title: 'Bench sample preparation',
    caption:
      'Cryogenic sample preparation and molecular bench work during tissue processing.',
    aspect: 'landscape',
    objectPosition: 'center',
  },
  {
    id: 'heritage-excursion',
    url: `${import.meta.env.BASE_URL}assets/aistudio/IMG-20240711-WA0017_0cb3f41c.webp`,
    category: 'outreach',
    categoryLabel: 'Team',
    title: 'Team heritage excursion',
    caption:
      'Group outing among carved sandstone temple pillars away from the lab.',
    aspect: 'wide',
    objectPosition: 'center',
  },

  // Column 3 (portrait + landscape + portrait)
  {
    id: 'root-length-check',
    url: `${import.meta.env.BASE_URL}assets/aistudio/IMG_0436_7614b62d.webp`,
    category: 'lab',
    categoryLabel: 'Greenhouse',
    title: 'Measuring root length',
    caption:
      'Comparing root elongation on a freshly rinsed cereal specimen in the greenhouse.',
    aspect: 'portrait',
    objectPosition: 'top',
  },
  {
    id: 'field-harvest-break',
    url: `${import.meta.env.BASE_URL}assets/aistudio/IMG_3266_1__934cc2cf.webp`,
    category: 'field',
    categoryLabel: 'Fieldwork',
    title: 'Field harvest team break',
    caption:
      'A quick coffee pause with colleagues and sampling baskets beside the field plots.',
    aspect: 'landscape',
    objectPosition: 'center',
  },
  {
    id: 'greenhouse-pot-trials',
    url: `${import.meta.env.BASE_URL}assets/aistudio/IMG_2646_687394b6.webp`,
    category: 'lab',
    categoryLabel: 'Greenhouse',
    title: 'Staked wheat pot trials',
    caption:
      'Monitoring individual wheat genotypes grown in staked greenhouse pots.',
    aspect: 'portrait',
    objectPosition: 'upper',
  },

  // Column 4 (landscape + portrait + landscape + landscape)
  {
    id: 'field-sampling-overview',
    url: `${import.meta.env.BASE_URL}assets/aistudio/IMG20250519085748_edc6bd07.webp`,
    category: 'field',
    categoryLabel: 'Fieldwork',
    title: 'Field sampling plots',
    caption:
      'Harvest bags lined along the experimental wheat plots with team members working down the row.',
    aspect: 'landscape',
    objectPosition: 'center',
  },
  {
    id: 'team-outing-stamps',
    url: `${import.meta.env.BASE_URL}assets/aistudio/IMG_6277__1__2b73d158.webp`,
    category: 'outreach',
    categoryLabel: 'Team',
    title: 'Group outing circle',
    caption:
      'Stamped forearms gathered together during an outdoor team excursion.',
    aspect: 'portrait',
    objectPosition: 'center',
  },
  {
    id: 'holi-celebration',
    url: `${import.meta.env.BASE_URL}assets/aistudio/IMG-20250510-WA0005_38bf01da.webp`,
    category: 'outreach',
    categoryLabel: 'Team',
    title: 'Holi celebration',
    caption:
      'Celebrating Holi outdoors with colleagues after a colorful evening gathering.',
    aspect: 'landscape',
    objectPosition: 'center',
  },
  {
    id: 'institute-group-excursion',
    url: `${import.meta.env.BASE_URL}assets/aistudio/IMG_4110_847336d4.webp`,
    category: 'outreach',
    categoryLabel: 'Team',
    title: 'Colleagues on campus',
    caption:
      'A group snapshot with colleagues outside the institute grounds.',
    aspect: 'landscape',
    objectPosition: 'upper',
  },
];


