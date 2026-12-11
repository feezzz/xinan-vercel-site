const cases = [
  {
    id: 'cafe', category: '01 / 咖啡门店 · 设计示例', title: '把周末留给一杯咖啡',
    label: '咖啡门店', style: '生活方式 · 氛围种草', teaser: '用一个放松的日常场景，让人记住一家店。',
    summary: '面向社区咖啡店的日常种草内容，把「来坐一会儿」变成一个具体、可感受的场景。',
    design: '深绿与奶油色建立安静的氛围，咖啡照片承担情绪，大标题只讲一个主题。适合用在门店日常、周末探店与生活方式分享。',
    copyTitle: '周末不用排满，留一点时间给咖啡。',
    copy: '这一周，已经认真赶过很多路了。\n\n周末就让脚步慢一点。找个舒服的位置，点一杯喜欢的咖啡，把手机放到一边。\n\n看看窗外，翻几页书，或者什么也不做。那些暂时没想明白的事，可以等喝完这杯再说。\n\n你理想的周末，是出门走走，还是找个角落放空？',
    tags: '#咖啡日常 #周末去哪儿 #生活里的小美好',
    outline: ['封面：一句话说出周末氛围。', '环境页：展示座位、光线与空间细节。', '产品页：介绍主推咖啡与真实口味。', '收尾页：补充实际店址、营业时间与到店提示。'],
    alt: '深绿与奶油色咖啡店示例封面：把周末留给一杯咖啡'
  },
  {
    id: 'bakery', category: '02 / 甜品烘焙 · 设计示例', title: '今天的快乐是草莓给的',
    label: '甜品烘焙', style: '产品展示 · 情绪文案', teaser: '把产品放在画面中心，让文案带出一点心动。',
    summary: '面向独立甜品店的产品内容，用草莓蛋糕做视觉主角，给「想吃一点甜」一个温柔的理由。',
    design: '樱桃红呼应草莓，奶油色留白托住产品。标题带一点情绪，画面减少干扰，把注意力放在蛋糕的质感与细节。',
    copyTitle: '今天的小奖励，是一块草莓蛋糕。',
    copy: '有时候，快乐不用安排得太复杂。\n\n一颗红红的草莓，一块切得刚好的蛋糕，一段可以慢慢吃甜点的时间，就足够让普通的一天多一点期待。\n\n留一块甜，给认真生活的自己。也可以分一半，给那个想一起喝下午茶的人。\n\n如果今天可以选一份甜点，你会把这块草莓蛋糕留给谁？',
    tags: '#草莓蛋糕 #下午茶 #今日份小确幸',
    outline: ['封面：完整产品与一个情绪主题。', '细节页：展示草莓、切面与蛋糕层次。', '场景页：呈现下午茶或分享时刻。', '收尾页：补充实际规格、价格与预订方式。'],
    alt: '樱桃红草莓蛋糕示例封面：今天的快乐是草莓给的'
  },
  {
    id: 'creator', category: '03 / 个人 IP · 设计示例', title: '小红书新手，第一篇发什么？',
    label: '个人 IP', style: '知识分享 · 清单干货', teaser: '一个明确的问题，三个可以马上动笔的方向。',
    summary: '面向刚开始分享的个人创作者，用一个具体问题串起三个选题方向，展示知识类内容的组织方式。',
    design: '蓝黄对比突出问题，短句与序号帮助阅读。封面只负责提出问题，内页再按「方向＋例子」逐一展开。',
    copyTitle: '第一篇笔记，可以从你已经知道的事开始。',
    copy: '如果还没想好第一篇写什么，先试着回答下面三个问题。\n\n01 经验分享\n最近做过哪件事，有一点心得想告诉别人？比如：第一次做手冲，我调整了哪三个步骤。\n\n02 问题解答\n别人经常问你什么？挑一个具体问题，用自己的经验认真回答。\n\n03 过程记录\n你正在学习或尝试什么？记录起点、做法和发现，不必等到很厉害才开始。\n\n从一个小问题写起，把一件事讲清楚，就是一个起点。',
    tags: '#个人成长 #内容创作 #新手博主',
    outline: ['封面：提出「第一篇发什么」的问题。', '方向一：经验分享，附一个具体选题。', '方向二：问题解答，附一个问答示范。', '方向三：过程记录，附一个记录结构。', '收尾页：邀请读者写下自己的第一个选题。'],
    alt: '蓝黄知识清单示例封面：小红书新手第一篇发什么'
  }
];

// Remove offline caches left by the site's previous project on this domain.
// This runs only in browsers that have visited the old installation.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', async () => {
    try {
      const registrations = await navigator.serviceWorker.getRegistrations();
      const hadOldWorker = registrations.length > 0 || Boolean(navigator.serviceWorker.controller);
      await Promise.all(registrations.map(registration => registration.unregister()));
      if ('caches' in window) {
        const cacheNames = await caches.keys();
        await Promise.all(cacheNames.map(cacheName => caches.delete(cacheName)));
      }
      if (hadOldWorker && !sessionStorage.getItem('old-site-cache-cleared')) {
        sessionStorage.setItem('old-site-cache-cleared', '1');
        window.location.reload();
      }
    } catch (error) {
      console.warn('Unable to clear an earlier site cache.', error);
    }
  });
}

const dialog = document.querySelector('#case-dialog');
cases.push(...industryCases, ...recentCases, ...newCases);
// 精简为 4 大核心场景分类：品牌与门店 / 产品与包装 / 知识与个人 IP / 生活与文旅
const caseGroups = {
  tailoring: 'brand', 'fitness-studio': 'brand', 'eyewear-store': 'brand',
  'home-cleaning': 'brand', 'independent-bookstore': 'brand', cafe: 'brand',
  bakery: 'brand', tea: 'brand', 'pottery-opening': 'brand',
  'lab-tubes': 'product', 'lab-molds': 'product', 'osmanthus-letter': 'product',
  'flower-afterwork': 'product', fragrance: 'product', 'ai-lookbook': 'product', fashion: 'product',
  'platform-content': 'knowledge', 'brand-ip': 'knowledge', creator: 'knowledge',
  'western-sichuan': 'lifestyle', tibet: 'lifestyle', xinjiang: 'lifestyle',
  travel: 'lifestyle', home: 'lifestyle', flowers: 'lifestyle',
  pets: 'lifestyle', pottery: 'lifestyle', nails: 'lifestyle'
};
cases.forEach(item => {
  item.pages ??= [{src: `assets/${item.id}-cover.png`, title: item.alt}];
  item.group = caseGroups[item.id] || 'lifestyle';
});
// Featured series lead the grid, then newest first.
const featuredIds = ['tailoring', 'platform-content', 'brand-ip'];
const rank = item => featuredIds.includes(item.id) ? 1000 - featuredIds.indexOf(item.id) : Number(item.isNew || 0);
cases.sort((a, b) => rank(b) - rank(a));
let visibleCases = cases;
const grid = document.querySelector('.work-grid');
const coverOf = item => assetPreviews[item.pages[0].src]?.cover || item.pages[0].src;
const cardById = new Map();
cases.forEach((item, index) => {
  const featured = featuredIds.includes(item.id);
  const article = document.createElement('article');
  article.className = `work-card reveal${featured ? ' is-featured' : ''}`;
  const cover = document.createElement('button');
  cover.className = `cover-button ${item.id}`;
  cover.type = 'button';
  cover.dataset.case = item.id;
  cover.setAttribute('aria-haspopup', 'dialog');
  cover.setAttribute('aria-label', `查看${item.label || ''}示例：${item.title}，共${item.pages.length}张`);
  const image = document.createElement('img');
  const preview = assetPreviews[item.pages[0].src];
  image.src = coverOf(item);
  image.alt = item.alt;
  image.width = preview?.width || 1080;
  image.height = preview?.height || 1440;
  image.loading = index < 3 ? 'eager' : 'lazy';
  image.decoding = 'async';
  if (index === 0) image.fetchPriority = 'high';
  const badge = document.createElement('span');
  badge.className = 'page-badge';
  badge.textContent = `${item.concept ? '概念 · ' : ''}${item.pages.length} 张`;
  const view = document.createElement('span');
  view.className = 'view-label';
  view.textContent = '查看整组 ↗';
  cover.append(image, badge, view);

  const body = document.createElement('div');
  body.className = 'work-body';
  const meta = document.createElement('div');
  meta.className = 'work-meta';
  const label = document.createElement('span');
  label.textContent = item.category.replace(' · 设计示例', '');
  const style = document.createElement('span');
  style.textContent = item.style || '';
  meta.append(label, style);
  const heading = document.createElement('h3');
  const title = document.createElement('button');
  title.type = 'button';
  title.dataset.case = item.id;
  title.setAttribute('aria-haspopup', 'dialog');
  title.textContent = item.title;
  heading.append(title);
  const description = document.createElement('p');
  description.className = 'work-teaser';
  description.textContent = featured ? item.summary : (item.teaser || item.summary);
  body.append(meta, heading, description);
  if (featured) {
    const strip = document.createElement('div');
    strip.className = 'work-pages';
    strip.setAttribute('aria-hidden', 'true');
    for (const page of item.pages.slice(1, 5)) {
      const thumb = document.createElement('img');
      thumb.src = assetPreviews[page.src]?.thumb || page.src;
      thumb.alt = '';
      thumb.loading = 'lazy';
      thumb.width = 150;
      thumb.height = 200;
      strip.append(thumb);
    }
    const more = document.createElement('button');
    more.type = 'button';
    more.className = 'work-more';
    more.dataset.case = item.id;
    more.setAttribute('aria-haspopup', 'dialog');
    more.textContent = `整组 ${item.pages.length} 张图文 →`;
    body.append(strip, more);
  }
  article.append(cover, body);
  grid.append(article);
  cardById.set(item.id, article);
});

// Hero stats come from the real data so they never go stale.
const statValues = {
  cases: cases.length,
  pages: cases.reduce((sum, item) => sum + item.pages.length, 0),
  groups: new Set(cases.map(item => item.group)).size
};
document.querySelectorAll('[data-stat]').forEach(el => { el.textContent = String(statValues[el.dataset.stat]); });

// Hero feed: two rows of covers drifting in opposite directions.
const feedRows = [...document.querySelectorAll('.feed-row')];
const feedOrder = [...cases].sort((a, b) => Number(b.isNew || 0) - Number(a.isNew || 0));
feedRows.forEach((row, r) => {
  const items = feedOrder.filter((_, i) => i % feedRows.length === r);
  const make = (item, clone) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'feed-item';
    button.dataset.case = item.id;
    button.setAttribute('aria-haspopup', 'dialog');
    if (clone) { button.tabIndex = -1; button.setAttribute('aria-hidden', 'true'); }
    else button.setAttribute('aria-label', `查看作品：${item.title}`);
    const img = document.createElement('img');
    img.src = coverOf(item).replace(/\.webp$/, '-m.webp');
    img.alt = '';
    img.width = 360;
    img.height = 480;
    img.decoding = 'async';
    img.addEventListener('error', () => { if (!img.dataset.fallback) { img.dataset.fallback = '1'; img.src = coverOf(item); } });
    button.append(img);
    return button;
  };
  row.append(...items.map(item => make(item, false)), ...items.map(item => make(item, true)));
});

// Header border once the page scrolls.
const header = document.querySelector('.site-header');
const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, {passive: true});
onScroll();

// Scroll reveal.
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add('is-in'); observer.unobserve(entry.target); }
  }, {rootMargin: '0px 0px -8% 0px', threshold: 0.08});
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-in'));
}
const filterButtons = [...document.querySelectorAll('[data-filter]')];
for (const button of filterButtons) {
  const count = button.dataset.filter === 'all' ? cases.length : cases.filter(item => matchesFilter(item, button.dataset.filter)).length;
  button.querySelector('span').textContent = String(count);
  button.addEventListener('click', () => applyFilter(button.dataset.filter));
}
function matchesFilter(item, filter) {
  return filter === 'all' || (filter === 'recent' ? item.recent === true : item.group === filter);
}
function applyFilter(filter) {
  visibleCases = cases.filter(item => matchesFilter(item, filter));
  for (const item of cases) cardById.get(item.id).hidden = !visibleCases.includes(item);
  for (const button of filterButtons) button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
  document.querySelector('#filter-status').textContent = `共 ${visibleCases.length} 组作品`;
}
applyFilter('all');
document.querySelector('.work-browser').hidden = false;
document.querySelector('#works-count').textContent = String(cases.length).padStart(2, '0');
const gallery = document.createElement('div');
gallery.className = 'gallery-navigation';
gallery.innerHTML = '<div class="page-controls"><button type="button" id="previous-page" class="icon-button" aria-label="上一张图片">←</button><span id="page-counter" aria-live="polite"></span><button type="button" id="next-page" class="icon-button" aria-label="下一张图片">→</button></div><div id="page-thumbnails" aria-label="选择图片"></div><p id="page-caption"></p>';
document.querySelector('#case-image').after(gallery);
const previousPage = document.querySelector('#previous-page');
const nextPage = document.querySelector('#next-page');
const thumbnails = document.querySelector('#page-thumbnails');
const imageStatus = document.createElement('p');
imageStatus.className = 'image-status';
imageStatus.setAttribute('role', 'status');
imageStatus.hidden = true;
imageStatus.textContent = '图片暂时未能加载，请切换图片或稍后重试。';
document.querySelector('#case-image').after(imageStatus);
document.querySelector('#case-image').addEventListener('error', () => { imageStatus.hidden = false; });
document.querySelector('#case-image').addEventListener('load', () => { imageStatus.hidden = true; });
const outlineHeading = document.querySelector('#case-outline').previousElementSibling;
const copyButton = document.createElement('button');
copyButton.className = 'copy-button';
copyButton.type = 'button';
copyButton.textContent = '复制配套文案';
document.querySelector('#case-tags').after(copyButton);
const copyStatus = document.createElement('span');
copyStatus.className = 'copy-status';
copyStatus.setAttribute('role', 'status');
copyButton.after(copyStatus);
const caseContact = document.createElement('a');
caseContact.className = 'primary-link case-contact';
caseContact.href = '#contact';
caseContact.textContent = '我想做类似的图文';
document.querySelector('.detail-disclaimer').after(caseContact);
caseContact.addEventListener('click', () => {
  const item = cases[selectedCase];
  selectedRefCase = `${item.label || item.title}（${item.title}）`;
  document.querySelector('#contact-status').textContent = `已记下参考作品「${item.title}」：点「复制需求模板」可直接带入。`;
  triggerElement = document.querySelector('#copy-brief') || document.querySelector('#copy-contact');
  dialog.close();
});
let selectedCase = 0;
let selectedPage = 0;
let triggerElement = null;
let selectedPlan = '';
let selectedRefCase = '';
function renderPage(index) {
  const item = cases[selectedCase];
  selectedPage = Math.max(0, Math.min(index, item.pages.length - 1));
  const page = item.pages[selectedPage];
  const image = document.querySelector('#case-image');
  imageStatus.hidden = true;
  image.src = page.src;
  image.alt = `${item.label || item.title}，第${selectedPage + 1}张：${page.title}`;
  const download = document.querySelector('#case-download');
  download.href = page.src;
  const extension = page.src.split('.').pop();
  download.download = `心安之地-${item.id}-${String(selectedPage + 1).padStart(2, '0')}.${extension}`;
  download.textContent = item.pages.length > 1 ? '下载当前高清图 ↓' : '下载封面高清图 ↓';
  gallery.hidden = item.pages.length === 1;
  previousPage.disabled = selectedPage === 0;
  nextPage.disabled = selectedPage === item.pages.length - 1;
  document.querySelector('#page-counter').textContent = `第 ${selectedPage + 1} / ${item.pages.length} 张`;
  document.querySelector('#page-caption').textContent = page.title;
  [...thumbnails.children].forEach((button, i) => button.setAttribute('aria-pressed', String(i === selectedPage)));
}
function renderCase(index) {
  selectedCase = (index + cases.length) % cases.length;
  const item = cases[selectedCase];
  const position = visibleCases.indexOf(item) + 1;
  const counterText = position > 0 ? `作品 ${position} / ${visibleCases.length}` : `作品 ${cases.indexOf(item) + 1} / ${cases.length}`;
  const values = {'case-counter': counterText, 'case-category': item.category, 'case-title': item.title, 'case-summary': item.summary, 'case-design': item.design, 'case-copy-title': item.copyTitle, 'case-copy': item.copy, 'case-tags': item.tags};
  document.querySelector('#previous-case').disabled = visibleCases.length < 2;
  document.querySelector('#next-case').disabled = visibleCases.length < 2;
  for (const [id, value] of Object.entries(values)) document.getElementById(id).textContent = value;
  thumbnails.replaceChildren(...item.pages.map((page, i) => {
    const button = document.createElement('button');
    button.className = 'page-thumbnail';
    button.type = 'button';
    button.setAttribute('aria-label', `查看第${i + 1}张：${page.title}`);
    const img = document.createElement('img');
    img.src = assetPreviews[page.src]?.thumb || page.src;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.alt = '';
    img.width = 90;
    img.height = 120;
    const number = document.createElement('span');
    number.textContent = String(i + 1).padStart(2, '0');
    button.append(img, number);
    button.addEventListener('click', () => renderPage(i));
    return button;
  }));
  document.querySelector('.detail-disclaimer').textContent = item.disclaimer || '虚拟主题设计示例。实际制作会结合你的产品资料、表达习惯与参考风格调整。';
  document.querySelector('#case-copy-title').closest('.case-detail').querySelector('h3').textContent = item.recent && !item.concept ? '适用场景与制作方向' : '配套文案示例';
  copyButton.hidden = Boolean(item.recent && !item.concept);
  renderPage(0);
  copyStatus.textContent = '';
  outlineHeading.textContent = item.pages.length > 1 ? '本组图文内容' : '内页内容建议';
  const outline = document.querySelector('#case-outline');
  outline.replaceChildren(...item.outline.map(text => { const li = document.createElement('li'); li.textContent = text; return li; }));
  dialog.scrollTop = 0;
}
function moveCase(step) {
  if (visibleCases.length < 2) return;
  const position = visibleCases.indexOf(cases[selectedCase]);
  const next = visibleCases[(position + step + visibleCases.length) % visibleCases.length];
  renderCase(cases.indexOf(next));
}
document.addEventListener('click', event => {
  const button = event.target.closest('[data-case]');
  if (!button || dialog.contains(button)) return;
  triggerElement = button;
  renderCase(cases.findIndex(item => item.id === button.dataset.case));
  dialog.showModal();
  document.body.classList.add('dialog-open');
  document.querySelector('#close-dialog').focus({preventScroll:true});
});
document.querySelector('#close-dialog').addEventListener('click', () => dialog.close());
document.querySelector('#previous-case').addEventListener('click', () => moveCase(-1));
document.querySelector('#next-case').addEventListener('click', () => moveCase(1));
previousPage.addEventListener('click', () => renderPage(selectedPage - 1));
nextPage.addEventListener('click', () => renderPage(selectedPage + 1));
copyButton.addEventListener('click', async () => {
  const item = cases[selectedCase];
  try {
    await navigator.clipboard.writeText(`${item.copyTitle}\n\n${item.copy}\n\n${item.tags}`);
    copyStatus.textContent = '已复制';
  } catch {
    copyStatus.textContent = '未能自动复制，请选中文案复制。';
  }
});
dialog.addEventListener('close', () => {
  document.body.classList.remove('dialog-open');
  if (triggerElement) triggerElement.focus({preventScroll:true});
});
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});
dialog.addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.key === 'ArrowRight') { event.preventDefault(); cases[selectedCase].pages.length > 1 ? renderPage(selectedPage + 1) : moveCase(1); }
  if (event.key === 'ArrowLeft') { event.preventDefault(); cases[selectedCase].pages.length > 1 ? renderPage(selectedPage - 1) : moveCase(-1); }
});

// Transform tabs (before -> after showcase)
const transformTabs = [...document.querySelectorAll('[data-transform-tab]')];
const transformPanels = [...document.querySelectorAll('[data-transform-panel]')];
function selectTransformTab(key) {
  transformTabs.forEach(tab => tab.setAttribute('aria-selected', String(tab.dataset.transformTab === key)));
  transformPanels.forEach(panel => { panel.hidden = panel.dataset.transformPanel !== key; });
}
transformTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectTransformTab(tab.dataset.transformTab));
  tab.addEventListener('keydown', event => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const next = transformTabs[(index + (event.key === 'ArrowRight' ? 1 : -1) + transformTabs.length) % transformTabs.length];
    selectTransformTab(next.dataset.transformTab);
    next.focus();
  });
});

document.querySelectorAll('.plan-cta').forEach(link => link.addEventListener('click', () => {
  const plan = link.closest('.plan');
  const name = plan?.querySelector('.plan-name')?.textContent?.trim();
  const price = plan?.querySelector('.plan-price')?.textContent?.replace(/\s+/g, ' ').replace(/\s*\/\s*/, ' / ').trim();
  if (name) {
    selectedPlan = `${name} ${price}`;
    document.querySelector('#contact-status').textContent = `已参考「${selectedPlan}」：点「复制需求模板」可直接带入套餐，或直接复制小红书号私信我。`;
  }
}));

document.querySelector('#copy-brief')?.addEventListener('click', async () => {
  const status = document.querySelector('#contact-status');
  const lines = [
    '你好，想咨询小红书图文设计：',
    '1. 行业 / 产品：',
    `2. 参考方案：${selectedPlan || '（体验单 ¥39 / 标准版 ¥99 / 进阶版 ¥299 / 定制）'}`,
    `3. 喜欢的参考案例：${selectedRefCase || '（可填作品名或发送截图）'}`,
    '4. 现有资料（文字 / 实拍图 / 参数表）：',
    '5. 期望交付时间：'
  ];
  try {
    await navigator.clipboard.writeText(lines.join('\n'));
    status.textContent = '已复制需求模板！打开小红书搜 49936549707，粘贴填空发给我即可。';
  } catch {
    status.textContent = '未能自动复制，请直接私信发我「行业+资料+预算+时间」即可。';
  }
});

document.querySelector('#copy-contact').addEventListener('click', async () => {
  const status = document.querySelector('#contact-status');
  try {
    await navigator.clipboard.writeText(document.querySelector('#contact-id').textContent.trim());
    status.textContent = '已复制小红书号 49936549707。打开小红书搜索即可找到我。';
  } catch {
    status.textContent = '请长按或选中小红书号 49936549707 复制。';
  }
});
