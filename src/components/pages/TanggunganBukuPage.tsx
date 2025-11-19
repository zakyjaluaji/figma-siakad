import { useState, useMemo } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback } from "../ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { toast } from "sonner@2.0.3";
import { 
  Search, 
  BookOpen, 
  AlertCircle, 
  FileText, 
  Calendar,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Clock,
  DollarSign,
} from "lucide-react";
import { useFilter } from "../FilterContext";
import { FilterWarning } from "../FilterWarning";
import { getProdiName, allProdiList } from "../utils/prodiMapping";

interface BukuPinjaman {
  id: number;
  judulBuku: string;
  kodeBuku: string;
  tanggalPinjam: string;
  tanggalJatuhTempo: string;
  hariTerlambat: number;
  denda: number;
  statusPengembalian: "Belum Dikembalikan" | "Dikembalikan";
}

interface TanggunganMahasiswa {
  id: number;
  nim: string;
  nama: string;
  prodi: string;
  angkatan: string;
  semester: number;
  email: string;
  phone: string;
  bukuPinjaman: BukuPinjaman[];
  totalDenda: number;
  statusLunas: "Belum Lunas" | "Sudah Lunas";
}

// Generate data dummy
const generateDummyData = (): TanggunganMahasiswa[] => {
  const namaBelakang = [
    "Wijaya", "Pratama", "Kusuma", "Putra", "Putri", "Santoso", "Hidayat", "Setiawan",
    "Wibowo", "Nugroho", "Sari", "Lestari", "Rahayu", "Maharani", "Azzahra", "Ramadhan",
  ];

  const namaDepan = [
    "Ahmad", "Ani", "Budi", "Citra", "Dedi", "Eka", "Fajar", "Gita", "Hendra", "Indah",
    "Joko", "Kartika", "Lina", "Made", "Nani", "Oki",
  ];

  const judulBuku = [
    "Teori Seni Rupa Modern",
    "Sejarah Seni Indonesia",
    "Teknik Batik Tradisional",
    "Filosofi Seni Karawitan",
    "Komposisi Visual dalam Desain",
    "Antropologi Seni Pertunjukan",
    "Estetika Seni Kontemporer",
    "Manajemen Produksi Film",
    "Teknik Fotografi Digital",
    "Teori Warna dan Komposisi",
    "Koreografi dan Ekspresi Tubuh",
    "Dramatologi Teater Modern",
    "Etnomusikologi Nusantara",
    "Desain Interior Berkelanjutan",
    "Animasi 2D dan 3D",
  ];

  const angkatanList = ["2020", "2021", "2022", "2023"];
  const prodiList = allProdiList;

  const data: TanggunganMahasiswa[] = [];
  let idCounter = 1;

  prodiList.forEach((prodi) => {
    const jumlahMahasiswa = Math.floor(Math.random() * 4) + 2; // 2-5 mahasiswa per prodi

    for (let i = 0; i < jumlahMahasiswa; i++) {
      const angkatan = angkatanList[Math.floor(Math.random() * angkatanList.length)];
      const tahunMasuk = parseInt(angkatan);
      const currentYear = 2024;
      const maxSemester = (currentYear - tahunMasuk) * 2;
      const semester = Math.min(maxSemester, Math.floor(Math.random() * 6) + 1);

      const nama = `${namaDepan[Math.floor(Math.random() * namaDepan.length)]} ${namaBelakang[Math.floor(Math.random() * namaBelakang.length)]}`;
      const nimPrefix = angkatan.substring(2);
      const nimMiddle = String(allProdiList.indexOf(prodi) + 1).padStart(3, "0");
      const nimSuffix = String(idCounter).padStart(3, "0");
      const nim = `${nimPrefix}${nimMiddle}${nimSuffix}`;

      // Generate buku pinjaman (1-3 buku)
      const jumlahBuku = Math.floor(Math.random() * 3) + 1;
      const bukuPinjaman: BukuPinjaman[] = [];
      let totalDenda = 0;

      for (let j = 0; j < jumlahBuku; j++) {
        const judulBukuRandom = judulBuku[Math.floor(Math.random() * judulBuku.length)];
        const kodeBuku = `BK${String(Math.floor(Math.random() * 9000) + 1000)}`;
        
        // Generate tanggal pinjam (1-3 bulan yang lalu)
        const hariPinjam = Math.floor(Math.random() * 90) + 1;
        const tanggalPinjam = new Date();
        tanggalPinjam.setDate(tanggalPinjam.getDate() - hariPinjam);
        
        // Jatuh tempo 14 hari setelah pinjam
        const tanggalJatuhTempo = new Date(tanggalPinjam);
        tanggalJatuhTempo.setDate(tanggalJatuhTempo.getDate() + 14);
        
        const hariTerlambat = Math.max(0, Math.floor((new Date().getTime() - tanggalJatuhTempo.getTime()) / (1000 * 60 * 60 * 24)));
        const denda = hariTerlambat * 1000; // Rp 1.000 per hari
        totalDenda += denda;

        bukuPinjaman.push({
          id: j + 1,
          judulBuku: judulBukuRandom,
          kodeBuku,
          tanggalPinjam: tanggalPinjam.toLocaleDateString("id-ID"),
          tanggalJatuhTempo: tanggalJatuhTempo.toLocaleDateString("id-ID"),
          hariTerlambat,
          denda,
          statusPengembalian: "Belum Dikembalikan",
        });
      }

      data.push({
        id: idCounter++,
        nim,
        nama,
        prodi,
        angkatan,
        semester,
        email: `${nama.toLowerCase().replace(/\s+/g, ".")}@student.isi-ska.ac.id`,
        phone: `0812${Math.floor(Math.random() * 90000000) + 10000000}`,
        bukuPinjaman,
        totalDenda,
        statusLunas: "Belum Lunas",
      });
    }
  });

  return data;
};

export function TanggunganBukuPage() {
  const { selectedProdi, selectedTahun } = useFilter();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedMahasiswa, setSelectedMahasiswa] = useState<TanggunganMahasiswa | null>(null);
  const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);
  const [isLunasDialogOpen, setIsLunasDialogOpen] = useState(false);
  const [keterangan, setKeterangan] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  const [allData] = useState<TanggunganMahasiswa[]>(generateDummyData());
  const [dataTanggungan, setDataTanggungan] = useState<TanggunganMahasiswa[]>(allData);

  // Filter data by prodi
  const filteredByProdi = useMemo(() => {
    const prodiName = getProdiName(selectedProdi);
    return dataTanggungan.filter((item) => item.prodi === prodiName);
  }, [dataTanggungan, selectedProdi]);

  // Filter data
  const filteredData = useMemo(() => {
    return filteredByProdi.filter((item) => {
      const matchSearch =
        searchQuery === "" ||
        item.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.nim.toLowerCase().includes(searchQuery.toLowerCase());

      const matchStatus =
        filterStatus === "all" || item.statusLunas === filterStatus;

      return matchSearch && matchStatus;
    });
  }, [filteredByProdi, searchQuery, filterStatus]);

  // Calculate statistics
  const stats = useMemo(() => {
    const belumLunas = filteredByProdi.filter((m) => m.statusLunas === "Belum Lunas").length;
    const sudahLunas = filteredByProdi.filter((m) => m.statusLunas === "Sudah Lunas").length;
    const totalDenda = filteredByProdi
      .filter((m) => m.statusLunas === "Belum Lunas")
      .reduce((acc, curr) => acc + curr.totalDenda, 0);
    const totalBuku = filteredByProdi
      .filter((m) => m.statusLunas === "Belum Lunas")
      .reduce((acc, curr) => acc + curr.bukuPinjaman.length, 0);

    return { belumLunas, sudahLunas, totalDenda, totalBuku };
  }, [filteredByProdi]);

  // Pagination
  const totalPages = Math.ceil(filteredData.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const currentData = filteredData.slice(startIndex, endIndex);

  const getInitials = (nama: string) => {
    return nama
      .split(" ")
      .slice(0, 2)
      .map((n) => n[0])
      .join("");
  };

  const formatRupiah = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const handleViewDetail = (mahasiswa: TanggunganMahasiswa) => {
    setSelectedMahasiswa(mahasiswa);
    setIsDetailDialogOpen(true);
  };

  const handleOpenLunas = (mahasiswa: TanggunganMahasiswa) => {
    setSelectedMahasiswa(mahasiswa);
    setKeterangan("");
    setIsLunasDialogOpen(true);
  };

  const handleLunas = () => {
    if (selectedMahasiswa) {
      // Update status tanggungan menjadi lunas
      setDataTanggungan((prev) =>
        prev.map((m) =>
          m.id === selectedMahasiswa.id
            ? {
                ...m,
                statusLunas: "Sudah Lunas",
                bukuPinjaman: m.bukuPinjaman.map((b) => ({
                  ...b,
                  statusPengembalian: "Dikembalikan" as const,
                })),
                totalDenda: 0,
              }
            : m
        )
      );
      toast.success(`Tanggungan ${selectedMahasiswa.nama} berhasil dilunasi!`);
      setIsLunasDialogOpen(false);
      setSelectedMahasiswa(null);
      setKeterangan("");
    }
  };

  // Check if filters are selected
  if (!selectedProdi || !selectedTahun) {
    return <FilterWarning />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-gray-900 mb-2">Tanggungan Buku Perpustakaan</h2>
          <p className="text-sm text-gray-600">
            Kelola tanggungan peminjaman buku mahasiswa dan denda keterlambatan
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-6 border-l-4 border-l-red-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Belum Lunas</p>
              <p className="text-2xl text-gray-900">{stats.belumLunas}</p>
              <p className="text-xs text-gray-500 mt-1">Mahasiswa</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6 border-l-4 border-l-green-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Sudah Lunas</p>
              <p className="text-2xl text-gray-900">{stats.sudahLunas}</p>
              <p className="text-xs text-gray-500 mt-1">Mahasiswa</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6 border-l-4 border-l-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Buku</p>
              <p className="text-2xl text-gray-900">{stats.totalBuku}</p>
              <p className="text-xs text-gray-500 mt-1">Belum Dikembalikan</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6 border-l-4 border-l-yellow-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Denda</p>
              <p className="text-xl text-gray-900">{formatRupiah(stats.totalDenda)}</p>
              <p className="text-xs text-gray-500 mt-1">Belum Dibayar</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Filter Section */}
      <Card className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Cari nama atau NIM..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger>
              <SelectValue placeholder="Semua Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Status</SelectItem>
              <SelectItem value="Belum Lunas">Belum Lunas</SelectItem>
              <SelectItem value="Sudah Lunas">Sudah Lunas</SelectItem>
            </SelectContent>
          </Select>

          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">
              Menampilkan {currentData.length} dari {filteredData.length} data
            </span>
          </div>
        </div>
      </Card>

      {/* Table */}
      <Card>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead>Mahasiswa</TableHead>
                <TableHead>NIM</TableHead>
                <TableHead>Angkatan</TableHead>
                <TableHead className="text-center">Jumlah Buku</TableHead>
                <TableHead>Total Denda</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {currentData.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                    Tidak ada data tanggungan buku
                  </TableCell>
                </TableRow>
              ) : (
                currentData.map((mahasiswa) => (
                  <TableRow key={mahasiswa.id} className="hover:bg-gray-50">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback
                            className={
                              mahasiswa.statusLunas === "Belum Lunas"
                                ? "bg-red-100 text-red-600"
                                : "bg-green-100 text-green-600"
                            }
                          >
                            {getInitials(mahasiswa.nama)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div>{mahasiswa.nama}</div>
                          <div className="text-sm text-gray-500">{mahasiswa.prodi}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{mahasiswa.nim}</TableCell>
                    <TableCell>{mahasiswa.angkatan}</TableCell>
                    <TableCell className="text-center">
                      <Badge variant="outline">{mahasiswa.bukuPinjaman.length} buku</Badge>
                    </TableCell>
                    <TableCell>
                      <span
                        className={
                          mahasiswa.totalDenda > 0 ? "text-red-600" : "text-gray-600"
                        }
                      >
                        {formatRupiah(mahasiswa.totalDenda)}
                      </span>
                    </TableCell>
                    <TableCell>
                      {mahasiswa.statusLunas === "Belum Lunas" ? (
                        <Badge variant="destructive">Belum Lunas</Badge>
                      ) : (
                        <Badge className="bg-green-600">Sudah Lunas</Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleViewDetail(mahasiswa)}
                          className="gap-1"
                        >
                          <FileText className="w-3 h-3" />
                          Detail
                        </Button>
                        {mahasiswa.statusLunas === "Belum Lunas" && (
                          <Button
                            size="sm"
                            onClick={() => handleOpenLunas(mahasiswa)}
                            className="gap-1 bg-green-600 hover:bg-green-700"
                          >
                            <CheckCircle className="w-3 h-3" />
                            Lunasi
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-6 py-4 border-t">
            <div className="text-sm text-gray-600">
              Halaman {currentPage} dari {totalPages}
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}
      </Card>

      {/* Detail Dialog */}
      <Dialog open={isDetailDialogOpen} onOpenChange={setIsDetailDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Detail Tanggungan Buku</DialogTitle>
            <DialogDescription>
              Informasi lengkap tanggungan peminjaman buku mahasiswa
            </DialogDescription>
          </DialogHeader>

          {selectedMahasiswa && (
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                <Avatar className="w-16 h-16">
                  <AvatarFallback
                    className={
                      selectedMahasiswa.statusLunas === "Belum Lunas"
                        ? "bg-red-100 text-red-600 text-xl"
                        : "bg-green-100 text-green-600 text-xl"
                    }
                  >
                    {getInitials(selectedMahasiswa.nama)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="text-lg text-gray-900">{selectedMahasiswa.nama}</div>
                  <div className="text-sm text-gray-600">NIM: {selectedMahasiswa.nim}</div>
                  {selectedMahasiswa.statusLunas === "Belum Lunas" ? (
                    <Badge variant="destructive" className="mt-1">
                      Belum Lunas
                    </Badge>
                  ) : (
                    <Badge className="bg-green-600 mt-1">Sudah Lunas</Badge>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm text-gray-600">Program Studi</Label>
                  <div className="mt-1">{selectedMahasiswa.prodi}</div>
                </div>
                <div>
                  <Label className="text-sm text-gray-600">Angkatan</Label>
                  <div className="mt-1">{selectedMahasiswa.angkatan}</div>
                </div>
                <div>
                  <Label className="text-sm text-gray-600">Email</Label>
                  <div className="mt-1 text-sm">{selectedMahasiswa.email}</div>
                </div>
                <div>
                  <Label className="text-sm text-gray-600">No. Telepon</Label>
                  <div className="mt-1">{selectedMahasiswa.phone}</div>
                </div>
              </div>

              <div>
                <Label className="text-sm text-gray-600 mb-3 block">Daftar Buku Pinjaman</Label>
                <div className="space-y-3">
                  {selectedMahasiswa.bukuPinjaman.map((buku) => (
                    <Card key={buku.id} className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded bg-blue-100 flex items-center justify-center flex-shrink-0">
                              <BookOpen className="w-5 h-5 text-blue-600" />
                            </div>
                            <div className="flex-1">
                              <div className="text-gray-900 mb-1">{buku.judulBuku}</div>
                              <div className="text-sm text-gray-500 mb-2">
                                Kode Buku: {buku.kodeBuku}
                              </div>
                              <div className="grid grid-cols-2 gap-2 text-sm">
                                <div className="flex items-center gap-1 text-gray-600">
                                  <Calendar className="w-3 h-3" />
                                  Pinjam: {buku.tanggalPinjam}
                                </div>
                                <div className="flex items-center gap-1 text-gray-600">
                                  <Clock className="w-3 h-3" />
                                  Jatuh Tempo: {buku.tanggalJatuhTempo}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="text-right ml-4">
                          {buku.hariTerlambat > 0 ? (
                            <>
                              <div className="text-sm text-red-600 mb-1">
                                Terlambat {buku.hariTerlambat} hari
                              </div>
                              <div className="text-red-600">
                                {formatRupiah(buku.denda)}
                              </div>
                            </>
                          ) : (
                            <Badge className="bg-green-600">Tepat Waktu</Badge>
                          )}
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              {selectedMahasiswa.totalDenda > 0 && (
                <Card className="p-4 bg-yellow-50 border-yellow-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-5 h-5 text-yellow-600" />
                      <span className="text-gray-900">Total Denda yang Harus Dibayar:</span>
                    </div>
                    <span className="text-xl text-red-600">
                      {formatRupiah(selectedMahasiswa.totalDenda)}
                    </span>
                  </div>
                </Card>
              )}
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDetailDialogOpen(false)}>
              Tutup
            </Button>
            {selectedMahasiswa?.statusLunas === "Belum Lunas" && (
              <Button
                onClick={() => {
                  setIsDetailDialogOpen(false);
                  if (selectedMahasiswa) {
                    handleOpenLunas(selectedMahasiswa);
                  }
                }}
                className="bg-green-600 hover:bg-green-700"
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                Lunasi Tanggungan
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Lunas Dialog */}
      <Dialog open={isLunasDialogOpen} onOpenChange={setIsLunasDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Lunasi Tanggungan Buku</DialogTitle>
            <DialogDescription>
              Konfirmasi pelunasan tanggungan dan pembayaran denda
            </DialogDescription>
          </DialogHeader>

          {selectedMahasiswa && (
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="text-sm text-blue-800 mb-1">Mahasiswa</div>
                <div className="text-gray-900">{selectedMahasiswa.nama}</div>
                <div className="text-sm text-gray-600">NIM: {selectedMahasiswa.nim}</div>
              </div>

              <Card className="p-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Jumlah Buku:</span>
                    <span className="text-gray-900">{selectedMahasiswa.bukuPinjaman.length} buku</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Total Denda:</span>
                    <span className="text-red-600">{formatRupiah(selectedMahasiswa.totalDenda)}</span>
                  </div>
                </div>
              </Card>

              <div className="space-y-2">
                <Label htmlFor="keterangan">Keterangan (Opsional)</Label>
                <Textarea
                  id="keterangan"
                  placeholder="Tambahkan keterangan jika diperlukan (misal: Pembayaran tunai, Transfer, dll.)"
                  value={keterangan}
                  onChange={(e) => setKeterangan(e.target.value)}
                  rows={3}
                />
              </div>

              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="flex gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-green-800">
                    <p className="mb-1">Konfirmasi Pelunasan:</p>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Semua buku akan ditandai sebagai dikembalikan</li>
                      <li>Denda akan dihitung sebagai lunas</li>
                      <li>Status tanggungan akan berubah menjadi "Sudah Lunas"</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setIsLunasDialogOpen(false);
                setKeterangan("");
              }}
            >
              Batal
            </Button>
            <Button onClick={handleLunas} className="bg-green-600 hover:bg-green-700">
              <CheckCircle className="w-4 h-4 mr-2" />
              Konfirmasi Pelunasan
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
