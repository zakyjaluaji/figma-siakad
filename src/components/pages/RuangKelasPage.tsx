import { useState, useMemo } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "../ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "../ui/alert-dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Building2 } from "lucide-react";
import { allRuangKelasData } from "../data/ruangKelasData";
import { toast } from "sonner@2.0.3";

export function RuangKelasPage() {
  const [filterFakultas, setFilterFakultas] = useState("all");
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedRuang, setSelectedRuang] = useState<any>(null);
  const [editFormData, setEditFormData] = useState({
    gedung: "",
    ruang: "",
    fakultas: "",
    kapasitas: "",
  });

  // Filter ruang kelas by fakultas
  const ruangKelasData = useMemo(() => {
    if (filterFakultas === "all") {
      return allRuangKelasData;
    }
    return allRuangKelasData.filter((ruang) => ruang.fakultas === filterFakultas);
  }, [filterFakultas]);

  // Calculate statistics
  const totalRuang = useMemo(() => ruangKelasData.length, [ruangKelasData]);
  const totalKapasitas = useMemo(
    () => ruangKelasData.reduce((sum, ruang) => sum + ruang.kapasitas, 0),
    [ruangKelasData]
  );

  const handleEdit = (ruang: any) => {
    setSelectedRuang(ruang);
    setEditFormData({
      gedung: ruang.gedung,
      ruang: ruang.ruang,
      fakultas: ruang.fakultas,
      kapasitas: ruang.kapasitas.toString(),
    });
    setShowEditModal(true);
  };

  const handleDelete = (ruang: any) => {
    setSelectedRuang(ruang);
    setShowDeleteDialog(true);
  };

  const handleSaveEdit = () => {
    console.log("Saving ruang data:", editFormData);
    toast.success("Data ruang kelas berhasil diubah!");
    setShowEditModal(false);
  };

  const handleConfirmDelete = () => {
    console.log("Deleting ruang:", selectedRuang);
    toast.success(`Ruang ${selectedRuang?.ruang} berhasil dihapus!`);
    setShowDeleteDialog(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-gray-900 mb-2">Ruang Kelas</h1>
        <p className="text-gray-600">
          Kelola data ruang perkuliahan untuk setiap fakultas
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 p-3 rounded-lg">
              <Building2 className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <div className="text-sm text-gray-600">Total Ruang</div>
              <div className="text-gray-900">{totalRuang} Ruangan</div>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="bg-green-100 p-3 rounded-lg">
              <Building2 className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <div className="text-sm text-gray-600">Total Kapasitas</div>
              <div className="text-gray-900">{totalKapasitas} Mahasiswa</div>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="bg-purple-100 p-3 rounded-lg">
              <Building2 className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <div className="text-sm text-gray-600">Fakultas</div>
              <div className="text-gray-900">3 Fakultas</div>
            </div>
          </div>
        </Card>
      </div>

      {/* Main Card */}
      <Card className="p-6">
        <div className="space-y-6">
          {/* Title */}
          <div className="text-center">
            <h2 className="text-gray-900">Entri Ruang Perkuliahan</h2>
          </div>

          {/* Filter Fakultas */}
          <div className="space-y-4">
            <Select value={filterFakultas} onValueChange={setFilterFakultas}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Fakultas</SelectItem>
                <SelectItem value="Fakultas Seni Pertunjukan">Fakultas Seni Pertunjukan</SelectItem>
                <SelectItem value="Fakultas Seni Rupa dan Desain">Fakultas Seni Rupa dan Desain</SelectItem>
                <SelectItem value="Fakultas Pascasarjana">Fakultas Pascasarjana</SelectItem>
              </SelectContent>
            </Select>
            <Button className="bg-blue-500 hover:bg-blue-600">Rekam</Button>
          </div>

          {/* Table */}
          <div className="border rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50">
                  <TableHead className="w-16 text-center">No</TableHead>
                  <TableHead>Gedung</TableHead>
                  <TableHead>Ruang</TableHead>
                  <TableHead className="w-32 text-center">Kapasitas</TableHead>
                  <TableHead className="w-48">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {ruangKelasData.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-8 text-gray-500">
                      Tidak ada data ruang kelas
                    </TableCell>
                  </TableRow>
                ) : (
                  ruangKelasData.map((ruang, index) => (
                    <TableRow key={ruang.id}>
                      <TableCell className="text-center">{index + 1}</TableCell>
                      <TableCell className="text-gray-900">{ruang.gedung}</TableCell>
                      <TableCell className="text-gray-900">{ruang.ruang}</TableCell>
                      <TableCell className="text-center text-gray-900">
                        {ruang.kapasitas}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            className="bg-blue-500 hover:bg-blue-600"
                            onClick={() => handleEdit(ruang)}
                          >
                            Ubah
                          </Button>
                          <Button
                            size="sm"
                            className="bg-red-500 hover:bg-red-600"
                            onClick={() => handleDelete(ruang)}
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
          {ruangKelasData.length > 0 && (
            <div className="text-sm text-gray-600">
              Menampilkan {ruangKelasData.length} ruang kelas
              {filterFakultas !== "all" && ` di ${filterFakultas}`}
            </div>
          )}
        </div>
      </Card>

      {/* Edit Modal */}
      <Dialog open={showEditModal} onOpenChange={setShowEditModal}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Edit Ruang Kelas</DialogTitle>
            <DialogDescription>
              Ubah data ruang kelas dan klik simpan untuk menyimpan perubahan.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="gedung" className="text-gray-600">Gedung</Label>
              <Input
                id="gedung"
                value={editFormData.gedung}
                onChange={(e) => setEditFormData({ ...editFormData, gedung: e.target.value })}
                className="col-span-2"
              />
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="ruang" className="text-gray-600">Ruang</Label>
              <Input
                id="ruang"
                value={editFormData.ruang}
                onChange={(e) => setEditFormData({ ...editFormData, ruang: e.target.value })}
                className="col-span-2"
              />
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="kapasitas" className="text-gray-600">Kapasitas</Label>
              <Input
                id="kapasitas"
                type="number"
                value={editFormData.kapasitas}
                onChange={(e) => setEditFormData({ ...editFormData, kapasitas: e.target.value })}
                className="col-span-2"
              />
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="fakultas" className="text-gray-600">Fakultas</Label>
              <Select
                value={editFormData.fakultas}
                onValueChange={(value) => setEditFormData({ ...editFormData, fakultas: value })}
              >
                <SelectTrigger className="col-span-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Fakultas Seni Pertunjukan">Fakultas Seni Pertunjukan</SelectItem>
                  <SelectItem value="Fakultas Seni Rupa dan Desain">Fakultas Seni Rupa dan Desain</SelectItem>
                  <SelectItem value="Fakultas Pascasarjana">Fakultas Pascasarjana</SelectItem>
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
              Batal
            </Button>
            <Button
              type="button"
              className="bg-blue-500 hover:bg-blue-600"
              onClick={handleSaveEdit}
            >
              Simpan
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Konfirmasi Hapus</AlertDialogTitle>
            <AlertDialogDescription>
              Apakah Anda yakin ingin menghapus ruang <span className="font-semibold">{selectedRuang?.ruang}</span> di gedung {selectedRuang?.gedung}?
              <br />
              <br />
              Tindakan ini tidak dapat dibatalkan.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-gray-500 hover:bg-gray-600 text-white">
              Batal
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmDelete}
              className="bg-red-500 hover:bg-red-600"
            >
              Hapus
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
