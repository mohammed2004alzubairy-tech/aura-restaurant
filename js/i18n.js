(function (global) {
  'use strict';

  const STORAGE_KEY = 'aura_lang';
  const SUPPORTED = ['en', 'ar'];
  const DEFAULT_LANG = 'en';

  const DICT = {

    en: {
      'meta.title': 'AURA | أورا — Luxury Gourmet Burger & Flame Grill',
      'meta.description': 'AURA | أورا — dry-aged beef, live-flame grilling and handcrafted sauces. Reserve a table or order your gourmet burger via WhatsApp.',
      'a11y.skip': 'Skip to menu',

      'nav.home': 'Home',
      'nav.menu': 'Menu',
      'nav.story': 'Our Story',
      'nav.reviews': 'Reviews',
      'nav.contact': 'Contact',
      'nav.reserve': 'Reserve a Table',
      'nav.cart': 'Open cart',
      'nav.openMenu': 'Open menu',
      'nav.closeMenu': 'Close menu',
      'nav.langLabel': 'Switch to Arabic',

      'theme.toLight': 'Switch to light mode',
      'theme.toDark': 'Switch to dark mode',
      'theme.light': 'Light Mode',
      'theme.dark': 'Dark Mode',
      'hero.title1': 'Where Fire',
      'hero.title2': 'Meets Finesse',
      'hero.ctaMenu': 'Explore Menu',
      'hero.ctaBook': 'Book a Table',
      'hero.scroll': 'Scroll to signature dishes',
      'sig.title': 'Signature Dishes',
      'menu.title': 'The Menu',
      'menu.empty': 'Nothing here yet — check back soon.',
      'menu.add': 'Add to Cart',
      'menu.addShort': 'Add',
      'menu.addAria': 'Add {name} to cart',
      'menu.loadError': 'We could not load the menu right now. Please refresh the page.',
      'menu.viewLabel': 'Menu layout',
      'menu.viewGrid': 'Grid view',
      'menu.viewList': 'List view',

      'cat.all': 'All',
      'cat.starters': 'Starters',
      'cat.burgers': 'Burgers',
      'cat.grill': 'Flame Grill',
      'cat.drinks': 'Drinks',
      'cat.desserts': 'Desserts',

      'badge.bestseller': 'Best Seller',
      'badge.chef': "Chef's Choice",
      'badge.new': 'New',

      'tag.spicy': 'Spicy',
      'tag.vegetarian': 'Vegetarian',
      'tag.halal': 'Halal',
      'tag.glutenfree': 'Gluten-free',
      'story.title': 'Why AURA',
      'story.p1': 'AURA began with one obsession: a burger worthy of a tasting menu. We dry-age our beef in-house, grill it over live charcoal, and finish every plate with sauces made from scratch at dawn.',
      'story.p2': 'No shortcuts, no freezers, no compromise — just fire, patience and craft, served in a room made for lingering.',
      'story.aged.title': 'Dry-Aged In House',
      'story.aged.text': 'Premium beef rests for up to 45 days, deepening flavour and tenderness.',
      'story.flame.title': 'Live-Flame Grilling',
      'story.flame.text': 'Real charcoal and mesquite for a smoky crust that gas can never give.',
      'story.sauce.title': 'Handcrafted Sauces',
      'story.sauce.text': 'Aioli, jams and glazes made in small batches every single morning.',
      'story.imgAlt': 'A dry-aged steak resting after the grill',
      'res.title': 'Reserve Your Table',
      'res.perk1': 'Complimentary welcome drink for every guest',
      'res.perk2': "Chef's counter seats for parties of two",
      'res.perk3': 'Private dining room for 8 or more guests',
      'res.name': 'Full Name',
      'res.namePh': 'Enter your full name',
      'res.phone': 'Phone Number',
      'res.date': 'Date',
      'res.datePh': 'Select a date',
      'res.time': 'Time',
      'res.timePh': 'Select a time',
      'res.guests': 'Number of Guests',
      'res.notes': 'Special Notes',
      'res.optional': '(optional)',
      'res.notesPh': 'Allergies, celebrations, seating preferences…',
      'res.submit': 'Confirm Reservation',

      'err.nameRequired': 'Please enter your full name.',
      'err.nameShort': 'Your name must be at least 3 characters.',
      'err.phoneRequired': 'Please enter your phone number.',
      'err.phoneInvalid': 'Enter a valid phone number (8–15 digits, e.g. +967 700 000 000).',
      'err.dateRequired': 'Please choose a date.',
      'err.datePast': 'The date cannot be in the past.',
      'err.timeRequired': 'Please select a time slot.',
      'err.timePast': 'That time has already passed today. Please pick a later slot.',
      'err.guestsInvalid': 'Please select the number of guests.',
      'err.notesLong': 'Notes are limited to 300 characters.',

      'modal.title': 'Table Reserved',
      'modal.subtitle': 'Thank you — we look forward to hosting you.',
      'modal.ref': 'Reference',
      'modal.whatsapp': 'Send via WhatsApp',
      'modal.done': 'Done',

      'guests.count.one': '{n} Guest',
      'guests.count.other': '{n} Guests',
      'guests.count.two': '{n} Guests',
      'guests.count.few': '{n} Guests',
      'guests.count.many': '{n} Guests',
      'guests.plus': '10+ Guests',
      'rev.title': 'Reviews',
      'rv.l5': 'Excellent',
      'rv.l4': 'Good',
      'rv.l3': 'Average',
      'rv.l2': 'Poor',
      'rv.l1': 'Terrible',
      'rv.total.one': '1 review',
      'rv.total.other': '{n} reviews',
      'rv.write': 'Write a Review',
      'rv.close': 'Close',
      'rv.name': 'Your Name',
      'rv.namePh': 'Enter your name',
      'rv.rating': 'Your Rating',
      'rv.starsAria': '{n} out of 5',
      'rv.comment': 'Your Comment',
      'rv.commentPh': 'Share your experience…',
      'rv.submit': 'Submit Review',
      'rv.errName': 'Please enter your name (at least 2 characters).',
      'rv.errRating': 'Please choose a rating from 1 to 5.',
      'rv.errText': 'Please write a comment (at least 5 characters).',
      'rv.thanks': 'Thank you for your review!',
      'review.1.text': "The AURA Wagyu is the best burger I have ever eaten, full stop. Juicy, smoky and perfectly balanced — I'm already planning my next visit.",
      'review.1.name': 'Omar Al-Hakimi',
      'review.1.meta': 'Food blogger',
      'review.2.text': 'We celebrated our anniversary here. The ribeye was cooked to perfection and the service felt genuinely personal. Truly a special evening.',
      'review.2.name': 'Layla Mansour',
      'review.2.meta': 'Anniversary dinner',
      'review.3.text': 'Candlelight, live fire and a truffle smash I still think about. It feels like fine dining without the stiffness. A rare find.',
      'review.3.name': 'James Whitfield',
      'review.3.meta': 'Visiting from London',
      'review.4.text': 'Ordered through WhatsApp and it arrived hot and beautifully packed. The chocolate fondant with gold leaf is pure indulgence.',
      'review.4.name': 'Noor Al-Saqqaf',
      'review.4.meta': 'Regular guest',
      'gal.title': 'An Evening at AURA',
      'gal.1': 'The main dining room',
      'gal.2': 'Stacked to order',
      'gal.3': 'Candlelit tables',
      'gal.4': 'Fire-seared perfection',
      'gal.5': "The chef's bar",
      'gal.6': 'Warm, golden light',
      'gal.7': 'Handcrafted, every time',

      'foot.about': 'A luxury gourmet burger and flame-grill house. Dry-aged beef, live fire, and sauces made by hand.',
      'foot.hours': 'Opening Hours',
      'foot.hours1': 'Sunday – Thursday',
      'foot.hours2': 'Friday – Saturday',
      'foot.contact': 'Get In Touch',
      'foot.address': "Hadda Street, Sana'a, Yemen",
      'foot.find': 'Find Us',
      'foot.directions': 'Get Directions',
      'foot.mapAria': 'Open our location in Google Maps',
      'foot.rights': 'All rights reserved.',
      'foot.tagline': 'Crafted with fire & patience',

      'cart.title': 'Your Order',
      'cart.empty': 'Your cart is empty',
      'cart.emptyHint': 'Add a signature burger or a flame-grilled cut to get started.',
      'cart.browse': 'Browse the Menu',
      'cart.subtotal': 'Subtotal',
      'cart.service': 'Taxes & Service',
      'cart.included': 'Tax Included',
      'cart.total': 'Total',
      'cart.whatsapp': 'Order via WhatsApp',
      'cart.clear': 'Clear order',
      'cart.close': 'Close cart',
      'cart.remove': 'Remove {name}',
      'cart.increase': 'Increase quantity of {name}',
      'cart.decrease': 'Decrease quantity of {name}',
      'cart.count.one': '{n} item',
      'cart.count.other': '{n} items',
      'cart.count.two': '{n} items',
      'cart.count.few': '{n} items',
      'cart.count.many': '{n} items',

      'toast.added': '{name} added to your order',
      'toast.removed': '{name} removed',
      'toast.cleared': 'Your order has been cleared',
      'toast.emptyCart': 'Add something delicious first',

      'wa.orderTitle': 'New Order — AURA | أورا',
      'wa.greeting': 'Hello AURA, I would like to place the following order:',
      'wa.total': 'Total',
      'wa.footer': 'Thank you!',
      'wa.resTitle': 'Table Reservation — AURA | أورا',
      'wa.resGreeting': 'Hello AURA, I would like to confirm this reservation:',
      'wa.notes': 'Notes'
    },

    ar: {
      'meta.title': 'AURA | أورا — برجر فاخر وشواء على اللهب',
      'meta.description': 'AURA | أورا — لحم معتّق، شواء على اللهب، وصلصات محضّرة يدوياً. احجز طاولتك أو اطلب برجرك الفاخر عبر واتساب.',
      'a11y.skip': 'الانتقال إلى القائمة',

      'nav.home': 'الرئيسية',
      'nav.menu': 'القائمة',
      'nav.story': 'قصتنا',
      'nav.reviews': 'آراء الضيوف',
      'nav.contact': 'تواصل معنا',
      'nav.reserve': 'احجز طاولة',
      'nav.cart': 'فتح السلة',
      'nav.openMenu': 'فتح القائمة',
      'nav.closeMenu': 'إغلاق القائمة',
      'nav.langLabel': 'التبديل إلى الإنجليزية',
      'theme.toLight': 'التبديل إلى الوضع الفاتح',
      'theme.toDark': 'التبديل إلى الوضع الداكن',
      'theme.light': 'الوضع الفاتح',
      'theme.dark': 'الوضع الداكن',
      'hero.title1': 'حيث تلتقي النار',
      'hero.title2': 'بالأناقة',
      'hero.ctaMenu': 'استكشف القائمة',
      'hero.ctaBook': 'احجز طاولة',
      'hero.scroll': 'انتقل إلى الأطباق المميزة',
      'sig.title': 'أطباقنا المميزة',
      'menu.title': 'قائمة الطعام',
      'menu.empty': 'لا توجد أصناف في هذا القسم حالياً.',
      'menu.add': 'أضف للسلة',
      'menu.addShort': 'أضف',
      'menu.addAria': 'أضف {name} إلى السلة',
      'menu.loadError': 'تعذّر تحميل القائمة حالياً. يرجى تحديث الصفحة.',
      'menu.viewLabel': 'طريقة عرض القائمة',
      'menu.viewGrid': 'عرض شبكي',
      'menu.viewList': 'عرض قائمة',

      'cat.all': 'الكل',
      'cat.starters': 'المقبلات',
      'cat.burgers': 'البرجر',
      'cat.grill': 'مشاوي اللهب',
      'cat.drinks': 'المشروبات',
      'cat.desserts': 'الحلويات',

      'badge.bestseller': 'الأكثر طلباً',
      'badge.chef': 'اختيار الشيف',
      'badge.new': 'جديد',

      'tag.spicy': 'حار',
      'tag.vegetarian': 'نباتي',
      'tag.halal': 'حلال',
      'tag.glutenfree': 'خالٍ من الغلوتين',
      'story.title': 'لماذا أورا',
      'story.p1': 'وُلدت فكرة أورا من شغف واحد: تقديم برجر يرتقي إلى مستوى المطاعم الفاخرة. نعتّق لحومنا داخل مطبخنا، ونشويها على الفحم الطبيعي، ونكمّل كل طبق بصلصات نبتكرها طازجة كل صباح.',
      'story.p2': 'لا نستخدم اللحوم المجمّدة ولا نقبل بأنصاف الحلول — بل نمنح كل تفصيلة وقتها من اختيار القطعة وحتى التقديم، في أجواء دافئة وراقية.',
      'story.aged.title': 'تعتيق خاص داخل المطعم',
      'story.aged.text': 'نعتّق أجود قطع اللحم حتى ٤٥ يوماً لمنحها طراوة استثنائية ونكهة عميقة.',
      'story.flame.title': 'شواء على الفحم الطبيعي',
      'story.flame.text': 'فحم طبيعي وخشب المسكيت لنكهة مدخّنة أصيلة وقشرة مشوية متقنة.',
      'story.sauce.title': 'صلصات محضّرة يدوياً',
      'story.sauce.text': 'نحضّر صوص الأيولي، البصل المكرمل، والصلصات الخاصة بكميات محدودة كل صباح.',
      'story.imgAlt': 'قطعة ستيك معتّق مشوية بإتقان',
      'res.title': 'احجز طاولتك',
      'res.perk1': 'مشروب ترحيبي مجاني لكل ضيف',
      'res.perk2': 'مقاعد مميزة على بار الشيف لشخصين',
      'res.perk3': 'قاعة طعام خاصة للمجموعات (٨ ضيوف فأكثر)',
      'res.name': 'الاسم الكامل',
      'res.namePh': 'أدخل الاسم الثلاثي',
      'res.phone': 'رقم الهاتف',
      'res.date': 'التاريخ',
      'res.datePh': 'اختر التاريخ',
      'res.time': 'الوقت',
      'res.timePh': 'اختر الوقت',
      'res.guests': 'عدد الضيوف',
      'res.notes': 'ملاحظات خاصة',
      'res.optional': '(اختياري)',
      'res.notesPh': 'حساسية غذائية، مناسبة خاصة، أو تفضيل لمكان الجلوس…',
      'res.submit': 'تأكيد الحجز',

      'err.nameRequired': 'يرجى إدخال اسمك الكامل.',
      'err.nameShort': 'يجب ألا يقل الاسم عن ٣ أحرف.',
      'err.phoneRequired': 'يرجى إدخال رقم هاتفك.',
      'err.phoneInvalid': 'يرجى إدخال رقم هاتف صحيح (من ٨ إلى ١٥ رقماً).',
      'err.dateRequired': 'يرجى اختيار التاريخ.',
      'err.datePast': 'لا يمكن اختيار تاريخ سابق.',
      'err.timeRequired': 'يرجى اختيار وقت الحجز.',
      'err.timePast': 'هذا الوقت مضى اليوم. يرجى اختيار موعد لاحق.',
      'err.guestsInvalid': 'يرجى اختيار عدد الضيوف.',
      'err.notesLong': 'الملاحظات يجب ألا تتجاوز ٣٠٠ حرف.',

      'modal.title': 'تم تأكيد حجزك',
      'modal.subtitle': 'شكراً لاختيارك أورا — نتطلّع لاستقبالك.',
      'modal.ref': 'رقم الحجز',
      'modal.whatsapp': 'إرسال عبر واتساب',
      'modal.done': 'تم',

      'guests.count.zero': '{n} ضيف',
      'guests.count.one': 'ضيف واحد',
      'guests.count.two': 'ضيفان',
      'guests.count.few': '{n} ضيوف',
      'guests.count.many': '{n} ضيفاً',
      'guests.count.other': '{n} ضيف',
      'guests.plus': '١٠+ ضيوف',
      'rev.title': 'التعليقات',
      'rv.l5': 'ممتاز',
      'rv.l4': 'جيد',
      'rv.l3': 'متوسط',
      'rv.l2': 'سيئ',
      'rv.l1': 'سيئ جداً',
      'rv.total.one': 'تعليق واحد',
      'rv.total.two': 'تعليقان',
      'rv.total.other': '{n} تعليق',
      'rv.write': 'اكتب تعليقاً',
      'rv.close': 'إغلاق',
      'rv.name': 'الاسم',
      'rv.namePh': 'اكتب الاسم',
      'rv.rating': 'تقييمك',
      'rv.starsAria': '{n} من 5',
      'rv.comment': 'تعليقك',
      'rv.commentPh': 'شاركنا تجربتك…',
      'rv.submit': 'إرسال التعليق',
      'rv.errName': 'يرجى إدخال اسمك (حرفان على الأقل).',
      'rv.errRating': 'يرجى اختيار تقييم من 1 إلى 5.',
      'rv.errText': 'يرجى كتابة تعليق (5 أحرف على الأقل).',
      'rv.thanks': 'شكراً لك على تعليقك!',
      'review.1.text': 'برجر أورا واغيو هو أفضل برجر تذوقته على الإطلاق. طري، مدخّن، ونكهاته متوازنة بشكل رائع — بالتأكيد سأكرر الزيارة قريباً.',
      'review.1.name': 'عمر الحكيمي',
      'review.1.meta': 'مدوّن طعام',
      'review.2.text': 'احتفلنا بذكرى زواجنا هنا وكانت الأمسية رائعة بكل تفاصيلها. ستيك الريب آي مطهو بإتقان والخدمة راقية ومهتمة بأدق التفاصيل.',
      'review.2.name': 'ليلى منصور',
      'review.2.meta': 'عشاء ذكرى الزواج',
      'review.3.text': 'أجواء هادئة على ضوء الشموع، شواء حقيقي، وسماش الترافل بنكهة لا تُنسى. تجربة راقية ومريحة بعيداً عن التكلّف.',
      'review.3.name': 'جيمس ويتفيلد',
      'review.3.meta': 'زائر من لندن',
      'review.4.text': 'طلبت عبر واتساب ووصل الطلب ساخناً وبتغليف أنيق جداً. فوندان الشوكولاتة مع ورق الذهب تجربة لا تُقاوم.',
      'review.4.name': 'نور السقاف',
      'review.4.meta': 'ضيفة دائمة',
      'gal.title': 'أمسية في أورا',
      'gal.1': 'قاعة الطعام الرئيسية',
      'gal.2': 'يُحضَّر طازجاً عند الطلب',
      'gal.3': 'طاولات على ضوء الشموع',
      'gal.4': 'إتقان الشواء على اللهب',
      'gal.5': 'بار الشيف',
      'gal.6': 'إضاءة دافئة وراقية',
      'gal.7': 'تفاصيل متقنة في كل طبق',

      'foot.about': 'مطعم متخصص في البرجر الفاخر والشواء على اللهب. لحوم معتّقة، فحم طبيعي، وصلصات محضّرة يدوياً.',
      'foot.hours': 'ساعات العمل',
      'foot.hours1': 'الأحد – الخميس',
      'foot.hours2': 'الجمعة – السبت',
      'foot.contact': 'تواصل معنا',
      'foot.address': 'شارع حدة، صنعاء، اليمن',
      'foot.find': 'موقعنا',
      'foot.directions': 'الاتجاهات على الخريطة',
      'foot.mapAria': 'افتح موقعنا في خرائط جوجل',
      'foot.rights': 'جميع الحقوق محفوظة.',
      'foot.tagline': 'شغف النار وإتقان التفاصيل',

      'cart.title': 'طلبك',
      'cart.empty': 'سلتك فارغة',
      'cart.emptyHint': 'أضف برجراً مميزاً أو طبقاً من مشاوي اللهب للبدء.',
      'cart.browse': 'تصفّح القائمة',
      'cart.subtotal': 'المجموع الفرعي',
      'cart.service': 'الضريبة والخدمة',
      'cart.included': 'شامل الضريبة',
      'cart.total': 'الإجمالي',
      'cart.whatsapp': 'اطلب عبر واتساب',
      'cart.clear': 'إفراغ السلة',
      'cart.close': 'إغلاق السلة',
      'cart.remove': 'إزالة {name}',
      'cart.increase': 'زيادة كمية {name}',
      'cart.decrease': 'إنقاص كمية {name}',
      'cart.count.zero': '{n} عنصر',
      'cart.count.one': 'عنصر واحد',
      'cart.count.two': 'عنصران',
      'cart.count.few': '{n} عناصر',
      'cart.count.many': '{n} عنصراً',
      'cart.count.other': '{n} عنصر',

      'toast.added': 'تمت إضافة {name} إلى السلة',
      'toast.removed': 'تمت إزالة {name}',
      'toast.cleared': 'تم إفراغ السلة',
      'toast.emptyCart': 'أضف طبقاً شهياً أولاً',

      'wa.orderTitle': 'طلب جديد — AURA | أورا',
      'wa.greeting': 'مرحباً أورا، أرغب في تقديم الطلب التالي:',
      'wa.total': 'الإجمالي',
      'wa.footer': 'شكراً لكم!',
      'wa.resTitle': 'حجز طاولة — AURA | أورا',
      'wa.resGreeting': 'مرحباً أورا، أرغب في تأكيد هذا الحجز:',
      'wa.notes': 'ملاحظات'
    }
  };

  let current = DEFAULT_LANG;
  const listeners = [];

  const readSaved = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return SUPPORTED.includes(saved) ? saved : DEFAULT_LANG;
    } catch (e) {
      return DEFAULT_LANG;
    }
  };

  function t(key, vars) {
    let str = (DICT[current] && DICT[current][key]);
    if (str === undefined) str = DICT.en[key];
    if (str === undefined) return key;
    if (vars) {
      str = str.replace(/\{(\w+)\}/g, (m, name) => (vars[name] !== undefined ? vars[name] : m));
    }
    return str;
  }

  function plural(base, n) {
    const category = new Intl.PluralRules(current).select(n);
    const key = DICT[current][`${base}.${category}`] !== undefined ? `${base}.${category}` : `${base}.other`;
    return t(key, { n });
  }

  function apply(root) {
    const scope = root || document;
    scope.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    scope.querySelectorAll('[data-i18n-placeholder]').forEach((el) => { el.setAttribute('placeholder', t(el.dataset.i18nPlaceholder)); });
    scope.querySelectorAll('[data-i18n-aria]').forEach((el) => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    scope.querySelectorAll('[data-i18n-alt]').forEach((el) => { el.setAttribute('alt', t(el.dataset.i18nAlt)); });
  }

  function applyDocument() {
    const root = document.documentElement;
    root.lang = current;
    root.dir = current === 'ar' ? 'rtl' : 'ltr';

    document.title = t('meta.title');
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t('meta.description'));

    apply(document);

    const label = document.getElementById('langBtnLabel');
    if (label) label.textContent = current === 'ar' ? 'EN' : 'عربي';
    const btn = document.getElementById('langBtn');
    if (btn) btn.setAttribute('aria-label', t('nav.langLabel'));
  }

  function setLang(lang, opts) {
    if (!SUPPORTED.includes(lang)) lang = DEFAULT_LANG;
    const changed = lang !== current;
    current = lang;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { }
    applyDocument();
    if (changed || (opts && opts.force)) listeners.forEach((fn) => fn(current));
  }

  function init() {
    current = readSaved();
    applyDocument();
  }

  global.I18n = {
    t,
    plural,
    apply,
    init,
    setLang,
    toggle() { setLang(current === 'ar' ? 'en' : 'ar'); },
    get lang() { return current; },
    get isRTL() { return current === 'ar'; },
    onChange(fn) { listeners.push(fn); },
    dictionary: DICT
  };
})(window);
