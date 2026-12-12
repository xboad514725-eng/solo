/* Solo — cat supplies, Luxor.
   Everything the shop says lives in this file: brand, contact, delivery, both languages,
   and the catalogue. Nothing else in the site hard-codes a word or a price.

   To flip the storefront's default language: CONFIG.defaultLang, one line.
   Brand stays "Solo" in Latin letters in both languages, as the owner spells it. */

const CONFIG = {
  brand: "Solo",
  defaultLang: "ar",          // "ar" | "en" — the visible switch changes it for a visitor
  whatsapp: "",               // e.g. "201012345678" — set once and the order button opens the chat
  phone: "",                  // display only, e.g. "+20 10 1234 5678"
  instagram: "",              // handle without the @
  photoDir: "img/",
  assetVersion: "1",
  delivery: {
    inside: 25,               // EGP, inside Luxor city
    outside: 60,              // EGP, rest of Egypt, courier
    freeOver: 600             // free inside Luxor from this subtotal
  }
};

/* ------------------------------------------------------------------ */
/* Copy. Every string is { ar, en }. ar is Egyptian Arabic.            */
/* ------------------------------------------------------------------ */

const COPY = {
  "meta.title":       { ar: "Solo — مستلزمات قطط في الأقصر", en: "Solo — cat supplies in Luxor" },
  "meta.desc":        { ar: "دراي فود وأكل معلّب ورمل وصناديق ولعب وشنط سفر للقطط. توصيل في الأقصر كلها ودفع عند الباب.",
                        en: "Dry food, wet food, litter, boxes, toys and carriers for cats. Delivered across Luxor, paid at the door." },

  "bar.note":         { ar: "الأقصر · دفع عند الباب", en: "Luxor · cash on delivery" },
  "shop.count":       { ar: "{n} منتج", en: "{n} pieces" },
  "foot.wa":          { ar: "واتساب", en: "WhatsApp" },
  "foot.phone":       { ar: "تليفون", en: "Phone" },
  "foot.ig":          { ar: "إنستجرام", en: "Instagram" },
  "foot.pending":     { ar: "رقم المحل بيتضاف قبل النشر", en: "The shop's number goes in before launch" },
  "skip":             { ar: "روح على المتجر", en: "Skip to the shop" },
  "nav.cart":         { ar: "السلة", en: "Cart" },
  "nav.switch":       { ar: "English", en: "عربي" },
  "nav.switchLabel":  { ar: "غيّر اللغة للإنجليزي", en: "Switch the page to Arabic" },

  "hero.eyebrow":     { ar: "مستلزمات قطط · الأقصر", en: "Cat supplies · Luxor" },
  "hero.lede":        { ar: "دراي فود وأكل معلّب ورمل وصناديق ولعب وشنط سفر، مختارين للقطط اللي عايشة هنا فعلاً. بنوصّل في الأقصر كلها، والدفع عند الباب.",
                        en: "Dry food, wet food, litter, boxes, toys and carriers, picked for the cats that actually live here. We deliver across Luxor and you pay at the door." },
  "hero.cta1":        { ar: "اتفرج على المتجر", en: "Shop everything" },
  "hero.cta2":        { ar: "ابدأ بإيه؟", en: "What to buy first" },
  "hero.note":        { ar: "اطلب على واتساب، بنرد في دقايق.", en: "Order on WhatsApp. We reply in minutes." },
  "hero.stamp":       { ar: "SOLO · LUXOR · CAT SUPPLIES · ", en: "SOLO · LUXOR · CAT SUPPLIES · " },
  "hero.count":       { ar: "منتج", en: "pieces" },

  "ticker.1":         { ar: "توصيل في الأقصر كلها", en: "Delivery across Luxor" },
  "ticker.2":         { ar: "دفع عند الباب", en: "Cash on delivery" },
  "ticker.3":         { ar: "توصيل مجاني فوق 600 ج.م", en: "Free delivery over 600 EGP" },
  "ticker.4":         { ar: "اطلب على واتساب", en: "Order on WhatsApp" },
  "ticker.5":         { ar: "طلب قبل 4 العصر يوصلك نفس اليوم", en: "Order before 4pm, same day" },

  "best.title":       { ar: "الأكثر طلباً", en: "Best sellers" },
  "best.sub":         { ar: "اللي بيخلص من المحل الأول", en: "What leaves the shop fastest" },

  "shop.title":       { ar: "المتجر", en: "The shop" },
  "shop.all":         { ar: "الكل", en: "Everything" },
  "shop.empty":       { ar: "مفيش حاجة في القسم ده لوحده.", en: "Nothing in that corner on its own." },
  "shop.emptyCta":    { ar: "شوف كل حاجة", en: "Show everything" },

  "boxes.title":      { ar: "بوكسات", en: "Boxes" },
  "boxes.sub":        { ar: "باقة واحدة أرخص من إنك تجمع الحاجات لوحدها", en: "One box, cheaper than buying the parts" },
  "boxes.add":        { ar: "حط البوكس في السلة", en: "Add the box" },
  "boxes.in":         { ar: "جواه", en: "Inside" },
  "boxes.save":       { ar: "بتوفّر", en: "You save" },

  "advice.title":     { ar: "قبل ما تشتري", en: "Before you buy" },
  "advice.sub":       { ar: "تلات حاجات بتفرق أكتر من السعر", en: "Three things that matter more than the price" },
  "advice.1.h":       { ar: "تختار رمل إزاي", en: "Picking a litter" },
  "advice.1.p":       { ar: "البنتونيت بيلزق أحسن من الكل. التوفو أخف وبيتشطف في الحمام. السيليكا بتعيش أطول بس أغلى في الكيس. شقة صغيرة: توفو. بيت فيه حوش: بنتونيت.",
                        en: "Bentonite clumps harder than anything else. Tofu is lighter and flushes. Silica lasts longest and costs most per bag. Small flat: tofu. House with a yard: bentonite." },
  "advice.2.h":       { ar: "تغيّر الأكل إزاي", en: "Switching food" },
  "advice.2.p":       { ar: "على سبع أيام: تلات ترباع قديم وربع جديد، بعدين نص ونص، بعدين العكس. القط اللي بيرجّع هو قط اتغيّرله الأكل بسرعة.",
                        en: "Over seven days: three quarters old and one quarter new, then half and half, then the other way round. A cat that throws up was switched too fast." },
  "advice.3.h":       { ar: "مقاس شنطة السفر", en: "Sizing a carrier" },
  "advice.3.p":       { ar: "لازم يقف ويتلف جواه. لو لازم ينحني، يبقى مش مقاسه. الوسط بيكفي أغلب القطط، والذكور الكبيرة عايزة كبير.",
                        en: "He should stand up and turn around inside it. If he has to crouch, it is the wrong one. Medium fits most adults; the big males need large." },

  "delivery.title":   { ar: "التوصيل والدفع", en: "Delivery and payment" },
  "delivery.sub":     { ar: "من غير كروت ومن غير تحويل", en: "No cards, no transfers" },
  "delivery.1.h":     { ar: "الأقصر كلها", en: "All of Luxor" },
  "delivery.1.p":     { ar: "25 ج.م جوه مدينة الأقصر، ومجاني فوق 600 ج.م. طلب قبل 4 العصر يوصلك نفس اليوم، وبعد كده تاني يوم.",
                        en: "25 EGP inside Luxor city, free over 600 EGP. Ordered before 4pm it comes the same day; after that, the next day." },
  "delivery.2.h":     { ar: "دفع عند الباب", en: "Cash on delivery" },
  "delivery.2.p":     { ar: "بتدفع للسواق وإنت شايل الكرتونة في إيدك. مفيش كارت ومفيش تحويل ومفيش حاجة بتتدفع قبل.",
                        en: "You pay the driver with the box in your hands. No card, no transfer, nothing paid up front." },
  "delivery.3.h":     { ar: "الطلب على واتساب", en: "Orders on WhatsApp" },
  "delivery.3.p":     { ar: "جمّع طلبك هنا وبعدين ابعته على واتساب. بنأكد المتاح والميعاد في نفس المحادثة.",
                        en: "Build the order here, then send it on WhatsApp. We confirm stock and the time in the same conversation." },

  "footer.about":     { ar: "Solo محل مستلزمات قطط في الأقصر. اللي مكتوب متاح، واللي مش متاح بنقولك عليه.",
                        en: "Solo is a cat supplies shop in Luxor. What is written here is in stock; what is not, we tell you." },
  "footer.contact":   { ar: "كلّمنا", en: "Talk to us" },
  "footer.hours":     { ar: "كل يوم، من 10 الصبح لـ10 بالليل", en: "Every day, 10am to 10pm" },
  "footer.where":     { ar: "مدينة الأقصر، مصر", en: "Luxor city, Egypt" },
  "footer.rights":    { ar: "الأسعار بالجنيه المصري.", en: "Prices in Egyptian pounds." },

  "cart.title":       { ar: "السلة", en: "Your cart" },
  "cart.empty":       { ar: "السلة فاضية. ابدأ بالأكل.", en: "Nothing in here yet. Start with the food." },
  "cart.emptyCta":    { ar: "روح على المتجر", en: "Back to the shop" },
  "cart.subtotal":    { ar: "المجموع", en: "Subtotal" },
  "cart.delivery":    { ar: "التوصيل", en: "Delivery" },
  "cart.total":       { ar: "الإجمالي", en: "Total" },
  "cart.checkout":    { ar: "كمّل الطلب", en: "Continue to order" },
  "cart.back":        { ar: "رجوع للسلة", en: "Back to the cart" },
  "cart.remove":      { ar: "شيل", en: "Remove" },
  "cart.item":        { ar: "قطعة", en: "item" },
  "cart.items":       { ar: "قطعة", en: "items" },
  "cart.freeLeft":    { ar: "فاضل {n} ج.م وتوصيل الأقصر يبقى مجاني", en: "{n} EGP more and Luxor delivery is free" },
  "cart.freeDone":    { ar: "التوصيل جوه الأقصر مجاني", en: "Free delivery inside Luxor" },
  "cart.freeBar":     { ar: "توصيل مجاني فوق {n} ج.م", en: "Free delivery over {n} EGP" },
  "cart.note":        { ar: "بنكلمك قبل ما الطلب يطلع.", en: "We call before anything ships." },

  "co.title":         { ar: "بيانات التوصيل", en: "Where it goes" },
  "co.name":          { ar: "الاسم", en: "Name" },
  "co.phone":         { ar: "الموبايل", en: "Phone" },
  "co.area":          { ar: "المنطقة", en: "Area" },
  "co.areaIn":        { ar: "جوه مدينة الأقصر", en: "Inside Luxor city" },
  "co.areaOut":       { ar: "باقي محافظات مصر", en: "Elsewhere in Egypt" },
  "co.address":       { ar: "العنوان", en: "Address" },
  "co.addressPh":     { ar: "الشارع ورقم العمارة وأقرب علامة", en: "Street, building number, nearest landmark" },
  "co.note":          { ar: "ملاحظة (اختياري)", en: "Note (optional)" },
  "co.notePh":        { ar: "مثلاً: بعد العصر، أو نوع الرمل اللي بتاخده", en: "e.g. after 5pm, or the litter he already eats" },
  "co.send":          { ar: "ابعت الطلب على واتساب", en: "Send the order on WhatsApp" },
  "co.copy":          { ar: "انسخ الطلب", en: "Copy the order" },
  "co.copied":        { ar: "الطلب اتنسخ. ابعته على واتساب.", en: "Order copied. Paste it into WhatsApp." },
  "co.noNumber":      { ar: "رقم واتساب المحل لسه مش متسجّل هنا. انسخ الطلب وابعته على رقم المحل، وهنأكده في نفس اليوم.",
                        en: "The shop's WhatsApp number is not set up here yet. Copy the order and send it to the shop's number; we confirm the same day." },
  "co.copyCta":       { ar: "انسخ الطلب وابعته للمحل", en: "Copy the order and send it to the shop" },
  "co.errName":       { ar: "الاسم لو سمحت.", en: "Name, please." },
  "co.errPhone":      { ar: "رقم موبايل نكلمه عليه.", en: "A phone number we can call." },
  "co.errAddress":    { ar: "العنوان بالشارع ورقم العمارة.", en: "An address with a street and a building number." },
  "co.doneTitle":     { ar: "الطلب جاهز", en: "Order ready" },
  "co.doneBody":      { ar: "بعته على واتساب وهنرد عليك بتأكيد المتاح والميعاد.", en: "Send it on WhatsApp and we reply with stock and the delivery time." },
  "co.doneNote":      { ar: "بنحتفظ بالطلب ده كمرجع لو حصل أي التباس.", en: "Keep the reference in case anything needs checking." },
  "co.totalLine":     { ar: "الإجمالي {n} ج.م مع التوصيل", en: "{n} EGP including delivery" },

  "sheet.add":        { ar: "حط في السلة", en: "Add to cart" },
  "sheet.qty":        { ar: "الكمية", en: "Quantity" },
  "sheet.pick":       { ar: "اختار الأول", en: "Pick one first" },
  "sheet.hint":       { ar: "دفع عند الباب · توصيل في الأقصر كلها · من 25 ج.م", en: "Cash on delivery · across Luxor · from 25 EGP" },
  "sheet.close":      { ar: "اقفل", en: "Close" },
  "sheet.added":      { ar: "اتحط في السلة", en: "Added to the cart" },

  "lang.changed":     { ar: "بقى عربي", en: "Switched to English" }
};

/* ------------------------------------------------------------------ */
/* Categories                                                          */
/* ------------------------------------------------------------------ */

const CATEGORIES = [
  { id: "dry",    name: { ar: "دراي فود",      en: "Dry food" },     icon: "bag" },
  { id: "wet",    name: { ar: "أكل معلّب",     en: "Wet food" },     icon: "can" },
  { id: "litter", name: { ar: "رمل",           en: "Litter" },       icon: "litter" },
  { id: "boxes",  name: { ar: "صناديق رمل",    en: "Litter boxes" }, icon: "tray" },
  { id: "toys",   name: { ar: "لعب",           en: "Toys" },         icon: "yarn" },
  { id: "gear",   name: { ar: "إكسسوارات",     en: "Gear" },         icon: "collar" },
  { id: "travel", name: { ar: "شنط وبوكسات سفر", en: "Carriers" },    icon: "carrier" }
];

/* ------------------------------------------------------------------ */
/* Products. price is EGP. variants replace the price when picked.      */
/* img = file in img/ without extension; drop the owner's own photo     */
/* in with the same name and it takes over.                            */
/* ------------------------------------------------------------------ */

const PRODUCTS = [
  { id: "dry-adult", cat: "dry", img: "2-dry-adult", best: 1, price: 420,
    name: { ar: "دراي فود دجاج للكبار", en: "Adult chicken" },
    spec: { ar: "1.5 كجم · 5 كجم", en: "1.5 kg · 5 kg" },
    blurb: { ar: "أكل كل يوم لقط خلاص كبر، بس لسه بياكل زي الصغير. الدجاج أول مكوّن، 32% بروتين، ومن غير ألوان صناعية.",
             en: "Everyday kibble for a grown cat who still eats like a kitten. Chicken first, 32% protein, no added colour." },
    variants: [ { id: "1.5", label: { ar: "1.5 كجم", en: "1.5 kg" }, price: 420 },
                { id: "5",   label: { ar: "5 كجم",   en: "5 kg" },   price: 1150 } ] },

  { id: "dry-kitten", cat: "dry", img: "3-dry-kitten", best: 4, price: 445,
    name: { ar: "دراي فود دجاج للصغير", en: "Kitten chicken" },
    spec: { ar: "1.5 كجم · 5 كجم", en: "1.5 kg · 5 kg" },
    blurb: { ar: "حبيبات أصغر، دهن أكتر وDHA للسنة الأولى. ابدأ بيه وكمّل لحد ما يتم سنة.",
             en: "Smaller kibble, more fat and DHA for the first year. Start here and stay until about twelve months." },
    variants: [ { id: "1.5", label: { ar: "1.5 كجم", en: "1.5 kg" }, price: 445 },
                { id: "5",   label: { ar: "5 كجم",   en: "5 kg" },   price: 1220 } ] },

  { id: "dry-indoor", cat: "dry", img: "4-dry-indoor", price: 470,
    name: { ar: "إندور ومعقّم — ديك رومي", en: "Indoor & sterilised turkey" },
    spec: { ar: "1.5 كجم · 5 كجم", en: "1.5 kg · 5 kg" },
    blurb: { ar: "دهن أقل لقط بينام ستاشر ساعة في اليوم. بيساعد مع كرات الشعر والوزن اللي بييجي بعد التعقيم.",
             en: "Lower fat for a cat that sleeps sixteen hours a day. Helps with hairballs and the weight that arrives after neutering." },
    variants: [ { id: "1.5", label: { ar: "1.5 كجم", en: "1.5 kg" }, price: 470 },
                { id: "5",   label: { ar: "5 كجم",   en: "5 kg" },   price: 1290 } ] },

  { id: "dry-fish", cat: "dry", img: "5-dry-fish", price: 395,
    name: { ar: "دراي فود سمك للكبار", en: "Adult ocean fish" },
    spec: { ar: "1.5 كجم · 5 كجم", en: "1.5 kg · 5 kg" },
    blurb: { ar: "لقط بيلف وشه عن الفراخ. سمك أول مكوّن، ريحة قوية، وأغلب اللي بياكلوا صعب بيرجعوا يخلصوا الطبق.",
             en: "For the cat who turns his nose up at chicken. Fish first, strong smell, and most fussy eaters finish the bowl." },
    variants: [ { id: "1.5", label: { ar: "1.5 كجم", en: "1.5 kg" }, price: 395 },
                { id: "5",   label: { ar: "5 كجم",   en: "5 kg" },   price: 1080 } ] },

  { id: "wet-tuna", cat: "wet", img: "6-wet-tuna", best: 2, price: 45,
    name: { ar: "تونة في جيلي 80 جم", en: "Tuna in jelly, 80 g" },
    spec: { ar: "80 جم · علبة", en: "80 g can" },
    blurb: { ar: "شرايح تونة في جيلي طري. العلبة اللي أغلب القطط هتاكلها من أول مرة.",
             en: "Whole tuna flakes in a soft jelly. The can most cats will eat on the first try." },
    variants: [ { id: "1",  label: { ar: "علبة", en: "One can" }, price: 45 },
                { id: "12", label: { ar: "12 علبة", en: "12 cans" }, price: 480 } ] },

  { id: "wet-chicken", cat: "wet", img: "7-wet-chicken", price: 48,
    name: { ar: "فراخ وكبدة باتيه 80 جم", en: "Chicken & liver pâté, 80 g" },
    spec: { ar: "80 جم · علبة", en: "80 g can" },
    blurb: { ar: "باتيه ناعم من غير قطع. مناسب للصغير، وللكبير اللي سنانه تعبانة.",
             en: "Smooth pâté, no chunks. Good for kittens and for an older cat with bad teeth." },
    variants: [ { id: "1",  label: { ar: "علبة", en: "One can" }, price: 48 },
                { id: "12", label: { ar: "12 علبة", en: "12 cans" }, price: 520 } ] },

  { id: "wet-variety", cat: "wet", img: "8-wet-variety", best: 5, price: 520,
    name: { ar: "علبة 12 معلّب مشكّل", en: "Twelve-can variety box" },
    spec: { ar: "12 × 80 جم", en: "12 × 80 g" },
    blurb: { ar: "أربعة تونة وأربعة فراخ وأربعة سردين. علبة واحدة، أكل أسبوعين، ومش محتاج تختار في المحل.",
             en: "Four tuna, four chicken, four sardine. One box, two weeks of dinners, nothing to choose at the shop." } },

  { id: "litter-bentonite", cat: "litter", img: "9-litter-bentonite", best: 3, price: 285,
    name: { ar: "رمل بنتونيت متكتّل 10 لتر", en: "Bentonite clumping litter, 10 L" },
    spec: { ar: "10 لتر · 8 كجم", en: "10 L · 8 kg" },
    blurb: { ar: "بيلزق في أقل من دقيقة، فبتشيل كتلة واحدة مش الصينية كلها. بيغبّر وقت ما تحطه، فحطه على مهلك.",
             en: "Clumps in under a minute, so you lift one lump and not the whole tray. Dusty when you pour it, so pour slow." } },

  { id: "litter-tofu", cat: "litter", img: "10-litter-tofu", price: 330,
    name: { ar: "رمل توفو 6 لتر", en: "Tofu litter, 6 L" },
    spec: { ar: "6 لتر · 2.5 كجم", en: "6 L · 2.5 kg" },
    blurb: { ar: "بيتشطف في الحمام، خفيف في الشيل، ومش بيتنقل في أرض الشقة. الاختيار الصح لشقة حمامها صغير.",
             en: "Flushable, light to carry, and it does not track across the floor. The pick for a flat with a small bathroom." } },

  { id: "litter-silica", cat: "litter", img: "11-litter-silica", price: 360,
    name: { ar: "رمل سيليكا كريستال 3.8 لتر", en: "Silica crystal litter, 3.8 L" },
    spec: { ar: "3.8 لتر · 1.8 كجم", en: "3.8 L · 1.8 kg" },
    blurb: { ar: "كيس واحد بيعيش شهر لقط واحد. أحسن حاجة في الشم، وأوحش حاجة للصغير اللي بياكل أي حاجة.",
             en: "One bag lasts a month for one cat. Best smell control of the three, worst for a kitten that eats everything." } },

  { id: "box-open", cat: "boxes", img: "12-box-open", price: 480,
    name: { ar: "صندوق رمل مفتوح بحرف وكاشطة", en: "Open litter box with rim and scoop" },
    spec: { ar: "60 × 45 × 25 سم", en: "60 × 45 × 25 cm" },
    blurb: { ar: "ضهر عالي وحرف بيلف على الحرف فبيحفظ الرمل جوه. بييجي معاه كاشطة، مفيش حاجة تانية تشتريها.",
             en: "High back and a clip-on rim that keeps litter in. Comes with a scoop, so there is nothing else to buy." } },

  { id: "box-hooded", cat: "boxes", img: "13-box-hooded", price: 890,
    name: { ar: "صندوق رمل بغطا وفلتر", en: "Hooded litter box with filter" },
    spec: { ar: "58 × 45 × 40 سم", en: "58 × 45 × 40 cm" },
    blurb: { ar: "غطا وباب وفلتر كربون في السقف. لقط عايز خصوصية، وشقة مش عايزة ريحة.",
             en: "Roof, door flap and a carbon filter in the lid. For a cat that wants privacy and a flat that does not want the smell." } },

  { id: "box-scoop", cat: "boxes", img: "14-box-scoop", price: 130,
    name: { ar: "كاشطة رمل صلب", en: "Steel litter scoop" },
    spec: { ar: "28 سم · ستانلس", en: "28 cm · stainless" },
    blurb: { ar: "كاشطة عريضة من الصلب، مش بتلتوي مع الكتل المبلولة زي البلاستيك.",
             en: "Wide slotted scoop in thick steel. It does not bend on wet clumps the way the plastic ones do." } },

  { id: "toy-wand", cat: "toys", img: "15-toy-wand", price: 110,
    name: { ar: "عصاية بريشة", en: "Feather wand" },
    spec: { ar: "متر خيط · ريش طبيعي", en: "1 m line · real feathers" },
    blurb: { ar: "متر خيط وريشة في الآخر. عشر دقايق منها أحسن من أي لعبة تسيبها على الأرض.",
             en: "A metre of line and a feather on the end. Ten minutes of this is worth more than any toy left on the floor." } },

  { id: "toy-tunnel", cat: "toys", img: "16-toy-tunnel", price: 380,
    name: { ar: "نفق بيفتح ويقفل", en: "Collapsible tunnel" },
    spec: { ar: "120 سم · بيتقفل مسطح", en: "120 cm · folds flat" },
    blurb: { ar: "متر وعشرين، بيتقفل مسطح، وبيبقى ليه صوت ورق. القط اللي كان بيستخبى تحت السرير هيبقى يستخبى هنا.",
             en: "1.2 m, folds flat, crinkles when he runs through. The cat who used to hide under the bed hides in here instead." } },

  { id: "toy-track", cat: "toys", img: "17-toy-track", price: 320,
    name: { ar: "لعبة الكورة الدايرة", en: "Ball track" },
    spec: { ar: "3 مستويات · قطر 25 سم", en: "3 levels · 25 cm across" },
    blurb: { ar: "تلات مستويات وكورة مش هتضيع تحت التلاجة. حلو لقط قاعد لوحده طول اليوم.",
             en: "Three levels and a ball that cannot end up under the fridge. Good for a cat on his own all day." } },

  { id: "gear-collar", cat: "gear", img: "18-gear-collar", price: 120,
    name: { ar: "طوق بيفتح بالشد", en: "Breakaway collar" },
    spec: { ar: "20–30 سم · بجرس", en: "20–30 cm · with bell" },
    blurb: { ar: "بيفتح لو حد شدّه جامد، فمش هيعلّق في حاجة. الجرس معاه، شيله لو نرفزه.",
             en: "Snaps open under a hard pull, so he cannot hang himself on a branch. Bell included; take it off if it drives him mad." } },

  { id: "gear-harness", cat: "gear", img: "20-gear-harness", price: 340,
    name: { ar: "حزام وبندانة مشي", en: "Harness and leash" },
    spec: { ar: "3 مقاسات · بندانة 1.2 م", en: "3 sizes · 1.2 m leash" },
    blurb: { ar: "تلات نقط ظبط وقصة مش بتطلع منها. قيس الصدر بالسنتيمتر قبل ما تختار المقاس.",
             en: "Three points of adjustment and a cut he cannot back out of. Measure the chest in centimetres before you pick a size." },
    variants: [ { id: "s", label: { ar: "صغير", en: "Small" }, price: 320 },
                { id: "m", label: { ar: "وسط", en: "Medium" }, price: 340 },
                { id: "l", label: { ar: "كبير", en: "Large" }, price: 360 } ] },

  { id: "gear-brush", cat: "gear", img: "21-gear-brush", price: 190,
    name: { ar: "فرشاة تسريح", en: "De-shedding brush" },
    spec: { ar: "سنان معدن · مقبض مطاط", en: "Metal teeth · rubber grip" },
    blurb: { ar: "بتشيل الوبر السايب في مشط واحد. استعملها برة البيت، فيه كتير هيطلع.",
             en: "Takes the loose undercoat out in one pass. Use it outside; there will be a lot of it." } },

  { id: "gear-bowls", cat: "gear", img: "22-gear-bowls", price: 360,
    name: { ar: "طبقين سيراميك", en: "Ceramic bowl pair" },
    spec: { ar: "2 × 300 مل · سيراميك", en: "2 × 300 ml · ceramic" },
    blurb: { ar: "أطباق تقيلة مش بتتزحلق، واحد للأكل وواحد للميّة، وعرضة كفاية إن الشوارب متلمسش الجناب.",
             en: "Heavy bowls that do not slide, one for food and one for water, wide enough that his whiskers clear the sides." } },

  { id: "travel-soft", cat: "travel", img: "23-travel-soft", price: 850,
    name: { ar: "شنطة سفر قماش", en: "Soft carrier bag" },
    spec: { ar: "45 × 25 × 25 سم", en: "45 × 25 × 25 cm" },
    blurb: { ar: "شبك من تلات جناب، وبتفتح من فوق فتقدر تشيله من غير مشقة. بتدخل تحت كرسي الطيارة.",
             en: "Mesh on three sides, opens at the top so you can lift him in. Fits under an aeroplane seat." } },

  { id: "travel-hard", cat: "travel", img: "24-travel-hard", price: 1050,
    name: { ar: "بوكس سفر بلاستيك وسط", en: "Hard carrier, medium" },
    spec: { ar: "58 × 37 × 33 سم", en: "58 × 37 × 33 cm" },
    blurb: { ar: "بلاستيك ناشف، باب معدن، ومسمارين تفتحها. بتاعة المشوار من البيت للتوك توك للدكتور.",
             en: "Solid plastic, metal door, two screws and it opens. The one for the trip from the house to the tuk-tuk to the vet." } }
];

/* Boxes: priced below the sum of their parts. */
const BOXES = [
  { id: "box-starter", discount: 0.12, items: ["dry-kitten", "litter-bentonite", "box-open", "toy-wand"],
    name: { ar: "بوكس بداية للصغير", en: "Kitten starter box" },
    blurb: { ar: "كل حاجة تحتاجها أول شهر: أكل الصغير، رمل، صندوق بكاشطة، وريشة تشغله.",
             en: "Everything the first month needs: kitten food, litter, a box with a scoop, and a feather to wear him out." } },

  { id: "box-month", discount: 0.08, items: ["dry-adult", "litter-bentonite", "wet-variety"],
    name: { ar: "بوكس الشهر", en: "Monthly essentials" },
    blurb: { ar: "أكل جاف ورمل وعلبة معلبات. لو بتشتري نفس الحاجات كل شهر، خدها مرة واحدة.",
             en: "Dry food, litter and a box of cans. If you buy the same three things every month, buy them once." } },

  { id: "box-new", discount: 0.10, items: ["gear-bowls", "toy-track", "litter-silica", "box-scoop"],
    name: { ar: "بوكس قط جديد", en: "New cat box" },
    blurb: { ar: "القط لسه واصل البيت: أطباق، لعبة، رمل، وكاشطة. الباقي بييجي لوحده.",
             en: "For the cat that just arrived home: bowls, a toy, litter and a scoop. The rest he brings himself." } }
];
