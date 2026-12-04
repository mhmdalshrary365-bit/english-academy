/* English Academy — curriculum data.
   A1 is written in full. A2–C2 have a fixed syllabus; their lessons are
   prepared by the teacher (Claude) the first time they are opened, in the
   same structure, then saved with the student's progress. */
window.CURRICULUM = (function () {
  const mc = (q, o, a, x) => ({ t: 'mc', q, o, a, x });
  const fill = (q, a, x) => ({ t: 'fill', q, a: [].concat(a), x });
  const order = (w, ar) => ({ t: 'order', w, ar });
  const tr = (ar, a, x) => ({ t: 'tr', ar, a: [].concat(a), x });
  const tre = (en, o, a) => ({ t: 'tre', en, o, a });
  const listen = (en, o, a) => ({ t: 'listen', en, o, a });
  const dict = (en) => ({ t: 'dict', en });
  const speak = (en, ar) => ({ t: 'speak', en, ar });
  const fix = (q, a, x) => ({ t: 'fix', q, a: [].concat(a), x });

  const A1 = [
    {
      id: 'a1-01', u: 1, t: 'التحية والتعريف بالنفس', en: 'Greetings & Introducing Yourself',
      goal: 'أن تستطيع إلقاء التحية وتقديم نفسك بجملة كاملة: اسمك ومن أين أنت.',
      link: 'هذا أول درس في رحلتك. سنبدأ من الصفر تماماً.',
      think: 'تخيّل أنك قابلت شخصاً أمريكياً في المطار. ما أول كلمة ستقولها له؟',
      explain: [
        'في الإنجليزية نبدأ الكلام عادة بالتحية: <b>Hello</b> (مرحباً) أو <b>Hi</b> (أهلاً، أقل رسمية).',
        'لتقول اسمك نستخدم: <b>My name is</b> + اسمك. مثال: My name is Ahmed. ويمكن أيضاً قول: <b>I\'m</b> Ahmed.',
        'لتسأل عن اسم شخص: <b>What\'s your name?</b> (ما اسمك؟).',
        'لتقول من أين أنت: <b>I\'m from</b> + البلد. مثال: I\'m from Yemen.',
        'بعد التعارف نقول: <b>Nice to meet you</b> (تشرفت بمعرفتك)، والرد: <b>Nice to meet you, too</b>.',
        'تحيات حسب الوقت: <b>Good morning</b> صباح الخير، <b>Good afternoon</b> مساء الخير (بعد الظهر)، <b>Good evening</b> مساء الخير (المساء). أما <b>Good night</b> فهي للوداع قبل النوم وليست تحية.'
      ],
      rules: ['My name is … = اسمي …', 'I\'m from … = أنا من …', 'What\'s your name? = ما اسمك؟', 'Nice to meet you = تشرفت بمعرفتك', 'Good night للوداع فقط'],
      ex: [['Hello! My name is Sara.', 'مرحباً! اسمي سارة.'], ['Hi, I\'m Omar.', 'أهلاً، أنا عمر.'], ['What\'s your name?', 'ما اسمك؟'], ['I\'m from Egypt.', 'أنا من مصر.'], ['Nice to meet you.', 'تشرفت بمعرفتك.'], ['Good morning, teacher!', 'صباح الخير يا معلمتي!'], ['Goodbye! See you tomorrow.', 'وداعاً! أراك غداً.']],
      vocab: [['hello', 'مرحباً'], ['hi', 'أهلاً'], ['name', 'اسم'], ['my', 'ـي (ملكي)'], ['your', 'ـك (ملكك)'], ['from', 'من (مكان)'], ['nice', 'لطيف'], ['meet', 'يقابل / يتعرف'], ['morning', 'صباح'], ['goodbye', 'وداعاً'], ['teacher', 'معلم/معلمة'], ['student', 'طالب']],
      pron: [['name', 'حرف a هنا يُنطق "إيْ": نيْم، وليس "نام".'], ['meet', 'ee تُنطق ياء طويلة: ميييت.'], ['what\'s', 'تُنطق تقريباً "وَتْس" بسرعة، والـ h لا تُسمع.'], ['from', 'f بين الشفة السفلى والأسنان العليا، وليست v.']],
      dlg: [['T', 'Hello! My name is Emily. What\'s your name?', 'مرحباً! اسمي إيميلي. ما اسمك؟'], ['S', 'Hi! My name is Ali.', 'أهلاً! اسمي علي.'], ['T', 'Nice to meet you, Ali. Where are you from?', 'تشرفت بمعرفتك يا علي. من أين أنت؟'], ['S', 'I\'m from Jordan. Nice to meet you, too.', 'أنا من الأردن. تشرفت بمعرفتك أيضاً.']],
      read: { en: 'Hello! My name is Lina. I\'m from Morocco. I\'m a student. My teacher is Emily. She is from the USA. Nice to meet you!', ar: 'مرحباً! اسمي لينا. أنا من المغرب. أنا طالبة. معلمتي إيميلي. هي من الولايات المتحدة. تشرفت بمعرفتك!', qs: [mc('Where is Lina from?', ['Morocco', 'the USA', 'Egypt'], 0), mc('Who is Emily?', ['a student', 'Lina\'s teacher', 'Lina\'s sister'], 1)] },
      prac: [mc('كيف تقول "اسمي سامي"؟', ['My name is Sami.', 'Your name is Sami.', 'Name my Sami.'], 0, 'My = ملكي، Your = ملكك.'), fill('Nice to ___ you.', 'meet'), order('My name is Huda', 'اسمي هدى'), tre('Where are you from?', ['من أين أنت؟', 'ما اسمك؟', 'كيف حالك؟'], 0), listen('Good morning!', ['Good morning!', 'Good night!', 'Good evening!'], 0), speak('Nice to meet you.', 'تشرفت بمعرفتك.')],
      quiz: [mc('ما معنى "What\'s your name?"', ['ما اسمك؟', 'من أين أنت؟', 'كم عمرك؟'], 0), fill('I\'m ___ Saudi Arabia.', 'from', 'نستخدم from مع البلد.'), tr('اسمي خالد.', ['My name is Khaled', 'My name is Khalid', 'I am Khaled', 'I am Khalid', 'I\'m Khaled', 'I\'m Khalid']), order('Nice to meet you too', 'تشرفت بمعرفتك أيضاً'), mc('أي تحية تقولها الساعة 8 صباحاً؟', ['Good morning', 'Good night', 'Good evening'], 0), mc('متى نقول Good night؟', ['عند الوداع قبل النوم', 'عند اللقاء صباحاً', 'عند اللقاء ظهراً'], 0), listen('I\'m from Yemen.', ['I\'m from Yemen.', 'I\'m from Oman.', 'My name is Yemen.'], 0), dict('My name is Emily.'), speak('Hello, my name is Ali.', 'مرحباً، اسمي علي.')],
      write: { p: 'اكتب 3 جمل تعرّف فيها بنفسك: التحية، اسمك، ومن أين أنت.', s: 'Hello! My name is Ahmed. I\'m from Iraq.' }
    },
    {
      id: 'a1-02', u: 1, t: 'ضمائر الفاعل', en: 'Subject Pronouns',
      goal: 'أن تعرف الضمائر السبعة: I, you, he, she, it, we, they وتستخدمها بدل الأسماء.',
      link: 'في الدرس السابق قلت "I\'m Ali". كلمة I ضمير! اليوم نتعرف على باقي الضمائر.',
      think: 'في العربية نقول: أنا، أنت، هو، هي، نحن، هم. كم ضميراً تتوقع في الإنجليزية؟',
      explain: [
        'الضمير كلمة تحل محل الاسم حتى لا نكرره. بدلاً من "Ali is a student" نقول "<b>He</b> is a student".',
        '<b>I</b> = أنا (يُكتب دائماً بحرف كبير). <b>you</b> = أنتَ / أنتِ / أنتم / أنتن — كلمة واحدة للمفرد والجمع والمذكر والمؤنث!',
        '<b>he</b> = هو (للمذكر من البشر). <b>she</b> = هي (للمؤنث من البشر).',
        '<b>it</b> = هو/هي لغير العاقل: الأشياء والحيوانات والأماكن. مثلاً: the book → it، the cat → it.',
        '<b>we</b> = نحن. <b>they</b> = هم / هن، وتُستخدم للبشر والأشياء في الجمع.',
        'خطأ شائع عند العرب: استخدام he أو she للأشياء. تذكّر: الكتاب = <b>it</b> وليس he.'
      ],
      rules: ['I أنا — you أنت/أنتم', 'he هو — she هي', 'it لغير العاقل (أشياء وحيوانات)', 'we نحن — they هم', 'I يُكتب بحرف كبير دائماً'],
      ex: [['I am a student.', 'أنا طالب.'], ['You are my friend.', 'أنت صديقي.'], ['He is a doctor.', 'هو طبيب.'], ['She is a teacher.', 'هي معلمة.'], ['It is a book.', 'إنه كتاب.'], ['We are happy.', 'نحن سعداء.'], ['They are in the class.', 'هم في الفصل.']],
      vocab: [['I', 'أنا'], ['you', 'أنت / أنتم'], ['he', 'هو'], ['she', 'هي'], ['it', 'هو/هي لغير العاقل'], ['we', 'نحن'], ['they', 'هم'], ['friend', 'صديق'], ['doctor', 'طبيب'], ['book', 'كتاب'], ['cat', 'قطة'], ['happy', 'سعيد']],
      pron: [['she', 'sh تُنطق "ش" — شيي، وليست "سي".'], ['they', 'th هنا صوت "ذ" مع إخراج طرف اللسان قليلاً: ذيْ.'], ['he', 'h خفيفة كالهاء: هيي.'], ['it', 'i قصيرة جداً بين الكسرة والفتحة: إتْ.']],
      dlg: [['T', 'Look, this is Omar. He is my student.', 'انظر، هذا عمر. هو طالبي.'], ['S', 'And who is she?', 'ومن هي؟'], ['T', 'She is Mona. She is a doctor.', 'هي منى. هي طبيبة.'], ['S', 'Are they friends?', 'هل هم أصدقاء؟'], ['T', 'Yes, they are good friends.', 'نعم، هم أصدقاء جيدون.']],
      read: { en: 'This is my family. I am Sami. My father is a doctor. He is kind. My mother is a teacher. She is smart. We have a cat. It is small. My brothers are at school. They are students.', ar: 'هذه عائلتي. أنا سامي. أبي طبيب. هو لطيف. أمي معلمة. هي ذكية. لدينا قطة. إنها صغيرة. إخوتي في المدرسة. هم طلاب.', qs: [mc('What is Sami\'s mother?', ['a doctor', 'a teacher', 'a student'], 1), mc('Which pronoun is used for the cat?', ['he', 'she', 'it'], 2)] },
      prac: [mc('الضمير المناسب لـ "the book":', ['he', 'it', 'she'], 1, 'الكتاب شيء → it.'), mc('الضمير المناسب لـ "Sara and I":', ['they', 'we', 'you'], 1), fill('Ahmed is my friend. ___ is a doctor.', 'he'), order('She is a teacher', 'هي معلمة'), listen('They are happy.', ['They are happy.', 'We are happy.', 'He is happy.'], 0), speak('We are students.', 'نحن طلاب.')],
      quiz: [mc('ما معنى "we"؟', ['هم', 'نحن', 'أنتم'], 1), mc('ضمير "the cat":', ['it', 'she', 'he'], 0), fill('Mona is a nurse. ___ is kind.', 'she'), fill('My brothers are at home. ___ are tired.', 'they'), tr('هو طبيب.', ['He is a doctor', 'He\'s a doctor']), order('They are my friends', 'هم أصدقائي'), mc('أي جملة صحيحة؟', ['i am happy.', 'I am happy.', 'I happy am.'], 1, 'I تُكتب كبيرة دائماً.'), listen('It is a book.', ['It is a book.', 'He is a boy.', 'It is a box.'], 0), dict('She is my friend.'), speak('He is a teacher.', 'هو معلم.')],
      write: { p: 'اكتب 3 جمل عن أشخاص تعرفهم باستخدام he و she و they.', s: 'My father is a doctor. He is kind. My sisters are students. They are smart.' }
    },
    {
      id: 'a1-03', u: 1, t: 'فعل الكينونة am / is / are', en: 'The Verb "to be"',
      goal: 'أن تستخدم am و is و are بشكل صحيح مع كل ضمير.',
      link: 'تعلمت الضمائر في الدرس السابق. الآن نربط كل ضمير بشكل فعل be المناسب له.',
      think: 'في العربية نقول "أنا طالب" بدون فعل. هل تتوقع أن الإنجليزية تحتاج كلمة إضافية بين "أنا" و"طالب"؟',
      explain: [
        'في العربية نقول "أنا سعيد" بدون فعل، لكن في الإنجليزية <b>لا بد</b> من فعل بينهما: I <b>am</b> happy. هذا أهم فرق!',
        '<b>am</b> مع I فقط: I am.',
        '<b>is</b> مع he / she / it ومع أي اسم مفرد: He is, She is, It is, Ali is.',
        '<b>are</b> مع you / we / they ومع أي اسم جمع: You are, We are, They are, The books are.',
        'الاختصارات شائعة جداً في الكلام: I\'m, you\'re, he\'s, she\'s, it\'s, we\'re, they\'re.',
        'نستخدم be للتعبير عن: الاسم والمهنة (I am a nurse)، الصفة (She is tall)، العمر (He is 20)، المكان (We are at home).'
      ],
      rules: ['I am', 'he / she / it is', 'you / we / they are', 'لا تحذف am/is/are كما في العربية', 'I\'m, he\'s, they\'re اختصارات'],
      ex: [['I am tired.', 'أنا متعب.'], ['You are kind.', 'أنت لطيف.'], ['He is 25 years old.', 'عمره 25 سنة.'], ['She is at work.', 'هي في العمل.'], ['It is cold today.', 'الجو بارد اليوم.'], ['We are from Syria.', 'نحن من سوريا.'], ['They\'re in the car.', 'هم في السيارة.']],
      vocab: [['tired', 'متعب'], ['kind', 'لطيف'], ['cold', 'بارد'], ['hot', 'حار'], ['tall', 'طويل'], ['short', 'قصير'], ['home', 'البيت'], ['work', 'العمل'], ['old', 'كبير في السن/قديم'], ['young', 'صغير في السن'], ['busy', 'مشغول'], ['hungry', 'جائع']],
      pron: [['are', 'تُنطق "آر" مع r أمريكية خفيفة، اللسان لا يلمس سقف الفم.'], ['is', 'تُنطق "إز" — الـ s هنا صوتها z.'], ['I\'m', 'آيْم — صوت واحد متصل.'], ['they\'re', 'تُنطق مثل there: ذِيَر.']],
      dlg: [['T', 'How are you today?', 'كيف حالك اليوم؟'], ['S', 'I am fine, thank you. I\'m a little tired.', 'أنا بخير، شكراً. أنا متعب قليلاً.'], ['T', 'Is your brother at home?', 'هل أخوك في البيت؟'], ['S', 'No, he is at work. He is busy.', 'لا، هو في العمل. هو مشغول.']],
      read: { en: 'My name is Rami. I am 30 years old. I am a driver. My wife is Huda. She is a nurse. Our children are young. They are 5 and 7. Today it is hot. We are at the beach.', ar: 'اسمي رامي. عمري 30 سنة. أنا سائق. زوجتي هدى. هي ممرضة. أطفالنا صغار. أعمارهم 5 و7. اليوم الجو حار. نحن على الشاطئ.', qs: [mc('How old is Rami?', ['20', '30', '7'], 1), mc('Where are they today?', ['at home', 'at work', 'at the beach'], 2)] },
      prac: [fill('I ___ a student.', 'am'), fill('She ___ my sister.', 'is'), fill('They ___ at school.', 'are'), mc('أكمل: The books ___ on the table.', ['is', 'am', 'are'], 2, 'books جمع → are.'), fix('He are tired.', ['He is tired.', 'He\'s tired.'], 'he يأخذ is.'), listen('We are hungry.', ['We are hungry.', 'We are angry.', 'He is hungry.'], 0), speak('I am from Egypt.', 'أنا من مصر.')],
      quiz: [fill('You ___ very kind.', 'are'), fill('It ___ cold today.', 'is'), fill('I ___ busy now.', 'am'), mc('أي جملة صحيحة؟', ['She tall.', 'She is tall.', 'She are tall.'], 1, 'لا بد من is بين الفاعل والصفة.'), fix('We is friends.', ['We are friends.', 'We\'re friends.']), tr('هم في البيت.', ['They are at home', 'They\'re at home', 'They are home']), tr('أنا جائع.', ['I am hungry', 'I\'m hungry']), order('My father is at work', 'أبي في العمل'), listen('She is a nurse.', ['She is a nurse.', 'She is in a car.', 'He is a nurse.'], 0), dict('They are young.'), speak('We are at home.', 'نحن في البيت.')],
      write: { p: 'اكتب 4 جمل عن عائلتك مستخدماً am و is و are.', s: 'I am 28 years old. My mother is a teacher. My brothers are tall. We are happy.' }
    },
    {
      id: 'a1-04', u: 1, t: 'النفي والسؤال مع be', en: 'Negatives & Questions with "be"',
      goal: 'أن تنفي الجمل (I am not…) وتطرح أسئلة (Are you…?) وتجيب عنها.',
      link: 'تعلمت am/is/are. اليوم نضيف not للنفي، ونقلب الترتيب لنصنع سؤالاً.',
      think: 'كيف تقول بالإنجليزية "أنا لست متعباً"؟ وأين تتوقع أن تضع كلمة النفي؟',
      explain: [
        'للنفي نضع <b>not</b> بعد am / is / are مباشرة: I am <b>not</b> tired. She is <b>not</b> here.',
        'الاختصارات: is not = <b>isn\'t</b>، are not = <b>aren\'t</b>. أما am not فلا تُختصر إلى amn\'t، نقول <b>I\'m not</b>.',
        'للسؤال نقدّم الفعل على الفاعل: You are a student → <b>Are you</b> a student? / He is here → <b>Is he</b> here?',
        'الإجابة المختصرة: Yes, I am. / No, I\'m not. — Yes, she is. / No, she isn\'t.',
        'تنبيه: في الإجابة بـ Yes لا نختصر: نقول Yes, I am وليس Yes, I\'m.'
      ],
      rules: ['النفي: am/is/are + not', 'isn\'t / aren\'t / I\'m not', 'السؤال: Am/Is/Are + الفاعل …?', 'Yes, I am. / No, I\'m not.'],
      ex: [['I am not hungry.', 'أنا لست جائعاً.'], ['He isn\'t at home.', 'هو ليس في البيت.'], ['We aren\'t late.', 'نحن لسنا متأخرين.'], ['Are you a student? Yes, I am.', 'هل أنت طالب؟ نعم.'], ['Is she your sister? No, she isn\'t.', 'هل هي أختك؟ لا.'], ['Is it expensive?', 'هل هو غالٍ؟'], ['Are they ready?', 'هل هم جاهزون؟']],
      vocab: [['not', 'ليس / لا'], ['yes', 'نعم'], ['no', 'لا'], ['late', 'متأخر'], ['ready', 'جاهز'], ['here', 'هنا'], ['there', 'هناك'], ['expensive', 'غالٍ'], ['cheap', 'رخيص'], ['sister', 'أخت'], ['brother', 'أخ'], ['sick', 'مريض']],
      pron: [['isn\'t', 'إزِنْت — لا تنطق الـ i الثانية طويلة.'], ['aren\'t', 'آرنْت مع r أمريكية.'], ['Are you…?', 'في السؤال يرتفع الصوت في آخر الجملة ↗.'], ['ready', 'رِدي — e قصيرة، وليست "ريدي".']],
      dlg: [['T', 'Are you ready for the lesson?', 'هل أنت جاهز للدرس؟'], ['S', 'Yes, I am.', 'نعم.'], ['T', 'Is your friend here today?', 'هل صديقك هنا اليوم؟'], ['S', 'No, he isn\'t. He is sick.', 'لا. هو مريض.'], ['T', 'Oh, I\'m sorry. Is it serious?', 'أوه، آسفة. هل الأمر خطير؟'], ['S', 'No, it isn\'t.', 'لا.']],
      read: { en: 'Tom is not at school today. He is sick. His sister Anna is at school. She is not sick. Are they twins? No, they aren\'t. Anna is 12 and Tom is 10.', ar: 'توم ليس في المدرسة اليوم. هو مريض. أخته آنا في المدرسة. هي ليست مريضة. هل هما توأم؟ لا. آنا عمرها 12 وتوم 10.', qs: [mc('Is Tom at school?', ['Yes, he is.', 'No, he isn\'t.'], 1), mc('Are Tom and Anna twins?', ['Yes, they are.', 'No, they aren\'t.'], 1)] },
      prac: [fill('She ___ not my sister.', 'is'), mc('نفي: They are late.', ['They not are late.', 'They aren\'t late.', 'They isn\'t late.'], 1), order('Are you ready', 'هل أنت جاهز؟'), mc('الرد على: Is he a doctor? (نعم)', ['Yes, he\'s.', 'Yes, he is.', 'Yes, he are.'], 1, 'لا نختصر بعد Yes.'), listen('Is it expensive?', ['Is it expensive?', 'It is expensive.', 'Is it cheap?'], 0), speak('I am not tired.', 'أنا لست متعباً.')],
      quiz: [fill('I ___ not hungry.', 'am'), tr('هو ليس هنا.', ['He is not here', 'He isn\'t here', 'He\'s not here']), tr('هل أنتِ جاهزة؟', ['Are you ready', 'Are you ready?']), order('Is she your teacher', 'هل هي معلمتك؟'), mc('أي سؤال صحيح؟', ['You are a student?', 'Are you a student?', 'Is you a student?'], 1), fix('I amn\'t late.', ['I\'m not late.', 'I am not late.'], 'لا يوجد amn\'t.'), mc('Are they cheap? — No, …', ['they isn\'t', 'they aren\'t', 'they not'], 1), listen('No, she isn\'t.', ['No, she isn\'t.', 'No, she is.', 'Yes, she is.'], 0), dict('Are you a student?'), speak('Is it expensive?', 'هل هو غالٍ؟')],
      write: { p: 'اكتب سؤالين بـ Are you / Is he وأجب عنهما بإجابات قصيرة.', s: 'Are you a student? Yes, I am. Is your brother tall? No, he isn\'t.' }
    },
    {
      id: 'a1-05', u: 2, t: 'الأرقام والعمر ورقم الهاتف', en: 'Numbers, Age & Phone Numbers',
      goal: 'أن تعد من 0 إلى 100 وتقول عمرك ورقم هاتفك وتسأل عنهما.',
      link: 'تعلمت "He is 25 years old" مع فعل be. اليوم نتقن الأرقام نفسها.',
      think: 'كم مرة تحتاج الأرقام في يومك؟ في السوق، الهاتف، الوقت… جرّب أن تعد من 1 إلى 5 بالإنجليزية الآن.',
      explain: [
        '0–10: zero, one, two, three, four, five, six, seven, eight, nine, ten.',
        '11–19: eleven, twelve, thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen. لاحظ النهاية <b>-teen</b>.',
        'العشرات: twenty, thirty, forty (بدون u!), fifty, sixty, seventy, eighty, ninety, <b>one hundred</b>. لاحظ النهاية <b>-ty</b>.',
        'الأرقام المركبة بشرطة: 21 = twenty-one، 45 = forty-five. الترتيب عكس العربية: العشرات أولاً.',
        'العمر: <b>How old are you?</b> → I\'m 30 (years old). لا تقل "I have 30 years" — هذا خطأ شائع من العربية والفرنسية!',
        'رقم الهاتف يُقرأ رقماً رقماً، والصفر يُقال <b>oh</b> أو zero: 0791 → oh-seven-nine-one.'
      ],
      rules: ['-teen للأرقام 13–19', '-ty للعشرات', '21 = twenty-one', 'How old are you? → I\'m 30.', 'لا تقل I have 30 years'],
      ex: [['How old are you? I\'m 27.', 'كم عمرك؟ عمري 27.'], ['My phone number is 555-0143.', 'رقم هاتفي 555-0143.'], ['I have two brothers.', 'لدي أخوان.'], ['The book is fifteen dollars.', 'الكتاب بخمسة عشر دولاراً.'], ['She is forty years old.', 'عمرها أربعون سنة.'], ['There are thirty students.', 'يوجد ثلاثون طالباً.']],
      vocab: [['one', '1'], ['two', '2'], ['three', '3'], ['five', '5'], ['eight', '8'], ['twelve', '12'], ['thirteen', '13'], ['thirty', '30'], ['forty', '40'], ['hundred', 'مئة'], ['number', 'رقم'], ['phone', 'هاتف'], ['dollar', 'دولار'], ['how old', 'كم عمر']],
      pron: [['thirteen / thirty', 'في thirteen الضغط على teen: ثِرْ-تيين. في thirty على أول المقطع: ثِرْ-دي. والـ t في thirty تُنطق كأنها d خفيفة باللهجة الأمريكية.'], ['three', 'th صوت "ث" — أخرج طرف لسانك، وليست "تري" أو "سري".'], ['five', 'v بالأسنان على الشفة السفلى مع اهتزاز — ليست f.'], ['twelve', 'تْوِلْف — الـ v في آخرها.']],
      dlg: [['T', 'How old are you?', 'كم عمرك؟'], ['S', 'I\'m thirty-two.', 'عمري اثنان وثلاثون.'], ['T', 'And what\'s your phone number?', 'وما رقم هاتفك؟'], ['S', 'It\'s oh-seven-seven, four-five-six, eight-nine-one-two.', 'إنه 077 456 8912.'], ['T', 'Thank you!', 'شكراً!']],
      read: { en: 'Maya is 19 years old. She is a university student. She has 3 sisters and 1 brother. Her phone number is 555-0128. Her class has 40 students.', ar: 'مايا عمرها 19 سنة. هي طالبة جامعية. لديها 3 أخوات وأخ واحد. رقم هاتفها 555-0128. صفها فيه 40 طالباً.', qs: [mc('How old is Maya?', ['nine', 'nineteen', 'ninety'], 1), mc('How many students are in her class?', ['14', '40', '4'], 1)] },
      prac: [mc('كيف تكتب 15؟', ['fifty', 'fifteen', 'fiveteen'], 1), mc('كيف تكتب 40؟', ['fourty', 'forty', 'fourteen'], 1, 'forty بدون u.'), fill('How ___ are you?', 'old'), fix('I have 25 years.', ['I am 25 years old.', 'I\'m 25 years old.', 'I am 25.', 'I\'m 25.']), listen('thirteen', ['thirteen', 'thirty', 'three'], 0), speak('I am twenty-five years old.', 'عمري خمس وعشرون سنة.')],
      quiz: [mc('67 =', ['sixty-seven', 'seventy-six', 'sixteen-seven'], 0), mc('12 =', ['twelve', 'twenty', 'twoteen'], 0), tr('كم عمرك؟', ['How old are you']), tr('عمري ثلاثون سنة.', ['I am thirty years old', 'I\'m thirty years old', 'I am thirty', 'I\'m thirty', 'I am 30 years old', 'I\'m 30 years old', 'I am 30', 'I\'m 30']), order('My phone number is five five five', 'رقم هاتفي 555'), listen('fifty', ['fifteen', 'fifty', 'five'], 1), listen('eighteen', ['eighty', 'eighteen', 'eight'], 1), dict('She is forty years old.'), speak('My phone number is five five five.', 'رقم هاتفي خمسة خمسة خمسة.')],
      write: { p: 'اكتب عمرك، وأعمار شخصين من عائلتك بالحروف (وليس بالأرقام).', s: 'I am thirty-four years old. My mother is sixty. My son is eight.' }
    },
    {
      id: 'a1-06', u: 2, t: 'الأسماء: a / an والجمع و this / that', en: 'Nouns: a/an, Plurals, this/that',
      goal: 'أن تستخدم a و an بشكل صحيح، وتجمع الأسماء، وتشير إلى الأشياء بـ this و that.',
      link: 'قلت "I am a student" — كلمة a هي أداة النكرة. اليوم نفهم متى نستخدم a أو an أو the.',
      think: 'انظر حولك الآن. ما الأشياء التي تراها؟ حاول تسمية شيئين منها بالإنجليزية.',
      explain: [
        '<b>a</b> قبل الاسم المفرد الذي يبدأ بصوت ساكن: a book, a car, a teacher.',
        '<b>an</b> قبل الاسم الذي يبدأ بصوت متحرك (a, e, i, o, u): an apple, an egg, an hour (لأن h لا تُنطق).',
        '<b>the</b> للشيء المعروف أو المذكور سابقاً: I have a car. The car is red.',
        'الجمع: نضيف <b>s</b> غالباً: book → books. وبعد s, sh, ch, x نضيف <b>es</b>: box → boxes. وبعض الكلمات شاذة: man → men, woman → women, child → children.',
        '<b>this</b> (هذا/هذه) للقريب المفرد، <b>that</b> (ذلك/تلك) للبعيد المفرد. وفي الجمع: <b>these</b> (هؤلاء القريبون)، <b>those</b> (أولئك البعيدون).'
      ],
      rules: ['a + صوت ساكن', 'an + صوت متحرك', 'the للمعروف', 'جمع: s أو es، man→men، child→children', 'this/these قريب — that/those بعيد'],
      ex: [['This is a pen.', 'هذا قلم.'], ['That is an umbrella.', 'تلك مظلة.'], ['These are my keys.', 'هذه مفاتيحي.'], ['Those children are happy.', 'أولئك الأطفال سعداء.'], ['I have an orange and two apples.', 'لدي برتقالة وتفاحتان.'], ['The box is heavy.', 'الصندوق ثقيل.']],
      vocab: [['pen', 'قلم'], ['key', 'مفتاح'], ['apple', 'تفاحة'], ['egg', 'بيضة'], ['umbrella', 'مظلة'], ['box', 'صندوق'], ['bag', 'حقيبة'], ['table', 'طاولة'], ['chair', 'كرسي'], ['man / men', 'رجل / رجال'], ['woman / women', 'امرأة / نساء'], ['child / children', 'طفل / أطفال'], ['hour', 'ساعة (مدة)']],
      pron: [['pen', 'p بدون اهتزاز ومع نفخة هواء — ليست b! جرّب: pen ≠ Ben.'], ['this / these', 'this بـ i قصيرة "ذِس"، these بـ ee طويلة "ذييز".'], ['women', 'تُنطق "وِمِن" وليس "وومن".'], ['boxes', 'بوكسِز — es تضيف مقطعاً.']],
      dlg: [['S', 'What\'s this?', 'ما هذا؟'], ['T', 'It\'s an eraser.', 'إنها ممحاة.'], ['S', 'And what are those?', 'وما تلك؟'], ['T', 'Those are markers. This marker is blue and that one is red.', 'تلك أقلام تحديد. هذا القلم أزرق وذاك أحمر.']],
      read: { en: 'This is my bag. In my bag there is a book, an apple, two pens and three keys. That is my brother\'s bag. His bag is big. There are four books and an umbrella in it.', ar: 'هذه حقيبتي. في حقيبتي كتاب وتفاحة وقلمان وثلاثة مفاتيح. تلك حقيبة أخي. حقيبته كبيرة. فيها أربعة كتب ومظلة.', qs: [mc('How many pens are in my bag?', ['one', 'two', 'three'], 1), mc('What is in my brother\'s bag?', ['an apple', 'an umbrella', 'keys'], 1)] },
      prac: [mc('___ egg', ['a', 'an'], 1), mc('___ chair', ['a', 'an'], 0), mc('جمع child:', ['childs', 'children', 'childes'], 1), fill('one box, two ___', 'boxes'), mc('للأشياء القريبة الجمع:', ['those', 'these', 'that'], 1), listen('These are my keys.', ['These are my keys.', 'This is my key.', 'Those are my keys.'], 0), speak('This is a pen.', 'هذا قلم.')],
      quiz: [mc('___ hour', ['a', 'an'], 1, 'h صامتة في hour.'), mc('___ university', ['a', 'an'], 0, 'university تبدأ بصوت "يو" الساكن.'), fill('one woman, two ___', 'women'), fill('one bag, three ___', 'bags'), fix('This are my books.', ['These are my books.']), tr('هذه تفاحة.', ['This is an apple']), tr('أولئك رجال.', ['Those are men']), order('That is an orange', 'تلك برتقالة'), listen('Those children are happy.', ['Those children are happy.', 'These children are happy.', 'This child is happy.'], 0), dict('I have an umbrella.'), speak('These are my keys.', 'هذه مفاتيحي.')],
      write: { p: 'صف 4 أشياء حولك مستخدماً this/that/these/those و a/an.', s: 'This is a chair. That is a window. These are my pens. Those are books.' }
    },
    {
      id: 'a1-07', u: 2, t: 'الصفات وتكوين الجملة', en: 'Adjectives & Building Sentences',
      goal: 'أن تصف الأشياء والأشخاص بالصفات وتعرف ترتيب الجملة الإنجليزية.',
      link: 'تعلمت الأسماء (book, car) والصفات البسيطة (happy, tall). الآن نجمعها في جمل صحيحة الترتيب.',
      think: 'في العربية نقول "سيارة حمراء" — الاسم ثم الصفة. هل تتوقع نفس الترتيب في الإنجليزية؟',
      explain: [
        'الصفة في الإنجليزية تأتي <b>قبل</b> الاسم، عكس العربية: سيارة حمراء = a <b>red</b> car.',
        'الصفة <b>لا تُجمع ولا تُؤنث</b>: a tall man, a tall woman, tall men. لا نقول "talls".',
        'الصفة يمكن أن تأتي بعد be: The car is red. She is beautiful.',
        'ترتيب الجملة الأساسي: <b>الفاعل + الفعل + المفعول/التكملة</b>: I (فاعل) like (فعل) coffee (مفعول).',
        'لتقوية الصفة: <b>very</b> (جداً) قبلها: very good, very big.',
        'أضداد مهمة: big/small, good/bad, new/old, hot/cold, easy/difficult, beautiful/ugly.'
      ],
      rules: ['الصفة قبل الاسم: a red car', 'الصفة لا تُجمع: tall men', 'فاعل + فعل + مفعول', 'very + صفة = جداً'],
      ex: [['She has a new phone.', 'لديها هاتف جديد.'], ['This is a very easy lesson.', 'هذا درس سهل جداً.'], ['They are good students.', 'هم طلاب جيدون.'], ['My house is small but beautiful.', 'بيتي صغير لكنه جميل.'], ['It is a difficult question.', 'إنه سؤال صعب.'], ['He drives an old car.', 'هو يقود سيارة قديمة.']],
      vocab: [['big', 'كبير'], ['small', 'صغير'], ['new', 'جديد'], ['good', 'جيد'], ['bad', 'سيئ'], ['easy', 'سهل'], ['difficult', 'صعب'], ['beautiful', 'جميل'], ['red', 'أحمر'], ['blue', 'أزرق'], ['green', 'أخضر'], ['very', 'جداً'], ['house', 'بيت'], ['car', 'سيارة']],
      pron: [['very', 'v بالأسنان مع اهتزاز — "ڤِري"، وليست "فيري" ولا "بيري".'], ['big', 'b مع اهتزاز وبدون نفخة — قارن big بـ pig.'], ['beautiful', 'بيو-تِ-فُل، والـ t تُنطق كـ d خفيفة باللهجة الأمريكية: بيودِفُل.'], ['difficult', 'الضغط على المقطع الأول: DI-fficult.']],
      dlg: [['T', 'Tell me about your house.', 'حدثني عن بيتك.'], ['S', 'My house is small. It has a green door.', 'بيتي صغير. له باب أخضر.'], ['T', 'Is it new?', 'هل هو جديد؟'], ['S', 'No, it is old but very beautiful.', 'لا، هو قديم لكنه جميل جداً.']],
      read: { en: 'Karim has a small apartment in a big city. His apartment has a blue sofa and a new TV. His neighbors are very friendly. The street is noisy, but Karim is happy.', ar: 'كريم لديه شقة صغيرة في مدينة كبيرة. في شقته كنبة زرقاء وتلفاز جديد. جيرانه ودودون جداً. الشارع مزعج لكن كريم سعيد.', qs: [mc('What color is the sofa?', ['red', 'blue', 'green'], 1), mc('How are his neighbors?', ['very friendly', 'noisy', 'new'], 0)] },
      prac: [mc('"قطة صغيرة":', ['a cat small', 'a small cat', 'small a cat'], 1), fix('They are talls men.', ['They are tall men.']), order('She has a beautiful garden', 'لديها حديقة جميلة'), mc('ضد easy:', ['difficult', 'big', 'new'], 0), listen('a very old car', ['a very old car', 'a very cold car', 'a very bold car'], 0), speak('This is a very good book.', 'هذا كتاب جيد جداً.')],
      quiz: [tr('سيارة حمراء', ['a red car', 'red car']), tr('هذا بيت كبير.', ['This is a big house']), order('I have a new blue phone', 'لدي هاتف أزرق جديد'), mc('أي جملة صحيحة؟', ['They are goods students.', 'They are good students.', 'They are students good.'], 1), fix('It is a book very easy.', ['It is a very easy book.']), fill('The test is not easy. It is ___.', 'difficult'), mc('ضد new:', ['old', 'bad', 'small'], 0), listen('My house is small but beautiful.', ['My house is small but beautiful.', 'My house is tall and beautiful.', 'My mouse is small.'], 0), dict('It is a difficult question.'), speak('She has a new car.', 'لديها سيارة جديدة.')],
      write: { p: 'صف غرفتك أو بيتك في 3–4 جمل مستخدماً صفات قبل الأسماء.', s: 'My room is small. It has a big window and a blue bed. It is very quiet.' }
    },
    {
      id: 'a1-08', u: 2, t: 'الأيام والشهور والوقت', en: 'Days, Months & Telling Time',
      goal: 'أن تقول أيام الأسبوع والشهور وتسأل عن الوقت وتجيب، وتستخدم in / on / at.',
      link: 'تعلمت الأرقام في الدرس الخامس — الآن نستخدمها لقول الوقت.',
      think: 'ما اليوم اليوم؟ وكم الساعة الآن؟ حاول أن تتخيل كيف تقولها بالإنجليزية.',
      explain: [
        'أيام الأسبوع تبدأ دائماً بحرف كبير: <b>Monday</b> الاثنين، Tuesday الثلاثاء، Wednesday الأربعاء، Thursday الخميس، Friday الجمعة، Saturday السبت، Sunday الأحد.',
        'الشهور كذلك بحرف كبير: January, February, March, April, May, June, July, August, September, October, November, December.',
        'السؤال عن الوقت: <b>What time is it?</b> → It\'s 7 o\'clock. / It\'s 7:30 (seven thirty) / It\'s half past seven.',
        'a.m. للصباح (قبل الظهر)، p.m. لبعد الظهر والمساء.',
        'حروف الجر للوقت: <b>at</b> مع الساعة (at 5 o\'clock)، <b>on</b> مع الأيام (on Monday)، <b>in</b> مع الشهور والسنوات وأجزاء اليوم (in May, in 2026, in the morning). استثناء: at night.'
      ],
      rules: ['الأيام والشهور بحرف كبير', 'What time is it? It\'s …', 'at + ساعة', 'on + يوم', 'in + شهر/سنة/الصباح — at night'],
      ex: [['Today is Wednesday.', 'اليوم الأربعاء.'], ['What time is it? It\'s ten o\'clock.', 'كم الساعة؟ إنها العاشرة.'], ['The class is at 6:30 p.m.', 'الحصة الساعة 6:30 مساءً.'], ['My birthday is in March.', 'عيد ميلادي في مارس.'], ['I don\'t work on Friday.', 'لا أعمل يوم الجمعة.'], ['I study English in the evening.', 'أدرس الإنجليزية في المساء.']],
      vocab: [['Monday', 'الاثنين'], ['Wednesday', 'الأربعاء'], ['Friday', 'الجمعة'], ['Sunday', 'الأحد'], ['January', 'يناير'], ['week', 'أسبوع'], ['month', 'شهر'], ['year', 'سنة'], ['today', 'اليوم'], ['tomorrow', 'غداً'], ['yesterday', 'أمس'], ['time', 'وقت'], ['o\'clock', 'تماماً (الساعة)'], ['half', 'نصف']],
      pron: [['Wednesday', 'تُنطق "وِنْزْدِي" — الـ d الأولى صامتة!'], ['Tuesday / Thursday', 'Tuesday: تووزدي. Thursday: ثِرْزْدي بـ th "ث".'], ['o\'clock', 'أُكْلاك — الضغط على clock.'], ['month', 'مَنْث — تنتهي بـ th "ث".']],
      dlg: [['S', 'Excuse me, what time is it?', 'عفواً، كم الساعة؟'], ['T', 'It\'s a quarter past four.', 'إنها الرابعة والربع.'], ['S', 'Thank you. Is the store open on Sunday?', 'شكراً. هل المتجر مفتوح يوم الأحد؟'], ['T', 'Yes, it is. It opens at nine in the morning.', 'نعم. يفتح الساعة التاسعة صباحاً.']],
      read: { en: 'Nadia works from Sunday to Thursday. She starts work at 8 a.m. and finishes at 4 p.m. On Friday and Saturday she is free. Her vacation is in August.', ar: 'نادية تعمل من الأحد إلى الخميس. تبدأ العمل الساعة 8 صباحاً وتنتهي 4 مساءً. يوما الجمعة والسبت عطلة لها. إجازتها في أغسطس.', qs: [mc('When does Nadia start work?', ['at 4 p.m.', 'at 8 a.m.', 'at 8 p.m.'], 1), mc('When is her vacation?', ['in August', 'on Friday', 'in April'], 0)] },
      prac: [mc('___ Monday', ['in', 'on', 'at'], 1), mc('___ 7 o\'clock', ['in', 'on', 'at'], 2), mc('___ July', ['in', 'on', 'at'], 0), fill('What ___ is it?', 'time'), listen('Wednesday', ['Wednesday', 'Tuesday', 'Thursday'], 0), speak('It\'s seven o\'clock.', 'إنها السابعة تماماً.')],
      quiz: [mc('اليوم الذي بعد Friday:', ['Thursday', 'Saturday', 'Sunday'], 1), mc('___ the morning', ['in', 'on', 'at'], 0), mc('___ night', ['in', 'on', 'at'], 2), fix('My birthday is on May.', ['My birthday is in May.']), tr('كم الساعة؟', ['What time is it', 'What\'s the time']), tr('الدرس يوم الأحد.', ['The lesson is on Sunday', 'The class is on Sunday']), order('I study at eight in the evening', 'أدرس الساعة الثامنة مساءً'), listen('It\'s half past three.', ['It\'s half past three.', 'It\'s a quarter past three.', 'It\'s three o\'clock.'], 0), dict('See you on Monday.'), speak('My birthday is in March.', 'عيد ميلادي في مارس.')],
      write: { p: 'اكتب برنامج يومك: متى تستيقظ، متى تعمل أو تدرس، وأي أيام عطلتك.', s: 'I wake up at 6 a.m. I work from Sunday to Thursday. I am free on Friday.' }
    },
    {
      id: 'a1-09', u: 3, t: 'الأفعال الأساسية والمضارع البسيط', en: 'Basic Verbs & Present Simple',
      goal: 'أن تتكلم عن عاداتك اليومية بالمضارع البسيط، وتضيف s مع he/she/it.',
      link: 'حتى الآن استخدمنا فعلاً واحداً هو be. اليوم نتعلم أفعال الحياة اليومية: work, eat, live…',
      think: 'ماذا تفعل كل صباح؟ فكّر في ثلاثة أفعال تقوم بها يومياً.',
      explain: [
        'المضارع البسيط للعادات والحقائق والروتين: I <b>drink</b> coffee every morning. Water <b>boils</b> at 100°C.',
        'مع I / you / we / they: الفعل كما هو: I work, they live.',
        'مع he / she / it: نضيف <b>s</b>: He work<b>s</b>, She live<b>s</b>. هذه أهم قاعدة وأكثر خطأ شائع!',
        'بعد o, s, sh, ch, x نضيف <b>es</b>: go → goes, watch → watches. وإذا انتهى بحرف ساكن + y: study → stud<b>ies</b>. شاذ: have → <b>has</b>.',
        'كلمات تدل على المضارع البسيط: every day, always (دائماً), usually (عادةً), often (غالباً), sometimes (أحياناً), never (أبداً). تأتي قبل الفعل: I <b>always</b> eat breakfast.'
      ],
      rules: ['المضارع البسيط = العادات والحقائق', 'he/she/it + فعل + s', 'go→goes, watch→watches, study→studies, have→has', 'always/usually/never قبل الفعل'],
      ex: [['I wake up at six.', 'أستيقظ الساعة السادسة.'], ['She works in a hospital.', 'هي تعمل في مستشفى.'], ['We eat lunch at one.', 'نتناول الغداء الساعة الواحدة.'], ['He goes to school by bus.', 'هو يذهب للمدرسة بالحافلة.'], ['My mother usually cooks dinner.', 'أمي عادةً تطبخ العشاء.'], ['They never drink coffee.', 'هم لا يشربون القهوة أبداً.'], ['She has two children.', 'لديها طفلان.']],
      vocab: [['work', 'يعمل'], ['live', 'يسكن / يعيش'], ['eat', 'يأكل'], ['drink', 'يشرب'], ['go', 'يذهب'], ['study', 'يدرس'], ['wake up', 'يستيقظ'], ['sleep', 'ينام'], ['watch', 'يشاهد'], ['read', 'يقرأ'], ['cook', 'يطبخ'], ['always', 'دائماً'], ['usually', 'عادةً'], ['never', 'أبداً']],
      pron: [['works / lives', 'نهاية s: بعد صوت مهموس (k, p, t) تُنطق s: works. بعد صوت مجهور تُنطق z: livz.'], ['watches', 'واتشِز — es تضيف مقطعاً كاملاً.'], ['usually', 'يُوجُوَلي — الصوت في الوسط مثل "ج" الشامية الخفيفة.'], ['work', 'وِرْك مع r أمريكية — ليست "ووك".']],
      dlg: [['T', 'What do you do every morning?', 'ماذا تفعل كل صباح؟'], ['S', 'I wake up at seven and I drink tea.', 'أستيقظ في السابعة وأشرب الشاي.'], ['T', 'And your brother?', 'وأخوك؟'], ['S', 'He wakes up at nine. He always sleeps late!', 'يستيقظ في التاسعة. هو دائماً ينام متأخراً!']],
      read: { en: 'Yousef lives in Dubai. He works in a bank. Every day he wakes up at 6:30 and goes to work by metro. He usually eats lunch with his friends. In the evening he watches TV or reads a book. He never sleeps after midnight.', ar: 'يوسف يسكن في دبي. يعمل في بنك. كل يوم يستيقظ 6:30 ويذهب للعمل بالمترو. عادةً يأكل الغداء مع أصدقائه. في المساء يشاهد التلفاز أو يقرأ كتاباً. لا ينام أبداً بعد منتصف الليل.', qs: [mc('Where does Yousef work?', ['in a hospital', 'in a bank', 'in a school'], 1), mc('How does he go to work?', ['by bus', 'by car', 'by metro'], 2)] },
      prac: [fill('She ___ (live) in Cairo.', 'lives'), fill('He ___ (watch) TV every night.', 'watches'), fill('My sister ___ (study) English.', 'studies'), mc('أي جملة صحيحة؟', ['He work in a bank.', 'He works in a bank.', 'He working in a bank.'], 1), order('I always drink tea in the morning', 'دائماً أشرب الشاي في الصباح'), listen('She goes to work by bus.', ['She goes to work by bus.', 'She goes to school by bus.', 'He goes to work by bus.'], 0), speak('I wake up at seven every day.', 'أستيقظ في السابعة كل يوم.')],
      quiz: [fill('My father ___ (go) to the mosque every Friday.', 'goes'), fill('They ___ (eat) dinner at eight.', 'eat'), fill('She ___ (have) a cat.', 'has'), fix('He drink coffee every morning.', ['He drinks coffee every morning.']), fix('I usually am eat breakfast.', ['I usually eat breakfast.']), tr('هي تعمل في مستشفى.', ['She works in a hospital', 'She works at a hospital']), tr('نحن نسكن في الرياض.', ['We live in Riyadh']), order('He never sleeps late', 'هو لا ينام متأخراً أبداً'), listen('He usually cooks dinner.', ['He usually cooks dinner.', 'He usually looks for dinner.', 'We usually cook dinner.'], 0), dict('She reads a book every night.'), speak('My brother works in a bank.', 'أخي يعمل في بنك.')],
      write: { p: 'اكتب 4 جمل عن روتينك اليومي وجملتين عن روتين شخص آخر (he/she).', s: 'I wake up at 6. I drink tea. I go to work by car. My wife works at a school. She reads every night.' }
    },
    {
      id: 'a1-10', u: 3, t: 'النفي والسؤال في المضارع البسيط', en: 'Present Simple: Negatives & Questions',
      goal: 'أن تنفي بـ don\'t / doesn\'t وتسأل بـ Do / Does وتجيب بإجابات قصيرة.',
      link: 'في الدرس السابق قلت "She works". اليوم نتعلم: "She doesn\'t work" و"Does she work?".',
      think: 'تذكّر: مع be كان النفي بـ not بعد is. لكن "I work" ليس فيها be… فكيف ننفيها برأيك؟',
      explain: [
        'مع الأفعال العادية نحتاج فعلاً مساعداً: <b>do</b> أو <b>does</b>.',
        'النفي: I / you / we / they + <b>don\'t</b> + فعل: I don\'t smoke. — he / she / it + <b>doesn\'t</b> + فعل: She doesn\'t eat meat.',
        'مهم جداً: بعد doesn\'t يعود الفعل لأصله بدون s: She doesn\'t <b>work</b> (وليس works).',
        'السؤال: <b>Do</b> you like tea? / <b>Does</b> he live here? — والفعل بدون s أيضاً.',
        'الإجابة القصيرة: Yes, I do. / No, I don\'t. — Yes, she does. / No, she doesn\'t.',
        'تذكّر الفرق: مع be (am/is/are) لا نستخدم do أبداً: "Are you tired?" وليس "Do you tired?".'
      ],
      rules: ['I/you/we/they don\'t + فعل', 'he/she/it doesn\'t + فعل بدون s', 'Do/Does + فاعل + فعل …?', 'Yes, I do / No, she doesn\'t', 'لا تجمع do مع am/is/are'],
      ex: [['I don\'t like coffee.', 'لا أحب القهوة.'], ['He doesn\'t work on Fridays.', 'هو لا يعمل أيام الجمعة.'], ['Do you speak English? Yes, a little.', 'هل تتحدث الإنجليزية؟ نعم، قليلاً.'], ['Does she live near here? No, she doesn\'t.', 'هل تسكن قريباً من هنا؟ لا.'], ['We don\'t have a car.', 'ليس لدينا سيارة.'], ['Do they play football? Yes, they do.', 'هل يلعبون كرة القدم؟ نعم.']],
      vocab: [['like', 'يحب'], ['speak', 'يتكلم'], ['understand', 'يفهم'], ['know', 'يعرف'], ['want', 'يريد'], ['need', 'يحتاج'], ['play', 'يلعب'], ['smoke', 'يدخن'], ['meat', 'لحم'], ['near', 'قريب من'], ['a little', 'قليلاً'], ['football', 'كرة القدم']],
      pron: [['don\'t', 'دَوْنْت — o تُنطق "أوْ"، والـ t في آخرها خفيفة جداً.'], ['doesn\'t', 'دَزِنْت — ليست "دوزنت".'], ['know', 'نَوْ — الـ k صامتة!'], ['Do you…?', 'في الكلام السريع تصير "دَيَ": Do you like → ديَ لايك.']],
      dlg: [['T', 'Do you understand me?', 'هل تفهمني؟'], ['S', 'Yes, I do. But I don\'t understand fast English.', 'نعم. لكنني لا أفهم الإنجليزية السريعة.'], ['T', 'No problem. Does your friend speak English?', 'لا مشكلة. هل يتحدث صديقك الإنجليزية؟'], ['S', 'No, he doesn\'t. He speaks French.', 'لا. هو يتحدث الفرنسية.']],
      read: { en: 'Leila doesn\'t eat meat. She is a vegetarian. She doesn\'t drink coffee, but she likes green tea. Does she cook? Yes, she does. She cooks every day. Her husband doesn\'t cook, but he washes the dishes.', ar: 'ليلى لا تأكل اللحم. هي نباتية. لا تشرب القهوة لكنها تحب الشاي الأخضر. هل تطبخ؟ نعم. تطبخ كل يوم. زوجها لا يطبخ لكنه يغسل الصحون.', qs: [mc('Does Leila drink coffee?', ['Yes, she does.', 'No, she doesn\'t.'], 1), mc('What does her husband do?', ['He cooks.', 'He washes the dishes.', 'He drinks tea.'], 1)] },
      prac: [fill('I ___ like fish.', 'don\'t'), fill('She ___ speak French.', 'doesn\'t'), mc('___ he play football?', ['Do', 'Does', 'Is'], 1), fix('She doesn\'t works here.', ['She doesn\'t work here.']), order('Do you want some water', 'هل تريد بعض الماء؟'), listen('Does she know you?', ['Does she know you?', 'Do you know her?', 'She doesn\'t know you.'], 0), speak('I don\'t understand. Can you repeat?', 'لا أفهم. هل يمكنك الإعادة؟')],
      quiz: [fill('We ___ (not) have a car.', 'don\'t'), fill('___ your brother live here?', 'does'), fill('___ you like pizza?', 'do'), mc('Does he smoke? — No, …', ['he don\'t', 'he doesn\'t', 'he isn\'t'], 1), fix('Do you tired?', ['Are you tired?'], 'مع الصفة نستخدم be.'), fix('He don\'t know the answer.', ['He doesn\'t know the answer.']), tr('أنا لا أتكلم الفرنسية.', ['I don\'t speak French', 'I do not speak French']), tr('هل تحب الشاي؟', ['Do you like tea']), order('She doesn\'t eat meat', 'هي لا تأكل اللحم'), listen('Yes, they do.', ['Yes, they do.', 'Yes, they are.', 'No, they don\'t.'], 0), dict('Do you speak English?'), speak('Does she work on Saturday?', 'هل تعمل يوم السبت؟')],
      write: { p: 'اكتب 3 أشياء لا تفعلها، وسؤالين تسألهما لصديق جديد بـ Do you…?', s: 'I don\'t smoke. I don\'t like fish. I don\'t work on Friday. Do you play football? Do you like movies?' }
    },
    {
      id: 'a1-11', u: 3, t: 'المضارع المستمر', en: 'Present Continuous',
      goal: 'أن تصف ما يحدث الآن باستخدام am/is/are + فعل-ing، وتفرّقه عن المضارع البسيط.',
      link: 'تعلمت المضارع البسيط للعادات. الآن نتعلم زمناً للأشياء التي تحدث في هذه اللحظة — ونستخدم am/is/are الذي تعرفه!',
      think: 'ماذا تفعل أنت الآن في هذه اللحظة؟ وما الفرق بين "أدرس كل يوم" و"أدرس الآن"؟',
      explain: [
        'المضارع المستمر للحدث الجاري <b>الآن</b>: I <b>am studying</b> now. She <b>is cooking</b>.',
        'التكوين: <b>am / is / are + الفعل + ing</b>.',
        'الإملاء: make → mak<b>ing</b> (نحذف e)، run → ru<b>nn</b>ing، swim → swi<b>mm</b>ing (نضاعف الحرف الأخير بعد حركة قصيرة).',
        'النفي: She is<b>n\'t</b> sleeping. السؤال: <b>Are</b> you listening? → Yes, I am.',
        'كلمات دالة: now (الآن)، right now، at the moment، Look! Listen!',
        'الفرق: I <b>work</b> in a bank (عادة، عملي الدائم) — I\'m <b>working</b> from home today (الآن/مؤقتاً). بعض الأفعال لا تأتي بـ ing عادةً: like, know, want, understand.'
      ],
      rules: ['am/is/are + فعل-ing = يحدث الآن', 'make→making, run→running', 'Are you …ing? Yes, I am.', 'لا نقول I am knowing / I am liking'],
      ex: [['I\'m learning English now.', 'أنا أتعلم الإنجليزية الآن.'], ['Look! It\'s raining.', 'انظر! إنها تمطر.'], ['She is talking on the phone.', 'هي تتحدث على الهاتف.'], ['They aren\'t watching TV.', 'هم لا يشاهدون التلفاز.'], ['What are you doing?', 'ماذا تفعل؟'], ['The children are playing in the garden.', 'الأطفال يلعبون في الحديقة.']],
      vocab: [['now', 'الآن'], ['rain', 'تمطر'], ['talk', 'يتحدث'], ['listen', 'يستمع'], ['wait', 'ينتظر'], ['run', 'يجري'], ['swim', 'يسبح'], ['write', 'يكتب'], ['sit', 'يجلس'], ['wear', 'يرتدي'], ['garden', 'حديقة'], ['at the moment', 'في هذه اللحظة']],
      pron: [['-ing', 'صوت ng واحد من الأنف بدون نطق g واضح: سِنْ(ج) خفيفة — working: وِرْكِنْ(ق).'], ['talking', 'l صامتة: تَاكِنْق.'], ['listen', 't صامتة: لِسِن.'], ['write', 'w ثم r: رايْت — الـ w صامتة.']],
      dlg: [['T', 'What are you doing right now?', 'ماذا تفعل الآن؟'], ['S', 'I\'m studying with you!', 'أنا أدرس معك!'], ['T', 'Great! And what is your family doing?', 'رائع! وماذا تفعل عائلتك؟'], ['S', 'My wife is cooking and the kids are sleeping.', 'زوجتي تطبخ والأطفال نائمون.']],
      read: { en: 'It\'s Saturday afternoon. I\'m sitting in the park. The sun is shining. Some children are playing football and an old man is reading a newspaper. My friend is not here. She is working today.', ar: 'إنه عصر السبت. أنا جالس في الحديقة. الشمس مشرقة. بعض الأطفال يلعبون الكرة ورجل عجوز يقرأ صحيفة. صديقتي ليست هنا. هي تعمل اليوم.', qs: [mc('What are the children doing?', ['reading', 'playing football', 'sleeping'], 1), mc('Why isn\'t the friend in the park?', ['She is working.', 'She is sleeping.', 'She is sick.'], 0)] },
      prac: [fill('She is ___ (write) an email.', 'writing'), fill('They are ___ (swim) now.', 'swimming'), mc('Look! The baby ___.', ['sleeps', 'is sleeping', 'sleeping'], 1), mc('أيهما صحيح للعادة؟', ['I go to the gym every day.', 'I am going to the gym every day.'], 0), order('What are you doing now', 'ماذا تفعل الآن؟'), listen('It\'s raining.', ['It\'s raining.', 'It\'s running.', 'It rains.'], 0), speak('I am learning English now.', 'أنا أتعلم الإنجليزية الآن.')],
      quiz: [fill('We are ___ (wait) for the bus.', 'waiting'), fill('He is ___ (run) in the park.', 'running'), fix('I am know the answer.', ['I know the answer.']), fix('She cooking now.', ['She is cooking now.', 'She\'s cooking now.']), mc('Are you listening? — Yes, …', ['I do', 'I am', 'I listening'], 1), tr('هي تتحدث على الهاتف.', ['She is talking on the phone', 'She\'s talking on the phone']), tr('ماذا تفعل؟', ['What are you doing']), order('The children are not sleeping', 'الأطفال ليسوا نائمين'), listen('They are sitting in the garden.', ['They are sitting in the garden.', 'They sit in the garden.', 'They are eating in the garden.'], 0), dict('I am waiting for you.'), speak('What are you doing right now?', 'ماذا تفعل الآن؟')],
      write: { p: 'اكتب 4 جمل تصف ما يحدث حولك الآن.', s: 'I am sitting at my desk. My phone is ringing. My son is playing. It is raining outside.' }
    },
    {
      id: 'a1-12', u: 3, t: 'الماضي البسيط', en: 'Past Simple',
      goal: 'أن تتحدث عن أمس والماضي: was/were، الأفعال المنتظمة -ed، وأهم الأفعال الشاذة.',
      link: 'تكلمنا عن العادات (المضارع البسيط) وما يحدث الآن (المستمر). اليوم ننتقل إلى ما حدث وانتهى.',
      think: 'ماذا فعلت أمس؟ فكّر في 3 أشياء. هل تتوقع أن الفعل سيتغير شكله؟',
      explain: [
        'ماضي be: <b>was</b> مع I / he / she / it، و<b>were</b> مع you / we / they. مثال: I was tired yesterday. They were at home.',
        'الأفعال المنتظمة: نضيف <b>-ed</b>: work → worked, play → played, live → lived, study → studied.',
        'أفعال شاذة مهمة يجب حفظها: go → <b>went</b>, eat → <b>ate</b>, have → <b>had</b>, see → <b>saw</b>, buy → <b>bought</b>, come → <b>came</b>, make → <b>made</b>, get → <b>got</b>.',
        'شكل الماضي واحد مع كل الضمائر: I went, she went, they went.',
        'النفي والسؤال بـ <b>did</b> والفعل يعود لأصله: I <b>didn\'t go</b>. <b>Did</b> you <b>eat</b>? — Yes, I did.',
        'كلمات دالة: yesterday, last night, last week, two days ago, in 2020.'
      ],
      rules: ['was (I/he/she/it) — were (you/we/they)', 'منتظم: + ed', 'go→went, eat→ate, have→had, see→saw, buy→bought', 'didn\'t + فعل أصلي', 'Did + فاعل + فعل أصلي?'],
      ex: [['I was at home yesterday.', 'كنت في البيت أمس.'], ['We watched a movie last night.', 'شاهدنا فيلماً الليلة الماضية.'], ['She went to the market.', 'ذهبت إلى السوق.'], ['I didn\'t see him.', 'لم أره.'], ['Did you eat breakfast? Yes, I did.', 'هل تناولت الفطور؟ نعم.'], ['They bought a new car two years ago.', 'اشتروا سيارة جديدة قبل سنتين.']],
      vocab: [['yesterday', 'أمس'], ['last night', 'الليلة الماضية'], ['ago', 'منذ / قبل'], ['was / were', 'كان / كانوا'], ['went', 'ذهب'], ['ate', 'أكل'], ['had', 'كان لديه / تناول'], ['saw', 'رأى'], ['bought', 'اشترى'], ['came', 'جاء'], ['visited', 'زار'], ['market', 'سوق']],
      pron: [['-ed', 'ثلاثة أصوات: worked = وِرْكْت (t)، played = بليْد (d)، wanted = وانتِد (id — فقط بعد t أو d).'], ['bought', 'بَات — gh صامتة.'], ['saw', 'سَا — مثل صوت "سا" المفتوح.'], ['ate', 'إيْت.']],
      dlg: [['T', 'What did you do yesterday?', 'ماذا فعلت أمس؟'], ['S', 'I visited my parents. We had dinner together.', 'زرت والديّ. تناولنا العشاء معاً.'], ['T', 'That\'s nice! Did you study English?', 'جميل! هل درست الإنجليزية؟'], ['S', 'Yes, I did. I studied for thirty minutes.', 'نعم. درست ثلاثين دقيقة.']],
      read: { en: 'Last Friday was a busy day for Hassan. In the morning he went to the market and bought fruit and bread. In the afternoon he visited his grandmother. She made a big lunch. In the evening he was very tired, so he didn\'t go out.', ar: 'الجمعة الماضية كانت يوماً مزدحماً لحسن. في الصباح ذهب إلى السوق واشترى فاكهة وخبزاً. بعد الظهر زار جدته. أعدّت غداءً كبيراً. في المساء كان متعباً جداً فلم يخرج.', qs: [mc('What did Hassan buy?', ['fruit and bread', 'a car', 'meat'], 0), mc('Did he go out in the evening?', ['Yes, he did.', 'No, he didn\'t.'], 1)] },
      prac: [fill('I ___ tired yesterday.', 'was'), fill('They ___ at the party.', 'were'), fill('She ___ (go) to work by taxi.', 'went'), fill('We ___ (play) football last week.', 'played'), fix('I didn\'t went to school.', ['I didn\'t go to school.']), listen('We watched a movie.', ['We watched a movie.', 'We watch a movie.', 'We washed a movie.'], 0), speak('I visited my friend yesterday.', 'زرت صديقي أمس.')],
      quiz: [fill('He ___ (eat) pizza last night.', 'ate'), fill('I ___ (buy) a new phone.', 'bought'), fill('You ___ late yesterday.', 'were'), mc('___ you see the movie?', ['Do', 'Did', 'Were'], 1), fix('She goed to Cairo last year.', ['She went to Cairo last year.']), fix('Did you saw him?', ['Did you see him?']), tr('ذهبت إلى السوق أمس.', ['I went to the market yesterday', 'Yesterday I went to the market']), tr('لم نشاهد التلفاز.', ['We didn\'t watch TV', 'We did not watch TV', 'We didn\'t watch the TV']), order('She was at home last night', 'كانت في البيت الليلة الماضية'), listen('They came two days ago.', ['They came two days ago.', 'They come every day.', 'They came today.'], 0), dict('I had a good day.'), speak('Did you study yesterday?', 'هل درست أمس؟')],
      write: { p: 'اكتب 4–5 جمل عن ما فعلته أمس.', s: 'Yesterday I woke up at seven. I went to work. I had lunch with my friend. In the evening I watched TV.' }
    },
    {
      id: 'a1-13', u: 3, t: 'المستقبل: will و going to', en: 'The Future: will & going to',
      goal: 'أن تتحدث عن خططك وتوقعاتك للمستقبل باستخدام going to و will.',
      link: 'بعد الماضي والحاضر، نكمل الصورة بالمستقبل. ستلاحظ أن going to تستخدم am/is/are مرة أخرى!',
      think: 'ما خطتك لنهاية هذا الأسبوع؟ فكّر في شيء قررته مسبقاً وشيء قد يحدث.',
      explain: [
        '<b>going to</b> للخطط والنوايا المقررة مسبقاً: I <b>am going to</b> visit my uncle tomorrow. التكوين: am/is/are + going to + فعل أصلي.',
        '<b>will</b> للقرار اللحظي والوعود والتوقعات: The phone is ringing — I\'ll answer it! / I <b>will</b> help you. / It will be sunny tomorrow.',
        'will لا تتغير مع الضمائر، والفعل بعدها أصلي: She will come (وليس will comes).',
        'النفي: I\'m not going to… / I <b>won\'t</b> (= will not) forget.',
        'السؤال: Are you going to…? / Will you help me?',
        'كلمات دالة: tomorrow, next week, next year, soon (قريباً), later (لاحقاً), tonight.'
      ],
      rules: ['am/is/are + going to + فعل = خطة', 'will + فعل = قرار لحظي/وعد/توقع', 'won\'t = will not', 'الفعل بعد will أصلي دائماً'],
      ex: [['I\'m going to travel next month.', 'سأسافر الشهر القادم.'], ['She is going to study medicine.', 'ستدرس الطب.'], ['I\'ll call you later.', 'سأتصل بك لاحقاً.'], ['Don\'t worry, I won\'t be late.', 'لا تقلق، لن أتأخر.'], ['Will you help me, please?', 'هل ستساعدني من فضلك؟'], ['It\'s going to rain. Look at the clouds!', 'ستمطر. انظر إلى الغيوم!']],
      vocab: [['tomorrow', 'غداً'], ['next', 'القادم'], ['soon', 'قريباً'], ['later', 'لاحقاً'], ['tonight', 'الليلة'], ['travel', 'يسافر'], ['visit', 'يزور'], ['help', 'يساعد'], ['call', 'يتصل'], ['plan', 'خطة'], ['weekend', 'عطلة نهاية الأسبوع'], ['worry', 'يقلق']],
      pron: [['going to', 'في الكلام الأمريكي السريع تُنطق "gonna" (غَنا): I\'m gonna travel. لا تكتبها هكذا في الكتابة الرسمية.'], ['I\'ll', 'آيْل — l مظلمة في آخرها.'], ['won\'t', 'وَوْنْت — تختلف عن want (وانْت).'], ['weekend', 'الضغط على week: WEEK-end.']],
      dlg: [['T', 'What are you going to do this weekend?', 'ماذا ستفعل في عطلة نهاية الأسبوع؟'], ['S', 'I\'m going to visit my family.', 'سأزور عائلتي.'], ['T', 'Sounds nice! Will you practice English too?', 'يبدو جميلاً! هل ستتدرب على الإنجليزية أيضاً؟'], ['S', 'Yes, I will. I promise!', 'نعم، سأفعل. أعدك!']],
      read: { en: 'Next year Salma is going to finish university. She is going to look for a job in a big company. She thinks she will work hard and she will learn a lot. Her parents are going to visit her in June.', ar: 'في العام القادم ستنهي سلمى الجامعة. ستبحث عن عمل في شركة كبيرة. تعتقد أنها ستعمل بجد وستتعلم كثيراً. سيزورها والداها في يونيو.', qs: [mc('What is Salma going to do next year?', ['start university', 'finish university', 'visit her parents'], 1), mc('When are her parents going to visit?', ['in June', 'next year', 'tomorrow'], 0)] },
      prac: [fill('I am ___ to visit my uncle.', 'going'), fill('She ___ (will) help you.', 'will'), mc('قرار لحظي: "I\'m thirsty." — "I ___ get you some water."', ['\'ll', 'am going to'], 0), fix('He will comes tomorrow.', ['He will come tomorrow.']), order('We are going to travel next week', 'سنسافر الأسبوع القادم'), listen('I won\'t be late.', ['I won\'t be late.', 'I want to be late.', 'I will be late.'], 0), speak('I am going to study tomorrow.', 'سأدرس غداً.')],
      quiz: [fill('They are going ___ buy a house.', 'to'), fill('I ___ forget. I promise. (لن)', 'won\'t'), mc('خطة مقررة:', ['I will visit Paris next month, I bought the tickets.', 'I\'m going to visit Paris next month. I bought the tickets.'], 1), fix('She is going to visits her aunt.', ['She is going to visit her aunt.']), tr('سأتصل بك لاحقاً.', ['I\'ll call you later', 'I will call you later']), tr('هل ستساعدني؟', ['Will you help me']), order('It is going to rain', 'ستمطر'), listen('Are you going to travel?', ['Are you going to travel?', 'Are you traveling?', 'Did you travel?'], 0), dict('I will call you tonight.'), speak('What are you going to do this weekend?', 'ماذا ستفعل في نهاية الأسبوع؟')],
      write: { p: 'اكتب 3 خطط لك بـ going to، ووعدين بـ will.', s: 'I am going to study every day. I am going to visit London. I am going to buy a car. I will be patient. I will not give up.' }
    },
    {
      id: 'a1-14', u: 4, t: 'كلمات الاستفهام والمحادثات اليومية', en: 'Question Words & Everyday Conversations',
      goal: 'أن تطرح أسئلة بـ What, Where, When, Who, How, Why وتجري محادثات في المقهى والسوق.',
      link: 'تعلمت أسئلة Yes/No بـ Are you و Do you. الآن نتعلم الأسئلة المفتوحة التي تحتاج إجابة كاملة.',
      think: 'أنت في مقهى في نيويورك. ماذا تحتاج أن تسأل وتقول لتطلب قهوة؟',
      explain: [
        'كلمات الاستفهام: <b>What</b> ماذا/ما، <b>Where</b> أين، <b>When</b> متى، <b>Who</b> من، <b>Why</b> لماذا، <b>How</b> كيف، <b>How much</b> كم السعر، <b>How many</b> كم العدد، <b>Which</b> أيّ.',
        'الترتيب: كلمة الاستفهام + do/does/did أو am/is/are + الفاعل + الفعل: <b>Where do you live?</b> / <b>What is your job?</b>',
        'مع be: Where <b>is</b> the bathroom? / How <b>are</b> you?',
        'عبارات المقهى والسوق المهذبة: <b>Can I have</b> a coffee, please? / <b>I\'d like</b> (= I would like) a sandwich. / <b>How much is</b> it? / Here you are. / Thank you!',
        'كلمة <b>please</b> مهمة جداً في الثقافة الأمريكية للتهذيب.'
      ],
      rules: ['What/Where/When/Who/Why/How', 'استفهام + do/does + فاعل + فعل', 'How much (سعر/غير معدود) — How many (عدد)', 'Can I have…, please? / I\'d like…'],
      ex: [['Where do you work?', 'أين تعمل؟'], ['What time does the shop open?', 'متى يفتح المتجر؟'], ['Who is that man?', 'من ذلك الرجل؟'], ['Why are you sad?', 'لماذا أنت حزين؟'], ['How much is this shirt?', 'كم سعر هذا القميص؟'], ['Can I have a large coffee, please?', 'هل يمكنني الحصول على قهوة كبيرة من فضلك؟'], ['I\'d like a chicken sandwich.', 'أود شطيرة دجاج.']],
      vocab: [['where', 'أين'], ['when', 'متى'], ['who', 'من'], ['why', 'لماذا'], ['how', 'كيف'], ['how much', 'كم (السعر)'], ['how many', 'كم (العدد)'], ['please', 'من فضلك'], ['thank you', 'شكراً'], ['coffee', 'قهوة'], ['water', 'ماء'], ['shirt', 'قميص'], ['large', 'كبير (حجم)'], ['bathroom', 'دورة المياه']],
      pron: [['water', 'باللهجة الأمريكية: وادِر — الـ t تصير d خفيفة.'], ['what / where / when', 'wh تُنطق w: وَت، وِير، وِن.'], ['who', 'هوو — هنا w صامتة وتُنطق h.'], ['coffee', 'كَافي أو كوفي — الضغط على المقطع الأول.']],
      dlg: [['T', 'Hi! What can I get you?', 'أهلاً! ماذا أحضر لك؟'], ['S', 'Can I have a small coffee, please?', 'هل يمكنني الحصول على قهوة صغيرة من فضلك؟'], ['T', 'Sure. Anything else?', 'بالتأكيد. شيء آخر؟'], ['S', 'Yes, I\'d like a muffin. How much is it?', 'نعم، أود كعكة. كم السعر؟'], ['T', 'That\'s five dollars and fifty cents.', 'خمسة دولارات وخمسون سنتاً.'], ['S', 'Here you are. Thank you!', 'تفضل. شكراً!']],
      read: { en: 'Sam: Excuse me, where is the train station? — Woman: It\'s on Main Street, near the bank. — Sam: How can I get there? — Woman: Walk straight and turn left. It takes five minutes. — Sam: Thank you very much!', ar: 'سام: عفواً، أين محطة القطار؟ — امرأة: في الشارع الرئيسي قرب البنك. — سام: كيف أصل إليها؟ — امرأة: امشِ مستقيماً ثم انعطف يساراً. تستغرق خمس دقائق. — سام: شكراً جزيلاً!', qs: [mc('Where is the station?', ['near the bank', 'near the school', 'on the left'], 0), mc('How long does it take?', ['five hours', 'fifteen minutes', 'five minutes'], 2)] },
      prac: [mc('___ do you live? — In Amman.', ['What', 'Where', 'When'], 1), mc('___ is your birthday? — In May.', ['When', 'Who', 'Why'], 0), mc('___ brothers do you have?', ['How much', 'How many'], 1), fill('___ I have some water, please?', 'can'), order('Where do you work', 'أين تعمل؟'), listen('How much is it?', ['How much is it?', 'How many are there?', 'Who is it?'], 0), speak('Can I have a coffee, please?', 'هل يمكنني الحصول على قهوة من فضلك؟')],
      quiz: [mc('___ is that woman? — She\'s my aunt.', ['What', 'Who', 'Where'], 1), mc('___ are you late? — Because of traffic.', ['Why', 'How', 'When'], 0), fix('Where you live?', ['Where do you live?']), fix('What time the bank opens?', ['What time does the bank open?']), tr('كم سعر هذا؟', ['How much is this', 'How much is it', 'How much does this cost', 'How much does it cost']), tr('أين الحمام؟', ['Where is the bathroom', 'Where\'s the bathroom', 'Where is the restroom', 'Where is the toilet']), order('I would like a large tea please', 'أود شاياً كبيراً من فضلك'), listen('What time does the shop open?', ['What time does the shop open?', 'What time does the shop close?', 'When is the shop open?'], 0), dict('Where is the train station?'), speak('I would like a sandwich, please.', 'أود شطيرة من فضلك.')],
      write: { p: 'اكتب حواراً قصيراً (4 أسطر) تطلب فيه شيئاً في مقهى أو متجر وتسأل عن السعر.', s: 'Hi! Can I have a tea, please? — Sure. — How much is it? — Two dollars. — Here you are. Thank you!' }
    },
    {
      id: 'a1-15', u: 4, t: 'القراءة والكتابة: يومي وحياتي', en: 'Reading & Writing: My Day, My Life',
      goal: 'أن تقرأ نصاً قصيراً وتفهمه، وتكتب فقرة من 5–6 جمل عنك مستخدماً كل ما تعلمته في A1.',
      link: 'هذا درس جامع: ستستخدم be، والضمائر، والأزمنة الأربعة، والأرقام، والوقت، والأسئلة معاً.',
      think: 'لو كتبت رسالة لصديق أمريكي جديد، ماذا ستخبره عن نفسك؟',
      explain: [
        'لكتابة فقرة جيدة عن نفسك رتّب أفكارك: <b>1)</b> من أنت (اسمك، عمرك، بلدك) <b>2)</b> عملك أو دراستك <b>3)</b> روتينك (مضارع بسيط) <b>4)</b> ماذا فعلت مؤخراً (ماضٍ) <b>5)</b> خططك (going to).',
        'أدوات الربط تجعل كتابتك طبيعية: <b>and</b> (و)، <b>but</b> (لكن)، <b>because</b> (لأن)، <b>so</b> (لذلك)، <b>then</b> (ثم)، <b>also</b> (أيضاً).',
        'علامات الترقيم: نبدأ الجملة بحرف كبير وننهيها بنقطة. السؤال ينتهي بـ ?.',
        'عند القراءة: اقرأ مرة لفهم الفكرة العامة، ثم مرة ثانية للتفاصيل. لا تترجم كل كلمة!'
      ],
      rules: ['رتّب: من أنت → عملك → روتينك → الماضي → الخطط', 'and / but / because / so / then', 'حرف كبير في البداية ونقطة في النهاية', 'اقرأ للفكرة العامة أولاً'],
      ex: [['I like tea, but I don\'t like coffee.', 'أحب الشاي لكني لا أحب القهوة.'], ['I study English because I want a better job.', 'أدرس الإنجليزية لأني أريد عملاً أفضل.'], ['I was tired, so I went to bed early.', 'كنت متعباً لذلك نمت مبكراً.'], ['I eat breakfast and then I go to work.', 'أتناول الفطور ثم أذهب للعمل.'], ['My sister also speaks English.', 'أختي أيضاً تتحدث الإنجليزية.']],
      vocab: [['and', 'و'], ['but', 'لكن'], ['because', 'لأن'], ['so', 'لذلك'], ['then', 'ثم'], ['also', 'أيضاً'], ['job', 'وظيفة'], ['better', 'أفضل'], ['early', 'مبكراً'], ['family', 'عائلة'], ['life', 'حياة'], ['learn', 'يتعلم']],
      pron: [['because', 'بِكَز — الضغط على المقطع الثاني: be-CAUSE.'], ['family', 'فامِلي — ثلاثة مقاطع قصيرة.'], ['learn', 'لِرْن مع r أمريكية.'], ['early', 'إرْلي — تبدأ بصوت ər.']],
      dlg: [['T', 'Tell me about yourself.', 'حدثني عن نفسك.'], ['S', 'My name is Ali. I\'m 30 and I\'m from Iraq. I work in a shop.', 'اسمي علي. عمري 30 وأنا من العراق. أعمل في متجر.'], ['T', 'Why are you learning English?', 'لماذا تتعلم الإنجليزية؟'], ['S', 'Because I\'m going to travel to America next year.', 'لأنني سأسافر إلى أمريكا العام القادم.']],
      read: { en: 'My name is Fatima. I am 24 years old and I live in Tunis with my family. I am a nurse, so I work long hours. I usually wake up at 5:30 because my shift starts at 7. Last weekend I was free, so I visited the old city with my friends. We ate couscous and took many photos. Next month I am going to start an English course because I want to work abroad.', ar: 'اسمي فاطمة. عمري 24 وأسكن في تونس مع عائلتي. أنا ممرضة لذلك أعمل ساعات طويلة. عادة أستيقظ 5:30 لأن مناوبتي تبدأ في 7. في نهاية الأسبوع الماضي كنت متفرغة فزرت المدينة القديمة مع أصدقائي. أكلنا الكسكسي والتقطنا صوراً كثيرة. الشهر القادم سأبدأ دورة إنجليزية لأني أريد العمل في الخارج.', qs: [mc('What is Fatima\'s job?', ['a teacher', 'a nurse', 'a doctor'], 1), mc('Why does she wake up early?', ['Her shift starts at 7.', 'She goes to the gym.', 'She studies English.'], 0), mc('What is she going to do next month?', ['visit the old city', 'start an English course', 'travel abroad'], 1)] },
      prac: [mc('I was hungry, ___ I made a sandwich.', ['but', 'so', 'because'], 1), mc('I like her ___ she is kind.', ['because', 'but', 'so'], 0), fill('I eat breakfast and ___ I go to work.', 'then'), order('I study English because I love it', 'أدرس الإنجليزية لأنني أحبها'), listen('I am going to start an English course.', ['I am going to start an English course.', 'I started an English course.', 'I am starting a French course.'], 0), speak('I study English because I want a better job.', 'أدرس الإنجليزية لأني أريد عملاً أفضل.')],
      quiz: [mc('أي زمن لـ "last weekend"؟', ['present simple', 'past simple', 'going to'], 1), fix('Yesterday I go to the market.', ['Yesterday I went to the market.']), fix('She work in a hospital.', ['She works in a hospital.']), fix('I am 25 years and I living in Oman.', ['I am 25 years old and I live in Oman.', 'I\'m 25 years old and I live in Oman.']), tr('أنا متعب لذلك سأنام.', ['I am tired so I will sleep', 'I\'m tired so I\'m going to sleep', 'I am tired so I am going to sleep', 'I\'m tired so I will sleep', 'I\'m tired, so I\'ll sleep', 'I am tired, so I will sleep']), order('Next year I am going to travel to Canada', 'العام القادم سأسافر إلى كندا'), mc('I like coffee ___ I don\'t like tea.', ['and', 'but', 'so'], 1), listen('We ate couscous and took many photos.', ['We ate couscous and took many photos.', 'We eat couscous and take photos.', 'We ate cookies and took a photo.'], 0), dict('I live with my family.'), speak('My name is Ali and I am from Iraq.', 'اسمي علي وأنا من العراق.')],
      write: { p: 'اكتب فقرة من 6 جمل عن نفسك: من أنت، عملك، روتينك، شيء فعلته الأسبوع الماضي، وخطة للمستقبل.', s: 'My name is Ali. I am 30 and I live in Baghdad. I work in a shop. I usually wake up at 7. Last week I visited my uncle. Next year I am going to travel to the USA.' }
    }
  ];

  const UNITS = {
    A1: [{ n: 1, t: 'الأساسيات: أنا وأنت', en: 'Me and You' }, { n: 2, t: 'الأرقام والأشياء والوقت', en: 'Numbers, Things & Time' }, { n: 3, t: 'الأفعال والأزمنة', en: 'Verbs & Tenses' }, { n: 4, t: 'التواصل اليومي', en: 'Everyday Communication' }]
  };

  /* Syllabus for A2–C2. Each topic becomes a lesson prepared by the teacher on first open. */
  const SYL = {
    A2: [
      [1, 'Past continuous vs past simple', 'الماضي المستمر والماضي البسيط', 'Telling a story about your past'],
      [1, 'Comparatives and superlatives', 'المقارنة والتفضيل', 'Shopping and comparing products'],
      [1, 'Countable/uncountable: some, any, much, many', 'المعدود وغير المعدود', 'Food, recipes and the supermarket'],
      [2, 'Present perfect: ever / never / just / already / yet', 'المضارع التام', 'Life experiences and travel'],
      [2, 'Modal verbs: can, could, must, have to, should', 'الأفعال الناقصة', 'Rules, advice and abilities at work'],
      [2, 'Adverbs of manner and frequency', 'الظروف', 'Health, sport and habits'],
      [3, 'Future forms: will, going to, present continuous for plans', 'أشكال المستقبل', 'Making arrangements and invitations'],
      [3, 'First conditional', 'الجملة الشرطية الأولى', 'Weather, plans and consequences'],
      [3, 'Object pronouns and possessives', 'ضمائر المفعول والملكية', 'Family, relationships and describing people'],
      [4, 'Prepositions of place and movement', 'حروف الجر للمكان والحركة', 'Directions, transport and the city'],
      [4, 'Phone calls, emails and polite requests', 'المكالمات والرسائل والطلبات المهذبة', 'Booking a hotel and a doctor appointment'],
      [4, 'Review: telling stories and describing plans', 'مراجعة: سرد القصص ووصف الخطط', 'A trip abroad']
    ],
    B1: [
      [1, 'Present perfect vs past simple; for / since', 'المضارع التام مقابل الماضي', 'Work history and job interviews'],
      [1, 'Present perfect continuous', 'المضارع التام المستمر', 'Hobbies and long-term activities'],
      [1, 'Past perfect', 'الماضي التام', 'Narratives and news stories'],
      [2, 'Second conditional', 'الشرط الثاني', 'Dreams, wishes and hypothetical situations'],
      [2, 'Passive voice (present and past)', 'المبني للمجهول', 'Products, processes and inventions'],
      [2, 'Relative clauses: who, which, that, where', 'جمل الصلة', 'Describing places, people and things'],
      [3, 'Reported speech (statements and questions)', 'الكلام المنقول', 'Retelling conversations and messages'],
      [3, 'Gerunds and infinitives', 'المصدر وصيغة ing', 'Likes, preferences and decisions'],
      [3, 'Used to and would for past habits', 'العادات الماضية', 'Childhood and how life has changed'],
      [4, 'Phrasal verbs for daily life', 'الأفعال المركبة', 'Daily routines and solving problems'],
      [4, 'Giving opinions, agreeing and disagreeing', 'إبداء الرأي والموافقة والاعتراض', 'Discussing social topics'],
      [4, 'Writing emails and short essays', 'كتابة الرسائل والمقالات القصيرة', 'Formal and informal emails']
    ],
    B2: [
      [1, 'Narrative tenses in depth', 'أزمنة السرد بعمق', 'Storytelling and anecdotes'],
      [1, 'Future continuous and future perfect', 'المستقبل المستمر والتام', 'Career goals and predictions'],
      [1, 'Third and mixed conditionals', 'الشرط الثالث والمختلط', 'Regrets and alternative pasts'],
      [2, 'Advanced passive and causative (have something done)', 'المجهول المتقدم والسببية', 'Services and the media'],
      [2, 'Modals of deduction and speculation', 'الأفعال الناقصة للاستنتاج', 'Mysteries and problem solving'],
      [2, 'Wish, if only, would rather', 'التمني', 'Changes we want in life and society'],
      [3, 'Linking words and discourse markers', 'أدوات الربط والخطاب', 'Presentations and arguments'],
      [3, 'Collocations and word formation', 'المتلازمات اللفظية واشتقاق الكلمات', 'Business and technology vocabulary'],
      [3, 'Idioms in everyday American English', 'التعابير الاصطلاحية', 'Casual conversation and humor'],
      [4, 'Debating and persuading', 'المناظرة والإقناع', 'Environment and modern life'],
      [4, 'Formal writing: reports and reviews', 'الكتابة الرسمية: التقارير والمراجعات', 'Reviews and recommendations'],
      [4, 'Listening to natural fast speech', 'فهم الكلام السريع الطبيعي', 'Podcasts, interviews and connected speech']
    ],
    C1: [
      [1, 'Inversion and emphasis', 'القلب والتوكيد', 'Formal speeches and strong statements'],
      [1, 'Cleft sentences', 'جمل التوكيد المنقسمة', 'Clarifying and correcting ideas'],
      [1, 'Advanced modals and hedging', 'التحوط اللغوي', 'Academic and professional discussion'],
      [2, 'Participle clauses and reduced relatives', 'جمل اسم الفاعل والمفعول', 'Concise academic writing'],
      [2, 'Nominalization and formal register', 'الاسمية والأسلوب الرسمي', 'Reports and research summaries'],
      [2, 'Advanced phrasal verbs and idioms', 'أفعال مركبة وتعابير متقدمة', 'Workplace communication'],
      [3, 'Nuance in vocabulary: connotation and register', 'دقة المفردات والدلالات', 'Media analysis'],
      [3, 'Negotiation and diplomacy', 'التفاوض والدبلوماسية', 'Business meetings'],
      [3, 'Argumentative essays', 'المقالات الجدلية', 'Ethics and technology'],
      [4, 'Intonation, stress and rhythm for meaning', 'التنغيم والنبر لإيصال المعنى', 'Public speaking'],
      [4, 'Understanding accents and fast speech', 'فهم اللهجات والكلام السريع', 'Movies and TV interviews'],
      [4, 'Summarizing and paraphrasing', 'التلخيص وإعادة الصياغة', 'Lectures and articles']
    ],
    C2: [
      [1, 'Stylistic choices and rhetorical devices', 'الأساليب البلاغية', 'Literature and speeches'],
      [1, 'Subtle grammar: subjunctive and archaic forms', 'صيغ الشرط الافتراضي والصيغ النادرة', 'Formal and legal language'],
      [1, 'Idiomatic mastery and humor', 'إتقان التعابير والفكاهة', 'Satire and wordplay'],
      [2, 'Academic writing at a professional level', 'الكتابة الأكاديمية الاحترافية', 'Research and critique'],
      [2, 'Persuasion, irony and implied meaning', 'الإقناع والسخرية والمعنى الضمني', 'Opinion columns'],
      [2, 'Spontaneous speaking on abstract topics', 'التحدث العفوي في الموضوعات المجردة', 'Philosophy and society'],
      [3, 'Cultural references in American English', 'المرجعيات الثقافية الأمريكية', 'Pop culture and history'],
      [3, 'Precision vocabulary and synonyms', 'دقة المفردات والمترادفات', 'Editing and proofreading'],
      [3, 'Mastering connected speech and reductions', 'إتقان الكلام المتصل والاختزال', 'Natural conversation'],
      [4, 'Debate and critical thinking', 'المناظرة والتفكير النقدي', 'Global issues'],
      [4, 'Creative writing', 'الكتابة الإبداعية', 'Short stories and narratives'],
      [4, 'Final mastery review', 'مراجعة الإتقان النهائية', 'Everything together']
    ]
  };

  const LEVELS = [
    { k: 'A1', ar: 'مبتدئ', en: 'Beginner', d: 'الأساسيات: التعريف بالنفس، فعل be، الأزمنة الأساسية، الأرقام والوقت والمحادثات البسيطة.' },
    { k: 'A2', ar: 'مبتدئ متقدم', en: 'Elementary', d: 'المقارنة، المضارع التام، الأفعال الناقصة، الشرط الأول، والمواقف اليومية كالسفر والتسوق.' },
    { k: 'B1', ar: 'متوسط', en: 'Intermediate', d: 'المبني للمجهول، الكلام المنقول، الشرط الثاني، التعبير عن الرأي، كتابة الرسائل.' },
    { k: 'B2', ar: 'فوق المتوسط', en: 'Upper-Intermediate', d: 'الشرط الثالث، الاستنتاج، أدوات الربط، المناظرة، فهم الكلام السريع.' },
    { k: 'C1', ar: 'متقدم', en: 'Advanced', d: 'التوكيد والقلب، الأسلوب الرسمي، التفاوض، المقالات الجدلية، التنغيم.' },
    { k: 'C2', ar: 'إتقان', en: 'Proficiency', d: 'الأساليب البلاغية، المعنى الضمني، الطلاقة العفوية في الموضوعات المجردة.' }
  ];

  const UNIT_NAMES = { 1: 'الوحدة الأولى', 2: 'الوحدة الثانية', 3: 'الوحدة الثالثة', 4: 'الوحدة الرابعة' };

  /* Build lesson stubs for every level so the whole path is known in advance. */
  const all = [];
  A1.forEach(l => { l.lv = 'A1'; all.push(l); });
  Object.keys(SYL).forEach(lv => {
    SYL[lv].forEach((s, i) => {
      all.push({ id: lv.toLowerCase() + '-' + String(i + 1).padStart(2, '0'), lv, u: s[0], en: s[1], t: s[2], theme: s[3], ai: true });
    });
    UNITS[lv] = [1, 2, 3, 4].map(n => ({ n, t: UNIT_NAMES[n], en: 'Unit ' + n }));
  });

  /* Sounds that are hard for Arabic speakers — teaching tips, not measurements. */
  const SOUNDS = [
    { re: /p/i, k: 'p', ar: 'صوت P: أغلق الشفتين ثم افتحهما مع نفخة هواء وبدون اهتزاز الحنجرة. لا تنطقه B. جرّب: pen / Ben, pig / big.' },
    { re: /v/i, k: 'v', ar: 'صوت V: ضع أسنانك العليا على شفتك السفلى واجعل الحنجرة تهتز (ڤ). لا تنطقه F. جرّب: very / ferry, van / fan.' },
    { re: /th/i, k: 'th', ar: 'صوت TH: أخرج طرف لسانك قليلاً بين الأسنان. يُنطق "ث" في think, three، و"ذ" في this, they. لا تنطقه s أو z أو t.' },
    { re: /ch/i, k: 'ch', ar: 'صوت CH: مثل "تش" مجتمعة: chair, teacher. لا تنطقه "ش".' },
    { re: /(^|[^a-z])r|r/i, k: 'r', ar: 'صوت R الأمريكي: اللسان يرتفع للخلف ولا يلمس سقف الفم ولا يرتجف. ليس "ر" العربية المكررة.' },
    { re: /ng\b/i, k: 'ng', ar: 'صوت NG في نهاية الكلمة: صوت أنفي واحد، لا تنطق g واضحة بعده: sing = سِنْ(ق) خفيفة.' },
    { re: /[^aeiou\s][^aeiou\s][^aeiou\s]/i, k: 'cluster', ar: 'تجمع سواكن: لا تضف حركة بينها (مثل "إسْبرينغ" لـ spring). انطقها متصلة: spr-ing, str-eet.' },
    { re: /\b\w*ed\b/i, k: 'ed', ar: 'نهاية ED: تُنطق t بعد الأصوات المهموسة (worked)، وd بعد المجهورة (played)، وid فقط بعد t/d (wanted). لا تنطقها "إد" دائماً.' },
    { re: /[aeiou]/i, k: 'vowel', ar: 'الحركات القصيرة: الإنجليزية تفرّق بين ship/sheep وfull/fool وcat/cut. أطل الصوت أو قصّره بدقة.' }
  ];

  return { A1, SYL, LEVELS, UNITS, all, SOUNDS };
})();
