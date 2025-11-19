import { useState, useMemo } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { toast } from "sonner@2.0.3";
import { ChevronLeft, ChevronRight, Search, Users, UserCheck, UserX, UserMinus, UserCog } from "lucide-react";
import { useFilter } from "../FilterContext";
import { FilterWarning } from "../FilterWarning";
import { getProdiName, allProdiList } from "../utils/prodiMapping";

interface Mahasiswa {
  id: number;
  nim: string;
  nama: string;
  statusAkademik: string;
  prodi: string;
  angkatan: string;
}

// Generate data dummy mahasiswa
const generateDummyData = (): Mahasiswa[] => {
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

  const prodiList = allProdiList;

  const angkatanList = ["2020", "2021", "2022", "2023", "2024"];
  const statusList = ["Aktif", "Cuti", "Non Aktif", "Keluar", "DO"];

  const data: Mahasiswa[] = [];
  let idCounter = 1;

  // Generate 600 mahasiswa
  for (let i = 0; i < 600; i++) {
    const namaD = namaDepan[Math.floor(Math.random() * namaDepan.length)];
    const namaB = namaBelakang[Math.floor(Math.random() * namaBelakang.length)];
    const nama = `${namaD} ${namaB}`;

    const angkatan = angkatanList[Math.floor(Math.random() * angkatanList.length)];
    const prodi = prodiList[Math.floor(Math.random() * prodiList.length)];

    // NIM format: [tahun][kode prodi][nomor urut]
    const prodiCode = String(Math.floor(Math.random() * 15) + 1).padStart(2, "0");
    const nomorUrut = String(Math.floor(Math.random() * 999) + 1).padStart(3, "0");
    const nim = `${angkatan.slice(2)}${prodiCode}${nomorUrut}`;

    // Status akademik weighted: mayoritas Aktif (70%), sedikit Cuti (15%), Non Aktif (8%), Keluar (5%), DO (2%)
    let status;
    const randomStatus = Math.random();
    if (randomStatus < 0.70) status = "Aktif";
    else if (randomStatus < 0.85) status = "Cuti";
    else if (randomStatus < 0.93) status = "Non Aktif";
    else if (randomStatus < 0.98) status = "Keluar";
    else status = "DO";

    data.push({
      id: idCounter++,
      nim,
      nama,
      statusAkademik: status,
      prodi,
      angkatan,
    });
  }

  return data.sort((a, b) => a.nama.localeCompare(b.nama));
};

export function StatusMahasiswaPage() {
  const { selectedProdi, selectedTahun } = useFilter();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [modifiedRows, setModifiedRows] = useState<number[]>([]);

  const [allData] = useState<Mahasiswa[]>(generateDummyData());
  const [dataMahasiswa, setDataMahasiswa] = useState<Mahasiswa[]>(allData);

  // Filter data by prodi
  const filteredByProdi = useMemo(() => {
    const prodiName = getProdiName(selectedProdi);
    return dataMahasiswa.filter((item) => item.prodi === prodiName);
  }, [dataMahasiswa, selectedProdi]);

  // Calculate statistics
  const stats = useMemo(() => {
    return {
      aktif: filteredByProdi.filter((m) => m.statusAkademik === "Aktif").length,
      cuti: filteredByProdi.filter((m) => m.statusAkademik === "Cuti").length,
      nonAktif: filteredByProdi.filter((m) => m.statusAkademik === "Non Aktif").length,
      keluar: filteredByProdi.filter((m) => m.statusAkademik === "Keluar").length,
      do: filteredByProdi.filter((m) => m.statusAkademik === "DO").length,
    };
  }, [filteredByProdi]);

  // Filter data
  const filteredData = useMemo(() => {
    return filteredByProdi.filter((item) => {
      const matchSearch =
        searchQuery === "" ||
        item.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.nim.toLowerCase().includes(searchQuery.toLowerCase());

      const matchStatus =
        filterStatus === "all" || item.statusAkademik === filterStatus;

      return matchSearch && matchStatus;
    });
  }, [filteredByProdi, searchQuery, filterStatus]);

  // Pagination
  const totalPages = Math.ceil(filteredData.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const currentData = filteredData.slice(startIndex, endIndex);

  // Handle status change
  const handleStatusChange = (id: number, newStatus: string) => {
    setDataMahasiswa((prev) =>
      prev.map((mhs) =>
        mhs.id === id ? { ...mhs, statusAkademik: newStatus } : mhs
      )
    );
    if (!modifiedRows.includes(id)) {
      setModifiedRows((prev) => [...prev, id]);
    }
  };

  // Handle save
  const handleSimpan = () => {
    if (modifiedRows.length === 0) {
      toast.error("Tidak ada perubahan untuk disimpan");
      return;
    }

    toast.success(`Berhasil menyimpan perubahan status ${modifiedRows.length} mahasiswa`);
    setModifiedRows([]);
  };

  // Get status badge color
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Aktif":
        return "bg-green-100 text-green-700 border-green-200";
      case "Cuti":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "Non Aktif":
        return "bg-gray-100 text-gray-700 border-gray-200";
      case "Keluar":
        return "bg-orange-100 text-orange-700 border-orange-200";
      case "DO":
        return "bg-red-100 text-red-700 border-red-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  // Check if filters are selected - MUST be after all hooks
  if (!selectedProdi || !selectedTahun) {
    return <FilterWarning />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b pb-4">
        <h2 className="text-gray-700 mb-2">Status Mahasiswa</h2>
        <p className="text-sm text-gray-600">
          Kelola dan monitoring status akademik mahasiswa
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-600 mb-1">Aktif</div>
              <div className="text-green-600">{stats.aktif}</div>
            </div>
            <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
              <UserCheck className="w-5 h-5 text-green-600" />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-600 mb-1">Cuti</div>
              <div className="text-yellow-600">{stats.cuti}</div>
            </div>
            <div className="w-10 h-10 rounded-lg bg-yellow-100 flex items-center justify-center">
              <UserCog className="w-5 h-5 text-yellow-600" />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-600 mb-1">Non Aktif</div>
              <div className="text-gray-600">{stats.nonAktif}</div>
            </div>
            <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
              <UserMinus className="w-5 h-5 text-gray-600" />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-600 mb-1">Keluar</div>
              <div className="text-orange-600">{stats.keluar}</div>
            </div>
            <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
              <UserX className="w-5 h-5 text-orange-600" />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-600 mb-1">DO</div>
              <div className="text-red-600">{stats.do}</div>
            </div>
            <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
              <Users className="w-5 h-5 text-red-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Filter Section */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex-1 relative min-w-[250px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Cari nama atau NIM..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            className="pl-10"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm">Status :</span>
          <Select
            value={filterStatus}
            onValueChange={(value) => {
              setFilterStatus(value);
              setCurrentPage(1);
            }}
          >
            <SelectTrigger className="w-[150px] bg-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Status</SelectItem>
              <SelectItem value="Aktif">Aktif</SelectItem>
              <SelectItem value="Cuti">Cuti</SelectItem>
              <SelectItem value="Non Aktif">Non Aktif</SelectItem>
              <SelectItem value="Keluar">Keluar</SelectItem>
              <SelectItem value="DO">DO</SelectItem>
            </SelectContent>
          </Select>
        </div>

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
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-100">
                <TableHead className="w-12 text-center">No</TableHead>
                <TableHead className="w-32">NIM</TableHead>
                <TableHead className="min-w-[250px]">Nama Mahasiswa</TableHead>
                <TableHead className="w-64">Status Akademik</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {currentData.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-8 text-gray-500">
                    Tidak ada data mahasiswa
                  </TableCell>
                </TableRow>
              ) : (
                currentData.map((mahasiswa, index) => (
                  <TableRow 
                    key={mahasiswa.id}
                    className={modifiedRows.includes(mahasiswa.id) ? "bg-blue-50" : ""}
                  >
                    <TableCell className="text-center">{startIndex + index + 1}</TableCell>
                    <TableCell className="text-blue-600">{mahasiswa.nim}</TableCell>
                    <TableCell>
                      <div>
                        <div>{mahasiswa.nama}</div>
                        <div className="text-xs text-gray-500">
                          {mahasiswa.prodi} - Angkatan {mahasiswa.angkatan}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Select
                        value={mahasiswa.statusAkademik}
                        onValueChange={(value) =>
                          handleStatusChange(mahasiswa.id, value)
                        }
                      >
                        <SelectTrigger className={`w-[180px] border ${getStatusColor(mahasiswa.statusAkademik)}`}>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Aktif">Aktif</SelectItem>
                          <SelectItem value="Cuti">Cuti</SelectItem>
                          <SelectItem value="Non Aktif">Non Aktif</SelectItem>
                          <SelectItem value="Keluar">Keluar</SelectItem>
                          <SelectItem value="DO">DO</SelectItem>
                        </SelectContent>
                      </Select>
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
              Showing {startIndex + 1} to {Math.min(endIndex, filteredData.length)} of{" "}
              {filteredData.length} entries
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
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
                      className={
                        currentPage === pageNum ? "bg-blue-600 hover:bg-blue-700" : ""
                      }
                    >
                      {pageNum}
                    </Button>
                  );
                })}
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                }
                disabled={currentPage === totalPages}
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Save Button */}
      <div className="flex justify-between items-center">
        {modifiedRows.length > 0 && (
          <div className="text-sm text-blue-600">
            {modifiedRows.length} mahasiswa dengan perubahan status
          </div>
        )}
        <div className={modifiedRows.length === 0 ? "w-full flex justify-end" : ""}>
          <Button
            onClick={handleSimpan}
            className="bg-blue-600 hover:bg-blue-700 px-8"
            disabled={modifiedRows.length === 0}
          >
            Simpan Perubahan
          </Button>
        </div>
      </div>
    </div>
  );
}
