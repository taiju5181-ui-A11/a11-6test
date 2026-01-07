import { useState, useEffect } from 'react';
import { Menu, X, TrendingUp, Shield, BookOpen, AlertTriangle, Calculator, ExternalLink, Snowflake } from 'lucide-react';

interface NewsItem {
  title: string;
  url: string;
  time_published: string;
  summary: string;
  overall_sentiment_label: string;
  overall_sentiment_score: number;
}

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [marketNews, setMarketNews] = useState<NewsItem[]>([]);
  const [isLoadingNews, setIsLoadingNews] = useState(true);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  useEffect(() => {
    const fetchMarketNews = async () => {
      try {
        const apiKey = '37GYWYXDCV740Q65';
        const response = await fetch(
          `https://www.alphavantage.co/query?function=NEWS_SENTIMENT&topics=financial_markets,economy_macro,cryptocurrency&limit=7&apikey=${apiKey}`
        );
        const data = await response.json();

        if (data.feed) {
          setMarketNews(data.feed.slice(0, 7));
        }
      } catch (error) {
        console.error('ニュース取得エラー:', error);
      } finally {
        setIsLoadingNews(false);
      }
    };

    fetchMarketNews();
  }, []);

  const getSentimentColor = (label: string) => {
    switch (label) {
      case 'Bullish':
        return 'text-green-600 bg-green-50';
      case 'Bearish':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const formatDate = (dateString: string) => {
    const year = dateString.substring(0, 4);
    const month = dateString.substring(4, 6);
    const day = dateString.substring(6, 8);
    const hour = dateString.substring(9, 11);
    const minute = dateString.substring(11, 13);
    return `${year}/${month}/${day} ${hour}:${minute}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-50">
      <div className="fixed inset-0 pointer-events-none">
        <Snowflake className="absolute top-20 left-10 text-blue-200 opacity-30 w-8 h-8 animate-pulse" />
        <Snowflake className="absolute top-40 right-20 text-blue-300 opacity-20 w-6 h-6 animate-pulse" />
        <Snowflake className="absolute top-60 left-1/4 text-blue-200 opacity-25 w-10 h-10 animate-pulse" />
        <Snowflake className="absolute bottom-40 right-1/3 text-blue-300 opacity-20 w-7 h-7 animate-pulse" />
      </div>

      <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-md z-50 border-b-2 border-blue-100">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center max-w-6xl">
          <div className="text-xl md:text-2xl font-bold tracking-wider bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-700 bg-clip-text text-transparent">
            ❄️ Winter start for crypto assets
          </div>

          <nav className="hidden md:block">
            <ul className="flex gap-8">
              <li><button onClick={() => scrollToSection('fx')} className="hover:text-cyan-600 transition-colors font-medium text-gray-700">FXとは</button></li>
              <li><button onClick={() => scrollToSection('crypto')} className="hover:text-cyan-600 transition-colors font-medium text-gray-700">暗号資産とは</button></li>
              <li><button onClick={() => scrollToSection('trading')} className="hover:text-cyan-600 transition-colors font-medium text-gray-700">取引方法</button></li>
              <li><button onClick={() => scrollToSection('platforms')} className="hover:text-cyan-600 transition-colors font-medium text-gray-700">おすすめ</button></li>
              <li><button onClick={() => scrollToSection('news')} className="hover:text-cyan-600 transition-colors font-medium text-gray-700">市場ニュース</button></li>
            </ul>
          </nav>

          <button
            className="md:hidden text-3xl"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden bg-white border-t">
            <ul className="flex flex-col py-4">
              <li><button onClick={() => scrollToSection('fx')} className="w-full text-left px-6 py-3 hover:bg-blue-50">FXとは</button></li>
              <li><button onClick={() => scrollToSection('crypto')} className="w-full text-left px-6 py-3 hover:bg-blue-50">暗号資産とは</button></li>
              <li><button onClick={() => scrollToSection('trading')} className="w-full text-left px-6 py-3 hover:bg-blue-50">取引方法</button></li>
              <li><button onClick={() => scrollToSection('platforms')} className="w-full text-left px-6 py-3 hover:bg-blue-50">おすすめ</button></li>
              <li><button onClick={() => scrollToSection('news')} className="w-full text-left px-6 py-3 hover:bg-blue-50">市場ニュース</button></li>
            </ul>
          </nav>
        )}
      </header>

      <section className="h-screen relative flex items-center justify-center text-center text-white">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(/winter-landscape-4619621_1280.jpg)',
            backgroundPosition: 'center center'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/70 via-cyan-900/65 to-slate-900/70" />
        <div className="relative z-10 px-6">
          <div className="mb-6">
            <Snowflake className="w-16 h-16 mx-auto text-cyan-300 animate-pulse" />
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-wider mb-4">Winter start for</h1>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-cyan-200">crypto assets</h2>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">FXと暗号資産の歴史、取引方法、リスクと注意点を学べるサイト</p>
          <button
            onClick={() => scrollToSection('fx')}
            className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-10 py-4 rounded-full transition-all transform hover:scale-105 shadow-xl"
          >
            学習を始める ❄️
          </button>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-50">
        <div className="container mx-auto px-6 text-center max-w-5xl">
          <h2 className="text-4xl font-bold mb-8 text-gray-800">このサイトについて</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-12">
            FX(外国為替証拠金取引)と暗号資産は、現代の投資手段として注目を集めています。<br />
            このサイトでは、初心者の方でも理解できるよう、基礎知識から実践的な取引方法、<br />
            そして重要なリスク管理まで、包括的に学ぶことができます。
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="bg-white p-6 rounded-xl shadow-lg border-2 border-blue-100 hover:border-cyan-300 transition-all">
              <BookOpen className="w-12 h-12 text-cyan-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-gray-800">基礎から学ぶ</h3>
              <p className="text-gray-600">FXと暗号資産の基本概念を丁寧に解説</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg border-2 border-blue-100 hover:border-cyan-300 transition-all">
              <TrendingUp className="w-12 h-12 text-cyan-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-gray-800">取引方法</h3>
              <p className="text-gray-600">実践的な取引手法とテクニックを習得</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg border-2 border-blue-100 hover:border-cyan-300 transition-all">
              <Shield className="w-12 h-12 text-cyan-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-gray-800">リスク管理</h3>
              <p className="text-gray-600">安全に取引するための注意点を理解</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-red-50 via-orange-50 to-red-50 border-y-4 border-red-200">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="bg-white rounded-xl shadow-xl p-8 border-l-8 border-red-500">
            <h2 className="text-3xl font-bold mb-6 text-red-600 flex items-center">
              <AlertTriangle className="mr-3" />
              重要事項 - リスクについて
            </h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-gray-800 leading-relaxed">
                仮想通貨・FX取引には価格変動リスクが伴います。投資判断は自己責任で行い、
                余裕資金の範囲内で取引することを強くおすすめします。特に初心者の方は少額から始め、
                十分な知識を身につけてから本格的な取引を行うようにしましょう。
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="fx" className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">FXとは</h2>
          <div className="prose prose-lg max-w-none">
            <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-8 rounded-xl mb-8 border-2 border-blue-200">
              <p className="text-lg leading-relaxed text-gray-800">
                FXとは、「外国為替証拠金取引(Foreign eXchange)」の略で、異なる2つの国の通貨を売買し、その価格差(為替差益)で利益を得る金融商品のことです。証拠金と呼ばれる一定の資金を元手に、手持ち資金の何倍もの金額を取引できる「レバレッジ」という仕組みがあります。
              </p>
            </div>

            <h3 className="text-2xl font-bold mb-6 text-gray-800">主な特徴</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              <div className="bg-white border-2 border-cyan-200 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                <h4 className="text-xl font-semibold mb-3 text-cyan-700">レバレッジ効果</h4>
                <p className="text-gray-700">預けた証拠金の何倍もの金額を取引できます。利益を大きく狙える反面、損失が大きくなるリスクもあります。</p>
              </div>
              <div className="bg-white border-2 border-cyan-200 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                <h4 className="text-xl font-semibold mb-3 text-cyan-700">24時間取引</h4>
                <p className="text-gray-700">土日を除くほぼ24時間、取引が可能です。自分のライフスタイルに合わせて取引ができます。</p>
              </div>
              <div className="bg-white border-2 border-cyan-200 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                <h4 className="text-xl font-semibold mb-3 text-cyan-700">多様な利益の狙い方</h4>
                <p className="text-gray-700">為替差益とスワップポイント(金利差)の2つの方法で利益を狙うことができます。</p>
              </div>
              <div className="bg-white border-2 border-cyan-200 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                <h4 className="text-xl font-semibold mb-3 text-cyan-700">ロスカット</h4>
                <p className="text-gray-700">損失が一定の基準を超えた場合に、自動的に損切りされる仕組みです。証拠金の維持率によって決まります。</p>
              </div>
            </div>

            <h3 className="text-2xl font-bold mb-6 text-gray-800">FXの歴史</h3>
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-8 rounded-xl mb-8 border-2 border-blue-200">
              <div className="space-y-6">
                <div className="border-l-4 border-cyan-600 pl-6">
                  <h4 className="text-xl font-semibold mb-2 text-gray-800">1998年:日本の個人向けFX取引の開始</h4>
                  <p className="text-gray-700">外国為替及び外国貿易法(外為法)が改正され、証券会社などが個人向けのFX取引サービスを開始しました。それまではプロの世界だった外国為替取引が、個人でも行えるようになりました。</p>
                </div>
                <div className="border-l-4 border-cyan-600 pl-6">
                  <h4 className="text-xl font-semibold mb-2 text-gray-800">取引が身近になるための工夫</h4>
                  <p className="text-gray-700">プロの取引単位(例:100万通貨単位)から、個人投資家が参加しやすいように取引単位が引き下げられました(例:1,000通貨単位、1万通貨単位)。</p>
                </div>
                <div className="border-l-4 border-cyan-600 pl-6">
                  <h4 className="text-xl font-semibold mb-2 text-gray-800">業界の発展と健全化</h4>
                  <p className="text-gray-700">個人向けサービス開始後、市場規模は急拡大しました。黎明期には悪質な業者も存在しましたが、規制の強化によって健全性が高まりました。</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="crypto" className="py-24 bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">暗号資産とは</h2>
          <div className="prose prose-lg max-w-none">
            <div className="bg-white p-8 rounded-xl shadow-lg mb-8 border-2 border-cyan-200">
              <p className="text-lg leading-relaxed text-gray-800">
                インターネット上でやり取りされる電子的な資産で、国家が発行する法定通貨とは異なります。ブロックチェーン技術を基盤とし、特定の管理者がいないという特徴があります。ビットコインやイーサリアムが代表的で、専門の取引所を介して法定通貨と交換したり、決済に利用したりできます。
              </p>
            </div>

            <h3 className="text-2xl font-bold mb-6 text-gray-800">主な特徴</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              <div className="bg-white border-2 border-blue-200 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                <h4 className="text-xl font-semibold mb-3 text-blue-700">デジタルデータ</h4>
                <p className="text-gray-700">物理的な形を持たず、インターネット上でのみ存在し、取引されます。</p>
              </div>
              <div className="bg-white border-2 border-blue-200 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                <h4 className="text-xl font-semibold mb-3 text-blue-700">発行主体がいない</h4>
                <p className="text-gray-700">特定の国や中央銀行が発行・管理する通貨ではありません。</p>
              </div>
              <div className="bg-white border-2 border-blue-200 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                <h4 className="text-xl font-semibold mb-3 text-blue-700">ブロックチェーン技術</h4>
                <p className="text-gray-700">取引記録が分散型台帳に記録され、改ざんが非常に困難な仕組みです。</p>
              </div>
              <div className="bg-white border-2 border-blue-200 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                <h4 className="text-xl font-semibold mb-3 text-blue-700">価格変動</h4>
                <p className="text-gray-700">需給バランスなどによって価格が大きく変動する傾向があります。</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="trading" className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">取引方法</h2>

          <div className="mb-16">
            <h3 className="text-3xl font-bold mb-8 text-gray-800">トレードスタイル</h3>
            <div className="overflow-x-auto rounded-xl shadow-lg">
              <table className="w-full bg-white overflow-hidden">
                <thead className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left">スタイル名</th>
                    <th className="px-6 py-4 text-left">保有期間</th>
                    <th className="px-6 py-4 text-left">特徴</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr className="hover:bg-cyan-50 transition-colors">
                    <td className="px-6 py-4 font-semibold text-cyan-700">スキャルピング</td>
                    <td className="px-6 py-4">数秒〜数分</td>
                    <td className="px-6 py-4">ごく短時間で小さな利益を積み重ねる手法。高い集中力が必要で、取引回数が非常に多い。</td>
                  </tr>
                  <tr className="hover:bg-cyan-50 transition-colors">
                    <td className="px-6 py-4 font-semibold text-cyan-700">デイトレード</td>
                    <td className="px-6 py-4">数分〜数時間</td>
                    <td className="px-6 py-4">その日のうちに取引を完結させる手法。就寝中の為替変動リスクがなく、比較的リスクを抑えやすい。</td>
                  </tr>
                  <tr className="hover:bg-cyan-50 transition-colors">
                    <td className="px-6 py-4 font-semibold text-cyan-700">スイングトレード</td>
                    <td className="px-6 py-4">数日〜数週間</td>
                    <td className="px-6 py-4">数日から数週間の相場の波を狙う手法。頻繁に相場を見る必要がないため、日中忙しい人にも人気。</td>
                  </tr>
                  <tr className="hover:bg-cyan-50 transition-colors">
                    <td className="px-6 py-4 font-semibold text-cyan-700">ポジショントレード</td>
                    <td className="px-6 py-4">数ヶ月〜数年</td>
                    <td className="px-6 py-4">長期的な相場の流れを重視する手法。スワップポイント(金利差)による利益も期待できる。</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section id="platforms" className="py-24 bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-50">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">おすすめ取引所・証券会社</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-xl border-2 border-cyan-200 hover:border-cyan-400 transition-all">
              <div className="mb-4">
                <span className="bg-cyan-100 text-cyan-700 px-3 py-1 rounded-full text-sm font-semibold">FX</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">GMOクリック証券</h3>
              <p className="text-gray-700 mb-6">圧倒的な取引シェアと充実した分析ツール。コスト重視の方におすすめです。</p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-gray-700">
                  <span className="text-cyan-600 mr-2">✓</span>
                  取引量国内トップクラス
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="text-cyan-600 mr-2">✓</span>
                  高性能チャート
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="text-cyan-600 mr-2">✓</span>
                  少額から取引可能
                </li>
              </ul>
              <a
                href="https://www.click-sec.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-6 py-3 rounded-full transition-all transform hover:scale-105 shadow-md"
              >
                公式サイトをチェック
                <ExternalLink className="ml-2 w-4 h-4" />
              </a>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-xl border-2 border-blue-200 hover:border-blue-400 transition-all">
              <div className="mb-4">
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">FX</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">DMM FX</h3>
              <p className="text-gray-700 mb-6">大手の信頼性と低コストを実現。初心者から上級者まで幅広く対応する総合FX会社です。</p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-gray-700">
                  <span className="text-blue-600 mr-2">✓</span>
                  業界最狭水準スプレッド
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="text-blue-600 mr-2">✓</span>
                  24時間サポート
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="text-blue-600 mr-2">✓</span>
                  高機能取引ツール
                </li>
              </ul>
              <a
                href="https://fx.dmm.com/lp/nmktg/lp0907open/?utm_source=affiliate&utm_medium=a8&utm_campaign=a8_trade_general&advertiser=12&admage_dmm_fintech_xuid=12,6,326,xuidx9a251de2b3x1af"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white px-6 py-3 rounded-full transition-all transform hover:scale-105 shadow-md"
              >
                公式サイトをチェック
                <ExternalLink className="ml-2 w-4 h-4" />
              </a>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-xl border-2 border-amber-200 hover:border-amber-400 transition-all">
              <div className="mb-4">
                <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-sm font-semibold">暗号資産</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">bitbank(ビットバンク)</h3>
              <p className="text-gray-700 mb-6">取引手数料の安さと使いやすさを両立。本格的な取引を始めたい方に最適な環境を提供します。</p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-gray-700">
                  <span className="text-amber-600 mr-2">✓</span>
                  業界最狭クラスのスプレッド
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="text-amber-600 mr-2">✓</span>
                  板取引で低コスト
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="text-amber-600 mr-2">✓</span>
                  シンプルなアプリ
                </li>
              </ul>
              <a
                href="https://bitbank.cc/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white px-6 py-3 rounded-full transition-all transform hover:scale-105 shadow-md"
              >
                公式サイトをチェック
                <ExternalLink className="ml-2 w-4 h-4" />
              </a>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-xl border-2 border-green-200 hover:border-green-400 transition-all">
              <div className="mb-4">
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">暗号資産</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Coincheck(コインチェック)</h3>
              <p className="text-gray-700 mb-6">直感的な操作性で初めてでも迷わない。豊富なサービスで長く使える取引所です。</p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-gray-700">
                  <span className="text-green-600 mr-2">✓</span>
                  初心者向けUI
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="text-green-600 mr-2">✓</span>
                  20種類以上の通貨
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="text-green-600 mr-2">✓</span>
                  積立・ステーキング対応
                </li>
              </ul>
              <a
                href="https://coincheck.com/ja/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-6 py-3 rounded-full transition-all transform hover:scale-105 shadow-md"
              >
                公式サイトをチェック
                <ExternalLink className="ml-2 w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="news" className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">市場ニュース & センチメント</h2>
          <p className="text-center text-gray-600 mb-12">Alpha Vantage APIによるリアルタイム金融市場情報</p>

          {isLoadingNews ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-cyan-500 border-t-transparent"></div>
              <p className="mt-4 text-gray-600">ニュースを読み込み中...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {marketNews.map((news, index) => (
                <div key={index} className="bg-gradient-to-br from-white to-blue-50 p-6 rounded-xl shadow-lg border-2 border-blue-100 hover:border-cyan-300 transition-all hover:shadow-xl">
                  <div className="mb-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getSentimentColor(news.overall_sentiment_label)}`}>
                      {news.overall_sentiment_label}
                    </span>
                    <span className="ml-2 text-xs text-gray-500">{formatDate(news.time_published)}</span>
                  </div>
                  <h3 className="text-lg font-bold mb-3 text-gray-800 line-clamp-2">{news.title}</h3>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-3">{news.summary}</p>
                  <a
                    href={news.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-cyan-600 hover:text-cyan-700 font-semibold text-sm transition-colors"
                  >
                    続きを読む
                    <ExternalLink className="ml-1 w-3 h-3" />
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-gray-100 via-slate-100 to-gray-100 border-y-2 border-gray-300">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="bg-white rounded-xl shadow-lg p-8 border-l-8 border-gray-600">
            <h2 className="text-3xl font-bold mb-6 text-gray-800">免責事項</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                当サイトに掲載されている情報は、各事業者から提供を受けた情報または公開情報をもとに作成しています。
                情報の正確性には細心の注意を払っていますが、その内容を保証するものではありません。
              </p>
              <p>
                仮想通貨・FX取引には価格変動リスクがあり、元本を保証するものではありません。
                取引の判断はご自身の責任で行ってください。
              </p>
              <p>
                キャンペーンや特典は各事業者が実施するものです。詳細は必ず各社の公式サイトでご確認ください。
              </p>
              <p>
                当サイトは情報提供を目的としており、取引の代理・媒介・斡旋等を行うものではありません。
                取引に関するトラブルは、利用者と事業者間で解決していただくこととなります。
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gradient-to-b from-slate-900 to-blue-900 text-gray-300 py-12">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                <Snowflake className="mr-2 text-cyan-400" />
                Winter start for crypto assets
              </h3>
              <p className="text-sm">初心者のための包括的な学習サイト</p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">コンテンツ</h4>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => scrollToSection('fx')} className="hover:text-cyan-400 transition-colors">FXとは</button></li>
                <li><button onClick={() => scrollToSection('crypto')} className="hover:text-cyan-400 transition-colors">暗号資産とは</button></li>
                <li><button onClick={() => scrollToSection('trading')} className="hover:text-cyan-400 transition-colors">取引方法</button></li>
                <li><button onClick={() => scrollToSection('platforms')} className="hover:text-cyan-400 transition-colors">おすすめ取引所</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">注意事項</h4>
              <p className="text-sm">このサイトは教育目的で作成されています。実際の取引は自己責任で行ってください。</p>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center">
            <p className="text-sm">© 2025 Winter start for crypto assets | All Rights Reserved</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
