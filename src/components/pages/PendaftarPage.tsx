import { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Search } from "lucide-react";
import { EditPendaftarPage } from "./EditPendaftarPage";
import { BerkasPendaftarPage } from "./BerkasPendaftarPage";

export function PendaftarPage() {
  const [selectedProdi, setSelectedProdi] = useState("semua");
  const [selectedJalur, setSelectedJalur] = useState("mandiri");
  const [selectedTahun, setSelectedTahun] = useState("2025");
  const [searchQuery, setSearchQuery] = useState("");
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isBerkasModalOpen, setIsBerkasModalOpen] = useState(false);
  const [selectedPendaftar, setSelectedPendaftar] = useState<any>(null);

  // Mock data pendaftar (data fiktif untuk demo - 100 data)
  const namaDepan = ["Andi", "Budi", "Citra", "Dewi", "Eko", "Fitri", "Galih", "Hana", "Indra", "Joko", "Kartika", "Lina", "Maya", "Nina", "Omar", "Putri", "Qori", "Rudi", "Sari", "Tono"];
  const namaBelakang = ["Santoso", "Pratama", "Wulandari", "Kusuma", "Saputra", "Lestari", "Wijaya", "Utami", "Permana", "Rahayu"];
  const sekolahJenis = ["SMA Negeri", "SMA Swasta", "SMK Negeri", "SMK Swasta", "MA Negeri", "MA Swasta"];
  const kotaKabupaten = ["Surakarta", "Sukoharjo", "Karanganyar", "Sragen", "Boyolali", "Klaten", "Wonogiri", "Yogyakarta", "Magelang", "Semarang"];
  
  const generateDummyData = () => {
    const data = [];
    for (let i = 1; i <= 100; i++) {
      const namaD = namaDepan[Math.floor(Math.random() * namaDepan.length)];
      const namaB = namaBelakang[Math.floor(Math.random() * namaBelakang.length)];
      const sekolahJ = sekolahJenis[Math.floor(Math.random() * sekolahJenis.length)];
      const nomorSekolah = Math.floor(Math.random() * 10) + 1;
      const kota = kotaKabupaten[Math.floor(Math.random() * kotaKabupaten.length)];
      const jenisWilayah = Math.random() > 0.5 ? "Kota" : "Kab.";
      
      data.push({
        id: i,
        nama: `${namaD} ${namaB}`,
        noPendaftaran: `202510${String(i).padStart(2, '0')}`,
        sekolah: `${sekolahJ} ${nomorSekolah} ${kota}`,
        kotaKabupaten: `${jenisWilayah} ${kota}`
      });
    }
    return data;
  };

  const allPendaftarData = generateDummyData();

  // Filter data - mencari di semua field sekaligus
  const filteredData = allPendaftarData.filter((item) => {
    if (!searchQuery) return true;
    
    const query = searchQuery.toLowerCase();
    
    return (
      item.nama.toLowerCase().includes(query) ||
      item.noPendaftaran.toLowerCase().includes(query) ||
      item.sekolah.toLowerCase().includes(query) ||
      item.kotaKabupaten.toLowerCase().includes(query)
    );
  });

  // Pagination
  const totalData = filteredData.length;
  const totalPages = Math.ceil(totalData / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const pendaftarData = filteredData.slice(startIndex, endIndex);

  // Reset to page 1 when search or rows per page changes
  const handleRowsPerPageChange = (value: string) => {
    setRowsPerPage(Number(value));
    setCurrentPage(1);
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-gray-700">PENDAFTAR ONLINE</h2>
      </div>

      {/* Filter Section */}
      <div className="flex items-center gap-3 flex-wrap">
        <Select value={selectedProdi} onValueChange={setSelectedProdi}>
          <SelectTrigger className="w-[200px] bg-white">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="semua">Semua Prodi</SelectItem>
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

        <Select value={selectedJalur} onValueChange={setSelectedJalur}>
          <SelectTrigger className="w-[200px] bg-white">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="mandiri">Jalur Mandiri</SelectItem>
            <SelectItem value="snbp">Jalur SNBP</SelectItem>
            <SelectItem value="snbt">Jalur SNBT</SelectItem>
            <SelectItem value="prestasi">Jalur Prestasi</SelectItem>
          </SelectContent>
        </Select>

        <Select value={selectedTahun} onValueChange={setSelectedTahun}>
          <SelectTrigger className="w-[120px] bg-white">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="2025">2025</SelectItem>
            <SelectItem value="2024">2024</SelectItem>
            <SelectItem value="2023">2023</SelectItem>
            <SelectItem value="2022">2022</SelectItem>
          </SelectContent>
        </Select>

        <Button className="bg-blue-600 hover:bg-blue-700 px-8">
          Tampilkan
        </Button>
      </div>

      {/* Search Filter */}
      <div className="flex items-center gap-3">
        <div className="flex-1 max-w-md relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Cari berdasarkan nama, nomor pendaftaran, sekolah, atau kabupaten/kota..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            className="pl-10"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50">
              <TableHead className="w-16 text-gray-700">No</TableHead>
              <TableHead className="text-gray-700">Nama</TableHead>
              <TableHead className="text-gray-700">Nomor Pendaftaran</TableHead>
              <TableHead className="text-gray-700">Sekolah</TableHead>
              <TableHead className="text-gray-700">Kota Kabupaten</TableHead>
              <TableHead className="text-gray-700 text-center">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pendaftarData.length > 0 ? (
              pendaftarData.map((pendaftar, index) => (
                <TableRow key={pendaftar.id} className="hover:bg-gray-50">
                  <TableCell className="text-gray-600">{startIndex + index + 1}</TableCell>
                  <TableCell className="text-gray-900">{pendaftar.nama}</TableCell>
                  <TableCell className="text-gray-600">{pendaftar.noPendaftaran}</TableCell>
                  <TableCell className="text-gray-600">{pendaftar.sekolah}</TableCell>
                  <TableCell className="text-gray-600">{pendaftar.kotaKabupaten}</TableCell>
                  <TableCell>
                    <div className="flex items-center justify-center gap-2">
                      <Button 
                        size="sm" 
                        className="bg-blue-600 hover:bg-blue-700 h-8 px-4"
                        onClick={() => {
                          setSelectedPendaftar(pendaftar);
                          setIsEditModalOpen(true);
                        }}
                      >
                        Ubah
                      </Button>
                      <Button 
                        size="sm" 
                        className="bg-blue-600 hover:bg-blue-700 h-8 px-4"
                        onClick={() => {
                          setSelectedPendaftar(pendaftar);
                          setIsBerkasModalOpen(true);
                        }}
                      >
                        Berkas
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                  Tidak ada data yang ditemukan
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        {/* Pagination Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t bg-gray-50">
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600">Showing</span>
            <Select value={rowsPerPage.toString()} onValueChange={handleRowsPerPageChange}>
              <SelectTrigger className="w-20 h-9">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="5">5</SelectItem>
                <SelectItem value="10">10</SelectItem>
                <SelectItem value="50">50</SelectItem>
              </SelectContent>
            </Select>
            <span className="text-sm text-gray-600">
              rows of {totalData}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">
              {totalData > 0 ? `${startIndex + 1}-${Math.min(endIndex, totalData)} of ${totalData}` : '0 of 0'}
            </span>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handlePrevPage}
                disabled={currentPage === 1}
              >
                Previous
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={handleNextPage}
                disabled={currentPage === totalPages || totalData === 0}
              >
                Next
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      <EditPendaftarPage
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedPendaftar(null);
        }}
        pendaftar={selectedPendaftar}
      />

      {/* Berkas Modal */}
      <BerkasPendaftarPage
        isOpen={isBerkasModalOpen}
        onClose={() => {
          setIsBerkasModalOpen(false);
          setSelectedPendaftar(null);
        }}
        pendaftar={selectedPendaftar}
      />
    </div>
  );
}
