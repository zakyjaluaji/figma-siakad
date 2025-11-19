import { useState, useMemo } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { BookOpen, Printer } from "lucide-react";
import { useFilter } from "../FilterContext";
import { FilterWarning } from "../FilterWarning";
import { getProdiName } from "../utils/prodiMapping";
import { allKurikulumData } from "../data/kurikulumData";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "../ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "../ui/alert-dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

export function KurikulumPage() {
  const { selectedProdi, selectedTahun } = useFilter();
  const [filterKurikulum, setFilterKurikulum] = useState("2024");
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedMK, setSelectedMK] = useState<any>(null);
  const [editFormData, setEditFormData] = useState({
    kode: "",
    nama: "",
    semester: "",
    sksTeori: "",
    sksPraktik: "",
    wps: "",
    tipe: "",
    tahunKurikulum: "",
    prodi: "",
    tahunAkad: "",
  });

  // Filter kurikulum by selected prodi and kurikulum year
  const kurikulumData = useMemo(() => {
    if (!selectedProdi) return [];
    const prodiName = getProdiName(selectedProdi);
    return allKurikulumData.filter(
      (mk) => mk.prodi === prodiName && mk.kurikulum === filterKurikulum
    );
  }, [selectedProdi, filterKurikulum]);

  // Calculate statistics
  const totalMK = useMemo(() => kurikulumData.length, [kurikulumData]);
  const totalWajib = useMemo(
    () => kurikulumData.filter((mk) => mk.wps === "W").length,
    [kurikulumData]
  );
  const totalPilihan = useMemo(
    () => kurikulumData.filter((mk) => mk.wps === "P").length,
    [kurikulumData]
  );
  const totalSKS = useMemo(
    () => kurikulumData.reduce((sum, mk) => sum + mk.sks, 0),
    [kurikulumData]
  );

  // Check if filters are selected - AFTER all hooks
  if (!selectedProdi || !selectedTahun) {
    return <FilterWarning />;
  }

  const prodiName = getProdiName(selectedProdi);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-gray-900 mb-2">Kurikulum & Mata Kuliah</h1>
        <p className="text-gray-600">
          Kelola kurikulum dan mata kuliah untuk setiap program studi
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 p-3 rounded-lg">
              <BookOpen className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <div className="text-sm text-gray-600">Total Mata Kuliah</div>
              <div className="text-gray-900">{totalMK}</div>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="bg-green-100 p-3 rounded-lg">
              <BookOpen className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <div className="text-sm text-gray-600">MK Wajib</div>
              <div className="text-gray-900">{totalWajib}</div>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="bg-purple-100 p-3 rounded-lg">
              <BookOpen className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <div className="text-sm text-gray-600">MK Pilihan</div>
              <div className="text-gray-900">{totalPilihan}</div>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="bg-orange-100 p-3 rounded-lg">
              <BookOpen className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <div className="text-sm text-gray-600">Total SKS</div>
              <div className="text-gray-900">{totalSKS}</div>
            </div>
          </div>
        </Card>
      </div>

      {/* Main Card */}
      <Card className="p-6">
        <div className="space-y-6">
          {/* Title */}
          <div className="text-center">
            <h2 className="text-gray-900">Data Kurikulum {filterKurikulum}</h2>
          </div>

          {/* Filter & Actions */}
          <div className="flex items-center gap-3">
            <Select value={filterKurikulum} onValueChange={setFilterKurikulum}>
              <SelectTrigger className="w-[200px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2003">2003</SelectItem>
                <SelectItem value="2008">2008</SelectItem>
                <SelectItem value="2013">2013</SelectItem>
                <SelectItem value="2018">2018</SelectItem>
                <SelectItem value="2024">2024</SelectItem>
              </SelectContent>
            </Select>
            <Button className="bg-blue-500 hover:bg-blue-600">Filter</Button>
            <div className="flex-1" />
            <Button className="gap-2 bg-blue-500 hover:bg-blue-600">
              Tambah Kurikulum
            </Button>
            <Button className="gap-2 bg-blue-500 hover:bg-blue-600">
              <Printer className="w-4 h-4" />
              Cetak Kurikulum
            </Button>
          </div>

          {/* Table */}
          <div className="border rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50">
                  <TableHead className="w-12">No</TableHead>
                  <TableHead>Kode</TableHead>
                  <TableHead>Mata Kuliah</TableHead>
                  <TableHead className="w-16 text-center">T/P</TableHead>
                  <TableHead className="w-16 text-center">W/P/S</TableHead>
                  <TableHead className="w-16 text-center">SKS</TableHead>
                  <TableHead className="w-16 text-center">SMT</TableHead>
                  <TableHead>Tahun Akad</TableHead>
                  <TableHead>Kurikulum</TableHead>
                  <TableHead className="w-32">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {kurikulumData.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={10} className="text-center py-8 text-gray-500">
                      Tidak ada data kurikulum untuk tahun {filterKurikulum}
                    </TableCell>
                  </TableRow>
                ) : (
                  kurikulumData.map((mk, index) => (
                    <TableRow key={mk.id}>
                      <TableCell>{index + 1}</TableCell>
                      <TableCell className="text-gray-900">{mk.kode}</TableCell>
                      <TableCell className="text-gray-900">{mk.nama}</TableCell>
                      <TableCell className="text-center text-gray-900">
                        {mk.tipe}
                      </TableCell>
                      <TableCell className="text-center text-gray-900">
                        {mk.wps}
                      </TableCell>
                      <TableCell className="text-center text-gray-900">
                        {mk.sks}
                      </TableCell>
                      <TableCell className="text-center text-gray-900">
                        {mk.smt}
                      </TableCell>
                      <TableCell className="text-gray-600">{mk.tahunAkad}</TableCell>
                      <TableCell className="text-gray-600">{mk.kurikulum}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            className="bg-blue-500 hover:bg-blue-600"
                            onClick={() => {
                              setSelectedMK(mk);
                              setEditFormData({
                                kode: mk.kode,
                                nama: mk.nama,
                                semester: mk.smt,
                                sksTeori: mk.sks,
                                sksPraktik: "0",
                                wps: mk.wps,
                                tipe: mk.tipe,
                                tahunKurikulum: mk.kurikulum,
                                prodi: mk.prodi,
                                tahunAkad: mk.tahunAkad,
                              });
                              setShowEditModal(true);
                            }}
                          >
                            Ubah
                          </Button>
                          <Button
                            size="sm"
                            className="bg-red-500 hover:bg-red-600"
                            onClick={() => {
                              setSelectedMK(mk);
                              setShowDeleteDialog(true);
                            }}
                          >
                            Hapus
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          {/* Summary */}
          {kurikulumData.length > 0 && (
            <div className="text-sm text-gray-600">
              Total: {kurikulumData.length} mata kuliah | {totalSKS} SKS
            </div>
          )}
        </div>
      </Card>

      {/* Edit Modal */}
      <Dialog open={showEditModal} onOpenChange={setShowEditModal}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Edit Kurikulum</DialogTitle>
            <DialogDescription>
              Ubah data kurikulum dan klik simpan untuk menyimpan perubahan.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="kode" className="text-gray-600">Kode Mata Kuliah</Label>
              <Input
                id="kode"
                value={editFormData.kode}
                onChange={(e) => setEditFormData({ ...editFormData, kode: e.target.value })}
                className="col-span-2"
              />
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="nama" className="text-gray-600">Mata Kuliah</Label>
              <Input
                id="nama"
                value={editFormData.nama}
                onChange={(e) => setEditFormData({ ...editFormData, nama: e.target.value })}
                className="col-span-2"
              />
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="semester" className="text-gray-600">Semester</Label>
              <Select
                value={editFormData.semester}
                onValueChange={(value) => setEditFormData({ ...editFormData, semester: value })}
              >
                <SelectTrigger className="col-span-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1</SelectItem>
                  <SelectItem value="2">2</SelectItem>
                  <SelectItem value="3">3</SelectItem>
                  <SelectItem value="4">4</SelectItem>
                  <SelectItem value="5">5</SelectItem>
                  <SelectItem value="6">6</SelectItem>
                  <SelectItem value="7">7</SelectItem>
                  <SelectItem value="8">8</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="sksTeori" className="text-gray-600">SKS Teori:</Label>
              <Select
                value={editFormData.sksTeori}
                onValueChange={(value) => setEditFormData({ ...editFormData, sksTeori: value })}
              >
                <SelectTrigger className="col-span-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">0</SelectItem>
                  <SelectItem value="1">1</SelectItem>
                  <SelectItem value="2">2</SelectItem>
                  <SelectItem value="3">3</SelectItem>
                  <SelectItem value="4">4</SelectItem>
                  <SelectItem value="5">5</SelectItem>
                  <SelectItem value="6">6</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="sksPraktik" className="text-gray-600">SKS Praktik:</Label>
              <Select
                value={editFormData.sksPraktik}
                onValueChange={(value) => setEditFormData({ ...editFormData, sksPraktik: value })}
              >
                <SelectTrigger className="col-span-2">
                  <SelectValue placeholder="Pilih SKS Praktik" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">0</SelectItem>
                  <SelectItem value="1">1</SelectItem>
                  <SelectItem value="2">2</SelectItem>
                  <SelectItem value="3">3</SelectItem>
                  <SelectItem value="4">4</SelectItem>
                  <SelectItem value="5">5</SelectItem>
                  <SelectItem value="6">6</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="wps" className="text-gray-600">W/P/S</Label>
              <Select
                value={editFormData.wps}
                onValueChange={(value) => setEditFormData({ ...editFormData, wps: value })}
              >
                <SelectTrigger className="col-span-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="W">W</SelectItem>
                  <SelectItem value="P">P</SelectItem>
                  <SelectItem value="S">S</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="tipe" className="text-gray-600">Teori / Praktik</Label>
              <Select
                value={editFormData.tipe}
                onValueChange={(value) => setEditFormData({ ...editFormData, tipe: value })}
              >
                <SelectTrigger className="col-span-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="T">Teori</SelectItem>
                  <SelectItem value="P">Praktik</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="tahunKurikulum" className="text-gray-600">Tahun Kurikulum</Label>
              <Select
                value={editFormData.tahunKurikulum}
                onValueChange={(value) => setEditFormData({ ...editFormData, tahunKurikulum: value })}
              >
                <SelectTrigger className="col-span-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2003">2003</SelectItem>
                  <SelectItem value="2008">2008</SelectItem>
                  <SelectItem value="2013">2013</SelectItem>
                  <SelectItem value="2018">2018</SelectItem>
                  <SelectItem value="2024">2024</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="prodi" className="text-gray-600">Prodi</Label>
              <Select
                value={editFormData.prodi}
                onValueChange={(value) => setEditFormData({ ...editFormData, prodi: value })}
              >
                <SelectTrigger className="col-span-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Seni Karawitan">Seni Karawitan</SelectItem>
                  <SelectItem value="Seni Tari">Seni Tari</SelectItem>
                  <SelectItem value="Seni Pedalangan">Seni Pedalangan</SelectItem>
                  <SelectItem value="Etnomusikologi">Etnomusikologi</SelectItem>
                  <SelectItem value="Seni Musik">Seni Musik</SelectItem>
                  <SelectItem value="Televisi dan Film">Televisi dan Film</SelectItem>
                  <SelectItem value="Fotografi">Fotografi</SelectItem>
                  <SelectItem value="Desain Komunikasi Visual">Desain Komunikasi Visual</SelectItem>
                  <SelectItem value="Desain Interior">Desain Interior</SelectItem>
                  <SelectItem value="Kriya Seni">Kriya Seni</SelectItem>
                  <SelectItem value="Seni Murni">Seni Murni</SelectItem>
                  <SelectItem value="Seni Teater">Seni Teater</SelectItem>
                  <SelectItem value="Pengkajian Seni">Pengkajian Seni</SelectItem>
                  <SelectItem value="Tata Kelola Seni">Tata Kelola Seni</SelectItem>
                  <SelectItem value="Pendidikan Sendratasik">Pendidikan Sendratasik</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="tahunAkad" className="text-gray-600">Tahun Akademik</Label>
              <Select
                value={editFormData.tahunAkad}
                onValueChange={(value) => setEditFormData({ ...editFormData, tahunAkad: value })}
              >
                <SelectTrigger className="col-span-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="20241">20241</SelectItem>
                  <SelectItem value="20242">20242</SelectItem>
                  <SelectItem value="20243">20243</SelectItem>
                  <SelectItem value="20244">20244</SelectItem>
                  <SelectItem value="20245">20245</SelectItem>
                  <SelectItem value="20246">20246</SelectItem>
                  <SelectItem value="20247">20247</SelectItem>
                  <SelectItem value="20248">20248</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              className="bg-gray-500 hover:bg-gray-600 text-white"
              onClick={() => setShowEditModal(false)}
            >
              Close
            </Button>
            <Button
              type="button"
              className="bg-blue-500 hover:bg-blue-600"
              onClick={() => {
                console.log("Saving kurikulum data:", editFormData);
                setShowEditModal(false);
              }}
            >
              Simpan
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Hapus Mata Kuliah</AlertDialogTitle>
            <AlertDialogDescription>
              Anda yakin ingin menghapus mata kuliah {selectedMK?.nama}?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              className="bg-gray-500 hover:bg-gray-600"
              onClick={() => setShowDeleteDialog(false)}
            >
              Batal
            </AlertDialogCancel>
            <AlertDialogAction
              className="bg-red-500 hover:bg-red-600"
              onClick={() => {
                // Remove the selectedMK from kurikulumData
                const updatedData = kurikulumData.filter((mk) => mk.id !== selectedMK.id);
                // Update the state or perform any other necessary actions
                // For this example, we'll just set the selectedMK to null
                setSelectedMK(null);
                setShowDeleteDialog(false);
              }}
            >
              Hapus
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}