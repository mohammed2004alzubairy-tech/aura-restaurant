(function (global) {
  'use strict';

  const unsplash = (id, w = 900) =>
    `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

  const MENU_ITEMS = [

    {
      id: 'truffle-fries',
      category: 'starters',
      name: { en: 'Truffle Parmesan Fries', ar: 'بطاطس الترافل والبارميزان' },
      description: {
        en: 'Hand-cut Kennebec fries, black truffle oil, aged Parmigiano shavings and a sprinkle of sea salt flakes.',
        ar: 'بطاطس مقرمشة مقطّعة يدوياً، متبّلة بزيت الترافل الأسود، رقائق جبن البارميزان المعتّق، ورشّة من ملح البحر.'
      },
      price: 8,
      badge: 'new',
      tags: ['vegetarian'],
      signature: false,
      image: unsplash('photo-1573080496219-bb080dd4f877')
    },
    {
      id: 'seared-halloumi',
      category: 'starters',
      name: { en: 'Flame-Seared Halloumi', ar: 'حلوم مشوي على اللهب' },
      description: {
        en: 'Golden halloumi kissed by open flame, finished with wild thyme honey, pistachio crumble and charred lemon.',
        ar: 'جبنة حلوم مشوية على اللهب مع عسل الزعتر البري، فستق حلبي مجروش، ولمسة ليمون مشوي.'
      },
      price: 9,
      badge: 'chef',
      tags: ['vegetarian'],
      signature: false,
      image: unsplash('photo-1555939594-58d7cb561ad1')
    },

    {
      id: 'aura-wagyu',
      category: 'burgers',
      name: { en: 'The AURA Wagyu', ar: 'برجر أورا واغيو' },
      description: {
        en: 'Dry-aged wagyu patty, aged cheddar, caramelised onion jam, smoked aioli and butter-toasted brioche.',
        ar: 'شريحة لحم واغيو معتّق مع جبن شيدر فاخر، بصل مكرمل، وصوص أيولي مدخّن داخل خبز بريوش محمّص بالزبدة.'
      },
      price: 18,
      badge: 'bestseller',
      tags: ['halal'],
      signature: true,
      image: unsplash('photo-1568901346375-23c9450c58cd')
    },
    {
      id: 'truffle-smash',
      category: 'burgers',
      name: { en: 'Black Truffle Smash', ar: 'سماش الترافل الأسود' },
      description: {
        en: 'Double smashed beef, Swiss gruyère, truffle mayo, crispy shallots and wild rocket on a charred bun.',
        ar: 'شريحتا لحم سماش مشويتان مع جبن غرويير السويسري، مايونيز الترافل، بصل مقرمش، وجرجير طازج في خبز بريوش محمّص.'
      },
      price: 16,
      badge: 'chef',
      tags: ['halal'],
      signature: true,
      image: unsplash('photo-1550547660-d9450f859349')
    },
    {
      id: 'spicy-chicken',
      category: 'burgers',
      name: { en: 'Crispy Fire Chicken', ar: 'برجر الدجاج الحار المقرمش' },
      description: {
        en: 'Buttermilk-brined chicken thigh, fiery harissa glaze, pickled slaw and cooling garlic yoghurt.',
        ar: 'دجاج مقرمش متبّل باللبن ومغطّى بصلصة الهريسة الحارة، مع كول سلو مقرمش وصوص الثوم بالزبادي البارد.'
      },
      price: 13,
      badge: 'new',
      tags: ['spicy', 'halal'],
      signature: false,
      image: unsplash('photo-1594212699903-ec8a3eca50f5')
    },

    {
      id: 'ribeye-300',
      category: 'grill',
      name: { en: '45-Day Dry-Aged Ribeye', ar: 'ستيك ريب آي معتّق ٤٥ يوماً' },
      description: {
        en: '300g ribeye aged 45 days, seared over live charcoal with rosemary butter, bone-marrow jus and grilled vegetables.',
        ar: 'قطعة ريب آي فاخرة بوزن ٣٠٠ غرام، معتّقة لـ ٤٥ يوماً ومشوية على الفحم مع زبدة إكليل الجبل، صلصة الديمي غلاس الغنية، وخضار مشوية.'
      },
      price: 42,
      badge: 'chef',
      tags: ['halal', 'glutenfree'],
      signature: true,
      image: unsplash('photo-1600891964092-4316c288032e')
    },
    {
      id: 'lamb-chops',
      category: 'grill',
      name: { en: 'Mesquite Lamb Chops', ar: 'ريش ضأن مشوية على المسكيت' },
      description: {
        en: 'Four tender lamb chops marinated in garlic and mint, smoked over mesquite and served with pomegranate molasses.',
        ar: 'أربع قطع من ريش الضأن الطرية متبّلة بالثوم والنعناع، مدخّنة على خشب المسكيت وتُقدَّم مع لمسة دبس الرمان.'
      },
      price: 36,
      badge: null,
      tags: ['halal', 'glutenfree'],
      signature: false,
      image: unsplash('photo-1544025162-d76694265947')
    },
    {
      id: 'charcoal-prawns',
      category: 'grill',
      name: { en: 'Charcoal Tiger Prawns', ar: 'جمبري جامبو على الفحم' },
      description: {
        en: 'Jumbo tiger prawns grilled in the shell with chilli-garlic butter, lemon zest and fresh herbs.',
        ar: 'جمبري جامبو مشوي على الفحم بصلصة زبدة الثوم والفلفل الحار، مع بشر الليمون والأعشاب الطازجة.'
      },
      price: 28,
      badge: null,
      tags: ['spicy', 'glutenfree'],
      signature: false,
      image: unsplash('photo-1529692236671-f1f6cf9683ba')
    },

    {
      id: 'rosemary-lemonade',
      category: 'drinks',
      name: { en: 'Smoked Rosemary Lemonade', ar: 'ليموناضة إكليل الجبل المدخّنة' },
      description: {
        en: 'Fresh-pressed lemon, charred rosemary syrup and sparkling water, served over crystal-clear ice.',
        ar: 'عصير ليمون طازج ممزوج بشراب إكليل الجبل المدخّن والمياه الغازية المنعشة، يُقدَّم بارداً مع الثلج.'
      },
      price: 6,
      badge: 'new',
      tags: ['vegetarian'],
      signature: false,
      image: unsplash('photo-1551538827-9c037cb4f32a')
    },
    {
      id: 'saffron-latte',
      category: 'drinks',
      name: { en: 'Saffron Cardamom Iced Latte', ar: 'لاتيه الزعفران والهيل المثلّج' },
      description: {
        en: 'Double-shot espresso, saffron-infused milk, cardamom syrup and a golden dusting of crushed pistachio.',
        ar: 'دبل شوت إسبريسو مع حليب بنكهة الزعفران، شراب الهيل الفاخر، ورشّة من الفستق الحلبي المجروش.'
      },
      price: 6,
      badge: 'chef',
      tags: ['vegetarian'],
      signature: false,
      image: unsplash('photo-1470337458703-46ad1756a187')
    },

    {
      id: 'gold-fondant',
      category: 'desserts',
      name: { en: 'Molten Gold Chocolate Fondant', ar: 'فوندان الشوكولاتة الذهبي' },
      description: {
        en: 'Warm 70% dark chocolate fondant with a liquid heart, edible gold leaf and Madagascar vanilla bean ice cream.',
        ar: 'كيك فوندان دافئ بالشوكولاتة الداكنة ٧٠٪ وحشوة شوكولاتة ذائبة، مزيّن بورق الذهب الصالح للأكل مع آيس كريم فانيليا مدغشقر.'
      },
      price: 10,
      badge: 'bestseller',
      tags: ['vegetarian'],
      signature: false,
      image: unsplash('photo-1578985545062-69928b1d9587')
    },
    {
      id: 'basque-cheesecake',
      category: 'desserts',
      name: { en: 'Smoked Basque Cheesecake', ar: 'تشيز كيك الباسك المدخّن' },
      description: {
        en: 'Burnt-top Basque cheesecake, silky and caramelised, served with a warm salted-date sauce.',
        ar: 'تشيز كيك الباسك الكريمي بقوامه الناعم ووجهه المكرمل، يُقدَّم مع صلصة التمر بالكراميل المملّح الدافئة.'
      },
      price: 9,
      badge: 'new',
      tags: ['vegetarian'],
      signature: false,
      image: unsplash('photo-1624353365286-3f8d62daad51')
    }
  ];

  const clone = (items) => items.map((item) => ({
    ...item,
    name: { ...item.name },
    description: { ...item.description },
    tags: [...item.tags]
  }));

  global.MenuAPI = {

    getItems() {
      return Promise.resolve(clone(MENU_ITEMS));
    }
  };
})(window);

