import './style.css';

// ============================================================
// ここを自分の情報に書き換えてください
const oshi = {
  name:  '映画ドラえもん',
  catchcopy: '子供から大人まで楽しめる、夢と冒険の世界',

  description:
    '藤子・F・不二雄の人気漫画「ドラえもん」を原作とした日本のアニメ映画シリーズ。未来から来た猫型ロボット・ドラえもんが、主人公であるのび太と一緒に様々な冒険を繰り広げる。子供から大人まで幅広い世代に愛されている',
  imageUrl: "",
  genre: 'アニメ',
  since: '1979年~2026年（現在）',
}

const points = [
  {label: 'ひみつ道具', text: '22世紀の科学技術で作られた未来の道具。「タイムマシン」や「もしもボックス」など、物語の中で様々なトラブルを解決するために使われる。'},
  {label: '友情と成長', text: 'のび太とドラえもんの友情を中心に、のび太が様々な困難を乗り越えて成長していく姿が描かれる。'},
  {label: '夢と冒険', text: '劇場版ならではのスケールで、のび太たちが未知の世界や未来の都市など、様々な場所で冒険を繰り広げる。'}
]

const picks = [
  {title: 'ドラえもん のび太の新・日本誕生', 
    year: '2016', 
    note: 'のび太がタイムマシンで過去に行き、原始時代の日本を舞台に冒険する物語。1989年に公開された「ドラえもん のび太の日本誕生」のリメイク作品で、映像やキャラクターデザインが現代風にバージョンアップしている。新ドラ映画の中でも特に人気の高い作品の一つ。'},

  {title: 'ドラえもん のび太のひみつ道具博物館', 
    year: '2013', 
    note: 'ある日、昼寝をしていたドラえもんは謎の男・怪盗DXに大切な鈴を盗まれてしまう。取り戻すためにものび太たちと一緒に22世紀のひみつ道具博物館へ一緒に冒険する物語。完全オリジナルストーリーで、過去に登場したひみつ道具が多数登場し、ファンにはたまらない作品。'},

  {title: 'ドラえもん 南極カチコチ大冒険', 
    year: '2017', 
    note: 'のび太たちが南極で氷漬けになった不思議なリングを発見し、そこから始まる冒険物語。これまでと製作陣が一変し、巧妙な伏線など、これまでのドラ映画にはない新しい要素が盛り込まれている。'},

  {title: 'ドラえもん 新・のび太と鉄人兵団', 
    year: '2011', 
    note: 'のび太が未来のロボット兵団と戦う物語。1986年に公開された「ドラえもん のび太と鉄人兵団」のリメイク作品。映像やキャラクターデザインが現代風にバージョンアップしている。敵ロボットのしゅうげk、戦闘シーンの緊迫感がたまらなく、アクションシーンの動きの疾走感、爽快感がこれまでのドラ映画の中でもトップクラスと感じる。'},

    {title: 'ドラえもん のび太の新恐竜',
      year: '2020',
      note: '完全オリジナルストーリー。のび太が化石発掘体験で見つけた化石をタイムふろしきを使って孵化させると、双子の恐竜が誕生する。過去作品「ドラえもん のび太の恐竜」のオマージュ描写もあり、新旧ファン両方が楽しめる作品。'
    }


]

// ============================================================
// コンポーネント（基本的に変更不要）
// ============================================================

function Hero() {
  return (
    <section className="hero">
      {oshi.imageUrl && (
        <div className="hero-image-wrap">
          <img className="hero-image" src={oshi.imageUrl} alt={oshi.name} />
          <div className="hero-image-overlay" />
        </div>
      )}
      <div className="hero-content">
        <p className="hero-genre">{oshi.genre} · since {oshi.since}</p>
        <h1 className="hero-name">{oshi.name}</h1>
        <p className="hero-catchcopy">{oshi.catchcopy}</p>
      </div>
    </section>
  );
}

function Description() {
  return (
    <section className="section">
      <h2 className="section-title">About</h2>
      <p className="description-text">{oshi.description}</p>
    </section>
  );
}

function Points() {
  return (
    <section className="section">
      <h2 className="section-title">推しポイント</h2>
      <div className="points-list">
        {points.map((p) => (
          <div key={p.label} className="point-item">
            <span className="point-label">{p.label}</span>
            <p className="point-text">{p.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Picks() {
  return (
    <section className="section">
      <h2 className="section-title">My Picks</h2>
      <div className="picks-grid">
        {picks.map((item, i) => (
          <div key={i} className="pick-card">
            <span className="pick-number">0{i + 1}</span>
            <h3 className="pick-title">{item.title}</h3>
            <p className="pick-year">{item.year}</p>
            <p className="pick-note">{item.note}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function App() {
  return (
    <div className="page">
      <Hero />
      <main className="container">
        <Description />
        <Points />
        <Picks />
      </main>
      <footer className="footer">
        <p>My Favorite · {oshi.name}</p>
      </footer>
    </div>
  );
}

export default App;
