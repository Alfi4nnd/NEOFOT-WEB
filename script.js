const menuToggle = document.getElementById('menuToggle');
const menuPanel = document.getElementById('menuPanel');
const themeToggle = document.getElementById('themeToggle');
const themeLabel = document.getElementById('themeLabel');
const themeIcon = document.querySelector('.theme-icon');
const languageSelect = document.getElementById('languageSelect');

menuToggle.addEventListener('click', () => {
  const open = menuPanel.classList.toggle('open');
  menuToggle.classList.toggle('active', open);
  menuToggle.setAttribute('aria-expanded', String(open));
});
document.addEventListener('click', e => {
  if (!menuPanel.contains(e.target) && !menuToggle.contains(e.target)) {
    menuPanel.classList.remove('open'); menuToggle.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
});
menuPanel.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menuPanel.classList.remove('open'); menuToggle.classList.remove('active');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

function setTheme(dark) {
  document.body.classList.toggle('dark', dark);
  themeIcon.textContent = dark ? '☀' : '☾';
  themeLabel.textContent = dark ? 'Light mode' : 'Dark mode';
  localStorage.setItem('neofot-theme', dark ? 'dark' : 'light');
}
setTheme(localStorage.getItem('neofot-theme') === 'dark');
themeToggle.addEventListener('click', () => setTheme(!document.body.classList.contains('dark')));

const translations = {
  id:{navPortfolio:'Portofolio',navVideos:'Video Result',navAbout:'About Me',eyebrow:'EKONOMI KREATIF • CERITA DIGITAL',heroCopy:'Ide kreatif, visual yang bercerita, dan hasil yang punya karakter.',scroll:'GULIR UNTUK MENJELAJAHI',portfolioTitle:'Portofolio.',portfolioNote:'Lima ruang untuk karya pilihanmu.<br>Ganti placeholder dengan hasil karyamu.',photoTip:'Cara mengganti: letakkan fotomu di folder',photoTip2:'lalu ganti blok placeholder di index.html dengan tag img.',videoTitle:'Video Result.',videoNote:'Tiga slot video untuk menampilkan<br>proses dan hasil editing.',videoTip:'Ganti placeholder dengan',videoTip2:'dan arahkan src ke file di',aboutTitle:'Halo, kami NEOFOT.',aboutText:'NEOFOT adalah profil usaha di bidang ekonomi kreatif yang berfokus pada pembuatan dan penyuntingan video. Kami mengubah ide menjadi cerita visual yang menarik melalui editing yang rapi, ritme yang tepat, dan sentuhan kreatif yang punya ciri khas.',aboutText2:'Mulai dari konten digital, video promosi, hingga karya visual personal — setiap proyek adalah kesempatan untuk menyampaikan cerita dengan cara yang lebih berkesan.'},
  en:{navPortfolio:'Portfolio',navVideos:'Video Results',navAbout:'About Me',eyebrow:'CREATIVE ECONOMY • DIGITAL STORIES',heroCopy:'Creative ideas, visuals that tell stories, and work with character.',scroll:'SCROLL TO EXPLORE',portfolioTitle:'Portfolio.',portfolioNote:'Five spaces for your selected work.<br>Replace each placeholder with your work.',photoTip:'To add photos, place them in',photoTip2:'then replace the placeholder in index.html with an img tag.',videoTitle:'Video Results.',videoNote:'Three video slots to showcase<br>your editing process and results.',videoTip:'Replace the placeholder with',videoTip2:'and set the src to a file in',aboutTitle:'Hello, we are NEOFOT.',aboutText:'NEOFOT is a creative-economy business focused on video production and editing. We turn ideas into engaging visual stories through polished editing, thoughtful pacing, and a distinctive creative touch.',aboutText2:'From digital content and promotional videos to personal visual projects, every project is a chance to tell a story in a more memorable way.'},
  ja:{navPortfolio:'ポートフォリオ',navVideos:'動画作品',navAbout:'私たちについて',eyebrow:'クリエイティブエコノミー • デジタルストーリー',heroCopy:'創造的なアイデア、物語を伝えるビジュアル、個性ある作品。',scroll:'スクロールして探索',portfolioTitle:'ポートフォリオ。',portfolioNote:'作品を掲載する5つのスペース。<br>プレースホルダーを作品に置き換えてください。',photoTip:'写真を',photoTip2:'に入れ、index.htmlのプレースホルダーをimgタグに置き換えてください。',videoTitle:'動画作品。',videoNote:'編集の過程と成果を紹介する<br>3つの動画スペース。',videoTip:'プレースホルダーを',videoTip2:'に置き換え、srcを次のフォルダー内のファイルに設定します：',aboutTitle:'こんにちは、NEOFOTです。',aboutText:'NEOFOTは、動画制作と編集を中心とするクリエイティブエコノミー分野の事業です。丁寧な編集、適切なリズム、独自の創造性でアイデアを魅力的な映像ストーリーに変えます。',aboutText2:'デジタルコンテンツからプロモーション動画、個人作品まで、すべてのプロジェクトで印象に残る物語を届けます。'},
  de:{navPortfolio:'Portfolio',navVideos:'Videoergebnisse',navAbout:'Über mich',eyebrow:'KREATIVE WIRTSCHAFT • DIGITALE GESCHICHTEN',heroCopy:'Kreative Ideen, visuelle Geschichten und Arbeiten mit Charakter.',scroll:'SCROLLEN UND ENTDECKEN',portfolioTitle:'Portfolio.',portfolioNote:'Fünf Plätze für ausgewählte Arbeiten.<br>Ersetze die Platzhalter durch deine Werke.',photoTip:'Lege deine Fotos in',photoTip2:'und ersetze den Platzhalter in index.html durch ein img-Tag.',videoTitle:'Videoergebnisse.',videoNote:'Drei Videoplätze für Prozess<br>und Schnitt-Ergebnisse.',videoTip:'Ersetze den Platzhalter durch',videoTip2:'und setze src auf eine Datei in',aboutTitle:'Hallo, wir sind NEOFOT.',aboutText:'NEOFOT ist ein Unternehmen der Kreativwirtschaft mit Schwerpunkt auf Videoproduktion und Schnitt. Wir verwandeln Ideen durch präzisen Schnitt, gutes Timing und kreative Handschrift in visuelle Geschichten.',aboutText2:'Von digitalen Inhalten und Werbevideos bis zu persönlichen visuellen Projekten erzählt jedes Projekt eine einprägsame Geschichte.'},
  zh:{navPortfolio:'作品集',navVideos:'视频成果',navAbout:'关于我们',eyebrow:'创意经济 • 数字故事',heroCopy:'创意灵感、讲述故事的视觉效果，以及富有个性的作品。',scroll:'向下滚动探索',portfolioTitle:'作品集。',portfolioNote:'五个精选作品展示位。<br>请用你的作品替换占位内容。',photoTip:'将照片放入',photoTip2:'然后将 index.html 中的占位块替换为 img 标签。',videoTitle:'视频成果。',videoNote:'三个视频展示位，呈现<br>剪辑过程与最终成果。',videoTip:'将占位内容替换为',videoTip2:'并将 src 指向以下文件夹中的视频：',aboutTitle:'你好，我们是 NEOFOT。',aboutText:'NEOFOT 是一家专注于视频制作与剪辑的创意经济企业。我们通过精细剪辑、恰当节奏和独特创意，将想法转化为引人入胜的视觉故事。',aboutText2:'从数字内容、宣传视频到个人视觉作品，每个项目都是讲述难忘故事的机会。'},
  fr:{navPortfolio:'Portfolio',navVideos:'Résultats vidéo',navAbout:'À propos',eyebrow:'ÉCONOMIE CRÉATIVE • HISTOIRES NUMÉRIQUES',heroCopy:'Des idées créatives, des visuels qui racontent et des créations de caractère.',scroll:'FAITES DÉFILER POUR EXPLORER',portfolioTitle:'Portfolio.',portfolioNote:'Cinq espaces pour vos projets.<br>Remplacez les espaces réservés par vos créations.',photoTip:'Placez vos photos dans',photoTip2:'puis remplacez le bloc dans index.html par une balise img.',videoTitle:'Résultats vidéo.',videoNote:'Trois emplacements vidéo pour montrer<br>le processus et le résultat du montage.',videoTip:'Remplacez le bloc par',videoTip2:'et indiquez le fichier dans src depuis',aboutTitle:'Bonjour, nous sommes NEOFOT.',aboutText:'NEOFOT est une entreprise de l’économie créative spécialisée dans la création et le montage vidéo. Nous transformons les idées en récits visuels captivants grâce à un montage soigné, un rythme juste et une touche créative distinctive.',aboutText2:'Du contenu numérique aux vidéos promotionnelles et projets personnels, chaque projet raconte une histoire mémorable.'},
  pt:{navPortfolio:'Portfólio',navVideos:'Resultados em vídeo',navAbout:'Sobre mim',eyebrow:'ECONOMIA CRIATIVA • HISTÓRIAS DIGITAIS',heroCopy:'Ideias criativas, visuais que contam histórias e trabalhos com personalidade.',scroll:'ROLE PARA EXPLORAR',portfolioTitle:'Portfólio.',portfolioNote:'Cinco espaços para seus trabalhos.<br>Substitua os espaços reservados pelos seus projetos.',photoTip:'Coloque suas fotos em',photoTip2:'e substitua o espaço reservado no index.html por uma tag img.',videoTitle:'Resultados em vídeo.',videoNote:'Três espaços para mostrar<br>o processo e o resultado da edição.',videoTip:'Substitua o espaço reservado por',videoTip2:'e indique no src um arquivo de',aboutTitle:'Olá, somos a NEOFOT.',aboutText:'A NEOFOT é uma empresa da economia criativa focada na produção e edição de vídeos. Transformamos ideias em histórias visuais envolventes com edição cuidadosa, ritmo adequado e identidade criativa.',aboutText2:'De conteúdo digital a vídeos promocionais e projetos pessoais, cada trabalho é uma oportunidade de contar uma história marcante.'},
  es:{navPortfolio:'Portafolio',navVideos:'Resultados de vídeo',navAbout:'Sobre mí',eyebrow:'ECONOMÍA CREATIVA • HISTORIAS DIGITALES',heroCopy:'Ideas creativas, imágenes que cuentan historias y trabajos con personalidad.',scroll:'DESPLÁZATE PARA EXPLORAR',portfolioTitle:'Portafolio.',portfolioNote:'Cinco espacios para tus trabajos.<br>Reemplaza los marcadores con tus proyectos.',photoTip:'Coloca tus fotos en',photoTip2:'y reemplaza el marcador en index.html por una etiqueta img.',videoTitle:'Resultados de vídeo.',videoNote:'Tres espacios para mostrar<br>el proceso y el resultado de edición.',videoTip:'Reemplaza el marcador por',videoTip2:'y establece src con un archivo de',aboutTitle:'Hola, somos NEOFOT.',aboutText:'NEOFOT es una empresa de economía creativa enfocada en la creación y edición de vídeos. Convertimos ideas en historias visuales atractivas mediante una edición cuidada, buen ritmo y un toque creativo propio.',aboutText2:'Desde contenido digital y vídeos promocionales hasta proyectos visuales personales, cada proyecto cuenta una historia memorable.'}
};
const heroCopyTranslations = {
  id:'Kenalan sama Neo yuk, Siapa tau kita ada kesamaan',
  en:'Get to know Neo! Maybe we have something in common.',
  ja:'Neoのことを知ってみませんか？もしかしたら共通点があるかも。',
  de:'Lerne Neo kennen – vielleicht haben wir etwas gemeinsam.',
  zh:'来认识一下 Neo 吧，说不定我们有共同点呢。',
  fr:'Fais connaissance avec Neo ; qui sait, nous avons peut-être des points communs.',
  pt:'Venha conhecer o Neo — quem sabe temos algo em comum.',
  es:'Conoce a Neo; quién sabe, quizá tengamos algo en común.'
};
const priceTranslations = {
  id:{oneMinute:'35rb / 1 menit',threeMinutes:'50rb / 3 menit',fiveMinutes:'75rb / 5 menit'},
  en:{oneMinute:'IDR 35K / 1 min',threeMinutes:'IDR 50K / 3 min',fiveMinutes:'IDR 75K / 5 min'},
  ja:{oneMinute:'35,000 IDR / 1分',threeMinutes:'50,000 IDR / 3分',fiveMinutes:'75,000 IDR / 5分'},
  de:{oneMinute:'35.000 IDR / 1 Min.',threeMinutes:'50.000 IDR / 3 Min.',fiveMinutes:'75.000 IDR / 5 Min.'},
  zh:{oneMinute:'35,000 印尼盾 / 1分钟',threeMinutes:'50,000 印尼盾 / 3分钟',fiveMinutes:'75,000 印尼盾 / 5分钟'},
  fr:{oneMinute:'35 000 IDR / 1 min',threeMinutes:'50 000 IDR / 3 min',fiveMinutes:'75 000 IDR / 5 min'},
  pt:{oneMinute:'35 mil IDR / 1 min',threeMinutes:'50 mil IDR / 3 min',fiveMinutes:'75 mil IDR / 5 min'},
  es:{oneMinute:'35.000 IDR / 1 min',threeMinutes:'50.000 IDR / 3 min',fiveMinutes:'75.000 IDR / 5 min'}
};
const priceListUiTranslations = {
  id:{menu:'Daftar Harga ↗',eyebrow:'04 / DAFTAR HARGA',title:'Daftar Harga.',note:'Pilih layanan sesuai durasi video yang dibutuhkan.'},
  en:{menu:'Price List ↗',eyebrow:'04 / PRICING',title:'Price List.',note:'Choose an option based on your video length.'},
  ja:{menu:'料金一覧 ↗',eyebrow:'04 / 料金プラン',title:'料金プラン。',note:'動画の長さに合わせてお選びください。'},
  de:{menu:'Preise ↗',eyebrow:'04 / PREISE',title:'Preise.',note:'Wähle einen Tarif passend zur Videolänge.'},
  zh:{menu:'价格表 ↗',eyebrow:'04 / 价格',title:'价格表。',note:'根据视频时长选择服务。'},
  fr:{menu:'Tarifs ↗',eyebrow:'04 / TARIFS',title:'Nos tarifs.',note:'Choisissez un tarif selon la durée de votre vidéo.'},
  pt:{menu:'Preços ↗',eyebrow:'04 / PREÇOS',title:'Tabela de preços.',note:'Escolha um preço conforme a duração do vídeo.'},
  es:{menu:'Precios ↗',eyebrow:'04 / PRECIOS',title:'Lista de precios.',note:'Elige un precio según la duración del video.'}
};
const contactButtonTranslations = {
  id:'PESAN SEKARANG',
  en:'ORDER NOW',
  ja:'今すぐ注文',
  de:'JETZT BESTELLEN',
  zh:'立即下单',
  fr:'COMMANDER MAINTENANT',
  pt:'PEÇA AGORA',
  es:'ORDENAR AHORA'
};
function setLanguage(lang) {
  const dict = translations[lang] || translations.id;
  dict.heroCopy = heroCopyTranslations[lang] || heroCopyTranslations.id;
  const prices = priceTranslations[lang] || priceTranslations.id;
  const priceListUi = priceListUiTranslations[lang] || priceListUiTranslations.id;
  const contactLabel = contactButtonTranslations[lang] || contactButtonTranslations.id;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key]) el.innerHTML = dict[key];
  });
  document.querySelectorAll('[data-price]').forEach(el => {
    el.textContent = prices[el.dataset.price];
  });
  document.querySelectorAll('[data-price-ui]').forEach(el => {
    el.textContent = priceListUi[el.dataset.priceUi];
  });
  document.querySelectorAll('[data-contact-label]').forEach(el => {
    el.textContent = contactLabel;
  });
  localStorage.setItem('neofot-language', lang);
}
languageSelect.value = localStorage.getItem('neofot-language') || 'id';
setLanguage(languageSelect.value);
languageSelect.addEventListener('change', e => setLanguage(e.target.value));

document.getElementById('year').textContent = new Date().getFullYear();

// Lightweight custom pixel cursor; native cursor remains available on touch screens.
const cursor = document.querySelector('.cursor-dot');
if (window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
  window.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px'; cursor.style.top = e.clientY + 'px';
  }, {passive:true});
  document.querySelectorAll('a,button,select,.media-placeholder,.video-placeholder').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
  });
}
