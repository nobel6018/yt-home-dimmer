(() => {
  const HOME_CLASS = 'yt-home-dim';
  const OVERLAY_CLASS = 'yt-home-dim-overlay';

  const QUOTES = [
    '알고리즘이 정해주는 인생을 살지 마라.',
    '집중은 가장 희소한 자원이다.',
    '너의 주의력은 가장 비싼 자산이다.',
    '산만함은 디폴트, 집중은 선택이다.',
    '깊이 몰입할 수 있는 능력이 미래의 자본이다.',
    '한 가지에 미친 사람이 결국 이긴다.',
    '더 적게, 더 깊게.',
    '한 가지 일을 끝까지 해내는 사람이 이긴다.',
    '추천 알고리즘은 너의 시간으로 돈을 번다.',
    '너의 주의력을 빼앗는 것이 너의 적이다.',
    '어제의 너보다 1% 나아지면 충분하다.',
    '매일 1시간만 다르게 써도 인생이 바뀐다.',
    '진짜 성장은 불편함 속에 있다.',
    '너의 가능성은 너의 기준만큼 자란다.',
    '매일의 1%가 1년이면 37배가 된다.',
    '성장은 비교가 아니라 누적이다.',
    '너는 너의 환경의 평균이 된다.',
    '너의 잠재력은 너의 일관성으로 측정된다.',
    '매일 작게 이기면 된다.',
    '하루 한 페이지면 1년에 한 권이다.',
    '5년 후의 네가 지금의 너에게 무엇을 부탁할까.',
    '미래의 너에게 자랑할 만한 오늘을 살아라.',
    '너의 5년 후 모습은 오늘 너의 1시간이다.',
    '너의 미래는 너의 매일에 달려 있다.',
    '미래는 지금의 너에게 빚을 진다 — 이자까지.',
    '오늘 너의 결정이 5년 후의 너에게 인사한다.',
    '보고 싶은 미래를 만들 시간이다.',
    '5년 후 너는 지금의 시간 사용을 칭찬할까 후회할까.',
    '모든 위대한 일은 지루한 반복에서 나온다.',
    '위대함은 평범한 날의 반복이다.',
    '작은 일이 쌓여 큰 일이 된다.',
    '결과는 거짓말하지 않는다.',
    '결과 없는 노력은 없다 — 시간이 걸릴 뿐.',
    '평범함의 적은 안락함이다.',
    '빠른 성공은 빠른 실패다.',
    '깊이 있는 한 사람의 가치는 산만한 천 명보다 크다.',
    '깊은 일은 빠르게 안 된다.',
    '오늘 1시간이 1년 후의 너를 결정한다.',
    '시간을 어떻게 쓰는지가 인생을 어떻게 사는지다.',
    '너의 시간은 너의 생명이다.',
    '좋은 인생은 좋은 하루가 모인 것이다.',
    '한 시간 후의 만족을 위해 5분을 견뎌라.',
    '지금 이 순간이 너의 가장 젊은 순간이다.',
    '무료처럼 보이는 것이 가장 비싸다.',
    '너의 시간을 누구의 광고로 채울 것인가.',
    '너의 시간을 지킬 사람은 너밖에 없다.',
    '평범한 사람은 시간을 죽이고, 위대한 사람은 시간을 살린다.',
    '지금 너의 시간을 누가 가져가고 있는가.',
    '결심한 그날이 이미 늦은 날이다.',
    '가장 좋은 시작은 지금이다.',
    '시작하기에 완벽한 날은 없다 — 오늘이 가장 빠르다.',
    '행동하는 사람만이 운을 만난다.',
    '결심은 쉽고 행동은 어렵고 지속은 더 어렵다.',
    '지금 못하면 영원히 못한다.',
    '만들지 못하면 평생 소비한다.',
    '콘텐츠를 소비하는 사람은 콘텐츠를 만드는 사람을 위해 일한다.',
    '스크롤 대신 한 줄을 써라.',
    '일하지 않으면 일에게 일당한다.',
    '의지력보다 시스템이 강하다.',
    '환경을 바꾸지 않으면 결과도 바뀌지 않는다.',
    '매일 같은 일을 다른 마음으로 하라.',
    '너 자신과의 약속이 가장 중요한 약속이다.',
    '똑같이 살면서 다른 결과를 기대하지 마라.',
    '하지 않을 일을 정하는 것이 실력이다.',
    '멈추지 않으면 도착한다.',
    '매일 한 걸음, 1년이면 365걸음이다.',
    '매일 조금씩, 멈추지만 않으면 된다.',
    '자기 통제 = 자기 자유.',
    '책 한 권이 영상 100개보다 깊다.',
    '깊이 있는 한 시간이 얕은 하루보다 낫다.',
    '깊이 읽고, 깊이 생각하고, 깊이 살아라.',
    '지식은 누적되고 시간은 흐른다.',
    '지루함을 견디는 사람이 깊이를 얻는다.',
    '지루함을 사랑하는 법을 배워라.',
    '콘텐츠 vs 컨텍스트 — 후자를 가져라.',
    '잠깐의 도파민과 평생의 후회를 바꾸지 마라.',
    '짧은 만족 vs 긴 의미 — 무엇을 고를 것인가.',
    '지금 하기 싫은 것이 미래에 너를 살린다.',
    '너에게 진짜 중요한 것에만 시간을 써라.',
    '쉬운 길은 결국 어려워진다.',
    '쉽게 얻은 것은 쉽게 잃는다.',
    '안 보면 안 사고 안 사면 안 잃는다.',
    '알고리즘은 너를 위한 게 아니다.',
    '진짜 휴식은 무의미한 콘텐츠가 아니다.',
    '너의 첫 번째 책임은 너 자신의 성장이다.',
    '너 자신이 되는 데 시간을 써라.',
    '너의 가장 큰 적은 미래의 무관심이다.',
    '인생은 너의 가장 중요한 프로젝트다.',
    '핑계와 결과를 동시에 가질 수는 없다.',
    '비교할 사람은 어제의 너 한 명이다.',
    '지금 자고 있는 너를 깨울 사람은 너밖에 없다.',
    '유일한 진짜 자산은 너의 능력이다.',
    '운은 준비된 사람을 좋아한다.',
    '너의 영웅도 한 줄씩 썼다.',
    '일찍 시작한 사람이 늦게까지 한다.',
    '지금 흘리는 땀이 미래의 자유다.',
    '빠르게 가고 싶으면 혼자, 멀리 가고 싶으면 시스템과 함께.',
    '자고 일어나면 어제의 결정이 오늘이 된다.',
    '오늘 하루를 어떻게 보낼지가 너의 인생이다.',
    '집중력 = 자유.',
    '지금이 가장 좋은 때다 — 늘 그래왔고 늘 그럴 것이다.',
    '너의 미래는 클릭이 아니라 행동이 만든다.',
  ];

  const DEFAULTS = { dimLevel: 80, blurLevel: 0.7 };

  const applySettings = (settings) => {
    const root = document.documentElement;
    if (!root) return;
    root.style.setProperty('--yth-dim', settings.dimLevel);
    root.style.setProperty('--yth-blur', settings.blurLevel);
  };

  chrome.storage?.local.get(DEFAULTS, applySettings);
  chrome.storage?.onChanged.addListener((changes, area) => {
    if (area !== 'local') return;
    chrome.storage.local.get(DEFAULTS, applySettings);
  });

  const isHome = () => location.pathname === '/' || location.pathname === '';

  const getDailyQuote = () => {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const dayOfYear = Math.floor((now - start) / 86400000);
    const seed = now.getFullYear() * 1000 + dayOfYear;
    return QUOTES[seed % QUOTES.length];
  };

  const ensureOverlay = () => {
    const browse = document.querySelector(
      `ytd-browse[page-subtype="home"]:not([hidden])`,
    );
    if (!browse) return;
    let overlay = browse.querySelector(`:scope > .${OVERLAY_CLASS}`);
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.className = OVERLAY_CLASS;
      const wrapper = document.createElement('div');
      wrapper.className = 'yt-home-dim-quote-wrapper';
      const quote = document.createElement('div');
      quote.className = 'yt-home-dim-quote';
      wrapper.appendChild(quote);
      overlay.appendChild(wrapper);
      browse.appendChild(overlay);
    }
    overlay.querySelector('.yt-home-dim-quote').textContent = getDailyQuote();
  };

  const update = () => {
    if (!document.documentElement) return;
    const home = isHome();
    document.documentElement.classList.toggle(HOME_CLASS, home);
    if (home) ensureOverlay();
  };

  update();

  let lastUrl = location.href;
  const checkUrl = () => {
    if (location.href !== lastUrl) {
      lastUrl = location.href;
      update();
    }
  };

  window.addEventListener('yt-navigate-finish', update);
  window.addEventListener('popstate', checkUrl);

  let pending = false;
  const schedule = () => {
    if (pending) return;
    pending = true;
    setTimeout(() => {
      pending = false;
      checkUrl();
      if (isHome()) ensureOverlay();
    }, 300);
  };

  const startObserver = () => {
    if (!document.body) {
      document.addEventListener('DOMContentLoaded', startObserver, { once: true });
      return;
    }
    new MutationObserver(schedule).observe(document.body, {
      subtree: true,
      childList: true,
    });
  };
  startObserver();
})();
