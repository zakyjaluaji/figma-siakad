import { useState, useMemo } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Checkbox } from "../ui/checkbox";
import { toast } from "sonner@2.0.3";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface MahasiswaUKT {
  id: number;
  nama: string;
  nik: string;
  penghasilanOrtu: string;
  tanggunganOrtu: number;
  noPendaftaran: string;
  ukt: string;
  jalurDiterima: string;
  prodi: string;
  jalurSeleksi: string;
  tahunSeleksi: string;
}

// Generate data dummy mahasiswa
const generateDummyData = (): MahasiswaUKT[] => {
  const namaBelakang = [
    "Wijaya", "Pratama", "Kusuma", "Putra", "Putri", "Santoso", "Hidayat", "Setiawan",
    "Wibowo", "Nugroho", "Sari", "Lestari", "Rahayu", "Maharani", "Azzahra", "Ramadhan",
    "Firdaus", "Hakim", "Saputra", "Saputri", "Firmansyah", "Purnama", "Cahyadi", "Nurjannah",
    "Rahmawati", "Maulana", "Syahputra", "Syahputri", "Hapsari", "Kencana", "Perdana", "Utami",
    "Dewi", "Agung", "Prabowo", "Andriani", "Fitriani", "Hermawan", "Kurniawan", "Novitasari",
    "Permana", "Suryani", "Wahyudi", "Yanti", "Zakaria", "Rahman", "Fadillah", "Irawan", "Jaya", "Kartika"
  ];

  const namaDepan = [
    "Ahmad", "Ani", "Budi", "Citra", "Dedi", "Eka", "Fajar", "Gita", "Hendra", "Indah",
    "Joko", "Kartika", "Lina", "Made", "Nani", "Oki", "Putri", "Rudi", "Siti", "Tono",
    "Udin", "Vina", "Wati", "Yogi", "Zahra", "Aditya", "Bunga", "Candra", "Dewi", "Eko",
    "Fitri", "Gilang", "Hani", "Irfan", "Jessica", "Kevin", "Linda", "Maya", "Nanda", "Olivia",
    "Prima", "Queen", "Rani", "Sari", "Tari", "Ucok", "Vivi", "Wulan", "Yuda", "Zaki"
  ];

  const prodi = [
    "seni-murni", "kriya", "desain-komunikasi-visual", "film-dan-televisi", "fotografi",
    "desain-interior", "desain-mode-batik", "animasi", "karawitan", "pedalangan",
    "etnomusikologi", "teater", "tari", "tata-kelola-seni", "koreografi"
  ];
  const jalur = ["snbp", "snbt", "mandiri", "prestasi"];
  const tahun = ["2025", "2024", "2023"];
  const uktOptions = ["500000", "1000000", "2250000", "3250000", "3750000", "4750000", "5000000"];
  
  const data: MahasiswaUKT[] = [];
  let idCounter = 1;

  // Generate 50 mahasiswa per kombinasi prodi, jalur, tahun
  prodi.forEach((prodiItem) => {
    jalur.forEach((jalurItem) => {
      tahun.forEach((tahunItem) => {
        // Generate 50 mahasiswa untuk setiap kombinasi
        for (let i = 0; i < 50; i++) {
          const namaD = namaDepan[Math.floor(Math.random() * namaDepan.length)];
          const namaB = namaBelakang[Math.floor(Math.random() * namaBelakang.length)];
          const nama = `${namaD} ${namaB}`;
          
          const nikPrefix = String(3300 + Math.floor(Math.random() * 35)).padStart(4, '3');
          const nikRandom = String(Math.floor(Math.random() * 1000000000000)).padStart(12, '0');
          const nik = `${nikPrefix}${nikRandom}`;
          
          const penghasilanVariants = [
            "500,000", "750,000", "1,000,000", "1,500,000", "2,000,000", "2,500,000",
            "3,000,000", "3,500,000", "4,000,000", "5,000,000", "6,000,000", "7,500,000",
            "8,000,000", "10,000,000", "12,000,000"
          ];
          const penghasilanOrtu = penghasilanVariants[Math.floor(Math.random() * penghasilanVariants.length)];
          
          const tanggunganOrtu = Math.floor(Math.random() * 4) + 1; // 1-4
          
          const tahunNo = tahunItem.slice(2); // 25, 24, 23
          const noPendaftaran = `${tahunItem}${String(Math.floor(Math.random() * 9000) + 1000)}`;
          
          const ukt = uktOptions[Math.floor(Math.random() * uktOptions.length)];
          const jalurDiterima = Math.random() > 0.85 ? "KIPK" : "Reguler";
          
          data.push({
            id: idCounter++,
            nama,
            nik,
            penghasilanOrtu,
            tanggunganOrtu,
            noPendaftaran,
            ukt,
            jalurDiterima,
            prodi: prodiItem,
            jalurSeleksi: jalurItem,
            tahunSeleksi: tahunItem,
          });
        }
      });
    });
  });

  return data;
};

export function InputUKTPage() {
  const [selectedProdi, setSelectedProdi] = useState("seni-murni");
  const [selectedJalur, setSelectedJalur] = useState("snbp");
  const [selectedTahun, setSelectedTahun] = useState("2025");
  const [searchNama, setSearchNama] = useState("");
  const [selectedRows, setSelectedRows] = useState<number[]>([]);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  
  // Generate all data once
  const [allData] = useState<MahasiswaUKT[]>(generateDummyData());
  const [dataMahasiswa, setDataMahasiswa] = useState<MahasiswaUKT[]>(allData);

  // Pilihan UKT
  const uktOptions = [
    { value: "500000", label: "500,000" },
    { value: "1000000", label: "1,000,000" },
    { value: "2250000", label: "2,250,000" },
    { value: "3250000", label: "3,250,000" },
    { value: "3750000", label: "3,750,000" },
    { value: "4750000", label: "4,750,000" },
    { value: "5000000", label: "5,000,000" },
  ];

  // Filter data berdasarkan prodi, jalur, tahun, dan pencarian nama
  const filteredData = useMemo(() => {
    return allData.filter((item) => {
      const matchProdi = item.prodi === selectedProdi;
      const matchJalur = item.jalurSeleksi === selectedJalur;
      const matchTahun = item.tahunSeleksi === selectedTahun;
      const matchNama = searchNama === "" || item.nama.toLowerCase().includes(searchNama.toLowerCase());
      
      return matchProdi && matchJalur && matchTahun && matchNama;
    });
  }, [allData, selectedProdi, selectedJalur, selectedTahun, searchNama]);

  // Pagination
  const totalPages = Math.ceil(filteredData.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const currentData = filteredData.slice(startIndex, endIndex);

  // Reset ke halaman 1 ketika filter berubah
  const handleTampilkan = () => {
    setCurrentPage(1);
    setSelectedRows([]);
  };

  const handleUKTChange = (id: number, value: string) => {
    setDataMahasiswa(prev =>
      prev.map(mhs => (mhs.id === id ? { ...mhs, ukt: value } : mhs))
    );
  };

  const handleJalurChange = (id: number, value: string) => {
    setDataMahasiswa(prev =>
      prev.map(mhs => (mhs.id === id ? { ...mhs, jalurDiterima: value } : mhs))
    );
  };

  const handleCheckboxChange = (id: number, checked: boolean) => {
    if (checked) {
      setSelectedRows(prev => [...prev, id]);
    } else {
      setSelectedRows(prev => prev.filter(rowId => rowId !== id));
    }
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedRows(currentData.map(mhs => mhs.id));
    } else {
      setSelectedRows([]);
    }
  };

  const handleSimpan = () => {
    if (selectedRows.length === 0) {
      toast.error("Pilih minimal 1 mahasiswa untuk disimpan");
      return;
    }

    toast.success(`Berhasil menyimpan data UKT untuk ${selectedRows.length} mahasiswa`);
    setSelectedRows([]);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b pb-4">
        <h2 className="text-gray-700">Input UKT Mahasiswa Baru</h2>
      </div>

      {/* Filter Section */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-2">
          <span className="text-sm">Prodi :</span>
          <Select value={selectedProdi} onValueChange={setSelectedProdi}>
            <SelectTrigger className="w-[220px] bg-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="seni-murni">Seni Murni</SelectItem>
              <SelectItem value="kriya">Kriya</SelectItem>
              <SelectItem value="desain-komunikasi-visual">Desain Komunikasi Visual</SelectItem>
              <SelectItem value="film-dan-televisi">Film dan Televisi</SelectItem>
              <SelectItem value="fotografi">Fotografi</SelectItem>
              <SelectItem value="desain-interior">Desain Interior</SelectItem>
              <SelectItem value="desain-mode-batik">Desain Mode Batik</SelectItem>
              <SelectItem value="animasi">Animasi</SelectItem>
              <SelectItem value="karawitan">Karawitan</SelectItem>
              <SelectItem value="pedalangan">Pedalangan</SelectItem>
              <SelectItem value="etnomusikologi">Etnomusikologi</SelectItem>
              <SelectItem value="teater">Teater</SelectItem>
              <SelectItem value="tari">Tari</SelectItem>
              <SelectItem value="tata-kelola-seni">Tata Kelola Seni</SelectItem>
              <SelectItem value="koreografi">Koreografi</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm">Jalur Seleksi :</span>
          <Select value={selectedJalur} onValueChange={setSelectedJalur}>
            <SelectTrigger className="w-[140px] bg-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="snbp">SNBP</SelectItem>
              <SelectItem value="snbt">SNBT</SelectItem>
              <SelectItem value="mandiri">Mandiri</SelectItem>
              <SelectItem value="prestasi">Prestasi</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm">Tahun Seleksi :</span>
          <Select value={selectedTahun} onValueChange={setSelectedTahun}>
            <SelectTrigger className="w-[100px] bg-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2025">2025</SelectItem>
              <SelectItem value="2024">2024</SelectItem>
              <SelectItem value="2023">2023</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm">Nama :</span>
          <Input
            placeholder="Cari nama..."
            value={searchNama}
            onChange={(e) => setSearchNama(e.target.value)}
            className="w-[200px]"
          />
        </div>

        <Button onClick={handleTampilkan} className="bg-blue-600 hover:bg-blue-700">
          Tampilkan
        </Button>
      </div>

      {/* Show Rows Filter */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-600">Show</span>
        <Select
          value={String(rowsPerPage)}
          onValueChange={(value) => {
            setRowsPerPage(Number(value));
            setCurrentPage(1);
          }}
        >
          <SelectTrigger className="w-[80px] bg-white">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="5">5</SelectItem>
            <SelectItem value="10">10</SelectItem>
            <SelectItem value="25">25</SelectItem>
            <SelectItem value="50">50</SelectItem>
            <SelectItem value="100">100</SelectItem>
          </SelectContent>
        </Select>
        <span className="text-sm text-gray-600">entries</span>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-100">
                <TableHead className="w-12 text-center">No</TableHead>
                <TableHead className="min-w-[350px]">Nama Peserta</TableHead>
                <TableHead className="w-32">No. Pend</TableHead>
                <TableHead className="w-48">UKT / KIPK</TableHead>
                <TableHead className="w-40">Jalur Diterima</TableHead>
                <TableHead className="w-20 text-center">
                  <Checkbox
                    checked={selectedRows.length === currentData.length && currentData.length > 0}
                    onCheckedChange={handleSelectAll}
                  />
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {currentData.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                    Tidak ada data mahasiswa
                  </TableCell>
                </TableRow>
              ) : (
                currentData.map((mahasiswa, index) => (
                  <TableRow key={mahasiswa.id}>
                    <TableCell className="text-center">{startIndex + index + 1}</TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div>{mahasiswa.nama}, NIK: {mahasiswa.nik}</div>
                        <div className="text-sm text-gray-600">
                          Peng. tot. ortu: {mahasiswa.penghasilanOrtu} [Jml. tanggungan ortu: {mahasiswa.tanggunganOrtu}]
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{mahasiswa.noPendaftaran}</TableCell>
                    <TableCell>
                      <Select
                        value={mahasiswa.ukt}
                        onValueChange={(value) => handleUKTChange(mahasiswa.id, value)}
                      >
                        <SelectTrigger className="bg-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {uktOptions.map((option) => (
                            <SelectItem key={option.value} value={option.value}>
                              {option.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell>
                      <Select
                        value={mahasiswa.jalurDiterima}
                        onValueChange={(value) => handleJalurChange(mahasiswa.id, value)}
                      >
                        <SelectTrigger className="bg-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Reguler">Reguler</SelectItem>
                          <SelectItem value="KIPK">KIPK</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell className="text-center">
                      <Checkbox
                        checked={selectedRows.includes(mahasiswa.id)}
                        onCheckedChange={(checked) =>
                          handleCheckboxChange(mahasiswa.id, checked as boolean)
                        }
                      />
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        {filteredData.length > 0 && (
          <div className="flex items-center justify-between p-4 border-t">
            <div className="text-sm text-gray-600">
              Showing {startIndex + 1} to {Math.min(endIndex, filteredData.length)} of {filteredData.length} entries
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              
              {/* Page numbers */}
              <div className="flex items-center gap-1">
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum;
                  if (totalPages <= 5) {
                    pageNum = i + 1;
                  } else if (currentPage <= 3) {
                    pageNum = i + 1;
                  } else if (currentPage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i;
                  } else {
                    pageNum = currentPage - 2 + i;
                  }
                  
                  return (
                    <Button
                      key={pageNum}
                      variant={currentPage === pageNum ? "default" : "outline"}
                      size="sm"
                      onClick={() => setCurrentPage(pageNum)}
                      className={currentPage === pageNum ? "bg-blue-600 hover:bg-blue-700" : ""}
                    >
                      {pageNum}
                    </Button>
                  );
                })}
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Button Simpan */}
      <div className="flex justify-end">
        <Button
          onClick={handleSimpan}
          className="bg-blue-600 hover:bg-blue-700 px-8"
        >
          Simpan
        </Button>
      </div>
    </div>
  );
}
