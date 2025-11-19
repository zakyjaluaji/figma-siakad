import { useState, useMemo } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Badge } from "../ui/badge";
import { Search } from "lucide-react";
import { useFilter } from "../FilterContext";
import { FilterWarning } from "../FilterWarning";
import { getProdiName } from "../utils/prodiMapping";
import { allMahasiswaData } from "../data/mahasiswaData";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../ui/dialog";
import { Label } from "../ui/label";
import { DialogDescription } from "../ui/dialog";

export function DataMahasiswaPage() {
  const { selectedProdi, selectedTahun } = useFilter();
  const [searchQuery, setSearchQuery] = useState("");
  const [showRows, setShowRows] = useState("10");
  const [currentPage, setCurrentPage] = useState(1);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedMahasiswa, setSelectedMahasiswa] = useState<any>(null);
  const [editFormData, setEditFormData] = useState({
    nim: "",
    nama: "",
    prodi: "",
    tahunMasuk: "",
    statusMahasiswa: "",
    pembimbingAkademik: "",
    statusMasuk: "",
    jenisKelamin: "",
    tempatLahir: "",
    tanggalLahir: "",
    bekerja: "",
    alamat: "",
    noKTP: "",
    noTelp: "",
    agama: "",
    statusKawin: "",
    warganegara: "",
    email: "",
    ijazahSLTA: "",
    lulusSLTA: "",
    namaSLTA: "",
    alamatSLTA: "",
    namaPT: "",
    lulusPT: "",
    namaIbu: "",
    pekerjaanIbu: "",
    pendidikanIbu: "",
    penghasilanIbu: "",
    namaAyah: "",
    pekerjaanAyah: "",
    pendidikanAyah: "",
    penghasilanAyah: "",
    foto: null as File | null,
  });

  // Filter mahasiswa by selected prodi
  const mahasiswaData = useMemo(() => {
    if (!selectedProdi) return [];
    const prodiName = getProdiName(selectedProdi);
    return allMahasiswaData.filter((m) => m.prodi === prodiName);
  }, [selectedProdi]);

  // Apply search filter
  const filteredData = useMemo(() => {
    return mahasiswaData.filter((mhs) =>
      Object.values(mhs).some((value) =>
        String(value).toLowerCase().includes(searchQuery.toLowerCase())
      )
    );
  }, [mahasiswaData, searchQuery]);

  // Pagination
  const rowsPerPage = parseInt(showRows);
  const totalPages = Math.ceil(filteredData.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const currentData = filteredData.slice(startIndex, endIndex);

  // Check if filters are selected - AFTER all hooks
  if (!selectedProdi || !selectedTahun) {
    return <FilterWarning />;
  }

  const prodiName = getProdiName(selectedProdi);

  const handleEdit = (mhs: any) => {
    setSelectedMahasiswa(mhs);
    setEditFormData({
      nim: mhs.nim,
      nama: mhs.nama,
      prodi: mhs.prodi,
      tahunMasuk: mhs.tahunMasuk,
      statusMahasiswa: mhs.statusMahasiswa,
      pembimbingAkademik: mhs.dosenPA,
      statusMasuk: "Peserta Didik Baru",
      jenisKelamin: mhs.jk === "L" ? "Laki-Laki" : "Perempuan",
      tempatLahir: mhs.tempatLahir,
      tanggalLahir: mhs.tglLahir,
      bekerja: "Tidak Bekerja",
      alamat: mhs.alamat,
      noKTP: mhs.noKTP,
      noTelp: mhs.noTelp,
      agama: mhs.agama,
      statusKawin: mhs.statusKawin,
      warganegara: mhs.warganegara,
      email: mhs.email,
      ijazahSLTA: "Pilih Ijazah",
      lulusSLTA: "2021",
      namaSLTA: "MAN 2 BANYUWANGI",
      alamatSLTA: "",
      namaPT: "",
      lulusPT: "",
      namaIbu: "SUYATUN",
      pekerjaanIbu: "Pilih Pekerjaan",
      pendidikanIbu: "SD / sederajat",
      penghasilanIbu: "Pilih Penghasilan",
      namaAyah: "MOH YASIN",
      pekerjaanAyah: "BUMN",
      pendidikanAyah: "SMP / sederajat",
      penghasilanAyah: "Pilih Penghasilan",
      foto: null,
    });
    setShowEditModal(true);
  };

  const handleSaveEdit = () => {
    // Handle save logic here
    console.log("Saving mahasiswa data:", editFormData);
    setShowEditModal(false);
  };

  const handleFotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setEditFormData({ ...editFormData, foto: e.target.files[0] });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-gray-900 mb-2">Data Mahasiswa Prodi {prodiName}</h1>
        <p className="text-gray-600">
          Kelola data mahasiswa program studi {prodiName}
        </p>
      </div>

      {/* Main Card */}
      <Card className="p-6">
        {/* Controls */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Show</span>
            <Select value={showRows} onValueChange={setShowRows}>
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
            <div className="relative">
              <Input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-64 pl-10"
                placeholder="Cari mahasiswa..."
              />
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="border rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead className="w-12">No</TableHead>
                <TableHead>NIM</TableHead>
                <TableHead>Nama Mahasiswa</TableHead>
                <TableHead className="w-12">JK</TableHead>
                <TableHead>Tempat Lahir</TableHead>
                <TableHead>Tgl Lahir</TableHead>
                <TableHead>Alamat</TableHead>
                <TableHead>Nama Dosen PA</TableHead>
                <TableHead className="w-20">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {currentData.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={9} className="text-center py-8 text-gray-500">
                    Tidak ada data mahasiswa
                  </TableCell>
                </TableRow>
              ) : (
                currentData.map((mhs, index) => (
                  <TableRow key={mhs.id}>
                    <TableCell>{startIndex + index + 1}</TableCell>
                    <TableCell className="text-gray-900">{mhs.nim}</TableCell>
                    <TableCell className="text-gray-900">{mhs.nama}</TableCell>
                    <TableCell className="text-center">{mhs.jk}</TableCell>
                    <TableCell className="text-gray-600">{mhs.tempatLahir}</TableCell>
                    <TableCell className="text-gray-600">{mhs.tglLahir}</TableCell>
                    <TableCell className="text-gray-600 max-w-xs truncate">
                      {mhs.alamat}
                    </TableCell>
                    <TableCell className="text-gray-600">{mhs.dosenPA}</TableCell>
                    <TableCell>
                      <Button
                        onClick={() => handleEdit(mhs)}
                        size="sm"
                        className="bg-teal-500 hover:bg-teal-600"
                      >
                        Ubah
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between mt-4">
          <p className="text-sm text-gray-600">
            Showing {startIndex + 1} to {Math.min(endIndex, filteredData.length)} of{" "}
            {filteredData.length} entries
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
            >
              Previous
            </Button>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const pageNum = i + 1;
              return (
                <Button
                  key={pageNum}
                  variant={currentPage === pageNum ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCurrentPage(pageNum)}
                  className={
                    currentPage === pageNum ? "bg-blue-500 hover:bg-blue-600" : ""
                  }
                >
                  {pageNum}
                </Button>
              );
            })}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
            >
              Next
            </Button>
          </div>
        </div>
      </Card>

      {/* Edit Modal */}
      <Dialog open={showEditModal} onOpenChange={setShowEditModal}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Data Mahasiswa</DialogTitle>
            <DialogDescription>
              Ubah data mahasiswa dan klik simpan untuk menyimpan perubahan.
            </DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-2 gap-4 py-4">
            {/* Kolom Kiri */}
            <div className="space-y-4">
              <div>
                <Label htmlFor="nim">NIM</Label>
                <Input
                  id="nim"
                  value={editFormData.nim}
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, nim: e.target.value })
                  }
                  className="bg-gray-50"
                  readOnly
                />
              </div>

              <div>
                <Label htmlFor="prodi">Prodi</Label>
                <Select
                  value={editFormData.prodi}
                  onValueChange={(value) =>
                    setEditFormData({ ...editFormData, prodi: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Seni Karawitan">S1 - Seni Karawitan</SelectItem>
                    <SelectItem value="Seni Tari">S1 - Seni Tari</SelectItem>
                    <SelectItem value="Seni Pedalangan">S1 - Seni Pedalangan</SelectItem>
                    <SelectItem value="Etnomusikologi">S1 - Etnomusikologi</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="pembimbingAkademik">Pembimbing Akademik</Label>
                <Select
                  value={editFormData.pembimbingAkademik}
                  onValueChange={(value) =>
                    setEditFormData({ ...editFormData, pembimbingAkademik: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Reizki Habibullah">Reizki Habibullah</SelectItem>
                    <SelectItem value="Dr. Aris Setiawan, S.Sn., M.Sn">
                      Dr. Aris Setiawan, S.Sn., M.Sn
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="statusMasuk">Status Masuk</Label>
                <Select
                  value={editFormData.statusMasuk}
                  onValueChange={(value) =>
                    setEditFormData({ ...editFormData, statusMasuk: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Peserta Didik Baru">Peserta Didik Baru</SelectItem>
                    <SelectItem value="Transfer">Transfer</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="jenisKelamin">Jenis Kelamin</Label>
                <Select
                  value={editFormData.jenisKelamin}
                  onValueChange={(value) =>
                    setEditFormData({ ...editFormData, jenisKelamin: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Laki-Laki">Laki-Laki</SelectItem>
                    <SelectItem value="Perempuan">Perempuan</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="tempatLahir">Tempat Lahir</Label>
                <Input
                  id="tempatLahir"
                  value={editFormData.tempatLahir}
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, tempatLahir: e.target.value })
                  }
                />
              </div>

              <div>
                <Label htmlFor="bekerja">Bekerja</Label>
                <Select
                  value={editFormData.bekerja}
                  onValueChange={(value) =>
                    setEditFormData({ ...editFormData, bekerja: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Tidak Bekerja">Tidak Bekerja</SelectItem>
                    <SelectItem value="Bekerja">Bekerja</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="alamat">Alamat</Label>
                <Input
                  id="alamat"
                  value={editFormData.alamat}
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, alamat: e.target.value })
                  }
                />
              </div>

              <div>
                <Label htmlFor="noKTP">Nomor KTP</Label>
                <Input
                  id="noKTP"
                  value={editFormData.noKTP}
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, noKTP: e.target.value })
                  }
                />
              </div>

              <div>
                <Label htmlFor="noTelp">Nomor Telp / HP</Label>
                <Input
                  id="noTelp"
                  value={editFormData.noTelp}
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, noTelp: e.target.value })
                  }
                />
              </div>

              <div>
                <Label htmlFor="ijazahSLTA">Ijazah SLTA</Label>
                <Select
                  value={editFormData.ijazahSLTA}
                  onValueChange={(value) =>
                    setEditFormData({ ...editFormData, ijazahSLTA: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Pilih Ijazah">Pilih Ijazah</SelectItem>
                    <SelectItem value="SMA">SMA</SelectItem>
                    <SelectItem value="SMK">SMK</SelectItem>
                    <SelectItem value="MA">MA</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="namaSLTA">Nama SLTA</Label>
                <Input
                  id="namaSLTA"
                  value={editFormData.namaSLTA}
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, namaSLTA: e.target.value })
                  }
                />
              </div>

              <div>
                <Label htmlFor="namaPT">Nama PT</Label>
                <Input
                  id="namaPT"
                  value={editFormData.namaPT}
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, namaPT: e.target.value })
                  }
                />
              </div>

              <div>
                <Label htmlFor="namaIbu">Nama Ibu</Label>
                <Input
                  id="namaIbu"
                  value={editFormData.namaIbu}
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, namaIbu: e.target.value })
                  }
                />
              </div>

              <div>
                <Label htmlFor="pekerjaanIbu">Pekerjaan Ibu</Label>
                <Select
                  value={editFormData.pekerjaanIbu}
                  onValueChange={(value) =>
                    setEditFormData({ ...editFormData, pekerjaanIbu: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Pilih Pekerjaan">Pilih Pekerjaan</SelectItem>
                    <SelectItem value="PNS">PNS</SelectItem>
                    <SelectItem value="Swasta">Swasta</SelectItem>
                    <SelectItem value="Wiraswasta">Wiraswasta</SelectItem>
                    <SelectItem value="IRT">Ibu Rumah Tangga</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="pendidikanIbu">Pendidikan Ibu</Label>
                <Select
                  value={editFormData.pendidikanIbu}
                  onValueChange={(value) =>
                    setEditFormData({ ...editFormData, pendidikanIbu: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="SD / sederajat">SD / sederajat</SelectItem>
                    <SelectItem value="SMP / sederajat">SMP / sederajat</SelectItem>
                    <SelectItem value="SMA / sederajat">SMA / sederajat</SelectItem>
                    <SelectItem value="D3">D3</SelectItem>
                    <SelectItem value="S1">S1</SelectItem>
                    <SelectItem value="S2">S2</SelectItem>
                    <SelectItem value="S3">S3</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="penghasilanIbu">Penghasilan Ibu</Label>
                <Select
                  value={editFormData.penghasilanIbu}
                  onValueChange={(value) =>
                    setEditFormData({ ...editFormData, penghasilanIbu: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Pilih Penghasilan">Pilih Penghasilan</SelectItem>
                    <SelectItem value="kurang-1jt">Kurang dari 1 Juta</SelectItem>
                    <SelectItem value="1-3jt">1-3 Juta</SelectItem>
                    <SelectItem value="3-5jt">3-5 Juta</SelectItem>
                    <SelectItem value="lebih-5jt">Lebih dari 5 Juta</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Kolom Kanan */}
            <div className="space-y-4">
              <div>
                <Label htmlFor="nama">Nama</Label>
                <Input
                  id="nama"
                  value={editFormData.nama}
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, nama: e.target.value })
                  }
                />
              </div>

              <div>
                <Label htmlFor="tahunMasuk">Tahun Masuk</Label>
                <Input
                  id="tahunMasuk"
                  value={editFormData.tahunMasuk}
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, tahunMasuk: e.target.value })
                  }
                />
              </div>

              <div>
                <Label htmlFor="statusMahasiswa">Status Mahasiswa</Label>
                <Select
                  value={editFormData.statusMahasiswa}
                  onValueChange={(value) =>
                    setEditFormData({ ...editFormData, statusMahasiswa: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Aktif">Aktif</SelectItem>
                    <SelectItem value="Cuti">Cuti</SelectItem>
                    <SelectItem value="Non-Aktif">Non-Aktif</SelectItem>
                    <SelectItem value="Lulus">Lulus</SelectItem>
                    <SelectItem value="DO">Drop Out</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="agama">Agama</Label>
                <Select
                  value={editFormData.agama}
                  onValueChange={(value) =>
                    setEditFormData({ ...editFormData, agama: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Islam">Islam</SelectItem>
                    <SelectItem value="Kristen">Kristen</SelectItem>
                    <SelectItem value="Katolik">Katolik</SelectItem>
                    <SelectItem value="Hindu">Hindu</SelectItem>
                    <SelectItem value="Buddha">Buddha</SelectItem>
                    <SelectItem value="Konghucu">Konghucu</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="statusKawin">Status Kawin</Label>
                <Select
                  value={editFormData.statusKawin}
                  onValueChange={(value) =>
                    setEditFormData({ ...editFormData, statusKawin: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Belum Kawin">Belum Kawin</SelectItem>
                    <SelectItem value="Kawin">Kawin</SelectItem>
                    <SelectItem value="Cerai Hidup">Cerai Hidup</SelectItem>
                    <SelectItem value="Cerai Mati">Cerai Mati</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="tanggalLahir">Tanggal Lahir</Label>
                <Input
                  id="tanggalLahir"
                  type="date"
                  value={editFormData.tanggalLahir}
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, tanggalLahir: e.target.value })
                  }
                />
              </div>

              <div>
                <Label htmlFor="warganegara">Warga Negara</Label>
                <Select
                  value={editFormData.warganegara}
                  onValueChange={(value) =>
                    setEditFormData({ ...editFormData, warganegara: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="WNI">WNI</SelectItem>
                    <SelectItem value="WNA">WNA</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={editFormData.email}
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, email: e.target.value })
                  }
                />
              </div>

              <div>
                <Label htmlFor="lulusSLTA">Lulus SLTA Tahun</Label>
                <Input
                  id="lulusSLTA"
                  value={editFormData.lulusSLTA}
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, lulusSLTA: e.target.value })
                  }
                />
              </div>

              <div>
                <Label htmlFor="alamatSLTA">Alamat SLTA</Label>
                <Input
                  id="alamatSLTA"
                  value={editFormData.alamatSLTA}
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, alamatSLTA: e.target.value })
                  }
                />
              </div>

              <div>
                <Label htmlFor="lulusPT">Lulus PT Tahun</Label>
                <Input
                  id="lulusPT"
                  value={editFormData.lulusPT}
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, lulusPT: e.target.value })
                  }
                />
              </div>

              <div>
                <Label htmlFor="namaAyah">Nama Ayah</Label>
                <Input
                  id="namaAyah"
                  value={editFormData.namaAyah}
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, namaAyah: e.target.value })
                  }
                />
              </div>

              <div>
                <Label htmlFor="pekerjaanAyah">Pekerjaan Ayah</Label>
                <Select
                  value={editFormData.pekerjaanAyah}
                  onValueChange={(value) =>
                    setEditFormData({ ...editFormData, pekerjaanAyah: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Pilih Pekerjaan">Pilih Pekerjaan</SelectItem>
                    <SelectItem value="PNS">PNS</SelectItem>
                    <SelectItem value="TNI/POLRI">TNI/POLRI</SelectItem>
                    <SelectItem value="BUMN">BUMN</SelectItem>
                    <SelectItem value="Swasta">Swasta</SelectItem>
                    <SelectItem value="Wiraswasta">Wiraswasta</SelectItem>
                    <SelectItem value="Petani">Petani</SelectItem>
                    <SelectItem value="Buruh">Buruh</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="pendidikanAyah">Pendidikan Ayah</Label>
                <Select
                  value={editFormData.pendidikanAyah}
                  onValueChange={(value) =>
                    setEditFormData({ ...editFormData, pendidikanAyah: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="SD / sederajat">SD / sederajat</SelectItem>
                    <SelectItem value="SMP / sederajat">SMP / sederajat</SelectItem>
                    <SelectItem value="SMA / sederajat">SMA / sederajat</SelectItem>
                    <SelectItem value="D3">D3</SelectItem>
                    <SelectItem value="S1">S1</SelectItem>
                    <SelectItem value="S2">S2</SelectItem>
                    <SelectItem value="S3">S3</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="penghasilanAyah">Penghasilan Ayah</Label>
                <Select
                  value={editFormData.penghasilanAyah}
                  onValueChange={(value) =>
                    setEditFormData({ ...editFormData, penghasilanAyah: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Pilih Penghasilan">Pilih Penghasilan</SelectItem>
                    <SelectItem value="kurang-1jt">Kurang dari 1 Juta</SelectItem>
                    <SelectItem value="1-3jt">1-3 Juta</SelectItem>
                    <SelectItem value="3-5jt">3-5 Juta</SelectItem>
                    <SelectItem value="lebih-5jt">Lebih dari 5 Juta</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Foto Mahasiswa */}
              <div className="col-span-2">
                <Label htmlFor="foto">Foto Mahasiswa</Label>
                <div className="mt-2">
                  <Input
                    id="foto"
                    type="file"
                    accept="image/*"
                    onChange={handleFotoChange}
                    className="mb-2"
                  />
                  {editFormData.foto && (
                    <div className="mt-2 p-2 border rounded-lg inline-block">
                      <img
                        src={URL.createObjectURL(editFormData.foto)}
                        alt="Preview"
                        className="w-32 h-40 object-cover"
                      />
                    </div>
                  )}
                  {!editFormData.foto && (
                    <div className="mt-2 p-2 border rounded-lg inline-block bg-blue-500">
                      <div className="w-32 h-40 flex items-center justify-center text-white text-xs">
                        Foto Mahasiswa
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button
              onClick={handleSaveEdit}
              className="bg-blue-500 hover:bg-blue-600"
            >
              Simpan
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}