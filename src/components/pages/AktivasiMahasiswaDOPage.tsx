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
import { Search, UserCheck, AlertCircle, FileText, Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { useFilter } from "../FilterContext";
import { FilterWarning } from "../FilterWarning";
import { getProdiName, allProdiList } from "../utils/prodiMapping";

interface MahasiswaDO {
  id: number;
  nim: string;
  nama: string;
  prodi: string;
  angkatan: string;
  semester: number;
  tanggalDO: string;
  alasanDO: string;
  ipkTerakhir: number;
  email: string;
  phone: string;
}

// Generate data dummy mahasiswa DO
const generateDummyData = (): MahasiswaDO[] => {
  const namaBelakang = [
    "Wijaya", "Pratama", "Kusuma", "Putra", "Putri", "Santoso", "Hidayat", "Setiawan",
    "Wibowo", "Nugroho", "Sari", "Lestari", "Rahayu", "Maharani", "Azzahra", "Ramadhan",
    "Firdaus", "Hakim", "Saputra", "Saputri", "Firmansyah", "Purnama", "Cahyadi", "Nurjannah",
    "Rahmawati", "Maulana", "Syahputra", "Syahputri", "Hapsari", "Kencana", "Perdana", "Utami",
  ];

  const namaDepan = [
    "Ahmad", "Ani", "Budi", "Citra", "Dedi", "Eka", "Fajar", "Gita", "Hendra", "Indah",
    "Joko", "Kartika", "Lina", "Made", "Nani", "Oki", "Putri", "Rudi", "Siti", "Tono",
    "Udin", "Vina", "Wati", "Yogi", "Zahra", "Aditya", "Bunga", "Candra", "Dewi", "Eko",
  ];

  const alasanDOList = [
    "IPK di bawah standar minimal selama 2 semester berturut-turut",
    "Tidak aktif selama 3 semester berturut-turut tanpa keterangan",
    "Pelanggaran kode etik akademik",
    "Melebihi batas waktu studi maksimal",
    "Tidak memenuhi persyaratan akademik program studi",
  ];

  const angkatanList = ["2018", "2019", "2020", "2021"];
  const prodiList = allProdiList;

  const data: MahasiswaDO[] = [];
  let idCounter = 1;

  // Generate data untuk setiap prodi
  prodiList.forEach((prodi) => {
    const jumlahMahasiswaDO = Math.floor(Math.random() * 3) + 2; // 2-4 mahasiswa DO per prodi

    for (let i = 0; i < jumlahMahasiswaDO; i++) {
      const angkatan = angkatanList[Math.floor(Math.random() * angkatanList.length)];
      const tahunMasuk = parseInt(angkatan);
      const currentYear = 2024;
      const maxSemester = (currentYear - tahunMasuk) * 2;
      const semester = Math.min(maxSemester, Math.floor(Math.random() * 8) + 3); // semester 3-10

      const nama = `${namaDepan[Math.floor(Math.random() * namaDepan.length)]} ${namaBelakang[Math.floor(Math.random() * namaBelakang.length)]}`;
      const nimPrefix = angkatan.substring(2);
      const nimMiddle = String(allProdiList.indexOf(prodi) + 1).padStart(3, "0");
      const nimSuffix = String(idCounter).padStart(3, "0");
      const nim = `${nimPrefix}${nimMiddle}${nimSuffix}`;

      // Generate tanggal DO dalam 2 tahun terakhir
      const tahunDO = 2023 + Math.floor(Math.random() * 2);
      const bulanDO = Math.floor(Math.random() * 12) + 1;
      const hariDO = Math.floor(Math.random() * 28) + 1;
      const tanggalDO = `${hariDO.toString().padStart(2, "0")}/${bulanDO.toString().padStart(2, "0")}/${tahunDO}`;

      data.push({
        id: idCounter++,
        nim,
        nama,
        prodi,
        angkatan,
        semester,
        tanggalDO,
        alasanDO: alasanDOList[Math.floor(Math.random() * alasanDOList.length)],
        ipkTerakhir: parseFloat((1.5 + Math.random() * 1.0).toFixed(2)), // IPK 1.5-2.5
        email: `${nama.toLowerCase().replace(/\s+/g, ".")}@student.isi-ska.ac.id`,
        phone: `0812${Math.floor(Math.random() * 90000000) + 10000000}`,
      });
    }
  });

  return data;
};

export function AktivasiMahasiswaDOPage() {
  const { selectedProdi, selectedTahun } = useFilter();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterAngkatan, setFilterAngkatan] = useState("all");
  const [selectedMahasiswa, setSelectedMahasiswa] = useState<MahasiswaDO | null>(null);
  const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);
  const [isAktivasiDialogOpen, setIsAktivasiDialogOpen] = useState(false);
  const [alasanAktivasi, setAlasanAktivasi] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  const [allData] = useState<MahasiswaDO[]>(generateDummyData());
  const [dataMahasiswaDO, setDataMahasiswaDO] = useState<MahasiswaDO[]>(allData);

  // Filter data by prodi
  const filteredByProdi = useMemo(() => {
    const prodiName = getProdiName(selectedProdi);
    return dataMahasiswaDO.filter((item) => item.prodi === prodiName);
  }, [dataMahasiswaDO, selectedProdi]);

  // Filter data
  const filteredData = useMemo(() => {
    return filteredByProdi.filter((item) => {
      const matchSearch =
        searchQuery === "" ||
        item.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.nim.toLowerCase().includes(searchQuery.toLowerCase());

      const matchAngkatan = filterAngkatan === "all" || item.angkatan === filterAngkatan;

      return matchSearch && matchAngkatan;
    });
  }, [filteredByProdi, searchQuery, filterAngkatan]);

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

  const handleViewDetail = (mahasiswa: MahasiswaDO) => {
    setSelectedMahasiswa(mahasiswa);
    setIsDetailDialogOpen(true);
  };

  const handleOpenAktivasi = (mahasiswa: MahasiswaDO) => {
    setSelectedMahasiswa(mahasiswa);
    setAlasanAktivasi("");
    setIsAktivasiDialogOpen(true);
  };

  const handleAktivasi = () => {
    if (!alasanAktivasi.trim()) {
      toast.error("Alasan aktivasi harus diisi!");
      return;
    }

    if (selectedMahasiswa) {
      // Remove dari list DO
      setDataMahasiswaDO((prev) => prev.filter((m) => m.id !== selectedMahasiswa.id));
      toast.success(`${selectedMahasiswa.nama} berhasil diaktivasi kembali!`);
      setIsAktivasiDialogOpen(false);
      setSelectedMahasiswa(null);
      setAlasanAktivasi("");
    }
  };

  // Check if filters are selected - MUST be after all hooks
  if (!selectedProdi || !selectedTahun) {
    return <FilterWarning />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-gray-900 mb-2">Aktivasi Mahasiswa DO</h2>
          <p className="text-sm text-gray-600">
            Kelola aktivasi kembali mahasiswa dengan status Drop Out (DO)
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 border-l-4 border-l-red-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Mahasiswa DO</p>
              <p className="text-2xl text-gray-900">{filteredByProdi.length}</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6 border-l-4 border-l-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Prodi Aktif</p>
              <p className="text-2xl text-gray-900">{getProdiName(selectedProdi)}</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
              <FileText className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6 border-l-4 border-l-yellow-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Tahun Akademik</p>
              <p className="text-2xl text-gray-900">{selectedTahun}</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center">
              <Calendar className="w-6 h-6 text-yellow-600" />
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

          <Select value={filterAngkatan} onValueChange={setFilterAngkatan}>
            <SelectTrigger>
              <SelectValue placeholder="Semua Angkatan" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Angkatan</SelectItem>
              <SelectItem value="2018">2018</SelectItem>
              <SelectItem value="2019">2019</SelectItem>
              <SelectItem value="2020">2020</SelectItem>
              <SelectItem value="2021">2021</SelectItem>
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
                <TableHead>Semester</TableHead>
                <TableHead>Tanggal DO</TableHead>
                <TableHead>IPK Terakhir</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {currentData.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                    Tidak ada data mahasiswa DO
                  </TableCell>
                </TableRow>
              ) : (
                currentData.map((mahasiswa) => (
                  <TableRow key={mahasiswa.id} className="hover:bg-gray-50">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback className="bg-red-100 text-red-600">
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
                    <TableCell>Semester {mahasiswa.semester}</TableCell>
                    <TableCell>{mahasiswa.tanggalDO}</TableCell>
                    <TableCell>
                      <span className="text-red-600">{mahasiswa.ipkTerakhir}</span>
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
                        <Button
                          size="sm"
                          onClick={() => handleOpenAktivasi(mahasiswa)}
                          className="gap-1 bg-green-600 hover:bg-green-700"
                        >
                          <UserCheck className="w-3 h-3" />
                          Aktivasi
                        </Button>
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
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Detail Mahasiswa DO</DialogTitle>
            <DialogDescription>Informasi lengkap mahasiswa dengan status Drop Out</DialogDescription>
          </DialogHeader>

          {selectedMahasiswa && (
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                <Avatar className="w-16 h-16">
                  <AvatarFallback className="bg-red-100 text-red-600 text-xl">
                    {getInitials(selectedMahasiswa.nama)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="text-lg text-gray-900">{selectedMahasiswa.nama}</div>
                  <div className="text-sm text-gray-600">NIM: {selectedMahasiswa.nim}</div>
                  <Badge variant="destructive" className="mt-1">
                    Status DO
                  </Badge>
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
                  <Label className="text-sm text-gray-600">Semester</Label>
                  <div className="mt-1">Semester {selectedMahasiswa.semester}</div>
                </div>
                <div>
                  <Label className="text-sm text-gray-600">IPK Terakhir</Label>
                  <div className="mt-1 text-red-600">{selectedMahasiswa.ipkTerakhir}</div>
                </div>
                <div>
                  <Label className="text-sm text-gray-600">Email</Label>
                  <div className="mt-1 text-sm">{selectedMahasiswa.email}</div>
                </div>
                <div>
                  <Label className="text-sm text-gray-600">No. Telepon</Label>
                  <div className="mt-1">{selectedMahasiswa.phone}</div>
                </div>
                <div className="col-span-2">
                  <Label className="text-sm text-gray-600">Tanggal DO</Label>
                  <div className="mt-1">{selectedMahasiswa.tanggalDO}</div>
                </div>
                <div className="col-span-2">
                  <Label className="text-sm text-gray-600">Alasan DO</Label>
                  <div className="mt-1 p-3 bg-red-50 rounded border border-red-200 text-sm">
                    {selectedMahasiswa.alasanDO}
                  </div>
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDetailDialogOpen(false)}>
              Tutup
            </Button>
            <Button
              onClick={() => {
                setIsDetailDialogOpen(false);
                if (selectedMahasiswa) {
                  handleOpenAktivasi(selectedMahasiswa);
                }
              }}
              className="bg-green-600 hover:bg-green-700"
            >
              <UserCheck className="w-4 h-4 mr-2" />
              Aktivasi Mahasiswa
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Aktivasi Dialog */}
      <Dialog open={isAktivasiDialogOpen} onOpenChange={setIsAktivasiDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Aktivasi Mahasiswa DO</DialogTitle>
            <DialogDescription>
              Aktivasi kembali mahasiswa untuk melanjutkan studi
            </DialogDescription>
          </DialogHeader>

          {selectedMahasiswa && (
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="text-sm text-blue-800 mb-1">Mahasiswa</div>
                <div className="text-gray-900">{selectedMahasiswa.nama}</div>
                <div className="text-sm text-gray-600">NIM: {selectedMahasiswa.nim}</div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="alasan">
                  Alasan Aktivasi <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="alasan"
                  placeholder="Masukkan alasan aktivasi mahasiswa (misal: Telah memenuhi persyaratan akademik, Mengajukan banding yang disetujui, dll.)"
                  value={alasanAktivasi}
                  onChange={(e) => setAlasanAktivasi(e.target.value)}
                  rows={4}
                />
              </div>

              <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                <div className="flex gap-2">
                  <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-yellow-800">
                    <p className="mb-1">Perhatian:</p>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Pastikan mahasiswa telah memenuhi persyaratan aktivasi</li>
                      <li>Status mahasiswa akan berubah menjadi "Aktif"</li>
                      <li>Proses aktivasi akan tercatat dalam sistem</li>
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
                setIsAktivasiDialogOpen(false);
                setAlasanAktivasi("");
              }}
            >
              Batal
            </Button>
            <Button onClick={handleAktivasi} className="bg-green-600 hover:bg-green-700">
              <UserCheck className="w-4 h-4 mr-2" />
              Aktivasi Mahasiswa
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
