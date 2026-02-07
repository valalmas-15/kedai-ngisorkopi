import React, { useState, useEffect } from "react";
import {
  Coffee,
  Mountain,
  MapPin,
  Phone,
  Instagram,
  Menu as MenuIcon,
  X,
  Star,
  Clock,
  Compass,
  CheckCircle2,
  Leaf,
  Utensils,
  Bird,
  Trees,
  GraduationCap,
  Waves,
  Users,
  ChefHat,
  Flame,
  Camera,
  UserCheck,
  Heart,
  Calendar,
  ArrowRight,
  User,
  Soup,
  IceCream,
  GlassWater,
  Beaker,
  Zap,
  Info,
  List,
} from "lucide-react";

/**
 * --- IMPORT ASSETS ---
 * Pastikan file gambar ada di folder src/assets/
 */
import heroBg from "./assets/foto_atas_batu.jpg";
import kedaiDepan from "./assets/kedai_depan.jpeg";
import kedaiDalam from "./assets/kedai_dalam.jpeg";
import guideAct from "./assets/kegiatan_di_banyu_anjlok.jpg";
import ecoPlant from "./assets/penanaman.jpg";

const IMAGE_ASSETS = {
  heroBackground: heroBg,
  suasanaKedai1: kedaiDepan,
  suasanaKedai2: kedaiDalam,
  guideActivity: guideAct,
  ecoPlanting: ecoPlant,
  teamPlaceholder:
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
};

const NavLink = ({ href, id, children, onClick, scrolled }) => (
  <a
    href={href}
    className={`hover:text-[#D4A373] transition-colors font-semibold tracking-wide uppercase text-xs cursor-pointer ${scrolled ? "text-[#3C2A21]" : "text-white"}`}
    onClick={(e) => onClick(e, id)}
  >
    {children}
  </a>
);

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [selectedMenuItem, setSelectedMenuItem] = useState(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({ top: element.offsetTop - 80, behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  const menuCategories = [
    "Semua",
    "Special Product",
    "Nyamian",
    "Frozen Snack",
    "Wareg.an",
    "Rerempahan",
    "Teh",
    "Flower Tea",
    "Hot Coffee",
    "Pisuan",
    "Milky Milkshake",
    "Mocktail Coffee",
    "Mocktail",
  ];

  const categoryPriceRanges = {
    Semua: "Koleksi Signature & Special",
    "Special Product": "Produk Unggulan & Musiman",
    Nyamian: "7rb - 15rb",
    "Frozen Snack": "10rb - 18rb",
    "Wareg.an": "12rb - 25rb",
    Rerempahan: "8rb - 15rb",
    Teh: "5rb - 12rb",
    "Flower Tea": "10rb - 18rb",
    "Hot Coffee": "8rb - 18rb",
    Pisuan: "12rb - 18rb",
    "Milky Milkshake": "15rb - 20rb",
    "Mocktail Coffee": "15rb - 22rb",
    Mocktail: "12rb - 18rb",
  };

  const menuItems = [
    // --- SPECIAL PRODUCT ---
    {
      id: 1,
      name: "Lumpia Umbut",
      category: "Special Product",
      desc: "Sajian langka isi batang muda pohon palem manis alami khas Sewengen.",
      tag: "SPECIAL",
      image:
        "https://images.unsplash.com/photo-1623912301079-05581e194848?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 2,
      name: "Teh Rosella Kering Nyonya Rosly",
      category: "Special Product",
      desc: "Produk herba premium bunga rosella pilihan kaya antioksidan.",
      tag: "SPECIAL",
      image:
        "https://images.unsplash.com/photo-1594901861568-799824b31c71?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 3,
      name: "All Product Coffee Kopitani_84",
      category: "Special Product",
      desc: "Seluruh koleksi biji kopi pilihan terbaik dari pangkalan Kopitani_84.",
      tag: "SPECIAL",
      image:
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800",
    },

    // --- HOT COFFEE (MANDIRI) ---
    {
      id: 4,
      name: "Endel Coffee",
      category: "Hot Coffee",
      desc: "Robusta Moeria klasik dengan seduhan mantap khas lereng Muria.",
      tag: "SIGNATURE",
      image:
        "https://images.unsplash.com/photo-1544145945-f904253d0c7b?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 5,
      name: "Bariyah Coffee",
      category: "Hot Coffee",
      desc: "Blend Robusta-Excelsa bold yang menjadi identitas Kopitani_84.",
      tag: "SIGNATURE",
      image:
        "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 6,
      name: "Tubruk Ngisor Kopi",
      category: "Hot Coffee",
      desc: "Seduhan tubruk signature dengan gula aren asli Sewengen.",
      tag: "SIGNATURE",
      image:
        "https://images.unsplash.com/photo-1580915411954-282cb1b0d780?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 35,
      name: "Kopi Susu Hot / Kopi Coklat",
      category: "Hot Coffee",
      desc: "Pilihan kopi susu berkrim atau paduan mocha cokelat hangat.",
      tag: "",
      image:
        "https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 36,
      name: "Tubruk Lapis / VDrip",
      category: "Hot Coffee",
      desc: "Visual cantik kopi berlapis atau manual brew V60 yang clean.",
      tag: "",
      image:
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800",
    },

    // --- WAREG.AN (MANDIRI/GROUPED) ---
    {
      id: 7,
      name: "Sego Theso",
      category: "Wareg.an",
      desc: "Nasi pedesaan autentik Sewengen, porsi mantap untuk pendaki.",
      tag: "SIGNATURE",
      image:
        "https://images.unsplash.com/photo-1512058560366-cd2429ff5c7c?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 8,
      name: "Nasi Goreng Ngisor Kopi",
      category: "Wareg.an",
      desc: "Nasi goreng signature dengan bumbu ulek tradisional rahasia.",
      tag: "SIGNATURE",
      image:
        "https://images.unsplash.com/photo-1512058560366-cd2429ff5c7c?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 16,
      name: "Nasi Goreng Simbok",
      category: "Wareg.an",
      desc: "Nasi goreng bumbu iris tradisional resep asli simbok.",
      tag: "",
      image:
        "https://images.unsplash.com/photo-1512058560366-cd2429ff5c7c?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 17,
      name: "Ayam Rawit / Teriyaki / Lada Hitam",
      category: "Wareg.an",
      desc: "Olahan ayam dengan pilihan rasa pedas rawit, manis, atau aromatik.",
      tag: "BEST SELLER",
      image:
        "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 18,
      name: "Seblak",
      category: "Wareg.an",
      desc: "Jajanan kuah pedas rempah kencur yang menyegarkan.",
      tag: "",
      image:
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800",
    },

    // --- NYAMIAN ---
    {
      id: 9,
      name: "Tempe Selimut",
      category: "Nyamian",
      desc: "Tempe goreng tepung bumbu kuning yang sangat renyah.",
      tag: "BEST SELLER",
      image:
        "https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 10,
      name: "Bakwan Sayur / Jagung",
      category: "Nyamian",
      desc: "Gorengan panas dadakan: Sayur segar atau jagung manis.",
      tag: "",
      image:
        "https://images.unsplash.com/photo-1621367044541-25217efdb281?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 11,
      name: "Lumpia Rebung / Umbut / Manis",
      category: "Nyamian",
      desc: "Varian lumpia khas Sewengen: Rebung, Umbut Palem, atau rasa Manis.",
      tag: "",
      image:
        "https://images.unsplash.com/photo-1623912301079-05581e194848?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 12,
      name: "Gedhang Crispy",
      category: "Nyamian",
      desc: "Pisang goreng krispi dengan limpahan topping keju cokelat.",
      tag: "BEST SELLER",
      image:
        "https://images.unsplash.com/photo-1590005354167-6da97870c91d?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 13,
      name: "Mie Jowo / Mie Nyemek",
      category: "Nyamian",
      desc: "Mie rempah Jawa asli dengan pilihan kuah pekat atau goreng.",
      tag: "",
      image:
        "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&q=80&w=800",
    },

    // --- FROZEN SNACK ---
    {
      id: 14,
      name: "Mix Snack 1 / 2 / 3",
      category: "Frozen Snack",
      desc: "Varian Mix:\n1: Sosis, Nugget, Scallop\n2: Sosis, Nugget, Kentang\n3: Sosis, Scallop, Kentang",
      tag: "",
      image:
        "https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 15,
      name: "Sosis / Nugget / Scallop / Kentang",
      category: "Frozen Snack",
      desc: "Pilihan kudapan frozen tunggal digoreng panas.",
      tag: "",
      image:
        "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=800",
    },

    // --- REREMPAHAN ---
    {
      id: 19,
      name: "Jahe Obong / Jahe Mix / Larahan",
      category: "Rerempahan",
      desc: "Seduhan jahe bakar asli Sewengen penyejuk raga.",
      tag: "BEST SELLER",
      image:
        "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 20,
      name: "Rempah Jowo / Madu Rempah / Alang-Alang",
      category: "Rerempahan",
      desc: "Minuman herba kesehatan alami dengan madu murni.",
      tag: "",
      image:
        "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=800",
    },

    // --- TEH ---
    {
      id: 21,
      name: "Teh Celup / Rempah / Teh Tarik",
      category: "Teh",
      desc: "Varian teh dari klasik hingga paduan rempah hangat.",
      tag: "",
      image:
        "https://images.unsplash.com/photo-1544787210-282744347841?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 22,
      name: "Lime Tea / Jeruk Nipis",
      category: "Teh",
      desc: "Kesegaran teh dengan perasan jeruk nipis segar.",
      tag: "",
      image:
        "https://images.unsplash.com/photo-1515822338988-184c6d704663?auto=format&fit=crop&q=80&w=800",
    },

    // --- FLOWER TEA ---
    {
      id: 25,
      name: "Kembang Rosella / Kembang Telang",
      category: "Flower Tea",
      desc: "Seduhan bunga alami biru dan merah yang cantik kaya khasiat.",
      tag: "",
      image:
        "https://images.unsplash.com/photo-1594901861568-799824b31c71?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 26,
      name: "Lengkunis / Rosella w/ Lengkunis",
      category: "Flower Tea",
      desc: "Campuran herba bunga Lengkuas, Kunyit, Sereh yang lengkap.",
      tag: "",
      image:
        "https://images.unsplash.com/photo-1544787210-282744347841?auto=format&fit=crop&q=80&w=800",
    },

    // --- PISUAN ---
    {
      id: 27,
      name: "Original / Kawisto / Gula Aren",
      category: "Pisuan",
      desc: "Es kopi susu pisuan dengan rasa klasik, kawis, atau legit aren.",
      tag: "BEST SELLER",
      image:
        "https://images.unsplash.com/photo-1559496417-e7f25cb247f3?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 28,
      name: "Chocolate / Choco Banana / Creamy Vanilla",
      category: "Pisuan",
      desc: "Varian rasa kopi susu pisuan yang modern dan lembut.",
      tag: "",
      image:
        "https://images.unsplash.com/photo-1559496417-e7f25cb247f3?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 29,
      name: "Salted Caramel",
      category: "Pisuan",
      desc: "Paduan manis karamel dan sensasi gurih garam laut.",
      tag: "",
      image:
        "https://images.unsplash.com/photo-1559496417-e7f25cb247f3?auto=format&fit=crop&q=80&w=800",
    },

    // --- MILKY MILKSHAKE ---
    {
      id: 30,
      name: "Taro / Matcha / Chocolate / Red Velvet",
      category: "Milky Milkshake",
      desc: "Milkshake berkrim sejuk dengan pilihan perisa favorit.",
      tag: "",
      image:
        "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&q=80&w=800",
    },

    // --- MOCKTAIL COFFEE (SATU CARD) ---
    {
      id: 31,
      name: "Red Sunset / Cloudy Tropical / Sparkling Lemonade",
      category: "Mocktail Coffee",
      desc: "Koleksi Mocktail Coffee signature dengan paduan soda dan buah segar.",
      tag: "SPECIAL / COFFEE",
      image:
        "https://images.unsplash.com/photo-1513558161293-cdaf76589fdc?auto=format&fit=crop&q=80&w=800",
    },

    // --- MOCKTAIL ---
    {
      id: 32,
      name: "Sweety / Rainbow / Sun Berry",
      category: "Mocktail",
      desc: "Mocktail buah segar warna-warni yang manis.",
      tag: "",
      image:
        "https://images.unsplash.com/photo-1513558161293-cdaf76589fdc?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 33,
      name: "Berry Mint / Apple Mint / Strawberry Mint",
      category: "Mocktail",
      desc: "Kesegaran buah dipadu dengan sensasi daun mint dingin.",
      tag: "",
      image:
        "https://images.unsplash.com/photo-1513558161293-cdaf76589fdc?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 34,
      name: "Orange Sky / Blue Sunset / Melon Squash",
      category: "Mocktail",
      desc: "Minuman soda visual menawan dengan rasa citrus dan melon.",
      tag: "",
      image:
        "https://images.unsplash.com/photo-1513558161293-cdaf76589fdc?auto=format&fit=crop&q=80&w=800",
    },
  ];

  // LOGIK FILTER: 'Semua' hanya menampilkan Signature & Special
  const filteredMenu =
    activeCategory === "Semua"
      ? menuItems.filter(
          (item) =>
            item.tag &&
            (item.tag.includes("SIGNATURE") || item.tag.includes("SPECIAL")),
        )
      : menuItems.filter((item) => item.category === activeCategory);

  const teamMembers = [
    {
      name: "M. Ainul Muttaqin",
      role: "Leader & Speaker",
      expertise:
        "Psikologi Pariwisata UTM. Ahli manajemen trip & psikologi wisatawan.",
      icon: <UserCheck size={48} />,
    },
    {
      name: "Fatihatur Rahmaniyah",
      role: "Speaker & Community Lead",
      expertise: "Lulusan Agribisnis. Fokus pendampingan KWT Desa Somosari.",
      icon: <Leaf size={48} />,
    },
    {
      name: "Ahmad Dwi Putra",
      role: "Creator & Influence",
      expertise: "Konten visual & penggiat aksi lingkungan Muria Raya.",
      icon: <Camera size={48} />,
    },
  ];

  const ecoPrograms = [
    {
      title: "Pelepasan Burung",
      period: "Setiap Bulan",
      icon: <Bird size={36} />,
      desc: "Menjaga keseimbangan fauna lereng Muria.",
    },
    {
      title: "Bakti Alam",
      period: "3 Bulan Sekali",
      icon: <Heart size={36} />,
      desc: "Pembersihan jalur dan konservasi fauna.",
    },
    {
      title: "Penanaman Pohon",
      period: "1 Tahun Sekali",
      icon: <Trees size={36} />,
      desc: "Reboisasi pohon untuk kelestarian Sewengen.",
    },
    {
      title: "Eduwisata",
      period: "Rutin",
      icon: <GraduationCap size={36} />,
      desc: "Edukasi cara merawat dan mengenal tanaman.",
    },
  ];

  const whatsappLink =
    "https://wa.me/?text=Halo%20Team%20Guide%20Putri%20Ayu,%20saya%20tertarik%20dengan%20layanan%20Eduwisata%20dan%20Outbound.";

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#3C2A21] font-sans selection:bg-[#D4A373] selection:text-white overflow-x-hidden">
      {/* --- NAVIGASI --- */}
      <nav
        className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? "bg-[#FDFBF7]/95 backdrop-blur-md shadow-md py-3 md:py-4" : "bg-transparent py-6 text-white"}`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={(e) => scrollToSection(e, "tentang")}
          >
            <div className="bg-[#3C2A21] p-1.5 md:p-2 rounded-lg shadow-lg">
              <Coffee size={20} className="text-[#D4A373] md:w-6 md:h-6" />
            </div>
            <span
              className={`text-lg md:text-2xl font-bold font-serif tracking-tighter ${scrolled ? "text-[#3C2A21]" : "text-white"}`}
            >
              Ngisor<span className="text-[#D4A373]">Kopi</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-inherit">
            <NavLink
              href="#tentang"
              id="tentang"
              scrolled={scrolled}
              onClick={scrollToSection}
            >
              Tentang
            </NavLink>
            <NavLink
              href="#menu"
              id="menu"
              scrolled={scrolled}
              onClick={scrollToSection}
            >
              Menu
            </NavLink>
            <NavLink
              href="#guide"
              id="guide"
              scrolled={scrolled}
              onClick={scrollToSection}
            >
              Guide
            </NavLink>
            <NavLink
              href="#aksi-alam"
              id="aksi-alam"
              scrolled={scrolled}
              onClick={scrollToSection}
            >
              Aksi Alam
            </NavLink>
            <button
              onClick={(e) => scrollToSection(e, "contact")}
              className="bg-[#D4A373] text-white px-6 py-2.5 rounded-full hover:bg-[#3C2A21] transition shadow-md uppercase tracking-widest text-[10px]"
            >
              Kontak
            </button>
          </div>
          <button
            className={`md:hidden ${scrolled ? "text-[#3C2A21]" : "text-white"}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <MenuIcon size={28} />}
          </button>
        </div>
      </nav>

      {/* --- MOBILE OVERLAY --- */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[60] bg-[#FDFBF7] flex flex-col items-center justify-center gap-8 text-center px-6 text-[#3C2A21] animate-in fade-in duration-300">
          <button
            className="absolute top-6 right-6"
            onClick={() => setIsMenuOpen(false)}
          >
            <X size={32} />
          </button>
          <a
            href="#tentang"
            onClick={(e) => scrollToSection(e, "tentang")}
            className="text-xl font-serif"
          >
            Tentang Kami
          </a>
          <a
            href="#menu"
            onClick={(e) => scrollToSection(e, "menu")}
            className="text-xl font-serif"
          >
            Daftar Menu
          </a>
          <a
            href="#guide"
            onClick={(e) => scrollToSection(e, "guide")}
            className="text-xl font-serif"
          >
            Guide Putri Ayu
          </a>
          <a
            href="#aksi-alam"
            onClick={(e) => scrollToSection(e, "aksi-alam")}
            className="text-xl font-serif"
          >
            Konservasi Alam
          </a>
          <a
            href={"#contact"}
            onClick={(e) => scrollToSection(e, "contact")}
            className="bg-[#3C2A21] text-white px-8 py-3 rounded-full font-bold uppercase tracking-widest text-xs"
          >
            WhatsApp
          </a>
        </div>
      )}

      {/* --- HERO SECTION --- */}
      <section
        id="tentang"
        className="relative h-screen flex items-center justify-center overflow-hidden text-balance"
      >
        <div className="absolute inset-0 z-0">
          <img
            src={IMAGE_ASSETS.heroBackground}
            alt="Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1A3C40]/80 via-[#3C2A21]/70 to-[#3C2A21]/95" />
        </div>
        <div className="relative z-10 text-center px-6 max-w-4xl animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <div className="inline-flex items-center gap-2 bg-[#D4A373]/20 backdrop-blur-sm border border-[#D4A373]/30 px-4 py-2 rounded-full text-[#D4A373] text-[10px] font-black uppercase tracking-[0.2em] mb-8">
            <MapPin size={14} /> Dusun Sewengen, Somosari, Jepara
          </div>
          <h1 className="text-4xl md:text-7xl font-serif text-white mb-8 leading-[1.1] tracking-tight">
            Menyeduh Keaslian <br />
            <span className="italic text-[#D4A373] font-light text-3xl md:text-5xl block mt-2 tracking-normal text-white">
              di Kaki Gunung Muria
            </span>
          </h1>
          <p className="text-lg md:text-xl text-[#F5EFE6] mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            Kopi bukan sachet pertama di Somosari. Pangkalan resmi pendakian
            Puncak Natas Angin dan pusat Eduwisata Muria Raya.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={(e) => scrollToSection(e, "menu")}
              className="bg-[#D4A373] hover:bg-[#B4846C] text-white px-10 py-4 rounded-full font-bold transition-all shadow-xl uppercase tracking-widest text-xs flex items-center justify-center gap-2"
            >
              Jelajah Menu <ArrowRight size={14} />
            </button>
            <button
              onClick={(e) => scrollToSection(e, "guide")}
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-10 py-4 rounded-full font-bold transition-all uppercase tracking-widest text-xs"
            >
              Guide & Eduwisata
            </button>
          </div>
        </div>
      </section>

      {/* --- MENU SECTION --- */}
      <section id="menu" className="py-24 px-6 bg-[#F5F5F0]">
        <div className="max-w-7xl mx-auto text-center text-balance">
          <span className="text-[#D4A373] text-xs font-black uppercase tracking-[0.3em] mb-4 block">
            Koleksi Rasa
          </span>
          <h2 className="text-4xl font-serif mb-4 text-[#3C2A21] font-bold tracking-tight text-balance">
            Daftar Menu NgisorKopi
          </h2>

          <div className="flex flex-col items-center gap-6 mb-12">
            <div className="flex flex-wrap justify-center gap-2 md:gap-3">
              {menuCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 md:px-8 py-2 md:py-2.5 rounded-full border-2 transition-all font-bold text-[9px] md:text-[10px] uppercase tracking-widest ${activeCategory === cat ? "bg-[#3C2A21] border-[#3C2A21] text-white shadow-lg scale-105" : "border-[#EDE6DB] text-[#8D6E63] hover:border-[#D4A373]"}`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="animate-in fade-in slide-in-from-top-2 duration-500">
              <div className="inline-flex items-center gap-3 bg-white px-6 py-2.5 rounded-2xl border border-[#EDE6DB] shadow-sm">
                <span className="text-[10px] font-black uppercase tracking-widest text-[#D4A373]">
                  {activeCategory === "Semua" ? "Highlight" : "Informasi"}:
                </span>
                <span className="text-sm font-bold font-serif text-[#3C2A21] tracking-wide">
                  {categoryPriceRanges[activeCategory]}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 text-left mb-16">
            {filteredMenu.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedMenuItem(item)}
                className="group relative cursor-pointer overflow-hidden transition-all duration-500 
                           h-48 md:h-[380px] rounded-2xl md:rounded-[2.5rem] 
                           bg-white shadow-sm md:shadow-lg"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110 grayscale-[20%] group-hover:grayscale-0"
                  style={{ backgroundImage: `url(${item.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3C2A21] via-[#3C2A21]/30 to-transparent" />
                <div className="absolute inset-0 p-3 md:p-10 flex flex-col justify-end text-white">
                  <h3 className="text-xs md:text-xl font-bold mb-1 md:mb-2 tracking-tight line-clamp-2 drop-shadow-md">
                    {item.name}
                  </h3>
                  <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-2">
                    <span className="text-[7px] md:text-[8px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest bg-white/10 backdrop-blur-sm border border-white/20 w-fit">
                      {item.category}
                    </span>
                    {item.tag && (
                      <span
                        className={`text-[7px] md:text-[8px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest ${item.tag.includes("BEST SELLER") || item.tag.includes("SPECIAL") || item.tag.includes("SIGNATURE") ? "bg-red-500" : "bg-[#D4A373]"} w-fit`}
                      >
                        {item.tag}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {activeCategory === "Semua" && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000 flex flex-col items-center">
              <div className="w-24 h-px bg-[#D4A373]/30 mb-6" />
              <p className="text-[#8D6E63] font-serif italic text-lg mb-2">
                ...dan banyak lagi
              </p>
              <p className="text-[10px] text-[#8D6E63] uppercase tracking-[0.3em] font-bold max-w-sm mx-auto leading-relaxed text-balance">
                Pilih kategori spesifik di atas untuk melihat puluhan menu
                lengkap kami lainnya.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* --- MODAL DETAILS --- */}
      {selectedMenuItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 animate-in fade-in duration-300">
          <div
            className="absolute inset-0 bg-[#3C2A21]/90 backdrop-blur-sm"
            onClick={() => setSelectedMenuItem(null)}
          />
          <div className="relative w-full max-w-sm bg-white rounded-[3rem] overflow-hidden shadow-2xl animate-in zoom-in duration-300 text-balance">
            <button
              onClick={() => setSelectedMenuItem(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-black/20 text-white rounded-full backdrop-blur-md"
            >
              <X size={20} />
            </button>
            <div
              className="h-64 bg-cover bg-center"
              style={{ backgroundImage: `url(${selectedMenuItem.image})` }}
            />
            <div className="p-8 text-center text-[#3C2A21]">
              <span className="text-[10px] font-black text-[#D4A373] uppercase tracking-[0.2em] mb-2 block">
                {selectedMenuItem.category}
              </span>
              <h3 className="text-2xl font-bold mb-4">
                {selectedMenuItem.name}
              </h3>
              <div className="bg-[#FDFBF7] p-4 rounded-2xl border border-[#EDE6DB] mb-6 text-left">
                <p className="text-stone-600 font-serif italic text-sm leading-relaxed whitespace-pre-line">
                  {selectedMenuItem.desc}
                </p>
              </div>
              {selectedMenuItem.tag && (
                <span
                  className={`text-[10px] font-black px-6 py-2 rounded-full uppercase tracking-widest ${selectedMenuItem.tag.includes("BEST SELLER") ? "bg-red-500" : "bg-[#D4A373]"} text-white shadow-lg`}
                >
                  {selectedMenuItem.tag}
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* --- GUIDE SECTION --- */}
      <section
        id="guide"
        className="py-24 px-6 bg-[#3C2A21] text-white relative"
      >
        <div className="max-w-7xl mx-auto relative z-10 text-balance">
          <div className="flex flex-col lg:flex-row items-center gap-16 mb-24">
            <div className="lg:w-1/2 space-y-8">
              <div className="inline-block px-4 py-1 bg-[#D4A373] rounded-lg text-[10px] font-black uppercase tracking-[0.2em] text-[#3C2A21]">
                Team Specialist Muria Raya
              </div>
              <h2 className="text-5xl font-serif leading-tight">
                Mendaki Bersama{" "}
                <span className="text-[#D4A373] italic">Guide Putri Ayu</span>
              </h2>
              <p className="text-lg text-[#EDE6DB] font-light leading-relaxed">
                Keunikan kami adalah mengajak anda menyatu dengan alam melalui
                kuliner tradisional Sewengen. Kami ajar anda praktik langsung
                masak Urap Bonjor, Lumpia, dan Mie Daun Kopi di alam terbuka.
              </p>
              <div className="grid gap-4">
                {[
                  {
                    title: "Praktik Urap Bonjor & Mie Daun Kopi",
                    desc: "Masak langsung dan nikmati di lokasi eduwisata.",
                    icon: <ChefHat size={18} />,
                  },
                  {
                    title: "Pembuatan Lumpia Rebung/Umbut",
                    desc: "Teknik meracik isian manis alami khas Sewengen.",
                    icon: <Utensils size={18} />,
                  },
                  {
                    title: "Eduwisata Flora & Fauna",
                    desc: "Mengenal ekosistem Gunung Muria bersama ahli.",
                    icon: <Bird size={18} />,
                  },
                ].map((prog, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10 hover:bg-[#D4A373]/10 transition-all group"
                  >
                    <div className="p-3 bg-[#3C2A21] rounded-xl text-[#D4A373] shadow-md group-hover:scale-110 transition-transform">
                      {prog.icon}
                    </div>
                    <div>
                      <span className="text-sm font-bold block tracking-wide">
                        {prog.title}
                      </span>
                      <span className="text-[10px] text-stone-400 font-medium">
                        {prog.desc}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-4 bg-[#D4A373] hover:bg-white hover:text-[#3C2A21] text-[#3C2A21] px-12 py-5 rounded-full font-black transition-all shadow-2xl uppercase tracking-[0.2em] text-xs"
              >
                Booking Trip Sekarang
              </a>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="w-full aspect-[4/5] bg-[#1A3C40] rounded-[4rem] overflow-hidden border-[12px] border-white/5 relative group shadow-2xl flex items-center justify-center p-12 text-center text-balance">
                <img
                  src={IMAGE_ASSETS.guideActivity}
                  className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-1000"
                  alt="Guide"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3C2A21] via-transparent to-transparent opacity-80" />
                <div className="relative z-10">
                  <Mountain
                    size={80}
                    className="text-[#D4A373] mx-auto mb-8 opacity-40"
                  />
                  <h4 className="text-3xl font-serif mb-4 italic tracking-tight text-white">
                    "Belajar dari Alam, Menyatu dengan Tradisi Muria Raya."
                  </h4>
                  <div className="flex items-center justify-center gap-2 text-amber-500">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={16} fill="currentColor" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-24 border-t border-white/10 text-center">
            <h2 className="text-3xl font-serif mb-12 text-white">
              Personil Team Kami
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {teamMembers.map((member, index) => (
                <div
                  key={index}
                  className="bg-white/5 p-6 rounded-[3.5rem] border border-white/10 hover:bg-[#D4A373]/10 transition-all group"
                >
                  <div className="aspect-square rounded-[3rem] overflow-hidden mb-6 border-2 border-[#D4A373]/30 bg-[#3C2A21] flex items-center justify-center relative">
                    <img
                      src={IMAGE_ASSETS.teamPlaceholder}
                      className="w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-700 grayscale"
                      alt={member.name}
                    />
                    <div className="absolute inset-0 flex items-center justify-center text-[#D4A373]/40">
                      {member.icon}
                    </div>
                  </div>
                  <h4 className="text-xl font-bold mb-1 text-white">
                    {member.name}
                  </h4>
                  <p className="text-[#D4A373] text-[10px] font-black uppercase mb-4">
                    {member.role}
                  </p>
                  <p className="text-stone-400 text-xs italic">
                    {member.expertise}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- AKSI ALAM SECTION --- */}
      <section
        id="aksi-alam"
        className="py-24 px-6 bg-[#1A3C40] text-white relative border-t-8 border-[#417D7A] text-center"
      >
        <div className="max-w-7xl mx-auto relative z-10 text-balance">
          <div className="mb-20">
            <Trees className="text-[#D4A373] mx-auto mb-4" size={48} />
            <h2 className="text-4xl md:text-5xl font-serif mb-6 font-bold tracking-tight text-white">
              Fokus Lingkungan & Bakti Alam
            </h2>
            <p className="text-[#EDE6DB]/70 max-w-2xl mx-auto font-light leading-relaxed">
              Agenda rutin berkelanjutan untuk menjaga kelestarian Gunung Muria.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {ecoPrograms.map((activity, index) => (
              <div
                key={index}
                className="bg-white/5 border border-white/10 p-10 rounded-[3.5rem] hover:bg-[#D4A373]/10 transition-all group shadow-inner text-center"
              >
                <div className="text-[#D4A373] mb-6 flex justify-center group-hover:scale-110 transition-transform">
                  {activity.icon}
                </div>
                <h4 className="text-xl font-bold mb-2 tracking-tight text-white">
                  {activity.title}
                </h4>
                <div className="text-[#417D7A] text-[10px] font-black uppercase tracking-widest bg-white/10 py-1 rounded-full px-4 inline-block mb-4">
                  {activity.period}
                </div>
                <p className="text-stone-400 text-[11px] leading-relaxed italic">
                  {activity.desc}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-20 rounded-[4rem] overflow-hidden shadow-2xl border-4 border-white/10 h-96 relative group bg-stone-800">
            <img
              src={IMAGE_ASSETS.ecoPlanting}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[3s]"
              alt="Aksi Penanaman"
            />
            <div className="absolute inset-0 bg-[#3C2A21]/30 flex items-center justify-center p-12 text-center text-balance">
              <h4 className="text-2xl md:text-4xl font-serif italic text-white/90 drop-shadow-lg text-balance">
                "Merawat tanah tempat kopi kita tumbuh, menjaga sumber air masa
                depan."
              </h4>
            </div>
          </div>
        </div>
      </section>

      {/* --- CONTACT SECTION --- */}
      <section id="contact" className="py-24 px-6 bg-[#FDFBF7]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center text-balance">
          <div className="space-y-12 text-[#3C2A21]">
            <div>
              <span className="text-[#D4A373] text-[10px] font-black uppercase tracking-[0.3em] mb-4 block">
                Visit Our Basecamp
              </span>
              <h2 className="text-4xl md:text-5xl font-serif mb-8 font-bold tracking-tight leading-tight text-[#3C2A21]">
                Lokasi Kedai <br />& Pangkalan
              </h2>
              <p className="text-[#5D4037] font-light leading-relaxed max-w-md font-serif italic text-lg">
                "Singgah di Dusun Sewengen, temukan kehangatan kopi asli dan
                petualangan sejati."
              </p>
            </div>
            <div className="space-y-8">
              <a
                href="https://maps.google.com/?cid=9671528869297426304&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQ"
                target="_blank"
                rel="noopener noreferrer"
                className="flex gap-6 group cursor-pointer"
              >
                <div className="w-16 h-16 bg-[#3C2A21] rounded-[1.5rem] flex items-center justify-center text-[#D4A373] shrink-0 group-hover:rotate-12 transition-transform shadow-lg">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-black uppercase text-[10px] tracking-[0.2em] text-[#3C2A21] mb-2">
                    Alamat Lengkap
                  </h4>
                  <p className="text-[#8D6E63] text-sm font-bold uppercase underline decoration-[#D4A373] group-hover:text-[#D4A373] transition-colors">
                    Dusun Sewengen, Desa Somosari, Kec. Batealit, Jepara.
                  </p>
                </div>
              </a>
              {/* Instagram Link */}
              <a
                href="https://www.instagram.com/kedai_ngisorkopi/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex gap-6 group cursor-pointer"
              >
                <div className="w-16 h-16 bg-[#1A3C40] rounded-[1.5rem] flex items-center justify-center text-[#D4A373] shrink-0 group-hover:-rotate-12 transition-transform shadow-lg">
                  <Instagram size={24} />
                </div>
                <div>
                  <h4 className="font-black uppercase text-[10px] tracking-[0.2em] mb-2">
                    Instagram Official
                  </h4>
                  <p className="text-[#8D6E63] text-sm font-medium hover:text-[#D4A373] transition-colors">
                    @kedai_ngisorkopi
                  </p>
                </div>
              </a>
            </div>
          </div>
          <div className="rounded-[3rem] overflow-hidden shadow-2xl border-8 border-[#F5F5F0]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3962.8804683508496!2d110.83201967587127!3d-6.655486865057045!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e71d9291644f0bf%3A0x86382c43c1688f80!2sKedai%20NgisorKopi%20Jepara%20(BC.%20Natas%20Angin%20Via%20Sewengen)!5e0!3m2!1sid!2sid!4v1707295000000!5m2!1sid!2sid"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 border-t border-[#EDE6DB] bg-white px-6 text-center text-[#3C2A21]">
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-8 text-balance">
          <div className="text-3xl font-bold font-serif tracking-tighter">
            Ngisor<span className="text-[#D4A373]">Kopi</span>
          </div>
          <p className="text-[#8D6E63] text-[9px] tracking-[0.5em] uppercase font-black opacity-60">
            &copy; 2024 Kedai NgisorKopi & Guide Putri Ayu Team - Somosari,
            Jepara
          </p>
          <div className="w-12 h-1 bg-[#D4A373] rounded-full" />
        </div>
      </footer>
    </div>
  );
};

export default App;
