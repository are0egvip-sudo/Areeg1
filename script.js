// شاشة الترحيب
setTimeout(() => {
    document.getElementById('splashScreen').classList.add('fade-out');
    setTimeout(() => {
        document.getElementById('splashScreen').style.display = 'none';
        document.getElementById('mainSite').classList.add('show');
    }, 500);
}, 2000);

// ===== متغيرات عامة =====
let currentSection = 'home';

// ===== تبديل الأقسام =====
function switchSection(section) {
    currentSection = section;
    
    document.querySelectorAll('.modern-nav-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    
    if (section === 'home') document.querySelectorAll('.modern-nav-btn')[0].classList.add('active');
    else if (section === 'decorate') document.querySelectorAll('.modern-nav-btn')[1].classList.add('active');
    else if (section === 'greetings') document.querySelectorAll('.modern-nav-btn')[2].classList.add('active');
    else if (section === 'quotes') document.querySelectorAll('.modern-nav-btn')[3].classList.add('active');
    else if (section === 'info') document.querySelectorAll('.modern-nav-btn')[4].classList.add('active');
    
    document.getElementById(section + 'Section').classList.add('active');
}

// ===== أنماط الزخرفة =====
const decorateStyles = [
    { name: 'عادي', map: null },
    { name: '𝐁𝐨𝐥𝐝', map: { 
        'A':'𝐀','B':'𝐁','C':'𝐂','D':'𝐃','E':'𝐄','F':'𝐅','G':'𝐆','H':'𝐇','I':'𝐈','J':'𝐉','K':'𝐊','L':'𝐋','M':'𝐌',
        'N':'𝐍','O':'𝐎','P':'𝐏','Q':'𝐐','R':'𝐑','S':'𝐒','T':'𝐓','U':'𝐔','V':'𝐕','W':'𝐖','X':'𝐗','Y':'𝐘','Z':'𝐙',
        'a':'𝐚','b':'𝐛','c':'𝐜','d':'𝐝','e':'𝐞','f':'𝐟','g':'𝐠','h':'𝐡','i':'𝐢','j':'𝐣','k':'𝐤','l':'𝐥','m':'𝐦',
        'n':'𝐧','o':'𝐨','p':'𝐩','q':'𝐪','r':'𝐫','s':'𝐬','t':'𝐭','u':'𝐮','v':'𝐯','w':'𝐰','x':'𝐱','y':'𝐲','z':'𝐳'
    }},
    { name: '𝗕𝗼𝗹𝗱 𝗦𝗮𝗻𝘀', map: { 
        'A':'𝗔','B':'𝗕','C':'𝗖','D':'𝗗','E':'𝗘','F':'𝗙','G':'𝗚','H':'𝗛','I':'𝗜','J':'𝗝','K':'𝗞','L':'𝗟','M':'𝗠',
        'N':'𝗡','O':'𝗢','P':'𝗣','Q':'𝗤','R':'𝗥','S':'𝗦','T':'𝗧','U':'𝗨','V':'𝗩','W':'𝗪','X':'𝗫','Y':'𝗬','Z':'𝗭',
        'a':'𝗮','b':'𝗯','c':'𝗰','d':'𝗱','e':'𝗲','f':'𝗳','g':'𝗴','h':'𝗵','i':'𝗶','j':'𝗷','k':'𝗸','l':'𝗹','m':'𝗺',
        'n':'𝗻','o':'𝗼','p':'𝗽','q':'𝗾','r':'𝗿','s':'𝘀','t':'𝘁','u':'𝘂','v':'𝘃','w':'𝘄','x':'𝘅','y':'𝘆','z':'𝘇'
    }},
    { name: '𝓢𝓬𝓻𝓲𝓹𝓽', map: { 
        'A':'𝓐','B':'𝓑','C':'𝓒','D':'𝓓','E':'𝓔','F':'𝓕','G':'𝓖','H':'𝓗','I':'𝓘','J':'𝓙','K':'𝓚','L':'𝓛','M':'𝓜',
        'N':'𝓝','O':'𝓞','P':'𝓟','Q':'𝓠','R':'𝓡','S':'𝓢','T':'𝓣','U':'𝓤','V':'𝓥','W':'𝓦','X':'𝓧','Y':'𝓨','Z':'𝓩',
        'a':'𝓪','b':'𝓫','c':'𝓬','d':'𝓭','e':'𝓮','f':'𝓯','g':'𝓰','h':'𝓱','i':'𝓲','j':'𝓳','k':'𝓴','l':'𝓵','m':'𝓶',
        'n':'𝓷','o':'𝓸','p':'𝓹','q':'𝓺','r':'𝓻','s':'𝓼','t':'𝓽','u':'𝓾','v':'𝓿','w':'𝔀','x':'𝔁','y':'𝔂','z':'𝔃'
    }},
    { name: '𝒮𝒸𝓇𝒾𝓅𝓉', map: { 
        'A':'𝒜','B':'ℬ','C':'𝒞','D':'𝒟','E':'ℰ','F':'ℱ','G':'𝒢','H':'ℋ','I':'ℐ','J':'𝒥','K':'𝒦','L':'ℒ','M':'ℳ',
        'N':'𝒩','O':'𝒪','P':'𝒫','Q':'𝒬','R':'ℛ','S':'𝒮','T':'𝒯','U':'𝒰','V':'𝒱','W':'𝒲','X':'𝒳','Y':'𝒴','Z':'𝒵',
        'a':'𝒶','b':'𝒷','c':'𝒸','d':'𝒹','e':'ℯ','f':'𝒻','g':'ℊ','h':'𝒽','i':'𝒾','j':'𝒿','k':'𝓀','l':'𝓁','m':'𝓂',
        'n':'𝓃','o':'ℴ','p':'𝓅','q':'𝓆','r':'𝓇','s':'𝓈','t':'𝓉','u':'𝓊','v':'𝓋','w':'𝓌','x':'𝓍','y':'𝓎','z':'𝓏'
    }},
    { name: '𝔻𝕠𝕦𝕓𝕝𝕖', map: { 
        'A':'𝔸','B':'𝔹','C':'ℂ','D':'𝔻','E':'𝔼','F':'𝔽','G':'𝔾','H':'ℍ','I':'𝕀','J':'𝕁','K':'𝕂','L':'𝕃','M':'𝕄',
        'N':'ℕ','O':'𝕆','P':'ℙ','Q':'ℚ','R':'ℝ','S':'𝕊','T':'𝕋','U':'𝕌','V':'𝕍','W':'𝕎','X':'𝕏','Y':'𝕐','Z':'ℤ',
        'a':'𝕒','b':'𝕓','c':'𝕔','d':'𝕕','e':'𝕖','f':'𝕗','g':'𝕘','h':'𝕙','i':'𝕚','j':'𝕛','k':'𝕜','l':'𝕝','m':'𝕞',
        'n':'𝕟','o':'𝕠','p':'𝕡','q':'𝕢','r':'𝕣','s':'𝕤','t':'𝕥','u':'𝕦','v':'𝕧','w':'𝕨','x':'𝕩','y':'𝕪','z':'𝕫'
    }},
    { name: 'Ⓒⓘⓡⓒⓛⓔ', map: { 
        'A':'Ⓐ','B':'Ⓑ','C':'Ⓒ','D':'Ⓓ','E':'Ⓔ','F':'Ⓕ','G':'Ⓖ','H':'Ⓗ','I':'Ⓘ','J':'Ⓙ','K':'Ⓚ','L':'Ⓛ','M':'Ⓜ',
        'N':'Ⓝ','O':'Ⓞ','P':'Ⓟ','Q':'Ⓠ','R':'Ⓡ','S':'Ⓢ','T':'Ⓣ','U':'Ⓤ','V':'Ⓥ','W':'Ⓦ','X':'Ⓧ','Y':'Ⓨ','Z':'Ⓩ',
        'a':'ⓐ','b':'ⓑ','c':'ⓒ','d':'ⓓ','e':'ⓔ','f':'ⓕ','g':'ⓖ','h':'ⓗ','i':'ⓘ','j':'ⓙ','k':'ⓚ','l':'ⓛ','m':'ⓜ',
        'n':'ⓝ','o':'ⓞ','p':'ⓟ','q':'ⓠ','r':'ⓡ','s':'ⓢ','t':'ⓣ','u':'ⓤ','v':'ⓥ','w':'ⓦ','x':'ⓧ','y':'ⓨ','z':'ⓩ'
    }},
    { name: 'Ｆｕｌｌ', map: { 
        'A':'Ａ','B':'Ｂ','C':'Ｃ','D':'Ｄ','E':'Ｅ','F':'Ｆ','G':'Ｇ','H':'Ｈ','I':'Ｉ','J':'Ｊ','K':'Ｋ','L':'Ｌ','M':'Ｍ',
        'N':'Ｎ','O':'Ｏ','P':'Ｐ','Q':'Ｑ','R':'Ｒ','S':'Ｓ','T':'Ｔ','U':'Ｕ','V':'Ｖ','W':'Ｗ','X':'Ｘ','Y':'Ｙ','Z':'Ｚ',
        'a':'ａ','b':'ｂ','c':'ｃ','d':'ｄ','e':'ｅ','f':'ｆ','g':'ｇ','h':'ｈ','i':'ｉ','j':'ｊ','k':'ｋ','l':'ｌ','m':'ｍ',
        'n':'ｎ','o':'ｏ','p':'ｐ','q':'ｑ','r':'ｒ','s':'ｓ','t':'ｔ','u':'ｕ','v':'ｖ','w':'ｗ','x':'ｘ','y':'ｙ','z':'ｚ'
    }}
];

let currentStyleIndex = 1;

function initDecorate() {
    const selector = document.getElementById('styleSelector');
    selector.innerHTML = '';
    
    decorateStyles.forEach((style, index) => {
        const btn = document.createElement('button');
        btn.className = 'style-modern-btn' + (index === currentStyleIndex ? ' active' : '');
        btn.textContent = style.name;
        btn.onclick = () => {
            currentStyleIndex = index;
            document.querySelectorAll('.style-modern-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            updateDecoration();
        };
        selector.appendChild(btn);
    });
    
    updateDecoration();
}

function updateDecoration() {
    const text = document.getElementById('decorateInput').value || 'Zeno';
    const style = decorateStyles[currentStyleIndex];
    
    if (!style.map || style.name === 'عادي') {
        document.getElementById('decoratedText').textContent = text;
        return;
    }
    
    let result = '';
    for (let char of text) {
        if (style.map[char]) {
            result += style.map[char];
        } else if (style.map[char.toUpperCase()]) {
            result += style.map[char.toUpperCase()];
        } else if (style.map[char.toLowerCase()]) {
            result += style.map[char.toLowerCase()];
        } else {
            result += char;
        }
    }
    
    document.getElementById('decoratedText').textContent = result;
}

function copyDecorated() {
    copyText(document.getElementById('decoratedText').textContent);
}

document.getElementById('decorateInput').addEventListener('input', updateDecoration);

// ===== التهاني =====
const greetings = [
    { text: "كل عام وأنت بخير", category: "short", type: "birthday" },
    { text: "مبروك النجاح", category: "short", type: "success" },
    { text: "ألف مبروك", category: "short", type: "success" },
    { text: "عيد مبارك", category: "short", type: "eid" },
    { text: "رمضان كريم", category: "short", type: "ramadan" },
    { text: "أحبك", category: "short", type: "love" },
    { text: "كل عام وأنت بألف خير وصحة وسعادة، دام الضحكة على وجهك والفرح في قلبك", category: "long", type: "birthday" },
    { text: "ألف مبروك النجاح والتفوق، ربنا يوفقك في خطواتك الجاية ويديم عليك النجاح", category: "long", type: "success" },
    { text: "عيدك مبارك، أعاده الله عليك بالخير واليمن والبركات، وكل سنة وأنت طيب", category: "long", type: "eid" },
    { text: "أحبك حباً لا يعلمه إلا الله، أنت أجمل ما في حياتي وأغلى الناس", category: "long", type: "love" },
    { text: "رمضان كريم، تقبل الله صيامك وقيامك وأعادك علينا وعليكم بالخير", category: "long", type: "ramadan" },
    { text: "أحبك قد ما في الكون من جمال", category: "love", type: "love" },
    { text: "أنت عمري وروحي وقلبي، ما في أحلى منك", category: "love", type: "love" },
    { text: "حبك ساكن في قلبي مكان ما حدا وصل له", category: "love", type: "love" },
    { text: "كل سنة وأنت طيب يا غالي، عقبال 100 سنة", category: "birthday", type: "birthday" },
    { text: "عيد ميلاد سعيد، ربنا يخليك لنا ويديك الصحة والعافية", category: "birthday", type: "birthday" },
    { text: "مبروك النجاح يا مبدع، فخور فيك دائمًا", category: "success", type: "success" },
    { text: "ألف مبروك التخرج، ربنا يوفقك في حياتك الجاية", category: "success", type: "success" }
];

let currentGreetingFilter = 'all';
let greetingPage = 1;
const greetingsPerPage = 3;

function displayGreetings() {
    const grid = document.getElementById('greetingsGrid');
    const fromName = document.getElementById('fromName').value || '';
    const toName = document.getElementById('toName').value || '';
    
    let filtered = currentGreetingFilter === 'all' ? greetings : greetings.filter(g => g.category === currentGreetingFilter || g.type === currentGreetingFilter);
    
    const totalPages = Math.ceil(filtered.length / greetingsPerPage);
    if (greetingPage > totalPages) greetingPage = totalPages || 1;
    
    const start = (greetingPage - 1) * greetingsPerPage;
    const end = start + greetingsPerPage;
    const pageGreetings = filtered.slice(start, end);
    
    document.getElementById('greetingPageInfo').textContent = `${greetingPage} / ${totalPages || 1}`;
    document.getElementById('prevGreetingPage').disabled = greetingPage === 1;
    document.getElementById('nextGreetingPage').disabled = greetingPage === totalPages || totalPages === 0;
    
    grid.innerHTML = '';
    pageGreetings.forEach(g => {
        let personalizedText = g.text;
        
        if (toName && fromName) {
            personalizedText = `إلى ${toName}، ${g.text} من ${fromName}`;
        } else if (toName) {
            personalizedText = `إلى ${toName}، ${g.text}`;
        } else if (fromName) {
            personalizedText = `${g.text} من ${fromName}`;
        }
        
        grid.innerHTML += `
            <div class="item-card">
                <div class="item-text">${personalizedText}</div>
                <div class="item-actions">
                    <button class="item-btn" onclick="copyText('${personalizedText.replace(/'/g, "\\'")}')"><i class="fas fa-copy"></i></button>
                </div>
            </div>
        `;
    });
}

function filterGreetings(cat, btn) {
    currentGreetingFilter = cat;
    greetingPage = 1;
    
    document.querySelectorAll('.category-pill').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    displayGreetings();
}

function changeGreetingPage(direction) {
    const filtered = currentGreetingFilter === 'all' ? greetings : greetings.filter(g => g.category === currentGreetingFilter || g.type === currentGreetingFilter);
    const totalPages = Math.ceil(filtered.length / greetingsPerPage);
    
    greetingPage += direction;
    if (greetingPage < 1) greetingPage = 1;
    if (greetingPage > totalPages) greetingPage = totalPages;
    
    displayGreetings();
}

document.getElementById('fromName').addEventListener('input', displayGreetings);
document.getElementById('toName').addEventListener('input', displayGreetings);

// ===== الاقتباسات =====
const quotes = [
    { text: "الحب ليس أن تنظر إلى عيون بعضكما، بل أن تنظرا معًا في نفس الاتجاه", author: "سانت إكزوبيري", category: "love" },
    { text: "الحياة ليست انتظار العاصفة، بل تعلم الرقص تحت المطر", author: "فيفيان غرين", category: "life" },
    { text: "الأمل هو الشيء الذي يبقينا أحياء", author: "مجهول", category: "hope" },
    { text: "النجاح ليس نهائياً، والفشل ليس قاتلاً، بل الشجاعة للاستمرار هي ما يهم", author: "ونستون تشرشل", category: "motivation" },
    { text: "الحكمة أن تعرف ما الذي تتجاهله", author: "وليام جيمس", category: "wisdom" }
];

function displayQuotes() {
    const grid = document.getElementById('quotesGrid');
    grid.innerHTML = '';
    
    quotes.forEach(q => {
        grid.innerHTML += `
            <div class="item-card">
                <div class="item-text">"${q.text}"</div>
                <div class="quote-author" style="color: #3b82f6; margin-bottom: 10px;">- ${q.author}</div>
                <div class="item-actions">
                    <button class="item-btn" onclick="copyText('${q.text.replace(/'/g, "\\'")}')"><i class="fas fa-copy"></i></button>
                </div>
            </div>
        `;
    });
}

function filterQuotes(cat, btn) {
    document.querySelectorAll('.category-pill').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    const grid = document.getElementById('quotesGrid');
    const filtered = cat === 'all' ? quotes : quotes.filter(q => q.category === cat);
    
    grid.innerHTML = '';
    filtered.forEach(q => {
        grid.innerHTML += `
            <div class="item-card">
                <div class="item-text">"${q.text}"</div>
                <div class="quote-author" style="color: #3b82f6; margin-bottom: 10px;">- ${q.author}</div>
                <div class="item-actions">
                    <button class="item-btn" onclick="copyText('${q.text.replace(/'/g, "\\'")}')"><i class="fas fa-copy"></i></button>
                </div>
            </div>
        `;
    });
}

// ===== نسخ مع إشعار =====
function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            showToast('✅ تم النسخ');
        }).catch(() => {
            fallbackCopy(text);
        });
    } else {
        fallbackCopy(text);
    }
}

function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.left = '0';
    textarea.style.top = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    
    try {
        document.execCommand('copy');
        showToast('✅ تم النسخ');
    } catch (err) {
        showToast('❌ فشل النسخ');
    }
    
    document.body.removeChild(textarea);
}

function showToast(msg) {
    const toast = document.getElementById('toastMessage');
    document.getElementById('toastText').textContent = msg;
    toast.style.transform = 'translateX(-50%) translateY(0)';
    setTimeout(() => {
        toast.style.transform = 'translateX(-50%) translateY(100px)';
    }, 2000);
}

// ===== التشغيل =====
window.onload = function() {
    initDecorate();
    displayGreetings();
    displayQuotes();
};