const drinks = [
  { name: "凪ブレンド", note: "深煎り｜黒糖、カカオ、長い余韻", price: "680" },
  { name: "本日のシングルオリジン", note: "浅〜中煎り｜豆の個性を丁寧に", price: "720〜" },
  { name: "水出し珈琲", note: "12時間抽出｜やわらかな甘み", price: "750" },
  { name: "自家製ジンジャーエール", note: "生姜、きび糖、季節の柑橘", price: "700" },
];

export default function Home() {
  return (
    <main>
      <div className="sample">サンプル・試作品｜架空の喫茶店を想定した自主制作サイトです</div>
      <header>
        <a className="logo" href="#top" aria-label="喫茶 凪 トップへ"><b>凪</b><span>KISSA NAGI</span></a>
        <nav aria-label="メインメニュー">
          <a href="#about">凪について</a><a href="#menu">お品書き</a><a href="#season">季節の菓子</a><a href="#access">店舗案内</a>
        </nav>
        <a className="reserve-link" href="#access">席のご案内 <span>↗</span></a>
      </header>

      <section className="hero" id="top">
        <img src="./cafe-hero.png" alt="珈琲と季節の和菓子が置かれた静かな木のカウンター" />
        <div className="hero-overlay" />
        <div className="hero-copy">
          <p>COFFEE · SWEETS · STILLNESS</p>
          <h1>珈琲と、<br />余白。</h1>
          <span>慌ただしい一日の途中に、<br />静けさを取り戻す一杯を。</span>
        </div>
        <div className="open-card"><small>本日の営業時間</small><strong>10:00 — 18:00</strong><span>水・木 定休</span></div>
        <a className="scroll" href="#about">SCROLL <i>↓</i></a>
      </section>

      <section className="about section" id="about">
        <p className="number">一</p>
        <div className="section-label">ABOUT NAGI</div>
        <div className="about-grid">
          <h2>
            <span className="heading-line"><span className="heading-part">ひと息つくことを、</span></span>
            <span className="heading-line"><span className="heading-part">大切な習慣に。</span></span>
          </h2>
          <div>
            <p>喫茶 凪は、街の小さな路地にある珈琲店です。豆の輪郭を引き出す一杯と、その日の空気に似合う季節の菓子をご用意しています。</p>
            <p>話したい日も、黙っていたい日も。ここに流れる時間が、あなたの日常に小さな凪をつくりますように。</p>
          </div>
        </div>
      </section>

      <section className="philosophy">
        <div className="vertical-title"><span>OUR CRAFT</span><b>一杯を、急がない。</b></div>
        <div className="craft-grid">
          <article><span>01</span><h3>豆を選ぶ</h3><p>季節に合わせて、香りと余韻の異なる豆を少量ずつ仕入れます。</p></article>
          <article><span>02</span><h3>火を入れる</h3><p>豆の水分と個性を見ながら、店内でゆっくりと焙煎します。</p></article>
          <article><span>03</span><h3>一杯を淹れる</h3><p>湯温と速度を整え、目の前の一杯にちょうどよい味へ。</p></article>
        </div>
      </section>

      <section className="menu section" id="menu">
        <p className="number">二</p>
        <div className="menu-head"><div><div className="section-label">MENU</div><h2>今日の一杯。</h2></div><p>珈琲豆は季節によって変わります。<br />お好みの味わいをお聞かせください。</p></div>
        <div className="menu-list">
          {drinks.map((drink) => <div className="menu-row" key={drink.name}><div><h3>{drink.name}</h3><p>{drink.note}</p></div><strong>¥{drink.price}</strong></div>)}
        </div>
        <p className="tax">すべて税込価格です。珈琲豆（100g〜）もお持ち帰りいただけます。</p>
      </section>

      <section className="season" id="season">
        <div className="season-mark"><span>葉月</span><small>AUGUST</small></div>
        <div className="season-copy"><div className="section-label">SEASONAL SWEET</div><h2><span className="heading-line"><span className="heading-part">無花果と白あんの</span></span><span className="heading-line"><span className="heading-part">小さな最中。</span></span></h2><p>熟した無花果を、白あんとほんの少しの赤ワインで炊きました。香ばしい最中皮に、ご注文ごとにお詰めします。</p><div className="price"><b>季節の菓子</b><strong>¥520</strong><span>珈琲とのセット −¥100</span></div></div>
      </section>

      <section className="access section" id="access">
        <p className="number">三</p>
        <div className="access-grid">
          <div><div className="section-label">SHOP INFORMATION</div><h2><span className="heading-line"><span className="heading-part">路地を曲がった、</span></span><span className="heading-line"><span className="heading-part">静かな一角で。</span></span></h2><p className="lead">6席だけの小さな店です。おひとりでも、どうぞ気兼ねなく。</p></div>
          <dl>
            <div><dt>住所</dt><dd>東京都台東区谷中0-0-0</dd></div><div><dt>営業時間</dt><dd>10:00 — 18:00</dd></div><div><dt>定休日</dt><dd>水曜日・木曜日</dd></div><div><dt>アクセス</dt><dd>千駄木駅より徒歩6分</dd></div><div><dt>お支払い</dt><dd>現金・各種キャッシュレス</dd></div>
          </dl>
        </div>
        <div className="notice">※この店舗名・住所・営業情報はポートフォリオ用の架空情報です。</div>
      </section>

      <footer><a className="logo footer-logo" href="#top"><b>凪</b><span>KISSA NAGI</span></a><p>珈琲と、余白。<br />架空店舗のポートフォリオサイト</p><div><a href="#menu">MENU</a><a href="#access">ACCESS</a><a href="mailto:sample@example.com">CONTACT</a></div><small>© 2026 KISSA NAGI — SAMPLE / PROTOTYPE</small></footer>
    </main>
  );
}
