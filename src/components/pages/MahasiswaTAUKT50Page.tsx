import { useState, useMemo } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Plus } from "lucide-react";
import { useFilter } from "../FilterContext";
import { FilterWarning } from "../FilterWarning";
import { toast } from "sonner@2.0.3";

interface MahasiswaTA {
  id: number;
  nim: string;
  nama: string;
  user: string;
}

export function MahasiswaTAUKT50Page() {
  const { selectedProdi, selectedTahun } = useFilter();
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Mock data mahasiswa TA dengan UKT 50% - 50 data
  const [mahasiswaData] = useState<MahasiswaTA[]>([
    { id: 1, nim: "988992882", nama: "-", user: "super admin" },
    { id: 2, nim: "191505007", nama: "Fajar", user: "pustika" },
    { id: 3, nim: "191505004", nama: "Nur Sakinah", user: "pustika" },
    { id: 4, nim: "191481083", nama: "Noor Isnaen Yudar Virgansa Putra", user: "pustika" },
    { id: 5, nim: "18151147", nama: "Muhammad Fathi Fadhli Fauzi Rizal", user: "pustika" },
    { id: 6, nim: "201511006", nama: "Arki Wahyudi", user: "pustika" },
    { id: 7, nim: "18112151", nama: "Caesar Edgar Chaestro", user: "-" },
    { id: 8, nim: "18112166", nama: "Rio Notonegoro", user: "-" },
    { id: 9, nim: "191471047", nama: "Moh.Baihaqi Al Farisi", user: "-" },
    { id: 10, nim: "191111077", nama: "Aziz Faizal Utama", user: "-" },
    { id: 11, nim: "191481092", nama: "Dimas Arya Wijaya", user: "admin_fsp" },
    { id: 12, nim: "191505015", nama: "Sinta Dewi Lestari", user: "admin_fsp" },
    { id: 13, nim: "201511023", nama: "Reza Muhammad Pratama", user: "admin_fsp" },
    { id: 14, nim: "18151152", nama: "Anisa Putri Ramadhani", user: "admin_fsrd" },
    { id: 15, nim: "18112175", nama: "Budi Santoso Wijaya", user: "admin_fsrd" },
    { id: 16, nim: "191471055", nama: "Fitria Rahmawati", user: "admin_fsmr" },
    { id: 17, nim: "191111085", nama: "Eko Prasetyo Nugroho", user: "admin_fsmr" },
    { id: 18, nim: "191481101", nama: "Dewi Kusuma Wardani", user: "pustika" },
    { id: 19, nim: "191505022", nama: "Agung Setiawan", user: "pustika" },
    { id: 20, nim: "201511031", nama: "Maya Sari Indah", user: "pustika" },
    { id: 21, nim: "18151168", nama: "Hendro Purnomo", user: "-" },
    { id: 22, nim: "18112183", nama: "Sri Wahyuni", user: "-" },
    { id: 23, nim: "191471063", nama: "Bambang Suryanto", user: "admin_fsp" },
    { id: 24, nim: "191111093", nama: "Lina Marlina", user: "admin_fsp" },
    { id: 25, nim: "191481119", nama: "Wahyu Hidayat", user: "admin_fsrd" },
    { id: 26, nim: "191505030", nama: "Retno Wulandari", user: "admin_fsrd" },
    { id: 27, nim: "201511049", nama: "Andi Wijaya Kusuma", user: "admin_fsmr" },
    { id: 28, nim: "18151176", nama: "Dian Puspitasari", user: "admin_fsmr" },
    { id: 29, nim: "18112191", nama: "Hadi Prasetyo", user: "pustika" },
    { id: 30, nim: "191471071", nama: "Nur Hidayah", user: "pustika" },
    { id: 31, nim: "191111108", nama: "Taufik Rahman", user: "pustika" },
    { id: 32, nim: "191481127", nama: "Yuni Astuti", user: "-" },
    { id: 33, nim: "191505048", nama: "Rizal Fauzi", user: "-" },
    { id: 34, nim: "201511057", nama: "Sari Rahayu", user: "admin_fsp" },
    { id: 35, nim: "18151184", nama: "Bayu Aditya", user: "admin_fsp" },
    { id: 36, nim: "18112207", nama: "Vina Anggraini", user: "admin_fsrd" },
    { id: 37, nim: "191471089", nama: "Galih Pratama", user: "admin_fsrd" },
    { id: 38, nim: "191111116", nama: "Indah Permatasari", user: "admin_fsmr" },
    { id: 39, nim: "191481135", nama: "Joko Susanto", user: "admin_fsmr" },
    { id: 40, nim: "191505056", nama: "Kartika Sari", user: "pustika" },
    { id: 41, nim: "201511065", nama: "Lukman Hakim", user: "pustika" },
    { id: 42, nim: "18151192", nama: "Mira Kusuma", user: "pustika" },
    { id: 43, nim: "18112215", nama: "Nanda Pratama", user: "-" },
    { id: 44, nim: "191471097", nama: "Omar Firdaus", user: "-" },
    { id: 45, nim: "191111124", nama: "Putri Ayu Lestari", user: "admin_fsp" },
    { id: 46, nim: "191481143", nama: "Qori'atul Hasanah", user: "admin_fsp" },
    { id: 47, nim: "191505064", nama: "Rian Setiawan", user: "admin_fsrd" },
    { id: 48, nim: "201511073", nama: "Sinta Maharani", user: "admin_fsrd" },
    { id: 49, nim: "18151208", nama: "Tono Sugiarto", user: "admin_fsmr" },
    { id: 50, nim: "18112223", nama: "Umi Kalsum", user: "admin_fsmr" },
  ]);

  const handleTambah = () => {
    toast.info("Fitur tambah mahasiswa TA dan UKT 50%");
  };

  const handleHapus = (nama: string, nim: string) => {
    toast.success(`Mahasiswa ${nama} (${nim}) berhasil dihapus`);
  };

  // Pagination logic
  const totalData = mahasiswaData.length;
  const totalPages = Math.ceil(totalData / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = Math.min(startIndex + rowsPerPage, totalData);
  
  const paginatedData = useMemo(() => {
    return mahasiswaData.slice(startIndex, endIndex);
  }, [mahasiswaData, startIndex, endIndex]);

  // Reset to page 1 when rows per page changes
  const handleRowsPerPageChange = (value: string) => {
    setRowsPerPage(Number(value));
    setCurrentPage(1);
  };

  // Check if filters are selected
  if (!selectedProdi || !selectedTahun) {
    return <FilterWarning />;
  }

  return (
    <div className="space-y-6">
      {/* Header with Tambah Button */}
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-gray-900 mb-2">Mahasiswa TA dan UKT 50%</h2>
          <p className="text-sm text-gray-600">
            Daftar mahasiswa yang sedang Tugas Akhir dan mendapat UKT 50%
          </p>
        </div>
        <Button 
          onClick={handleTambah}
          className="gap-2 bg-blue-600 hover:bg-blue-700"
        >
          <Plus className="w-4 h-4" />
          Tambah
        </Button>
      </div>

      {/* Table */}
      <Card>
        {/* Show Rows Filter */}
        <div className="p-4 border-b flex items-center gap-2">
          <span className="text-sm text-gray-600">Show</span>
          <Select value={rowsPerPage.toString()} onValueChange={handleRowsPerPageChange}>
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
          <span className="text-sm text-gray-600">rows</span>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-16">No</TableHead>
                <TableHead className="w-40">NIM</TableHead>
                <TableHead>Nama</TableHead>
                <TableHead className="w-40">User</TableHead>
                <TableHead className="w-24 text-center">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedData.map((mahasiswa, index) => (
                <TableRow key={mahasiswa.id}>
                  <TableCell>{startIndex + index + 1}</TableCell>
                  <TableCell>{mahasiswa.nim}</TableCell>
                  <TableCell>{mahasiswa.nama}</TableCell>
                  <TableCell>{mahasiswa.user}</TableCell>
                  <TableCell>
                    <div className="flex items-center justify-center">
                      <Button
                        size="sm"
                        onClick={() => handleHapus(mahasiswa.nama, mahasiswa.nim)}
                        className="bg-red-500 hover:bg-red-600 text-white h-8 px-4"
                      >
                        Hapus
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-4 border-t">
          <p className="text-sm text-gray-600">
            Menampilkan {startIndex + 1} - {endIndex} dari {totalData} data
          </p>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
            >
              Sebelumnya
            </Button>
            
            {/* Page Numbers */}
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
            
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
            >
              Selanjutnya
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
