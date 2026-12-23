export const CV_PDF_URL = `${import.meta.env.BASE_URL}assets/aistudio/Akshay_B_Tawale_CV.pdf`;
export const SITE_LAST_UPDATED = 'December 2026';
export const CV_LAST_UPDATED = 'December 2026';

export const PROFILE_PHOTO_URL = `${import.meta.env.BASE_URL}assets/aistudio/thumbs/IMG_2877_Copy_Copy_b6ed580e.webp`;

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

export type ProjectFigureKind =
  | 'anatomy-allometry'
  | 'thermal-time'
  | 'ancestral-spike';

export interface ProjectPaperLink {
  label: string;
  href?: string;
  tag: string;
  filterCategory?: PublicationCategory;
}

export interface ProjectStory {
  id: string;
  statusLabel: string;
  featured: boolean;
  title: string;
  question: string;
  approach: string;
  finding: string;
  figureKind: ProjectFigureKind;
  figureCaption: string;
  /** Optional real image URL (e.g., licensed preprint figure) to replace the schematic. */
  figureUrl?: string;
  figureAlt?: string;
  figureCredit?: string;
  /** How figureUrl fills its frame ('cover' by default; 'contain' prevents cropping wide diagrams). */
  figureFit?: 'cover' | 'contain';
  /** Surface color behind contain-fit figures and lightbox modal. */
  figureBg?: 'black' | 'white';
  paperLinks: ProjectPaperLink[];
  plateAnchor?: string;
  note?: string;
}

export type TimelineCategory = 'roles' | 'conferences' | 'honors';

export interface TimelinePhoto {
  url: string;
  thumbUrl?: string;
  label?: string;
  caption?: string;
  objectPosition?: 'top' | 'center';
}

export interface TimelineEntry {
  id: string;
  date: string;
  category: TimelineCategory;
  kindLabel: string;
  title: string;
  titleUrl?: string;
  place: string;
  placeUrl?: string;
  detail?: string;
  detailUrl?: string;
  detailNote?: string;
  detailNoteUrl?: string;
  upcoming?: boolean;
  photos?: TimelinePhoto[];
}

export type LabPhotoCategory = 'lab' | 'field';

export interface LabPhotoItem {
  id: string;
  url: string;
  thumbUrl?: string;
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
  labName: 'Genetics and Physiology of Root Development Lab',
  instituteFull: 'Leibniz Institute of Plant Genetics and Crop Plant Research (IPK)',
  address: 'Corrensstraße 3, 06466 Seeland, OT Gatersleben, Germany',
  email: 'tawale@ipk-gatersleben.de',
  tagline:
    'Understanding how cereal roots develop, adapt and support resilient crops.',
  postdocNote:
    'I want to build my research around cereal root development: how roots form their tissues, how this differs between root types, genotypes and species, and what it means for water and nutrient uptake. My background is in root anatomy, physiology and quantitative genetics, and I plan to add developmental genomics and molecular approaches to understand the mechanisms behind these patterns. I am interested in questions that matter for crops, and in working with both academic and industry partners. I welcome conversations about postdoctoral projects and collaborations.',
  links: {
    scholar:
      'https://scholar.google.com/citations?user=BwlzcMoAAAAJ&hl=en&oi=ao',
    orcid: 'https://orcid.org/0009-0002-9153-0228',
    orcidId: '0009-0002-9153-0228',
    researchgate:
      'https://www.researchgate.net/profile/Akshay-Babasaheb-Tawale',
    linkedin: 'https://www.linkedin.com/in/akshay-babasaheb-tawale-728005209',
    github: 'https://github.com/akshaybtawale',
  },
  externalLinks: {
    ipk: 'https://www.ipk-gatersleben.de/en/',
    rootDevLab:
      'https://www.ipk-gatersleben.de/en/research/physiology-and-cell-biology/genetics-and-physiology-of-root-development',
    iiserTirupati: 'https://www.iisertirupati.ac.in/',
    cmiRoullier: 'https://www.roullier.com/en/innovation-agronomic-solutions/',
    supervisors: {
      hannahSchneider:
        'https://scholar.google.com/citations?user=_lMz9nYAAAAJ&hl=en&oi=ao',
      dylanJones:
        'https://scholar.google.com/citations?user=nzD-T0QAAAAJ&hl=en&oi=ao',
      thorstenSchnurbusch:
        'https://scholar.google.com/citations?user=WHBR3hUAAAAJ&hl=en&oi=ao',
      guyGolan:
        'https://scholar.google.com/citations?user=lNr90igAAAAJ&hl=en&oi=ao',
    },
  },
};

export const projectStories: ProjectStory[] = [
  {
    id: 'nodal-allometry',
    statusLabel: 'PhD project · First author',
    featured: true,
    title: 'Nodal root anatomy & allometry',
    question:
      'How much of the anatomical variation across wheat nodal roots is linked to nodal position, and how much to root size?',
    approach:
      'Field and controlled-greenhouse phenotyping paired with stain-free UV autofluorescence microscopy of ~4,200 transverse sections (N1–N4) across 190 wheat genotypes using Rapid Anatomics Tool (RAT), allometric size correction (log-log regression, with GLMs for count traits), mixed-effects models (glmmTMB, lme4, DHARMa, emmeans), and GWAS in GAPIT v3.0 (FarmCPU, with MLMM for validation).',
    finding:
      'After correcting for root cross-sectional area, roots from apical nodes (N4) had smaller stele and metaxylem areas than basal roots (N1), so root size alone does not explain the differences. GWAS found largely distinct associations for raw and size-corrected traits, varying between nodes and environments.',
    figureKind: 'anatomy-allometry',
    figureCaption: 'Graphical abstract · nodal root allometry, tissue trade-offs & GWAS',
    figureUrl: `${import.meta.env.BASE_URL}assets/aistudio/graph_abstract_e539ccb2.webp`,
    figureAlt:
      'Four-panel graphical abstract for nodal root anatomy and allometry across 190 wheat genotypes (field and greenhouse): (1) ontogenetic series N1–N4 showing 4.6x raw root area increase and node-specific vs. shared reference size X0,common = 0.198 mm²; (2) raw vs. size-corrected tissue trade-offs between basal N1 and apical N4; (3) GLMM slopes before and after allometric size correction with stele area reversing (0.039 to -0.341) and the mCCD trend disappearing (0.137 to -0.007); (4) divergent FarmCPU GWAS loci and GO enrichment between raw and size-corrected traits (field χ² P = 0.026).',
    figureCredit: 'Tawale et al. (2026), bioRxiv · 2026.11.16.766962',
    figureFit: 'contain',
    figureBg: 'white',
    paperLinks: [
      {
        label: 'bioRxiv 2026.11.16.766962',
        href: 'https://doi.org/10.64898/2026.11.16.766962',
        tag: 'Preprint',
      },
    ],
    plateAnchor: '#anatomy-lab',
  },
  {
    id: 'thermal-time-dynamics',
    statusLabel: 'PhD project · Second author and co-first author follow-up',
    featured: true,
    title: 'Thermal time & root class dynamics',
    question:
      'How does accumulated temperature coordinate the timing and contribution of distinct root classes with shoot growth in temperate cereals?',
    approach:
      'Root and shoot development of wheat, barley and rye tracked over time at mean temperatures of 18 °C and 26 °C in the greenhouse, plus a field trial, analysed in thermal time.',
    finding:
      'Nodal roots emerged in step with leaves when development was measured in thermal time. A new root node appeared about every 146 °C d, close to the 127 °C d between leaves. A submitted follow-up examines how biomass is distributed among plant components over time in the same 18 °C and 26 °C experiment.',
    figureKind: 'thermal-time',
    figureCaption: 'Graphical abstract · leaf & nodal root emergence in thermal time',
    figureUrl: `${import.meta.env.BASE_URL}assets/aistudio/rhizochron_abs_2_2x_e111a81c.webp`,
    figureAlt:
      'Graphical abstract showing cereal root architecture (main culm, crown roots, seminal roots, and lateral roots) and thermal time coordination of leaf and nodal root emergence, including wheat node fluorescence and brightfield images, mean offset ΔGDD = 135.6 °C d, phyllochron 126.6 °C d, and rhizochron 146.1 °C d.',
    figureCredit: 'Schierenbeck et al. (2026), J. Exp. Bot. · erag652 · CC BY 4.0',
    figureFit: 'contain',
    figureBg: 'black',
    paperLinks: [
      {
        label: 'J. Exp. Bot. · erag652',
        href: 'https://doi.org/10.1093/jxb/erag652',
        tag: 'Peer-reviewed',
      },
      {
        label: 'Follow-up manuscript',
        tag: 'Submitted',
        filterCategory: 'submitted',
      },
    ],
  },
  {
    id: 'ancestral-wheat-spike',
    statusLabel: 'Past project · Master’s thesis',
    featured: false,
    title: 'Ancestral wheat allele & spike morphogenesis',
    question:
      'How does an ancestral allele alter durum wheat spike architecture and rachis gene expression across development?',
    approach:
      'Field phenotyping, stereomicroscopic dissections across four spike stages, and a custom bulk RNA-seq pipeline on Galaxy.',
    finding:
      'Compared spike length and rachis gene expression between lines with contrasting alleles. Both genotype and developmental stage affected the rachis transcriptome. Presented as a poster at Botanik Tagung 2024.',
    figureKind: 'ancestral-spike',
    figureCaption: 'Directional schematic · spike dissection stages',
    paperLinks: [],
    note: 'Botanik Tagung 2024 poster · Full thesis details in CV PDF',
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
    category: 'peer-reviewed',
    statusLabel: 'Peer-reviewed article',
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
      'A thermal time framework coordinates phytomer-linked root and shoot developmental programs in temperate cereal crops.',
    venue: 'Journal of Experimental Botany',
    volumePages: 'erag652',
    doi: 'https://doi.org/10.1093/jxb/erag652',
    themeIds: ['dynamics-plasticity'],
    bibtex: `@article{schierenbeck2026framework,
  title={A thermal time framework coordinates phytomer-linked root and shoot developmental programs in temperate cereal crops},
  author={Schierenbeck, Matias and Tawale, Akshay Babasaheb and Lopez-Valdivia, Ivan and Jones, Dylan H and Wolf, A and Linow, P and Trautewig, C and Schneider, Hannah M},
  journal={Journal of Experimental Botany},
  year={2026},
  doi={10.1093/jxb/erag652}
}`,
  },
];

export const timelineItems: TimelineEntry[] = [
  {
    id: 'bsms-iiser',
    date: '2019 – 2024',
    category: 'roles',
    kindLabel: 'Degree',
    title: 'Integrated BS–MS in Biology',
    place: 'IISER Tirupati, India',
    placeUrl: 'https://www.iisertirupati.ac.in/',
  },
  {
    id: 'inspire',
    date: '2019 – 2024',
    category: 'honors',
    kindLabel: 'Scholarship',
    title: 'INSPIRE Scholarship for Higher Education (SHE)',
    place: 'Dept. of Science & Technology, Government of India',
  },
  {
    id: 'iiser-outreach',
    date: '2019 – 2023',
    category: 'honors',
    kindLabel: 'Outreach',
    title: 'Student Volunteer · Science Festivals & Outreach',
    place: 'IISER Tirupati, India',
    placeUrl: 'https://www.iisertirupati.ac.in/',
  },
  {
    id: 'igem-role',
    date: '2020 – 2021',
    category: 'roles',
    kindLabel: 'Wet lab',
    title: 'Wet Lab Researcher · iGEM Synthetic Biology Team',
    place: 'IISER Tirupati, India',
    placeUrl: 'https://www.iisertirupati.ac.in/',
  },
  {
    id: 'igem-gold',
    date: '2021',
    category: 'honors',
    kindLabel: 'Award',
    title: 'Gold Medal — iGEM Competition (Undergraduate Category)',
    titleUrl: 'https://2021.igem.org/Team:IISER-Tirupati_India/Awards',
    place: 'iGEM Foundation · Cambridge, MA, USA',
  },
  {
    id: 'intern-iiser',
    date: '2022 – 2023',
    category: 'roles',
    kindLabel: 'Intern',
    title: 'Undergraduate Research Intern · Plant Functional Genomics Lab',
    place: 'IISER Tirupati, India',
    placeUrl: 'https://www.iisertirupati.ac.in/',
    photos: [
      {
        url: `${import.meta.env.BASE_URL}assets/aistudio/Plant_Functional_Genomics_Lab_7fe1dbc6.webp`,
        thumbUrl: `${import.meta.env.BASE_URL}assets/aistudio/thumbs/Plant_Functional_Genomics_Lab_7fe1dbc6.webp`,
        caption:
          'Plant Functional Genomics Lab (Dr. Eswarayya Ramireddy), IISER Tirupati.',
        objectPosition: 'center',
      },
    ],
  },
  {
    id: 'masters-ipk',
    date: '2023 – 2024',
    category: 'roles',
    kindLabel: 'Master’s',
    title: 'Master’s Researcher & Assistant · Plant Architecture Lab',
    place: 'IPK Gatersleben, Germany',
    placeUrl: 'https://www.ipk-gatersleben.de/en/',
    photos: [
      {
        url: `${import.meta.env.BASE_URL}assets/aistudio/Plant_Architecture_Lab_e8235e57.webp`,
        thumbUrl: `${import.meta.env.BASE_URL}assets/aistudio/thumbs/Plant_Architecture_Lab_e8235e57.webp`,
        caption: 'Plant Architecture Lab, IPK Gatersleben.',
        objectPosition: 'center',
      },
    ],
  },
  {
    id: 'ipk-outreach',
    date: '2023 – 2026',
    category: 'honors',
    kindLabel: 'Outreach',
    title: 'Volunteer & Organizer · IPK Open-Door Day',
    place: 'Gatersleben, Germany',
  },
  {
    id: 'botanik-2024',
    date: 'Sep 2024',
    category: 'conferences',
    kindLabel: 'Poster',
    title: 'Botanik Tagung 2024 — German Society for Plant Sciences',
    place: 'Halle (Saale), Germany',
    detail: 'Ancestral wheat allele outputs on spike morphogenesis',
    photos: [
      {
        url: `${import.meta.env.BASE_URL}assets/aistudio/Botanik_Tagung_2024_dc485b97.webp`,
        thumbUrl: `${import.meta.env.BASE_URL}assets/aistudio/thumbs/Botanik_Tagung_2024_dc485b97.webp`,
        label: 'Poster',
        caption:
          'Poster presentation (P-339) — Botanik Tagung 2024, Halle (Saale), Germany.',
        objectPosition: 'top',
      },
    ],
  },
  {
    id: 'phd-ipk',
    date: '2025 – Present',
    category: 'roles',
    kindLabel: 'PhD',
    title: 'PhD in Biology & Researcher · IPK Gatersleben',
    place: 'Georg-August-Universität Göttingen · Germany',
    detail: 'Genetics & Physiology of Root Development Lab',
    detailUrl:
      'https://www.ipk-gatersleben.de/en/research/physiology-and-cell-biology/genetics-and-physiology-of-root-development',
    detailNote: 'Funded by CMI Roullier, Saint-Malo, France',
    detailNoteUrl:
      'https://www.roullier.com/en/innovation-agronomic-solutions/',
    photos: [
      {
        url: `${import.meta.env.BASE_URL}assets/aistudio/Genetics_and_Physiology_of_Root_Development_Lab_0e1afec8.webp`,
        thumbUrl: `${import.meta.env.BASE_URL}assets/aistudio/thumbs/Genetics_and_Physiology_of_Root_Development_Lab_0e1afec8.webp`,
        caption: 'Genetics and Physiology of Root Development Lab, IPK Gatersleben.',
        objectPosition: 'center',
      },
    ],
  },
  {
    id: 'maize-2026',
    date: 'Feb 2026',
    category: 'conferences',
    kindLabel: 'Talk & poster',
    title: '68th Annual Maize Genetics Meeting',
    place: 'Cologne (Köln), Germany',
    detail: 'Wheat nodal root anatomical variations and allometric scaling',
    photos: [
      {
        url: `${import.meta.env.BASE_URL}assets/aistudio/68th_Annual_Maize_Genetics_Meeting_Workshop_Talk_272534ca.webp`,
        thumbUrl: `${import.meta.env.BASE_URL}assets/aistudio/thumbs/68th_Annual_Maize_Genetics_Meeting_Workshop_Talk_272534ca.webp`,
        label: 'Talk',
        caption:
          'Workshop talk — 68th Annual Maize Genetics Meeting, Cologne, Germany.',
        objectPosition: 'center',
      },
      {
        url: `${import.meta.env.BASE_URL}assets/aistudio/68th_Annual_Maize_Genetics_Meeting_1c3f4150.webp`,
        thumbUrl: `${import.meta.env.BASE_URL}assets/aistudio/thumbs/68th_Annual_Maize_Genetics_Meeting_1c3f4150.webp`,
        label: 'Poster',
        caption:
          'Poster presentation — 68th Annual Maize Genetics Meeting, Cologne, Germany.',
        objectPosition: 'top',
      },
    ],
  },
  {
    id: 'isrd-2026',
    date: 'May 2026',
    category: 'conferences',
    kindLabel: 'Poster',
    title: '11th International Symposium on Root Development',
    place: 'Specchiolla, Italy',
    detail: 'Wheat nodal roots: anatomy is defined by emergence position on stem',
    photos: [
      {
        url: `${import.meta.env.BASE_URL}assets/aistudio/11th_International_Symposium_on_Root_Development_d4613e8d.webp`,
        thumbUrl: `${import.meta.env.BASE_URL}assets/aistudio/thumbs/11th_International_Symposium_on_Root_Development_d4613e8d.webp`,
        label: 'Poster',
        caption:
          'Poster presentation — 11th International Symposium on Root Development, Specchiolla, Italy.',
        objectPosition: 'top',
      },
    ],
  },
  {
    id: 'isrr-2027',
    date: 'Sep 2027',
    category: 'conferences',
    kindLabel: 'Planned',
    title: '13th International Symposium of the ISRR',
    place: 'Beijing, China',
    upcoming: true,
  },
];

export const toolkitSummary: string[] = [
  'R (tidyverse, ggplot2, smatr, patchwork)',
  'GAPIT v3.0 & PLINK',
  'GenomicRanges & clusterProfiler',
  'Ensembl Plants / PLAZA 5.0',
  'Galaxy RNA-seq',
  'ImageJ / Fiji & RAT',
  'Gateway & Golden Gate cloning',
  'SnapGene & Benchling',
  'Inkscape, BioRender & Affinity V2',
];

export const labPhotoBunch: LabPhotoItem[] = [
  // Column 1 (landscape + portrait)
  {
    id: 'root-washing-station',
    url: `${import.meta.env.BASE_URL}assets/aistudio/IMG_2030_00fb0b79.webp`,
    thumbUrl: `${import.meta.env.BASE_URL}assets/aistudio/thumbs/IMG_2030_00fb0b79.webp`,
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
    thumbUrl: `${import.meta.env.BASE_URL}assets/aistudio/thumbs/IMG-20250401-WA0014_bc1155ec.webp`,
    category: 'lab',
    categoryLabel: 'Greenhouse',
    title: 'Full cereal root harvest',
    caption:
      'Inspecting a washed cereal plant and intact root system during greenhouse harvest.',
    aspect: 'portrait',
    objectPosition: 'top',
  },

  // Column 2 (wide + portrait)
  {
    id: 'wheat-trial-panorama',
    url: `${import.meta.env.BASE_URL}assets/aistudio/IMG_1150_d8076d91_web.webp`,
    thumbUrl: `${import.meta.env.BASE_URL}assets/aistudio/thumbs/IMG_1150_d8076d91_web.webp`,
    category: 'field',
    categoryLabel: 'Fieldwork',
    title: 'Experimental wheat field',
    caption:
      'Standing with a shovel among labeled wheat trial plots during field sampling.',
    aspect: 'wide',
    objectPosition: 'center',
  },
  {
    id: 'wheat-field-excavation',
    url: `${import.meta.env.BASE_URL}assets/aistudio/IMG_0978_8ea33d58.webp`,
    thumbUrl: `${import.meta.env.BASE_URL}assets/aistudio/thumbs/IMG_0978_8ea33d58.webp`,
    category: 'field',
    categoryLabel: 'Fieldwork',
    title: 'Excavating wheat plots',
    caption:
      'Inspecting freshly dug wheat plants and tillers during field sampling.',
    aspect: 'portrait',
    objectPosition: 'top',
  },

  // Column 3 (landscape + portrait)
  {
    id: 'greenhouse-wheat-grid',
    url: `${import.meta.env.BASE_URL}assets/aistudio/IMG20250807132525_d03640e4.webp`,
    thumbUrl: `${import.meta.env.BASE_URL}assets/aistudio/thumbs/IMG20250807132525_d03640e4.webp`,
    category: 'lab',
    categoryLabel: 'Greenhouse',
    title: 'Greenhouse trial setup',
    caption:
      'Organized rows of staked wheat plants alongside hydroponic tubs in the greenhouse.',
    aspect: 'landscape',
    objectPosition: 'center',
  },
  {
    id: 'root-length-check',
    url: `${import.meta.env.BASE_URL}assets/aistudio/IMG_0436_7614b62d.webp`,
    thumbUrl: `${import.meta.env.BASE_URL}assets/aistudio/thumbs/IMG_0436_7614b62d.webp`,
    category: 'lab',
    categoryLabel: 'Greenhouse',
    title: 'Measuring root length',
    caption:
      'Comparing root elongation on a freshly rinsed cereal specimen in the greenhouse.',
    aspect: 'portrait',
    objectPosition: 'top',
  },

  // Column 4 (landscape + landscape)
  {
    id: 'wet-lab-bench',
    url: `${import.meta.env.BASE_URL}assets/aistudio/IMG-20231016-WA0014_4c45ff29.webp`,
    thumbUrl: `${import.meta.env.BASE_URL}assets/aistudio/thumbs/IMG-20231016-WA0014_4c45ff29.webp`,
    category: 'lab',
    categoryLabel: 'Wet Lab',
    title: 'Bench sample preparation',
    caption:
      'Cryogenic sample preparation and molecular bench work during tissue processing.',
    aspect: 'landscape',
    objectPosition: 'center',
  },
  {
    id: 'field-sampling-overview',
    url: `${import.meta.env.BASE_URL}assets/aistudio/IMG20250519085748_edc6bd07.webp`,
    thumbUrl: `${import.meta.env.BASE_URL}assets/aistudio/thumbs/IMG20250519085748_edc6bd07.webp`,
    category: 'field',
    categoryLabel: 'Fieldwork',
    title: 'Field sampling plots',
    caption:
      'Harvest bags lined along the experimental wheat plots with team members working down the row.',
    aspect: 'landscape',
    objectPosition: 'center',
  },
];


