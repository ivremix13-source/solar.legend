const productsData = {
    panels: [
        { id: 'p1', name: 'لوح شمسي Monocrystalline 450W', desc: 'لوح شمسي أحادي البلورة ذو كفاءة عالية جداً يعمل في ظروف الإضاءة المنخفضة.', features: ['كفاءة طاقة تتجاوز 21%', 'مقاومة عالية للظروف الجوية والرياح', 'ضمان أداء طويل الأمد'] },
        { id: 'p2', name: 'لوح شمسي Monocrystalline 550W', desc: 'جيل جديد من الألواح أحادية البلورة بقدرة عالية مخصص للمشاريع الكبرى والمنشآت.', features: ['تقنية الخلايا النصفية لتقليل الفقد', 'تحمل حراري ممتاز في الأجواء الحارة', 'خامات زجاجية مقاومة للانعكاس'] },
        { id: 'p3', name: 'لوح شمسي Polycrystalline 340W', desc: 'لوح شمسي متعدد البلورة يوفر توازناً ممتازاً بين التكلفة الاقتصادية والأداء الاعتمادي.', features: ['تكلفة استثمارية منخفضة', 'مثالي للمنظومات الصغيرة والمتوسطة', 'سهل التركيب والصيانة'] },
        { id: 'p4', name: 'لوح شمسي رقيق Flexible 150W', desc: 'لوح مرن وخفيف الوزن مصمم للأسطح المنحنية والتطبيقات المتنقلة بكفاءة ممتازة.', features: ['وزن خفيف جداً وسماكة ضئيلة', 'قابل للانحناء ليتناسب مع الأسطح المختلفة', 'مقاوم تماماً للمياه والرطوبة'] },
        { id: 'p5', name: 'لوح شمسي ثنائي الوجه Bifacial 600W', desc: 'لوح متطور يمتص الضوء من الوجهين الأمامي والخلفي لزيادة إنتاجية الطاقة بشكل هائل.', features: ['زيادة في إنتاج الطاقة تصل إلى 25%', 'مثالي للمساحات المفتوحة والأرضيات العاكسة', 'متانة فائقة بزجاج مزدوج'] },
        { id: 'p6', name: 'لوح شمسي Shingled Cell 400W', desc: 'لوح يعتمد على تقنية الخلايا المتداخلة لتقليل المساحات الميتة وزيادة الكثافة المترية.', features: ['مظهر أسود جمالي فاخر للمباني الحديثة', 'أداء متفوق عند حدوث ظلال جزئية', 'روابط خلايا مرنة تقلل مخاطر التصدع'] },
        { id: 'p7', name: 'لوح شمسي Monocrystalline 670W', desc: 'من أقوى الألواح التجارية المتاحة لتوفير أقصى طاقة ممكنة من أقل مساحة أسطح.', features: ['تقنية رقاقات السيليكون الكبيرة', 'تقليل تكاليف الهياكل والكابلات للنظام', 'كفاءة استقرار طاقة فائقة الاستدامة'] },
        { id: 'p8', name: 'لوح شمسي مدمج للمنازل 200W', desc: 'لوح ذو حجم مثالي للتطبيقات السكنية البسيطة وأنظمة الإضاءة المستقلة.', features: ['سهولة الدمج مع النظم القائمة', 'إطار ألومنيوم قوي ومقاوم للتآكل', 'أداء مستقر على مدار فصول السنة'] },
        { id: 'p9', name: 'لوح شمسي ذكي Smart Panel 420W', desc: 'لوح مزود بمحسنات أداء ذكية مدمجة لمراقبة إنتاجية كل لوح على حدة وتتبع الأعطال.', features: ['مراقبة ذكية عبر تطبيق الهاتف', 'أمان فوري يوقف التيار عند الطوارئ', 'تحسين الإنتاجية الشاملة للمصفوفة'] },
        { id: 'p10', name: 'لوح شمسي زجاجي شفاف BIPV', desc: 'لوح شمسي مدمج في زجاج المباني والنوافذ يجمع بين التصميم المعماري وتوليد الكهرباء.', features: ['بديل ذكي لزجاج الواجهات التقليدي', 'عزل حراري وصوتي ممتاز للمبنى', 'نفاذية ضوء مدروسة مع توليد مستمر'] }
    ],
    inverters: [
        { id: 'i1', name: 'إنفرتر هجين Hybrid 5KW', desc: 'محول ذكي يدمج بين الطاقة الشمسية، البطاريات، وشبكة الكهرباء العامة بتزامن تلقائي.', features: ['شاشة عرض رقمية لمراقبة الاستهلاك', 'تحويل فوري بدون انقطاع عند الطوارئ', 'متوافق مع بطاريات الليثيوم والجل'] },
        { id: 'i2', name: 'إنفرتر هجين Hybrid 10KW', desc: 'إنفرتر ثلاثي الأوجه عالي القدرة لإدارة الأحمال المنزلية والتجارية الكبيرة بكفاءة استثنائية.', features: ['إدارة ذكية لتوزيع الأحمال وتوفير الفاتورة', 'إمكانية الربط المتوازي لزيادة القدرة', 'حماية متكاملة من الارتفاع المفاجئ للجهد'] },
        { id: 'i3', name: 'إنفرتر منفصل Off-Grid 3KW', desc: 'إنفرتر نقي الموجة مصمم للمناطق النائية التي لا تصلها شبكة الكهرباء العامة.', features: ['موجة جيبية نقية لحماية الأجهزة الحساسة', 'شاحن شمسي مدمج بتقنية MPPT', 'تحمل عالي جداً لتيارات البدء للمحركات'] },
        { id: 'i4', name: 'إنفرتر منفصل Off-Grid 7KW', desc: 'محول طاقة قوي للأحمال الثقيلة في المزارع والاستراحات المنفصلة تماماً عن الشبكة.', features: ['نظام تبريد ذكي فائق الهدوء', 'كفاءة تحويل طاقة تتجاوز 93%', 'مراقبة عن بعد عبر الواي فاي'] },
        { id: 'i5', name: 'إنفرتر متصل On-Grid 20KW', desc: 'إنفرتر مخصص لضخ الطاقة مباشرة إلى شبكة الكهرباء وتقليل فاتورة المنشآت الصناعية.', features: ['كفاءة تتبع MPPT مزدوجة فائقة الدقة', 'هيكل متين مقاوم للغبار والمياه IP65', 'تصدير آمن وفوري للطاقة الزائدة'] },
        { id: 'i6', name: 'مايكرو إنفرتر Microinverter 1200W', desc: 'إنفرتر صغير يثبت خلف الألواح مباشرة لتحويل التيار لكل لوح بشكل مستقل تماماً.', features: ['إلغاء تأثير الظلال على بقية المصفوفة', 'أمان كامل بتيار مستمر منخفض الجهد', 'مراقبة تفصيلية لأداء كل لوح على حدة'] },
        { id: 'i7', name: 'إنفرتر صناعي ثلاثي الأوجه 50KW', desc: 'محول طاقة ضخم مصمم لتشغيل خطوط الإنتاج والمصانع مباشرة بالاعتماد على الشمس.', features: ['نظام حماية متطور ضد التماس والقصر', 'تحمل تشغيل شاق مستمر 24 ساعة', 'واجهات اتصال متعددة لإدارة المنشأة'] },
        { id: 'i8', name: 'إنفرتر هجين ذكي متطور 8KW', desc: 'نظام إدارة طاقة متكامل يدعم الإدخال الذكي من المولدات الاحتياطية والطاقة الشمسية.', features: ['برمجة أوقات الشحن والتفريغ بدقة', 'تحديثات برمجية تلقائية عبر السحابة', 'تصميم عصري موفر للمساحة'] },
        { id: 'i9', name: 'إنفرتر منزلي اقتصادي 1.5KW', desc: 'حل مدمج واقتصادي لتشغيل الإضاءة، الشاشات، والأجهزة الأساسية الصغيرة بسلاسة.', features: ['حجم صغير وسهل التعليق والتركيب', 'استهلاك ذاتي منخفض جداً للطاقة', 'سعر اقتصادي في متناول الجميع'] },
        { id: 'i10', name: 'إنفرتر عالي التردد High-Frequency 3.5KW', desc: 'إنفرتر خفيف الوزن يعتمد على تكنولوجيا الترددات العالية لتوفير طاقة مستقرة وسريعة.', features: ['وزن خفيف يسهل النقل والتركيب', 'استجابة سريعة جداً لتغير الأحمال', 'شاشة تتبع ذكية للمؤشرات الحيوية'] }
    ],
    batteries: [
        { id: 'b1', name: 'بطارية ليثيوم LiFePO4 48V 100Ah', desc: 'بطارية فوسفات الحديد والليثيوم المتطورة ذات العمر الافتراضي الطويل والأمان الفائق.', features: ['تتجاوز 6000 دورة شحن وتفريغ', 'نظام إدارة بطارية ذكي BMS مدمج', 'عمق تفريغ يصل إلى 95% دون ضرر'] },
        { id: 'b2', name: 'بطارية ليثيوم تثبت على الحائط 10KWh', desc: 'جدار طاقة منزلي أنيق ومدمج يوفر سعة تخزين ضخمة لضمان استمرار تشغيل المنزل بالكامل.', features: ['تصميم حائطي فاخر وموفر للمساحة', 'مؤشر LED لمستوى الشحن بدقة', 'إمكانية التوصيل المتوازي لزيادة السعة'] },
        { id: 'b3', name: 'بطارية جل ذات دورة عميقة Deep Cycle Gel 200Ah', desc: 'بطارية حمضية محكمة الإغلاق تعتمد على تقنية الجل لتوفير أداء مستقر وتفريغ عميق.', features: ['خالية تماماً من الصيانة ولا تسريب للغازات', 'أداء ممتاز في درجات الحرارة المرتفعة', 'معدل تفريغ ذاتي منخفض للغاية'] },
        { id: 'b4', name: 'بطارية جل احترافية Gel 150Ah', desc: 'بطارية مثالية لأنظمة الإنارة المنزلية وأنظمة الطوارئ المعتمدة على الطاقة البديلة.', features: ['عمر خدمة طويل في وضع الشحن العائم', 'صمامات أمان ضد الضغط الداخلي', 'ألواح رصاص داخلية سميكة وشديدة التحمل'] },
        { id: 'b5', name: 'بطارية كربون الرصاص Lead-Carbon 200Ah', desc: 'تقنية مدمجة تجمع بين مزايا الرصاص والكربون لتسريع عملية الشحن وإطالة عمر البطارية.', features: ['شحن أسرع بكثير من بطاريات الجل العادية', 'أداء متفوق في حالات الشحن الجزئي', 'عمر افتراضي مضاعف مقارنة بالجيل القديم'] },
        { id: 'b6', name: 'وحدة بطاريات ليثيوم قابلة للتوسيع 2.4KWh', desc: 'بطارية بتصميم الرفوف (Rack-mount) تتيح لك البدء بسعة صغيرة وزيادتها مستقبلاً بحرية.', features: ['توافق تام مع معظم أنواع الإنفرترات الهجينة', 'سهولة التركيب بأسلوب التوصيل المباشر', 'أمان حراري وكيميائي فائق الاعتمادية'] },
        { id: 'b7', name: 'بطارية أنبوبية Tubular Battery 220Ah', desc: 'بطارية ذات تصميم أنبوبي مخصص للتحمل الشاق وتوفير تيارات مستمرة لفترات طويلة.', features: ['بنية ضخمة ومقاومة ميكانيكية عالية', 'تتحمل الانقطاعات المتكررة والطويلة للكهرباء', 'إنتاجية طاقة اعتمادية في أصعب الظروف'] },
        { id: 'b8', name: 'بطارية جل مدمجة 100Ah', desc: 'بطارية جل ذات حجم مناسب جداً للأنظمة الصغيرة، الكاميرات الأمنية، والاتصالات.', features: ['حجم مدمج يسهل وضعه في الخزائن التقنية', 'أداء مستقر وموثوق عبر سنوات الاستخدام', 'مقاومة داخلية منخفضة لرفع كفاءة الشحن'] },
        { id: 'b9', name: 'نظام تخزين طاقة حاوي كبيير للشركات', desc: 'نظام تخزين طاقة ضخم داخل حاوية مخصص للمصانع والشبكات المستقلة لإدارة ذروة الاستهلاك.', features: ['نظام تبريد وتكييف داخلي مدمج وخاص', 'إدارة ومراقبة كاملة على مستوى الخلية', 'قدرات تفريغ هائلة لتشغيل معدات ثقيلة'] },
        { id: 'b10', name: 'بطارية ليثيوم محمولة عالية السرعة 50Ah', desc: 'وحدة طاقة ليثيوم خفيفة مخصصة للرحلات، التخييم، وتشغيل الأجهزة المحمولة في أي مكان.', features: ['مخارج متعددة تشمل USB و DC و AC', 'وزن خفيف مع مقبض حمل مريح لليد', 'شحن سريع من لوح شمسي صغير متنقل'] }
    ],
    accessories: [
        { id: 'a1', name: 'منظم شحن ذكي MPPT 60A', desc: 'منظم شحن متطور يقوم بتتبع نقطة الطاقة القصوى لرفع كفاءة شحن البطاريات من الألواح.', features: ['زيادة كفاءة الشحن بنسبة تصل إلى 30%', 'التعرف التلقائي على جهد نظام البطارية', 'شاشة LCD لعرض كافة تفاصيل التيار الحالي'] },
        { id: 'a2', name: 'منظم شحن اقتصادي PWM 30A', desc: 'منظم شحن اعتمادي واقتصادي للمنظومات الصغيرة لحماية البطاريات من الشحن الزائد.', features: ['حماية كاملة من القصر والقطبية المعكوسة', 'مخارج USB مدمجة لشحن الهواتف مباشرة', 'تكلفة منخفضة جداً ومناسب للمبتدئين'] },
        { id: 'a3', name: 'هياكل تثبيت ألومنيوم للأسطح المستوية', desc: 'قواعد ومثبتات مصنوعة من الألومنيوم عالي الجودة المقاوم للصدأ لتثبيت الألواح بزوايا مدروسة.', features: ['مقاومة عالية للرياح والأمطار وظروف المناخ', 'زوايا ميلان قابلة للتعديل للحصول على أعلى طاقة', 'خفيفة الوزن ولا تشكل عبئاً على الأسطح'] },
        { id: 'a4', name: 'هياكل تثبيت مجلفنة للأسطح المائلة', desc: 'مجموعات تثبيت متينة من الحديد المجلفن على الساخن مخصصة للأسطح الهنقر أو القرميد.', features: ['تثبيت محكم يمنع أي اهتزاز للألواح', 'عزل تام لمنع تسرب مياه الأمطار عبر الثقوب', 'عمر افتراضي طويل جداً يطابق عمر الألواح'] },
        { id: 'a5', name: 'كابلات طاقة شمسية DC مخصصة 6mm', desc: 'كابلات نحاسية مرنة مطلية بالقصدير ومعزولة بطبقة مزدوجة لتحمل أشعة الشمس المباشرة.', features: ['مقاومة فائقة للأشعة فوق البنفسجية والرطوبة', 'فقد ضئيل جداً للجهد عبر المسافات الطويلة', 'تحمل درجات حرارة تشغيل تصل إلى 90 درجة'] },
        { id: 'a6', name: 'وصلات ألواح شمسية مقاومة للمياه MC4', desc: 'موصلات احترافية ومحكمة لربط الألواح الشمسية ببعضها على التوالي أو التوازي بأمان.', features: ['معيار عزل ومقاومة مياه غبار فائق IP67', 'قفل أمان يمنع الانفصال العرضي للكابلات', 'سهلة التوصيل والفصل الفني السريع'] },
        { id: 'a7', name: 'صندوق تجميع وحماية الكابلات Combiner Box', desc: 'صندوق حماية مركزي يجمع خطوط الألواح ويحتوي على فيوزات وقواطع ومانعات صواعق.', features: ['حماية متكاملة للنظام من الصواعق والتماس', 'سهولة عزل مصفوفة الألواح أثناء الصيانة', 'باب محكم الإغلاق ومقاوم لجميع العوامل الجوية'] },
        { id: 'a8', name: 'مانع صواعق وتفريغ شحنات للتيار المستمر', desc: 'جهاز حماية فني حساس يقوم بتسريب الارتفاع المفاجئ في الجهد الناتج عن الصواعق إلى الأرض فورا.', features: ['سرعة استجابة فائقة النانو ثانية', 'مؤشر بصري يوضح حالة سلامة الجهاز', 'يحمي الإنفرتر والأجهزة الداخلية من الاحتراق'] },
        { id: 'a9', name: 'قاطع تيار مستمر DC Circuit Breaker 63A', desc: 'قاطع مغناطيسي حراري مخصص لفصل وتوصيل تيارات الألواح والبطاريات بأمان تام.', features: ['إخماد فعال للقوس الكهربائي المستمر', 'حماية دقيقة ضد زيادة التيار وحالات التماس', 'عمر ميكانيكي طويل يتحمل آلاف العمليات'] },
        { id: 'a10', name: 'كابلات تأريض وتأريض وقضيب نحاسي للنظام', desc: 'مجموعة متكاملة لتأريض هياكل الألواح والإنفرتر لضمان سلامة الأفراد والمعدات.', features: ['قضيب نحاسي نقي لضمان مقاومة أرضية منخفضة', 'مواصفات قياسية لمنع الصعق الكهربائي بالكامل', 'ملحقات تثبيت وربط كابلات التأريض بإحكام'] }
    ]
};

let previousState = { view: 'hero', section: null };

window.addEventListener('DOMContentLoaded', () => {
    initApp();
    setupBackButton();
});

function initApp() {
    document.getElementById('start-btn').addEventListener('click', () => {
        navigateTo('main');
    });

    document.querySelectorAll('.nav-link-btn').forEach(link => {
        link.addEventListener('click', (e) => {
            const view = e.target.getAttribute('data-target');
            if (view === 'hero') {
                navigateTo('hero');
            } else if (view === 'about') {
                showTab('about');
            } else if (view === 'support') {
                showTab('support');
            } else if (view === 'sections') {
                showTab('sections');
            }
        });
    });

    document.querySelectorAll('.section-card-btn').forEach(card => {
        card.addEventListener('click', (e) => {
            const sectionKey = e.currentTarget.getAttribute('data-section');
            openSectionProducts(sectionKey);
        });
    });

    document.getElementById('close-modal').addEventListener('click', closeModal);
}

function navigateTo(targetView) {
    const loadingScreen = document.getElementById('loading-screen');
    const heroView = document.getElementById('hero-view');
    const mainView = document.getElementById('main-view');

    loadingScreen.classList.add('active');

    setTimeout(() => {
        if (targetView === 'main') {
            heroView.classList.remove('active');
            mainView.classList.add('active');
            showTab('sections');
            previousState = { view: 'main', section: null };
            window.history.pushState({ view: 'main' }, '', '#main');
        } else {
            mainView.classList.remove('active');
            heroView.classList.add('active');
            previousState = { view: 'hero', section: null };
            window.history.pushState({ view: 'hero' }, '', '#');
        }
        loadingScreen.classList.remove('active');
    }, 1200);
}

function showTab(tabId) {
    document.querySelectorAll('.tab-content-view').forEach(tab => {
        tab.classList.remove('active');
    });
    document.getElementById(`${tabId}-tab`).classList.add('active');
    
    document.getElementById('products-display-container').classList.remove('active');
    document.getElementById('categories-grid-container').classList.add('active');
    
    if (previousState.view === 'main') {
        previousState.section = null;
    }
}

function openSectionProducts(sectionKey) {
    const loadingScreen = document.getElementById('loading-screen');
    loadingScreen.classList.add('active');

    setTimeout(() => {
        const gridContainer = document.getElementById('categories-grid-container');
        const productsContainer = document.getElementById('products-display-container');
        const productsGrid = document.getElementById('products-list-grid');
        const sectionTitle = document.getElementById('current-section-title');

        gridContainer.classList.remove('active');
        productsContainer.classList.add('active');

        const sectionNames = { panels: 'نظم وألواح الطاقة الشمسية', inverters: 'إنفرترات ومحولات الطاقة', batteries: 'بطاريات التخزين المتطورة', accessories: 'الملحقات الفنية وكابلات الحماية' };
        sectionTitle.textContent = sectionNames[sectionKey] || 'المنتجات والخدمات';

        productsGrid.innerHTML = '';

        if (productsData[sectionKey]) {
            productsData[sectionKey].forEach(prod => {
                const card = document.createElement('div');
                card.className = 'product-item-card';
                card.innerHTML = `<h3>${prod.name}</h3><p>${prod.desc.substring(0, 75)}...</p><button class='view-details-btn'>عرض التفاصيل والمميزات</button>`;
                card.querySelector('.view-details-btn').addEventListener('click', () => openProductDetails(prod));
                productsGrid.appendChild(card);
            });
        }

        previousState.section = sectionKey;
        window.history.pushState({ view: 'main', section: sectionKey }, '', `#main-${sectionKey}`);
        loadingScreen.classList.remove('active');
    }, 800);
}

function openProductDetails(product) {
    const modal = document.getElementById('product-details-modal');
    document.getElementById('modal-product-name').textContent = product.name;
    document.getElementById('modal-product-desc').textContent = product.desc;

    const featuresList = document.getElementById('modal-product-features');
    featuresList.innerHTML = '';
    product.features.forEach(feat => {
        const li = document.createElement('li');
        li.textContent = feat;
        featuresList.appendChild(li);
    });

    const whatsappBtn = document.getElementById('modal-whatsapp-order-btn');
    const encodedMessage = encodeURIComponent(`مرحباً، أود الاستفسار عن منتج: ${product.name} ومعرفة تفاصيل الطلب.`);
    whatsappBtn.href = `https://wa.me/249900000000?text=${encodedMessage}`;

    modal.classList.add('active');
}

function closeModal() {
    document.getElementById('product-details-modal').classList.remove('active');
}

function setupBackButton() {
    window.addEventListener('popstate', (event) => {
        const loadingScreen = document.getElementById('loading-screen');
        closeModal();

        if (event.state && event.state.view === 'main') {
            if (event.state.section) {
                loadingScreen.classList.add('active');
                setTimeout(() => {
                    openSectionProducts(event.state.section);
                    loadingScreen.classList.remove('active');
                }, 600);
            } else {
                loadingScreen.classList.add('active');
                setTimeout(() => {
                    document.getElementById('hero-view').classList.remove('active');
                    document.getElementById('main-view').classList.add('active');
                    showTab('sections');
                    loadingScreen.classList.remove('active');
                }, 600);
            }
        } else {
            loadingScreen.classList.add('active');
            setTimeout(() => {
                document.getElementById('main-view').classList.remove('active');
                document.getElementById('hero-view').classList.add('active');
                previousState = { view: 'hero', section: null };
                loadingScreen.classList.remove('active');
            }, 600);
        }
    });
}