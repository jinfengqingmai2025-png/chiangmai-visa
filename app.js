/**
 * 清迈签证通 - Main Application
 * Chiang Mai Visa Link
 */

// ===================================
// Internationalization Data
// ===================================
const i18n = {
    zh: {
        // Navigation
        brandName: '清迈签证通',
        entryHelper: '入境直通车',

        // Hero
        heroTitle: '您的清迈签证官方指南',
        heroSubtitle: '消除信息不对称，提供基于泰国移民局官方标准的签证指引',

        // Cards Section
        selectIdentity: '选择您的身份',

        // Guardian Card
        guardianTitle: '我是陪读家长',
        guardianDesc: '重点解析 50 万泰铢存款要求',
        guardianBadge: '฿500,000 存款',
        guardianDetailTitle: '陪读家长签证 (Guardian Visa)',
        guardianCoreDoc: '子女学校证明 + 亲属关系公证',
        guardianDoc1: '护照（有效期 6 个月以上）',
        guardianDoc2: '护照信息页 + 签证页 + 入境章',
        guardianDoc3: '泰国银行存款证明',
        guardianDoc4: '子女学校在读证明',
        guardianDoc5: '亲属关系公证书（双认证）',
        guardianDoc6: '子女护照 + 学生签证',
        guardianDoc7: '4x6 cm 白底照片 2 张',

        // Retiree Card
        retireeTitle: '我是退休人士',
        retireeDesc: '重点解析 80 万存款与退休金',
        retireeBadge: '฿800,000 存款',
        retireeDetailTitle: '退休签证 (Retirement Visa / O-A)',
        altRequirement: '或月收入',
        month: '月',
        ageReq: '年龄要求',
        fiftyPlus: '50 周岁以上',
        threeMonths: '至少 3 个月',
        retireeDoc1: '护照（有效期 18 个月以上）',
        retireeDoc2: '护照信息页 + 所有签证页',
        retireeDoc3: '泰国银行存款证明 + 存折更新页',
        retireeDoc4: '无犯罪记录证明（双认证）',
        retireeDoc5: '健康证明（指定医院）',
        retireeDoc6: '医疗保险证明',
        retireeDoc7: '4x6 cm 白底照片 2 张',

        // Student Card
        studentTitle: '我是学生',
        studentDesc: '解析教育部批文与出勤要求',
        studentBadge: 'ED 签证',
        studentDetailTitle: '学生签证 (ED Visa)',
        studentCoreDoc: '教育部批文 (Approval Letter)',
        attendanceReq: '出勤要求',
        attendanceRate: '≥ 80% 出勤率',
        schoolReq: '学校资质',
        moeApproved: '教育部认可机构',
        studentDoc1: '护照（有效期 6 个月以上）',
        studentDoc2: '护照信息页 + 签证页',
        studentDoc3: '学校录取通知书',
        studentDoc4: '教育部批文',
        studentDoc5: '学校出勤记录',
        studentDoc6: '4x6 cm 白底照片 2 张',

        // Elite Card
        eliteTitle: '我是精英签',
        eliteDesc: '解析 VIP 特权与官方价格',
        eliteBadge: 'VIP 长居',
        eliteDetailTitle: '泰国精英签证 (Thailand Elite Visa)',
        vipPrivileges: 'VIP 特权',
        validityPeriod: '有效期',
        fiveToTwenty: '5-20 年',
        entryType: '入境类型',
        multipleEntry: '无限次出入境',
        stayPeriod: '每次停留',
        oneYearStay: '最长 1 年',
        specialService: '专属服务',
        vipService: '机场接送 + 快速通关',
        officialPrice: '官方价格',
        fiveYear: '5 年',
        twentyYear: '20 年',
        eliteFeeNote: '* 价格为官方公布价格，可能随政策调整',
        eliteReq1: '年满 20 周岁',
        eliteReq2: '无泰国犯罪记录',
        eliteReq3: '无泰国签证禁令',
        eliteReq4: '持有效护照',
        eliteServicePrompt: '想了解更多精英签详情？',
        bookConsultation: '👉 点击预约咨询',

        // Tourist Card
        touristTitle: '我是游客',
        touristDesc: '落地签 (VOA) 转长签风险警示',
        touristBadge: '⚠️ 需注意',
        touristDetailTitle: '游客 / 落地签 (Tourist / VOA)',
        riskWarning: '风险警示',
        voaWarning1: '⚠️ 落地签 (VOA) 不可直接转长期签证！',
        voaWarning2: '很多人误以为可以落地签入境后直接在泰国境内申请长期签证，这是错误的。',
        voaWarning3: '正确流程：需要先出境（如去老挝、马来西亚），在中国大使馆申请正确的签证类型后再入境。',
        voaInfo: '落地签信息',
        fifteenDays: '15 天（可延期 15 天）',
        voaFee: '落地签费用',
        touristVisaInfo: '旅游签信息',
        sixtyDays: '60 天（可延期 30 天）',
        applyLocation: '申请地点',
        thaiEmbassy: '泰国驻华大使馆',
        touristServicePrompt: '需要帮助规划您的签证路径？',

        // Common Detail
        officialRequirements: '官方硬门槛',
        depositAmount: '资金要求',
        freezePeriod: '冻结期',
        twoMonths: '至少 2 个月',
        coreDoc: '核心文件',
        requiredDocs: '必备材料清单',
        original: '原件',
        copy: '复印件',
        govFees: '政府规费',
        extensionFee: '延期费用',
        feeNote: '* 以上为移民局官方收据价格',
        disclaimer: '⚠️ 基于当前移民局法规，仅供参考。具体要求请以移民局现场为准。',
        servicePrompt: '资金未达标？文件不全？不想早起排队？',
        bookService: '👉 点击预约合规服务商',

        // Entry Helper Modal
        entryHelperTitle: '入境直通车',
        officialChannel: '🔗 官方直连',
        officialNote: '👆 唯一官方渠道 | The Only Official Channel',
        fieldTranslation: '📝 填写对照助手',
        fieldTranslationDesc: '电子签/入境卡常见字段中英对照',
        englishField: 'English Field',
        chineseMeaning: '中文释义',
        fieldGivenName: '名',
        fieldSurname: '姓',
        fieldNationality: '国籍',
        fieldOccupation: '职业',
        fieldPortOfArrival: '入境口岸',
        fieldFlightNumber: '航班号',
        fieldPurpose: '访问目的',
        fieldResidence: '居住国',
        fieldThaiAddress: '在泰地址',
        fieldDuration: '停留时长',
        fieldDOB: '出生日期',
        fieldPassportNo: '护照号码',

        // Service Form
        serviceFormTitle: '预约合规服务商',
        formName: '称呼 *',
        formContact: '联系方式 *',
        formVisaType: '意向签证类型',
        selectPlease: '请选择',
        otherType: '其他',
        formIssue: '具体困难 *',
        submitForm: '提交需求',
        successTitle: '提交成功！',
        successMessage: '我们将尽快与您联系',

        // Footer
        footerDisclaimer: '本站信息基于泰国移民局官方法规整理，仅供参考。实际办理请以移民局现场要求为准。',
        footerFree: '本工具完全免费',
        footerNoService: '不提供任何代办服务',
        footerNoLiability: '不对使用后果承担任何责任',
        footerNonOfficial: '非官方机构 | 与泰国政府无关联 | 信息仅供参考',
        footerDisclaimerLink: '免责声明',

        // Disclaimer Banner
        bannerImportant: '重要提示：',
        bannerText: '本工具完全免费，仅供信息参考 | 不提供代办服务 | 不对使用后果承担责任',
        bannerLink: '查看完整免责声明',

        // Card Reference Note
        cardRefNote: '* 信息仅供参考，实际以移民局为准',

        // First Visit Modal
        modalTitle: '使用前必读',
        modalSubtitle: '本工具完全免费，请仔细阅读：',
        modalItem1: '✓ 本工具仅提供信息参考，不提供任何代办服务',
        modalItem2: '✓ 不对使用本工具后产生的任何后果承担责任',
        modalItem3: '✓ 签证结果由泰国移民局决定，与本工具无关',
        modalItem4: '✓ 如需专业服务，请自行联系持牌中介机构',
        modalItem5: '✓ 本工具与泰国政府无任何官方关联',
        modalFraudWarning: '🚨 如有任何人以本网站名义收费，均为诈骗行为！',
        modalFullDisclaimer: '查看完整免责声明 →',
        modalCheckbox: '我已阅读并理解以上声明',
        modalAccept: '同意并继续'
    },
    en: {
        // Navigation
        brandName: 'Chiang Mai Visa Link',
        entryHelper: 'Entry Helper',

        // Hero
        heroTitle: 'Your Official Chiang Mai Visa Guide',
        heroSubtitle: 'Eliminating information asymmetry with guidance based on Thai Immigration Bureau official standards',

        // Cards Section
        selectIdentity: 'Select Your Status',

        // Guardian Card
        guardianTitle: "I'm a Guardian",
        guardianDesc: 'Key focus: ฿500,000 deposit requirement',
        guardianBadge: '฿500,000 Deposit',
        guardianDetailTitle: 'Guardian Visa',
        guardianCoreDoc: "Child's school certificate + Relationship notarization",
        guardianDoc1: 'Passport (valid for 6+ months)',
        guardianDoc2: 'Passport info page + Visa page + Entry stamp copies',
        guardianDoc3: 'Thai bank deposit certificate',
        guardianDoc4: "Child's school enrollment certificate",
        guardianDoc5: 'Relationship notarization (dual certified)',
        guardianDoc6: "Child's passport + Student visa copies",
        guardianDoc7: '4x6 cm white background photos x2',

        // Retiree Card
        retireeTitle: "I'm a Retiree",
        retireeDesc: 'Key focus: ฿800,000 deposit & pension',
        retireeBadge: '฿800,000 Deposit',
        retireeDetailTitle: 'Retirement Visa (O-A)',
        altRequirement: 'Or monthly income',
        month: 'month',
        ageReq: 'Age requirement',
        fiftyPlus: '50 years or older',
        threeMonths: 'At least 3 months',
        retireeDoc1: 'Passport (valid for 18+ months)',
        retireeDoc2: 'Passport info page + All visa pages copies',
        retireeDoc3: 'Thai bank deposit certificate + Updated bankbook',
        retireeDoc4: 'Criminal background check (dual certified)',
        retireeDoc5: 'Health certificate (designated hospital)',
        retireeDoc6: 'Medical insurance certificate',
        retireeDoc7: '4x6 cm white background photos x2',

        // Student Card
        studentTitle: "I'm a Student",
        studentDesc: 'Key focus: MOE approval & attendance',
        studentBadge: 'ED Visa',
        studentDetailTitle: 'Student Visa (ED Visa)',
        studentCoreDoc: 'MOE Approval Letter',
        attendanceReq: 'Attendance requirement',
        attendanceRate: '≥ 80% attendance rate',
        schoolReq: 'School qualification',
        moeApproved: 'MOE-approved institution',
        studentDoc1: 'Passport (valid for 6+ months)',
        studentDoc2: 'Passport info page + Visa page copies',
        studentDoc3: 'School admission letter',
        studentDoc4: 'MOE approval letter',
        studentDoc5: 'School attendance record',
        studentDoc6: '4x6 cm white background photos x2',

        // Elite Card
        eliteTitle: "I'm Elite Visa",
        eliteDesc: 'VIP privileges & official pricing',
        eliteBadge: 'VIP Residence',
        eliteDetailTitle: 'Thailand Elite Visa',
        vipPrivileges: 'VIP Privileges',
        validityPeriod: 'Validity',
        fiveToTwenty: '5-20 years',
        entryType: 'Entry type',
        multipleEntry: 'Unlimited entries',
        stayPeriod: 'Stay per entry',
        oneYearStay: 'Up to 1 year',
        specialService: 'Special services',
        vipService: 'Airport transfer + Fast track',
        officialPrice: 'Official Pricing',
        fiveYear: '5 years',
        twentyYear: '20 years',
        eliteFeeNote: '* Official prices, subject to policy changes',
        eliteReq1: 'At least 20 years old',
        eliteReq2: 'No Thai criminal record',
        eliteReq3: 'No Thai visa ban',
        eliteReq4: 'Valid passport',
        eliteServicePrompt: 'Want to learn more about Elite Visa?',
        bookConsultation: '👉 Book a Consultation',

        // Tourist Card
        touristTitle: "I'm a Tourist",
        touristDesc: 'VOA to long-stay visa risk warning',
        touristBadge: '⚠️ Caution',
        touristDetailTitle: 'Tourist / Visa on Arrival (VOA)',
        riskWarning: 'Risk Warning',
        voaWarning1: '⚠️ VOA cannot be directly converted to long-term visa!',
        voaWarning2: 'Many people mistakenly believe they can apply for a long-term visa inside Thailand after VOA entry. This is incorrect.',
        voaWarning3: 'Correct process: You must exit Thailand first (e.g., to Laos, Malaysia), apply for the correct visa type at a Thai Embassy, then re-enter.',
        voaInfo: 'VOA Information',
        fifteenDays: '15 days (extendable by 15 days)',
        voaFee: 'VOA fee',
        touristVisaInfo: 'Tourist Visa Information',
        sixtyDays: '60 days (extendable by 30 days)',
        applyLocation: 'Application location',
        thaiEmbassy: 'Thai Embassy in your country',
        touristServicePrompt: 'Need help planning your visa path?',

        // Common Detail
        officialRequirements: 'Official Requirements',
        depositAmount: 'Deposit required',
        freezePeriod: 'Freeze period',
        twoMonths: 'At least 2 months',
        coreDoc: 'Core documents',
        requiredDocs: 'Required Documents',
        original: 'Original',
        copy: 'Copy',
        govFees: 'Government Fees',
        extensionFee: 'Extension fee',
        feeNote: '* Official Immigration Bureau receipt prices',
        disclaimer: '⚠️ Based on current Immigration Bureau regulations. For reference only. Please verify with the Immigration office.',
        servicePrompt: "Funds not enough? Missing documents? Don't want to queue early?",
        bookService: '👉 Book a Compliant Service Provider',

        // Entry Helper Modal
        entryHelperTitle: 'Entry Helper',
        officialChannel: '🔗 Official Link',
        officialNote: '👆 The Only Official Channel',
        fieldTranslation: '📝 Form Field Guide',
        fieldTranslationDesc: 'Common e-Visa / Arrival Card fields translation',
        englishField: 'English Field',
        chineseMeaning: 'Chinese Meaning',
        fieldGivenName: 'First Name',
        fieldSurname: 'Last Name',
        fieldNationality: 'Nationality',
        fieldOccupation: 'Occupation',
        fieldPortOfArrival: 'Port of Arrival',
        fieldFlightNumber: 'Flight Number',
        fieldPurpose: 'Purpose of Visit',
        fieldResidence: 'Country of Residence',
        fieldThaiAddress: 'Address in Thailand',
        fieldDuration: 'Duration of Stay',
        fieldDOB: 'Date of Birth',
        fieldPassportNo: 'Passport Number',

        // Service Form
        serviceFormTitle: 'Book a Service Provider',
        formName: 'Name *',
        formContact: 'Contact *',
        formVisaType: 'Intended Visa Type',
        selectPlease: 'Please select',
        otherType: 'Other',
        formIssue: 'Specific Issue *',
        submitForm: 'Submit Request',
        successTitle: 'Submitted Successfully!',
        successMessage: 'We will contact you soon',

        // Footer
        footerDisclaimer: 'Information on this site is compiled based on Thai Immigration Bureau official regulations. For reference only. Please verify actual requirements with the Immigration office.',
        footerFree: 'This tool is completely FREE',
        footerNoService: 'No agency services provided',
        footerNoLiability: 'Not responsible for any outcomes',
        footerNonOfficial: 'Non-official | Not affiliated with Thai government | For reference only',
        footerDisclaimerLink: 'Disclaimer',

        // Disclaimer Banner
        bannerImportant: 'Important:',
        bannerText: 'This tool is FREE, for reference only | No agency services | Not liable for outcomes',
        bannerLink: 'View Full Disclaimer',

        // Card Reference Note
        cardRefNote: '* For reference only, verify with Immigration',

        // First Visit Modal
        modalTitle: 'Please Read Before Use',
        modalSubtitle: 'This tool is completely FREE. Please read carefully:',
        modalItem1: '✓ This tool provides information only, no agency services',
        modalItem2: '✓ Not responsible for any outcomes from using this tool',
        modalItem3: '✓ Visa decisions are made by Thai Immigration, not this tool',
        modalItem4: '✓ For professional services, contact licensed agencies',
        modalItem5: '✓ This tool has no official affiliation with Thai government',
        modalFraudWarning: '🚨 If anyone charges fees in this website\'s name, it\'s a SCAM!',
        modalFullDisclaimer: 'View Full Disclaimer →',
        modalCheckbox: 'I have read and understand the above',
        modalAccept: 'Agree & Continue'
    }
};

// ===================================
// Application State
// ===================================
let currentLang = 'zh';

// ===================================
// DOM Elements
// ===================================
const elements = {
    langButtons: document.querySelectorAll('.lang-btn'),
    entryHelperBtn: document.getElementById('entryHelperBtn'),
    entryHelperModal: document.getElementById('entryHelperModal'),
    closeEntryHelper: document.getElementById('closeEntryHelper'),
    detailOverlay: document.getElementById('detailOverlay'),
    detailPanel: document.getElementById('detailPanel'),
    closeDetail: document.getElementById('closeDetail'),
    visaCards: document.querySelectorAll('.visa-card'),
    detailContents: document.querySelectorAll('.detail-content'),
    serviceButtons: document.querySelectorAll('.service-btn'),
    serviceFormModal: document.getElementById('serviceFormModal'),
    closeServiceForm: document.getElementById('closeServiceForm'),
    serviceForm: document.getElementById('serviceForm'),
    formSuccess: document.getElementById('formSuccess')
};

// ===================================
// Language Switching
// ===================================
function setLanguage(lang) {
    currentLang = lang;

    // Update active button
    elements.langButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    // Update HTML lang attribute
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';

    // Update all translatable elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (i18n[lang][key]) {
            el.textContent = i18n[lang][key];
        }
    });

    // Update placeholders
    const nameInput = document.getElementById('name');
    const contactInput = document.getElementById('contact');
    const issueInput = document.getElementById('issue');

    if (nameInput) {
        nameInput.placeholder = lang === 'zh' ? '请输入您的称呼' : 'Enter your name';
    }
    if (contactInput) {
        contactInput.placeholder = lang === 'zh' ? '微信号 / 手机号' : 'WeChat ID / Phone number';
    }
    if (issueInput) {
        issueInput.placeholder = lang === 'zh'
            ? '请描述您遇到的问题，如：资金不足、文件不全、时间紧迫等'
            : 'Describe your issue, e.g.: insufficient funds, missing documents, time constraints, etc.';
    }

    // Save preference
    localStorage.setItem('preferredLang', lang);
}

// ===================================
// Modal Controllers
// ===================================
function openModal(modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

function openDetailPanel(visaType) {
    // Hide all detail contents
    elements.detailContents.forEach(content => {
        content.classList.remove('active');
    });

    // Show selected detail
    const targetDetail = document.querySelector(`[data-detail="${visaType}"]`);
    if (targetDetail) {
        targetDetail.classList.add('active');
        openModal(elements.detailOverlay);
    }
}

// ===================================
// Form Handling
// ===================================
function handleFormSubmit(e) {
    e.preventDefault();

    const formData = {
        name: document.getElementById('name').value,
        contact: document.getElementById('contact').value,
        visaType: document.getElementById('visaType').value,
        issue: document.getElementById('issue').value,
        timestamp: new Date().toISOString()
    };

    // Submit to Formspree
    const submitBtn = elements.serviceForm.querySelector('.submit-btn');
    submitBtn.textContent = '提交中...';
    submitBtn.disabled = true;

    fetch('https://formspree.io/f/xvzozqwv', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
    })
        .then(response => {
            if (response.ok) {
                // Show success message
                elements.serviceForm.style.display = 'none';
                elements.formSuccess.style.display = 'block';

                // Auto-close after 10 seconds
                setTimeout(() => {
                    elements.serviceForm.reset();
                    elements.serviceForm.style.display = 'grid';
                    elements.formSuccess.style.display = 'none';
                    submitBtn.textContent = '提交需求';
                    submitBtn.disabled = false;
                    closeModal(elements.serviceFormModal);
                }, 10000);
            } else {
                throw new Error('提交失败');
            }
        })
        .catch(error => {
            alert('提交失败，请稍后重试。您也可以直接联系我们。');
            submitBtn.textContent = '提交需求';
            submitBtn.disabled = false;
        });
}

// ===================================
// Copy Contact Function
// ===================================
function copyContact(elementId) {
    const element = document.getElementById(elementId);
    const text = element.textContent;

    navigator.clipboard.writeText(text).then(() => {
        // Find the copy button next to this element
        const btn = element.parentElement.querySelector('.copy-btn');
        const originalText = btn.textContent;
        btn.textContent = '已复制 ✓';
        btn.classList.add('copied');

        setTimeout(() => {
            btn.textContent = originalText;
            btn.classList.remove('copied');
        }, 2000);
    }).catch(() => {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);

        const btn = element.parentElement.querySelector('.copy-btn');
        btn.textContent = '已复制 ✓';
        btn.classList.add('copied');
        setTimeout(() => {
            btn.textContent = '复制';
            btn.classList.remove('copied');
        }, 2000);
    });
}

// ===================================
// Event Listeners
// ===================================
function initEventListeners() {
    // Language toggle
    elements.langButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            setLanguage(btn.dataset.lang);
        });
    });

    // Entry helper modal
    elements.entryHelperBtn.addEventListener('click', () => {
        openModal(elements.entryHelperModal);
    });

    elements.closeEntryHelper.addEventListener('click', () => {
        closeModal(elements.entryHelperModal);
    });

    // Detail panel
    elements.visaCards.forEach(card => {
        card.addEventListener('click', () => {
            openDetailPanel(card.dataset.visa);
        });
    });

    elements.closeDetail.addEventListener('click', () => {
        closeModal(elements.detailOverlay);
    });

    // Service form - open Google Form in new tab
    elements.serviceButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            window.open('https://docs.google.com/forms/d/e/1FAIpQLScUCFKACLUmsGLqa3qeTGKg5kP7cAdmVKVu7P9JkFTrLyplnA/viewform', '_blank');
        });
    });

    elements.closeServiceForm.addEventListener('click', () => {
        closeModal(elements.serviceFormModal);
    });

    // Form submission
    elements.serviceForm.addEventListener('submit', handleFormSubmit);

    // Close modals on overlay click
    [elements.entryHelperModal, elements.detailOverlay, elements.serviceFormModal].forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal(modal);
            }
        });
    });

    // Close modals on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal(elements.entryHelperModal);
            closeModal(elements.detailOverlay);
            closeModal(elements.serviceFormModal);
        }
    });
}

// ===================================
// First Visit Disclaimer Modal
// ===================================
function initFirstVisitModal() {
    const modal = document.getElementById('firstVisitModal');
    const checkbox = document.getElementById('disclaimerCheck');
    const acceptBtn = document.getElementById('acceptDisclaimerBtn');

    if (!modal || !checkbox || !acceptBtn) return;

    // Check if user has already accepted
    if (!localStorage.getItem('disclaimer_accepted')) {
        // Show modal
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    // Checkbox logic
    checkbox.addEventListener('change', function () {
        acceptBtn.disabled = !this.checked;
    });

    // Accept button logic
    acceptBtn.addEventListener('click', function () {
        if (checkbox.checked) {
            localStorage.setItem('disclaimer_accepted', 'true');
            localStorage.setItem('disclaimer_accepted_date', Date.now().toString());
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// ===================================
// FAQ Accordion
// ===================================
function initFaqAccordion() {
    // Category toggles
    const categoryHeaders = document.querySelectorAll('.faq-category-header');
    categoryHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const category = header.parentElement;
            category.classList.toggle('active');
        });
    });

    // Individual question toggles
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.parentElement;
            const isActive = faqItem.classList.contains('active');

            // Close all other items in the same category
            const categoryContent = faqItem.parentElement;
            categoryContent.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
            });

            // Toggle current item
            if (!isActive) {
                faqItem.classList.add('active');
            }
        });
    });
}

// ===================================
// Initialization
// ===================================
function init() {
    // Load saved language preference
    const savedLang = localStorage.getItem('preferredLang');
    if (savedLang && ['zh', 'en'].includes(savedLang)) {
        setLanguage(savedLang);
    } else {
        // Detect browser language
        const browserLang = navigator.language.toLowerCase();
        if (browserLang.startsWith('zh')) {
            setLanguage('zh');
        } else {
            setLanguage('zh'); // Default to Chinese
        }
    }

    initEventListeners();
    initFirstVisitModal();
    initFaqAccordion();

    console.log('🛂 清迈签证通 initialized');
}

// Start application
document.addEventListener('DOMContentLoaded', init);
