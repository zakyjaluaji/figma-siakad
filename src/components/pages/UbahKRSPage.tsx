import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Search, Save, X, Plus, Trash2 } from "lucide-react";
import { Alert, AlertDescription } from "../ui/alert";

export function UbahKRSPage() {
  const [searchNIM, setSearchNIM] = useState("");
  const [selectedMahasiswa, setSelectedMahasiswa] = useState<any>(null);
  const [editMode, setEditMode] = useState(false);

  // Mock data mahasiswa
  const mahasiswaData = {
    nim: "21001001",
    nama: "Andi Pratama Putra",
    prodi: "S1 Seni Rupa Murni",
    semester: 7,
    ipk: 3.75,
    sksMax: 24,
  };

  // Mock data KRS
  const [krsData, setKrsData] = useState([
    {
      id: 1,
      kode: "SRM701",
      nama: "Proyek Seni Rupa",
      sks: 4,
      kelas: "A",
      jadwal: "Senin, 08:00-11:30",
      dosen: "Dr. Ahmad Wijaya, S.Sn., M.Sn.",
      status: "Disetujui",
    },
    {
      id: 2,
      kode: "SRM702",
      nama: "Estetika Seni Modern",
      sks: 3,
      kelas: "A",
      jadwal: "Rabu, 13:00-15:30",
      dosen: "Prof. Dr. Suryani, S.Sn., M.Sn.",
      status: "Disetujui",
    },
    {
      id: 3,
      kode: "SRM703",
      nama: "Kritik Seni",
      sks: 2,
      kelas: "B",
      jadwal: "Jumat, 10:00-11:30",
      dosen: "Dr. Bambang S., S.Sn., M.Sn.",
      status: "Disetujui",
    },
  ]);

  const handleSearch = () => {
    if (searchNIM === "21001001") {
      setSelectedMahasiswa(mahasiswaData);
    }
  };

  const handleDeleteMK = (id: number) => {
    setKrsData(krsData.filter((item) => item.id !== id));
  };

  const totalSKS = krsData.reduce((sum, item) => sum + item.sks, 0);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Disetujui":
        return <Badge className="bg-green-500 hover:bg-green-600">Disetujui</Badge>;
      case "Pending":
        return <Badge className="bg-yellow-500 hover:bg-yellow-600">Pending</Badge>;
      case "Ditolak":
        return <Badge className="bg-red-500 hover:bg-red-600">Ditolak</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-gray-900 mb-2">Ubah KRS Mahasiswa</h2>
        <p className="text-sm text-gray-600">
          Ubah atau update Kartu Rencana Studi mahasiswa
        </p>
      </div>

      {/* Search Mahasiswa */}
      <Card className="p-6">
        <h3 className="text-gray-800 mb-4">Cari Mahasiswa</h3>
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Masukkan NIM mahasiswa..."
              value={searchNIM}
              onChange={(e) => setSearchNIM(e.target.value)}
              className="pl-10"
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSearch();
              }}
            />
          </div>
          <Button onClick={handleSearch} className="bg-blue-600 hover:bg-blue-700">
            Cari
          </Button>
        </div>
      </Card>

      {/* Mahasiswa Info */}
      {selectedMahasiswa && (
        <>
          <Card className="p-6">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16">
                  <AvatarFallback className="bg-blue-100 text-blue-600 text-lg">
                    AP
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-gray-900 mb-1">{selectedMahasiswa.nama}</h3>
                  <div className="space-y-1">
                    <p className="text-sm text-gray-600">NIM: {selectedMahasiswa.nim}</p>
                    <p className="text-sm text-gray-600">Program Studi: {selectedMahasiswa.prodi}</p>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-600">Semester {selectedMahasiswa.semester}</div>
                <div className="text-sm text-gray-600">IPK: <span className="text-green-600">{selectedMahasiswa.ipk}</span></div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t">
              <div>
                <div className="text-sm text-gray-600 mb-1">Total SKS Diambil</div>
                <div className="text-blue-600">{totalSKS} SKS</div>
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-1">Maksimal SKS</div>
                <div className="text-gray-900">{selectedMahasiswa.sksMax} SKS</div>
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-1">Sisa SKS</div>
                <div className={totalSKS <= selectedMahasiswa.sksMax ? "text-green-600" : "text-red-600"}>
                  {selectedMahasiswa.sksMax - totalSKS} SKS
                </div>
              </div>
            </div>
          </Card>

          {/* Warning if SKS exceeds */}
          {totalSKS > selectedMahasiswa.sksMax && (
            <Alert className="border-red-200 bg-red-50">
              <AlertDescription className="text-red-800">
                Total SKS yang diambil melebihi batas maksimal! Harap hapus beberapa mata kuliah.
              </AlertDescription>
            </Alert>
          )}

          {/* KRS Table */}
          <Card>
            <div className="p-6 border-b flex items-center justify-between">
              <h3 className="text-gray-800">Kartu Rencana Studi (KRS)</h3>
              <div className="flex gap-2">
                {!editMode ? (
                  <Button 
                    onClick={() => setEditMode(true)}
                    className="gap-2 bg-blue-600 hover:bg-blue-700"
                  >
                    Ubah KRS
                  </Button>
                ) : (
                  <>
                    <Button 
                      onClick={() => setEditMode(false)}
                      variant="outline"
                      className="gap-2"
                    >
                      <X className="w-4 h-4" />
                      Batal
                    </Button>
                    <Button className="gap-2 bg-green-600 hover:bg-green-700">
                      <Save className="w-4 h-4" />
                      Simpan
                    </Button>
                  </>
                )}
              </div>
            </div>

            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">No</TableHead>
                    <TableHead>Kode MK</TableHead>
                    <TableHead>Nama Mata Kuliah</TableHead>
                    <TableHead className="text-center">SKS</TableHead>
                    <TableHead>Kelas</TableHead>
                    <TableHead>Jadwal</TableHead>
                    <TableHead>Dosen Pengampu</TableHead>
                    <TableHead>Status</TableHead>
                    {editMode && <TableHead className="text-center">Aksi</TableHead>}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {krsData.map((item, index) => (
                    <TableRow key={item.id}>
                      <TableCell>{index + 1}</TableCell>
                      <TableCell className="text-blue-600">{item.kode}</TableCell>
                      <TableCell>{item.nama}</TableCell>
                      <TableCell className="text-center">{item.sks}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{item.kelas}</Badge>
                      </TableCell>
                      <TableCell className="text-sm text-gray-600">{item.jadwal}</TableCell>
                      <TableCell className="text-sm">{item.dosen}</TableCell>
                      <TableCell>{getStatusBadge(item.status)}</TableCell>
                      {editMode && (
                        <TableCell>
                          <div className="flex items-center justify-center">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleDeleteMK(item.id)}
                              className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      )}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {editMode && (
              <div className="p-6 border-t bg-gray-50">
                <Button variant="outline" className="gap-2">
                  <Plus className="w-4 h-4" />
                  Tambah Mata Kuliah
                </Button>
              </div>
            )}

            {/* Summary */}
            <div className="p-6 border-t bg-blue-50">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-700">Total SKS</span>
                <span className="text-blue-600">{totalSKS} SKS</span>
              </div>
            </div>
          </Card>
        </>
      )}

      {!selectedMahasiswa && (
        <Card className="p-12 text-center">
          <div className="text-gray-400 mb-2">
            <Search className="w-12 h-12 mx-auto mb-3" />
          </div>
          <p className="text-gray-600">Masukkan NIM mahasiswa untuk melihat dan mengubah KRS</p>
        </Card>
      )}
    </div>
  );
}
