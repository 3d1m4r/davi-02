import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';

const base = import.meta.env.BASE_URL;
const asset = (path: string) => `${base}${path.replace(/^\//, '')}`;

const countries = [
  ['it', 'Itália'], ['fr', 'França'], ['br', 'Brasil'], ['pt', 'Portugal'],
  ['es', 'Espanha'], ['us', 'Estados Unidos'], ['mx', 'México'], ['de', 'Alemanha'],
];

const offers = [
  { image: 'offer-1.jpg', ads: '1.000 anúncios ativos', type: 'INFO VSL WW', status: 'Escaladíssima!', statusClass: 'shot', width: 90, flag: 'br' },
  { image: 'offer-2.jpg', ads: '930 anúncios ativos', type: 'VSL PROSPERIDADE', status: 'Escaladíssima!', statusClass: 'shot', width: 82, flag: 'br' },
  { image: 'offer-3.jpg', ads: '1.100 anúncios ativos', type: 'VSL INFO WW', status: 'Escaladíssima!', statusClass: 'shot', width: 78, flag: 'us' },
  { image: 'offer-4.jpg', ads: '1.800 anúncios ativos', type: 'NUTRA MEMORIA', status: 'Escaladíssima!', statusClass: 'shot', width: 94, flag: 'es' },
  { image: 'offer-5.jpg', ads: '40 anúncios ativos', type: 'LOWTICKET BR', status: 'Crescendo!', statusClass: 'sgrow', width: 40, flag: 'br' },
  { image: 'offer-6.jpg', ads: '38 anúncios ativos', type: 'INFO VSL LATAM', status: 'Crescendo!', statusClass: 'sgrow', width: 36, flag: 'pt' },
  { image: 'offer-7.jpg', ads: '38 anúncios ativos', type: 'VSL RELACIONAMENTO LATAM', status: 'Crescendo!', statusClass: 'sgrow', width: 40, flag: 'es' },
];

const testimonials = ['testimonial-1.jpg', 'testimonial-2.jpg', 'testimonial-3.jpg', 'testimonial-4.jpg'];
const vimeo = [
  'https://player.vimeo.com/video/1199447679?h=915d92715d&title=0&byline=0&portrait=0&dnt=1',
  'https://player.vimeo.com/video/1199447680?h=b46a69b3d7&title=0&byline=0&portrait=0&dnt=1',
  'https://player.vimeo.com/video/1199447681?h=b9eda46593&title=0&byline=0&portrait=0&dnt=1',
];

function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('vis'));
    }, { threshold: 0.07 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`r ${className}`}>{children}</div>;
}

function Radar() {
  return <div className="hero-radar" aria-hidden="true">
    <div className="beam" /><div className="cross" /><div className="core" /><div className="ping" />
    <div className="blip b1" /><div className="blip b2" /><div className="blip b3" />
  </div>;
}

function MainPlayer() {
  const [playing, setPlaying] = useState(false);
  const playerMount = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!playing || !playerMount.current) return;

    const mount = playerMount.current;
    mount.replaceChildren();

    const player = document.createElement('vturb-smartplayer');
    player.id = 'vid-696d84b1898dd3cc876e7550';
    player.style.display = 'block';
    player.style.width = '100%';

    const script = document.createElement('script');
    script.src =
      'https://scripts.converteai.net/edf8c354-105c-4992-b8cd-3ae0e420431d/players/696d84b1898dd3cc876e7550/v4/player.js';
    script.async = true;

    mount.append(player, script);
    return () => mount.replaceChildren();
  }, [playing]);

  return <div className="hero-right">
    <div className="vturb-wrap">
      <div className="vturb-inner">
        {playing ? (
          <div ref={playerMount} className="vturb-live">
            <img
              className="main-poster"
              src={asset('videos/scaleads-poster.jpg')}
              alt="Vídeo ScaleAds Spy"
            />
          </div>
        ) : (
          <>
            <img className="main-poster" src={asset('videos/scaleads-cover.jpg')} alt="ScaleAds Spy" />
            <button className="play-button" aria-label="Reproduzir vídeo" onClick={() => setPlaying(true)} />
          </>
        )}
      </div>
    </div>
  </div>;
}

function Testimonials() {
  const carouselRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel || !window.matchMedia('(max-width: 600px)').matches) return;
    let paused = false;
    const timer = window.setInterval(() => {
      if (paused) return;
      const first = carousel.firstElementChild as HTMLElement | null;
      if (!first) return;
      const step = first.getBoundingClientRect().width + 14;
      const maxScroll = carousel.scrollWidth - carousel.clientWidth - 2;
      if (carousel.scrollLeft >= maxScroll) carousel.scrollTo({ left: 0, behavior: 'smooth' });
      else carousel.scrollBy({ left: step, behavior: 'smooth' });
    }, 4200);
    const pause = () => { paused = true; window.clearInterval(timer); };
    ['touchstart', 'pointerdown', 'wheel'].forEach((eventName) => carousel.addEventListener(eventName, pause, { passive: true, once: true }));
    return () => { window.clearInterval(timer); };
  }, []);
  return <section className="section depoimentos" id="depoimentos">
    <div className="container">
      <Reveal className="shead c">
        <div className="tag">Resultados reais</div>
        <h2 className="sh">Quem usa, <span>escala de verdade</span></h2>
        <p className="sh-sub">Modelaram ofertas da ferramenta e validaram. São 3 anos atualizando todos os dias.</p>
      </Reveal>
      <Reveal className="depo-swipe-hint"><span>←</span><span>deslize para ver mais</span><span>→</span></Reveal>
      <Reveal className="depo-carousel-wrap">
        <div ref={carouselRef} className="depo-carousel">
        {vimeo.map((src) => <div className="depo-vid-wrap" key={src}>
          <div><iframe src={src} title="Depoimento ScaleAds" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen /></div>
        </div>)}
        {testimonials.map((image, index) => <div className="dp-card" key={image}>
          <div className="dp-media"><img src={asset(`images/clone/${image}`)} alt={`Print de resultado ${index + 1}`} /></div>
        </div>)}
        </div>
      </Reveal>
    </div>
  </section>;
}

function Dashboard() {
  return <section className="section dash-section" id="painel">
    <div className="container">
      <Reveal className="shead c">
        <div className="tag">Veja o painel por dentro</div>
        <h2 className="sh"><span>252 páginas</span> monitoradas · <span>119.999</span> anúncios ativos agora</h2>
        <p className="sh-sub">Filtre por estrutura (VSL, Pág. Vendas, Quiz), língua (BR, Espanhol, Inglês) e produto (Info, Nutra). Tudo ao vivo.</p>
      </Reveal>
      <Reveal className="dash-frame rd1">
        <div className="dash-bar"><div className="vdots"><div className="vd vd-r" /><div className="vd vd-y" /><div className="vd vd-g" /></div><span className="dash-url">scaleads.spy — dashboard ao vivo</span></div>
        <img className="dash-img" src={asset('images/clone/dashboard.jpg')} alt="Painel ScaleAds Spy" />
      </Reveal>
    </div>
  </section>;
}

function OfferCard({ offer }: { offer: typeof offers[number] }) {
  return <div className="ocr">
    <div className="ocr-img"><img src={asset(`images/offers/${offer.image}`)} alt={offer.type} loading="lazy" /></div>
    <div className="ocr-body">
      <div className="ocr-r1"><span className="ocr-ads"><i className="mini-spark" />{offer.ads}</span></div>
      <div className="ocr-r2"><span className="ocr-type">{offer.type}</span><img className="offer-flag" src={asset(`images/flags/${offer.flag}.png`)} alt="" /></div>
      <div className={`ocr-status ${offer.statusClass}`}><i className="mini-spark" />{offer.status}</div>
      <div className="ocr-bar"><div className="ocr-bfill" style={{ width: `${offer.width}%` }} /></div>
      <div className="ocr-btns"><span className="obg"><i className="link-icon" /> VER SITE</span><span className="obp">VER BIBLIOTECA</span></div>
    </div>
  </div>;
}

function Offers() {
  const repeated = [...offers, ...offers];
  return <section className="section offers-section" id="ofertas">
    <div className="container"><Reveal className="shead c">
      <div className="tag">Ofertas reais do painel</div>
      <h2 className="sh">Essas estão <span>escalando agora</span></h2>
      <p className="sh-sub">Você vê o anúncio, o número de copies ativas, o status e acessa direto a página e a biblioteca.</p>
    </Reveal></div>
    <Reveal className="offers-scroll"><div className="offers-track">{repeated.map((offer, index) => <OfferCard offer={offer} key={`${offer.image}-${index}`} />)}</div></Reveal>
  </section>;
}

function Countries() {
  return <section className="section" id="paises">
    <div className="container"><Reveal className="shead c">
      <div className="tag">Alcance global</div>
      <h2 className="sh">Ofertas em <span>qualquer país</span></h2>
      <p className="sh-sub">Filtre por bandeira. BR, MX, PT, US — onde o dinheiro está, você encontra.</p>
    </Reveal></div>
    <Reveal className="flags-scroll"><div className="flags-track">
      {[...countries, ...countries].map(([code, name], index) => <div className="flag-item" key={`${code}-${index}`}>
        <img src={asset(`images/flags/${code}.png`)} alt={name} /><span>{name}</span>
      </div>)}
    </div></Reveal>
  </section>;
}

function CheckoutLink({ children, className = 'pbtn' }: { children: ReactNode; className?: string }) {
  const stopCheckout = (event: MouseEvent<HTMLAnchorElement>) => event.preventDefault();
  return <a href="#" className={className} onClick={stopCheckout}>{children}</a>;
}

function Plans() {
  const features = ['Acesso à ferramenta com todas as ofertas', 'Grupo com atualizações do mercado', 'Kit Clonador', 'Lista das melhores ofertas dos meses anteriores'];
  return <section className="section" id="planos"><div className="container">
    <Reveal className="shead c">
      <div className="tag">Investimento</div><h2 className="sh">Escolha seu plano</h2>
      <p className="sh-sub">Quanto custa <strong style={{ color: 'var(--white)' }}>não saber</strong> o que está escalando hoje?</p>
    </Reveal>
    <Reveal className="pg">
      <div className="plan"><div className="pname">Plano Mensal</div><div className="pprice"><span className="cur">R$</span>97</div><div className="pperiod">por mês</div><div className="pavista invisible">—</div><div className="pdiv" />
        <ul className="pfeats">{features.map((feature) => <li key={feature}><span className="ck">✓</span>{feature}</li>)}</ul>
        <CheckoutLink>Assinar mensal</CheckoutLink>
      </div>
      <div className="plan featured"><div className="plan-ribbon">Melhor opção</div><div className="pname">Plano Trimestral</div><div className="pprice"><span className="cur">3×</span> R$67</div><div className="pperiod">no cartão</div><div className="pavista">ou <strong>R$187 à vista</strong></div><div className="pdiv" />
        <ul className="pfeats">{features.map((feature) => <li key={feature}><span className="ck">✓</span>{feature}</li>)}<li className="bonus"><span className="ck">★</span>Tira dúvidas no número particular para te ajudar a escalar</li></ul>
        <CheckoutLink>Assinar trimestral</CheckoutLink>
      </div>
    </Reveal>
  </div></section>;
}

function WhatsAppIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>;
}

function Guarantee() {
  return <section className="section d-g" id="garantia"><div className="container"><Reveal className="gbox">
    <span className="gicon" aria-label="Garantia"><svg viewBox="0 0 24 24" width="50" height="50" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M12 3 20 6v5c0 5.1-3.4 8.5-8 10-4.6-1.5-8-4.9-8-10V6l8-3Z" /><path d="m8.5 12 2.3 2.3 4.7-4.7" /></svg></span>
    <div className="gnum">7 DIAS</div><div className="glabel">Garantia Incondicional</div>
    <p className="gtext">Assine, acesse, espione. Se por qualquer motivo não gostar, é só pedir reembolso em até 7 dias corridos. Sem perguntas, sem burocracia. Risco zero.</p>
    <p className="gquestion">Ficou com dúvida? Chama antes de assinar.</p>
    <a href="https://api.whatsapp.com/send/?phone=5537998623320&text&type=phone_number&app_absent=0&wame_ctl=1" className="btn-wpp"><WhatsAppIcon />Chamar no WhatsApp</a>
  </Reveal></div></section>;
}

function DataRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;
    let animation = 0;
    let drops: number[] = [];
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      drops = Array.from({ length: Math.ceil(canvas.width / 18) }, () => Math.random() * -canvas.height);
    };
    const draw = () => {
      context.fillStyle = 'rgba(8,5,18,.14)';
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.fillStyle = '#a855f7';
      context.font = '11px monospace';
      drops.forEach((y, index) => {
        context.fillText(index % 3 ? '1' : '0', index * 18, y);
        drops[index] = y > canvas.height + Math.random() * 600 ? -20 : y + 1.2;
      });
      animation = requestAnimationFrame(draw);
    };
    resize(); draw(); window.addEventListener('resize', resize);
    return () => { cancelAnimationFrame(animation); window.removeEventListener('resize', resize); };
  }, []);
  return <><canvas id="dataRain" ref={canvasRef} /><div className="scanlines" /></>;
}

function App() {
  return <main>
    <DataRain />
    <section className="hero" id="home"><Radar /><div className="hero-inner">
      <h1 className="hero-title">TENHA ACESSO TODOS OS DIAS DE 12 A 15 NOVAS OFERTAS <em>ESCALADAS</em> DE NUTRA E INFO!</h1>
      <p className="hero-sub">Na ScaleAds você tem acesso a mais de 250 ofertas ativas e com cloacker quebrado! <span className="marker-white">Atualizamos diariamente.</span></p>
      <MainPlayer /><div className="hctas"><a href="#planos" className="btn-p">Quero espionar agora</a></div>
    </div></section>
    <Testimonials /><Dashboard /><Offers /><Countries /><Plans /><Guarantee />
  </main>;
}

export default App;