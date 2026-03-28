import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { supabase } from './lib/supabase';
import { 
  Phone, 
  MessageCircle, 
  Calendar, 
  CheckCircle2, 
  ArrowRight, 
  ChevronDown, 
  Star, 
  User, 
  Clock, 
  ShieldCheck,
  Menu,
  X,
  Instagram,
  Facebook,
  LogOut,
  LogIn,
  Loader2,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

// --- Types ---
interface Symptom {
  id: number;
  text: string;
}

interface Area {
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface Step {
  number: string;
  title: string;
  description: string;
}

interface Case {
  title: string;
  content: string;
  result: string;
}

interface Review {
  name: string;
  rating: number;
  text: string;
}

interface FAQ {
  question: string;
  answer: string;
}

// --- Data ---
const symptoms: Symptom[] = [
  { id: 1, text: "이유 없이 불안하고 초조하다" },
  { id: 2, text: "밤에 잠이 잘 오지 않고 생각이 많다" },
  { id: 3, text: "인간관계에서 자꾸 상처받고 피하게 된다" },
  { id: 4, text: "무기력하고 우울한 감정이 지속된다" },
  { id: 5, text: "회사 업무나 학업에 집중하기 힘들다" },
  { id: 6, text: "작은 일에도 감정 조절이 어렵다" },
  { id: 7, text: "미래가 막막하고 불안하게 느껴진다" },
  { id: 8, text: "혼자서 버티는 것이 한계에 다다른 것 같다" },
];

const areas: Area[] = [
  { title: "우울/불안 상담", description: "깊은 우울감과 일상을 방해하는 불안을 다룹니다.", icon: <ShieldCheck className="w-6 h-6" /> },
  { title: "대인관계 상담", description: "가족, 친구, 연인과의 갈등과 소통을 개선합니다.", icon: <User className="w-6 h-6" /> },
  { title: "직장/번아웃", description: "직무 스트레스와 소진된 마음을 회복합니다.", icon: <Clock className="w-6 h-6" /> },
  { title: "부부/가족 상담", description: "가장 가까운 관계에서의 이해와 화해를 돕습니다.", icon: <CheckCircle2 className="w-6 h-6" /> },
  { title: "트라우마 상담", description: "과거의 상처로부터 벗어나 현재를 살게 합니다.", icon: <ShieldCheck className="w-6 h-6" /> },
  { title: "기업 상담 (EAP)", description: "임직원의 정신건강을 위한 맞춤형 프로그램을 제공합니다.", icon: <Calendar className="w-6 h-6" /> },
];

const steps: Step[] = [
  { number: "01", title: "상담 신청", description: "전화 또는 예약폼을 통해 간편하게 신청합니다." },
  { number: "02", title: "초기 상담", description: "현재 겪고 있는 어려움과 목표를 파악합니다." },
  { number: "03", title: "목표 설정", description: "개인에게 맞는 상담 방향과 회기를 결정합니다." },
  { number: "04", title: "심층 상담", description: "전문적인 기법을 통해 마음의 문제를 해결해 나갑니다." },
  { number: "05", title: "변화 체크", description: "상담을 마무리하며 긍정적인 변화를 확인합니다." },
];

const cases: Case[] = [
  { title: "직장 내 갈등으로 인한 번아웃", content: "매일 아침 출근이 지옥 같고 숨이 막히던 30대 직장인", result: "8회 상담 후 감정 조절 능력을 회복하고 업무 효율이 개선됨" },
  { title: "사회적 불안과 대인기피", content: "사람들의 시선이 무서워 외출조차 힘들었던 대학생", result: "자존감 향상 훈련을 통해 현재는 동아리 활동까지 참여 중" },
  { title: "만성적인 불면증과 불안", content: "수년째 약물 없이는 잠들지 못하던 중년 여성", result: "불안의 근본 원인을 해소하며 약물 의존도를 낮추고 숙면 취함" },
];

const reviews: Review[] = [
  { name: "김*현", rating: 5, text: "처음으로 누군가에게 온전히 이해받는다는 느낌을 받았습니다. 덕분에 다시 시작할 용기가 생겼어요." },
  { name: "이*영", rating: 5, text: "상담 비용이 아깝지 않을 만큼 삶의 질이 달라졌습니다. 진작 올 걸 그랬다는 생각이 드네요." },
  { name: "박*준", rating: 5, text: "차분한 분위기에서 제 이야기를 들어주셔서 마음이 정말 편안해졌습니다. 감사합니다." },
];

const faqs: FAQ[] = [
  { question: "상담 시간은 얼마나 걸리나요?", answer: "기본적으로 1회기당 50분 동안 진행됩니다." },
  { question: "온라인 상담도 효과가 있나요?", answer: "네, 화상 또는 음성 상담을 통해 대면 상담과 동일한 전문적인 개입이 이루어지며 시간과 장소의 제약이 없다는 장점이 있습니다." },
  { question: "상담 내용은 비밀이 보장되나요?", answer: "상담 윤리 규정에 따라 내담자의 모든 정보와 상담 내용은 철저히 비밀이 보장됩니다. (단, 자해 및 타해 위험 등 예외 상황 제외)" },
];

// --- Components ---

const Navbar = ({ onOpenAuth, user, onLogout, onViewChange, currentView }: { onOpenAuth: () => void, user: any, onLogout: () => void, onViewChange: (view: string) => void, currentView: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isAdmin = user?.email === 'prawess@gmail.com';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: '상담분야', href: '#areas' },
    { name: '상담사소개', href: '#counselor' },
    { name: '상담사례', href: '#cases' },
    { name: '비용안내', href: '#pricing' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || currentView === 'dashboard' ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <button 
          onClick={() => onViewChange('home')}
          className="flex items-center gap-2"
        >
          <div className="w-8 h-8 bg-brand-500 rounded-full flex items-center justify-center">
            <ShieldCheck className="text-white w-5 h-5" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">마음의 숲</span>
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a 
              key={item.name} 
              href={item.href} 
              className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors"
              onClick={() => {
                if (currentView !== 'home') {
                  onViewChange('home');
                }
              }}
            >
              {item.name}
            </a>
          ))}

          {user && (
            <button 
              onClick={() => onViewChange('dashboard')}
              className={`text-sm font-bold transition-colors ${currentView === 'dashboard' ? 'text-brand-600' : 'text-slate-600 hover:text-brand-600'}`}
            >
              {isAdmin ? '예약 현황' : '내 예약 확인'}
            </button>
          )}
          
          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-sm text-slate-600 font-medium">{user.email?.split('@')[0]}님</span>
              <button 
                onClick={onLogout}
                className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-red-500 transition-colors"
              >
                <LogOut className="w-4 h-4" /> 로그아웃
              </button>
            </div>
          ) : (
            <button 
              onClick={onOpenAuth}
              className="flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700 transition-colors"
            >
              <LogIn className="w-4 h-4" /> 로그인 / 회원가입
            </button>
          )}

          <a href="#reservation" className="bg-brand-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-brand-700 transition-all shadow-md hover:shadow-lg">
            상담 예약하기
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-slate-900" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden shadow-lg"
          >
            <div className="flex flex-col p-6 gap-4">
              <button 
                onClick={() => { onViewChange('home'); setIsOpen(false); }}
                className="text-left text-lg font-medium text-slate-700"
              >
                홈
              </button>
              {navItems.map((item) => (
                <a 
                  key={item.name} 
                  href={item.href} 
                  className="text-lg font-medium text-slate-700"
                  onClick={() => { onViewChange('home'); setIsOpen(false); }}
                >
                  {item.name}
                </a>
              ))}

              {user && (
                <button 
                  onClick={() => { onViewChange('dashboard'); setIsOpen(false); }}
                  className={`text-left text-lg font-bold ${currentView === 'dashboard' ? 'text-brand-600' : 'text-slate-700'}`}
                >
                  {isAdmin ? '예약 현황' : '내 예약 확인'}
                </button>
              )}
              
              {user ? (
                <button 
                  onClick={() => { onLogout(); setIsOpen(false); }}
                  className="text-left text-lg font-medium text-red-500"
                >
                  로그아웃
                </button>
              ) : (
                <button 
                  onClick={() => { onOpenAuth(); setIsOpen(false); }}
                  className="text-left text-lg font-medium text-brand-600"
                >
                  로그인 / 회원가입
                </button>
              )}

              <a 
                href="#reservation" 
                className="bg-brand-600 text-white text-center py-3 rounded-xl font-bold"
                onClick={() => setIsOpen(false)}
              >
                상담 예약하기
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gradient-to-br from-brand-50 via-white to-nature-50">
      {/* Decorative Circles */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-brand-100 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-nature-100 rounded-full blur-3xl opacity-50" />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 bg-brand-100 text-brand-700 rounded-full text-sm font-bold mb-6">
            온라인 심리상담 전문
          </span>
          <h1 className="heading-lg text-slate-900 mb-6">
            혼자 버티지 않아도 됩니다<br />
            <span className="text-brand-600">지금 상담이 필요한 순간</span>입니다
          </h1>
          <p className="text-lg text-slate-600 mb-10 leading-relaxed max-w-lg">
            우울 · 불안 · 인간관계 · 번아웃<br />
            전문 상담사가 당신의 마음을 깊이 이해하고 함께 해결해 나갑니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#reservation" className="flex items-center justify-center gap-2 bg-brand-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-brand-700 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1">
              상담 예약하기 <ArrowRight className="w-5 h-5" />
            </a>
          </div>
          <div className="mt-12 flex items-center gap-6 text-slate-500 text-sm">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-nature-500" /> 비밀 보장
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-nature-500" /> 1:1 맞춤 상담
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-nature-500" /> 경력 10년 이상
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="aspect-square rounded-[40px] overflow-hidden shadow-2xl">
            <img 
              src="https://picsum.photos/seed/meditation/800/800" 
              alt="Calm atmosphere" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
              decoding="async"
              fetchPriority="high"
            />
          </div>
          {/* Floating Card */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-xl border border-slate-100 max-w-[240px]"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-nature-100 rounded-full flex items-center justify-center">
                <Star className="text-nature-500 w-5 h-5 fill-nature-500" />
              </div>
              <div>
                <p className="text-xs text-slate-500">누적 상담 건수</p>
                <p className="font-bold text-slate-900">3,500+ 건</p>
              </div>
            </div>
            <p className="text-xs text-slate-600 leading-tight">
              "마음이 한결 가벼워졌어요. 진작 상담받을 걸 그랬습니다."
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const SymptomCheck = () => {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-4xl mx-auto text-center mb-16">
        <h2 className="heading-md text-slate-900 mb-4">이런 증상인가요?</h2>
        <p className="text-slate-600">하나라도 해당된다면 전문 상담이 필요한 시기입니다.</p>
      </div>
      <div className="max-w-3xl mx-auto grid sm:grid-cols-2 gap-4">
        {symptoms.map((symptom) => (
          <motion.div 
            key={symptom.id}
            whileHover={{ scale: 1.02 }}
            className="flex items-center gap-4 p-5 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-lg transition-all cursor-default"
          >
            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-100 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4 text-brand-600" />
            </div>
            <span className="text-slate-700 font-medium">{symptom.text}</span>
          </motion.div>
        ))}
      </div>
      <div className="mt-16 text-center">
        <p className="text-xl font-bold text-slate-900 mb-8">
          당신의 마음을 이해합니다. 혼자 고민하지 마세요.
        </p>
        <a href="#reservation" className="inline-flex items-center gap-2 text-brand-600 font-bold hover:gap-4 transition-all">
          지금 바로 상담 신청하기 <ArrowRight className="w-5 h-5" />
        </a>
      </div>
    </section>
  );
};

const CounselingAreas = () => {
  return (
    <section id="areas" className="section-padding bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="heading-md text-slate-900 mb-4">상담 분야 소개</h2>
          <p className="text-slate-600">개인부터 기업까지, 마음의 회복을 위한 맞춤형 서비스를 제공합니다.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {areas.map((area, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-8 rounded-[32px] shadow-sm hover:shadow-xl transition-all border border-slate-100 group"
            >
              <div className="w-14 h-14 bg-brand-50 text-brand-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                {area.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{area.title}</h3>
              <p className="text-slate-600 leading-relaxed">{area.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Process = () => {
  return (
    <section className="section-padding bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="heading-md text-slate-900 mb-4"
          >
            상담 진행 방식
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-600"
          >
            편안하고 체계적인 과정을 통해 변화를 만들어갑니다.
          </motion.p>
        </div>
        <div className="relative">
          {/* Connector Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-brand-100 -translate-y-1/2 z-0">
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeInOut", delay: 0.5 }}
              className="h-full bg-brand-500"
            />
          </div>
          
          <div className="grid lg:grid-cols-5 gap-8 relative z-10">
            {steps.map((step, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + idx * 0.2, duration: 0.6 }}
                className="flex flex-col items-center text-center group"
              >
                <motion.div 
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-16 h-16 bg-white border-4 border-brand-50 rounded-full flex items-center justify-center mb-6 shadow-lg group-hover:border-brand-500 group-hover:shadow-brand-200 transition-all duration-300"
                >
                  <span className="text-xl font-bold text-brand-600 group-hover:text-brand-700">{step.number}</span>
                </motion.div>
                <motion.h3 
                  className="text-lg font-bold text-slate-900 mb-2 group-hover:text-brand-600 transition-colors"
                >
                  {step.title}
                </motion.h3>
                <p className="text-sm text-slate-500 leading-relaxed px-4">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const CounselorProfile = () => {
  return (
    <section id="counselor" className="section-padding bg-brand-50/50">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div className="order-2 md:order-1">
          <h2 className="heading-md text-slate-900 mb-8">상담사 소개</h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">그레이스 김 <span className="text-lg font-medium text-slate-500">상담심리사</span></h3>
              <p className="text-brand-600 font-semibold mb-4">임상 경력 10년 | 누적 상담 3,500회 이상</p>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-bold text-slate-900 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-brand-600" /> 주요 자격 및 학력
              </h4>
              <ul className="space-y-2 text-slate-600 pl-7">
                <li>• 한국상담심리학회 상담심리사 1급</li>
                <li>• 보건복지부 임상심리사 2급</li>
                <li>• 고려대학교 대학원 노인간호학 석사</li>
                <li>• 전) OO심리상담센터 수석 상담사</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold text-slate-900 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-brand-600" /> 전문 분야
              </h4>
              <div className="flex flex-wrap gap-2 pl-7">
                {['우울', '불안', '트라우마', '성인 애착', '자존감'].map(tag => (
                  <span key={tag} className="px-3 py-1 bg-white rounded-full text-sm border border-slate-200 text-slate-600">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            <p className="italic text-slate-600 leading-relaxed border-l-4 border-brand-200 pl-6 py-2">
              "당신의 이야기를 편견 없이 듣겠습니다. <br />
              어두운 숲속에서 길을 잃었을 때, 함께 빛을 찾아가는 동반자가 되어드리겠습니다."
            </p>
          </div>
        </div>
        
        <div className="order-1 md:order-2 max-w-[80%] mx-auto">
          <div className="relative">
            <div className="aspect-[3/4] rounded-[48px] overflow-hidden shadow-2xl">
              <img 
                src="https://lh3.googleusercontent.com/d/1AIKkfj3Tb_WMKwZOkuVxzoAq7wz9QfZz" 
                alt="Counselor Profile" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-nature-100 rounded-full -z-10 blur-2xl opacity-60" />
          </div>
        </div>
      </div>
    </section>
  );
};

const CasesAndReviews = () => {
  const [currentReview, setCurrentReview] = useState(0);

  const nextReview = () => {
    setCurrentReview((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentReview((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section id="cases" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20">
          {/* Cases */}
          <div>
            <h2 className="heading-md text-slate-900 mb-12">실제 상담 사례</h2>
            <div className="space-y-6">
              {cases.map((item, idx) => (
                <motion.div 
                  key={idx} 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-8 rounded-3xl bg-slate-50 border border-slate-100"
                >
                  <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 bg-brand-500 rounded-full" /> {item.title}
                  </h3>
                  <p className="text-sm text-slate-500 mb-4">{item.content}</p>
                  <div className="p-4 bg-white rounded-xl text-brand-700 font-medium text-sm">
                    결과: {item.result}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Reviews Carousel */}
          <div className="flex flex-col">
            <h2 className="heading-md text-slate-900 mb-12">상담 후기</h2>
            <div className="relative flex-1 flex flex-col justify-center">
              <div className="overflow-hidden relative min-h-[320px] flex items-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentReview}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="w-full"
                  >
                    <div className="p-10 rounded-[40px] border border-slate-100 shadow-xl bg-white relative">
                      <div className="absolute top-8 right-10 opacity-10">
                        <MessageCircle className="w-20 h-20 text-brand-600" />
                      </div>
                      
                      <div className="flex gap-1 mb-6">
                        {[...Array(reviews[currentReview].rating)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                        ))}
                      </div>
                      
                      <p className="text-xl text-slate-700 mb-8 leading-relaxed font-medium italic">
                        "{reviews[currentReview].text}"
                      </p>
                      
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-brand-50 rounded-full flex items-center justify-center">
                          <User className="w-6 h-6 text-brand-600" />
                        </div>
                        <div>
                          <span className="block font-bold text-slate-900 text-lg">{reviews[currentReview].name} 내담자님</span>
                          <span className="text-xs text-slate-400">실제 상담 후기</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Carousel Controls */}
              <div className="flex items-center justify-between mt-10">
                <div className="flex gap-2">
                  {reviews.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentReview(idx)}
                      className={`h-2 rounded-full transition-all duration-300 ${currentReview === idx ? 'w-8 bg-brand-600' : 'w-2 bg-slate-200'}`}
                    />
                  ))}
                </div>
                <div className="flex gap-3">
                  <button 
                    onClick={prevReview}
                    className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:border-brand-600 hover:text-brand-600 transition-all"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button 
                    onClick={nextReview}
                    className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:border-brand-600 hover:text-brand-600 transition-all"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  return (
    <section id="pricing" className="section-padding bg-slate-900 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-600/20 rounded-full blur-[120px]" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="heading-md mb-4">상담 비용 안내</h2>
          <p className="text-slate-400">투명한 비용 공개로 신뢰를 더합니다.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "초기 상담", price: "80,000", time: "50분", desc: "현재 상태 파악 및 방향 설정" },
            { title: "심층 상담", price: "100,000", time: "50분", desc: "본격적인 심리 치료 과정", popular: true },
            { title: "온라인 상담", price: "70,000", time: "50분", desc: "화상/음성 비대면 상담" },
          ].map((plan, idx) => (
            <div key={idx} className={`p-10 rounded-[40px] border ${plan.popular ? 'bg-brand-600 border-brand-500 shadow-2xl scale-105' : 'bg-slate-800/50 border-slate-700'}`}>
              <h3 className="text-xl font-bold mb-2">{plan.title}</h3>
              <p className={`text-sm mb-8 ${plan.popular ? 'text-brand-100' : 'text-slate-400'}`}>{plan.desc}</p>
              <div className="mb-8">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-lg ml-1">원</span>
                <span className={`block text-sm mt-2 ${plan.popular ? 'text-brand-100' : 'text-slate-500'}`}>/ {plan.time} 기준</span>
              </div>
              <a href="#reservation" className={`block text-center py-4 rounded-2xl font-bold transition-all ${plan.popular ? 'bg-white text-brand-600 hover:bg-brand-50' : 'bg-slate-700 text-white hover:bg-slate-600'}`}>
                신청하기
              </a>
            </div>
          ))}
        </div>
        <p className="text-center mt-12 text-slate-500 text-sm">
          * 기업 상담(EAP) 및 단체 상담은 별도 문의 바랍니다.
        </p>
      </div>
    </section>
  );
};

const ReservationForm = ({ user }: { user: any }) => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    area: '우울/불안 상담',
    content: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const { error } = await supabase
        .from('reservations')
        .insert([
          { 
            name: formData.name, 
            phone: formData.phone, 
            area: formData.area, 
            content: formData.content,
            user_id: user?.id || null
          }
        ]);

      if (error) throw error;
      setSubmitted(true);
    } catch (error: any) {
      console.error('Error saving reservation:', error.message);
      alert('예약 신청 중 오류가 발생했습니다. 다시 시도해주세요.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <section id="reservation" className="section-padding bg-white">
      <div className="max-w-3xl mx-auto bg-slate-50 p-10 md:p-16 rounded-[48px] border border-slate-100">
        <div className="text-center mb-12">
          <h2 className="heading-md text-slate-900 mb-4">상담 예약하기</h2>
          <p className="text-slate-600">정보를 남겨주시면 빠른 시일 내에 연락드리겠습니다.</p>
        </div>

        {submitted ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12"
          >
            <div className="w-20 h-20 bg-nature-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-nature-500" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">예약 신청 완료!</h3>
            <p className="text-slate-600 mb-8">확인 후 순차적으로 연락드리겠습니다.</p>
            <button onClick={() => setSubmitted(false)} className="text-brand-600 font-bold">다시 신청하기</button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">성함</label>
                <input 
                  required 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all" 
                  placeholder="홍길동" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">연락처</label>
                <input 
                  required 
                  type="tel" 
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all" 
                  placeholder="010-0000-0000" 
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">상담 분야</label>
              <select 
                name="area"
                value={formData.area}
                onChange={handleChange}
                className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all appearance-none bg-white"
              >
                <option>우울/불안 상담</option>
                <option>대인관계 상담</option>
                <option>직장/번아웃 상담</option>
                <option>부부/가족 상담</option>
                <option>기타</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">고민 내용 (간략히)</label>
              <textarea 
                name="content"
                value={formData.content}
                onChange={handleChange}
                className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all min-h-[120px]" 
                placeholder="상담받고 싶은 내용을 적어주세요."
              ></textarea>
            </div>
            <div className="flex items-start gap-3 ml-1">
              <input required type="checkbox" id="privacy" className="mt-1" />
              <label htmlFor="privacy" className="text-xs text-slate-500 leading-tight">
                개인정보 수집 및 이용에 동의합니다. (상담 예약 및 안내 목적으로만 사용됩니다.)
              </label>
            </div>
            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-5 bg-brand-600 text-white rounded-2xl font-bold text-lg hover:bg-brand-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading && <Loader2 className="w-5 h-5 animate-spin" />}
              예약 신청하기
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

const FAQSection = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section id="faq" className="section-padding bg-slate-50">
      <div className="max-w-3xl mx-auto">
        <h2 className="heading-md text-center text-slate-900 mb-12">자주 묻는 질문</h2>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
              <button 
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full flex items-center justify-between p-6 text-left font-bold text-slate-900"
              >
                {faq.question}
                <ChevronDown className={`w-5 h-5 transition-transform ${openIdx === idx ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {openIdx === idx && (
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    exit={{ height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-slate-600 leading-relaxed border-t border-slate-50">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-white pt-20 pb-40 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-brand-500 rounded-full flex items-center justify-center">
                <ShieldCheck className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900">마음의 숲</span>
            </div>
            <p className="text-slate-500 max-w-sm mb-8">
              당신의 마음이 다시 숲처럼 울창하고 평온해질 수 있도록 전문 상담사가 함께합니다.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 hover:bg-brand-500 hover:text-white transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 hover:bg-brand-500 hover:text-white transition-all">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-slate-900 mb-6">상담 메뉴</h4>
            <ul className="space-y-4 text-slate-500">
              <li><a href="#areas" className="hover:text-brand-600">상담 분야</a></li>
              <li><a href="#counselor" className="hover:text-brand-600">상담사 소개</a></li>
              <li><a href="#cases" className="hover:text-brand-600">상담 사례</a></li>
              <li><a href="#pricing" className="hover:text-brand-600">비용 안내</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6">고객 지원</h4>
            <ul className="space-y-4 text-slate-500">
              <li><a href="#faq" className="hover:text-brand-600">자주 묻는 질문</a></li>
              <li><a href="#reservation" className="hover:text-brand-600">예약 신청</a></li>
              <li><a href="tel:02-123-4567" className="hover:text-brand-600">전화 상담</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 마음의 숲 심리상담센터. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-600">이용약관</a>
            <a href="#" className="hover:text-slate-600 font-bold">개인정보처리방침</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const FixedBottomNav = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6 pointer-events-none">
      <div className="max-w-md mx-auto flex gap-3 pointer-events-auto">
        <a href="tel:02-123-4567" className="flex-1 flex items-center justify-center gap-2 bg-white text-slate-900 py-4 rounded-2xl font-bold shadow-2xl border border-slate-100 hover:bg-slate-50 transition-all">
          <Phone className="w-5 h-5 text-brand-600" /> 전화
        </a>
        <a href="#reservation" className="flex-1 flex items-center justify-center gap-2 bg-brand-600 text-white py-4 rounded-2xl font-bold shadow-2xl hover:bg-brand-700 transition-all">
          <Calendar className="w-5 h-5" /> 예약
        </a>
      </div>
    </div>
  );
};

const AuthModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        alert('회원가입 신청이 완료되었습니다. 이메일을 확인하여 인증을 완료해주세요.');
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) {
          if (error.message.includes('Email not confirmed')) {
            throw new Error('이메일 인증이 완료되지 않았습니다. 이메일을 확인해주세요.');
          }
          throw error;
        }
      }
      onClose();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-white w-full max-w-md p-8 rounded-[32px] shadow-2xl overflow-hidden"
          >
            <button onClick={onClose} className="absolute top-6 right-6 text-slate-400 hover:text-slate-600">
              <X className="w-6 h-6" />
            </button>

            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              {isSignUp ? '회원가입' : '로그인'}
            </h2>
            <p className="text-slate-500 mb-8">
              {isSignUp ? '마음의 숲 회원이 되어 상담을 관리해보세요.' : '반갑습니다. 다시 마음의 숲을 찾아주셨네요.'}
            </p>

            <form onSubmit={handleAuth} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">이메일</label>
                <input 
                  required 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-brand-500 outline-none transition-all" 
                  placeholder="example@email.com" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">비밀번호</label>
                <input 
                  required 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-brand-500 outline-none transition-all" 
                  placeholder="••••••••" 
                />
              </div>

              {error && (
                <p className="text-sm text-red-500 ml-1">{error}</p>
              )}

              <button 
                type="submit" 
                disabled={loading}
                className="w-full py-5 bg-brand-600 text-white rounded-2xl font-bold text-lg hover:bg-brand-700 transition-all shadow-lg disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading && <Loader2 className="w-5 h-5 animate-spin" />}
                {isSignUp ? '가입하기' : '로그인'}
              </button>
            </form>

            <div className="mt-8 text-center">
              <button 
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-sm text-slate-500 hover:text-brand-600 font-medium"
              >
                {isSignUp ? '이미 계정이 있으신가요? 로그인' : '아직 회원이 아니신가요? 회원가입'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const Dashboard = ({ user }: { user: any }) => {
  const [reservations, setReservations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const isAdmin = user?.email === 'prawess@gmail.com';

  useEffect(() => {
    const fetchReservations = async () => {
      try {
        let query = supabase
          .from('reservations')
          .select('*')
          .order('created_at', { ascending: false });

        if (!isAdmin) {
          query = query.eq('user_id', user.id);
        }

        const { data, error } = await query;

        if (error) throw error;
        setReservations(data || []);
      } catch (err: any) {
        console.error('Error fetching reservations:', err.message);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchReservations();
    }
  }, [user, isAdmin]);

  const handleDelete = async (id: string) => {
    if (!window.confirm('정말 이 예약 내역을 삭제하시겠습니까?')) return;
    
    try {
      const { error } = await supabase
        .from('reservations')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setReservations(reservations.filter(res => res.id !== id));
    } catch (err: any) {
      alert('삭제 중 오류가 발생했습니다: ' + err.message);
    }
  };

  return (
    <section className="pt-32 pb-20 px-6 bg-slate-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl font-black text-slate-900 mb-2">
              {isAdmin ? '예약 현황 관리' : '내 예약 확인'}
            </h2>
            <p className="text-slate-500">
              {isAdmin ? '신청된 상담 예약 내역을 실시간으로 확인합니다.' : '신청하신 상담 예약 내역입니다.'}
            </p>
          </div>
          <div className="bg-white px-6 py-3 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-sm text-slate-500 mr-2">총 예약 건수</span>
            <span className="text-xl font-black text-brand-600">{reservations.length}</span>
          </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 bg-white rounded-[32px] border border-slate-100 shadow-sm">
            <Loader2 className="w-10 h-10 text-brand-600 animate-spin mb-4" />
            <p className="text-slate-500">예약 내역을 불러오는 중입니다...</p>
          </div>
        ) : reservations.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-[32px] border border-slate-100 shadow-sm">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Calendar className="w-10 h-10 text-slate-300" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">신청된 예약이 없습니다</h3>
            <p className="text-slate-500">아직 접수된 상담 예약이 없습니다.</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {reservations.map((res) => (
              <motion.div 
                key={res.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="space-y-4 flex-1">
                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 bg-brand-50 text-brand-700 text-xs font-bold rounded-full">
                        {new Date(res.created_at).toLocaleDateString()} {new Date(res.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                      <span className="px-3 py-1 bg-nature-50 text-nature-700 text-xs font-bold rounded-full">
                        {res.area}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-1">{res.name}님</h3>
                      <p className="text-brand-600 font-bold">{res.phone}</p>
                    </div>
                    <div className="bg-slate-50 p-5 rounded-2xl text-slate-600 leading-relaxed">
                      {res.content || '상담 내용이 없습니다.'}
                    </div>
                  </div>
                  <div className="flex md:flex-col gap-2">
                    {isAdmin && (
                      <button className="flex-1 md:w-32 py-3 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-colors">
                        상담 완료
                      </button>
                    )}
                    <button 
                      onClick={() => handleDelete(res.id)}
                      className="flex-1 md:w-32 py-3 border border-slate-200 text-slate-600 rounded-xl text-sm font-bold hover:bg-slate-50 transition-colors"
                    >
                      삭제
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [view, setView] = useState('home'); // 'home' or 'dashboard'

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (!session?.user) {
        setView('home');
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <div className="font-sans">
      <Navbar 
        onOpenAuth={() => setIsAuthModalOpen(true)} 
        user={user} 
        onLogout={handleLogout}
        onViewChange={setView}
        currentView={view}
      />
      <main>
        {view === 'home' ? (
          <>
            <Hero />
            <SymptomCheck />
            <CounselingAreas />
            <Process />
            <CounselorProfile />
            <CasesAndReviews />
            <Pricing />
            <ReservationForm user={user} />
            <FAQSection />
          </>
        ) : (
          <Dashboard user={user} />
        )}
      </main>
      <Footer />
      {view === 'home' && <FixedBottomNav />}
      
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
      />
    </div>
  );
}
