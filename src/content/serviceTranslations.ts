import type { Service } from "@/content/services";

type ServiceCopy = Pick<
  Service,
  "title" | "desc" | "who" | "cardTitle" | "cardDescription" | "intro" | "faq"
>;

type Locale = "fr" | "es" | "de" | "ar";

const translatedServices: Record<Locale, Record<string, ServiceCopy>> = {
  fr: {
    individual: {
      title: "Conseil individuel et psychothérapie",
      desc: "Un espace bienveillant pour parler de votre bien-être émotionnel, des changements de vie, de l'anxiété, de la baisse de moral, du stress, du deuil et d'autres préoccupations personnelles.",
      who: "Adultes et personnes souhaitant un accompagnement professionnel.",
      cardTitle: "Conseil individuel",
      cardDescription: "Un espace confidentiel et bienveillant pour aborder les difficultés personnelles, les émotions et les transitions de vie.",
      intro: "Le conseil individuel offre un espace privé et sans précipitation pour parler de ce qui vous préoccupe. Que vous veniez pour une difficulté précise ou pour mieux vous comprendre, l'accompagnement commence par l'écoute et avance à votre rythme.",
      faq: [{ q: "Faut-il une raison particulière pour venir ?", a: "Non. Que vous veniez pour une difficulté précise ou pour mieux vous comprendre, l'accompagnement commence par l'écoute." }]
    },
    family: {
      title: "Accompagnement des couples et des familles",
      desc: "Un accompagnement face aux difficultés relationnelles, de communication et familiales, à la parentalité et aux transitions difficiles.",
      who: "Couples, parents et familles.",
      cardTitle: "Couples et familles",
      cardDescription: "Un accompagnement pour les relations, la communication, la dynamique familiale et les difficultés partagées.",
      intro: "L'accompagnement des couples et des familles offre un cadre pour que chacun soit entendu, comprendre les habitudes de communication et décider ensemble des changements souhaités. Les séances peuvent réunir un couple, une partie de la famille ou toute la famille, selon ce qui est convenu avec l'équipe.",
      faq: [{ q: "Qui participe aux séances ?", a: "Les séances peuvent réunir un couple, une partie de la famille ou toute la famille, selon ce qui est convenu avec l'équipe." }]
    },
    children: {
      title: "Services pour enfants et adolescents",
      desc: "Un accompagnement et des évaluations adaptés au développement des enfants et des jeunes, avec la participation de la famille lorsque cela convient.",
      who: "Enfants, adolescents, parents et tuteurs.",
      cardTitle: "Accompagnement des jeunes",
      cardDescription: "Un accompagnement psychologique adapté à l'âge des enfants, des adolescents et de leur famille.",
      intro: "L'accompagnement des enfants et des jeunes tient compte de leur âge, de leur développement et de leur situation. Les parents ou tuteurs participent lorsque cela convient, et l'équipe explique le déroulement avant toute organisation.",
      faq: [{ q: "Les parents ou tuteurs participent-ils ?", a: "Les parents ou tuteurs participent lorsque cela convient. L'équipe explique le déroulement avant toute organisation." }]
    },
    assessments: {
      title: "Évaluations psychologiques et développementales",
      desc: "Demandes d'évaluation concernant les apprentissages, l'attention, le développement et le fonctionnement psychologique. Le type d'évaluation est déterminé après une consultation professionnelle.",
      who: "Enfants, adolescents et adultes, selon l'évaluation.",
      cardTitle: "Évaluations psychologiques",
      cardDescription: "Des évaluations pour mieux comprendre les besoins liés aux apprentissages, au développement et à la psychologie.",
      intro: "Une évaluation permet de comprendre de façon structurée le fonctionnement d'une personne et les suites qui pourraient être utiles. L'évaluation appropriée dépend de la question posée ; chaque demande commence donc par une consultation professionnelle, et non par une formule prédéfinie.",
      faq: [{ q: "Comment choisir l'évaluation appropriée ?", a: "L'évaluation est déterminée après une consultation professionnelle, car elle dépend de la question posée." }]
    },
    groups: {
      title: "Accompagnement de groupe",
      desc: "Un groupe animé par un professionnel peut permettre d'apprendre, de créer des liens et de développer des stratégies d'adaptation communes.",
      who: "Groupes constitués autour d'un besoin adapté.",
      cardTitle: "Accompagnement de groupe",
      cardDescription: "Des séances de groupe animées et constituées autour d'un besoin adapté.",
      intro: "L'accompagnement de groupe réunit des personnes autour d'un animateur pour apprendre, créer des liens et développer des stratégies d'adaptation communes. Les groupes sont constitués selon les besoins ; demandez à l'équipe quels groupes sont actuellement prévus.",
      faq: [{ q: "Quand les groupes ont-ils lieu ?", a: "Les groupes sont constitués autour d'un besoin adapté. Demandez à l'équipe quels groupes sont actuellement prévus." }]
    },
    workplace: {
      title: "Bien-être au travail et EAP",
      desc: "Conseil, évaluations psychométriques et interventions en milieu professionnel pour le bien-être des employés et l'efficacité des organisations, sur site ou au cabinet.",
      who: "Entreprises, écoles, ONG et institutions.",
      cardTitle: "Bien-être au travail",
      cardDescription: "Programmes d'aide aux employés, conseil et interventions en milieu professionnel pour les organisations.",
      intro: "Un programme d'aide aux employés offre au personnel un accès confidentiel à un accompagnement et aide l'organisation à agir davantage pour le bien-être. Equilinks fournit des services EAP depuis 2011, sur site ou au cabinet. Les informations individuelles des employés ne sont jamais communiquées aux employeurs.",
      faq: [
        { q: "Les informations sur les employés sont-elles communiquées à l'employeur ?", a: "Non. Les informations individuelles des employés ne sont jamais communiquées aux employeurs." },
        { q: "Comment les services sont-ils organisés ?", a: "Les services sont assurés sur le site de votre organisation ou au cabinet de Sakumono, selon ce qui est convenu avant le début du programme." }
      ]
    }
  },
  es: {
    individual: {
      title: "Orientación individual y psicoterapia",
      desc: "Un espacio de apoyo para hablar del bienestar emocional, los cambios vitales, la ansiedad, el bajo estado de ánimo, el estrés, el duelo y otras preocupaciones personales.",
      who: "Personas adultas que buscan apoyo profesional.",
      cardTitle: "Orientación individual",
      cardDescription: "Un espacio confidencial y de apoyo para explorar dificultades personales, emociones y transiciones vitales.",
      intro: "La orientación individual ofrece un espacio privado y sin prisas para hablar de lo que le preocupa. Tanto si acude por algo concreto como si desea comprenderse mejor, el proceso empieza escuchándole y avanza a su ritmo.",
      faq: [{ q: "¿Necesito un motivo concreto para acudir?", a: "No. Tanto si acude por algo concreto como si desea comprenderse mejor, el proceso empieza escuchándole." }]
    },
    family: {
      title: "Apoyo para parejas y familias",
      desc: "Apoyo ante dificultades de pareja, comunicación y dinámica familiar, crianza y transiciones difíciles.",
      who: "Parejas, madres y padres, y familias.",
      cardTitle: "Parejas y familias",
      cardDescription: "Apoyo para las relaciones, la comunicación, la dinámica familiar y los retos compartidos.",
      intro: "El trabajo con parejas y familias ofrece un espacio estructurado para que cada persona pueda expresarse, comprender los patrones de comunicación y decidir qué cambios necesita. Las sesiones pueden incluir a una pareja, parte de la familia o a toda la familia, según lo acuerde con el equipo.",
      faq: [{ q: "¿Quién participa en las sesiones?", a: "Las sesiones pueden incluir a una pareja, parte de la familia o a toda la familia, según lo acuerde con el equipo." }]
    },
    children: {
      title: "Servicios para niños y adolescentes",
      desc: "Apoyo y evaluaciones adaptados al desarrollo de niños y jóvenes, con participación familiar cuando sea adecuado.",
      who: "Niños, adolescentes, padres, madres y tutores.",
      cardTitle: "Apoyo a niños y jóvenes",
      cardDescription: "Apoyo psicológico adecuado a la edad de niños, adolescentes y sus familias.",
      intro: "El apoyo a niños y jóvenes se adapta a su edad, desarrollo y circunstancias. Los padres, madres o tutores participan cuando corresponde, y el equipo explica el proceso antes de organizar nada.",
      faq: [{ q: "¿Participan los padres o tutores?", a: "Los padres, madres o tutores participan cuando corresponde. El equipo explica el proceso antes de organizar nada." }]
    },
    assessments: {
      title: "Evaluaciones psicológicas y del desarrollo",
      desc: "Consultas de evaluación relacionadas con el aprendizaje, la atención, el desarrollo y el funcionamiento psicológico. La evaluación adecuada se determina tras una consulta profesional.",
      who: "Niños, adolescentes y personas adultas, según la evaluación.",
      cardTitle: "Evaluaciones psicológicas",
      cardDescription: "Evaluaciones para comprender mejor las necesidades de aprendizaje, desarrollo y salud psicológica.",
      intro: "Una evaluación permite comprender de forma estructurada cómo funciona una persona y qué podría ayudarle. La evaluación adecuada depende de la pregunta planteada, por eso cada consulta comienza con una conversación profesional y no con un paquete fijo.",
      faq: [{ q: "¿Cómo se elige la evaluación adecuada?", a: "La evaluación adecuada se determina tras una consulta profesional, porque depende de la pregunta que se quiera responder." }]
    },
    groups: {
      title: "Apoyo grupal",
      desc: "Un grupo facilitado puede ofrecer oportunidades para aprender, conectar y desarrollar estrategias compartidas para afrontar dificultades.",
      who: "Grupos organizados en torno a una necesidad adecuada.",
      cardTitle: "Apoyo grupal",
      cardDescription: "Sesiones grupales facilitadas y organizadas en torno a una necesidad adecuada.",
      intro: "El apoyo grupal reúne a personas con una persona facilitadora para aprender, conectar y desarrollar estrategias compartidas. Los grupos se organizan según las necesidades; consulte al equipo qué grupos están previstos.",
      faq: [{ q: "¿Cuándo se reúnen los grupos?", a: "Los grupos se organizan en torno a una necesidad adecuada. Pregunte al equipo qué grupos están previstos." }]
    },
    workplace: {
      title: "Bienestar laboral y EAP",
      desc: "Orientación, evaluaciones psicométricas e intervenciones laborales para el bienestar del personal y la eficacia organizativa, en las instalaciones o en el centro.",
      who: "Empresas, escuelas, ONG e instituciones.",
      cardTitle: "Bienestar laboral",
      cardDescription: "Programas de asistencia al empleado, orientación e intervenciones laborales para organizaciones.",
      intro: "Un programa de asistencia al empleado ofrece al personal una vía confidencial de apoyo y ayuda a la organización a cuidar mejor su bienestar. Equilinks ofrece servicios EAP desde 2011, en las instalaciones o en el centro. Nunca se comparte con empleadores información individual de los empleados.",
      faq: [
        { q: "¿Se comparte con la empresa información de los empleados?", a: "No. Nunca se comparte con los empleadores información individual de los empleados." },
        { q: "¿Cómo se organizan los servicios?", a: "Se prestan en las instalaciones de la organización o en el centro de Sakumono, según se acuerde antes de iniciar el programa." }
      ]
    }
  },
  de: {
    individual: {
      title: "Einzelberatung und Psychotherapie",
      desc: "Ein unterstützender Rahmen für Gespräche über emotionales Wohlbefinden, Veränderungen im Leben, Ängste, gedrückte Stimmung, Stress, Trauer und persönliche Anliegen.",
      who: "Erwachsene, die professionelle Unterstützung suchen.",
      cardTitle: "Einzelberatung",
      cardDescription: "Ein vertraulicher, unterstützender Raum für persönliche Herausforderungen, Gefühle und Lebensübergänge.",
      intro: "Die Einzelberatung bietet einen geschützten, ruhigen Rahmen, um über Ihre Anliegen zu sprechen. Ob Sie wegen eines bestimmten Themas kommen oder sich selbst besser verstehen möchten: Wir hören zunächst zu und richten das Tempo nach Ihnen.",
      faq: [{ q: "Brauche ich einen bestimmten Grund für ein Gespräch?", a: "Nein. Ob Sie wegen eines bestimmten Themas kommen oder sich selbst besser verstehen möchten: Wir hören zunächst zu." }]
    },
    family: {
      title: "Unterstützung für Paare und Familien",
      desc: "Unterstützung bei Beziehungsthemen, Kommunikation, Familiendynamik, Erziehungsfragen und schwierigen Veränderungen.",
      who: "Paare, Eltern und Familien.",
      cardTitle: "Paare und Familien",
      cardDescription: "Unterstützung bei Beziehungen, Kommunikation, Familiendynamik und gemeinsamen Herausforderungen.",
      intro: "Die Arbeit mit Paaren und Familien bietet einen strukturierten Rahmen, in dem alle gehört werden, Kommunikationsmuster verständlich werden und gemeinsame Veränderungen besprochen werden können. Je nach Vereinbarung nehmen ein Paar, einzelne Familienmitglieder oder die ganze Familie teil.",
      faq: [{ q: "Wer nimmt an den Sitzungen teil?", a: "Je nach Vereinbarung nehmen ein Paar, einzelne Familienmitglieder oder die ganze Familie teil." }]
    },
    children: {
      title: "Angebote für Kinder und Jugendliche",
      desc: "Entwicklungsorientierte Unterstützung und Diagnostik für Kinder und junge Menschen, bei Bedarf unter Einbeziehung der Familie.",
      who: "Kinder, Jugendliche, Eltern und Erziehungsberechtigte.",
      cardTitle: "Unterstützung für junge Menschen",
      cardDescription: "Altersgerechte psychologische Unterstützung für Kinder, Jugendliche und ihre Familien.",
      intro: "Die Unterstützung für Kinder und Jugendliche richtet sich nach ihrem Alter, ihrer Entwicklung und ihrer Lebenssituation. Eltern oder Erziehungsberechtigte werden bei Bedarf einbezogen. Das Team erklärt den Ablauf, bevor etwas vereinbart wird.",
      faq: [{ q: "Werden Eltern oder Erziehungsberechtigte einbezogen?", a: "Eltern oder Erziehungsberechtigte werden bei Bedarf einbezogen. Das Team erklärt den Ablauf, bevor etwas vereinbart wird." }]
    },
    assessments: {
      title: "Psychologische und entwicklungsbezogene Diagnostik",
      desc: "Anfragen zu Diagnostik in den Bereichen Lernen, Aufmerksamkeit, Entwicklung und psychische Funktionen. Welche Diagnostik passt, wird nach einem professionellen Gespräch festgelegt.",
      who: "Kinder, Jugendliche und Erwachsene, je nach Fragestellung.",
      cardTitle: "Psychologische Diagnostik",
      cardDescription: "Diagnostik, um Lern-, Entwicklungs- und psychologische Bedürfnisse besser zu verstehen.",
      intro: "Eine Diagnostik hilft dabei, das Erleben und Verhalten einer Person strukturiert zu verstehen und mögliche nächste Schritte zu erkennen. Welche Diagnostik geeignet ist, hängt von der Fragestellung ab. Deshalb beginnt jede Anfrage mit einem professionellen Gespräch und nicht mit einem festen Paket.",
      faq: [{ q: "Wie wird die passende Diagnostik ausgewählt?", a: "Die passende Diagnostik wird nach einem professionellen Gespräch festgelegt, da sie von der jeweiligen Fragestellung abhängt." }]
    },
    groups: {
      title: "Gruppenangebote",
      desc: "Eine angeleitete Gruppe kann Möglichkeiten zum Lernen, zum Austausch und zur Entwicklung gemeinsamer Bewältigungsstrategien bieten.",
      who: "Gruppen, die sich nach einem geeigneten Unterstützungsbedarf bilden.",
      cardTitle: "Gruppenangebote",
      cardDescription: "Angeleitete Gruppensitzungen zu einem passenden Unterstützungsbedarf.",
      intro: "In einer angeleiteten Gruppe kommen Menschen zusammen, um zu lernen, sich auszutauschen und gemeinsame Bewältigungsstrategien zu entwickeln. Die Gruppen richten sich nach dem jeweiligen Bedarf. Fragen Sie das Team nach geplanten Gruppen.",
      faq: [{ q: "Wann finden Gruppen statt?", a: "Die Gruppen richten sich nach einem geeigneten Unterstützungsbedarf. Fragen Sie das Team nach den aktuellen Planungen." }]
    },
    workplace: {
      title: "Betriebliches Wohlbefinden und EAP",
      desc: "Beratung, psychometrische Diagnostik und Maßnahmen am Arbeitsplatz für das Wohlbefinden der Beschäftigten und die Wirksamkeit von Organisationen, vor Ort oder in der Praxis.",
      who: "Unternehmen, Schulen, NGOs und Institutionen.",
      cardTitle: "Betriebliches Wohlbefinden",
      cardDescription: "Mitarbeiterprogramme, Beratung und Maßnahmen am Arbeitsplatz für Organisationen.",
      intro: "Ein Mitarbeiterhilfeprogramm eröffnet Beschäftigten einen vertraulichen Zugang zu Unterstützung und hilft Organisationen, das Wohlbefinden gezielt zu fördern. Equilinks bietet seit 2011 EAP-Leistungen vor Ort oder in der Praxis an. Einzelne Mitarbeiterinformationen werden Arbeitgebern niemals mitgeteilt.",
      faq: [
        { q: "Erhält der Arbeitgeber Informationen zu einzelnen Beschäftigten?", a: "Nein. Einzelne Mitarbeiterinformationen werden Arbeitgebern niemals mitgeteilt." },
        { q: "Wie werden die Leistungen organisiert?", a: "Die Leistungen finden nach gemeinsamer Planung vor Ort in Ihrer Organisation oder in der Praxis in Sakumono statt." }
      ]
    }
  },
  ar: {
    individual: {
      title: "الإرشاد الفردي والعلاج النفسي",
      desc: "مساحة داعمة للحديث عن الرفاه العاطفي وتغيرات الحياة والقلق والمزاج المنخفض والضغط النفسي والفقد وغيرها من الأمور الشخصية.",
      who: "البالغون والأفراد الباحثون عن دعم مهني.",
      cardTitle: "الإرشاد الفردي",
      cardDescription: "مساحة آمنة وسرية لاستكشاف التحديات الشخصية والمشاعر والتحولات الحياتية.",
      intro: "يوفر الإرشاد الفردي مساحة خاصة وهادئة للحديث عما يشغلك. سواء جئت بسبب أمر محدد أو رغبت في فهم نفسك بصورة أفضل، يبدأ العمل بالإنصات ويتقدم بالوتيرة المناسبة لك.",
      faq: [{ q: "هل أحتاج إلى سبب محدد للحضور؟", a: "لا. سواء جئت بسبب أمر محدد أو رغبت في فهم نفسك بصورة أفضل، يبدأ العمل بالإنصات." }]
    },
    family: {
      title: "دعم الأزواج والأسرة",
      desc: "دعم لمشكلات العلاقات والتواصل وديناميكيات الأسرة والتربية والتعامل مع التحولات الصعبة.",
      who: "الأزواج والوالدان والأسر.",
      cardTitle: "دعم الأزواج والأسرة",
      cardDescription: "دعم للعلاقات والتواصل وديناميكيات الأسرة والتحديات المشتركة.",
      intro: "يوفر العمل مع الأزواج والأسر مساحة منظمة ليستمع كل طرف إلى الآخر ويفهم أنماط التواصل ويحدد التغييرات المطلوبة. وقد تشمل الجلسات زوجين أو بعض أفراد الأسرة أو الأسرة بأكملها، وفق ما يتفق عليه مع الفريق.",
      faq: [{ q: "من يحضر الجلسات؟", a: "قد يحضر الجلسات زوجان أو بعض أفراد الأسرة أو الأسرة بأكملها، وفق ما يتفق عليه مع الفريق." }]
    },
    children: {
      title: "خدمات الأطفال والمراهقين",
      desc: "دعم وتقييمات تراعي نمو الأطفال واليافعين، مع إشراك الأسرة عند الاقتضاء.",
      who: "الأطفال والمراهقون والوالدان والأوصياء.",
      cardTitle: "دعم الأطفال واليافعين",
      cardDescription: "دعم نفسي مناسب لعمر الأطفال والمراهقين وأسرهم.",
      intro: "يتكيف دعم الأطفال واليافعين مع أعمارهم ونموهم وظروفهم. ويشارك الوالدان أو الأوصياء عند الاقتضاء، كما يشرح الفريق ما سيحدث قبل ترتيب أي شيء.",
      faq: [{ q: "هل يشارك الوالدان أو الأوصياء؟", a: "يشارك الوالدان أو الأوصياء عند الاقتضاء، ويشرح الفريق ما سيحدث قبل ترتيب أي شيء." }]
    },
    assessments: {
      title: "التقييمات النفسية والنمائية",
      desc: "استفسارات تقييم تتعلق بالتعلم والانتباه والنمو والأداء النفسي. ويُحدد التقييم المناسب بعد استشارة مهنية.",
      who: "الأطفال والمراهقون والبالغون، بحسب نوع التقييم.",
      cardTitle: "التقييمات النفسية",
      cardDescription: "تقييمات تساعد على فهم احتياجات التعلم والنمو والصحة النفسية.",
      intro: "التقييم وسيلة منظمة لفهم أداء الشخص وما قد يساعده لاحقًا. ويتحدد التقييم المناسب بحسب السؤال المطروح، لذلك يبدأ كل استفسار باستشارة مهنية وليس بحزمة ثابتة.",
      faq: [{ q: "كيف يُختار التقييم المناسب؟", a: "يُحدد التقييم المناسب بعد استشارة مهنية، لأنه يعتمد على السؤال المطروح." }]
    },
    groups: {
      title: "الدعم الجماعي",
      desc: "قد تتيح المجموعة التي يديرها مختص فرصًا للتعلم والتواصل وتطوير أساليب مشتركة للتعامل مع التحديات.",
      who: "مجموعات تتشكل حول احتياج مناسب.",
      cardTitle: "الدعم الجماعي",
      cardDescription: "جلسات جماعية بإشراف مختص، تتشكل حول احتياج مناسب.",
      intro: "يجمع الدعم الجماعي أشخاصًا مع ميسّر للتعلم والتواصل وتطوير أساليب مشتركة للتعامل مع التحديات. وتتشكل المجموعات وفق الاحتياجات؛ اسأل الفريق عما يجري التخطيط له حاليًا.",
      faq: [{ q: "متى تُعقد المجموعات؟", a: "تتشكل المجموعات حول احتياج مناسب. اسأل الفريق عما يجري التخطيط له حاليًا." }]
    },
    workplace: {
      title: "الرفاه في مكان العمل وبرنامج مساعدة الموظفين",
      desc: "إرشاد وتقييمات نفسية وتدخلات في مكان العمل لدعم رفاه الموظفين وفعالية المؤسسات، في مقر العمل أو في المركز.",
      who: "الشركات والمدارس والمنظمات غير الحكومية والمؤسسات.",
      cardTitle: "الرفاه في مكان العمل",
      cardDescription: "برامج مساعدة الموظفين والإرشاد والتدخلات المهنية للمؤسسات.",
      intro: "يوفر برنامج مساعدة الموظفين للعاملين وسيلة سرية للحصول على الدعم، ويساعد المؤسسة على الاهتمام بالرفاه بصورة أكثر فاعلية. تقدم Equilinks خدمات البرنامج منذ عام 2011 في مقر المؤسسة أو في المركز. ولا تتم مشاركة معلومات الموظفين الفردية مع أصحاب العمل مطلقًا.",
      faq: [
        { q: "هل تُشارك معلومات الموظفين مع صاحب العمل؟", a: "لا. لا تتم مشاركة معلومات الموظفين الفردية مع أصحاب العمل مطلقًا." },
        { q: "كيف تُرتب الخدمات؟", a: "تُقدم الخدمات في مقر مؤسستكم أو في مركز ساكومونو، وفق ما يُتفق عليه قبل بدء البرنامج." }
      ]
    }
  }
};

const concernCopies: Record<Locale, Record<string, string>> = {
  fr: {
    "Anxiety and depression": "Anxiété et dépression",
    "Trauma, abuse and PTSD": "Traumatisme, abus et TSPT",
    "Relationship issues": "Difficultés relationnelles",
    "Substance abuse": "Dépendance à des substances",
    "Parenting issues": "Difficultés liées à la parentalité",
    "Stress and lifestyle management": "Gestion du stress et du mode de vie",
    "Mental health problems": "Difficultés de santé mentale",
    "Mental, emotional and behavioural disorders": "Troubles psychiques, émotionnels et comportementaux",
    "Disturbing life issues": "Épreuves de la vie"
  },
  es: {
    "Anxiety and depression": "Ansiedad y depresión",
    "Trauma, abuse and PTSD": "Trauma, abuso y TEPT",
    "Relationship issues": "Problemas de pareja",
    "Substance abuse": "Consumo problemático de sustancias",
    "Parenting issues": "Dificultades en la crianza",
    "Stress and lifestyle management": "Gestión del estrés y el estilo de vida",
    "Mental health problems": "Problemas de salud mental",
    "Mental, emotional and behavioural disorders": "Trastornos mentales, emocionales y conductuales",
    "Disturbing life issues": "Situaciones vitales difíciles"
  },
  de: {
    "Anxiety and depression": "Angst und Depression",
    "Trauma, abuse and PTSD": "Trauma, Missbrauch und PTBS",
    "Relationship issues": "Beziehungsprobleme",
    "Substance abuse": "Problematischer Substanzkonsum",
    "Parenting issues": "Herausforderungen bei der Erziehung",
    "Stress and lifestyle management": "Umgang mit Stress und Lebensstil",
    "Mental health problems": "Psychische Belastungen",
    "Mental, emotional and behavioural disorders": "Psychische, emotionale und Verhaltensstörungen",
    "Disturbing life issues": "Belastende Lebenssituationen"
  },
  ar: {
    "Anxiety and depression": "القلق والاكتئاب",
    "Trauma, abuse and PTSD": "الصدمات والإساءة واضطراب ما بعد الصدمة",
    "Relationship issues": "مشكلات العلاقات",
    "Substance abuse": "تعاطي المواد",
    "Parenting issues": "تحديات التربية",
    "Stress and lifestyle management": "إدارة الضغط النفسي ونمط الحياة",
    "Mental health problems": "مشكلات الصحة النفسية",
    "Mental, emotional and behavioural disorders": "الاضطرابات النفسية والعاطفية والسلوكية",
    "Disturbing life issues": "تجارب الحياة المقلقة"
  }
};

export function localizeConcerns(concerns: readonly string[], locale: string): string[] {
  if (locale !== "fr" && locale !== "es" && locale !== "de" && locale !== "ar") {
    return [...concerns];
  }
  const copy = concernCopies[locale];
  return concerns.map((concern) => copy[concern] ?? concern);
}

export function localizeService(service: Service, locale: string): Service {
  if (locale === "en") return service;
  const localized = locale === "fr" || locale === "es" || locale === "de" || locale === "ar"
    ? translatedServices[locale][service.id]
    : undefined;
  if (!localized) return service;

  return {
    ...service,
    ...localized,
    concerns: service.concerns ? localizeConcerns(service.concerns, locale) : undefined,
    metaTitle: localized.title,
    metaDescription: localized.desc
  };
}

export function localizeServices(services: Service[], locale: string): Service[] {
  return services.map((service) => localizeService(service, locale));
}
