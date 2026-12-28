type Lang = 'ar' | 'en' | 'fr';

export type Localized<T> = Record<Lang, T>;

export type SpecialtyRichInfo = {
  image: string;
  isIllustration?: boolean;
  tagline: Localized<string>;
  overview: Localized<string>;
  whyMatters: Localized<string>;
  funFact: Localized<string>;
  dayInLife: Localized<{ time: string; title: string; desc: string }[]>;
  responsibilities: Localized<string[]>;
  skills: Localized<string[]>;
  tools: string[];
  careerPaths: Localized<string[]>;
  environment: Localized<string>;
  objectives: Localized<string[]>;
  fitChecks: Localized<string[]>;
};

export const specialtyDetails: Record<string, SpecialtyRichInfo> = {
  paramedical: {
    image: './images/paramedical.jpg',
    tagline: {
      ar: 'الخط الأول للرعاية الإنسانية: حيث يجتمع العلم الدقيق بالرحمة والعمل الجماعي.',
      en: 'The front line of human care — where precise science meets empathy and teamwork.',
      fr: 'En première ligne du soin humain : où la science précise rencontre l’empathie.',
    },
    overview: {
      ar: 'التخصصات شبه الطبية هي العمود الفقري لكل منظومة صحية حديثة. يشمل هذا العالم مهنًا حيوية مثل التمريض، المخبر الطبي، الأشعة والتصوير، العلاج الطبيعي والتأهيل، والإنعاش والمساعدة الطبية. لا يقتصر العمل على الإجراءات التقنية، بل يمتد إلى طمأنة المريض، مراقبة حالته بدقة، والتنسيق السلس مع الأطباء لإنقاذ الأرواح وتحسين جودة الحياة يوميًا.',
      en: 'Paramedical professions form the backbone of every modern healthcare system — spanning nursing care, medical laboratories, imaging and radiology, physiotherapy, and clinical support. Beyond technical procedures, the role centers on comforting patients, observing subtle clinical changes, and collaborating seamlessly with physicians to protect lives every day.',
      fr: 'Les métiers paramédicaux constituent l’épine dorsale de tout système de santé moderne : soins infirmiers, laboratoire médical, imagerie, kinésithérapie et assistance clinique. Au-delà des gestes techniques, il s’agit de rassurer le patient, d’observer son évolution avec rigueur et de coopérer avec l’équipe médicale.',
    },
    whyMatters: {
      ar: 'مع تطور التكنولوجيا الطبية وارتفاع الوعي بالوقاية والصحة، يبقى الطلب العالمي والوطني على الكفاءات شبه الطبية في نمو مستمر ولا يمكن الاستغناء عن العنصر البشري فيه.',
      en: 'As medical technology advances and preventive care grows, demand for skilled, empathetic paramedical professionals remains strong and deeply human.',
      fr: 'Avec l’évolution des technologies médicales et de la prévention, la demande de professionnels paramédicaux qualifiés reste forte et profondément humaine.',
    },
    funFact: {
      ar: 'في معظم المستشفيات والعيادات، يمثّل الفريق شبه الطبي أكثر من 60% من إجمالي العاملين في الرعاية الصحية، وغالبًا ما يكون أول من يلاحظ تحسّن حالة المريض أو حاجته لتدخل عاجل!',
      en: 'Across most hospitals and clinics, paramedical professionals represent over 60% of the healthcare workforce — and are often the very first to spot a patient’s recovery or urgent need!',
      fr: 'Dans la plupart des hôpitaux, les équipes paramédicales représentent plus de 60 % du personnel de santé et sont souvent les premières à détecter un changement chez un patient !',
    },
    dayInLife: {
      ar: [
        { time: '08:30', title: 'استلام المناوبة والجاهزية', desc: 'مراجعة حالة المرضى مع الفريق الصباحي والتأكد من تعقيم وتجهيز الأجهزة والمستلزمات.' },
        { time: '10:30', title: 'المرافقة والملاحظة الدقيقة', desc: 'ملاحظة القياسات الحيوية وتنظيم ملفات المتابعة والتواصل الهادئ مع المرضى وعائلاتهم.' },
        { time: '13:30', title: 'التنسيق مع الأطباء والمخبر', desc: 'متابعة نتائج التحاليل أو الفحوصات وتحديث خطة الرعاية اليومية تحت الإشراف.' },
        { time: '16:00', title: 'التقرير والتسليم الآمن', desc: 'تدوين الملاحظات الأساسية للفريق التالي لضمان استمرارية الرعاية بأعلى درجات الدقة.' },
      ],
      en: [
        { time: '08:30', title: 'Shift Handover & Prep', desc: 'Brief with the morning care team and check equipment readiness and hygiene protocols.' },
        { time: '10:30', title: 'Observation & Patient Care', desc: 'Shadow vital checks, care organization, and calm, reassuring patient communication.' },
        { time: '13:30', title: 'Team & Lab Coordination', desc: 'Track diagnostic updates and see how care plans adapt in real time under supervision.' },
        { time: '16:00', title: 'Safe Documentation', desc: 'Record accurate handover notes so the next team continues seamless care.' },
      ],
      fr: [
        { time: '08:30', title: 'Relève et préparation', desc: 'Briefing avec l’équipe du matin et vérification du matériel et de l’hygiène.' },
        { time: '10:30', title: 'Observation et accompagnement', desc: 'Découverte des constantes vitales et de la communication bienveillante avec les patients.' },
        { time: '13:30', title: 'Coordination médicale', desc: 'Suivi des échanges entre médecins, laboratoire et salle de soins sous encadrement.' },
        { time: '16:00', title: 'Transmission sécurisée', desc: 'Rédaction des notes essentielles pour assurer la continuité des soins.' },
      ],
    },
    responsibilities: {
      ar: ['مساندة فرق الرعاية الصحية تحت الإشراف المباشر', 'تنظيم بيئة العمل وتعقيم المعدات وفق البروتوكولات', 'متابعة القياسات الأساسية وتوثيق الملاحظات بدقة', 'التواصل الإنساني والهادئ مع المرضى وذويهم', 'احترام الخصوصية الطبية وأخلاقيات المهنة', 'التنسيق المستمر بين المصالح والأطباء'],
      en: ['Support care teams under direct supervision', 'Maintain organized, hygienic workspaces and protocols', 'Track basic observations and document updates accurately', 'Communicate calmly and empathetically with patients', 'Uphold medical confidentiality and ethics', 'Coordinate smoothly across clinical departments'],
      fr: ['Soutenir les équipes de soins sous supervision', 'Maintenir un espace hygiénique et organisé', 'Noter les observations de manière précise', 'Communiquer avec calme et empathie', 'Respecter le secret médical et l’éthique', 'Coordonner les échanges entre services'],
    },
    skills: {
      ar: ['التعاطف والإنسانية', 'التركيز ودقة الملاحظة', 'العمل الجماعي', 'الهدوء تحت الضغط', 'الأمانة الطبية', 'التنظيم والانضباط', 'التواصل الواضح'],
      en: ['Empathy & Care', 'Attention to Detail', 'Teamwork', 'Calm Under Pressure', 'Confidentiality', 'Organization', 'Clear Communication'],
      fr: ['Empathie', 'Rigueur', 'Esprit d’équipe', 'Calme sous pression', 'Confidentialité', 'Organisation', 'Communication'],
    },
    tools: ['Stethoscope & Vitals Monitor', 'Digital Health Records (DHR)', 'Diagnostic Lab Kits', 'Hygiene & Sterilization Systems', 'Medical Imaging Workstations'],
    careerPaths: {
      ar: ['ممرض / مساعد رعاية طبية', 'تقني مخبر طبي', 'تقني تصوير وأشعة', 'مختص علاج طبيعي وتأهيل', 'منسق جودة وسلامة صحية'],
      en: ['Nurse / Care Specialist', 'Medical Lab Technician', 'Radiology & Imaging Tech', 'Physiotherapist', 'Clinical Safety Coordinator'],
      fr: ['Infirmier / Assistant de soins', 'Technicien de laboratoire', 'Manipulateur radiologie', 'Kinésithérapeute', 'Coordinateur sécurité clinique'],
    },
    environment: {
      ar: 'المستشفيات، العيادات الخاصة، مخابر التحاليل الطبية، مراكز التصوير بالأشعة، ومراكز إعادة التأهيل.',
      en: 'Hospitals, private clinics, medical laboratories, imaging centers, and rehabilitation facilities.',
      fr: 'Hôpitaux, cliniques privées, laboratoires d’analyses, centres d’imagerie et de rééducation.',
    },
    objectives: {
      ar: ['اكتشاف الإيقاع الحقيقي للعمل داخل بيئة صحية', 'فهم قواعد السلامة والوقاية وأخلاقيات التعامل مع المريض', 'التعرف على الفرق بين مختلف الشعب شبه الطبية', 'اختبار مدى انسجامك الشخصي مع مهن الرعاية'],
      en: ['Experience the real rhythm of a clinical setting', 'Understand hygiene, safety, and patient-ethics standards', 'Compare branches across paramedical disciplines', 'Test your personal comfort with human-care professions'],
      fr: ['Découvrir le rythme réel d’un établissement de santé', 'Comprendre l’hygiène, la sécurité et l’éthique médicale', 'Comparer les différentes branches paramédicales', 'Évaluer votre affinité avec les métiers du soin'],
    },
    fitChecks: {
      ar: ['تشعر بالرضا الحقيقي عندما تساعد شخصًا على التحسن والاطمئنان', 'تحافظ على هدوئك وتفكر بوضوح في المواقف المستعجلة', 'تحب العمل ضمن فريق متكامل بدل الجلوس وحيدًا أمام شاشة طوال اليوم'],
      en: ['You feel fulfilled helping people feel safe, heard, and supported', 'You stay calm and focused in fast-moving moments', 'You prefer active teamwork over working solo at a desk all day'],
      fr: ['Vous aimez aider concrètement les autres à se sentir rassurés', 'Vous gardez votre calme dans les situations dynamiques', 'Vous préférez le travail d’équipe actif au travail isolé'],
    },
  },

  audiovisual: {
    image: './images/audiovisual.jpg',
    tagline: {
      ar: 'حوّل فكرة بسيطة إلى صورة وصوت يلمسان قلوب الآلاف.',
      en: 'Turn a spark of an idea into visuals and sound that move thousands.',
      fr: 'Transformez une simple idée en images et sons qui marquent les esprits.',
    },
    overview: {
      ar: 'الإنتاج السمعي البصري هو فن وصناعة رواية القصص عبر الكاميرا والإضاءة والصوت والمونتاج. من الإعلانات والأفلام الوثائقية إلى البودكاست ومحتوى المنصات الرقمية، يجمع هذا التخصص بين الحس الفني والتفكير التقني المنظم في ثلاث مراحل كبرى: ما قبل الإنتاج (الفكرة والسيناريو)، الإنتاج (التصوير والتسجيل)، وما بعد الإنتاج (المونتاج والألوان والمؤثرات الصوتية).',
      en: 'Audiovisual production is the craft of storytelling through camera, lighting, sound, and editing. From commercials and documentaries to podcasts and digital series, it blends creative intuition with technical discipline across three phases: pre-production (concept & script), production (shoot & audio), and post-production (editing, color & sound design).',
      fr: 'La production audiovisuelle est l’art de raconter des histoires par l’image, la lumière, le son et le montage. Des documentaires aux podcasts et formats digitaux, ce domaine unit créativité et maîtrise technique en trois étapes : pré-production, tournage et post-production.',
    },
    whyMatters: {
      ar: 'الفيديو هو اللغة الأولى للتواصل والتعليم والتسويق في العالم اليوم، مما يفتح أبوابًا واسعة أمام المبدعين في الاستوديوهات، الوكالات، والعمل الحر.',
      en: 'Video is today’s primary language for education, media, and brand storytelling — creating exciting opportunities in studios, agencies, and independent creation.',
      fr: 'La vidéo est le premier langage de communication et de médias aujourd’hui, offrant de vastes perspectives en studio, en agence ou en indépendant.',
    },
    funFact: {
      ar: 'أكثر من 70% من تأثير أي مشهد سينمائي يأتي من تصميم الصوت والإيقاع والمونتاج — وليس من جودة الكاميرا وحدها!',
      en: 'Filmmakers often say sound design and pacing carry over 70% of a scene’s emotional impact — even more than the camera itself!',
      fr: 'Les réalisateurs disent souvent que le son et le rythme créent plus de 70 % de l’émotion d’une scène — bien plus que la caméra seule !',
    },
    dayInLife: {
      ar: [
        { time: '09:00', title: 'قراءة السيناريو ولوحة المشاهد', desc: 'توزيع الأدوار ومراجعة قائمة اللقطات (Shot List) وفكرة الإضاءة والمكان.' },
        { time: '11:00', title: 'التجهيز والتصوير الميداني', desc: 'ضبط الكاميرا والعدسات، اختبار الميكروفونات، وإدارة الإضاءة لتصوير اللقطات.' },
        { time: '14:30', title: 'المونتاج وتنسيق الإيقاع', desc: 'فرز الملفات، بناء السرد البصري، إضافة الموسيقى، ومعالجة الصوت.' },
        { time: '17:00', title: 'تلوين المشهد والمراجعة الجماعية', desc: 'ضبط الألوان النهائية والاستماع لملاحظات المخرج والفريق قبل التصدير.' },
      ],
      en: [
        { time: '09:00', title: 'Script & Storyboard Brief', desc: 'Align on roles, shot lists, lighting mood, and creative goals.' },
        { time: '11:00', title: 'Camera & Audio Setup', desc: 'Configure lenses, microphones, and lighting rigs to capture clean footage.' },
        { time: '14:30', title: 'Rough Cut & Pacing', desc: 'Organize takes, build narrative rhythm, layer music, and balance sound.' },
        { time: '17:00', title: 'Color Grade & Review', desc: 'Polish visuals and incorporate director feedback before final export.' },
      ],
      fr: [
        { time: '09:00', title: 'Scénario et storyboard', desc: 'Répartition des rôles, liste des plans et choix de l’ambiance lumineuse.' },
        { time: '11:00', title: 'Tournage et prise de son', desc: 'Réglage caméra, micros et lumières pour capter des images nettes.' },
        { time: '14:30', title: 'Montage et rythme', desc: 'Sélection des prises, construction du récit et mixage audio.' },
        { time: '17:00', title: 'Étalonnage et validation', desc: 'Travail des couleurs et retours d’équipe avant l’export final.' },
      ],
    },
    responsibilities: {
      ar: ['تحويل الأفكار إلى سيناريوهات ولوحات مصوّرة', 'إعداد الكاميرات والإضاءة والتقاط الصوت النقي', 'توجيه الضيوف أو الممثلين أثناء التصوير', 'تنفيذ المونتاج وبناء إيقاع جذاب للمشاهد', 'تصحيح الألوان وموازنة الموسيقى والمؤثرات الصوتية', 'التعاون مع فرق الإخراج والإنتاج والمحتوى'],
      en: ['Translate concepts into scripts and storyboards', 'Set up cameras, lighting, and clean audio capture', 'Guide on-camera talent during production shoots', 'Edit footage with compelling narrative pacing', 'Color-grade visuals and mix sound effects', 'Collaborate tightly with directors and producers'],
      fr: ['Transformer les idées en scripts et storyboards', 'Installer caméras, lumières et micros', 'Accompagner les intervenants pendant le tournage', 'Monter les séquences avec un rythme fluide', 'Étalonner l’image et mixer le son', 'Collaborer avec les équipes de réalisation'],
    },
    skills: {
      ar: ['الإبداع البصري', 'فن السرد القصصي', 'الحس السمعي والإيقاعي', 'العمل الجماعي السريع', 'حل المشكلات الميدانية', 'إدارة الوقت', 'الانتباه للتفاصيل'],
      en: ['Visual Creativity', 'Storytelling', 'Rhythm & Audio Ear', 'Agile Teamwork', 'On-Set Problem Solving', 'Time Management', 'Detail Focus'],
      fr: ['Créativité visuelle', 'Storytelling', 'Sens du rythme', 'Travail d’équipe', 'Réactivité', 'Gestion du temps', 'Souci du détail'],
    },
    tools: ['Premiere Pro', 'DaVinci Resolve', 'After Effects', 'Cinema / Mirrorless Cameras', 'Audio Mixers & Boom Mics', 'OBS & Studio Lighting'],
    careerPaths: {
      ar: ['مخرج / مساعد مخرج', 'مصور سينمائي وفوتوغرافي', 'محرر فيديو ومونتير', 'مهندس صوت وبودكاست', 'صانع محتوى رقمي وإعلاني'],
      en: ['Director / Assistant Director', 'Cinematographer', 'Video Editor / Colorist', 'Sound Engineer & Podcaster', 'Digital Content Producer'],
      fr: ['Réalisateur / Assistant', 'Cadreur / Directeur photo', 'Monteur vidéo / Étalonneur', 'Ingénieur du son', 'Producteur de contenu digital'],
    },
    environment: {
      ar: 'استوديوهات التصوير والإنتاج، القنوات الإعلامية، وكالات الإعلان، وشركات إنتاج البودكاست والمحتوى.',
      en: 'Production studios, media channels, creative agencies, and podcast/content teams.',
      fr: 'Studios de production, chaînes médias, agences créatives et équipes podcast.',
    },
    objectives: {
      ar: ['عيش أجواء موقع تصوير حقيقي من التحضير حتى الختام', 'فهم أساسيات تكوين الصورة، الإضاءة، وتسجيل الصوت', 'رؤية كيف يتحول مقطع خام إلى فيديو احترافي عبر المونتاج', 'اكتشاف الدور الذي يشبهك أكثر: تصوير أم إخراج أم مونتاج أم صوت'],
      en: ['Step inside a real shoot workflow from prep to wrap', 'Grasp framing, lighting, and clean audio basics', 'Watch raw clips transform during editing', 'Discover which role clicks most: camera, directing, editing, or sound'],
      fr: ['Vivre un vrai tournage de la préparation à la fin', 'Comprendre cadrage, lumière et prise de son', 'Voir des rushs devenir un film au montage', 'Identifier le rôle qui vous correspond le mieux'],
    },
    fitChecks: {
      ar: ['تلاحظ دائمًا زوايا التصوير والإضاءة والموسيقى في أي فيلم أو فيديو', 'تحب تحويل الأفكار المجرّدة إلى مشاهد ملموسة وممتعة', 'يستهويك العمل الإبداعي الديناميكي ضمن فريق متنوع المواهب'],
      en: ['You naturally notice framing, lighting, and music in videos you watch', 'You love turning abstract ideas into memorable visual scenes', 'You thrive in energetic, hands-on creative teams'],
      fr: ['Vous remarquez naturellement le cadrage, la lumière et la musique', 'Vous aimez donner vie aux idées en images', 'Vous appréciez les équipes créatives dynamiques'],
    },
  },

  management: {
    image: './images/management.jpg',
    tagline: {
      ar: 'القيادة الذكية التي تحوّل الرؤية والفِرق إلى مشاريع ناجحة على أرض الواقع.',
      en: 'Smart leadership that turns vision, people, and plans into thriving ventures.',
      fr: 'Un leadership agile qui transforme une vision et une équipe en projets réussis.',
    },
    overview: {
      ar: 'التسيير وإدارة الأعمال هو فن تنظيم الموارد البشرية والمالية والزمنية لتحقيق أهداف واضحة. سواء داخل شركة ناشئة سريعة النمو، مؤسسة كبرى، أو جمعية، يعمل المسير على فهم احتياجات العملاء، توزيع المهام بعدل، تحليل الأرقام، حل الأزمات، واتخاذ قرارات استراتيجية تبني مستقبل المؤسسة.',
      en: 'Management and business is the art of organizing people, resources, and time to achieve clear goals. Inside startups, large enterprises, or non-profits, managers analyze customer needs, align teams, solve bottlenecks, and make strategic decisions that move organizations forward.',
      fr: 'La gestion et l’administration des affaires consistent à orchestrer les talents, le temps et les ressources pour atteindre des objectifs clairs. En startup ou en grande entreprise, le gestionnaire coordonne les équipes et guide les décisions stratégiques.',
    },
    whyMatters: {
      ar: 'كل مشروع ناجح — في الطب أو التقنية أو الفن أو التجارة — يحتاج إلى عقل تنظيمي وقيادي يعرف كيف يربط الأفكار بالتنفيذ الواقعي.',
      en: 'Every successful venture — in healthcare, tech, media, or commerce — depends on thoughtful leaders who bridge great ideas with execution.',
      fr: 'Tout projet réussi — santé, tech, médias ou commerce — repose sur des gestionnaires capables de transformer une idée en exécution concrète.',
    },
    funFact: {
      ar: 'أثبتت دراسات بيئة العمل أن الوضوح في الأهداف والتواصل الفعّال داخل الفريق يرفعان الإنتاجية بأكثر من 25% دون زيادة ساعات العمل!',
      en: 'Workplace research consistently shows that clear goals and strong team communication boost effectiveness by over 25% without working longer hours!',
      fr: 'Les études montrent que des objectifs clairs et une communication fluide augmentent l’efficacité d’équipe de plus de 25 % !',
    },
    dayInLife: {
      ar: [
        { time: '09:00', title: 'اجتماع الفريق الصباحي', desc: 'تحديد أولويات اليوم، متابعة تقدم المشاريع، وإزالة أي عقبات تواجه الأعضاء.' },
        { time: '11:00', title: 'تحليل الخطة وخدمة العملاء', desc: 'مراجعة مؤشرات الأداء، ملاحظات الزبائن، ومقارنة الحلول الممكنة.' },
        { time: '14:00', title: 'التفاوض والتنسيق بين الأقسام', desc: 'عقد اجتماع بين التسويق والمالية والتقنية لضمان توافق كل خطوة مع الهدف.' },
        { time: '16:30', title: 'التقييم والتخطيط القادم', desc: 'استخلاص الدروس من يوم العمل وترتيب الخطوات العملية للأسبوع المقبل.' },
      ],
      en: [
        { time: '09:00', title: 'Morning Stand-Up', desc: 'Align priorities, review project progress, and unblock team members.' },
        { time: '11:00', title: 'Strategy & Customer Insight', desc: 'Review key indicators, customer feedback, and growth options.' },
        { time: '14:00', title: 'Cross-Team Alignment', desc: 'Bridge marketing, finance, and operations to keep execution cohesive.' },
        { time: '16:30', title: 'Reflection & Next Moves', desc: 'Capture key learnings and shape practical milestones for next week.' },
      ],
      fr: [
        { time: '09:00', title: 'Point d’équipe matinal', desc: 'Définir les priorités du jour et lever les blocages.' },
        { time: '11:00', title: 'Stratégie et clients', desc: 'Analyser les indicateurs clés et les retours clients.' },
        { time: '14:00', title: 'Coordination inter-équipes', desc: 'Aligner marketing, finance et opérations sur un cap commun.' },
        { time: '16:30', title: 'Bilan et planification', desc: 'Préparer les prochaines étapes de la semaine.' },
      ],
    },
    responsibilities: {
      ar: ['التخطيط للمشاريع وتحديد الأهداف الزمنية', 'توزيع المهام وتحفيز أعضاء الفريق', 'متابعة مؤشرات الأداء وتجربة العملاء', 'حل المشكلات التنظيمية واتخاذ القرارات', 'إعداد التقارير والعروض التقديمية للإدارة أو الشركاء', 'إدارة الموارد والميزانيات الأساسية بكفاءة'],
      en: ['Plan projects and define clear milestones', 'Coordinate tasks and motivate team members', 'Track performance indicators and customer experience', 'Resolve operational bottlenecks decisively', 'Present clear updates to stakeholders and partners', 'Allocate budgets and resources responsibly'],
      fr: ['Planifier les projets et jalons clés', 'Coordonner les tâches et motiver l’équipe', 'Suivre les indicateurs de performance', 'Résoudre les blocages opérationnels', 'Présenter les avancées aux partenaires', 'Gérer efficacement les ressources'],
    },
    skills: {
      ar: ['القيادة والتأثير الإيجابي', 'التنظيم وإدارة الوقت', 'التواصل والتفاوض', 'التفكير الاستراتيجي', 'حل المشكلات', 'العمل تحت الضغط', 'اتخاذ القرار'],
      en: ['Positive Leadership', 'Time & Project Organization', 'Communication & Negotiation', 'Strategic Thinking', 'Problem Solving', 'Adaptability', 'Decision Making'],
      fr: ['Leadership positif', 'Organisation', 'Négociation', 'Vision stratégique', 'Résolution de problèmes', 'Adaptabilité', 'Prise de décision'],
    },
    tools: ['Notion / Trello', 'Excel / Google Sheets', 'Slack & Teams', 'PowerPoint / Pitch Decks', 'CRM Platforms', 'Power BI'],
    careerPaths: {
      ar: ['مدير مشاريع', 'مؤسس شركة ناشئة / رائد أعمال', 'مسؤول موارد بشرية وتنظيم', 'مستشار تطوير أعمال', 'مدير عمليات وخدمة عملاء'],
      en: ['Project Manager', 'Startup Founder / Entrepreneur', 'HR & People Coordinator', 'Business Development Analyst', 'Operations Manager'],
      fr: ['Chef de projet', 'Entrepreneur / Fondateur', 'Chargé RH & organisation', 'Consultant développement', 'Responsable opérations'],
    },
    environment: {
      ar: 'الشركات الناشئة، المؤسسات الاقتصادية، الوكالات، حاضنات الأعمال، والجمعيات والمنظمات.',
      en: 'Startups, corporations, agencies, business incubators, and associations.',
      fr: 'Startups, entreprises, agences, incubateurs et associations.',
    },
    objectives: {
      ar: ['ملاحظة كيف تُدار الاجتماعات وتُتخذ القرارات في الواقع', 'فهم خريطة سير العمل داخل مؤسسة حقيقية', 'تجربة التخطيط لمهمة أو مشروع مصغّر مع فريق', 'اكتشاف أسلوبك القيادي ونقاط قوتك في التواصل'],
      en: ['Observe how real meetings and decisions unfold', 'Map end-to-end workflows inside an organization', 'Practice structuring a mini business plan with a team', 'Discover your natural leadership and communication style'],
      fr: ['Observer des réunions et prises de décision réelles', 'Cartographier le fonctionnement d’une organisation', 'Structurer un mini-plan d’action en équipe', 'Découvrir votre style de leadership'],
    },
    fitChecks: {
      ar: ['تحب تنظيم الرحلات أو المشاريع الجامعية وتوزيع الأدوار فيها', 'تستمتع بالحديث مع الناس وإيجاد حلول وسط ذكية', 'تحلم بإطلاق مشروعك الخاص أو قيادة فريق طموح يومًا ما'],
      en: ['You naturally organize group projects and keep everyone moving together', 'You enjoy connecting with people and finding smart compromises', 'You dream of launching a venture or leading an ambitious team'],
      fr: ['Vous organisez naturellement les projets de groupe', 'Vous aimez dialoguer et trouver des solutions équilibrées', 'Vous rêvez de lancer un projet ou de diriger une équipe'],
    },
  },

  accounting: {
    image: './images/accounting.jpg',
    tagline: {
      ar: 'لغة الأعمال الدقيقة: حيث تحكي الأرقام قصة نجاح المؤسسة ومستقبلها.',
      en: 'The precise language of business — turning numbers into clarity and trust.',
      fr: 'Le langage précis des affaires : transformer les chiffres en clarté et confiance.',
    },
    overview: {
      ar: 'المحاسبة هي البوصلة المالية التي تعتمد عليها كل مؤسسة لتعرف أين تقف اليوم وإلى أين تتجه غدًا. يتجاوز عمل المحاسب جمع الأرقام إلى تحليل التدفقات المالية، ضمان الشفافية والامتثال القانوني، إعداد الميزانيات والتقارير، ومساعدة المدراء على اتخاذ قرارات استثمارية آمنة ومستدامة.',
      en: 'Accounting is the financial compass that helps every organization know where it stands today and where it can safely go tomorrow. Far beyond adding numbers, accountants organize records, safeguard transparency, ensure compliance, prepare statements, and empower smart strategic choices.',
      fr: 'La comptabilité est la boussole financière qui permet à chaque organisation de comprendre sa situation et de préparer l’avenir. Bien au-delà du calcul, elle garantit la transparence, la conformité et éclaire les décisions stratégiques.',
    },
    whyMatters: {
      ar: 'لا يمكن لأي شركة أو مؤسسة أو مشروع ناشئ الاستمرار أو التوسع دون نظام محاسبي ومالي موثوق يضمن استقرارها وشفافيتها.',
      en: 'No startup, SME, or global organization can grow sustainably without trustworthy financial systems and sharp analytical minds.',
      fr: 'Aucune entreprise ne peut se développer durablement sans systèmes financiers fiables et des profils analytiques rigoureux.',
    },
    funFact: {
      ar: 'نظام «القيد المزدوج» الذي لا تزال تستخدمه كل الشركات الكبرى في العالم اليوم تم توثيقه منذ القرن الخامس عشر — ولا يزال أساس الذكاء المالي الحديث!',
      en: 'Double-entry bookkeeping — still the universal foundation of modern global finance — dates all the way back to the 15th century!',
      fr: 'La comptabilité en partie double, pilier de la finance mondiale moderne, est utilisée depuis le XVe siècle !',
    },
    dayInLife: {
      ar: [
        { time: '08:30', title: 'ترتيب الفواتير والوثائق', desc: 'فرز ومراجعة المستندات المالية اليومية والتأكد من اكتمال البيانات القانونية.' },
        { time: '10:30', title: 'التسجيل والمطابقة البنكية', desc: 'إدخال العمليات في البرنامج المحاسبي ومطابقة الحسابات مع الكشوف البنكية.' },
        { time: '13:30', title: 'إعداد ملخصات وتقارير دورية', desc: 'تلخيص الإيرادات والمصاريف واستخراج مؤشرات واضحة لدعم الإدارة.' },
        { time: '16:00', title: 'التدقيق والأرشفة السرية', desc: 'التحقق المزدوج من الأرقام وحفظ الملفات المالية وفق أعلى معايير الأمان.' },
      ],
      en: [
        { time: '08:30', title: 'Document & Invoice Intake', desc: 'Organize financial records and verify supporting details and accuracy.' },
        { time: '10:30', title: 'Ledger Entry & Reconciliation', desc: 'Log transactions inside accounting software and reconcile bank statements.' },
        { time: '13:30', title: 'Periodic Reporting', desc: 'Summarize revenues and expenses into clear insights for leadership.' },
        { time: '16:00', title: 'Audit Check & Archiving', desc: 'Double-check balances and safeguard confidential financial archives.' },
      ],
      fr: [
        { time: '08:30', title: 'Tri des pièces comptables', desc: 'Vérifier les factures, justificatifs et informations clés.' },
        { time: '10:30', title: 'Saisie et rapprochement', desc: 'Enregistrer les opérations et rapprocher les comptes bancaires.' },
        { time: '13:30', title: 'Rapports périodiques', desc: 'Synthétiser recettes et charges pour éclairer la direction.' },
        { time: '16:00', title: 'Contrôle et archivage', desc: 'Vérifier les soldes et sécuriser les dossiers confidentiels.' },
      ],
    },
    responsibilities: {
      ar: ['تصنيف وتنظيم الوثائق والفواتير المحاسبية', 'تسجيل العمليات المالية ومتابعة الحسابات', 'المشاركة في إعداد الميزانيات والتقارير المالية', 'التحقق من دقة البيانات والامتثال للتشريعات', 'حماية سرية المعلومات المالية للمؤسسة', 'التعاون مع المدققين وإدارة الشركة'],
      en: ['Classify and archive invoices and financial documents', 'Record transactions and monitor ledger balances', 'Support financial statements and budget preparation', 'Ensure precision and regulatory compliance', 'Protect strict financial confidentiality', 'Collaborate with auditors and company leadership'],
      fr: ['Classer et archiver factures et justificatifs', 'Enregistrer les écritures et suivre les soldes', 'Participer aux bilans et budgets', 'Assurer précision et conformité', 'Préserver la confidentialité financière', 'Collaborer avec les auditeurs'],
    },
    skills: {
      ar: ['الدقة العالية', 'التفكير المنطقي والعددي', 'النزاهة والأمانة', 'التنظيم المنهجي', 'التحليل المالي', 'سرية المعلومات', 'إتقان الجداول والبرمجيات'],
      en: ['High Precision', 'Numerical Logic', 'Integrity & Ethics', 'Methodical Organization', 'Financial Analysis', 'Confidentiality', 'Spreadsheet Mastery'],
      fr: ['Grande rigueur', 'Logique chiffrée', 'Intégrité', 'Organisation méthodique', 'Analyse financière', 'Confidentialité', 'Maîtrise des tableurs'],
    },
    tools: ['Excel / Pivot Tables', 'PC Compta / Sage', 'QuickBooks / Odoo', 'Power BI', 'PDF & Digital Archiving Tools'],
    careerPaths: {
      ar: ['محاسب / خبير محاسبة', 'مدقق مالي (Auditor)', 'مراقب تسيير وميزانية', 'مستشار جبائي', 'محلل مالي'],
      en: ['Accountant / CPA', 'Financial Auditor', 'Management Controller', 'Tax Advisor', 'Financial Analyst'],
      fr: ['Comptable / Expert-comptable', 'Auditeur financier', 'Contrôleur de gestion', 'Conseiller fiscal', 'Analyste financier'],
    },
    environment: {
      ar: 'مكاتب المحاسبة والتدقيق، الإدارات المالية للشركات، البنوك، والمؤسسات العمومية والخاصة.',
      en: 'Accounting & audit firms, corporate finance departments, banks, and public/private institutions.',
      fr: 'Cabinets comptables et d’audit, directions financières, banques et institutions.',
    },
    objectives: {
      ar: ['رؤية دورة عمل محاسبية حقيقية من الفاتورة إلى التقرير', 'التعرف على برامج المحاسبة الحديثة المعتمدة في السوق', 'فهم أهمية الدقة والأمانة في عالم الأعمال', 'اختبار قدرتك على التنظيم والتحليل الهادئ للأرقام'],
      en: ['Trace a real workflow from invoice to financial report', 'Explore modern accounting tools used in the field', 'Appreciate the ethics behind trusted financial data', 'Test your affinity for structured analytical work'],
      fr: ['Suivre un cycle comptable réel de la facture au bilan', 'Découvrir les logiciels utilisés sur le terrain', 'Comprendre l’importance de l’éthique financière', 'Tester votre aisance avec l’analyse structurée'],
    },
    fitChecks: {
      ar: ['تستمتع بالنظام والوضوح عندما يكون كل شيء في مكانه الصحيح', 'تحب اكتشاف التفاصيل الصغيرة وحل الأخطاء الحسابية بدقة', 'تفضل بيئة عمل هادئة ومنظمة قائمة على التحليل والثقة'],
      en: ['You love bringing order and clarity to complex details', 'You enjoy spotting subtle discrepancies and balancing facts', 'You appreciate calm, structured, high-trust environments'],
      fr: ['Vous aimez mettre de l’ordre et de la clarté dans les détails', 'Vous repérez facilement les écarts et aimez la précision', 'Vous appréciez les environnements calmes et structurés'],
    },
  },

  architecture: {
    image: './images/architecture.jpg',
    tagline: {
      ar: 'تصميم المساحات التي نعيش ونتعلم ونحلم فيها — من الخط الأول إلى المبنى الحقيقي.',
      en: 'Designing the spaces where people live, learn, and dream — from sketch to skyline.',
      fr: 'Imaginer les espaces où l’on vit et rêve — du premier croquis au bâtiment réel.',
    },
    overview: {
      ar: 'الهندسة المعمارية هي التقاء الفن والهندسة والعلوم الإنسانية. يصمّم المعماري المباني والأحياء والفضاءات الداخلية بحيث تكون جميلة بصريًا، مريحة للاستخدام، آمنة إنشائيًا، وصديقة للبيئة. تمر الرحلة من فهم احتياجات الناس، مرورًا بالرسومات والنماذج ثلاثية الأبعاد، وصولًا إلى متابعة البناء على أرض الواقع.',
      en: 'Architecture lives at the crossroads of art, engineering, and human experience. Architects shape buildings and interiors to be visually inspiring, functional, safe, and sustainable — journeying from human needs and rough sketches to 3D models, technical blueprints, and real construction sites.',
      fr: 'L’architecture unit art, ingénierie et sciences humaines. L’architecte conçoit des espaces esthétiques, fonctionnels, sûrs et durables — de l’esquisse et la maquette 3D jusqu’au suivi de chantier.',
    },
    whyMatters: {
      ar: 'المدن الذكية والاستدامة البيئية وتصميم المساحات الإنسانية تجعل من المعماري صانعًا مباشرًا لجودة حياة الأجيال القادمة.',
      en: 'Smart cities, sustainable materials, and human-centered design put architects at the center of shaping future generations’ quality of life.',
      fr: 'Villes durables, éco-matériaux et design centré sur l’humain placent l’architecte au cœur de la qualité de vie future.',
    },
    funFact: {
      ar: 'طريقة توزيع النوافذ والإضاءة الطبيعية في أي مبنى يمكن أن تخفض استهلاك الطاقة فيه بنسبة تصل إلى 40% وتحسّن تركيز السكان ومزاجهم!',
      en: 'Smart natural daylight and ventilation design can cut a building’s energy use by up to 40% while measurably boosting focus and wellbeing!',
      fr: 'Une conception intelligente de la lumière naturelle réduit jusqu’à 40 % la consommation énergétique d’un bâtiment tout en améliorant le bien-être !',
    },
    dayInLife: {
      ar: [
        { time: '09:00', title: 'دراسة الموقع واحتياجات الزبون', desc: 'قراءة دفتر الشروط، تحليل اتجاه الشمس والرياح، واستكشاف أفكار المساحة.' },
        { time: '11:00', title: 'الرسم الأولي والنمذجة ثلاثية الأبعاد', desc: 'رسم المخططات (Plans) وبناء مجسم رقمي أو خشبي يوضح شكل المبنى وتدفق الحركة.' },
        { time: '14:30', title: 'اختيار المواد والتنسيق الهندسي', desc: 'مناقشة المواد والألوان والعزل مع المهندس المدني وفريق التصميم.' },
        { time: '16:30', title: 'مراجعة التصميم وتطوير التفاصيل', desc: 'تحديث المخططات بناءً على ملاحظات الفريق أو الزيارة الميدانية للموقع.' },
      ],
      en: [
        { time: '09:00', title: 'Site Study & Design Brief', desc: 'Analyze client needs, sunlight orientation, and spatial opportunities.' },
        { time: '11:00', title: 'Sketching & 3D Modeling', desc: 'Draft plans and construct digital or scale models to test circulation and volume.' },
        { time: '14:30', title: 'Materials & Engineering Sync', desc: 'Compare textures, insulation, and structure alongside engineers.' },
        { time: '16:30', title: 'Critique & Refinement', desc: 'Iterate details based on studio feedback or site observations.' },
      ],
      fr: [
        { time: '09:00', title: 'Analyse du site et cahier des charges', desc: 'Étudier les besoins clients, l’ensoleillement et les volumes.' },
        { time: '11:00', title: 'Esquisses et modélisation 3D', desc: 'Concevoir plans et maquettes physiques ou numériques.' },
        { time: '14:30', title: 'Matériaux et coordination technique', desc: 'Échanger avec les ingénieurs sur la structure et les matériaux.' },
        { time: '16:30', title: 'Revue critique et ajustements', desc: 'Affiner les détails suite aux retours d’atelier ou de chantier.' },
      ],
    },
    responsibilities: {
      ar: ['تحليل دفاتر الشروط واحتياجات مستعملي الفضاء', 'إنجاز الرسومات والمخططات المعمارية المبدئية والتنفيذية', 'بناء المجسمات الفيزيائية والنماذج ثلاثية الأبعاد', 'اختيار مواد البناء والإضاءة المناسبة والمستدامة', 'التنسيق مع المهندسين المدنيين والمقاولين', 'مراقبة جودة التنفيذ أثناء زيارات الورشات'],
      en: ['Analyze design briefs and user spatial needs', 'Draft conceptual and technical architectural plans', 'Build physical scale models and 3D visualizations', 'Select durable, sustainable materials and lighting', 'Coordinate with civil engineers and builders', 'Inspect design quality during site visits'],
      fr: ['Analyser les besoins d’usage et le site', 'Réaliser esquisses et plans techniques', 'Construire des maquettes et rendus 3D', 'Choisir des matériaux durables et esthétiques', 'Coordonner avec ingénieurs et entreprises', 'Suivre la qualité lors des visites de chantier'],
    },
    skills: {
      ar: ['التخيل الفضائي', 'الإبداع والتصميم', 'التفكير التحليلي والهندسي', 'قراءة المخططات', 'الاهتمام بالتفاصيل', 'التواصل البصري', 'الصبر والمثابرة'],
      en: ['Spatial Thinking', 'Design Creativity', 'Analytical Reasoning', 'Blueprint Reading', 'Attention to Detail', 'Visual Communication', 'Patience & Iteration'],
      fr: ['Vision spatiale', 'Créativité', 'Esprit analytique', 'Lecture de plans', 'Précision', 'Communication visuelle', 'Persévérance'],
    },
    tools: ['AutoCAD', 'Revit (BIM)', 'SketchUp', 'Rhino 3D', 'Lumion / Enscape', 'Physical Scale Models'],
    careerPaths: {
      ar: ['مهندس معماري مصمّم', 'مصمّم داخلي وديكور (Interior Designer)', 'مخطط عمراني وتطوير مدن', 'مختص نمذجة معمارية ثلاثية الأبعاد / BIM', 'مراقب ومشرف مشاريع بناء'],
      en: ['Architect', 'Interior Architect', 'Urban Planner', 'BIM / 3D Visualization Specialist', 'Project Supervision Lead'],
      fr: ['Architecte', 'Architecte d’intérieur', 'Urbaniste', 'Spécialiste BIM / 3D', 'Chef de projet chantier'],
    },
    environment: {
      ar: 'مكاتب الدراسات الهندسية والمعمارية، وكالات التصميم الداخلي، البلديات ومشاريع التخطيط، وورشات البناء.',
      en: 'Architecture studios, interior design practices, urban planning offices, and construction sites.',
      fr: 'Cabinets d’architecture, agences de design intérieur, urbanisme et chantiers.',
    },
    objectives: {
      ar: ['اكتشاف كيف يتحول دفتر شروط بسيط إلى مخطط ومجسم ملموس', 'التعرف على برامج التصميم والنمذجة المعتمدة في مكاتب العمارة', 'فهم التكامل بين الجمال الهندسي والتكلفة والواقع الإنشائي', 'استشعار بيئة العمل داخل الاستوديو والورشة'],
      en: ['See how a simple brief evolves into plans and scale models', 'Explore CAD, BIM, and 3D studio workflows', 'Balance aesthetic vision with practical structural reality', 'Experience both studio collaboration and site awareness'],
      fr: ['Voir un cahier des charges devenir plan et maquette', 'Découvrir AutoCAD, BIM et la 3D en pratique', 'Concilier esthétique et contraintes techniques', 'Ressentir la vie d’atelier et de chantier'],
    },
    fitChecks: {
      ar: ['عند دخولك مقهى أو مكتبة تلاحظ فورًا توزيع الإضاءة والمساحة والمواد', 'تستمتع بالرسم والتصميم وبناء الأشياء الملموسة أو النماذج', 'يجمع تفكيرك بين الحس الفني والدقة الهندسية'],
      en: ['When entering a room, you immediately notice light, layout, and materials', 'You enjoy sketching, building models, and crafting tangible ideas', 'Your mind enjoys blending artistic imagination with structured logic'],
      fr: ['Vous remarquez aussitôt la lumière, l’agencement et les matières d’un lieu', 'Vous aimez dessiner, concevoir et fabriquer des maquettes', 'Vous combinez sens artistique et rigueur technique'],
    },
  },

  webdev: {
    image: './images/webdev.svg',
    isIllustration: true,
    tagline: {
      ar: 'ابْنِ مواقع وتطبيقات يستخدمها آلاف الأشخاص يوميًا بأسطر كود واضحة وذكية.',
      en: 'Build interactive websites and apps used by thousands — one clean line of code at a time.',
      fr: 'Créez des sites et applications utilisés par des milliers de personnes grâce au code.',
    },
    overview: {
      ar: 'تطوير الويب هو صناعة التجارب الرقمية التي نعيش عليها يوميًا: المتاجر، المنصات التعليمية، التطبيقات السحابية، وأنظمة الشركات. ينقسم غالبًا إلى تطوير الواجهة الأمامية (Front-End) التي يراها المستخدم ويتفاعل معها، وتطوير الخلفية (Back-End) التي تدير البيانات والأمان والخوادم، وصولًا إلى المطوّر الشامل (Full-Stack).',
      en: 'Web development creates the digital platforms we rely on every day — from learning apps and online stores to cloud dashboards. It spans Front-End (what users see and touch), Back-End (data, APIs, and security), and Full-Stack engineering bringing both together.',
      fr: 'Le développement web conçoit les plateformes numériques du quotidien : boutiques, apps éducatives et outils cloud. Il couvre le Front-End (interface utilisateur), le Back-End (données, API et sécurité) et le Full-Stack.',
    },
    whyMatters: {
      ar: 'تطوير الويب من أكثر المهن طلبًا ومرونة في العالم؛ يمكنك العمل داخل شركة محلية أو دولية، عن بُعد، أو إطلاق مشروعك الرقمي الخاص من حاسوبك.',
      en: 'Web development is one of the world’s most versatile, in-demand skills — opening doors to tech teams, remote work, freelancing, and launching your own product.',
      fr: 'Le développement web est l’un des métiers les plus recherchés et flexibles : entreprise, télétravail, freelance ou création de votre propre produit.',
    },
    funFact: {
      ar: 'أكثر من 95% من كل المواقع النشطة على الإنترنت اليوم تعتمد على ثلاث لغات أساسية فقط للتواصل مع المتصفح: HTML وCSS وJavaScript!',
      en: 'Over 95% of all websites on the internet rely on the same core trio inside your browser: HTML, CSS, and JavaScript!',
      fr: 'Plus de 95 % des sites web dans le monde reposent sur le trio fondamental HTML, CSS et JavaScript !',
    },
    dayInLife: {
      ar: [
        { time: '09:30', title: 'تخطيط المهام التقنية', desc: 'مراجعة قائمة الميزات والأخطاء مع الفريق وتقسيم العمل إلى خطوات قابلة للتنفيذ.' },
        { time: '10:30', title: 'بناء الواجهة والبرمجة', desc: 'كتابة مكونات تفاعلية نظيفة وربطها بالبيانات وواجهات البرمجة (APIs).' },
        { time: '14:00', title: 'الاختبار وتصحيح الأخطاء (Debugging)', desc: 'تجربة التطبيق على الهاتف والحاسوب واكتشاف الحالات الخاصة وحلها.' },
        { time: '16:30', title: 'مراجعة الكود والنشر', desc: 'مناقشة التحسينات مع المطورين عبر GitHub ونشر التحديث للمستخدمين.' },
      ],
      en: [
        { time: '09:30', title: 'Sprint Check-In', desc: 'Review upcoming features and break technical goals into clear tasks.' },
        { time: '10:30', title: 'Build & Integrate', desc: 'Code clean UI components and wire them securely to APIs and databases.' },
        { time: '14:00', title: 'Testing & Debugging', desc: 'Test across mobile and desktop screens and solve tricky edge cases.' },
        { time: '16:30', title: 'Code Review & Deploy', desc: 'Share updates on GitHub, get peer feedback, and ship live improvements.' },
      ],
      fr: [
        { time: '09:30', title: 'Planification du sprint', desc: 'Découper les fonctionnalités en tâches claires avec l’équipe.' },
        { time: '10:30', title: 'Développement et intégration', desc: 'Coder des interfaces réactives et les connecter aux API.' },
        { time: '14:00', title: 'Tests et débogage', desc: 'Vérifier le rendu mobile/desktop et corriger les anomalies.' },
        { time: '16:30', title: 'Revue de code et déploiement', desc: 'Partager sur GitHub, échanger et mettre en ligne.' },
      ],
    },
    responsibilities: {
      ar: ['تصميم وبناء صفحات وواجهات سريعة ومتجاوبة مع الهاتف', 'ربط الواجهات بقواعد البيانات وواجهات API', 'اختبار سهولة الاستخدام والأداء وإمكانية الوصول', 'إصلاح الأخطاء التقنية وتحسين جودة الكود باستمرار', 'تأمين بيانات المستخدمين وحماية التطبيق', 'التعاون مع المصممين ومدراء المنتجات عبر Git'],
      en: ['Build fast, responsive user interfaces across devices', 'Connect front-end flows to APIs and databases', 'Test usability, performance, and accessibility', 'Debug issues and continuously refactor code quality', 'Protect user data and application security', 'Collaborate with designers and teams using Git'],
      fr: ['Concevoir des interfaces rapides et responsives', 'Connecter le front-end aux API et bases de données', 'Tester l’ergonomie et la performance', 'Déboguer et améliorer la qualité du code', 'Sécuriser les données utilisateurs', 'Collaborer avec designers et équipes via Git'],
    },
    skills: {
      ar: ['التفكير المنطقي', 'حل المشكلات', 'الفضول والتعلم المستمر', 'كتابة كود منظم', 'الانتباه لتجربة المستخدم', 'العمل الجماعي', 'الصبر في اكتشاف الأخطاء'],
      en: ['Logical Thinking', 'Problem Solving', 'Continuous Learning', 'Clean Architecture', 'UX Sensitivity', 'Team Collaboration', 'Debugging Patience'],
      fr: ['Logique', 'Résolution de problèmes', 'Apprentissage continu', 'Code structuré', 'Sensibilité UX', 'Collaboration', 'Patience'],
    },
    tools: ['VS Code', 'HTML / CSS / JS', 'React & TypeScript', 'Node.js & APIs', 'Git & GitHub', 'DevTools'],
    careerPaths: {
      ar: ['مطوّر واجهات أمامية (Front-End)', 'مطوّر خلفية وخوادم (Back-End)', 'مطوّر شامل (Full-Stack)', 'مهندس جودة واختبار البرمجيات', 'مختص تجربة المستخدم التقنية'],
      en: ['Front-End Developer', 'Back-End Engineer', 'Full-Stack Developer', 'QA & Test Engineer', 'UI Engineer'],
      fr: ['Développeur Front-End', 'Développeur Back-End', 'Développeur Full-Stack', 'Ingénieur QA / Tests', 'Ingénieur UI'],
    },
    environment: {
      ar: 'شركات التكنولوجيا والناشئة (Startups)، الوكالات الرقمية، أقسام المعلوماتية، أو العمل الحر عن بُعد.',
      en: 'Tech companies, startups, digital agencies, IT teams, or remote independent work.',
      fr: 'Entreprises tech, startups, agences digitales, services IT ou freelance à distance.',
    },
    objectives: {
      ar: ['استكشاف بنية مشروع ويب حقيقي من الملفات حتى النشر', 'بناء أو تعديل واجهة مصغرة بيدك مع موجّه محترف', 'فهم كيف يتعاون المطورون والمصممون لإخراج منتج متكامل', 'معرفة المسار التعليمي الأنسب لك إذا أردت التعمق في البرمجة'],
      en: ['Explore the anatomy of a real web app from code to launch', 'Tinker with a live interface alongside a practicing mentor', 'See how developers and designers collaborate daily', 'Map your next learning steps if coding excites you'],
      fr: ['Découvrir l’architecture d’un vrai projet web', 'Modifier une interface concrète avec un mentor', 'Voir la synergie développeur-designer', 'Tracer vos prochaines étapes d’apprentissage'],
    },
    fitChecks: {
      ar: ['تشعر بحماس كبير حين تحل لغزًا منطقيًا أو تصلح شيئًا معطّلًا', 'تحب فكرة بناء أداة أو موقع يستخدمه الناس بسهولة', 'تستمتع بتعلم أدوات وتقنيات جديدة باستمرار'],
      en: ['Solving a tricky logic puzzle genuinely energizes you', 'You love the idea of building tools people actually click and use', 'You enjoy picking up new digital tools and experimenting'],
      fr: ['Résoudre un casse-tête logique vous motive vraiment', 'Vous aimez créer des outils utiles et interactifs', 'Vous adorez explorer de nouvelles technologies'],
    },
  },

  graphic: {
    image: './images/graphic.svg',
    isIllustration: true,
    tagline: {
      ar: 'حوّل الرسائل المعقدة إلى هويات بصرية مذهلة تُفهم في لمحة وتبقى في الذاكرة.',
      en: 'Turn complex messages into unforgettable visual identities understood at a single glance.',
      fr: 'Transformez des messages en identités visuelles mémorables comprises en un regard.',
    },
    overview: {
      ar: 'التصميم الغرافيكي هو لغة التواصل البصري الحديثة: الشعارات، الهويات البصرية الكاملة، الملصقات، التغليف، واجهات الشبكات الاجتماعية، وتصميم المطبوعات. لا يتعلق الأمر بـ «التزيين» فقط، بل بالتفكير العميق في الخطوط والألوان والتوازن والتباين لإيصال شعور واضح وموثوق للجمهور.',
      en: 'Graphic design is the language of modern visual communication — logos, complete brand systems, packaging, posters, social campaigns, and editorial layouts. It’s never just decoration: it combines typography, color psychology, hierarchy, and iteration to make ideas unmistakable.',
      fr: 'Le design graphique façonne la communication visuelle : logos, identités de marque, packaging, affiches et réseaux sociaux. Bien plus que de l’esthétique, il associe typographie, couleurs et hiérarchie pour rendre chaque message clair et impactant.',
    },
    whyMatters: {
      ar: 'في عالم مزدحم بالمحتوى، تملك العلامة التجارية أقل من ثانيتين للفت الانتباه — وهنا يصنع المصمم الغرافيكي الفرق كله.',
      en: 'In a crowded digital world, a brand has less than two seconds to earn attention — and great design makes all the difference.',
      fr: 'Dans un monde saturé d’images, une marque a moins de deux secondes pour capter l’attention — le design fait toute la différence.',
    },
    funFact: {
      ar: 'يُجمع خبراء الهوية البصرية على أن اللون والخط قد يرفعان قدرة الجمهور على تذكّر أي علامة تجارية بنسبة تصل إلى 80%!',
      en: 'Brand researchers find that consistent color and typography can increase brand recognition by up to 80%!',
      fr: 'Les études montrent qu’une palette de couleurs et une typographie cohérentes améliorent la reconnaissance d’une marque jusqu’à 80 % !',
    },
    dayInLife: {
      ar: [
        { time: '09:30', title: 'فهم الطلب والبحث البصري', desc: 'قراءة موجز المشروع (Brief)، دراسة المنافسين، وبناء لوحة إلهام (Moodboard).' },
        { time: '11:00', title: 'التخطيط والتجربة الإبداعية', desc: 'رسم عدة مقترحات للشعار أو التصميم واختبار تناغم الخطوط والألوان.' },
        { time: '14:30', title: 'التطبيق على النماذج الواقعية', desc: 'عرض التصميم على أغلفة، بطاقات عمل، أو منشورات رقمية (Mockups).' },
        { time: '16:30', title: 'مراجعة الملاحظات والتحسين', desc: 'الاستماع لنقد فني بنّاء، صقل التفاصيل الدقيقة، وتجهيز الملفات النهائية.' },
      ],
      en: [
        { time: '09:30', title: 'Brief & Visual Research', desc: 'Unpack the project brief, study audiences, and curate a moodboard.' },
        { time: '11:00', title: 'Concept Sketching', desc: 'Explore multiple directions across layout, typography, and color palettes.' },
        { time: '14:30', title: 'Real-World Mockups', desc: 'Apply the identity to packaging, stationery, and digital feeds.' },
        { time: '16:30', title: 'Critique & Final Polish', desc: 'Refine spacing, contrast, and export crisp print/web assets.' },
      ],
      fr: [
        { time: '09:30', title: 'Brief et recherche visuelle', desc: 'Analyser le besoin client et créer un moodboard inspirant.' },
        { time: '11:00', title: 'Esquisses et pistes créatives', desc: 'Tester typographies, grilles et harmonies de couleurs.' },
        { time: '14:30', title: 'Mises en situation (Mockups)', desc: 'Décliner le design sur supports imprimés et digitaux.' },
        { time: '16:30', title: 'Retours et finitions', desc: 'Affiner les détails et préparer les fichiers finaux.' },
      ],
    },
    responsibilities: {
      ar: ['تحليل أهداف العميل وتحويلها إلى اتجاه بصري واضح', 'تصميم الشعارات والهويات البصرية المتكاملة', 'اختيار الخطوط ولوحات الألوان المتناغمة', 'إعداد منشورات السوشيال ميديا والمطبوعات والتغليف', 'عرض النماذج (Mockups) وشرح القرارات التصميمية', 'تقبل الملاحظات وتطوير التصاميم حتى النتيجة المثلى'],
      en: ['Translate client briefs into clear visual directions', 'Design logos and cohesive brand identities', 'Pair expressive typography with balanced color palettes', 'Create social assets, print layouts, and packaging', 'Present mockups and defend design rationale clearly', 'Iterate gracefully on constructive creative feedback'],
      fr: ['Traduire un brief en direction artistique', 'Créer logos et identités visuelles complètes', 'Associer typographies et palettes harmonieuses', 'Produire supports digitaux, print et packaging', 'Présenter ses choix via des mockups', 'Affiner le travail grâce aux retours clients'],
    },
    skills: {
      ar: ['الإبداع البصري', 'الإحساس بالألوان والتكوين', 'إتقان الخطوط (Typography)', 'التواصل والاستماع', 'الانتباه للتفاصيل الدقيقة', 'تقبل النقد البنّاء', 'إدارة المواعيد'],
      en: ['Visual Creativity', 'Color & Composition', 'Typography Craft', 'Active Listening', 'Micro-Detail Eye', 'Receiving Critique', 'Deadline Discipline'],
      fr: ['Créativité visuelle', 'Couleur & composition', 'Typographie', 'Écoute client', 'Sens du détail', 'Esprit critique', 'Respect des délais'],
    },
    tools: ['Adobe Illustrator', 'Adobe Photoshop', 'Figma', 'Adobe InDesign', 'Procreate', 'Brand Guidelines Systems'],
    careerPaths: {
      ar: ['مصمم غرافيك وهويات بصرية', 'مدير فني (Art Director)', 'مصمم تغليف ومنتجات', 'مصمم واجهات UI/UX', 'مصمم موشن غرافيك'],
      en: ['Brand & Graphic Designer', 'Art Director', 'Packaging Designer', 'UI/UX Designer', 'Motion Graphics Artist'],
      fr: ['Designer graphique / Branding', 'Directeur artistique', 'Designer packaging', 'Designer UI/UX', 'Motion designer'],
    },
    environment: {
      ar: 'استوديوهات التصميم والهوية البصرية، وكالات الإعلان والتسويق، فرق التصميم داخل الشركات، والعمل الحر.',
      en: 'Design studios, branding boutiques, ad agencies, in-house teams, and freelance practice.',
      fr: 'Studios de design, agences créatives, équipes internes et activité freelance.',
    },
    objectives: {
      ar: ['فهم كيف يفكر المصمم المحترف قبل فتح برامج التصميم', 'تجربة بناء اتجاه بصري بسيط لمشروع أو علامة تجارية', 'التعرف على الفرق بين التصميم الجميل والتصميم الفعّال', 'تعلم كيفية عرض عملك واستقبال الملاحظات بثقة'],
      en: ['Learn how pros think strategically before opening software', 'Practice crafting a mini visual direction from a brief', 'Distinguish decorative art from purposeful design', 'Present ideas and receive creative feedback with confidence'],
      fr: ['Comprendre la réflexion stratégique avant le logiciel', 'Créer une mini direction visuelle à partir d’un brief', 'Distinguer décoration et design efficace', 'Présenter ses idées et accueillir les retours'],
    },
    fitChecks: {
      ar: ['تلفت انتباهك الشعارات وتنسيق القوائم وألوان أغلفة المنتجات أينما ذهبت', 'تشعر بمتعة حين تنظم الفوضى البصرية وتجعلها جميلة وواضحة', 'تحب التعبير عن الأفكار بالصورة أكثر من النصوص الطويلة'],
      en: ['You notice logos, menu layouts, and packaging colors everywhere you go', 'You feel deep satisfaction turning visual clutter into crisp clarity', 'You prefer expressing ideas visually over writing long memos'],
      fr: ['Vous remarquez logos, affiches et packagings partout', 'Vous aimez transformer le désordre visuel en clarté', 'Vous exprimez vos idées plus volontiers par l’image'],
    },
  },

  marketing: {
    image: './images/marketing.svg',
    isIllustration: true,
    tagline: {
      ar: 'ادمج الإبداع بتحليل البيانات لتوصل القيمة الحقيقية إلى الجمهور المناسب في الوقت المناسب.',
      en: 'Blend creativity with data to connect real value with the right audience at the right moment.',
      fr: 'Alliez créativité et données pour connecter chaque idée au bon public au bon moment.',
    },
    overview: {
      ar: 'التسويق الرقمي هو المحرّك الذي يجعل الناس يكتشفون المنتجات والأفكار والمشاريع عبر الإنترنت. يجمع بين فهم سلوك المستهلك، كتابة المحتوى الجذاب، إدارة منصات التواصل الاجتماعي، الإعلانات الممولة، تحسين الظهور في محركات البحث (SEO)، وقياس النتائج بالأرقام لتطوير الحملات باستمرار.',
      en: 'Digital marketing is the engine that helps people discover products, ideas, and brands online. It weaves together audience psychology, compelling content, social media strategy, paid campaigns, search visibility (SEO), and real-time analytics to measure and improve results.',
      fr: 'Le marketing numérique permet au public de découvrir produits, marques et idées en ligne. Il combine psychologie d’audience, création de contenu, réseaux sociaux, publicités, SEO et analyse de données pour optimiser chaque campagne.',
    },
    whyMatters: {
      ar: 'أجمل منتج في العالم لا ينجح إذا لم يسمع به أحد — لذلك يحتاج كل مشروع رقمي أو تقليدي إلى عقول تسويقية ذكية ومبدعة.',
      en: 'Even the best product won’t succeed if nobody hears about it — making sharp, ethical marketers essential to every modern business.',
      fr: 'Même le meilleur produit ne réussit pas sans visibilité : les marketeurs créatifs et analytiques sont indispensables.',
    },
    funFact: {
      ar: 'الحملات التي تحكي قصة إنسانية حقيقية تحقّق تفاعلًا وتذكّرًا للعلامة التجارية أعلى بمرّات مقارنة بالإعلانات التي تركز على البيع المباشر فقط!',
      en: 'Campaigns rooted in genuine human stories earn far stronger engagement and recall than hard-sell ads alone!',
      fr: 'Les campagnes fondées sur une histoire humaine vraie génèrent bien plus d’engagement que la publicité purement promotionnelle !',
    },
    dayInLife: {
      ar: [
        { time: '09:30', title: 'فهم الجمهور والاتجاهات', desc: 'متابعة تفاعل المتابعين، أسئلة الزبائن، والترندات المناسبة لهوية العلامة.' },
        { time: '11:00', title: 'تخطيط المحتوى والحملة', desc: 'كتابة أفكار المنشورات، رسائل الإعلانات، وتنسيق التصوير مع فريق التصميم.' },
        { time: '14:30', title: 'إطلاق الحملات ومتابعتها', desc: 'إدارة الإعلانات الرقمية ومراقبة وصولها للجمهور المستهدف بدقة.' },
        { time: '16:30', title: 'قراءة البيانات وتحسين الأداء', desc: 'مراجعة أرقام الوصول والنقرات والتحويلات واقتراح تعديلات ذكية.' },
      ],
      en: [
        { time: '09:30', title: 'Audience Pulse & Trends', desc: 'Review comments, customer questions, and relevant trends.' },
        { time: '11:00', title: 'Content & Campaign Planning', desc: 'Draft hooks, campaign briefs, and collaborate with designers.' },
        { time: '14:30', title: 'Launch & Distribution', desc: 'Schedule social content and monitor targeted ad placements.' },
        { time: '16:30', title: 'Analytics & Optimization', desc: 'Read reach, click, and conversion metrics to sharpen next week’s plan.' },
      ],
      fr: [
        { time: '09:30', title: 'Veille et écoute audience', desc: 'Analyser commentaires, besoins clients et tendances.' },
        { time: '11:00', title: 'Plan de contenu', desc: 'Rédiger les messages et briefer l’équipe créative.' },
        { time: '14:30', title: 'Diffusion et campagnes', desc: 'Programmer les publications et suivre les campagnes.' },
        { time: '16:30', title: 'Analyse des résultats', desc: 'Étudier la portée et les conversions pour optimiser.' },
      ],
    },
    responsibilities: {
      ar: ['دراسة الجمهور المستهدف وسلوك المستهلكين', 'إعداد خطط المحتوى والتقويم الشهري للنشر', 'صياغة رسائل تسويقية مقنعة وواضحة', 'إدارة حملات السوشيال ميديا والإعلانات الرقمية', 'تحليل مؤشرات الأداء (الوصول، التفاعل، المبيعات)', 'التنسيق مع فرق التصميم والإنتاج والمبيعات'],
      en: ['Research target audiences and customer insights', 'Build monthly content calendars and campaign plans', 'Write clear, persuasive copy across channels', 'Manage social presence and targeted ad campaigns', 'Measure KPIs (reach, engagement, conversions)', 'Coordinate tightly with design, video, and sales teams'],
      fr: ['Étudier l’audience cible et ses attentes', 'Construire le calendrier éditorial et les campagnes', 'Rédiger des messages clairs et convaincants', 'Piloter réseaux sociaux et publicités ciblées', 'Mesurer portée, engagement et conversions', 'Collaborer avec design, vidéo et ventes'],
    },
    skills: {
      ar: ['فهم نفسية الجمهور', 'الكتابة الإبداعية والإقناع', 'التحليل وقراءة الأرقام', 'الابتكار والمرونة', 'التخطيط والتنظيم', 'التواصل السريع', 'التفكير الاستراتيجي'],
      en: ['Audience Empathy', 'Persuasive Copywriting', 'Data Analysis', 'Creative Agility', 'Campaign Planning', 'Communication', 'Strategic Thinking'],
      fr: ['Empathie audience', 'Rédaction persuasive', 'Analyse de données', 'Agilité créative', 'Planification', 'Communication', 'Vision stratégique'],
    },
    tools: ['Meta Business Suite', 'Google Analytics', 'Canva / Figma', 'Google Ads', 'SEO Tools', 'Notion / Content Calendars'],
    careerPaths: {
      ar: ['مختص تسويق رقمي', 'مدير مجتمعات وشبكات تواصل (Community Manager)', 'كاتب محتوى تسويقي (Copywriter)', 'مختص إعلانات ممولة ونمو (Media Buyer)', 'مختص تحسين محركات البحث (SEO)'],
      en: ['Digital Marketing Specialist', 'Social Media / Community Manager', 'Copywriter & Content Strategist', 'Performance / Ads Specialist', 'SEO Analyst'],
      fr: ['Spécialiste marketing digital', 'Community manager', 'Concepteur-rédacteur', 'Traffic / Ads manager', 'Consultant SEO'],
    },
    environment: {
      ar: 'وكالات التسويق والإعلان، شركات التجارة الإلكترونية، الشركات الناشئة، والعلامات التجارية الحديثة.',
      en: 'Marketing agencies, e-commerce teams, startups, and modern consumer brands.',
      fr: 'Agences marketing, e-commerce, startups et marques modernes.',
    },
    objectives: {
      ar: ['فهم كيف تُخطط حملة رقمية ناجحة من الفكرة إلى القياس', 'التعرف على الفرق بين المحتوى العشوائي والاستراتيجية الحقيقية', 'تجربة تحليل جمهور وصياغة رسالة تسويقية واضحة', 'اكتشاف الجانب الأقرب لك: الإبداع وكتابة المحتوى أم تحليل الأرقام'],
      en: ['Trace how a digital campaign moves from idea to measurement', 'Distinguish random posting from real strategy', 'Practice defining an audience and sharpening a key message', 'Discover if you lean creative, analytical, or both'],
      fr: ['Comprendre une campagne de l’idée à la mesure', 'Distinguer publication spontanée et vraie stratégie', 'Définir une cible et un message clé', 'Identifier votre profil créatif ou analytique'],
    },
    fitChecks: {
      ar: ['تفهم بسرعة لماذا ينجح إعلان معين ولماذا يفشل آخر', 'تستمتع بالجمع بين الأفكار الإبداعية ومشاهدة الأرقام وهي ترتفع', 'تتابع تطورات الشبكات الرقمية وسلوك الناس بفضول'],
      en: ['You quickly sense why one ad clicks while another gets skipped', 'You enjoy pairing creative ideas with watching real metrics grow', 'You’re curious about digital culture and how people make choices'],
      fr: ['Vous comprenez vite pourquoi une campagne capte l’attention', 'Vous aimez marier créativité et résultats chiffrés', 'Vous observez avec curiosité les usages numériques'],
    },
  },

  journalism: {
    image: './images/journalism.svg',
    isIllustration: true,
    tagline: {
      ar: 'اسأل الأسئلة المهمة، تحقّق من الحقيقة، وارْوِ القصص التي تُنير المجتمع.',
      en: 'Ask the questions that matter, verify the facts, and tell stories that inform society.',
      fr: 'Posez les bonnes questions, vérifiez les faits et racontez des histoires qui éclairent.',
    },
    overview: {
      ar: 'الصحافة والإعلام هي مهنة البحث عن المعلومة الموثوقة وتقديمها للجمهور بوضوح ونزاهة. تشمل الصحافة المكتوبة والرقمية، التلفزيون والإذاعة، البودكاست الوثائقي، التحقق من الأخبار (Fact-Checking)، وإجراء المقابلات الميدانية. في عصر السرعة والأخبار المضللة، يصبح الصحفي المسؤول حارسًا للمصداقية والوعي العام.',
      en: 'Journalism and media center on uncovering reliable facts and sharing them clearly and ethically — spanning digital & print reporting, TV/radio broadcasting, documentary podcasts, interviews, and fact-checking. In an age of rapid misinformation, responsible journalists safeguard public trust.',
      fr: 'Le journalisme et les médias reposent sur la recherche d’informations fiables transmises avec clarté et éthique : presse écrite et digitale, radio/TV, podcasts, interviews et fact-checking. À l’ère de la désinformation, le journaliste protège la confiance du public.',
    },
    whyMatters: {
      ar: 'مع تدفق ملايين الأخبار يوميًا، ترتفع قيمة الإعلاميين القادرين على التحقق، التحليل العميق، والسرد الواضح المتوازن.',
      en: 'With millions of posts competing for attention every day, trustworthy reporters who verify, explain, and contextualize are more vital than ever.',
      fr: 'Face au flux continu d’informations, les journalistes capables de vérifier, contextualiser et expliquer avec rigueur sont essentiels.',
    },
    funFact: {
      ar: 'من أشهر القواعد الذهبية في غرف الأخبار العالمية: «القاعدة الهرمية المقلوبة» — ضع أهم حقيقة في أول سطرين، ثم التفاصيل فالسياق!',
      en: 'Newsrooms worldwide rely on the “Inverted Pyramid”: put the most vital verified fact in the very first lines, then details, then background!',
      fr: 'Les rédactions appliquent la « pyramide inversée » : l’essentiel vérifié dès les premières lignes, puis les détails et le contexte !',
    },
    dayInLife: {
      ar: [
        { time: '09:00', title: 'اجتماع هيئة التحرير', desc: 'اقتراح المواضيع، مناقشة زوايا المعالجة، وتوزيع التكليفات الميدانية.' },
        { time: '11:00', title: 'البحث والمقابلات الميدانية', desc: 'تحضير أسئلة دقيقة، التواصل مع المصادر، وتوثيق التصريحات والوقائع.' },
        { time: '14:00', title: 'التحقق من المعلومات والصياغة', desc: 'مراجعة دقة كل معلومة من أكثر من مصدر وكتابة المقال أو السكريبت بوضوح.' },
        { time: '16:30', title: 'المراجعة التحريرية والنشر', desc: 'اختيار العنوان المناسب، تنسيق المادة مع فريق الفيديو أو الرقمي، ومتابعة النشر.' },
      ],
      en: [
        { time: '09:00', title: 'Editorial Pitch Meeting', desc: 'Pitch angles, prioritize stories, and assign reporting leads.' },
        { time: '11:00', title: 'Research & Interviews', desc: 'Prepare sharp questions, meet sources, and gather accurate quotes.' },
        { time: '14:00', title: 'Fact-Checking & Drafting', desc: 'Cross-check sources and shape clear, balanced articles or scripts.' },
        { time: '16:30', title: 'Editing & Publishing', desc: 'Sharpen headlines, coordinate visuals/audio, and publish responsibly.' },
      ],
      fr: [
        { time: '09:00', title: 'Conférence de rédaction', desc: 'Proposer les angles, prioriser les sujets et répartir le terrain.' },
        { time: '11:00', title: 'Enquête et interviews', desc: 'Préparer les questions, interroger les sources et recueillir les faits.' },
        { time: '14:00', title: 'Vérification et rédaction', desc: 'Croiser les sources et rédiger un récit clair et équilibré.' },
        { time: '16:30', title: 'Relecture et diffusion', desc: 'Travailler le titre, associer médias/son et publier.' },
      ],
    },
    responsibilities: {
      ar: ['البحث عن القصص والمواضيع التي تهم الجمهور', 'تحضير أسئلة مقابلات ذكية ومهنية', 'التحقق الدقيق من صحة المصادر والمعلومات', 'كتابة المقالات والتقارير والسكريبتات بلغة واضحة', 'احترام أخلاقيات الصحافة والتوازن والموضوعية', 'التعاون مع فرق التصوير والمونتاج والإعلام الرقمي'],
      en: ['Discover relevant stories that matter to communities', 'Prepare sharp, respectful interview questions', 'Verify sources, claims, and visual authenticity', 'Write crisp articles, scripts, and digital summaries', 'Uphold journalistic ethics, fairness, and balance', 'Work alongside camera, audio, and digital newsroom teams'],
      fr: ['Repérer les sujets utiles au public', 'Préparer des interviews précises et respectueuses', 'Vérifier sources, chiffres et authenticité', 'Rédiger articles, scripts et formats digitaux', 'Respecter déontologie, équilibre et objectivité', 'Collaborer avec photo, vidéo et rédaction digitale'],
    },
    skills: {
      ar: ['الكتابة والسرد', 'التفكير النقدي', 'الفضول المعرفي', 'التحقق والتمحيص', 'الإنصات الذكي', 'الجرأة والأخلاق المهنية', 'العمل وفق المواعيد'],
      en: ['Clear Writing', 'Critical Thinking', 'Intellectual Curiosity', 'Fact-Checking', 'Active Listening', 'Ethical Integrity', 'Deadline Agility'],
      fr: ['Rédaction claire', 'Esprit critique', 'Curiosité', 'Vérification des faits', 'Écoute active', 'Déontologie', 'Réactivité'],
    },
    tools: ['CMS & Publishing Platforms', 'Fact-Checking Tools', 'Voice Recorders & Mics', 'Audio / Podcast Editors', 'Newsroom Planning Boards'],
    careerPaths: {
      ar: ['صحفي ميداني واستقصائي', 'مقدم برامج / مذيع راديو وتلفزيون', 'محرر رقمي وصانع بودكاست', 'مختص تحقق من الأخبار (Fact-Checker)', 'مسؤول تواصل إعلامي وعلاقات عامة'],
      en: ['Field / Investigative Reporter', 'TV / Radio Presenter', 'Digital Editor & Podcaster', 'Fact-Checker', 'Media & PR Specialist'],
      fr: ['Journaliste terrain / investigation', 'Présentateur TV / Radio', 'Rédacteur digital / Podcast', 'Fact-checker', 'Chargé de relations médias'],
    },
    environment: {
      ar: 'غرف الأخبار، الصحف والمنصات الرقمية، الإذاعات والقنوات التلفزيونية، وشركات إنتاج البودكاست.',
      en: 'Newsrooms, digital publications, radio/TV broadcasters, and documentary podcast studios.',
      fr: 'Rédactions, médias numériques, radios/TV et studios de podcasts documentaires.',
    },
    objectives: {
      ar: ['فهم الإيقاع الحي داخل غرفة أخبار حقيقية', 'التعرف على منهجية التحقق من المعلومة قبل نشرها', 'تجربة إعداد أسئلة مقابلة وبناء زاوية صحفية جذابة', 'اكتشاف القالب الإعلامي الأقرب لشخصيتك: مكتوب أم مسموع أم مرئي'],
      en: ['Experience the live rhythm of an editorial newsroom', 'Learn practical verification habits before publishing', 'Practice crafting interview questions and story angles', 'Find your natural medium: print, audio, or video storytelling'],
      fr: ['Vivre le rythme réel d’une rédaction', 'Acquérir des réflexes de vérification avant publication', 'Préparer des questions d’interview et un angle clair', 'Trouver votre format : écrit, audio ou vidéo'],
    },
    fitChecks: {
      ar: ['تطرح دائمًا أسئلة «لماذا؟» و«كيف؟» وتتحقق مما تقرأه قبل مشاركته', 'تحب الاستماع لقصص الناس ونقلها بلغة مشوّقة ومفهومة', 'تشعر بمسؤولية ورغبة في تقديم محتوى صادق يضيف قيمة للمجتمع'],
      en: ['You instinctively ask “why?” and verify posts before sharing them', 'You love listening to real people and telling their stories clearly', 'You care deeply about truth, fairness, and informing others'],
      fr: ['Vous vous demandez toujours « pourquoi ? » et vérifiez avant de partager', 'Vous aimez écouter les gens et raconter leurs histoires', 'Vous attachez de l’importance à l’exactitude et à l’utilité publique'],
    },
  },
};
