// قاعدة بيانات المستشفيات (14 محافظة كاملة مع أمثلة متعددة)
const emergencyDB = {
  "دمشق": { hospitals: [
    { name: "مشفى دمشق (المجتهد)", type: "عام", phone: "2216000", lat: 33.5138, lon: 36.2765 },
    { name: "مشفى المواساة الجامعي", type: "عام", phone: "2212400", lat: 33.509, lon: 36.277 },
    { name: "مشفى الأسدي الخاص", type: "خاص", phone: "2233445", lat: 33.515, lon: 36.29 },
    { name: "مشفى الشامي", type: "خاص", phone: "2244556", lat: 33.52, lon: 36.28 },
    { name: "مشفى ابن النفيس", type: "خاص", phone: "2255667", lat: 33.51, lon: 36.27 }
  ]},
  "ريف دمشق": { hospitals: [
    { name: "مشفى القطيفة الوطني", type: "عام", phone: "5512000", lat: 33.738, lon: 36.600 },
    { name: "مشفى دوما الوطني", type: "عام", phone: "5512333", lat: 33.571, lon: 36.402 },
    { name: "مشفى داريا", type: "عام", phone: "5512444", lat: 33.45, lon: 36.25 },
    { name: "مشفى التل", type: "عام", phone: "5512555", lat: 33.6, lon: 36.3 },
    { name: "مشفى النبك", type: "عام", phone: "5512666", lat: 34.0, lon: 36.7 }
  ]},
  "حلب": { hospitals: [
    { name: "مشفى حلب الجامعي", type: "عام", phone: "2111111", lat: 36.2022, lon: 37.1343 },
    { name: "مشفى الرازي", type: "عام", phone: "2122222", lat: 36.205, lon: 37.15 },
    { name: "مشفى ابن رشد", type: "عام", phone: "2133333", lat: 36.21, lon: 37.16 },
    { name: "مشفى الأطفال", type: "متخصص", phone: "2144444", lat: 36.20, lon: 37.14 },
    { name: "مشفى الشهباء", type: "خاص", phone: "2155555", lat: 36.22, lon: 37.13 }
  ]},
  "حمص": { hospitals: [
    { name: "مشفى حمص الوطني", type: "عام", phone: "3122333", lat: 34.7333, lon: 36.7170 },
    { name: "مشفى الباسل", type: "عام", phone: "3122888", lat: 34.735, lon: 36.72 },
    { name: "مشفى الوطني للقلب", type: "متخصص", phone: "3122999", lat: 34.74, lon: 36.71 },
    { name: "مشفى الشفاء", type: "خاص", phone: "3123000", lat: 34.73, lon: 36.72 },
    { name: "مشفى الأمل", type: "خاص", phone: "3123111", lat: 34.732, lon: 36.718 }
  ]},
  "حماة": { hospitals: [
    { name: "مشفى حماة الوطني", type: "عام", phone: "3322555", lat: 35.1310, lon: 36.7500 },
    { name: "مشفى الباسل التخصصي", type: "عام", phone: "3333444", lat: 35.14, lon: 36.76 },
    { name: "مشفى الشهيد محمود فلاحة", type: "عام", phone: "3333555", lat: 35.13, lon: 36.75 },
    { name: "مشفى المصطفى", type: "خاص", phone: "3333666", lat: 35.132, lon: 36.749 },
    { name: "مشفى النور", type: "خاص", phone: "3333777", lat: 35.135, lon: 36.752 }
  ]},
  "اللاذقية": { hospitals: [
    { name: "مشفى تشرين الجامعي", type: "عام", phone: "4122666", lat: 35.5310, lon: 35.7740 },
    { name: "مشفى الأسد الجامعي", type: "عام", phone: "4133555", lat: 35.534, lon: 35.78 },
    { name: "مشفى الوطني", type: "عام", phone: "4144666", lat: 35.53, lon: 35.77 },
    { name: "مشفى البحر الأبيض", type: "خاص", phone: "4155777", lat: 35.532, lon: 35.775 },
    { name: "مشفى الشاطئ الأزرق", type: "خاص", phone: "4166888", lat: 35.529, lon: 35.772 }
  ]},
  "طرطوس": { hospitals: [
    { name: "مشفى الباسل", type: "عام", phone: "4322888", lat: 34.889, lon: 35.886 },
    { name: "مشفى الهلال الأحمر", type: "خاص", phone: "4333999", lat: 34.88, lon: 35.89 },
    { name: "مشفى الوطني", type: "عام", phone: "4344000", lat: 34.89, lon: 35.885 },
    { name: "مشفى الشاطئ", type: "خاص", phone: "4355111", lat: 34.888, lon: 35.887 },
    { name: "مشفى الأمل", type: "خاص", phone: "4366222", lat: 34.887, lon: 35.884 },
    { name: "مشفى الحكمة", type: "خاص", phone: "4377333", lat: 34.891, lon: 35.882 },
    { name: "مشفى الكندي", type: "خاص", phone: "4388444", lat: 34.893, lon: 35.888 }
  ]},
  "إدلب": { hospitals: [
    { name: "مشفى إدلب الوطني", type: "عام", phone: "4522000", lat: 35.9306, lon: 36.6339 },
    { name: "مشفى الشهيد الدكتور محمد فتوح", type: "عام", phone: "4522111", lat: 35.93, lon: 36.63 },
    { name: "مشفى باب الهوى", type: "عام", phone: "4522222", lat: 36.01, lon: 36.64 },
    { name: "مشفى أريحا", type: "خاص", phone: "4522333", lat: 35.94, lon: 36.62 },
    { name: "مشفى سلقين", type: "عام", phone: "4522444", lat: 36.12, lon: 36.57 }
  ]},
  "الرقة": { hospitals: [
    { name: "مشفى الرقة الوطني", type: "عام", phone: "4622111", lat: 35.95, lon: 39.02 },
    { name: "مشفى الشعب", type: "عام", phone: "4622222", lat: 35.95, lon: 39.01 },
    { name: "مشفى الطبابة", type: "خاص", phone: "4622333", lat: 35.94, lon: 39.02 },
    { name: "مشفى النهضة", type: "خاص", phone: "4622444", lat: 35.96, lon: 39.03 },
    { name: "مشفى الرافدين", type: "خاص", phone: "4622555", lat: 35.945, lon: 39.025 }
  ]},
  "دير الزور": { hospitals: [
    { name: "مشفى الأسد", type: "عام", phone: "5122333", lat: 35.333, lon: 40.150 },
    { name: "مشفى الوطني", type: "عام", phone: "5122444", lat: 35.33, lon: 40.15 },
    { name: "مشفى المواساة", type: "خاص", phone: "5122555", lat: 35.335, lon: 40.149 },
    { name: "مشفى الفرات", type: "خاص", phone: "5122666", lat: 35.332, lon: 40.151 },
    { name: "مشفى النصر", type: "خاص", phone: "5122777", lat: 35.334, lon: 40.148 }
  ]},
  "الحسكة": { hospitals: [
    { name: "مشفى الحسكة الوطني", type: "عام", phone: "5222444", lat: 36.483, lon: 40.750 },
    { name: "مشفى الباسل", type: "عام", phone: "5222555", lat: 36.48, lon: 40.75 },
    { name: "مشفى القامشلي الوطني", type: "عام", phone: "5222666", lat: 37.05, lon: 41.22 },
    { name: "مشفى المالكي", type: "خاص", phone: "5222777", lat: 36.485, lon: 40.749 },
    { name: "مشفى الرشيد", type: "خاص", phone: "5222888", lat: 36.482, lon: 40.751 }
  ]},
  "درعا": { hospitals: [
    { name: "مشفى درعا الوطني", type: "عام", phone: "5322555", lat: 32.618, lon: 36.106 },
    { name: "مشفى الثورة", type: "عام", phone: "5322666", lat: 32.62, lon: 36.10 },
    { name: "مشفى الصناعة", type: "عام", phone: "5322777", lat: 32.619, lon: 36.105 },
    { name: "مشفى إزرع", type: "عام", phone: "5322888", lat: 32.87, lon: 36.25 },
    { name: "مشفى الشيخ مسكين", type: "عام", phone: "5322999", lat: 32.82, lon: 36.16 }
  ]},
  "السويداء": { hospitals: [
    { name: "مشفى السويداء الوطني", type: "عام", phone: "5422666", lat: 32.708, lon: 36.569 },
    { name: "مشفى الباسل", type: "عام", phone: "5422777", lat: 32.71, lon: 36.57 },
    { name: "مشفى شهبا", type: "عام", phone: "5422888", lat: 32.85, lon: 36.63 },
    { name: "مشفى صلخد", type: "عام", phone: "5422999", lat: 32.49, lon: 36.71 },
    { name: "مشفى المتوسط", type: "خاص", phone: "5423000", lat: 32.709, lon: 36.568 }
  ]},
  "القنيطرة": { hospitals: [
    { name: "مشفى القنيطرة", type: "عام", phone: "5522777", lat: 33.125, lon: 35.823 },
    { name: "مشفى البعث", type: "عام", phone: "5522888", lat: 33.13, lon: 35.82 },
    { name: "مشفى فيق", type: "عام", phone: "5522999", lat: 32.78, lon: 35.70 },
    { name: "مشفى الخشنية", type: "عام", phone: "5523000", lat: 33.07, lon: 35.88 },
    { name: "مشفى مسعدة", type: "عام", phone: "5523111", lat: 33.24, lon: 35.75 }
  ]}
};

// الحالات الطبية مع الإجراءات ثنائية اللغة
const firstAidCases = {
  "نزيف / Bleeding": [
    "أعراض: نزيف واضح من الجرح، دم أحمر فاتح يتدفق، شحوب ودوخة في الحالات الشديدة. | Symptoms: Obvious wound bleeding, bright red flowing blood, paleness and dizziness in severe cases.",
    "اضغط مباشرة على مكان النزيف بقطعة قماش نظيفة. | Apply direct pressure with a clean cloth.",
    "اِستمر بالضغط بقوة حتى يتوقف النزيف أو تصل المساعدة الطبية. | Maintain firm pressure until bleeding stops or medical help arrives.",
    "ارفع العضو المصاب فوق مستوى القلب إن أمكن لتقليل التدفق. | Elevate the injured part above heart level if possible to reduce flow.",
    "لا تحاول إزالة الجسم الغريب إن كان مغروزًا — ثبت حوله وشدده بلطف. | Do not remove embedded objects — stabilize around them gently.",
    "إذا كان النزيف غزيرًا جداً أو لم يتوقف بعد 10-15 دقيقة، ضع ضمادة أكثر إحكامًا واطلب مساعدة طبية عاجلة. | If bleeding is very heavy or doesn't stop after 10–15 minutes, apply tighter dressing and get urgent medical help.",
    "انتباه: في حالة فقدان الوعي أو علامات صدمة، اتصل بالإسعاف فورًا. | NOTE: If unconscious or showing shock signs, call emergency services immediately."
  ],
  "كسور / Fractures": [
    "أعراض: ألم شديد عند الحركة، تشوه واضح أو عدم قدرة على تحريك الطرف، تورم وكدمات. | Symptoms: Severe pain on movement, visible deformity or inability to move limb, swelling and bruising.",
    "ثبت مكان الكسر باستخدام جبيرة. | Immobilize the fracture using a splint.",
    "لا تحرك المصاب قدر الإمكان — نقل خاطئ قد يزيد الضرر. | Avoid moving the injured person — improper transport may worsen injury.",
    "ضع ثلج لتقليل التورم لمدة 15-20 دقيقة مع فواصل. | Apply ice to reduce swelling for 15–20 minutes with intervals.",
    "إذا كان هناك جرح مفتوح، غطّه بشاش معقم لتقليل خطر العدوى. | If open wound present, cover with sterile gauze to reduce infection risk.",
    "في الكسور المركبة أو إذا كان الطرف مغطى بجرح واسع، اطلب الإسعاف فورًا. | For compound fractures or large wounds, call ambulance immediately.",
    "ملاحظة: تأكد من فحص الدورة الدموية بعد تجبير الطرف (الشعور، اللون، والنبض). | Note: Check circulation after splinting (sensation, color, pulse)."
  ],
  "حروق / Burns": [
    "أعراض: احمرار، ظهور بثور، ألم شديد أو شعور بالخدر في الحالات العميقة. | Symptoms: Redness, blistering, severe pain or numbness in deep burns.",
    "ضع المنطقة تحت ماء بارد جاري 10-20 دقيقة. | Run cool water for 10–20 minutes.",
    "لا تضع معجون أو مواد زيتية — هذه قد تزيد الضرر. | Do not apply toothpaste or oils — they may worsen damage.",
    "غطّ الحرق بشاش معقم وغير ملتصق لتجنب العدوى. | Cover with sterile non-adherent gauze to avoid infection.",
    "إذا كان الحرق يغطي مناطق واسعة أو الوجه أو اليدين أو الأعضاء التناسلية، أو إذا كان الحرق من مصدر كهربائي/كيميائي، اطلب المساعدة الطبية فورًا. | If burn covers large area or face/hands/genitals, or caused by electrical/chemical source, seek medical help.",
    "لا تكون ثلجًا مباشرًا على الجلد — استخدم ماء بارد فقط. | Do not apply ice directly on skin — use cool water only.",
    "في حالة الصدمة (شحوب، قيء، إغماء)، ضع المصاب في وضع أمان واطلب الإسعاف. | If shock occurs (paleness, vomiting, fainting), place patient in recovery position and call emergency."
  ],
  "تسمم / Poisoning": [
    "أعراض: غثيان وقيء، ألم بطني، ضيق تنفس، تغير الوعي أو ارتباك، رائحة غير معتادة. | Symptoms: Nausea/vomiting, abdominal pain, breathing difficulty, altered consciousness, unusual odor.",
    "حاول معرفة المادة التي تناولها المصاب (عبوة، وصفة، أو محلول). | Identify the substance ingested (package, prescription, or solution if possible).",
    "لا تجبره على التقيؤ إلا إذا طلب الطبيب لأن ذلك قد يزيد الامتصاص لبعض السموم. | Do not induce vomiting unless instructed by a medical professional.",
    "اتصل بمركز مكافحة السموم أو الطوارئ وأعطِ تفاصيل المادة وكمية التعرض. | Call poison control or emergency and give details of substance and exposure.",
    "إذا كانت مادة كيميائية على الجلد، اشطف المنطقة بالماء الجاري لمدة 15 دقيقة على الأقل. | If chemical on skin, rinse with running water for at least 15 minutes.",
    "راقب التنفس والنبض وكن مستعدًا للقيام بالإنعاش إذا توقف التنفس. | Monitor breathing and pulse; be ready to perform CPR if breathing stops."
  ],
  "غرق / Drowning": [
    "أعراض: صعوبة في التنفس، سعال مستمر، فقدان وعي، جلد بارد ورطب. | Symptoms: Difficulty breathing, persistent coughing, loss of consciousness, cold clammy skin.",
    "أخرج المصاب من الماء بسرعة وأمّن تنفسه. | Remove from water and ensure airway is clear and breathing.",
    "ابدأ بالإنعاش القلبي الرئوي (CPR) إذا لزم — 30 ضغطة صدر تليها 2 زفيرة للبالغين عند عدم وجود تنفس. | Start CPR if not breathing — 30 chest compressions followed by 2 rescue breaths for adults when no breathing.",
    "ضعه على جنبه لتصريف الماء إذا يستعيد وعيه ولكن يتقيأ أو يعاني من سوائل في الفم. | Place on side (recovery position) to drain water if conscious but vomiting or has fluid in mouth.",
    "اطلب الإسعاف فورًا — حتى إذا بدا المريض أفضل قد يتطور تهيج رئوي لاحقًا. | Call emergency immediately — respiratory complications can develop later even if patient seems better."
  ],
  "جلطة / Stroke": [
    "أعراض: ضعف مفاجئ في الوجه/ذراع/ساق عادة على جانب واحد، صعوبة في الكلام أو فهم الكلام، صداع شديد مفاجئ. | Symptoms: Sudden weakness in face/arm/leg usually one side, slurred speech or difficulty understanding, sudden severe headache.",
    "ساعد المريض على الجلوس في وضع مريح واسترخِ. | Help patient sit or lie comfortably and stay calm.",
    "لا تعطه طعامًا أو شرابًا واحرص ألا يبتلع لسانه. | Do not give food or drink and avoid inserting anything in mouth.",
    "دوّن وقت ظهور الأعراض (مهم لتحديد علاج إزالة الخثرة). | Note time of symptom onset (critical for thrombolytic treatment window).",
    "اتصل بالإسعاف فورًا واذكر أن الشك \"جلطة\" لتسريع التقييم الطبي. | Call emergency immediately and state suspected stroke to prioritize care.",
    "راقب العلامات الحيوية وكن مستعدًا للإنعاش إذا توقف التنفس. | Monitor vital signs and be ready for resuscitation if breathing stops."
  ],
  "حادث سيارة / Car Accident": [
    "أوقف النزيف إن وجد بالضغط المباشر. | Control bleeding by direct pressure if present.",
    "لا تحرك المصاب إلا للضرورة القصوى (خطر إصابة العمود الفقري). | Do not move the casualty unless absolutely necessary (spinal injury risk).",
    "اتصل بالإسعاف وشارك الموقع بدقة — قد تحتاج فرق إنقاذ خاصة. | Call ambulance and share precise location — specialized rescue may be required.",
    "إذا كان الشخص فاقدًا للوعي وتتنفس، ضعها في وضعية الإفاقة. | If unconscious but breathing, place in recovery position.",
    "راقب العلامات الحيوية وانتظر فرق الإنقاذ المدربة. | Monitor vitals and await trained rescue teams."
  ],
  "اختطاف / Kidnapping": [
    "اتصل فورًا بالشرطة على الرقم 112 إذا كان ذلك آمنًا. | Call police at 112 immediately if safe to do so.",
    "أبلغ بمكان وتفاصيل الحادث (اتجاه السيارة، أوصاف الخاطفين). | Report location and incident details (vehicle direction, descriptions).",
    "لا تعرض نفسك للخطر — حاول جمع معلومات قابلة للنقل لاحقًا دون مواجهة. | Do not endanger yourself — gather info discreetly."
  ],
  "نوبة قلبية / Heart Attack": [
    "أعراض: ألم أو ضغط في الصدر يمتد إلى الفك أو الذراع، ضيق نفس، تعرق بارد، غثيان. | Symptoms: Chest pain/pressure radiating to jaw/arm, shortness of breath, cold sweat, nausea.",
    "اجعل المصاب يجلس في وضع مريح واسترح. | Have the person sit down and rest.",
    "أعطه أسبرين إذا لم يكن لديه حساسية (واحد 300 ملغ إذا متاح). | Give aspirin if not allergic (one 300 mg if available).",
    "اتصل بالإسعاف فورًا. | Call emergency immediately."
  ],
  "صعقة كهربائية / Electric Shock": [
    "افصل المصدر الكهربائي قبل لمس المصاب. | Turn off the power source before touching.",
    "لا تلمس المصاب بيدك العارية — استخدم مادة عازلة. | Do not touch with bare hands — use an insulator.",
    "افحص التنفس وابدأ الإنعاش إذا لزم. | Check breathing and start CPR if needed.",
    "اطلب المساعدة الطبية حتى لو بدا المصاب جيدًا. | Seek medical help even if the person seems fine."
  ],
  "لدغات الأفاعي / Snake Bites": [
    "أبعد المصاب عن مكان الخطر وثبت العضو. | Move away from danger and immobilize the limb.",
    "لا تحاول مص السم أو استخدام العاصبة. | Do not suck venom or apply a tourniquet.",
    "أزل الحُلي أو الملابس الضيقة. | Remove jewelry or tight clothing.",
    "انقل المصاب إلى المستشفى فورًا. | Transport to hospital promptly."
  ],
  "الحساسية المفرطة / Anaphylaxis": [
    "استخدم قلم الإبينفرين إذا متوفر. | Use epinephrine auto-injector if available.",
    "اجعل المصاب مستلقيًا وارفع قدميه إذا أمكن. | Lay flat and raise legs if possible.",
    "اطلب المساعدة الطبية فورًا. | Seek immediate medical help."
  ],
  "ضربة شمس / Heat Stroke": [
    "انقل المصاب إلى مكان بارد وازل الملابس الزائدة. | Move to a cool place and remove excess clothing.",
    "استخدم كمادات باردة على الرقبة والإبطين. | Use cool compresses on neck and armpits.",
    "لا تعطه سوائل إذا فاقد الوعي، واتصل بالإسعاف. | Don't give fluids if unconscious, call emergency."
  ],
  "غيبوبة سكر / Diabetic Coma": [
    "افحص مستوى السكر إن أمكن. | Check blood glucose if possible.",
    "إذا كان منخفضًا وأساسًا واعيًا: أعطِ سكريات سريعة. | If low and conscious: give fast-acting sugar.",
    "إذا مرتفع مع علامات غيبوبة: لا تعطِ أكلًا واتصل بالإسعاف. | If high with coma signs: don't feed, call emergency."
  ],
  "اختناق / Choking": [
    "شجع المصاب على السعال. | Encourage coughing.",
    "٥ ضربات ظهرية، ثم ٥ ضغطات بطنية بالتناوب. | 5 back blows then 5 abdominal thrusts alternating.",
    "إذا فقد الوعي: افتح مجرى الهواء وابدأ CPR. | If unresponsive: open airway and start CPR."
  ],
  "نوبة صرع / Seizure": [
    "أفرغ المنطقة من الأشياء الخطرة. | Clear the area of dangerous objects.",
    "ضع شيئًا ناعمًا تحت الرأس وقلبه جانبًا بعد انتهاء النوبة. | Cushion head and turn on side after seizure.",
    "لا تضع شيئًا في الفم. | Do not put anything in the mouth.",
    "اتصل بالطوارئ إذا استمرت > 5 دقائق. | Call emergency if > 5 minutes."
  ]
};

// نغمات الإنذار المضمنة
const alarmTones = {
  tone1: { freq: 880, duration: 0.3, interval: 300 },
  tone2: { freq: 440, duration: 0.5, interval: 500 },
  tone3: { freq: 660, duration: 0.2, interval: 200 }
};

// العناصر العامة
let map, currentPosition, audioContext, currentTone, emergencyContacts = [];
let routingControl = null, userMarker = null, geoWatchId = null;

document.addEventListener('DOMContentLoaded', function() {
  const acceptTerms = document.getElementById("acceptTerms");
  const enterBtn = document.getElementById("enterBtn");

  acceptTerms.addEventListener("change", () => {
    enterBtn.disabled = !acceptTerms.checked;
  });

  enterBtn.addEventListener("click", () => {
    document.getElementById("termsModal").style.display = "none";
    document.querySelector(".app").style.display = "block";
    initApp();
    playWelcomeChime();
    applyI18n();
  });
});

function initApp() {
  const provinceSelect = document.getElementById("provinceSelect");
  Object.keys(emergencyDB).forEach(prov => {
    const opt = document.createElement("option");
    opt.value = prov; opt.textContent = prov; provinceSelect.appendChild(opt);
  });

  const caseSelect = document.getElementById("caseSelect");
  Object.keys(firstAidCases).forEach(c => {
    const opt = document.createElement("option");
    opt.value = c; opt.textContent = c; caseSelect.appendChild(opt);
  });

  caseSelect.addEventListener("change", async () => {
    const details = document.getElementById("caseDetails");
    details.innerHTML = "";
    const steps = firstAidCases[caseSelect.value];
    if (steps) {
      renderFirstAidAnimation(caseSelect.value);
      const ul = document.createElement("ul");
      steps.forEach(s => { const li = document.createElement("li"); li.textContent = s; ul.appendChild(li); });
      details.appendChild(ul);
      await speakFirstAid(steps);
    }
  });

  initMap();
  setupEventListeners();
  checkOnlineStatus();
  loadEmergencyContacts();

  try {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  } catch (e) {
    console.error('Web Audio API غير مدعومة:', e);
    document.getElementById("sosStatus").textContent = "ميزة الصوت غير مدعومة في متصفحك";
  }
}

function initMap() {
  map = L.map("map", { tap: false }).setView([33.5138, 36.2765], 7);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "© OpenStreetMap" }).addTo(map);

  document.getElementById("provinceSelect").addEventListener("change", function() {
    const prov = this.value;
    const list = emergencyDB[prov]?.hospitals || [];
    document.getElementById("contacts").innerHTML = "";

    map.eachLayer(layer => {
      if (layer instanceof L.Marker) map.removeLayer(layer);
    });

    list.forEach(h => addHospitalToMap(h));
    if (list.length > 0) map.setView([list[0].lat, list[0].lon], 12);
  });
}

function addHospitalToMap(hospital) {
  const marker = L.marker([hospital.lat, hospital.lon]).addTo(map).bindPopup(`
    <b>${hospital.name}</b><br>
    النوع: ${hospital.type}
  `);
  marker.on('click', () => selectHospital(hospital.lat, hospital.lon, hospital.name));

  const contactsContainer = document.getElementById("contacts");
  const div = document.createElement("div");
  div.className = "contact-item";
  div.innerHTML = `
    <div class="hospital-info">
      <b>${hospital.name}</b> (${hospital.type})
      <div class="distance-info" id="distance-${hospital.name.replace(/\s+/g, '-')}"></div>
    </div>
    <div class="hospital-actions">
      <button class="navigate-btn" onclick="selectHospital(${hospital.lat}, ${hospital.lon}, '${hospital.name}')">توجيه</button>
    </div>
  `;
  div.addEventListener('click', () => selectHospital(hospital.lat, hospital.lon, hospital.name));
  contactsContainer.appendChild(div);

  if (currentPosition) calculateDistance(hospital, div);
}

function calculateDistance(hospital, element) {
  const R = 6371;
  const dLat = deg2rad(hospital.lat - currentPosition.lat);
  const dLon = deg2rad(hospital.lon - currentPosition.lon);
  const a = Math.sin(dLat/2) ** 2 +
            Math.cos(deg2rad(currentPosition.lat)) * Math.cos(deg2rad(hospital.lat)) *
            Math.sin(dLon/2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  const distance = R * c;

  const distanceElement = element.querySelector('.distance-info');
  distanceElement.textContent = `المسافة: ${distance.toFixed(1)} كم`;
  return distance;
}

function deg2rad(deg) { return deg * (Math.PI/180); }

function callHospital(phoneNumber) { }

function navigateToHospital(lat, lon, name) {
  if (!currentPosition) { alert(currentLang==='ar'?"لم يتم تحديد موقعك بعد.":"Location not set yet."); return; }
  if (routingControl) map.removeControl(routingControl);

  routingControl = L.Routing.control({
    waypoints: [ L.latLng(currentPosition.lat, currentPosition.lon), L.latLng(lat, lon) ],
    routeWhileDragging: false,
    lineOptions: { styles: [{ color: '#1565c0', opacity: 0.8, weight: 5 }] },
    show: false, addWaypoints: false, draggableWaypoints: false
  }).addTo(map);

  routingControl.on('routesfound', (e) => {
    const summary = e.routes[0].summary;
    document.getElementById("distanceInfo").textContent =
      (currentLang==='ar' ? `المسافة إلى ${name}: ` : `Distance to ${name}: `) + (summary.totalDistance/1000).toFixed(1) + (currentLang==='ar'?' كم':' km');
    document.getElementById("timeInfo").textContent =
      (currentLang==='ar' ? `الوقت المتوقع: ` : `ETA: `) + Math.round(summary.totalTime/60) + (currentLang==='ar'?' دقيقة':' min');
    document.getElementById("routeInfo").style.display = "block";
    map.fitBounds(e.routes[0].coordinates);
  });

  document.getElementById("clearRoute").onclick = function() {
    if (routingControl) { map.removeControl(routingControl); routingControl = null; }
    document.getElementById("routeInfo").style.display = "none";
  };
}

function setupEventListeners() {
  document.getElementById("sosBtn").addEventListener("click", activateSOS);
  document.getElementById("getLocationBtn").addEventListener("click", getCurrentLocation);

  document.getElementById("toneSelect").addEventListener("change", function() {
    document.getElementById("customTone").style.display = this.value === "custom" ? "block" : "none";
  });

  document.getElementById("testTone").addEventListener("click", testAlarmTone);
  document.getElementById("stopTone").addEventListener("click", stopAlarmTone);

  document.getElementById("addContactBtn").addEventListener("click", function() {
    document.getElementById("contactsModal").style.display = "flex";
  });

  document.getElementById("sosBtn").addEventListener("dblclick", function() {
    document.getElementById("contactsModal").style.display = "flex";
  });

  document.getElementById("addContact").addEventListener("click", addContactField);
  document.getElementById("saveContacts").addEventListener("click", saveEmergencyContacts);
  document.getElementById("cancelContacts").addEventListener("click", function() {
    document.getElementById("contactsModal").style.display = "none";
  });

  document.getElementById("hospitalSearch").addEventListener("input", function() {
    const searchTerm = this.value.toLowerCase();
    const province = document.getElementById("provinceSelect").value;
    if (!province) return;

    const hospitals = emergencyDB[province].hospitals;
    const filtered = hospitals.filter(h => h.name.toLowerCase().includes(searchTerm));

    document.getElementById("contacts").innerHTML = "";
    map.eachLayer(layer => { if (layer instanceof L.Marker) map.removeLayer(layer); });
    filtered.forEach(h => addHospitalToMap(h));
  });

  window.addEventListener('online', checkOnlineStatus);
  window.addEventListener('offline', checkOnlineStatus);
}

function checkOnlineStatus() {
  const onlineStatus = document.getElementById("onlineStatus");
  const offlineWarning = document.getElementById("offlineWarning");

  if (navigator.onLine) {
    onlineStatus.textContent = "متصل بالإنترنت";
    onlineStatus.style.color = "green";
    offlineWarning.style.display = "none";
    sendPendingSMS();
  } else {
    onlineStatus.textContent = "غير متصل بالإنترنت";
    onlineStatus.style.color = "red";
    offlineWarning.style.display = "block";
  }
}

function getCurrentLocation() {
  if (!navigator.geolocation) {
    alert("الموقع الجغرافي غير مدعوم في متصفحك");
    return;
  }
  const locationStatus = document.getElementById("locationStatus");
  locationStatus.textContent = "جاري تحديد موقعك...";
  locationStatus.style.color = "blue";

  navigator.geolocation.getCurrentPosition(
    function(position) {
      currentPosition = { lat: position.coords.latitude, lon: position.coords.longitude, accuracy: position.coords.accuracy };
      locationStatus.textContent = `تم تحديد موقعك بدقة ${Math.round(currentPosition.accuracy)} متر`;
      locationStatus.style.color = "green";

      map.setView([currentPosition.lat, currentPosition.lon], 15);
      if (!userMarker) {
        userMarker = L.marker([currentPosition.lat, currentPosition.lon]).addTo(map).bindPopup("موقعك الحالي");
      } else {
        userMarker.setLatLng([currentPosition.lat, currentPosition.lon]);
      }
      userMarker.openPopup();
      updateHospitalDistances();
    },
    function(error) {
      console.error("خطأ في الحصول على الموقع:", error);
      let errorMsg = "تعذر الحصول على موقعك. ";
      switch (error.code) {
        case error.PERMISSION_DENIED: errorMsg += "تم رفض الإذن لتحديد الموقع."; break;
        case error.POSITION_UNAVAILABLE: errorMsg += "معلومات الموقع غير متاحة."; break;
        case error.TIMEOUT: errorMsg += "انتهت مهلة طلب الموقع."; break;
        default: errorMsg += "حدث خطأ غير معروف.";
      }
      locationStatus.textContent = errorMsg;
      locationStatus.style.color = "red";
    },
    { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
  );
}

function updateHospitalDistances() {
  const province = document.getElementById("provinceSelect").value;
  if (!province) return;

  const hospitals = emergencyDB[province]?.hospitals || [];
  hospitals.forEach(hospital => {
    const hospitalElement = document.querySelector(`#distance-${hospital.name.replace(/\s+/g, '-')}`);
    if (hospitalElement) {
      const distance = calculateDistance(hospital, hospitalElement.parentElement.parentElement);
      hospitalElement.textContent = `المسافة: ${distance.toFixed(1)} كم`;
    }
  });
}

function activateSOS() {
  playAlarmTone();
  const sosBtn = document.getElementById("sosBtn");
  sosBtn.classList.add("sos-active");

  sendEmergencySMS();

  const status = document.getElementById("sosStatus");
  status.textContent = "تم تفعيل نظام الطوارئ وإرسال التنبيهات";
  status.style.color = "red";

  setTimeout(() => {
    stopAlarmTone();
    sosBtn.classList.remove("sos-active");
    status.textContent = "";
  }, 30000);
}

function playAlarmTone() {
  const toneType = document.getElementById("toneSelect").value;

  if (toneType === "custom") {
    const fileInput = document.getElementById("toneFile");
    if (fileInput.files.length > 0) {
      const file = fileInput.files[0];
      const url = URL.createObjectURL(file);
      const audio = new Audio(url);
      audio.loop = true;
      audio.play();
      currentTone = audio;
    }
  } else if (audioContext) {
    const tone = alarmTones[toneType];
    playBeeper(tone.freq, tone.duration, tone.interval);
  }
}

function playBeeper(frequency, duration, interval) {
  if (!audioContext) return;
  stopAlarmTone();

  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.type = 'sine';
  oscillator.frequency.value = frequency;
  gainNode.gain.value = 0.5;

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  oscillator.start();

  setTimeout(() => {
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.1);
    setTimeout(() => oscillator.stop(), 100);
  }, duration * 1000);

  currentTone = setInterval(() => {
    playBeeper(frequency, duration, interval);
  }, interval);
}

function stopAlarmTone() {
  if (currentTone instanceof Audio) {
    currentTone.pause();
    currentTone = null;
  } else if (typeof currentTone === 'number') {
    clearInterval(currentTone);
    currentTone = null;
  }
}

function testAlarmTone() {
  playAlarmTone();
  setTimeout(stopAlarmTone, 3000);
}

function sendEmergencySMS() {
  if (emergencyContacts.length === 0) {
    alert("لم تقم بإضافة أي أرقام طوارئ. اضغط على زر 'إضافة جهة اتصال' لإضافة أرقام.");
    return;
  }
  let message = "تنبيه طوارئ! أحتاج إلى مساعدة عاجلة. ";
  if (currentPosition) {
    const mapsLink = `https://www.google.com/maps?q=${currentPosition.lat},${currentPosition.lon}`;
    message += `موقعي: ${mapsLink}`;
  } else {
    message += "تعذر الحصول على موقعي الجغرافي.";
  }
  emergencyContacts.forEach(contact => {
    if (contact.phone.trim() !== "") sendSMS(contact.phone, message);
  });
}

function sendSMS(phone, message) {
  if (!navigator.onLine) { storeOfflineSMS(phone, message); return; }

  if ('sms' in navigator && navigator.sms?.send) {
    navigator.sms.send(phone, message)
      .then(() => console.log(`تم إرسال SMS إلى ${phone}`))
      .catch(err => console.error(`فشل إرسال SMS إلى ${phone}:`, err));
  } else {
    const smsUri = `sms:${phone}?body=${encodeURIComponent(message)}`;
    window.open(smsUri, '_blank');
  }
}

function storeOfflineSMS(phone, message) {
  const pendingSMS = JSON.parse(localStorage.getItem('pendingSMS') || '[]');
  pendingSMS.push({ phone, message, timestamp: Date.now() });
  localStorage.setItem('pendingSMS', JSON.stringify(pendingSMS));
}

function sendPendingSMS() {
  if (!navigator.onLine) return;
  const pendingSMS = JSON.parse(localStorage.getItem('pendingSMS') || '[]');
  if (pendingSMS.length === 0) return;
  pendingSMS.forEach(sms => sendSMS(sms.phone, sms.message));
  localStorage.removeItem('pendingSMS');
}

function addContactField() {
  const contactsContainer = document.getElementById("emergencyContacts");
  const newContact = document.createElement("div");
  newContact.className = "contact-input";
  newContact.innerHTML = `
    <input type="tel" placeholder="رقم الهاتف" class="emergency-phone">
    <input type="text" placeholder="اسم جهة الاتصال (اختياري)" class="contact-name">
    <button class="remove-contact">إزالة</button>
  `;
  contactsContainer.appendChild(newContact);
  newContact.querySelector(".remove-contact").addEventListener("click", function() {
    contactsContainer.removeChild(newContact);
  });
}

function saveEmergencyContacts() {
  emergencyContacts = [];
  document.querySelectorAll(".contact-input").forEach(contactDiv => {
    const phoneInput = contactDiv.querySelector(".emergency-phone");
    const nameInput = contactDiv.querySelector(".contact-name");
    if (phoneInput.value.trim() !== "") {
      emergencyContacts.push({ phone: phoneInput.value.trim(), name: nameInput.value.trim() || "جهة اتصال" });
    }
  });

  localStorage.setItem("emergencyContacts", JSON.stringify(emergencyContacts));
  document.getElementById("contactsModal").style.display = "none";
  alert("تم حفظ أرقام الطوارئ بنجاح");
  displayEmergencyContacts();
}

function displayEmergencyContacts() {
  const container = document.querySelector(".contact-badges-container");
  if (!container) return;
  container.innerHTML = "";
  emergencyContacts.forEach((contact, index) => {
    const badge = document.createElement("div");
    badge.className = "contact-badge";
    badge.innerHTML = `
      ${contact.name}: ${contact.phone}
      <button onclick="removeEmergencyContact(${index})">×</button>
    `;
    container.appendChild(badge);
  });
}

function removeEmergencyContact(index) {
  emergencyContacts.splice(index, 1);
  localStorage.setItem('emergencyContacts', JSON.stringify(emergencyContacts));
  displayEmergencyContacts();
}

function loadEmergencyContacts() {
  const savedContacts = JSON.parse(localStorage.getItem("emergencyContacts") || "[]");
  emergencyContacts = savedContacts;

  const badgesContainer = document.querySelector(".contact-badges-container");
  if (badgesContainer) displayEmergencyContacts();

  const contactsContainer = document.getElementById("emergencyContacts");
  contactsContainer.innerHTML = "";
  if (emergencyContacts.length === 0) {
    addContactField();
  } else {
    emergencyContacts.forEach((contact) => {
      const contactDiv = document.createElement("div");
      contactDiv.className = "contact-input";
      contactDiv.innerHTML = `
        <input type="tel" placeholder="رقم الهاتف" class="emergency-phone" value="${contact.phone}">
        <input type="text" placeholder="اسم جهة الاتصال (اختياري)" class="contact-name" value="${contact.name}">
        <button class="remove-contact">إزالة</button>
      `;
      contactsContainer.appendChild(contactDiv);
      contactDiv.querySelector(".remove-contact").addEventListener("click", function() {
        contactsContainer.removeChild(contactDiv);
      });
    });
  }
}

// جعل الدوال متاحة عالمياً
window.callHospital = callHospital;
window.navigateToHospital = navigateToHospital;
window.removeEmergencyContact = removeEmergencyContact;

function playWelcomeChime(){
  try{
    if(!audioContext)audioContext=new (window.AudioContext||window.webkitAudioContext)();
    audioContext.resume();
    const t=audioContext.currentTime;
    [[523.25,0],[659.25,0.12],[783.99,0.24]].forEach(([f,o])=>{
      const osc=audioContext.createOscillator(),g=audioContext.createGain();
      osc.type='sine';
      osc.frequency.value=f;
      g.gain.setValueAtTime(0,t+o);
      g.gain.linearRampToValueAtTime(0.35,t+o+0.02);
      g.gain.exponentialRampToValueAtTime(0.001,t+o+0.22);
      osc.connect(g);
      g.connect(audioContext.destination);
      osc.start(t+o);
      osc.stop(t+o+0.25);
    });
  }catch(e){}
}

async function speakFirstAid(steps){
  try{
    const parts = steps.map(s=>{
      const segs = s.split('|');
      return (currentLang==='ar' ? segs[0] : (segs[1]||segs[0])).trim();
    }).join('. ');
    const loading = document.createElement('div');
    loading.id = 'ttsLoading';
    loading.textContent = currentLang==='ar'?'جاري إعداد الصوت...':'Preparing audio...';
    document.getElementById('caseDetails').appendChild(loading);
    const result = await websim.textToSpeech({ text: parts, voice: currentLang==='ar' ? 'ar-male' : 'en-male' });
    if (result?.url){
      let audioEl = document.getElementById('firstAidAudio');
      if (!audioEl){ audioEl = document.createElement('audio'); audioEl.id='firstAidAudio'; audioEl.controls=true; document.getElementById('caseDetails').appendChild(audioEl); }
      audioEl.src = result.url; audioEl.play().catch(()=>{});
    }
    loading.remove();
  }catch(e){ const l=document.getElementById('ttsLoading'); if(l) l.remove(); }
}

function renderFirstAidAnimation(caseKey){
  const label = currentLang==='ar' ? 'رسم توضيحي: ' : 'Illustration: ';
  const svg = `
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px">
      <svg width="96" height="64" viewBox="0 0 96 64" aria-label="${label}${caseKey}">
        <circle cx="24" cy="12" r="6" fill="#222"/>
        <rect x="18" y="20" width="12" height="22" rx="6" fill="#222">
          <animate attributeName="y" values="20;18;20" dur="1.2s" repeatCount="indefinite"/>
        </rect>
        <circle cx="64" cy="18" r="6" fill="#444"/>
        <rect x="58" y="26" width="12" height="8" rx="4" fill="#444"/>
        <rect x="40" y="40" width="36" height="8" rx="4" fill="#1565c0">
          <animate attributeName="x" values="40;42;40" dur="1.2s" repeatCount="indefinite"/>
        </rect>
        <line x1="30" y1="28" x2="52" y2="34" stroke="#1565c0" stroke-width="3">
          <animate attributeName="y2" values="34;32;34" dur="1.2s" repeatCount="indefinite"/>
        </line>
      </svg>
      <div style="font-weight:600">${label}${caseKey}</div>
    </div>`;
  document.getElementById('caseDetails').insertAdjacentHTML('afterbegin', svg);
}

const i18n = {
  ar: {
    langBtn: "EN", title: "Hayat — لأن حياتك مهمة (مُحَدَّث)",
    termsTitle:"الشروط والأحكام", agree:"أوافق على الشروط والأحكام", enter:"دخول التطبيق",
    heroEn:"because your life matters.", heroAr:"لأن حياتك مهمة",
    locateH:"📍 تحديد موقعي", locateP:"اضغط على الزر أدناه لتحديد موقعك الحالي وعرض أقرب المستشفيات:",
    locateBtn:"تحديد موقعي",
    sosH:"🆘 طلب المساعدة الطارئة", sosP:"في حالة الطوارئ، اضغط على زر SOS لإرسال تنبيه إلى جهات الاتصال المحددة:",
    alertSettings:"إعدادات التنبيه:", test:"اختبار النغمة", stop:"إيقاف النغمة",
    contactsH:"جهات اتصال الطوارئ:", addContact:"إضافة جهة اتصال",
    searchH:"🏥 البحث عن مستشفى", chooseProv:"اختر المحافظة", searchPh:"ابحث باسم المستشفى...",
    clearRoute:"مسح المسار",
    firstAidH:"🩹 إرشادات الإسعافات الأولية", chooseCase:"اختر حالة طارئة",
    netH:"📶 حالة الاتصال", footerAr:"صمم بواسطة المهندس إبراهيم يوسف",
    navBtn:"توجيه"
  },
  en: {
    langBtn: "AR", title: "Hayat — Because your life matters (Updated)",
    termsTitle:"Terms & Conditions", agree:"I agree to the terms", enter:"Enter App",
    heroEn:"because your life matters.", heroAr:"Because your life matters",
    locateH:"📍 Locate Me", locateP:"Tap the button below to get your location and show nearby hospitals:",
    locateBtn:"Locate Me",
    sosH:"🆘 Emergency Help", sosP:"In emergencies, tap SOS to alert your contacts:",
    alertSettings:"Alert settings:", test:"Test tone", stop:"Stop tone",
    contactsH:"Emergency contacts:", addContact:"Add contact",
    searchH:"🏥 Find a Hospital", chooseProv:"Select province", searchPh:"Search hospital name...",
    clearRoute:"Clear route",
    firstAidH:"🩹 First Aid Guides", chooseCase:"Select an emergency case",
    netH:"📶 Connectivity", footerAr:"Designed by Engineer Ibrahim Youssef",
    navBtn:"Navigate"
  }
};

let currentLang = localStorage.getItem('hayatLang') || 'ar';

function applyI18n(){
  const t = i18n[currentLang];
  document.title = t.title;
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang==='ar'?'rtl':'ltr';
  const qs = (sel)=>document.querySelector(sel);
  qs('#langToggle').textContent = t.langBtn;
  qs('.hero .sub-title').textContent = t.heroEn;
  qs('.hero .arabic-sub').textContent = currentLang==='ar'?'لأن حياتك مهمة':'Because your life matters';
  qs('.card.rtl h2').textContent = t.locateH;
  qs('.card.rtl p').textContent = t.locateP;
  qs('#getLocationBtn').textContent = t.locateBtn;
  document.querySelectorAll('section.card.rtl h2')[1].textContent = t.sosH;
  document.querySelectorAll('section.card.rtl p')[1].textContent = t.sosP;
  document.querySelector('#testTone').textContent = t.test;
  document.querySelector('#stopTone').textContent = t.stop;
  document.querySelectorAll('section.card.rtl h2')[2].textContent = t.searchH;
  document.querySelector('#provinceSelect option[value=""]').textContent = t.chooseProv;
  document.querySelector('#hospitalSearch').placeholder = t.searchPh;
  document.querySelector('#clearRoute').textContent = t.clearRoute;
  document.querySelectorAll('section.card.rtl h2')[3].textContent = t.firstAidH;
  document.querySelector('#caseSelect option[value=""]').textContent = t.chooseCase;
  document.querySelectorAll('section.card.rtl h2')[4].textContent = t.netH;
}

document.getElementById('langToggle').addEventListener('click', ()=>{
  currentLang = currentLang==='ar'?'en':'ar';
  localStorage.setItem('hayatLang', currentLang);
  applyI18n();
});

function selectHospital(lat, lon, name){
  document.getElementById('map').scrollIntoView({ behavior: 'smooth', block: 'start' });
  navigateToHospital(lat, lon, name);
  startRealtimeFollow(lat, lon);
}

window.selectHospital = selectHospital;

function startRealtimeFollow(targetLat, targetLon){
  if (!navigator.geolocation) return;
  if (geoWatchId) { navigator.geolocation.clearWatch(geoWatchId); geoWatchId = null; }
  geoWatchId = navigator.geolocation.watchPosition(pos=>{
    currentPosition = { lat: pos.coords.latitude, lon: pos.coords.longitude, accuracy: pos.coords.accuracy };
    if (userMarker) userMarker.setLatLng([currentPosition.lat, currentPosition.lon]);
    if (routingControl) {
      const wps = routingControl.getWaypoints();
      wps[0].latLng = L.latLng(currentPosition.lat, currentPosition.lon);
      wps[1].latLng = L.latLng(targetLat, targetLon);
      routingControl.setWaypoints([wps[0].latLng, wps[1].latLng]);
    }
  }, ()=>{}, { enableHighAccuracy:true, maximumAge:5000, timeout:10000 });
}