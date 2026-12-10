import { Fragment } from 'react'

// Language state lives in the store; App calls setLang() on every render so
// t(), rs() and date helpers always read the current language.
let current = 'en'
export const setLang = (l) => { current = l === 'ur' ? 'ur' : 'en' }
export const getLang = () => current
export const isRTL = () => current === 'ur'
export const locale = () => (current === 'ur' ? 'ur-PK-u-nu-latn' : 'en-GB')

// [English, Urdu]
const D = {
  // App and navigation
  'app.tagline': ['Sell it before it expires', 'میعاد ختم ہونے سے پہلے بیچیں'],
  'nav.home': ['Home', 'ہوم'],
  'nav.stock': ['Stock', 'اسٹاک'],
  'nav.add': ['Add stock', 'اسٹاک شامل کریں'],
  'nav.deals': ['Deals', 'رعایتیں'],
  'nav.alerts': ['Alerts', 'الرٹس'],
  'nav.main': ['Main', 'مرکزی'],
  'back': ['Back', 'واپس'],
  'settings': ['Settings', 'سیٹنگز'],
  'pcs': ['{n} pcs', '{n} عدد'],
  'lang': ['Language', 'زبان'],
  'rs': ['Rs {n}', '{n} روپے'],

  // Date stamp
  'stamp.expired': ['Expired', 'میعاد ختم'],
  'stamp.today': ['Today', 'آج'],
  'stamp.tomorrow': ['Tomorrow', 'کل'],
  'stamp.days': ['{n} days', '{n} دن'],
  'stamp.months': ['{n} mo', '{n} ماہ'],

  // Categories
  'cat.Dairy': ['Dairy', 'ڈیری'],
  'cat.Bakery': ['Bakery', 'بیکری'],
  'cat.Beverages': ['Beverages', 'مشروبات'],
  'cat.Snacks': ['Snacks', 'اسنیکس'],
  'cat.Packaged food': ['Packaged food', 'پیک شدہ کھانے'],
  'cat.Frozen': ['Frozen', 'فروزن'],
  'cat.Personal care': ['Personal care', 'ذاتی نگہداشت'],

  // Welcome
  'welcome.lead': [
    'FreshStock tracks the expiry date of every product on your shelves, tells you what to discount, return or pull each morning, and shows how much money that saved.',
    'FreshStock آپ کی دکان کی ہر چیز کی میعاد یاد رکھتا ہے، ہر صبح بتاتا ہے کہ کس چیز پر رعایت دینی ہے، کیا واپس کرنا ہے اور کیا شیلف سے ہٹانا ہے، اور یہ بھی دکھاتا ہے کہ اس سے کتنے پیسے بچے۔',
  ],
  'welcome.dahi': ['Dahi 400g', 'دہی 400 گرام'],
  'welcome.milk': ['Milk 1L', 'دودھ 1 لیٹر'],
  'welcome.ketchup': ['Ketchup', 'کیچپ'],
  'welcome.shop': ['Shop name', 'دکان کا نام'],
  'welcome.owner': ['Your name', 'آپ کا نام'],
  'welcome.optional': ['Optional', 'اختیاری'],
  'welcome.city': ['City', 'شہر'],
  'welcome.submit': ['Open my shop', 'میری دکان کھولیں'],
  'welcome.hint': ['Starts with 22 sample products so you can try every feature', '22 نمونہ اشیاء کے ساتھ شروع ہوتا ہے تاکہ آپ ہر فیچر آزما سکیں'],
  'welcome.myShop': ['My Shop', 'میری دکان'],

  // Home
  'home.atRisk': ['Stock at risk this week', 'اس ہفتے خطرے میں اسٹاک'],
  'home.atRiskNote': ['{n} products expire within {d} days, valued at cost', '{n} اشیاء کی میعاد {d} دن میں ختم، قیمتِ خرید کے حساب سے'],
  'home.expired': ['Expired', 'میعاد ختم'],
  'home.inDays': ['In {d} days', '{d} دن میں'],
  'runway.title': ['Expiry runway', 'آنے والی میعادیں'],
  'runway.sub': ['Value at cost, next 14 days', 'اگلے 14 دن، قیمتِ خرید کے حساب سے'],
  'runway.legend': ['≤ 3 days', '3 دن یا کم'],
  'runway.aria': ['Bar chart of stock value expiring over the next 14 days', 'اگلے 14 دنوں میں ختم ہونے والے اسٹاک کی مالیت کا چارٹ'],
  'runway.tip': ['{date}: {rs} across {n} products', '{date}: {rs}، {n} اشیاء'],
  'home.actToday': ['Act today', 'آج کے کام'],
  'home.allStock': ['All stock', 'تمام اسٹاک'],
  'home.pull': ['Pull from {shelf} · {pcs}', '{shelf} سے ہٹائیں · {pcs}'],
  'home.markedDown': ['Marked down {p}% · {pcs} left', '{p}% رعایت لگی ہے · {pcs} باقی'],
  'home.suggest': ['Suggest {p}% off, recover {rs}', '{p}% رعایت تجویز، {rs} واپس'],
  'home.clear': ['Nothing urgent today. Your shelves are clear.', 'آج کوئی فوری کام نہیں۔ آپ کے شیلف ٹھیک ہیں۔'],
  'home.month': ['This month', 'اس مہینے'],
  'home.reports': ['Reports', 'رپورٹس'],
  'home.saved': ['Saved by discounts and returns', 'رعایت اور واپسی سے بچت'],
  'home.writtenOff': ['Written off', 'ضائع شدہ'],

  // Stock
  'stock.title': ['Stock', 'اسٹاک'],
  'stock.sub': ['{n} products on shelves', 'شیلف پر {n} اشیاء'],
  'stock.scan': ['Scan a barcode', 'بارکوڈ اسکین کریں'],
  'search': ['Search', 'تلاش'],
  'search.aria': ['Search products or barcodes', 'اشیاء یا بارکوڈ تلاش کریں'],
  'filter.aria': ['Filter by expiry', 'میعاد کے لحاظ سے فلٹر'],
  'filter.all': ['All', 'سب'],
  'filter.expired': ['Expired', 'میعاد ختم'],
  'filter.3': ['≤ 3 days', '3 دن تک'],
  'filter.7': ['≤ 7 days', '7 دن تک'],
  'filter.fresh': ['Fresh', 'تازہ'],
  'stock.category': ['Category', 'قسم'],
  'stock.allCats': ['All categories', 'تمام اقسام'],
  'stock.count': ['{n} items · {pcs}', '{n} اشیاء · {pcs}'],
  'stock.emptyT': ['No products match', 'کوئی چیز نہیں ملی'],
  'stock.emptyB': ['Try another filter or clear the search', 'کوئی اور فلٹر آزمائیں یا تلاش صاف کریں'],

  // Product
  'item.title': ['Product', 'پروڈکٹ'],
  'item.notFound': ['Product not found', 'پروڈکٹ نہیں ملی'],
  'item.expires': ['Expires', 'میعاد ختم ہونے کی تاریخ'],
  'item.onShelf': ['On shelf', 'شیلف پر'],
  'item.price': ['Selling price', 'قیمتِ فروخت'],
  'item.cost': ['Cost price', 'قیمتِ خرید'],
  'item.value': ['Value at cost', 'کل مالیت (خرید)'],
  'item.supplier': ['Supplier', 'سپلائر'],
  'item.barcode': ['Barcode', 'بارکوڈ'],
  'item.markdown': ['Mark down {p}%', '{p}% رعایت دیں'],
  'item.suggestText': [
    'Selling all {n} at {price} brings back {recover}. Letting them expire loses {loss}.',
    'تمام {n} عدد {price} میں بیچنے سے {recover} واپس آئیں گے۔ میعاد ختم ہونے دی تو {loss} کا نقصان ہوگا۔',
  ],
  'item.apply': ['Apply discount', 'رعایت لگائیں'],
  'item.marked': ['Marked down {p}% to {price}', '{p}% رعایت، نئی قیمت {price}'],
  'item.sale': ['Record a sale', 'فروخت درج کریں'],
  'item.soldFor': ['Sold for {rs}', '{rs} میں فروخت'],
  'item.fewer': ['Fewer', 'کم'],
  'item.more': ['More', 'زیادہ'],
  'item.return': ['Return to supplier', 'سپلائر کو واپس کریں'],
  'item.returnIn': ['window closes in {d} days', '{d} دن میں مہلت ختم'],
  'item.returnLast': ['last day', 'آخری دن'],
  'item.writeoff': ['Remove from shelf and write off', 'شیلف سے ہٹائیں اور ضائع درج کریں'],
  'item.goneT': ['Sold out or removed', 'ختم یا ہٹا دیا گیا'],
  'item.goneB': ['This batch is no longer on the shelf', 'یہ مال اب شیلف پر نہیں ہے'],
  'toast.priceChanged': ['Price changed to {rs}. Put a sticker on the shelf.', 'قیمت {rs} کر دی گئی۔ شیلف پر اسٹیکر لگا دیں۔'],
  'toast.sold': ['Sold {q} × {name} for {rs}', '{q} × {name} فروخت، {rs}'],
  'toast.returned': ['{pcs} marked for return to {supplier}', '{pcs} {supplier} کو واپسی کے لیے درج'],
  'toast.writeoff': ['Written off {rs}', '{rs} ضائع درج'],

  // Add stock
  'add.title': ['Add stock', 'اسٹاک شامل کریں'],
  'add.sub': ['New delivery or batch', 'نیا مال یا نئی کھیپ'],
  'add.scan': ['Scan barcode', 'بارکوڈ اسکین کریں'],
  'add.scanSub': ['Fills name, category and prices for known products', 'معلوم اشیاء کا نام، قسم اور قیمتیں خود بھر جاتی ہیں'],
  'add.found': ['Found: {name}. Check the expiry date on the pack.', 'مل گیا: {name}۔ پیکٹ پر میعاد کی تاریخ چیک کریں۔'],
  'add.new': ['Barcode {code} is new. Fill in the details once.', 'بارکوڈ {code} نیا ہے۔ ایک بار تفصیل درج کر دیں۔'],
  'add.name': ['Product name', 'پروڈکٹ کا نام'],
  'add.namePh': ['e.g. Olper’s Milk 1L', 'مثلاً Olper’s Milk 1L'],
  'add.category': ['Category', 'قسم'],
  'add.qty': ['Quantity', 'تعداد'],
  'add.cost': ['Cost price, Rs', 'قیمتِ خرید (روپے)'],
  'add.price': ['Selling price, Rs', 'قیمتِ فروخت (روپے)'],
  'add.expiry': ['Expiry date', 'میعاد ختم ہونے کی تاریخ'],
  'add.q3d': ['+3 days', '+3 دن'],
  'add.q1w': ['+1 week', '+1 ہفتہ'],
  'add.q1m': ['+1 month', '+1 مہینہ'],
  'add.q6m': ['+6 months', '+6 مہینے'],
  'add.shelf': ['Shelf', 'شیلف'],
  'add.shelfPh': ['Fridge 1', 'فریج 1'],
  'add.supplier': ['Supplier', 'سپلائر'],
  'add.save': ['Save to stock', 'اسٹاک میں محفوظ کریں'],
  'err.name': ['Enter the product name', 'پروڈکٹ کا نام لکھیں'],
  'err.qty': ['At least 1', 'کم از کم 1'],
  'err.price': ['Enter a price', 'قیمت لکھیں'],
  'err.cost': ['Cost is higher than price', 'قیمتِ خرید فروخت سے زیادہ ہے'],
  'err.expiry': ['Pick a date', 'تاریخ منتخب کریں'],
  'toast.added': ['{name} added. You will be alerted before it expires.', '{name} شامل ہو گیا۔ میعاد ختم ہونے سے پہلے آپ کو الرٹ ملے گا۔'],
  'scan.dialog': ['Scan barcode', 'بارکوڈ اسکین'],
  'scan.camera': ['Point at the barcode on the pack', 'کیمرہ پیکٹ کے بارکوڈ کی طرف کریں'],
  'scan.demo': ['Demo scan: reading a sample barcode', 'ڈیمو اسکین: نمونہ بارکوڈ پڑھا جا رہا ہے'],
  'scan.starting': ['Starting camera', 'کیمرہ شروع ہو رہا ہے'],
  'scan.close': ['Close scanner', 'اسکینر بند کریں'],

  // Deals
  'deals.title': ['Deals', 'رعایتیں'],
  'deals.sub': ['Markdowns for stock close to expiry', 'میعاد کے قریب اسٹاک پر رعایت'],
  'deals.ifAll': ['If you apply all {n} suggestions', 'اگر آپ تمام {n} تجاویز لگائیں'],
  'deals.comesBack': ['comes back as sales instead of going in the bin', 'کوڑے میں جانے کے بجائے فروخت سے واپس آئیں گے'],
  'deals.applyAll': ['Apply all suggestions', 'تمام تجاویز لگائیں'],
  'deals.suggested': ['Suggested', 'تجویز کردہ'],
  'deals.recover': ['{pcs} · recover {rs}', '{pcs} · {rs} واپس'],
  'deals.apply': ['Apply', 'لگائیں'],
  'deals.onOffer': ['On offer now', 'جاری رعایتیں'],
  'deals.share': ['Share on WhatsApp', 'واٹس ایپ پر بھیجیں'],
  'deals.left': ['{pcs} left', '{pcs} باقی'],
  'deals.emptyT': ['No markdowns running', 'ابھی کوئی رعایت نہیں'],
  'deals.emptyB': ['Apply a suggestion above and it shows here, ready to share with regular customers', 'اوپر کوئی تجویز لگائیں تو یہاں نظر آئے گی، مستقل گاہکوں کو بھیجنے کے لیے تیار'],
  'toast.appliedAll': ['{n} prices updated. Put new stickers on the shelf.', '{n} قیمتیں بدل دی گئیں۔ شیلف پر نئے اسٹیکر لگائیں۔'],
  'toast.nowPrice': ['{name} now {rs}', '{name} اب {rs}'],
  'wa.head': ['Today’s deals at {shop}', '{shop} پر آج کی رعایتیں'],
  'wa.line': ['• {name}: {now} (was {was}, {p}% off)', '• {name}: {now} (پہلے {was}، {p}% رعایت)'],
  'wa.foot': ['While stock lasts.', 'اسٹاک ختم ہونے تک۔'],
  'sticker.aria': ['{p}% off, now {now}, was {was}', '{p}% رعایت، اب {now}، پہلے {was}'],

  // Alerts
  'alerts.title': ['Alerts', 'الرٹس'],
  'alerts.sub': ['{n} active', '{n} فعال'],
  'alerts.summaryFree': ['A daily summary on WhatsApp at 8:00 AM comes with the Dukaan plan', 'روزانہ صبح 8 بجے واٹس ایپ پر خلاصہ، دکان پلان کے ساتھ'],
  'alerts.summary': ['Daily summary goes to WhatsApp at {time}', 'روزانہ خلاصہ {time} بجے واٹس ایپ پر جاتا ہے'],
  'alerts.new': ['New', 'نیا'],
  'alerts.emptyT': ['All clear', 'سب ٹھیک ہے'],
  'alerts.emptyB': ['Nothing is expiring soon and stock levels are fine', 'جلد کچھ ختم نہیں ہو رہا اور اسٹاک پورا ہے'],
  'al.expired.t': ['{name} has expired', '{name} کی میعاد ختم ہو گئی'],
  'al.expired.b': ['{pcs} on {shelf}. Pull them from the shelf today.', '{shelf} پر {pcs}۔ آج ہی شیلف سے ہٹا دیں۔'],
  'al.today.t': ['{name} expires today', '{name} کی میعاد آج ختم'],
  'al.tomorrow.t': ['{name} expires tomorrow', '{name} کی میعاد کل ختم'],
  'al.urgentMarked.b': ['Marked down {p}%. {pcs} left.', '{p}% رعایت لگی ہے۔ {pcs} باقی۔'],
  'al.urgentSuggest.b': ['{pcs} left. A {p}% markdown is suggested.', '{pcs} باقی۔ {p}% رعایت تجویز ہے۔'],
  'al.near.t': ['{name} expires in {d} days', '{name} کی میعاد {d} دن میں ختم'],
  'al.near.b': ['{pcs}, {rs} at cost.', '{pcs}، قیمتِ خرید {rs}۔'],
  'al.returnToday.t': ['Return window closes today', 'واپسی کی مہلت آج ختم'],
  'al.returnTomorrow.t': ['Return window closes tomorrow', 'واپسی کی مہلت کل ختم'],
  'al.return.b': ['{supplier} takes back unsold {name}.', '{supplier} نہ بکنے والا {name} واپس لیتا ہے۔'],
  'al.low.t': ['Low stock: {name}', 'اسٹاک کم: {name}'],
  'al.low.b': ['{n} left, reorder level is {min}.', '{n} باقی، دوبارہ آرڈر کی حد {min} ہے۔'],

  // Reports
  'reports.sub': ['Reports', 'رپورٹس'],
  'reports.recovered': ['Recovered by discounts', 'رعایت سے وصولی'],
  'reports.returned': ['Returned to suppliers', 'سپلائرز کو واپسی'],
  'reports.writtenOff': ['Written off', 'ضائع شدہ'],
  'reports.wasteRate': ['Waste rate', 'ضیاع کی شرح'],
  'reports.same': ['Same as {m}', '{m} جتنی'],
  'reports.lower': ['{n} pts lower vs {m}', '{m} سے {n} پوائنٹ کم'],
  'reports.higher': ['{n} pts higher vs {m}', '{m} سے {n} پوائنٹ زیادہ'],
  'reports.chart': ['Saved vs written off', 'بچت بمقابلہ ضیاع'],
  'reports.chartSub': ['Last 6 months, Rs', 'پچھلے 6 ماہ، روپے'],
  'reports.saved': ['Saved', 'بچت'],
  'reports.wasted': ['Written off', 'ضائع'],
  'reports.chartAria': ['Saved versus written off, last six months', 'پچھلے چھ ماہ کی بچت اور ضیاع'],
  'reports.chartTip': ['{m}: saved {s}, written off {w}', '{m}: بچت {s}، ضائع {w}'],
  'reports.byCat': ['At risk this week, by category', 'اس ہفتے خطرے میں، قسم کے لحاظ سے'],
  'reports.hint': ['Months before {m} are sample data for the demo shop', '{m} سے پہلے کے مہینے ڈیمو دکان کا نمونہ ڈیٹا ہیں'],

  // Plans
  'plans.sub': ['Subscription', 'سبسکرپشن'],
  'plans.title': ['Plans', 'پلان'],
  'plans.period': ['Billing period', 'ادائیگی کی مدت'],
  'plans.monthly': ['Monthly', 'ماہانہ'],
  'plans.yearly': ['Yearly, 2 months free', 'سالانہ، 2 ماہ مفت'],
  'plan.free': ['Starter', 'اسٹارٹر'],
  'plan.dukaan': ['Dukaan', 'دکان'],
  'plan.superstore': ['Superstore', 'سپر اسٹور'],
  'plan.free.for': ['For trying it out', 'آزمانے کے لیے'],
  'plan.dukaan.for': ['For a single kiryana or general store', 'ایک کریانہ یا جنرل اسٹور کے لیے'],
  'plan.superstore.for': ['For marts and small chains', 'مارٹس اور چھوٹی چینز کے لیے'],
  'f.50': ['Up to 50 products', '50 اشیاء تک'],
  'f.alerts': ['Expiry alerts in the app', 'ایپ میں میعاد کے الرٹس'],
  'f.scan': ['Barcode scanning', 'بارکوڈ اسکیننگ'],
  'f.unlimited': ['Unlimited products', 'لامحدود اشیاء'],
  'f.discounts': ['Discount suggestions', 'رعایت کی تجاویز'],
  'f.wa': ['Daily WhatsApp summary', 'روزانہ واٹس ایپ خلاصہ'],
  'f.share': ['Share deals with customers', 'گاہکوں کو رعایتیں بھیجیں'],
  'f.returns': ['Supplier return reminders', 'سپلائر واپسی کی یاد دہانی'],
  'f.everything': ['Everything in Dukaan', 'دکان پلان کی ہر سہولت'],
  'f.branches': ['Up to 3 branches', '3 برانچز تک'],
  'f.staff': ['5 staff logins', '5 اسٹاف لاگ اِن'],
  'f.pdf': ['Monthly waste report as PDF', 'ماہانہ ضیاع رپورٹ PDF میں'],
  'f.support': ['Priority phone support', 'ترجیحی فون سپورٹ'],
  'plans.free': ['Free', 'مفت'],
  'plans.perMonth': ['/month', '/ماہ'],
  'plans.perYear': ['/year', '/سال'],
  'plans.current': ['Current plan', 'موجودہ پلان'],
  'plans.choose': ['Choose {name}', '{name} منتخب کریں'],
  'plans.toStarter': ['Switch to Starter', 'اسٹارٹر پر جائیں'],
  'toast.plan': ['Switched to {name}. Prototype only, no payment taken.', '{name} پلان فعال۔ یہ پروٹوٹائپ ہے، کوئی ادائیگی نہیں لی گئی۔'],
  'plans.hint': ['Pay with JazzCash, Easypaisa or bank card. Prices are proposals for this prototype.', 'ادائیگی JazzCash، Easypaisa یا بینک کارڈ سے۔ قیمتیں اس پروٹوٹائپ کے لیے تجویز کردہ ہیں۔'],

  // Settings
  'set.plan': ['Plan', 'پلان'],
  'set.alerts': ['Alerts', 'الرٹس'],
  'set.urgent': ['Urgent window', 'فوری مدت'],
  'set.urgentSub': ['Items show red and get a deeper discount', 'اشیاء سرخ دکھتی ہیں اور زیادہ رعایت ملتی ہے'],
  'set.near': ['Near-expiry window', 'قریبِ میعاد مدت'],
  'set.nearSub': ['Counted as stock at risk on Home', 'ہوم پر خطرے میں اسٹاک میں شمار'],
  'set.wa': ['Daily WhatsApp summary', 'روزانہ واٹس ایپ خلاصہ'],
  'set.waSub': ['What to pull, discount and return today', 'آج کیا ہٹانا ہے، کس پر رعایت دینی ہے اور کیا واپس کرنا ہے'],
  'set.time': ['Summary time', 'خلاصے کا وقت'],
  'set.days': ['{n} d', '{n} دن'],
  'set.decrease': ['Decrease', 'کم کریں'],
  'set.increase': ['Increase', 'بڑھائیں'],
  'set.demo': ['Demo', 'ڈیمو'],
  'set.reset': ['Reset sample stock', 'نمونہ اسٹاک دوبارہ لوڈ کریں'],
  'toast.reset': ['Demo stock restored', 'ڈیمو اسٹاک بحال ہو گیا'],
  'toast.lang': ['Language set to English', 'زبان اردو کر دی گئی'],

  // Pitch panel
  'pitch.about': ['About FreshStock', 'FreshStock کا تعارف'],
  'pitch.lead': [
    'Small grocery shops lose money every week on milk, bread and snacks that expire on the shelf because nobody is tracking the dates. FreshStock tracks every batch, warns the shopkeeper in time and tells them exactly what to discount, return or pull.',
    'چھوٹی کریانہ دکانیں ہر ہفتے دودھ، ڈبل روٹی اور اسنیکس پر پیسے کھوتی ہیں جو شیلف پر پڑے پڑے ایکسپائر ہو جاتے ہیں، کیونکہ کوئی تاریخیں نہیں دیکھتا۔ FreshStock ہر کھیپ کی میعاد یاد رکھتا ہے، دکاندار کو وقت پر خبردار کرتا ہے اور بتاتا ہے کہ کس چیز پر رعایت دینی ہے، کیا واپس کرنا ہے اور کیا ہٹانا ہے۔',
  ],
  'pitch.problem': ['Problem', 'مسئلہ'],
  'pitch.problemB': ['Expiry dates live on the packs, not in a system. Stock is found after it has expired.', 'میعاد کی تاریخیں پیکٹ پر لکھی ہوتی ہیں، کسی نظام میں نہیں۔ مال کا پتا تب چلتا ہے جب وہ ایکسپائر ہو چکا ہو۔'],
  'pitch.solution': ['Solution', 'حل'],
  'pitch.solutionB': ['Record expiry on delivery, get alerts before it is too late, mark down near-expiry stock, return it while the supplier still accepts it.', 'مال آتے ہی میعاد درج کریں، وقت سے پہلے الرٹ پائیں، قریبِ میعاد مال پر رعایت دیں اور سپلائر کی مہلت کے اندر واپس کریں۔'],
  'pitch.customers': ['Customers', 'گاہک'],
  'pitch.customersB': ['Kiryana and general stores, bakeries, marts and pharmacies.', 'کریانہ اور جنرل اسٹورز، بیکریاں، مارٹس اور فارمیسیاں۔'],
  'pitch.revenue': ['Revenue', 'آمدنی'],
  'pitch.revenueB': ['Monthly subscription: Starter free, Dukaan {a}, Superstore {b}.', 'ماہانہ سبسکرپشن: اسٹارٹر مفت، دکان {a}، سپر اسٹور {b}۔'],
  'pitch.qrAlt': ['QR code that opens this prototype', 'اس پروٹوٹائپ کو کھولنے والا QR کوڈ'],
  'pitch.qrTitle': ['Open it on your phone', 'اپنے فون پر کھولیں'],
  'pitch.qrLocal': ['Deploy first, then this code opens the live link', 'پہلے ڈیپلائے کریں، پھر یہ کوڈ لائیو لنک کھولے گا'],
  'pitch.qrLive': ['Scan, then add to home screen to use it like an app', 'اسکین کریں، پھر ہوم اسکرین پر شامل کر کے ایپ کی طرح استعمال کریں'],
}

const SHELF = { Fridge: 'فریج', Rack: 'ریک', Counter: 'کاؤنٹر', Freezer: 'فریزر', Unassigned: 'غیر مختص' }
const SUPPLIER = { 'Local wholesale': 'مقامی ہول سیلر' }

// t(key, vars): plain string when all vars are strings or numbers,
// an array of nodes when a var is a React element (for bold figures or <bdi> names)
export function t(key, vars) {
  const entry = D[key]
  let s = entry ? entry[current === 'ur' ? 1 : 0] : key
  // Keep "35%" reading left to right inside Urdu text, otherwise the sign jumps to "%35"
  if (current === 'ur') s = s.replace(/\{p\}%/g, '\u2066{p}%\u2069')
  if (!vars) return s
  const parts = s.split(/\{(\w+)\}/)
  const hasNode = parts.some((p, i) => i % 2 === 1 && vars[p] !== null && typeof vars[p] === 'object')
  if (!hasNode) return parts.map((p, i) => (i % 2 ? vars[p] ?? '' : p)).join('')
  return parts.map((p, i) => <Fragment key={i}>{i % 2 ? vars[p] : p}</Fragment>)
}

export const cat = (c) => t('cat.' + c)
export const shelf = (s) => (current === 'ur' ? s.replace(/^(Fridge|Rack|Counter|Freezer|Unassigned)/, (m) => SHELF[m]) : s)
export const supplier = (s) => (current === 'ur' ? SUPPLIER[s] ?? s.replace(/ distributor$/, ' ڈسٹری بیوٹر') : s)
export const pcs = (n) => t('pcs', { n })
