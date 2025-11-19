import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Input } from "./ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Badge } from "./ui/badge";
import { FilterProvider, useFilter } from "./FilterContext";
import { ProfilePage } from "./ProfilePage";
import { PendaftarPage } from "./pages/PendaftarPage";
import { DataDosenPage } from "./pages/DataDosenPage";
import { DataMahasiswaPage } from "./pages/DataMahasiswaPage";
import { StatusMahasiswaPage } from "./pages/StatusMahasiswaPage";
import { AktivasiMahasiswaDOPage } from "./pages/AktivasiMahasiswaDOPage";
import { TanggunganBukuPage } from "./pages/TanggunganBukuPage";
import { UbahSemesterAktifPage } from "./pages/UbahSemesterAktifPage";
import { KurikulumPage } from "./pages/KurikulumPage";
import { MKTakBerkodePage } from "./pages/MKTakBerkodePage";
import { RuangKelasPage } from "./pages/RuangKelasPage";
import { UbahKRSPage } from "./pages/UbahKRSPage";
import { JadwalKuliahPage } from "./pages/JadwalKuliahPage";
import { CapaianIPKPage } from "./pages/CapaianIPKPage";
import { PengumumanPage } from "./pages/PengumumanPage";
import { LaporanRegistrasiPage } from "./pages/LaporanRegistrasiPage";
import { LaporanRegistrasiMahasiswaPage } from "./pages/LaporanRegistrasiMahasiswaPage";
import { UbahBatasAktivitasPage } from "./pages/UbahBatasAktivitasPage";
import { HasilKuisionerPage } from "./pages/HasilKuisionerPage";
import { MahasiswaTAUKT50Page } from "./pages/MahasiswaTAUKT50Page";
import { StatusSeleksiPage } from "./pages/StatusSeleksiPage";
import { InputUKTPage } from "./pages/InputUKTPage";
import { InputIPIPage } from "./pages/InputIPIPage";
import { ComingSoonPage } from "./pages/ComingSoonPage";
import {
  Users,
  GraduationCap,
  Building2,
  BookOpen,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
  UserCog,
  FileText,
  Calendar,
  Bell,
  User,
  ClipboardList,
  Briefcase,
  Award,
  MapPin,
  Info,
  Wrench,
  ChevronRight,
  Filter,
  Download,
  ChevronLeft,
  ChevronRight as ChevronRightIcon,
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from "recharts";
import logoISI from "figma:asset/0ccfc590745348c816f76308e81c60a62bd94bc5.png";

interface SuperAdminDashboardProps {
  onLogout: () => void;
}

// Mock data untuk charts
const studentData = [
  { name: "Seni Murni", total: 245 },
  { name: "Kriya", total: 189 },
  { name: "DKV", total: 312 },
  { name: "Film & TV", total: 156 },
  { name: "Fotografi", total: 134 },
  { name: "Desain Interior", total: 198 },
  { name: "Desain Mode", total: 167 },
  { name: "Animasi", total: 223 },
  { name: "Karawitan", total: 187 },
  { name: "Pedalangan", total: 145 },
  { name: "Etnomusikologi", total: 176 },
  { name: "Teater", total: 203 },
  { name: "Tari", total: 234 },
  { name: "Tata Kelola", total: 189 },
  { name: "Koreografi", total: 211 },
];

// Mock data untuk jadwal akademik
const jadwalAkademik = [
  { no: 1, kegiatan: "Pembayaran UKT", mulai: "2025-01-27", akhir: "2025-02-07" },
  { no: 2, kegiatan: "Pembayaran SPP Pascasarjana", mulai: "2025-02-10", akhir: "2025-02-25" },
  { no: 3, kegiatan: "Pengisian KRS", mulai: "2025-02-15", akhir: "2025-03-01" },
  { no: 4, kegiatan: "Perkuliahan Dimulai", mulai: "2025-03-03", akhir: "2025-06-20" },
  { no: 5, kegiatan: "UTS (Ujian Tengah Semester)", mulai: "2025-04-14", akhir: "2025-04-25" },
];

// Mock data untuk pengumuman
const pengumumanData = [
  { no: 1, judul: "Form Pendaftaran Ujian Kelayakan FSRD" },
  { no: 2, judul: "Form Pendaftaran Ujian Pendadaran Tugas Akhir FSP" },
  { no: 3, judul: "Form SKPI FSP" },
  { no: 4, judul: "Form Pendaftaran Ujian Pendadaran Tugas Akhir FSRD" },
  { no: 5, judul: "Jadwal Kuliah Prodi S-1 Seni Pedalangan" },
  { no: 6, judul: "Jadwal Kuliah Prodi Teater Semester Genap 2024-2025" },
  { no: 7, judul: "Jadwal Kuliah Prodi Seni Intermedia Semester Genap 2024-2025" },
  { no: 8, judul: "Jadwal Kuliah Prodi Seni Karawitan Semester Genap 2024/2025" },
  { no: 9, judul: "jadwal perkuliahan smtr Genap 2024/2025 jurusan Etnomusikologi" },
  { no: 10, judul: "Jadwal Kuliah Prodi Animasi Semester Genap 2024-2025" },
];

// Dummy data notifikasi
const notificationsData = [
  {
    id: 1,
    title: "Pengumuman KRS",
    message: "Periode pengisian KRS semester genap 2024/2025 akan dimulai tanggal 15 Februari 2025",
    time: "2 jam yang lalu",
    isRead: false,
    type: "info"
  },
  {
    id: 2,
    title: "Pembayaran UKT",
    message: "Batas akhir pembayaran UKT tanggal 7 Februari 2025. Segera lakukan pembayaran.",
    time: "5 jam yang lalu",
    isRead: false,
    type: "warning"
  },
  {
    id: 3,
    title: "Hasil Kuisioner",
    message: "Hasil kuisioner semester gasal 2024/2025 sudah dapat dilihat",
    time: "1 hari yang lalu",
    isRead: true,
    type: "success"
  },
  {
    id: 4,
    title: "Pendaftaran Mahasiswa Baru",
    message: "15 pendaftar baru telah mendaftar hari ini",
    time: "1 hari yang lalu",
    isRead: true,
    type: "info"
  },
  {
    id: 5,
    title: "Update Jadwal Kuliah",
    message: "Jadwal kuliah Prodi Seni Rupa telah diperbarui",
    time: "2 hari yang lalu",
    isRead: true,
    type: "info"
  },
  {
    id: 6,
    title: "Aktivasi Mahasiswa DO",
    message: "3 mahasiswa telah diaktifkan kembali dari status DO",
    time: "3 hari yang lalu",
    isRead: true,
    type: "success"
  },
  {
    id: 7,
    title: "Laporan Registrasi",
    message: "Laporan registrasi mahasiswa semester genap tersedia",
    time: "4 hari yang lalu",
    isRead: true,
    type: "info"
  },
];

function SuperAdminDashboardContent({ onLogout }: SuperAdminDashboardProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [searchPengumuman, setSearchPengumuman] = useState("");
  const [entriesPerPage, setEntriesPerPage] = useState("10");
  const [currentPage, setCurrentPage] = useState(1);
  const [expandedMenus, setExpandedMenus] = useState<string[]>([]);
  const [notifications, setNotifications] = useState(notificationsData);
  const [notifOpen, setNotifOpen] = useState(false);
  
  // Import filter context
  const { selectedProdi, selectedTahun, setSelectedProdi, setSelectedTahun } = useFilter();

  // Count unread notifications
  const unreadCount = notifications.filter(n => !n.isRead).length;

  // Mark notification as read
  const markAsRead = (id: number) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, isRead: true } : notif
      )
    );
  };

  // Mark all as read
  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notif => ({ ...notif, isRead: true }))
    );
  };

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3, hasSubmenu: false },
    { id: "profile", label: "Profile", icon: User, hasSubmenu: false },
    { id: "divider", label: "MENU", isDivider: true },
    { 
      id: "spmb", 
      label: "SPMB", 
      icon: ClipboardList, 
      hasSubmenu: true,
      submenuItems: [
        { id: "spmb-pendaftar", label: "Pendaftar" },
        { id: "spmb-status-seleksi", label: "Status Seleksi Mahasiswa" },
        { id: "spmb-input-ukt", label: "Input UKT Mahasiswa" },
        { id: "spmb-input-ipi", label: "Input IPI Mahasiswa" },
        { id: "spmb-laporan-registrasi", label: "Laporan Registrasi Mahasiswa" },
      ]
    },
    { 
      id: "administrasi", 
      label: "Administrasi", 
      icon: Briefcase, 
      hasSubmenu: true,
      submenuItems: [
        { id: "admin-status-mahasiswa", label: "Status Mahasiswa" },
        { id: "admin-aktivasi-mahasiswa-do", label: "Aktivasi Mahasiswa DO" },
        { id: "admin-tanggungan-buku", label: "Tanggungan Buku Perpustakaan" },
        { id: "admin-ubah-semester", label: "Ubah Semester Aktif" },
        { id: "admin-ubah-batas", label: "Ubah Batas Aktivitas" },
        { id: "admin-hasil-kuisioner", label: "Hasil Kuisioner" },
        { id: "admin-mhs-ta-ukt", label: "Mahasiswa TA dan UKT 50%" },
        { id: "admin-laporan-registrasi", label: "Laporan Registrasi Mahasiswa" },
      ]
    },
    { 
      id: "user", 
      label: "User", 
      icon: Users, 
      hasSubmenu: true,
      submenuItems: [
        { id: "user-dosen", label: "Dosen" },
        { id: "user-mahasiswa", label: "Mahasiswa" },
      ]
    },
    { 
      id: "kurikulum", 
      label: "Kurikulum", 
      icon: BookOpen, 
      hasSubmenu: true,
      submenuItems: [
        { id: "kurikulum-data", label: "Kurikulum" },
        { id: "kurikulum-laporan-mk", label: "Laporan Mata Kuliah Tak Berkode" },
        { id: "kurikulum-ruang", label: "Ruang Kelas" },
        { id: "kurikulum-aktivasi", label: "Aktivasi Mata Kuliah" },
        { id: "kurikulum-cetak-jadwal", label: "Cetak Jadwal" },
        { id: "kurikulum-aktivasi-lintas", label: "Aktivasi Mata Kuliah Lintas Jurusan" },
        { id: "kurikulum-rekap-konversi", label: "Rekap Konversi Kurikulum" },
        { id: "kurikulum-rekap-konversi-pa", label: "Rekap Konversi Kurikulum Oleh PA" },
        { id: "kurikulum-rekap-beban", label: "Rekap Beban Kurikulum semester" },
      ]
    },
    { 
      id: "dosen", 
      label: "Dosen", 
      icon: UserCog, 
      hasSubmenu: true,
      submenuItems: [
        { id: "dosen-terlambat", label: "Dosen Terlambat" },
        { id: "dosen-kehadiran", label: "Kehadiran Dosen" },
        { id: "dosen-pa", label: "Data Dosen PA" },
        { id: "dosen-entri-nilai", label: "Data Dosen Entri Nilai" },
      ]
    },
    { 
      id: "studi", 
      label: "Studi", 
      icon: GraduationCap, 
      hasSubmenu: true,
      submenuItems: [
        { id: "studi-ubah-krs", label: "Ubah KRS Mahasiswa" },
        { id: "studi-krs-lintas", label: "KRS Lintas Prodi" },
        { id: "studi-validasi-krs", label: "Validasi dan Pembatalan KRS" },
        { id: "studi-pindah-kelas", label: "Pindah Kelas" },
        { id: "studi-mhs-terlambat", label: "Mahasiswa Terlambat" },
        { id: "studi-cetak-presensi", label: "Cetak Presensi Kuliah" },
        { id: "studi-entri-pantauan", label: "Entri Pantauan" },
        { id: "studi-tugas-akhir", label: "Tugas Akhir Mahasiswa" },
      ]
    },
    { 
      id: "hasil-studi", 
      label: "Hasil Studi", 
      icon: Award, 
      hasSubmenu: true,
      submenuItems: [
        { id: "hasil-capaian-ipk", label: "Capaian IPK IPS" },
        { id: "hasil-cetak-presensi", label: "Cetak Presensi dan Kartu Ujian" },
      ]
    },
    { 
      id: "studi-luar", 
      label: "Studi Luar Kampus", 
      icon: MapPin, 
      hasSubmenu: true,
      submenuItems: [
        { id: "luar-siap-kkn", label: "Mahasiswa Siap KKN" },
        { id: "luar-belum-kkn", label: "Data Belum KKN Mahasiswa Angkatan" },
        { id: "luar-pendaftaran-kkn", label: "Pendaftaran KKN" },
        { id: "luar-entri-nilai", label: "Entri Nilai KKN/PKL/DLPK" },
      ]
    },
    { 
      id: "mahasiswa", 
      label: "Mahasiswa", 
      icon: Users, 
      hasSubmenu: true,
      submenuItems: [
        { id: "mahasiswa-lulusan", label: "Lulusan" },
        { id: "mahasiswa-cetak-info", label: "Cetak Informasi Mahasiswa" },
        { id: "mahasiswa-entri-nilai-transfer", label: "Entri Nilai Mahasiswa Transfer" },
        { id: "mahasiswa-mk-wajib", label: "Matakuliah Wajib Tempuh" },
      ]
    },
    { 
      id: "informasi", 
      label: "Informasi", 
      icon: Info, 
      hasSubmenu: true,
      submenuItems: [
        { id: "info-update-ebook", label: "Update E-book" },
        { id: "info-unggah-pengumuman", label: "Unggah Pengumuman" },
        { id: "info-permohonan-surat", label: "Permohonan Surat" },
        { id: "info-unggah-jadwal", label: "Unggah Jadwal" },
      ]
    },
    { 
      id: "tools", 
      label: "Tools", 
      icon: Wrench, 
      hasSubmenu: true,
      submenuItems: [
        { id: "tools-input-radius", label: "Input Akses Mhs ke Radius" },
        { id: "tools-delete-radius", label: "Delete Akses Mhs dari Radius" },
        { id: "tools-validasi-gsuite", label: "Validasi Pendaftaran G Suite" },
        { id: "tools-validasi-portofolio", label: "Validasi Portofolio Mahasiswa" },
      ]
    },
  ];

  const toggleSubmenu = (menuId: string) => {
    setExpandedMenus(prev => 
      prev.includes(menuId) 
        ? prev.filter(id => id !== menuId)
        : [...prev, menuId]
    );
  };

  // Helper function to get menu label
  const getMenuLabel = (menuId: string): string => {
    for (const item of menuItems) {
      if (item.submenuItems) {
        const submenu = item.submenuItems.find(sub => sub.id === menuId);
        if (submenu) return submenu.label;
      }
      if (item.id === menuId) return item.label;
    }
    return "Halaman";
  };

  const stats = [
    { label: "Total Mahasiswa", value: "1,539", icon: GraduationCap, color: "bg-blue-500" },
    { label: "Total Dosen", value: "92", icon: Users, color: "bg-green-500" },
    { label: "Fakultas", value: "5", icon: Building2, color: "bg-purple-500" },
    { label: "Program Studi", value: "12", icon: BookOpen, color: "bg-orange-500" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 fixed top-0 left-0 right-0 z-40">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <img src={logoISI} alt="Logo ISI" className="w-8 h-8" />
            <h1 className="text-gray-800">Sistem Akademik ISI Surakarta</h1>
          </div>

          <div className="flex items-center gap-3">
            <Popover open={notifOpen} onOpenChange={setNotifOpen}>
              <PopoverTrigger asChild>
                <button className="p-2 hover:bg-gray-100 rounded-lg relative">
                  <Bell className="w-5 h-5 text-gray-600" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                  )}
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-96 p-0" align="end">
                <div className="flex items-center justify-between px-4 py-3 border-b">
                  <div>
                    <h3 className="text-gray-900">Notifikasi</h3>
                    {unreadCount > 0 && (
                      <p className="text-xs text-gray-500">{unreadCount} notifikasi belum dibaca</p>
                    )}
                  </div>
                  {unreadCount > 0 && (
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={markAllAsRead}
                      className="text-xs text-blue-600 hover:text-blue-700"
                    >
                      Tandai semua dibaca
                    </Button>
                  )}
                </div>
                
                <div className="max-h-96 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="px-4 py-8 text-center text-gray-500 text-sm">
                      Tidak ada notifikasi
                    </div>
                  ) : (
                    notifications.map((notif) => (
                      <button
                        key={notif.id}
                        onClick={() => markAsRead(notif.id)}
                        className={`w-full px-4 py-3 text-left hover:bg-gray-50 border-b transition-colors ${
                          !notif.isRead ? 'bg-blue-50' : ''
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <p className={`text-sm ${!notif.isRead ? 'text-gray-900' : 'text-gray-800'}`}>
                                {notif.title}
                              </p>
                              {!notif.isRead && (
                                <span className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></span>
                              )}
                            </div>
                            <p className="text-xs text-gray-600 line-clamp-2">
                              {notif.message}
                            </p>
                            <p className="text-xs text-gray-400 mt-1">
                              {notif.time}
                            </p>
                          </div>
                          {notif.type === 'warning' && (
                            <Badge variant="destructive" className="text-xs flex-shrink-0">
                              Penting
                            </Badge>
                          )}
                          {notif.type === 'success' && (
                            <Badge className="text-xs bg-green-500 flex-shrink-0">
                              Selesai
                            </Badge>
                          )}
                        </div>
                      </button>
                    ))
                  )}
                </div>
                
                {notifications.length > 0 && (
                  <div className="px-4 py-3 border-t bg-gray-50">
                    <Button 
                      variant="ghost" 
                      className="w-full text-sm text-blue-600 hover:text-blue-700"
                      onClick={() => setNotifOpen(false)}
                    >
                      Lihat semua notifikasi
                    </Button>
                  </div>
                )}
              </PopoverContent>
            </Popover>
            <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white">
                SA
              </div>
              <div className="text-sm">
                <p className="text-gray-800">Super Admin</p>
                <p className="text-gray-500 text-xs">admin@isi-ska.ac.id</p>
              </div>
            </div>
            <Button
              onClick={onLogout}
              variant="ghost"
              size="sm"
              className="text-red-600 hover:text-red-700 hover:bg-red-50"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="flex pt-16">
        {/* Sidebar */}
        {sidebarOpen && (
          <aside className="w-64 bg-white border-r border-gray-200 fixed left-0 top-16 bottom-0 overflow-y-auto">
            <nav className="p-4 space-y-1">
              {menuItems.map((item, index) => {
                // Render divider/section header
                if (item.isDivider) {
                  return (
                    <div key={item.id} className="pt-4 pb-2 px-4">
                      <span className="text-xs text-gray-400">{item.label}</span>
                    </div>
                  );
                }

                const Icon = item.icon;
                const isExpanded = expandedMenus.includes(item.id);
                
                const menuButton = (
                  <div key={item.id}>
                    <button
                      onClick={() => {
                        if (item.hasSubmenu) {
                          toggleSubmenu(item.id);
                        } else {
                          setActiveMenu(item.id);
                        }
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                        activeMenu === item.id
                          ? "bg-blue-50 text-blue-600"
                          : "text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="text-sm flex-1 text-left">{item.label}</span>
                      {item.hasSubmenu && (
                        <motion.div
                          animate={{ rotate: isExpanded ? 90 : 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                        >
                          <ChevronRight className="w-4 h-4 text-gray-400" />
                        </motion.div>
                      )}
                    </button>

                    {/* Submenu Dropdown */}
                    <AnimatePresence>
                      {item.hasSubmenu && isExpanded && item.submenuItems && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <div className="ml-4 mt-1 space-y-1 pb-2">
                            {item.submenuItems.map((subItem, subIndex) => (
                              <motion.button
                                key={subItem.id}
                                initial={{ x: -10, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ 
                                  duration: 0.2, 
                                  delay: subIndex * 0.05,
                                  ease: "easeOut"
                                }}
                                onClick={() => setActiveMenu(subItem.id)}
                                className={`w-full flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-colors ${
                                  activeMenu === subItem.id
                                    ? "bg-blue-50 text-blue-600"
                                    : "text-gray-600 hover:bg-gray-50"
                                }`}
                              >
                                {subItem.label}
                              </motion.button>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );

                // Insert filter section after Profile menu
                if (item.id === "profile") {
                  return (
                    <div key={item.id}>
                      {menuButton}
                      
                      {/* Filter Section */}
                      <div className="mt-4 space-y-2 px-2">
                        <Select value={selectedProdi} onValueChange={setSelectedProdi}>
                          <SelectTrigger className="w-full bg-gray-50 border-gray-200 text-gray-600">
                            <SelectValue placeholder="Pilih Prodi" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="seni-karawitan">Seni Karawitan</SelectItem>
                            <SelectItem value="seni-tari">Seni Tari</SelectItem>
                            <SelectItem value="seni-pedalangan">Seni Pedalangan</SelectItem>
                            <SelectItem value="seni-teater">Seni Teater</SelectItem>
                            <SelectItem value="seni-rupa-murni">Seni Rupa Murni</SelectItem>
                            <SelectItem value="desain-komunikasi-visual">Desain Komunikasi Visual</SelectItem>
                            <SelectItem value="desain-interior">Desain Interior</SelectItem>
                            <SelectItem value="kriya-seni">Kriya Seni</SelectItem>
                            <SelectItem value="televisi-dan-film">Televisi dan Film</SelectItem>
                            <SelectItem value="fotografi">Fotografi</SelectItem>
                            <SelectItem value="seni-musik-non-klasik">Seni Musik Non Klasik</SelectItem>
                            <SelectItem value="etnomusikologi">Etnomusikologi</SelectItem>
                            <SelectItem value="seni-musik-klasik">Seni Musik Klasik</SelectItem>
                            <SelectItem value="pengkajian-seni">Pengkajian Seni</SelectItem>
                            <SelectItem value="antropologi-budaya">Antropologi Budaya</SelectItem>
                          </SelectContent>
                        </Select>

                        <Select value={selectedTahun} onValueChange={setSelectedTahun}>
                          <SelectTrigger className="w-full bg-gray-50 border-gray-200 text-gray-600">
                            <SelectValue placeholder="Pilih Tahun Akademik" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="2024-2025-ganjil">2024/2025 Ganjil</SelectItem>
                            <SelectItem value="2024-2025-genap">2024/2025 Genap</SelectItem>
                            <SelectItem value="2023-2024-ganjil">2023/2024 Ganjil</SelectItem>
                            <SelectItem value="2023-2024-genap">2023/2024 Genap</SelectItem>
                            <SelectItem value="2022-2023-ganjil">2022/2023 Ganjil</SelectItem>
                            <SelectItem value="2022-2023-genap">2022/2023 Genap</SelectItem>
                          </SelectContent>
                        </Select>

                        <Button className="w-full bg-blue-500 hover:bg-blue-600">
                          <Filter className="w-4 h-4 mr-2" />
                          Filter
                        </Button>
                      </div>
                    </div>
                  );
                }

                return menuButton;
              })}
              
              {/* Logout di bagian bawah sidebar */}
              <button
                onClick={onLogout}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-red-600 hover:bg-red-50 mt-4"
              >
                <LogOut className="w-5 h-5" />
                <span className="text-sm flex-1 text-left">Logout</span>
              </button>
            </nav>
          </aside>
        )}

        {/* Main Content */}
        <main className={`flex-1 p-6 ${sidebarOpen ? "ml-64" : ""} transition-all`}>
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Render Content Based on Active Menu */}
            {activeMenu === "profile" ? (
              <ProfilePage />
            ) : activeMenu === "spmb-pendaftar" ? (
              <PendaftarPage />
            ) : activeMenu === "spmb-status-seleksi" ? (
              <StatusSeleksiPage />
            ) : activeMenu === "spmb-input-ukt" ? (
              <InputUKTPage />
            ) : activeMenu === "spmb-input-ipi" ? (
              <InputIPIPage />
            ) : activeMenu === "spmb-laporan-registrasi" ? (
              <LaporanRegistrasiPage />
            ) : activeMenu === "admin-status-mahasiswa" ? (
              <StatusMahasiswaPage />
            ) : activeMenu === "admin-aktivasi-mahasiswa-do" ? (
              <AktivasiMahasiswaDOPage />
            ) : activeMenu === "admin-tanggungan-buku" ? (
              <TanggunganBukuPage />
            ) : activeMenu === "admin-ubah-semester" ? (
              <UbahSemesterAktifPage />
            ) : activeMenu === "admin-ubah-batas" ? (
              <UbahBatasAktivitasPage />
            ) : activeMenu === "admin-hasil-kuisioner" ? (
              <HasilKuisionerPage />
            ) : activeMenu === "admin-mhs-ta-ukt" ? (
              <MahasiswaTAUKT50Page />
            ) : activeMenu === "admin-laporan-registrasi" ? (
              <LaporanRegistrasiMahasiswaPage />
            ) : activeMenu === "user-dosen" ? (
              <DataDosenPage />
            ) : activeMenu === "user-mahasiswa" ? (
              <DataMahasiswaPage />
            ) : activeMenu === "kurikulum-data" ? (
              <KurikulumPage />
            ) : activeMenu === "kurikulum-laporan-mk" ? (
              <MKTakBerkodePage />
            ) : activeMenu === "kurikulum-ruang" ? (
              <RuangKelasPage />
            ) : activeMenu === "studi-ubah-krs" ? (
              <UbahKRSPage />
            ) : activeMenu === "kurikulum-cetak-jadwal" ? (
              <JadwalKuliahPage />
            ) : activeMenu === "hasil-capaian-ipk" ? (
              <CapaianIPKPage />
            ) : activeMenu === "info-unggah-pengumuman" ? (
              <PengumumanPage />
            ) : (
              <>
                {/* Welcome Section */}
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white">
                  <h2 className="mb-2">Selamat Datang, Super Admin! 👋</h2>
                  <p className="text-blue-100">
                    Kelola seluruh sistem akademik ISI Surakarta dari dashboard ini
                  </p>
                </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <Card key={index} className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-gray-900">{stat.value}</p>
                      </div>
                      <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>

            {/* Charts & Jadwal */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Bar Chart */}
              <Card className="p-6">
                <h3 className="text-gray-800 mb-4">Mahasiswa per Program Studi</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={studentData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="total" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </Card>

              {/* Jadwal Akademik */}
              <Card className="p-6">
                <h3 className="text-gray-800 mb-4">Jadwal Akademik</h3>
                <div className="overflow-auto" style={{ maxHeight: "300px" }}>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-12">No.</TableHead>
                        <TableHead>Nama Kegiatan</TableHead>
                        <TableHead>Mulai</TableHead>
                        <TableHead>Akhir</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {jadwalAkademik.map((jadwal) => (
                        <TableRow key={jadwal.no}>
                          <TableCell>{jadwal.no}</TableCell>
                          <TableCell>{jadwal.kegiatan}</TableCell>
                          <TableCell>{jadwal.mulai}</TableCell>
                          <TableCell>{jadwal.akhir}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </Card>
            </div>

            {/* Pengumuman Mahasiswa */}
            <Card className="p-6">
              <h3 className="text-gray-800 mb-4">Pengumuman Mahasiswa</h3>
              
              {/* Controls */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Show</span>
                  <Select value={entriesPerPage} onValueChange={setEntriesPerPage}>
                    <SelectTrigger className="w-20">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="10">10</SelectItem>
                      <SelectItem value="25">25</SelectItem>
                      <SelectItem value="50">50</SelectItem>
                      <SelectItem value="100">100</SelectItem>
                    </SelectContent>
                  </Select>
                  <span className="text-sm text-gray-600">entries</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Search:</span>
                  <Input
                    type="text"
                    value={searchPengumuman}
                    onChange={(e) => setSearchPengumuman(e.target.value)}
                    className="w-48"
                  />
                </div>
              </div>

              {/* Table */}
              <div className="overflow-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-16">No. ↑↓</TableHead>
                      <TableHead>Judul Pengumuman</TableHead>
                      <TableHead className="w-16">↑↓</TableHead>
                      <TableHead className="w-20">File</TableHead>
                      <TableHead className="w-16">↑↓</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {pengumumanData.map((item) => (
                      <TableRow key={item.no}>
                        <TableCell>{item.no}</TableCell>
                        <TableCell>{item.judul}</TableCell>
                        <TableCell></TableCell>
                        <TableCell>
                          <Button size="sm" className="bg-blue-500 hover:bg-blue-600 w-10 h-10 p-0">
                            <Download className="w-4 h-4" />
                          </Button>
                        </TableCell>
                        <TableCell></TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between mt-4">
                <p className="text-sm text-gray-600">
                  Showing 1 to 10 of 34 entries
                </p>
                <div className="flex items-center gap-1">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                  >
                    Previous
                  </Button>
                  {[1, 2, 3, 4].map((page) => (
                    <Button
                      key={page}
                      variant={currentPage === page ? "default" : "outline"}
                      size="sm"
                      onClick={() => setCurrentPage(page)}
                      className={currentPage === page ? "bg-blue-500 hover:bg-blue-600" : ""}
                    >
                      {page}
                    </Button>
                  ))}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(currentPage + 1)}
                    disabled={currentPage === 4}
                  >
                    Next
                  </Button>
                </div>
              </div>
            </Card>

                {/* Quick Actions */}
                <Card className="p-6">
                  <h3 className="text-gray-800 mb-4">Quick Actions</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <Button className="bg-blue-500 hover:bg-blue-600 h-auto py-4 flex flex-col gap-2">
                      <Users className="w-6 h-6" />
                      <span className="text-sm">Tambah User</span>
                    </Button>
                    <Button className="bg-green-500 hover:bg-green-600 h-auto py-4 flex flex-col gap-2">
                      <GraduationCap className="w-6 h-6" />
                      <span className="text-sm">Tambah Mahasiswa</span>
                    </Button>
                    <Button className="bg-purple-500 hover:bg-purple-600 h-auto py-4 flex flex-col gap-2">
                      <BookOpen className="w-6 h-6" />
                      <span className="text-sm">Kelola Prodi</span>
                    </Button>
                    <Button className="bg-orange-500 hover:bg-orange-600 h-auto py-4 flex flex-col gap-2">
                      <FileText className="w-6 h-6" />
                      <span className="text-sm">Lihat Laporan</span>
                    </Button>
                  </div>
                </Card>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

// Wrapper component with FilterProvider
export function SuperAdminDashboard({ onLogout }: SuperAdminDashboardProps) {
  return (
    <FilterProvider>
      <SuperAdminDashboardContent onLogout={onLogout} />
    </FilterProvider>
  );
}