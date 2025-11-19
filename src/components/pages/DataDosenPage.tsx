import { useState, useMemo } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Search, Plus, Edit, Trash2, Mail, Phone, Filter, KeyRound, X, CheckCircle } from "lucide-react";
import { useFilter } from "../FilterContext";
import { FilterWarning } from "../FilterWarning";
import { getProdiName } from "../utils/prodiMapping";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "../ui/dialog";
import { Label } from "../ui/label";
import { allDosenData } from "../data/dosenData";

export function DataDosenPage() {
  const { selectedProdi, selectedTahun } = useFilter();
  const [searchQuery, setSearchQuery] = useState("");
  const [showRows, setShowRows] = useState("10");
  const [showResetPasswordModal, setShowResetPasswordModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showResetSuccessModal, setShowResetSuccessModal] = useState(false);
  const [selectedDosen, setSelectedDosen] = useState<any>(null);
  const [editFormData, setEditFormData] = useState({
    nip: "",
    nama: "",
    nidn: "",
    homebase: "",
    email: "",
  });

  // Filter dosen by selected prodi
  const dosenData = useMemo(() => {
    const prodiName = getProdiName(selectedProdi);
    return allDosenData.filter((d) => d.homebase === prodiName);
  }, [selectedProdi]);

  // Check if filters are selected - MUST be after all hooks
  if (!selectedProdi || !selectedTahun) {
    return <FilterWarning />;
  }

  const prodiName = getProdiName(selectedProdi);
  const totalDosen = dosenData.length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-gray-900 mb-2">Data Dosen Homebase {prodiName}</h2>
          <p className="text-sm text-gray-600">
            Kelola data dosen homebase {prodiName} ISI Surakarta
          </p>
        </div>
        <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4" />
          Tambah Dosen
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Total Dosen</div>
          <div className="text-gray-900">{totalDosen}</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Dosen Aktif</div>
          <div className="text-green-600">{totalDosen}</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Dosen Cuti</div>
          <div className="text-yellow-600">0</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Homebase {prodiName}</div>
          <div className="text-blue-600">{totalDosen}</div>
        </Card>
      </div>

      {/* Filters & Search */}
      <Card className="p-4">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Cari nama atau NIP dosen..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
      </Card>

      {/* Table */}
      <Card>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">No</TableHead>
                <TableHead>NIP</TableHead>
                <TableHead>Nama</TableHead>
                <TableHead>NIDN</TableHead>
                <TableHead>Home Base</TableHead>
                <TableHead>Email</TableHead>
                <TableHead className="text-center">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {dosenData.map((dosen, index) => (
                <TableRow key={dosen.id}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell className="text-sm text-gray-600">
                    {dosen.nip}
                  </TableCell>
                  <TableCell className="text-sm">
                    {dosen.nama}
                  </TableCell>
                  <TableCell className="text-sm text-gray-600">
                    {dosen.nidn}
                  </TableCell>
                  <TableCell className="text-sm text-gray-600">
                    {dosen.homebase}
                  </TableCell>
                  <TableCell className="text-sm text-gray-600">
                    {dosen.email}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center justify-center gap-2">
                      <Button 
                        size="sm" 
                        className="h-8 bg-yellow-500 hover:bg-yellow-600 text-white gap-1"
                        onClick={() => {
                          setSelectedDosen(dosen);
                          setShowResetPasswordModal(true);
                        }}
                      >
                        <KeyRound className="w-3 h-3" />
                        Reset Password
                      </Button>
                      <Button 
                        size="sm" 
                        className="h-8 bg-green-600 hover:bg-green-700 text-white gap-1"
                        onClick={() => {
                          setSelectedDosen(dosen);
                          setEditFormData({
                            nip: dosen.nip,
                            nama: dosen.nama,
                            nidn: dosen.nidn,
                            homebase: dosen.homebase,
                            email: dosen.email,
                          });
                          setShowEditModal(true);
                        }}
                      >
                        <Edit className="w-3 h-3" />
                        Ubah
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
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Show</span>
            <Select value={showRows} onValueChange={setShowRows}>
              <SelectTrigger className="w-[70px] h-8">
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
          <p className="text-sm text-gray-600">
            Menampilkan 1-{totalDosen} dari {totalDosen} dosen
          </p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled>
              Sebelumnya
            </Button>
            <Button variant="outline" size="sm" disabled>
              Selanjutnya
            </Button>
          </div>
        </div>
      </Card>

      {/* Reset Password Modal */}
      <Dialog open={showResetPasswordModal} onOpenChange={setShowResetPasswordModal}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Reset Password Dosen</DialogTitle>
            <DialogDescription>
              Konfirmasi reset password untuk dosen yang dipilih
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-sm text-gray-500">
              Apakah Anda yakin ingin mereset password dosen {selectedDosen?.nama}?
            </p>
          </div>
          <DialogFooter>
            <Button
              type="button"
              className="bg-red-500 hover:bg-red-600 text-white"
              onClick={() => {
                setShowResetPasswordModal(false);
                setShowResetSuccessModal(true);
              }}
            >
              Reset Password
            </Button>
            <Button
              type="button"
              className="bg-gray-500 hover:bg-gray-600 text-white"
              onClick={() => setShowResetPasswordModal(false)}
            >
              Batal
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Reset Success Modal */}
      <Dialog open={showResetSuccessModal} onOpenChange={setShowResetSuccessModal}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              Password Berhasil Direset
            </DialogTitle>
            <DialogDescription>
              Notifikasi sukses reset password
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="text-sm text-gray-700">
                Password baru untuk dosen <span className="font-semibold">{selectedDosen?.nama}</span> telah berhasil direset.
              </p>
              <p className="text-sm text-gray-700 mt-2">
                Password baru telah dikirimkan ke email: <span className="font-semibold">{selectedDosen?.email}</span>
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              className="bg-green-600 hover:bg-green-700 text-white"
              onClick={() => setShowResetSuccessModal(false)}
            >
              OK
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Modal */}
      <Dialog open={showEditModal} onOpenChange={setShowEditModal}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit Data Dosen</DialogTitle>
            <DialogDescription>
              Ubah informasi data dosen yang dipilih
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="nip">NIP</Label>
              <Input
                id="nip"
                value={editFormData.nip}
                onChange={(e) => setEditFormData({ ...editFormData, nip: e.target.value })}
                className="w-full"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="nama">Nama</Label>
              <Input
                id="nama"
                value={editFormData.nama}
                onChange={(e) => setEditFormData({ ...editFormData, nama: e.target.value })}
                className="w-full"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="nidn">NIDN</Label>
              <Input
                id="nidn"
                value={editFormData.nidn}
                onChange={(e) => setEditFormData({ ...editFormData, nidn: e.target.value })}
                className="w-full"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="homebase">Home Base</Label>
              <Input
                id="homebase"
                value={editFormData.homebase}
                onChange={(e) => setEditFormData({ ...editFormData, homebase: e.target.value })}
                className="w-full"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                value={editFormData.email}
                onChange={(e) => setEditFormData({ ...editFormData, email: e.target.value })}
                className="w-full"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              className="bg-green-500 hover:bg-green-600 text-white"
              onClick={() => setShowEditModal(false)}
            >
              Simpan
            </Button>
            <Button
              type="button"
              className="bg-gray-500 hover:bg-gray-600 text-white"
              onClick={() => setShowEditModal(false)}
            >
              Batal
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}