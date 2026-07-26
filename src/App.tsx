import React, { useState } from 'react';
import { 
  Globe, 
  Landmark, 
  Search, 
  Award, 
  CheckCircle2, 
  XCircle, 
  Info,
  Clock,
  MapPin,
  Sparkles,
  BookOpen,
  ChevronRight,
  RotateCcw
} from 'lucide-react';

interface OverseasCountry {
  country: string;
  count: string;
  flag: string;
}

interface OverviewData {
  domesticTotal: string;
  nationalTreasures: number;
  treasures: number;
  unescoHeritage: number;
  overseasTotal: string;
  topOverseasCountries: OverseasCountry[];
}

interface EraItem {
  era: string;
  artifactCount: number;
  level: string;
  description: string;
  highlighted?: boolean;
}

interface Artifact {
  id: number;
  name: string;
  era: string;
  category: string;
  location: string;
  isOverseas: boolean;
  image: string;
  description: string;
}

interface QuizItem {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

// --- MOCK DATA ---
const OVERVIEW_DATA: OverviewData = {
  domesticTotal: "340,000+",
  nationalTreasures: 350,
  treasures: 2300,
  unescoHeritage: 16,
  overseasTotal: "246,300+",
  topOverseasCountries: [
    { country: "일본", count: "104,000+", flag: "🇯🇵" },
    { country: "미국", count: "62,000+", flag: "🇺🇸" },
    { country: "독일", count: "13,000+", flag: "🇩🇪" },
    { country: "중국", count: "12,000+", flag: "🇨🇳" },
    { country: "영국/프랑스", count: "15,000+", flag: "🇬🇧🇫🇷" },
  ]
};

const ERA_DATA: EraItem[] = [
  { era: "선사시대", artifactCount: 15, level: "보통", description: "고인돌, 빗살무늬토기 등 주로 매장/발굴 유물 중심." },
  { era: "고구려", artifactCount: 3, level: "극소수 (최저)", description: "잦은 전쟁과 영토 대부분이 북한/중국에 위치해 남아있는 유물이 극히 적음.", highlighted: true },
  { era: "백제", artifactCount: 12, level: "적음", description: "전황 파괴와 도굴 등으로 남아있는 유물이 많지 않음 (무령왕릉 등 제한적)." },
  { era: "신라/통일신라", artifactCount: 35, level: "많음", description: "경주 일대 미발굴 고분 및 석조 미술품, 불교 유물이 다수 보존됨." },
  { era: "가야/발해", artifactCount: 5, level: "매우 적음", description: "발해는 영토 특성, 가야는 신라 흡수로 인해 독립 유물이 적음." },
  { era: "고려시대", artifactCount: 45, level: "보통/많음", description: "고려청자, 불화, 금속활자 등 정교한 미술품이 전해짐." },
  { era: "조선시대", artifactCount: 95, level: "최다 (최고)", description: "가장 최근의 왕조로 기록유산, 백자, 궁궐 건축, 민화 등 압도적인 수량 보존.", highlighted: true },
];

const ARTIFACTS: Artifact[] = [
  {
    id: 1,
    name: "금동미륵보살반가사유상 (국보 제83호)",
    era: "삼국시대 (신라/백제 추정)",
    category: "국보",
    location: "국립중앙박물관 (서울)",
    isOverseas: false,
    image: "https://images.unsplash.com/photo-1599707367072-cd6ada2bc375?auto=format&fit=crop&q=80&w=600",
    description: "뛰어난 조형미와 온화한 미소로 한국 불교조각의 최고 걸작으로 꼽힙니다."
  },
  {
    id: 2,
    name: "훈민정음 해례본 (국보 제70호 / 유네스코)",
    era: "조선시대",
    category: "국보 / 유네스코 기록유산",
    location: "간송미술관 (서울)",
    isOverseas: false,
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=600",
    description: "한글의 창제 원리와 사용법을 명확히 설명한 유일무이한 기록유산입니다."
  },
  {
    id: 3,
    name: "직지심체요절 (유네스코)",
    era: "고려시대",
    category: "유네스코 기록유산 / 국외문화재",
    location: "프랑스 국립도서관 (파리)",
    isOverseas: true,
    image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=600",
    description: "세계에서 가장 오래된 금속활자 인쇄본으로 현재 프랑스 국립도서관에 소장되어 있습니다."
  },
  {
    id: 4,
    name: "백제 금동대향로 (국보 제287호)",
    era: "백제",
    category: "국보",
    location: "국립부여박물관 (부여)",
    isOverseas: false,
    image: "https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?auto=format&fit=crop&q=80&w=600",
    description: "백제 금속공예 기술의 정점을 보여주는 완성도 높은 향로입니다."
  },
  {
    id: 5,
    name: "수월관음도 (고려불화)",
    era: "고려시대",
    category: "국외문화재",
    location: "일본 가라쓰 자엔사 / 미국 메트로폴리탄 박물관 등",
    isOverseas: true,
    image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=600",
    description: "전 세계에 약 160여 점만 전해지며, 대다수가 일본, 미국, 유럽 박물관에 소장되어 있습니다."
  },
  {
    id: 6,
    name: "경천사 십층석탑 (국보 제86호)",
    era: "고려시대",
    category: "국보",
    location: "국립중앙박물관 (서울)",
    isOverseas: false,
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80&w=600",
    description: "일제강점기 일본으로 무단 반출되었다가 반환되어 현재 국립중앙박물관 로비에 서 있습니다."
  }
];

const QUIZ_DATA: QuizItem[] = [
  {
    question: "세계에서 가장 오래된 금속활자본인 '직지심체요절'은 현재 어느 곳에 보관되어 있을까요?",
    options: ["국립중앙박물관", "프랑스 국립도서관", "미국 메트로폴리탄 미술관", "간송미술관"],
    answer: 1,
    explanation: "직지심체요절은 19세기 말 구한말 공사 플랑시가 수집하여 프랑스로 건너갔으며, 현재 프랑스 국립도서관에 보관되어 있습니다."
  },
  {
    question: "한반도 역사 중 유물이 '가장 적게' 남아있는 시대와 '가장 많이' 남아있는 시대의 조합은?",
    options: [
      "최저: 조선 / 최다: 고구려",
      "최저: 신라 / 최다: 고려",
      "최저: 고구려 / 최다: 조선",
      "최저: 고려 / 최다: 백제"
    ],
    answer: 2,
    explanation: "고구려는 전쟁과 영토 위치(북한/중국) 특성상 유물이 매우 적고, 조선시대는 가장 최근의 왕조로서 압도적으로 많은 유물이 남아있습니다."
  },
  {
    question: "해외로 반출된 한국 문화재(약 24만여 점)가 가장 많이 소재해 있는 국가 1위는 어디일까요?",
    options: ["미국", "독일", "중국", "일본"],
    answer: 3,
    explanation: "일제강점기 등 역사적 수난으로 인해 전체 해외 반출 문화재의 약 40% 이상(10만 점 이상)이 일본에 있습니다."
  }
];

export default function CulturalApp() {
  const [activeTab, setActiveTab] = useState<'overview' | 'timeline' | 'finder' | 'quiz'>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<'all' | 'domestic' | 'overseas'>('all');
  
  // Quiz State
  const [currentQuiz, setCurrentQuiz] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);

  // Artifact Filter
  const filteredArtifacts = ARTIFACTS.filter(item => {
    const matchesSearch = item.name.includes(searchQuery) || item.location.includes(searchQuery) || item.era.includes(searchQuery);
    const matchesCategory = 
      filterCategory === 'all' ? true :
      filterCategory === 'overseas' ? item.isOverseas :
      filterCategory === 'domestic' ? !item.isOverseas : true;
    return matchesSearch && matchesCategory;
  });

  const handleQuizAnswer = (index: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(index);
    if (index === QUIZ_DATA[currentQuiz].answer) {
      setScore(score + 1);
    }
  };

  const handleNextQuiz = () => {
    setSelectedOption(null);
    if (currentQuiz + 1 < QUIZ_DATA.length) {
      setCurrentQuiz(currentQuiz + 1);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuiz(0);
    setSelectedOption(null);
    setShowResult(false);
    setScore(0);
  };

  return (
    <div id="cultural-app-root" className="min-h-screen bg-slate-50 text-slate-800 font-sans pb-12">
      {/* Top Navigation */}
      <header id="main-header" className="bg-indigo-900 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div id="brand-header" className="flex items-center gap-3">
            <Landmark id="header-logo-icon" className="w-8 h-8 text-amber-400" />
            <div>
              <h1 id="app-title" className="text-xl font-bold tracking-tight">K-Culture Heritage Detective</h1>
              <p id="app-subtitle" className="text-xs text-indigo-200">중학생을 위한 한국 문화재 데이터 탐색기</p>
            </div>
          </div>

          <nav id="nav-tabs" className="flex bg-indigo-950/60 p-1 rounded-xl gap-1 border border-indigo-700/50">
            <button
              id="tab-btn-overview"
              onClick={() => setActiveTab('overview')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'overview' ? 'bg-amber-400 text-indigo-950 font-bold shadow' : 'text-indigo-200 hover:text-white'
              }`}
            >
              📊 현황 데이터
            </button>
            <button
              id="tab-btn-timeline"
              onClick={() => setActiveTab('timeline')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'timeline' ? 'bg-amber-400 text-indigo-950 font-bold shadow' : 'text-indigo-200 hover:text-white'
              }`}
            >
              ⏳ 시대별 비교
            </button>
            <button
              id="tab-btn-finder"
              onClick={() => setActiveTab('finder')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'finder' ? 'bg-amber-400 text-indigo-950 font-bold shadow' : 'text-indigo-200 hover:text-white'
              }`}
            >
              📍 소장처 찾기
            </button>
            <button
              id="tab-btn-quiz"
              onClick={() => setActiveTab('quiz')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'quiz' ? 'bg-amber-400 text-indigo-950 font-bold shadow' : 'text-indigo-200 hover:text-white'
              }`}
            >
              🧩 탐정 퀴즈
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      <main id="main-content" className="max-w-6xl mx-auto px-4 mt-8">

        {/* TAB 1: OVERVIEW DASHBOARD */}
        {activeTab === 'overview' && (
          <div id="overview-tab-content" className="space-y-8 animate-fadeIn">
            {/* Banner */}
            <div id="overview-banner" className="bg-gradient-to-r from-indigo-800 to-indigo-600 rounded-2xl p-6 text-white shadow-xl flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="space-y-2">
                <span id="badge-art-study" className="bg-amber-400 text-indigo-950 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                  미술 탐구 학습
                </span>
                <h2 id="banner-heading" className="text-2xl sm:text-3xl font-extrabold">우리 문화재, 지금 어디에 있을까?</h2>
                <p id="banner-description" className="text-indigo-100 text-sm max-w-xl">
                  국내에 보존된 국보·보물부터 세계 각국으로 유출되어 돌아오지 못한 해외 소재 한국 문화재의 실제 데이터를 탐색해 보세요!
                </p>
              </div>
              <div id="overseas-total-card" className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 text-center min-w-[200px]">
                <p className="text-xs text-indigo-200">해외 반출 문화재 총 수</p>
                <p id="stat-overseas-total" className="text-3xl font-black text-amber-300 mt-1">{OVERVIEW_DATA.overseasTotal}</p>
                <p className="text-[10px] text-indigo-200 mt-1">국외소재문화재재단 통계 기준</p>
              </div>
            </div>

            {/* Stats Grid */}
            <div id="stats-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div id="stat-card-domestic" className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 hover:border-indigo-300 transition-all">
                <div className="flex items-center justify-between text-indigo-600 mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">국내 지정유산</span>
                  <Award className="w-5 h-5 text-amber-500" />
                </div>
                <p id="stat-val-domestic" className="text-2xl font-extrabold text-slate-900">{OVERVIEW_DATA.domesticTotal}</p>
                <p className="text-xs text-slate-500 mt-1">국보, 보물, 사적, 천연기념물 등</p>
              </div>

              <div id="stat-card-treasures" className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 hover:border-indigo-300 transition-all">
                <div className="flex items-center justify-between text-indigo-600 mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">국보 / 보물</span>
                  <Landmark className="w-5 h-5 text-indigo-500" />
                </div>
                <p id="stat-val-treasures" className="text-2xl font-extrabold text-slate-900">
                  국보 {OVERVIEW_DATA.nationalTreasures} / 보물 {OVERVIEW_DATA.treasures}
                </p>
                <p className="text-xs text-slate-500 mt-1">최고 가치의 지정 문화유산</p>
              </div>

              <div id="stat-card-unesco" className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 hover:border-indigo-300 transition-all">
                <div className="flex items-center justify-between text-indigo-600 mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">유네스코 세계유산</span>
                  <Globe className="w-5 h-5 text-blue-500" />
                </div>
                <p id="stat-val-unesco" className="text-2xl font-extrabold text-slate-900">{OVERVIEW_DATA.unescoHeritage} 건</p>
                <p className="text-xs text-slate-500 mt-1">세계적으로 인정받은 인류 유산</p>
              </div>

              <div id="stat-card-top-overseas" className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 hover:border-indigo-300 transition-all">
                <div className="flex items-center justify-between text-indigo-600 mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">해외 유출 비율 1위</span>
                  <span className="text-xl">🇯🇵</span>
                </div>
                <p id="stat-val-japan" className="text-2xl font-extrabold text-rose-600">일본 (약 42%)</p>
                <p className="text-xs text-slate-500 mt-1">10만 4천여 점 소재</p>
              </div>
            </div>

            {/* Overseas Distribution Map / Card List */}
            <div id="overseas-distribution-section" className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 id="overseas-title" className="text-lg font-bold text-slate-900">🌏 해외 반출 문화재 주요 소장국 Top 5</h3>
                  <p className="text-xs text-slate-500">어느 나라에 우리 문화재가 가장 많이 가 있을까요?</p>
                </div>
              </div>

              <div id="overseas-countries-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {OVERVIEW_DATA.topOverseasCountries.map((item, idx) => (
                  <div id={`country-card-${idx}`} key={idx} className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center hover:shadow-md transition-all">
                    <div className="text-3xl mb-2">{item.flag}</div>
                    <p className="font-bold text-slate-800">{item.country}</p>
                    <p className="text-lg font-black text-indigo-600 mt-1">{item.count}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: ERA TIMELINE COMPARISON */}
        {activeTab === 'timeline' && (
          <div id="timeline-tab-content" className="space-y-6 animate-fadeIn">
            <div id="timeline-card" className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <div className="mb-6">
                <h3 id="timeline-title" className="text-xl font-bold text-slate-900">⏳ 한국 시대별 문화재 남아있는 수 비교</h3>
                <p className="text-sm text-slate-500 mt-1">
                  역사의 풍파 속에서 어떤 시대의 유물이 가장 적게 남아있고, 또 가장 많이 전해질까요?
                </p>
              </div>

              {/* Visual Bar Chart */}
              <div id="timeline-bars" className="space-y-4">
                {ERA_DATA.map((era, idx) => (
                  <div id={`era-row-${idx}`} key={idx} className="space-y-1">
                    <div className="flex justify-between text-sm font-medium">
                      <span className="flex items-center gap-2">
                        <span className="font-bold text-slate-800">{era.era}</span>
                        {era.highlighted && (
                          <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                            era.era.includes('고구려') ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'
                          }`}>
                            {era.level}
                          </span>
                        )}
                      </span>
                      <span className="text-slate-500 text-xs">{era.description}</span>
                    </div>
                    {/* Bar */}
                    <div className="w-full bg-slate-100 rounded-full h-4 overflow-hidden flex">
                      <div 
                        className={`h-full transition-all duration-500 ${
                          era.era.includes('고구려') ? 'bg-rose-500' :
                          era.era.includes('조선') ? 'bg-emerald-500' : 'bg-indigo-500'
                        }`}
                        style={{ width: `${(era.artifactCount / 95) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Key takeaways */}
              <div id="timeline-takeaways" className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div id="takeaway-least" className="bg-rose-50 p-4 rounded-xl border border-rose-200">
                  <h4 className="font-bold text-rose-900 flex items-center gap-2">
                    <Info className="w-4 h-4 text-rose-600" /> 가장 적게 남아있는 시대: 고구려 / 발해
                  </h4>
                  <p className="text-xs text-rose-800 mt-2 leading-relaxed">
                    수많은 전쟁과 수도 이동, 결정적으로 영토의 대부분이 현재 북한 및 중국 만주 지역에 위치하여 정밀한 조사 및 보존 조치가 어려웠습니다.
                  </p>
                </div>

                <div id="takeaway-most" className="bg-emerald-50 p-4 rounded-xl border border-emerald-200">
                  <h4 className="font-bold text-emerald-900 flex items-center gap-2">
                    <Info className="w-4 h-4 text-emerald-600" /> 가장 많이 남아있는 시대: 조선시대
                  </h4>
                  <p className="text-xs text-emerald-800 mt-2 leading-relaxed">
                    500년간의 철저한 기록 문화(조선왕조실록 등)와 상대적으로 가장 최근 시대여서 건물, 백자, 민화 등 생활 유물이 압도적으로 많이 보존되어 있습니다.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: FIND MUSEUM LOCATION */}
        {activeTab === 'finder' && (
          <div id="finder-tab-content" className="space-y-6 animate-fadeIn">
            {/* Search & Filter Header */}
            <div id="finder-filter-card" className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h3 id="finder-title" className="text-lg font-bold text-slate-900">📍 국보·보물·해외유물 어디에 있을까?</h3>
                  <p className="text-xs text-slate-500">궁금한 문화재 이름이나 소장 박물관을 검색해 보세요.</p>
                </div>

                {/* Filter buttons */}
                <div id="filter-category-group" className="flex bg-slate-100 p-1 rounded-lg gap-1 text-xs">
                  <button 
                    id="filter-btn-all"
                    onClick={() => setFilterCategory('all')}
                    className={`px-3 py-1.5 rounded-md font-medium transition-all ${filterCategory === 'all' ? 'bg-white shadow text-indigo-600 font-bold' : 'text-slate-600'}`}
                  >
                    전체 보기
                  </button>
                  <button 
                    id="filter-btn-domestic"
                    onClick={() => setFilterCategory('domestic')}
                    className={`px-3 py-1.5 rounded-md font-medium transition-all ${filterCategory === 'domestic' ? 'bg-white shadow text-indigo-600 font-bold' : 'text-slate-600'}`}
                  >
                    🇰🇷 국내 박물관
                  </button>
                  <button 
                    id="filter-btn-overseas"
                    onClick={() => setFilterCategory('overseas')}
                    className={`px-3 py-1.5 rounded-md font-medium transition-all ${filterCategory === 'overseas' ? 'bg-white shadow text-indigo-600 font-bold' : 'text-slate-600'}`}
                  >
                    ✈️ 해외 박물관
                  </button>
                </div>
              </div>

              {/* Search Bar */}
              <div className="relative">
                <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                <input 
                  id="artifact-search-input"
                  type="text"
                  placeholder="예: 금동미륵보살반가사유상, 프랑스, 직지, 고려시대..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                />
              </div>
            </div>

            {/* Artifact Cards Grid */}
            <div id="artifacts-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArtifacts.map(item => (
                <div id={`artifact-card-${item.id}`} key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200 flex flex-col justify-between hover:shadow-md transition-all">
                  <div>
                    <div className="relative h-48 bg-slate-100 overflow-hidden">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                      <span className={`absolute top-3 right-3 text-xs px-2.5 py-1 rounded-full font-bold shadow-md ${
                        item.isOverseas ? 'bg-rose-500 text-white' : 'bg-indigo-600 text-white'
                      }`}>
                        {item.isOverseas ? '해외 소장' : '국내 소장'}
                      </span>
                    </div>

                    <div className="p-5 space-y-3">
                      <div>
                        <span className="text-[11px] font-bold text-amber-600 uppercase tracking-wider">{item.category}</span>
                        <h4 className="text-base font-bold text-slate-900 mt-0.5">{item.name}</h4>
                      </div>

                      <div className="space-y-1 text-xs text-slate-600">
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          <span>시대: <strong>{item.era}</strong></span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-indigo-500" />
                          <span className="text-indigo-700 font-bold">{item.location}</span>
                        </div>
                      </div>

                      <p className="text-xs text-slate-500 leading-relaxed border-t border-slate-100 pt-3">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
              {filteredArtifacts.length === 0 && (
                <div id="no-search-results" className="col-span-full bg-white p-8 rounded-2xl text-center border border-slate-200 text-slate-500 text-sm">
                  검색 결과가 없습니다. 다른 검색어나 필터를 시도해보세요.
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: INTERACTIVE QUIZ */}
        {activeTab === 'quiz' && (
          <div id="quiz-tab-content" className="max-w-2xl mx-auto animate-fadeIn">
            <div id="quiz-card" className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
              {!showResult ? (
                <div>
                  {/* Quiz Header */}
                  <div id="quiz-header" className="flex justify-between items-center mb-6 pb-4 border-b border-slate-100">
                    <span id="quiz-progress-badge" className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                      문제 {currentQuiz + 1} / {QUIZ_DATA.length}
                    </span>
                    <span className="text-xs text-slate-400 font-medium">문화재 탐정 자격 시험</span>
                  </div>

                  {/* Question */}
                  <h3 id="quiz-question" className="text-lg font-bold text-slate-900 mb-6">
                    {QUIZ_DATA[currentQuiz].question}
                  </h3>

                  {/* Options */}
                  <div id="quiz-options-group" className="space-y-3 mb-6">
                    {QUIZ_DATA[currentQuiz].options.map((option, idx) => {
                      let btnStyle = "bg-slate-50 border-slate-200 hover:bg-indigo-50 hover:border-indigo-200 text-slate-800";
                      
                      if (selectedOption !== null) {
                        if (idx === QUIZ_DATA[currentQuiz].answer) {
                          btnStyle = "bg-emerald-50 border-emerald-500 text-emerald-900 font-bold";
                        } else if (idx === selectedOption) {
                          btnStyle = "bg-rose-50 border-rose-500 text-rose-900 font-bold";
                        } else {
                          btnStyle = "bg-slate-50 border-slate-200 opacity-50";
                        }
                      }

                      return (
                        <button
                          id={`quiz-option-btn-${idx}`}
                          key={idx}
                          onClick={() => handleQuizAnswer(idx)}
                          className={`w-full text-left p-4 rounded-xl border text-sm transition-all flex items-center justify-between ${btnStyle}`}
                        >
                          <span>{option}</span>
                          {selectedOption !== null && idx === QUIZ_DATA[currentQuiz].answer && (
                            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                          )}
                          {selectedOption !== null && idx === selectedOption && idx !== QUIZ_DATA[currentQuiz].answer && (
                            <XCircle className="w-5 h-5 text-rose-600" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Explanation Box when Answered */}
                  {selectedOption !== null && (
                    <div id="quiz-explanation-box" className="bg-indigo-50 p-4 rounded-xl border border-indigo-100 mb-6 text-xs text-indigo-900 space-y-1">
                      <p className="font-bold flex items-center gap-1">
                        <Sparkles className="w-4 h-4 text-amber-500" /> 해설 탐구:
                      </p>
                      <p className="leading-relaxed">{QUIZ_DATA[currentQuiz].explanation}</p>
                    </div>
                  )}

                  {/* Next Button */}
                  {selectedOption !== null && (
                    <button
                      id="quiz-next-btn"
                      onClick={handleNextQuiz}
                      className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-sm shadow-md transition-all flex items-center justify-center gap-1"
                    >
                      <span>{currentQuiz + 1 === QUIZ_DATA.length ? '결과 보기' : '다음 문제로'}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ) : (
                /* Quiz Result Screen */
                <div id="quiz-result-view" className="text-center py-6 space-y-4">
                  <div className="inline-block p-4 bg-amber-100 text-amber-600 rounded-full mb-2">
                    <Award className="w-12 h-12" />
                  </div>
                  <h3 id="quiz-result-title" className="text-2xl font-black text-slate-900">퀴즈 완료!</h3>
                  <p id="quiz-result-score" className="text-sm text-slate-600">
                    총 {QUIZ_DATA.length}문제 중 <strong className="text-indigo-600 text-lg">{score}</strong>문제를 맞히셨습니다!
                  </p>

                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 max-w-md mx-auto">
                    {score === QUIZ_DATA.length ? '🎉 당신은 완벽한 한국 문화재 명탐정입니다!' : '👍 문화재에 대해 많은 것을 배웠네요! 한번 더 도전해보세요.'}
                  </div>

                  <button
                    id="quiz-reset-btn"
                    onClick={resetQuiz}
                    className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-bold text-sm shadow-md hover:bg-indigo-700 transition-all mt-4 flex items-center gap-2 mx-auto"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>다시 풀기</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
