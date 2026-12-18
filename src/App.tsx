import React, { useState } from 'react';
import {
  Zap,
  Utensils,
  Share2,
  Lock,
  Unlock,
  Leaf,
  Sparkles,
  CheckCircle2,
  LogOut,
  Globe,
  Laptop,
  Armchair,
  FileText,
  Download,
  MessageCircle,
  Clock,
  ChevronDown,
  Trophy,
  AlertCircle,
  QrCode,
  X,
  Bot,
  BookOpen,
  Calendar,
  MapPin,
  Send,
  Coffee,
  Ticket
} from 'lucide-react';

type ProfileType = 'low_gp' | 'high_gp' | null;
type TabType = 'reservations' | 'share' | 'food';
type Lang = 'en' | 'tr';
type ShareFilter = 'all' | 'notes' | 'device' | 'furniture';

type DeskStatus = 'OFF' | 'IN' | 'RES';

interface Desk {
  id: string;
  type: 'PC' | 'Standard';
  mode: 'Solo' | 'Grp';
  zone: 'Quiet' | 'Norm';
  watts: number;
  status: DeskStatus;
  floor: 1 | 2 | 3;
}

interface ReservationRecord {
  id: string;
  facility: string;
  detail: string;
  date: string;
  timeSlot: string;
  duration: string;
  checkedIn: boolean;
  checkedOut: boolean;
  gpEarned: number;
}

interface ShareItem {
  id: string;
  category: 'notes' | 'device' | 'furniture';
  courseCode?: string;
  titleEn: string;
  titleTr: string;
  subtitleEn: string;
  subtitleTr: string;
  owner: string;
  ownerContact: string;
  gpReward: number;
  tagsEn: string[];
  tagsTr: string[];
  lowGpMatch?: number;
  highGpMatch?: number;
  aiNoteEn?: string;
  aiNoteTr?: string;
}

interface FoodItem {
  id: string;
  nameEn: string;
  nameTr: string;
  venueEn: string;
  venueTr: string;
  price: string;
  prepEn: string;
  prepTr: string;
  gpBonus: number;
  badgeEn: string;
  badgeTr: string;
}

const INITIAL_DESKS: Desk[] = [
  { id: 'PC-01', type: 'PC', mode: 'Solo', zone: 'Norm', watts: 140, status: 'OFF', floor: 1 },
  { id: 'PC-02', type: 'PC', mode: 'Solo', zone: 'Norm', watts: 140, status: 'IN', floor: 1 },
  { id: 'PC-03', type: 'PC', mode: 'Solo', zone: 'Quiet', watts: 140, status: 'IN', floor: 1 },
  { id: 'STD-01', type: 'Standard', mode: 'Solo', zone: 'Quiet', watts: 35, status: 'RES', floor: 1 },
  { id: 'STD-02', type: 'Standard', mode: 'Solo', zone: 'Norm', watts: 35, status: 'OFF', floor: 1 },
  { id: 'STD-03', type: 'Standard', mode: 'Solo', zone: 'Quiet', watts: 35, status: 'IN', floor: 1 },
  { id: 'STD-04', type: 'Standard', mode: 'Solo', zone: 'Norm', watts: 35, status: 'IN', floor: 1 },
  { id: 'STD-05', type: 'Standard', mode: 'Solo', zone: 'Quiet', watts: 35, status: 'IN', floor: 1 },
  { id: 'STD-06', type: 'Standard', mode: 'Solo', zone: 'Norm', watts: 35, status: 'IN', floor: 1 },
  { id: 'GRP-01', type: 'Standard', mode: 'Grp', zone: 'Norm', watts: 180, status: 'OFF', floor: 1 },
  { id: 'GRP-02', type: 'PC', mode: 'Grp', zone: 'Norm', watts: 260, status: 'IN', floor: 1 },
  { id: 'STD-07', type: 'Standard', mode: 'Solo', zone: 'Quiet', watts: 35, status: 'IN', floor: 1 },
  // Floor 2 Micro-Zone 2A desks
  { id: '2A-01', type: 'Standard', mode: 'Solo', zone: 'Quiet', watts: 35, status: 'OFF', floor: 2 },
  { id: '2A-02', type: 'Standard', mode: 'Solo', zone: 'Quiet', watts: 35, status: 'OFF', floor: 2 },
  { id: '2A-03', type: 'PC', mode: 'Solo', zone: 'Norm', watts: 140, status: 'OFF', floor: 2 },
];

const SHARE_ITEMS: ShareItem[] = [
  {
    id: 'note-1',
    category: 'notes',
    courseCode: 'CS 101',
    titleEn: 'Introduction to Programming — Midterm Summary & Past Solutions',
    titleTr: 'Programlamaya Giriş — Vize Özeti & Çözümlü Sorular',
    subtitleEn: '18 Pages • Digital PDF (Zero Paper Waste)',
    subtitleTr: '18 Sayfa • Dijital PDF (Sıfır Kağıt İsrafı)',
    owner: 'Deniz K.',
    ownerContact: 'deniz.k@campus.edu',
    gpReward: 20,
    tagsEn: ['Course Note', 'Digital'],
    tagsTr: ['Ders Notu', 'Dijital'],
    lowGpMatch: 88,
    highGpMatch: 64,
    aiNoteEn: '88% likely useful for you — Matches CS 101 in your active semester course list.',
    aiNoteTr: '%88 bu not işinize yarayabilir — Dönem derslerinizdeki CS 101 ile eşleşiyor.'
  },
  {
    id: 'dev-1',
    category: 'device',
    titleEn: 'Casio fx-991EX Scientific Calculator',
    titleTr: 'Casio fx-991EX Bilimsel Hesap Makinesi',
    subtitleEn: 'Urgent Micro-Borrowing • Engineering Building Handover',
    subtitleTr: 'Acil Ödünç Paylaşım • Mühendislik Binası Teslim',
    owner: 'Kerem B.',
    ownerContact: '@keremb_eng · Eng. Block B-104',
    gpReward: 15,
    tagsEn: ['Device', 'Micro-Borrow'],
    tagsTr: ['Device', 'Ödünç']
  },
  {
    id: 'note-2',
    category: 'notes',
    courseCode: 'MATH 204',
    titleEn: 'Differential Equations — Clean Formula & Step-by-Step Sheet',
    titleTr: 'Diferansiyel Denklemler — Formül & Adım Adım Çözüm Kağıdı',
    subtitleEn: '12 Pages • Verified Student Notes',
    subtitleTr: '12 Sayfa • Doğrulanmış Öğrenci Notu',
    owner: 'Ece Y.',
    ownerContact: 'ece.y@campus.edu',
    gpReward: 20,
    tagsEn: ['Formula Sheet', 'MATH 204'],
    tagsTr: ['Formül Kağıdı', 'MATH 204'],
    lowGpMatch: 76,
    highGpMatch: 91,
    aiNoteEn: '76% likely useful for you — Helpful practice pack for MATH 204 problem sets.',
    aiNoteTr: '%76 bu not işinize yarayabilir — MATH 204 problem setleri için pratik kaynak.'
  },
  {
    id: 'fur-1',
    category: 'furniture',
    titleEn: 'Ergonomic Study Chair & Foldable Desk',
    titleTr: 'Ergonomik Çalışma Sandalyesi & Katlanır Masa',
    subtitleEn: 'Dorm Gear Transfer • North Campus Dorms',
    subtitleTr: 'Yurt Eşyası Devri • Kuzey Kampüs Yurtları',
    owner: 'Buse M.',
    ownerContact: '@busem_dorm · North Dorm #212',
    gpReward: 30,
    tagsEn: ['Furniture', 'Dorm Transfer'],
    tagsTr: ['Furniture', 'Yurt Devri']
  },
  {
    id: 'dev-2',
    category: 'device',
    titleEn: 'USB-C to HDMI Adapter & 65W Laptop Charger',
    titleTr: 'USB-C HDMI Dönüştürücü & 65W Laptop Şarj Aleti',
    subtitleEn: 'Same-day campus borrow • Library Desk #2',
    subtitleTr: 'Gün içi kampüs ödünç • Kütüphane Danışma #2',
    owner: 'Arda S.',
    ownerContact: '@ardas_cs · Library Entrance',
    gpReward: 15,
    tagsEn: ['Device', 'Charger'],
    tagsTr: ['Device', 'Şarj Aleti']
  },
  {
    id: 'fur-2',
    category: 'furniture',
    titleEn: 'LED Desk Lamp & Wooden Bookshelf Organizer',
    titleTr: 'LED Masa Lambası & Ahşap Kitaplık Düzenleyici',
    subtitleEn: 'Reuse transfer • Zero-waste dorm handover',
    subtitleTr: 'Yeniden kullanım devri • Sıfır atık yurt teslimi',
    owner: 'Zeynep K.',
    ownerContact: '@zeynepk · South Dorm #108',
    gpReward: 30,
    tagsEn: ['Furniture', 'Desk Lamp'],
    tagsTr: ['Furniture', 'Masa Lambası']
  }
];

const FOOD_MENU: FoodItem[] = [
  {
    id: 'm1',
    nameEn: 'Rescued Daily Tray (Soup + Main + Ayran)',
    nameTr: 'Kurtarılmış Günün Menüsü (Çorba + Ana Yemek + Ayran)',
    venueEn: 'Main Cafeteria',
    venueTr: 'Merkez Yemekhane',
    price: '65 TL',
    prepEn: 'Ready now • 0 min queue',
    prepTr: 'Hazır • Sıra yok',
    gpBonus: 15,
    badgeEn: 'Zero-Waste Pick',
    badgeTr: 'Sıfır Atık Seçimi'
  },
  {
    id: 'm2',
    nameEn: 'Smart 80% Portion Veggie & Chicken Bowl',
    nameTr: 'Akıllı %80 Porsiyon Sebze & Tavuk Bowl',
    venueEn: 'Engineering Canteen',
    venueTr: 'Mühendislik Kantini',
    price: '85 TL',
    prepEn: '6 min prep',
    prepTr: '6 dk hazırlık',
    gpBonus: 15,
    badgeEn: '80% Smart Portion',
    badgeTr: '%80 Akıllı Porsiyon'
  },
  {
    id: 'm3',
    nameEn: 'Rescued Whole-Grain Sandwich & Filter Coffee',
    nameTr: 'Kurtarılmış Tam Tahıllı Sandviç & Filtre Kahve',
    venueEn: 'Library Café',
    venueTr: 'Kütüphane Kafe',
    price: '55 TL',
    prepEn: '3 min pickup',
    prepTr: '3 dk teslim',
    gpBonus: 10,
    badgeEn: 'Express Break',
    badgeTr: 'Hızlı Mola'
  }
];

interface BotFAQ {
  id: string;
  qEn: string;
  qTr: string;
  aEn: string;
  aTr: string;
}

const PRESET_FAQS: BotFAQ[] = [
  {
    id: 'finals',
    qEn: '📅 When are the Final Exam dates?',
    qTr: '📅 Final sınav tarihleri ne zaman?',
    aEn: 'Fall Semester Final Exams run from January 12 to January 24. Exact room & seat schedules are published on the Student Portal 7 days prior. Library Floor 1 & 2 operate 24/7 during finals week!',
    aTr: 'Güz Dönemi Final Sınavları 12 Ocak – 24 Ocak tarihleri arasındadır. Sınav yeri ve saatleri sınavlardan 7 gün önce Öğrenci Portalında yayınlanır. Final haftasında Kütüphane Kat 1 ve Kat 2 7/24 açıktır!'
  },
  {
    id: 'muhacerat',
    qEn: '🛂 Student Residence Permit (Muhacerat) Info',
    qTr: '🛂 Muhacerat (Öğrenci İkamet İzni) Bilgisi',
    aEn: '1) Register on the online Student Residence Portal within 30 days of arrival. 2) Upload active Student Certificate, passport copy, and health insurance receipt. 3) Complete police & immigration biometrics before the deadline to avoid daily late fees.',
    aTr: '1) Giriş yaptıktan sonra 30 gün içinde Öğrenci İkamet Portalına kayıt olun. 2) Aktif Öğrenci Belgesi, pasaport fotokopisi ve sağlık sigortası dekontunu yükleyin. 3) Gecikme cezası almamak için son tarihten önce polis ve muhacerat işlemlerini tamamlayın.'
  },
  {
    id: 'gp_rules',
    qEn: '🌿 How do Green Points (GP) & QR Check-in/out work?',
    qTr: '🌿 Green Point (GP) ve QR Giriş-Çıkış nasıl çalışır?',
    aEn: 'Reserve a desk or court, scan your QR code at arrival (Check-in) and when leaving (Check-out). Checking out on time frees the slot and awards +15 GP! Reaching 100 GP unlocks Green Builder perks and 15% cafeteria discounts.',
    aTr: 'Masanızı veya sahanızı ayırtın, vardığınızda (Check-in) ve ayrılırken (Check-out) QR kodunuzu okutun. Zamanında çıkış yapmak +15 GP kazandırır! 100 GP’ye ulaşınca Green Builder ayrıcalıkları ve yemekhanede %15 indirim açılır.'
  },
  {
    id: 'library_hours',
    qEn: '📚 Library Floors & Smart Energy Rules',
    qTr: '📚 Kütüphane Katları ve Enerji Tasarrufu',
    aEn: 'To save heating & lighting energy, students fill Floor 1 first. Once Floor 1 reaches 85% occupancy, Micro-Zone 2A on Floor 2 unlocks automatically.',
    aTr: 'Isıtma ve aydınlatma enerjisinden tasarruf etmek için önce Kat 1 doldurulur. Kat 1 %85 doluluğa ulaştığında Kat 2 (2A Bölgesi) otomatik açılır.'
  }
];

export default function App() {
  const [profile, setProfile] = useState<ProfileType>(null);
  const [lang, setLang] = useState<Lang>('tr');
  const [activeTab, setActiveTab] = useState<TabType>('reservations');
  const [gpBalance, setGpBalance] = useState<number>(65);

  // Library Energy & Reservation State
  const [desks, setDesks] = useState<Desk[]>(INITIAL_DESKS);
  const [selectedFloor, setSelectedFloor] = useState<1 | 2 | 3>(1);
  const [simulate86, setSimulate86] = useState<boolean>(false);

  // Normal Reservation Form State (1, 3, 3+ hours!)
  const [qrCategory, setQrCategory] = useState<'Library' | 'Basketball' | 'Tennis'>('Library');
  const [qrType, setQrType] = useState<'PC' | 'Std'>('Std');
  const [qrMode, setQrMode] = useState<'Solo' | 'Grp'>('Solo');
  const [qrZone, setQrZone] = useState<'Quiet' | 'Norm'>('Norm');
  const [qrDate, setQrDate] = useState<string>('Today');
  const [qrDuration, setQrDuration] = useState<'1' | '3' | '3+'>('1');
  const [qrStart, setQrStart] = useState<string>('12:00');
  const [selectedDeskId, setSelectedDeskId] = useState<string | null>(null);

  // Active Reservations with QR Check-in / Check-out
  const [myReservations, setMyReservations] = useState<ReservationRecord[]>([
    {
      id: 'RES-842',
      facility: 'Library · STD-01',
      detail: 'Quiet · Solo · 35W',
      date: 'Today',
      timeSlot: '10:00 - 13:00',
      duration: '3h',
      checkedIn: false,
      checkedOut: false,
      gpEarned: 15
    }
  ]);
  const [qrModalRes, setQrModalRes] = useState<ReservationRecord | null>(null);

  // Share & Owner Contact Modal State
  const [shareFilter, setShareFilter] = useState<ShareFilter>('all');
  const [claimedIds, setClaimedIds] = useState<string[]>([]);
  const [coffeeDiscountActive, setCoffeeDiscountActive] = useState<boolean>(false);

  const handleRedeemCoffeeDiscount = () => {
    if (coffeeDiscountActive) return;
    if (gpBalance < 500) {
      showToast(
        lang === 'en'
          ? `You need ${500 - gpBalance} more GP to unlock 50% off coffee!`
          : `Kahvede %50 indirim için ${500 - gpBalance} GP daha gerekli!`
      );
      return;
    }
    setGpBalance((g) => g - 500);
    setCoffeeDiscountActive(true);
    showToast(
      lang === 'en'
        ? '500 GP redeemed! 50% Coffee Discount voucher activated (Code: GREEN50).'
        : '500 GP kullanıldı! Kahvede %50 İndirim kuponu aktif (Kod: GREEN50).'
    );
  };
  const [ownerModalItem, setOwnerModalItem] = useState<ShareItem | null>(null);
  const [quickSentMessage, setQuickSentMessage] = useState<string | null>(null);

  // Quick Guide & Preset-Only Chatbot State
  const [guideOpen, setGuideOpen] = useState<boolean>(true);
  const [chatOpen, setChatOpen] = useState<boolean>(false);
  const [chatHistory, setChatHistory] = useState<
    { sender: 'bot' | 'user'; textEn: string; textTr: string }[]
  >([
    {
      sender: 'bot',
      textEn: 'Hi! Pick a topic below to get instant campus info (no typing needed):',
      textTr: 'Selam! Anında kampüs bilgisi almak için aşağıdaki sorulardan birine dokun:'
    }
  ]);

  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 4000);
  };

  const handleLogin = (selected: 'low_gp' | 'high_gp') => {
    setProfile(selected);
    setGpBalance(selected === 'low_gp' ? 65 : 520);
  };

  // Floor 1 occupancy calculation
  const floor1OccupiedCount = desks.filter((d) => d.floor === 1 && d.status !== 'OFF').length;
  const floor1Total = desks.filter((d) => d.floor === 1).length;
  const floor1Percent = simulate86
    ? 86
    : Math.round((floor1OccupiedCount / floor1Total) * 100);
  const isFloor2Unlocked = floor1Percent >= 85;

  // Wattage & kWh estimate for Reservation (1, 3, 3+ = 4h est)
  const durationHoursNum = qrDuration === '1' ? 1 : qrDuration === '3' ? 3 : 4;
  const activeWatts =
    qrCategory !== 'Library'
      ? 0
      : qrType === 'PC'
      ? qrMode === 'Grp'
        ? 260
        : 140
      : qrMode === 'Grp'
      ? 180
      : 35;
  const estKwh = ((activeWatts * durationHoursNum) / 1000).toFixed(2);

  // Tap any white desk to select it for reservation
  const handleDeskTap = (desk: Desk) => {
    if (desk.status !== 'OFF') return;
    setQrCategory('Library');
    setSelectedDeskId(desk.id);
    setQrType(desk.type === 'PC' ? 'PC' : 'Std');
    setQrMode(desk.mode);
    setQrZone(desk.zone);
    showToast(
      lang === 'en'
        ? `Selected ${desk.id} (${desk.type}). Choose 1h / 3h / 3+ and click Confirm!`
        : `${desk.id} (${desk.type}) seçildi. 1 / 3 / 3+ saat seçip Onayla'ya bas!`
    );
  };

  // Confirm Normal Reservation -> Creates QR Pass for Check-in / Check-out
  const handleConfirmReservation = () => {
    const durationLabel = qrDuration === '3+' ? '3+h' : `${qrDuration}h`;

    if (qrCategory === 'Library') {
      const targetType = qrType === 'PC' ? 'PC' : 'Standard';
      const candidate =
        (selectedDeskId
          ? desks.find((d) => d.id === selectedDeskId && d.status === 'OFF')
          : null) ||
        desks.find(
          (d) =>
            (d.floor === 1 || (isFloor2Unlocked && d.floor === 2)) &&
            d.status === 'OFF' &&
            d.type === targetType &&
            d.mode === qrMode
        ) ||
        desks.find((d) => d.floor === 1 && d.status === 'OFF');

      if (candidate) {
        setDesks((prev) =>
          prev.map((d) => (d.id === candidate.id ? { ...d, status: 'RES' } : d))
        );
        const newRes: ReservationRecord = {
          id: `RES-${Math.floor(100 + Math.random() * 900)}`,
          facility: `Library · ${candidate.id}`,
          detail: `${candidate.zone} · ${candidate.mode} · ${candidate.watts}W`,
          date: qrDate,
          timeSlot: `${qrStart} (${durationLabel})`,
          duration: durationLabel,
          checkedIn: false,
          checkedOut: false,
          gpEarned: 15
        };
        setMyReservations((prev) => [newRes, ...prev]);
        setSelectedDeskId(null);
        setQrModalRes(newRes);
        showToast(
          lang === 'en'
            ? `Reserved ${candidate.id} (${durationLabel} @ ${qrStart})! Scan QR at desk to Check-In.`
            : `${candidate.id} rezerve edildi (${durationLabel} @ ${qrStart})! Masada QR ile Check-In yap.`
        );
      } else {
        showToast(
          lang === 'en'
            ? 'No white desk left on Floor 1. Toggle 86% above to unlock Zone 2A.'
            : 'Kat 1’de boş masa kalmadı. 2A bölgesini açmak için %86 anahtarını aç.'
        );
      }
    } else {
      const newRes: ReservationRecord = {
        id: `RES-${Math.floor(100 + Math.random() * 900)}`,
        facility: `${qrCategory} Court`,
        detail: 'Outdoor Court · 0W HVAC',
        date: qrDate,
        timeSlot: `${qrStart} (${durationLabel})`,
        duration: durationLabel,
        checkedIn: false,
        checkedOut: false,
        gpEarned: 10
      };
      setMyReservations((prev) => [newRes, ...prev]);
      setQrModalRes(newRes);
      showToast(
        lang === 'en'
          ? `${qrCategory} Court reserved (${durationLabel} @ ${qrStart})! Use QR Pass at gate.`
          : `${qrCategory} Sahası rezerve edildi (${durationLabel} @ ${qrStart})! Kapıda QR okut.`
      );
    }
  };

  // QR Check-In & Check-Out Action
  const handleQrAction = (resId: string, action: 'checkin' | 'checkout') => {
    setMyReservations((prev) =>
      prev.map((r) => {
        if (r.id !== resId) return r;
        if (action === 'checkin') {
          return { ...r, checkedIn: true };
        }
        return { ...r, checkedOut: true };
      })
    );

    if (qrModalRes && qrModalRes.id === resId) {
      setQrModalRes((prev) =>
        prev
          ? {
              ...prev,
              checkedIn: action === 'checkin' ? true : prev.checkedIn,
              checkedOut: action === 'checkout' ? true : prev.checkedOut
            }
          : null
      );
    }

    if (action === 'checkin') {
      showToast(
        lang === 'en'
          ? 'QR Check-In verified! Enjoy your session.'
          : 'QR Check-In doğrulandı! İyi çalışmalar.'
      );
    } else {
      setGpBalance((g) => g + 15);
      // Free up desk if it was a library desk
      const targetRes = myReservations.find((r) => r.id === resId);
      if (targetRes && targetRes.facility.startsWith('Library · ')) {
        const deskCode = targetRes.facility.replace('Library · ', '');
        setDesks((prev) =>
          prev.map((d) => (d.id === deskCode ? { ...d, status: 'OFF' } : d))
        );
      }
      showToast(
        lang === 'en'
          ? 'QR Check-Out complete! Spot released cleanly (+15 GP).'
          : 'QR Check-Out tamamlandı! Masa/saha boşaltıldı (+15 GP).'
      );
    }
  };

  const handleClaimNoteOrFood = (id: string, gp: number, label: string) => {
    if (claimedIds.includes(id)) return;
    setClaimedIds([...claimedIds, id]);
    setGpBalance((g) => g + gp);
    showToast(`${label} (+${gp} GP)`);
  };

  const handleSelectFaq = (faq: BotFAQ) => {
    setChatHistory((prev) => [
      ...prev,
      { sender: 'user', textEn: faq.qEn, textTr: faq.qTr },
      { sender: 'bot', textEn: faq.aEn, textTr: faq.aTr }
    ]);
  };

  const tierName =
    gpBalance >= 300
      ? 'Campus Guardian'
      : gpBalance >= 100
      ? 'Green Builder'
      : 'Eco Starter';

  // 1. LOGIN SCREEN ("Sign in as a Low GP" / "Sign in as a High GP")
  if (!profile) {
    return (
      <div className="min-h-screen bg-[#F7FAF7] flex items-center justify-center p-4 relative">
        <button
          onClick={() => setLang(lang === 'en' ? 'tr' : 'en')}
          className="absolute top-5 right-5 inline-flex items-center gap-1.5 bg-white border border-[#E5E7EB] px-3.5 py-2 rounded-full text-xs font-semibold text-[#111827] shadow-sm hover:bg-[#F3F4F6]"
        >
          <Globe className="w-3.5 h-3.5 text-[#166534]" />
          {lang === 'en' ? 'ENG / TR' : 'TR / ENG'}
        </button>

        <div className="max-w-md w-full bg-white rounded-3xl border border-[#E5E7EB] shadow-sm p-8">
          <div className="w-14 h-14 rounded-2xl bg-[#166534] text-white flex items-center justify-center mb-5">
            <Leaf className="w-7 h-7" />
          </div>

          <h1 className="text-2xl font-bold text-[#111827] tracking-tight">
            InCampus
          </h1>
          <p className="text-xs text-[#64748B] mt-1 mb-6">
            {lang === 'en'
              ? 'One Campus. Smarter Resources. Greener Students.'
              : 'Tek Kampüs. Akıllı Kaynaklar. Yeşil Öğrenciler.'}
          </p>

          <div className="space-y-3">
            <button
              onClick={() => handleLogin('low_gp')}
              className="w-full flex items-center justify-between p-4 rounded-2xl border border-[#E5E7EB] bg-[#F7FAF7] hover:border-[#F59E0B] hover:bg-[#FFFBEB] transition-all text-left"
            >
              <div>
                <div className="font-bold text-[#111827] text-base">
                  Sign in as a Low GP
                </div>
                <div className="text-xs text-[#64748B] mt-0.5">
                  {lang === 'en'
                    ? 'Start with 65 GP (Eco Starter) • Earn GP via reservations, food & notes'
                    : '65 GP (Eco Starter) ile başla • Rezervasyon, yemek ve notlarla GP kazan'}
                </div>
              </div>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#FEF3C7] text-[#B45309]">
                65 GP
              </span>
            </button>

            <button
              onClick={() => handleLogin('high_gp')}
              className="w-full flex items-center justify-between p-4 rounded-2xl border border-[#E5E7EB] bg-[#F7FAF7] hover:border-[#166534] hover:bg-[#ECFDF5] transition-all text-left"
            >
              <div>
                <div className="font-bold text-[#111827] text-base">
                  Sign in as a High GP
                </div>
                <div className="text-xs text-[#64748B] mt-0.5">
                  {lang === 'en'
                    ? 'Start with 520 GP (Campus Guardian) • Redeem 500 GP for 50% off coffee'
                    : '520 GP (Campus Guardian) ile başla • 500 GP ile kahvede %50 indirim kullan'}
                </div>
              </div>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#DCFCE7] text-[#166534]">
                520 GP
              </span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const filteredShare =
    shareFilter === 'all'
      ? SHARE_ITEMS
      : SHARE_ITEMS.filter((i) => i.category === shareFilter);

  return (
    <div className="min-h-screen bg-[#F7FAF7] text-[#111827] pb-24">
      {/* TOP PERSISTENT GP HEADER */}
      <header className="bg-white border-b border-[#E5E7EB] sticky top-0 z-20">
        <div className="max-w-xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#166534] text-white flex items-center justify-center">
              <Leaf className="w-4 h-4" />
            </div>
            <div>
              <div className="text-sm font-bold leading-none">Ali Yilmaz</div>
              <div className="text-[11px] text-[#64748B] mt-0.5">{tierName}</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 bg-[#DCFCE7] text-[#166534] text-xs font-bold px-3 py-1 rounded-full">
              <Trophy className="w-3.5 h-3.5" />
              {gpBalance} GP
            </span>

            <button
              onClick={() => setLang(lang === 'en' ? 'tr' : 'en')}
              className="px-2.5 py-1 rounded-lg border border-[#E5E7EB] text-xs font-bold text-[#374151] hover:bg-[#F3F4F6]"
            >
              {lang === 'en' ? 'ENG' : 'TR'}
            </button>

            <button
              onClick={() => {
                setProfile(null);
                setClaimedIds([]);
                setCoffeeDiscountActive(false);
              }}
              className="p-1.5 text-[#64748B] hover:text-[#111827]"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* TOAST FEEDBACK */}
      {toastMsg && (
        <div className="max-w-xl mx-auto px-4 pt-3">
          <div className="bg-[#166534] text-white text-xs font-medium px-4 py-3 rounded-2xl flex items-center justify-between shadow-sm">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-[#A3E635]" />
              {toastMsg}
            </span>
          </div>
        </div>
      )}

      {/* MAIN SHELL */}
      <main className="max-w-xl mx-auto px-4 pt-4 space-y-4">
        {/* ============================================================ */}
        {/* TOP QUICK GUIDE (SIMPLE SUMMARY FOR EVERYONE)                */}
        {/* ============================================================ */}
        <section className="bg-white rounded-3xl border border-[#E5E7EB] p-4 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
          <button
            onClick={() => setGuideOpen(!guideOpen)}
            className="w-full flex items-center justify-between text-left"
          >
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-xl bg-[#DCFCE7] text-[#166534] flex items-center justify-center">
                <BookOpen className="w-4 h-4" />
              </span>
              <div>
                <h2 className="text-sm font-bold text-[#111827]">
                  {lang === 'en'
                    ? 'Quick Guide — How InCampus Works'
                    : 'Hızlı Rehber — Uygulama Nasıl Çalışır?'}
                </h2>
                <p className="text-[11px] text-[#64748B]">
                  {lang === 'en'
                    ? 'Everything summarized in 3 simple steps'
                    : 'Herkesin anlayabileceği 3 basit adımda tüm özellikler'}
                </p>
              </div>
            </div>
            <ChevronDown
              className={`w-4 h-4 text-[#64748B] transition-transform ${
                guideOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {guideOpen && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-3.5 pt-3.5 border-t border-[#F3F4F6]">
              <div className="bg-[#F7FAF7] rounded-2xl p-3 border border-[#E5E7EB]">
                <div className="text-xs font-bold text-[#166534] mb-1">
                  {lang === 'en' ? '1. Reserve & QR' : '1. Rezerve Et & QR'}
                </div>
                <p className="text-[11px] text-[#374151] leading-relaxed">
                  {lang === 'en'
                    ? 'Book a library desk or sports court (1h, 3h, 3+). Scan QR when arriving & leaving to earn +15 GP.'
                    : 'Kütüphane masası veya saha seç (1, 3, 3+ saat). Girişte ve çıkışta QR okutup +15 GP kazan.'}
                </p>
              </div>

              <div className="bg-[#F7FAF7] rounded-2xl p-3 border border-[#E5E7EB]">
                <div className="text-xs font-bold text-[#166534] mb-1">
                  {lang === 'en' ? '2. Share & Connect' : '2. Paylaş & İletişim'}
                </div>
                <p className="text-[11px] text-[#374151] leading-relaxed">
                  {lang === 'en'
                    ? 'Open course notes directly (AI matched), or message item owners for devices & dorm furniture.'
                    : 'Ders notlarını anında aç (AI önerili), cihaz ve yurt eşyaları için direkt sahibiyle iletişime geç.'}
                </p>
              </div>

              <div className="bg-[#F7FAF7] rounded-2xl p-3 border border-[#E5E7EB]">
                <div className="text-xs font-bold text-[#166534] mb-1">
                  {lang === 'en' ? '3. Zero-Waste Food' : '3. Sıfır Atık Yemek'}
                </div>
                <p className="text-[11px] text-[#374151] leading-relaxed">
                  {lang === 'en'
                    ? 'Pick rescued or smart-portion meals with zero queue and spend your GP on discounts.'
                    : 'Sıra beklemeden kurtarılmış menü veya akıllı porsiyon ayırt, GP puanlarınla indirim kazan.'}
                </p>
              </div>
            </div>
          )}
        </section>

        {/* ============================================================ */}
        {/* TAB 1: NORMAL RESERVATION + QR CHECK-IN / CHECK-OUT          */}
        {/* ============================================================ */}
        {activeTab === 'reservations' && (
          <>
            {/* ACTIVE RESERVATIONS & QR CHECK-IN / CHECK-OUT CARD */}
            <section className="bg-white rounded-3xl border border-[#E5E7EB] p-5 shadow-[0_1px_3px_rgba(0,0,0,0.03)] space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-[#111827]">
                    {lang === 'en'
                      ? 'My Reservations & QR Pass'
                      : 'Rezervasyonlarım & QR Giriş-Çıkış'}
                  </h2>
                  <p className="text-xs text-[#64748B]">
                    {lang === 'en'
                      ? 'Scan QR on arrival (Check-In) and departure (Check-Out)'
                      : 'Vardığında Check-In, çıkarken Check-Out için QR okut'}
                  </p>
                </div>
                <span className="text-xs font-bold bg-[#DCFCE7] text-[#166534] px-2.5 py-1 rounded-full">
                  {myReservations.filter((r) => !r.checkedOut).length}{' '}
                  {lang === 'en' ? 'Active' : 'Aktif'}
                </span>
              </div>

              <div className="space-y-2.5">
                {myReservations.map((res) => (
                  <div
                    key={res.id}
                    className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl p-3.5 flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-[#111827]">
                          {res.facility}
                        </span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            res.checkedOut
                              ? 'bg-[#E5E7EB] text-[#6B7280]'
                              : res.checkedIn
                              ? 'bg-[#DCFCE7] text-[#166534]'
                              : 'bg-[#FEF3C7] text-[#B45309]'
                          }`}
                        >
                          {res.checkedOut
                            ? lang === 'en'
                              ? 'Checked Out'
                              : 'Çıkış Yapıldı'
                            : res.checkedIn
                            ? lang === 'en'
                              ? 'Checked In'
                              : 'İçeride (Aktif)'
                            : lang === 'en'
                            ? 'Awaiting Check-In'
                            : 'Giriş Bekleniyor'}
                        </span>
                      </div>
                      <div className="text-[11px] text-[#64748B] mt-0.5">
                        {res.date} · {res.timeSlot} · {res.detail}
                      </div>
                    </div>

                    {!res.checkedOut && (
                      <button
                        onClick={() => setQrModalRes(res)}
                        className="inline-flex items-center gap-1.5 bg-[#166534] hover:bg-[#14532D] text-white text-xs font-semibold px-3 py-2 rounded-xl shrink-0"
                      >
                        <QrCode className="w-3.5 h-3.5" />
                        {res.checkedIn ? 'QR Out' : 'QR In'}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* MAKE A RESERVATION CARD (NORMAL RESERVATION FLOW) */}
            <section className="bg-white rounded-3xl border border-[#E5E7EB] p-5 shadow-[0_1px_3px_rgba(0,0,0,0.03)] space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-[#111827]">
                    {lang === 'en' ? 'New Reservation' : 'Yeni Rezervasyon Yap'}
                  </h2>
                  <p className="text-xs text-[#64748B]">
                    {lang === 'en'
                      ? 'Pick facility, date, time and duration (1, 3, 3+ hours)'
                      : 'Alan, gün, başlangıç saati ve süreyi (1, 3, 3+ saat) seç'}
                  </p>
                </div>
                <span className="text-xs font-medium text-[#64748B]">
                  {qrCategory === 'Library'
                    ? `Est. ${estKwh} kWh`
                    : '0W HVAC'}
                </span>
              </div>

              {/* 1. FACILITY SELECTOR */}
              <div className="bg-[#F3F4F6] p-1 rounded-xl grid grid-cols-3 gap-1">
                {(['Library', 'Basketball', 'Tennis'] as const).map((fac) => (
                  <button
                    key={fac}
                    onClick={() => {
                      setQrCategory(fac);
                      setSelectedDeskId(null);
                    }}
                    className={`py-2 rounded-lg text-xs font-semibold transition-all ${
                      qrCategory === fac
                        ? 'bg-white text-[#111827] shadow-sm'
                        : 'text-[#64748B] hover:text-[#111827]'
                    }`}
                  >
                    {fac === 'Library'
                      ? lang === 'en'
                        ? 'Library'
                        : 'Kütüphane'
                      : fac === 'Basketball'
                      ? lang === 'en'
                        ? 'Basketball'
                        : 'Basketbol'
                      : lang === 'en'
                      ? 'Tennis'
                      : 'Tenis'}
                  </button>
                ))}
              </div>

              {/* 2. LIBRARY PREFERENCES (ONLY FOR LIBRARY) */}
              {qrCategory === 'Library' && (
                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-[#F3F4F6] p-1 rounded-xl grid grid-cols-2">
                    {(['PC', 'Std'] as const).map((opt) => (
                      <button
                        key={opt}
                        onClick={() => {
                          setQrType(opt);
                          setSelectedDeskId(null);
                        }}
                        className={`py-1.5 rounded-lg text-xs font-semibold transition-all ${
                          qrType === opt
                            ? 'bg-white text-[#111827] shadow-sm'
                            : 'text-[#64748B]'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>

                  <div className="bg-[#F3F4F6] p-1 rounded-xl grid grid-cols-2">
                    {(['Solo', 'Grp'] as const).map((opt) => (
                      <button
                        key={opt}
                        onClick={() => {
                          setQrMode(opt);
                          setSelectedDeskId(null);
                        }}
                        className={`py-1.5 rounded-lg text-xs font-semibold transition-all ${
                          qrMode === opt
                            ? 'bg-white text-[#111827] shadow-sm'
                            : 'text-[#64748B]'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>

                  <div className="bg-[#F3F4F6] p-1 rounded-xl grid grid-cols-2">
                    {(['Quiet', 'Norm'] as const).map((opt) => (
                      <button
                        key={opt}
                        onClick={() => {
                          setQrZone(opt);
                          setSelectedDeskId(null);
                        }}
                        className={`py-1.5 rounded-lg text-xs font-semibold transition-all ${
                          qrZone === opt
                            ? 'bg-white text-[#111827] shadow-sm'
                            : 'text-[#64748B]'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* 3. DATE & START TIME */}
              <div className="grid grid-cols-2 gap-2.5">
                <div className="relative">
                  <select
                    value={qrDate}
                    onChange={(e) => setQrDate(e.target.value)}
                    className="w-full appearance-none bg-white border border-[#E5E7EB] rounded-xl px-3.5 py-2.5 text-xs font-semibold text-[#111827] focus:outline-none focus:border-[#166534]"
                  >
                    <option value="Today">
                      {lang === 'en' ? 'Today (Dec 18)' : 'Bugün (18 Ara)'}
                    </option>
                    <option value="Tomorrow">
                      {lang === 'en' ? 'Tomorrow (Dec 19)' : 'Yarın (19 Ara)'}
                    </option>
                  </select>
                  <Calendar className="w-3.5 h-3.5 text-[#64748B] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>

                <div className="relative">
                  <select
                    value={qrStart}
                    onChange={(e) => setQrStart(e.target.value)}
                    className="w-full appearance-none bg-white border border-[#E5E7EB] rounded-xl px-3.5 py-2.5 text-xs font-semibold text-[#111827] focus:outline-none focus:border-[#166534]"
                  >
                    <option value="12:00">12:00</option>
                    <option value="14:00">14:00</option>
                    <option value="16:00">16:00</option>
                    <option value="18:00">18:00</option>
                    <option value="20:00">20:00</option>
                  </select>
                  <Clock className="w-3.5 h-3.5 text-[#64748B] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              {/* 4. DURATION PILLS: 1 | 3 | 3+ (AS REQUESTED) */}
              <div>
                <div className="text-[11px] font-semibold text-[#64748B] mb-1.5">
                  {lang === 'en' ? 'Duration (Hours)' : 'Süre (Saat)'}
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { val: '1', labelEn: '1 Hour', labelTr: '1 Saat' },
                      { val: '3', labelEn: '3 Hours', labelTr: '3 Saat' },
                      { val: '3+', labelEn: '3+ Hours', labelTr: '3+ Saat' }
                    ] as const
                  ).map((d) => (
                    <button
                      key={d.val}
                      type="button"
                      onClick={() => setQrDuration(d.val)}
                      className={`py-2.5 rounded-xl border text-xs font-bold transition-all ${
                        qrDuration === d.val
                          ? 'border-[#166534] bg-[#DCFCE7] text-[#166534]'
                          : 'border-[#E5E7EB] bg-white text-[#374151] hover:bg-[#F9FAFB]'
                      }`}
                    >
                      {lang === 'en' ? d.labelEn : d.labelTr}
                    </button>
                  ))}
                </div>
              </div>

              {selectedDeskId && qrCategory === 'Library' && (
                <div className="bg-[#DCFCE7]/60 border border-[#166534]/30 rounded-xl px-3.5 py-2 flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#166534]">
                    {lang === 'en'
                      ? `Selected Desk: ${selectedDeskId}`
                      : `Seçilen Masa: ${selectedDeskId}`}
                  </span>
                  <button
                    onClick={() => setSelectedDeskId(null)}
                    className="text-[11px] underline text-[#166534]"
                  >
                    {lang === 'en' ? 'Auto-assign' : 'Otomatik seç'}
                  </button>
                </div>
              )}

              {/* CONFIRM RESERVATION BUTTON */}
              <button
                onClick={handleConfirmReservation}
                className="w-full bg-[#166534] hover:bg-[#14532D] text-white font-semibold text-sm py-3.5 rounded-2xl transition-colors"
              >
                {lang === 'en'
                  ? 'Confirm Reservation & Get QR'
                  : 'Rezervasyonu Onayla & QR Al'}
              </button>
            </section>

            {/* LIBRARY FLOORS & LIVE SEAT MAP (ONLY WHEN LIBRARY IS SELECTED) */}
            {qrCategory === 'Library' && (
              <section className="bg-white rounded-3xl border border-[#E5E7EB] p-5 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
                <div className="flex items-start justify-between gap-2 mb-4">
                  <div>
                    <h2 className="text-base font-bold text-[#111827]">
                      {lang === 'en' ? 'Library Floors' : 'Kütüphane Katları'}
                    </h2>
                    <p className="text-xs text-[#64748B] mt-0.5">
                      {lang === 'en'
                        ? 'Floors 2–3 stay off until Floor 1 ≥ 85%'
                        : 'Kat 1 %85 doluluğa ulaşana kadar Kat 2–3 kapalı kalır'}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 bg-[#FFFBEB] border border-[#FDE68A] text-[#B45309] text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" />
                    Simulated Estimate
                  </span>
                </div>

                {/* 3 FLOOR SELECTOR CARDS */}
                <div className="grid grid-cols-3 gap-2.5 mb-4">
                  <button
                    onClick={() => setSelectedFloor(1)}
                    className={`p-3 rounded-2xl border text-left transition-all ${
                      selectedFloor === 1
                        ? 'border-[#166534] border-2 bg-white'
                        : 'border-[#E5E7EB] bg-[#F9FAFB]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-bold text-[#111827] mb-1.5">
                      <span>Floor 1</span>
                      <span className="text-[#166534]">{floor1Percent}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-[#E5E7EB] rounded-full overflow-hidden mb-2">
                      <div
                        className="h-full bg-[#22C55E] rounded-full transition-all"
                        style={{ width: `${floor1Percent}%` }}
                      />
                    </div>
                    <div className="text-[11px] text-[#64748B]">Open</div>
                  </button>

                  <button
                    onClick={() => isFloor2Unlocked && setSelectedFloor(2)}
                    className={`p-3 rounded-2xl border text-left transition-all ${
                      selectedFloor === 2
                        ? 'border-[#166534] border-2 bg-white'
                        : 'border-[#E5E7EB] bg-[#F9FAFB]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-bold text-[#111827] mb-1.5">
                      <span>Floor 2</span>
                      {isFloor2Unlocked ? (
                        <Unlock className="w-3.5 h-3.5 text-[#166534]" />
                      ) : (
                        <Lock className="w-3.5 h-3.5 text-[#9CA3AF]" />
                      )}
                    </div>
                    <div className="w-full h-1.5 bg-[#E5E7EB] rounded-full overflow-hidden mb-2">
                      <div
                        className="h-full bg-[#22C55E] rounded-full transition-all"
                        style={{ width: isFloor2Unlocked ? '20%' : '0%' }}
                      />
                    </div>
                    <div className="text-[11px] text-[#64748B]">
                      {isFloor2Unlocked ? 'Zone 2A Open' : 'Locked'}
                    </div>
                  </button>

                  <div className="p-3 rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] text-left opacity-80">
                    <div className="flex items-center justify-between text-xs font-bold text-[#111827] mb-1.5">
                      <span>Floor 3</span>
                      <Lock className="w-3.5 h-3.5 text-[#9CA3AF]" />
                    </div>
                    <div className="w-full h-1.5 bg-[#E5E7EB] rounded-full overflow-hidden mb-2" />
                    <div className="text-[11px] text-[#64748B]">Locked</div>
                  </div>
                </div>

                {/* SIMULATE FLOOR 1 AT 86% TOGGLE BAR */}
                <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl px-4 py-3 flex items-center justify-between mb-4">
                  <span className="text-xs font-medium text-[#374151]">
                    Simulate Floor 1 at 86% (Unlock 2A)
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const next = !simulate86;
                      setSimulate86(next);
                      if (!next && selectedFloor === 2) setSelectedFloor(1);
                    }}
                    className={`w-11 h-6 rounded-full transition-colors p-0.5 ${
                      simulate86 ? 'bg-[#166534]' : 'bg-[#D1D5DB]'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                        simulate86 ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                {/* DESK GRID */}
                <div className="grid grid-cols-3 gap-2.5 mb-4">
                  {desks
                    .filter((d) => d.floor === selectedFloor)
                    .map((desk) => {
                      const isOff = desk.status === 'OFF';
                      const isIn = desk.status === 'IN';
                      const isSelected = selectedDeskId === desk.id;

                      return (
                        <button
                          key={desk.id}
                          onClick={() => handleDeskTap(desk)}
                          disabled={!isOff}
                          className={`p-3 rounded-2xl text-left transition-all ${
                            isSelected
                              ? 'bg-[#DCFCE7] border-2 border-[#166534]'
                              : isOff
                              ? 'bg-white border border-[#E5E7EB] hover:border-[#166534] cursor-pointer'
                              : isIn
                              ? 'bg-[#22C55E] text-white border border-[#22C55E] cursor-default'
                              : 'bg-[#F59E0B] text-white border border-[#F59E0B] cursor-default'
                          }`}
                        >
                          <div
                            className={`text-xs font-bold ${
                              isOff || isSelected ? 'text-[#111827]' : 'text-white'
                            }`}
                          >
                            {desk.id}
                          </div>
                          <div
                            className={`text-[11px] mt-0.5 ${
                              isOff || isSelected ? 'text-[#64748B]' : 'text-white/90'
                            }`}
                          >
                            {desk.type} · {desk.watts}W
                          </div>
                        </button>
                      );
                    })}
                </div>

                {/* FOOTER LEGEND */}
                <div className="flex items-center justify-between text-[11px] text-[#64748B] pt-1">
                  <span>
                    {lang === 'en'
                      ? 'Tap any white desk to pick your seat'
                      : 'Masa seçmek için beyaz kutulara dokun'}
                  </span>
                  <div className="flex items-center gap-3 font-medium">
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
                      In
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
                      Res
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-[#D1D5DB]" />
                      Off
                    </span>
                  </div>
                </div>
              </section>
            )}
          </>
        )}

        {/* ============================================================ */}
        {/* TAB 2: SHARE (NOTES = OPEN NOTE, OTHERS = CONNECT WITH OWNER) */}
        {/* ============================================================ */}
        {activeTab === 'share' && (
          <div className="space-y-4">
            <div className="bg-white rounded-3xl border border-[#E5E7EB] p-5">
              <div className="flex items-center justify-between mb-1">
                <h2 className="text-base font-bold text-[#111827]">
                  {lang === 'en' ? 'Circular Share' : 'Kampüs Paylaşım (Share)'}
                </h2>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-[#DCFCE7] text-[#166534] px-2.5 py-0.5 rounded-full">
                  <Sparkles className="w-3 h-3" />
                  {lang === 'en' ? 'AI Match on Notes' : 'Notlarda AI Eşleşmesi'}
                </span>
              </div>
              <p className="text-xs text-[#64748B]">
                {lang === 'en'
                  ? 'Study notes open directly; for devices & furniture, connect directly with the owner.'
                  : 'Ders notları doğrudan açılır; cihaz ve eşyalar için ürün sahibiyle iletişime geçilir.'}
              </p>

              {/* FILTER PILLS */}
              <div className="flex flex-wrap gap-1.5 mt-4">
                {(
                  [
                    { key: 'all', labelEn: 'All', labelTr: 'Tümü' },
                    { key: 'notes', labelEn: 'Study Notes (AI)', labelTr: 'Ders Notları (AI)' },
                    { key: 'device', labelEn: 'Device', labelTr: 'Device' },
                    { key: 'furniture', labelEn: 'Furniture', labelTr: 'Furniture' }
                  ] as const
                ).map((f) => (
                  <button
                    key={f.key}
                    onClick={() => setShareFilter(f.key)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                      shareFilter === f.key
                        ? 'bg-[#166534] text-white'
                        : 'bg-[#F3F4F6] text-[#64748B] hover:text-[#111827]'
                    }`}
                  >
                    {lang === 'en' ? f.labelEn : f.labelTr}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {filteredShare.map((item) => {
                const isNote = item.category === 'notes';
                const matchScore = isNote
                  ? profile === 'high_gp'
                    ? item.highGpMatch!
                    : item.lowGpMatch!
                  : 0;
                const claimed = claimedIds.includes(item.id);

                return (
                  <div
                    key={item.id}
                    className="bg-white rounded-3xl border border-[#E5E7EB] p-5 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      {isNote ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold bg-[#DCFCE7] text-[#166534] px-2.5 py-1 rounded-lg">
                          <FileText className="w-3.5 h-3.5" />
                          {item.courseCode}
                        </span>
                      ) : item.category === 'device' ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold bg-[#F3F4F6] text-[#374151] px-2.5 py-1 rounded-lg">
                          <Laptop className="w-3.5 h-3.5" />
                          Device
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-bold bg-[#F3F4F6] text-[#374151] px-2.5 py-1 rounded-lg">
                          <Armchair className="w-3.5 h-3.5" />
                          Furniture
                        </span>
                      )}

                      {isNote ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold bg-[#FFFBEB] border border-[#FDE68A] text-[#B45309] px-2.5 py-1 rounded-full">
                          <Sparkles className="w-3 h-3" />
                          %{matchScore} {lang === 'en' ? 'Match' : 'Eşleşme'}
                        </span>
                      ) : (
                        <span className="text-xs font-bold text-[#166534]">
                          +{item.gpReward} GP
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="font-bold text-sm text-[#111827]">
                        {lang === 'en' ? item.titleEn : item.titleTr}
                      </h3>
                      <p className="text-xs text-[#64748B] mt-0.5">
                        {lang === 'en' ? item.subtitleEn : item.subtitleTr} · {item.owner}
                      </p>
                    </div>

                    {isNote && (
                      <div className="bg-[#F7FAF7] border border-[#E5E7EB] rounded-2xl p-3 flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 text-[#166534] shrink-0 mt-0.5" />
                        <p className="text-xs text-[#374151]">
                          {lang === 'en' ? item.aiNoteEn : item.aiNoteTr}
                        </p>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-2 border-t border-[#F3F4F6]">
                      <div className="flex gap-1.5">
                        {(lang === 'en' ? item.tagsEn : item.tagsTr).map((t) => (
                          <span
                            key={t}
                            className="text-[11px] bg-[#F3F4F6] text-[#64748B] px-2 py-0.5 rounded-md"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {isNote ? (
                        <button
                          onClick={() =>
                            handleClaimNoteOrFood(
                              item.id,
                              item.gpReward,
                              lang === 'en' ? item.titleEn : item.titleTr
                            )
                          }
                          className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl transition-colors ${
                            claimed
                              ? 'bg-[#22C55E] text-white'
                              : 'bg-[#166534] hover:bg-[#14532D] text-white'
                          }`}
                        >
                          {claimed ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              {lang === 'en' ? 'Opened' : 'Açıldı'}
                            </>
                          ) : (
                            <>
                              <Download className="w-3.5 h-3.5" />
                              {lang === 'en' ? 'Open Note' : 'Notu Aç'}
                            </>
                          )}
                        </button>
                      ) : (
                        <button
                          onClick={() => {
                            setOwnerModalItem(item);
                            setQuickSentMessage(null);
                          }}
                          className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl transition-colors ${
                            claimed
                              ? 'bg-[#22C55E] text-white'
                              : 'bg-[#166534] hover:bg-[#14532D] text-white'
                          }`}
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          {claimed
                            ? lang === 'en'
                              ? 'Connected'
                              : 'Mesaj Gönderildi'
                            : lang === 'en'
                            ? 'Connect with Owner'
                            : 'Sahibiyle İletişime Geç'}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 3: FOOD (SIMPLE, CLEAN, ZERO-WASTE ROUTING)              */}
        {/* ============================================================ */}
        {activeTab === 'food' && (
          <div className="space-y-4">
            <div className="bg-white rounded-3xl border border-[#E5E7EB] p-5">
              <h2 className="text-base font-bold text-[#111827]">
                {lang === 'en' ? 'Simple Campus Food' : 'Basit Kampüs Yemek Menüsü'}
              </h2>
              <p className="text-xs text-[#64748B] mt-0.5">
                {lang === 'en'
                  ? '3 simple daily zero-waste options with instant Green Point rewards.'
                  : 'Anında Green Point kazandıran 3 sade günlük sıfır atık yemek seçeneği.'}
              </p>
            </div>

            {/* 500 GP -> 50% COFFEE DISCOUNT REWARD CARD */}
            <div className="bg-gradient-to-r from-[#166534] to-[#14532D] text-white rounded-3xl p-5 shadow-sm flex items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 bg-white/15 text-[#A3E635] text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                  <Coffee className="w-3.5 h-3.5" />
                  <span>{lang === 'en' ? 'GP Reward Perk' : 'GP Ödül Avantajı'}</span>
                </div>
                <h3 className="font-bold text-sm">
                  {lang === 'en'
                    ? '50% Discount on Any Campus Coffee'
                    : 'Kampüs Kahvelerinde %50 İndirim'}
                </h3>
                <p className="text-xs text-white/80">
                  {coffeeDiscountActive
                    ? lang === 'en'
                      ? 'Active! Show code GREEN50 at Library Café.'
                      : 'Aktif! Kütüphane Kafe’de GREEN50 kodunu göster.'
                    : lang === 'en'
                    ? `Redeem for 500 GP (Your balance: ${gpBalance} GP)`
                    : `500 GP karşılığında kullan (Bakiyen: ${gpBalance} GP)`}
                </p>
              </div>

              <button
                onClick={handleRedeemCoffeeDiscount}
                disabled={coffeeDiscountActive}
                className={`shrink-0 px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all inline-flex items-center gap-1.5 ${
                  coffeeDiscountActive
                    ? 'bg-[#22C55E] text-white cursor-default'
                    : gpBalance >= 500
                    ? 'bg-[#A3E635] hover:bg-[#BEF264] text-[#111827]'
                    : 'bg-white/15 text-white/70 hover:bg-white/25'
                }`}
              >
                <Ticket className="w-3.5 h-3.5" />
                {coffeeDiscountActive
                  ? lang === 'en'
                    ? 'Active (GREEN50)'
                    : 'Aktif (GREEN50)'
                  : lang === 'en'
                  ? 'Redeem 500 GP'
                  : '500 GP Kullan'}
              </button>
            </div>

            <div className="space-y-3">
              {FOOD_MENU.map((food) => {
                const ordered = claimedIds.includes(food.id);
                const title = lang === 'en' ? food.nameEn : food.nameTr;

                return (
                  <div
                    key={food.id}
                    className="bg-white rounded-3xl border border-[#E5E7EB] p-5 flex items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-semibold bg-[#DCFCE7] text-[#166534] px-2.5 py-0.5 rounded-full">
                          {lang === 'en' ? food.badgeEn : food.badgeTr}
                        </span>
                        <span className="text-[11px] text-[#64748B] inline-flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {lang === 'en' ? food.prepEn : food.prepTr}
                        </span>
                      </div>

                      <h3 className="font-bold text-sm text-[#111827]">{title}</h3>
                      <p className="text-xs text-[#64748B]">
                        {lang === 'en' ? food.venueEn : food.venueTr} ·{' '}
                        <span className="text-[#166534] font-semibold">
                          +{food.gpBonus} GP
                        </span>
                      </p>
                    </div>

                    <div className="text-right shrink-0 space-y-1.5">
                      <div className="text-base font-bold text-[#111827]">
                        {food.price}
                      </div>
                      <button
                        onClick={() =>
                          handleClaimNoteOrFood(food.id, food.gpBonus, title)
                        }
                        className={`text-xs font-semibold px-3.5 py-2 rounded-xl transition-colors ${
                          ordered
                            ? 'bg-[#22C55E] text-white'
                            : 'bg-[#166534] hover:bg-[#14532D] text-white'
                        }`}
                      >
                        {ordered
                          ? lang === 'en'
                            ? 'Reserved'
                            : 'Ayırtıldı'
                          : lang === 'en'
                          ? 'Reserve'
                          : 'Ayırt'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>

      {/* ============================================================ */}
      {/* MODAL 1: QR CHECK-IN / CHECK-OUT PASS                        */}
      {/* ============================================================ */}
      {qrModalRes && (
        <div className="fixed inset-0 bg-black/40 z-40 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold bg-[#DCFCE7] text-[#166534] px-2.5 py-1 rounded-full">
                {qrModalRes.id}
              </span>
              <button
                onClick={() => setQrModalRes(null)}
                className="p-1 text-[#64748B] hover:text-[#111827]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="text-center space-y-1">
              <h3 className="text-base font-bold text-[#111827]">
                {qrModalRes.facility}
              </h3>
              <p className="text-xs text-[#64748B]">
                {qrModalRes.date} · {qrModalRes.timeSlot}
              </p>
            </div>

            {/* Clean Simulated QR Code Graphic */}
            <div className="bg-[#F7FAF7] border border-[#E5E7EB] rounded-2xl p-5 flex flex-col items-center justify-center">
              <div className="w-36 h-36 bg-white border-2 border-[#166534] rounded-2xl p-3 grid grid-cols-5 grid-rows-5 gap-1">
                {Array.from({ length: 25 }).map((_, idx) => (
                  <div
                    key={idx}
                    className={`rounded-sm ${
                      [0, 1, 2, 4, 5, 6, 10, 12, 14, 18, 20, 21, 22, 24].includes(
                        idx
                      )
                        ? 'bg-[#111827]'
                        : 'bg-[#E5E7EB]/40'
                    }`}
                  />
                ))}
              </div>
              <span className="text-[11px] font-mono text-[#64748B] mt-2">
                SCAN AT DESK / GATE SENSOR
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                disabled={qrModalRes.checkedIn}
                onClick={() => handleQrAction(qrModalRes.id, 'checkin')}
                className={`py-3 rounded-xl text-xs font-bold transition-colors ${
                  qrModalRes.checkedIn
                    ? 'bg-[#DCFCE7] text-[#166534] cursor-default'
                    : 'bg-[#166534] hover:bg-[#14532D] text-white'
                }`}
              >
                {qrModalRes.checkedIn
                  ? lang === 'en'
                    ? '✓ Checked In'
                    : '✓ Giriş Yapıldı'
                  : lang === 'en'
                  ? 'Simulate QR Check-In'
                  : 'QR Check-In Yap'}
              </button>

              <button
                disabled={!qrModalRes.checkedIn || qrModalRes.checkedOut}
                onClick={() => handleQrAction(qrModalRes.id, 'checkout')}
                className={`py-3 rounded-xl text-xs font-bold transition-colors ${
                  qrModalRes.checkedOut
                    ? 'bg-[#E5E7EB] text-[#6B7280]'
                    : !qrModalRes.checkedIn
                    ? 'bg-[#F3F4F6] text-[#9CA3AF] cursor-not-allowed'
                    : 'bg-[#F59E0B] hover:bg-[#D97706] text-white'
                }`}
              >
                {qrModalRes.checkedOut
                  ? lang === 'en'
                    ? '✓ Checked Out'
                    : '✓ Çıkış Yapıldı'
                  : lang === 'en'
                  ? 'QR Check-Out (+15 GP)'
                  : 'QR Check-Out (+15 GP)'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODAL 2: CONNECT WITH THE OWNER (FOR DEVICE & FURNITURE)     */}
      {/* ============================================================ */}
      {ownerModalItem && (
        <div className="fixed inset-0 bg-black/40 z-40 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold bg-[#DCFCE7] text-[#166534] px-2.5 py-1 rounded-full">
                {lang === 'en' ? 'Connect with Owner' : 'Sahibiyle İletişime Geç'}
              </span>
              <button
                onClick={() => setOwnerModalItem(null)}
                className="p-1 text-[#64748B] hover:text-[#111827]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#111827]">
                {lang === 'en' ? ownerModalItem.titleEn : ownerModalItem.titleTr}
              </h3>
              <p className="text-xs text-[#64748B] mt-1 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#166534]" />
                {ownerModalItem.owner} · {ownerModalItem.ownerContact}
              </p>
            </div>

            <div className="space-y-2">
              <div className="text-[11px] font-semibold text-[#64748B]">
                {lang === 'en'
                  ? 'Send a quick handover message:'
                  : 'Hızlı teslimat mesajı seç:'}
              </div>
              {(
                [
                  {
                    en: 'Hi! Is this still available to borrow/pick up today on campus?',
                    tr: 'Selam! Bugün kampüste ödünç/teslim almak için hala müsait mi?'
                  },
                  {
                    en: 'Can we meet at the Main Library entrance in 15 mins?',
                    tr: '15 dakika sonra Merkez Kütüphane girişinde buluşabilir miyiz?'
                  }
                ] as const
              ).map((preset, i) => {
                const msgText = lang === 'en' ? preset.en : preset.tr;
                return (
                  <button
                    key={i}
                    onClick={() => {
                      setQuickSentMessage(msgText);
                      if (!claimedIds.includes(ownerModalItem.id)) {
                        setClaimedIds([...claimedIds, ownerModalItem.id]);
                        setGpBalance((g) => g + ownerModalItem.gpReward);
                      }
                      showToast(
                        lang === 'en'
                          ? `Message sent to ${ownerModalItem.owner}! (+${ownerModalItem.gpReward} GP)`
                          : `${ownerModalItem.owner} kişisine mesaj iletildi! (+${ownerModalItem.gpReward} GP)`
                      );
                    }}
                    className="w-full text-left p-3 rounded-2xl border border-[#E5E7EB] hover:border-[#166534] bg-[#F9FAFB] text-xs text-[#111827] flex items-center justify-between gap-2"
                  >
                    <span>{msgText}</span>
                    <Send className="w-3.5 h-3.5 text-[#166534] shrink-0" />
                  </button>
                );
              })}
            </div>

            {quickSentMessage && (
              <div className="bg-[#DCFCE7] text-[#166534] text-xs font-medium p-3 rounded-2xl">
                ✓ {lang === 'en' ? 'Sent:' : 'Gönderildi:'} "{quickSentMessage}"
              </div>
            )}
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* FLOATING PRESET-ONLY CAMPUS ASSISTANT (NO FREE TEXT INPUT)    */}
      {/* ============================================================ */}
      <button
        onClick={() => setChatOpen(!chatOpen)}
        className="fixed bottom-20 right-4 z-30 inline-flex items-center gap-2 bg-[#166534] hover:bg-[#14532D] text-white text-xs font-bold px-4 py-3 rounded-full shadow-lg"
      >
        <Bot className="w-4 h-4 text-[#A3E635]" />
        <span>{lang === 'en' ? 'Campus Q&A' : 'Kampüs Asistan'}</span>
      </button>

      {chatOpen && (
        <div className="fixed bottom-36 right-4 left-4 sm:left-auto sm:w-96 z-40 bg-white rounded-3xl border border-[#E5E7EB] shadow-2xl overflow-hidden flex flex-col max-h-[70vh]">
          <div className="bg-[#166534] text-white px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bot className="w-4 h-4 text-[#A3E635]" />
              <div>
                <div className="text-xs font-bold">
                  {lang === 'en'
                    ? 'InCampus Quick Assistant'
                    : 'InCampus Hızlı Asistan'}
                </div>
                <div className="text-[10px] text-white/80">
                  {lang === 'en'
                    ? 'Tap a question below (preset answers)'
                    : 'Hazır sorulardan birine dokun (yazı girişi kapalı)'}
                </div>
              </div>
            </div>
            <button onClick={() => setChatOpen(false)}>
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* CHAT MESSAGES */}
          <div className="p-3.5 space-y-2.5 overflow-y-auto flex-1 bg-[#F7FAF7]">
            {chatHistory.map((m, i) => (
              <div
                key={i}
                className={`text-xs p-3 rounded-2xl leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-[#166534] text-white ml-8'
                    : 'bg-white border border-[#E5E7EB] text-[#111827] mr-6'
                }`}
              >
                {lang === 'en' ? m.textEn : m.textTr}
              </div>
            ))}
          </div>

          {/* PRESET BUTTONS ONLY — NO TEXT INPUT FIELD */}
          <div className="p-3 bg-white border-t border-[#E5E7EB] space-y-1.5">
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] px-1">
              {lang === 'en' ? 'Select a Question:' : 'Bir Soru Seçin:'}
            </div>
            <div className="grid grid-cols-1 gap-1.5 max-h-36 overflow-y-auto">
              {PRESET_FAQS.map((faq) => (
                <button
                  key={faq.id}
                  onClick={() => handleSelectFaq(faq)}
                  className="text-left text-xs font-medium bg-[#F3F4F6] hover:bg-[#DCFCE7] hover:text-[#166534] text-[#111827] px-3 py-2 rounded-xl transition-colors"
                >
                  {lang === 'en' ? faq.qEn : faq.qTr}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* BOTTOM NAVIGATION BAR */}
      <nav className="fixed bottom-0 inset-x-0 bg-white border-t border-[#E5E7EB] z-20">
        <div className="max-w-xl mx-auto grid grid-cols-3 h-16">
          <button
            onClick={() => setActiveTab('reservations')}
            className={`flex flex-col items-center justify-center gap-1 text-xs font-semibold transition-colors ${
              activeTab === 'reservations'
                ? 'text-[#166534]'
                : 'text-[#64748B] hover:text-[#111827]'
            }`}
          >
            <Zap className="w-5 h-5" />
            <span>{lang === 'en' ? 'Reserve' : 'Rezervasyon'}</span>
          </button>

          <button
            onClick={() => setActiveTab('share')}
            className={`flex flex-col items-center justify-center gap-1 text-xs font-semibold transition-colors ${
              activeTab === 'share'
                ? 'text-[#166534]'
                : 'text-[#64748B] hover:text-[#111827]'
            }`}
          >
            <Share2 className="w-5 h-5" />
            <span>Share</span>
          </button>

          <button
            onClick={() => setActiveTab('food')}
            className={`flex flex-col items-center justify-center gap-1 text-xs font-semibold transition-colors ${
              activeTab === 'food'
                ? 'text-[#166534]'
                : 'text-[#64748B] hover:text-[#111827]'
            }`}
          >
            <Utensils className="w-5 h-5" />
            <span>Food</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
