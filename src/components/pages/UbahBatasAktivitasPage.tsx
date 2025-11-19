import { useState } from "react";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Calendar, Save } from "lucide-react";
import { toast } from "sonner@2.0.3";

type AktivitasType = 
  | "ukt-s1d4" 
  | "spp-pascasarjana" 
  | "yudisium" 
  | "krs-pascasarjana" 
  | "krs-fsp" 
  | "krs-fsrd"
  | "krs-mahasiswa-baru"
  | "krs-smt-antara"
  | "krs-isbi"
  | "entri-nilai"
  | "entri-nilai-pasca"
  | "entri-nilai-isbi"
  | "";

export function UbahBatasAktivitasPage() {
  const [selectedAktivitas, setSelectedAktivitas] = useState<AktivitasType>("");
  const [showForm, setShowForm] = useState(false);
  
  // Form states
  const [keterangan, setKeterangan] = useState("");
  const [tahunAkademik, setTahunAkademik] = useState("");
  const [tahunAkademikSebelum, setTahunAkademikSebelum] = useState("");
  const [batasAwal, setBatasAwal] = useState("");
  const [batasAkhir, setBatasAkhir] = useState("");

  // Data dummy untuk aktivitas yang tersedia
  const aktivitasOptions = [
    { value: "ukt-s1d4", label: "UKT S1-D4" },
    { value: "spp-pascasarjana", label: "SPP PASCASARJANA" },
    { value: "yudisium", label: "YUDISIUM" },
    { value: "krs-pascasarjana", label: "KRS PASCASARJANA" },
    { value: "krs-fsp", label: "KRS FSP" },
    { value: "krs-fsrd", label: "KRS FSRD" },
    { value: "krs-mahasiswa-baru", label: "KRS MAHASISWA BARU" },
    { value: "krs-smt-antara", label: "KRS SMT ANTARA" },
    { value: "krs-isbi", label: "KRS ISBI" },
    { value: "entri-nilai", label: "ENTRI NILAI" },
    { value: "entri-nilai-pasca", label: "ENTRI NILAI PASCA" },
    { value: "entri-nilai-isbi", label: "ENTRI NILAI ISBI" },
  ];

  // Data dummy untuk batas aktivitas saat ini
  const aktivitasData: { [key: string]: any } = {
    "ukt-s1d4": {
      keterangan: "Pembayaran UKT Mahasiswa S1-D4 Semester Genap 2024/2025",
      tahunAkademik: "2024/2025 Genap",
      tahunAkademikSebelum: "2024/2025 Ganjil",
      batasAwal: "2025-01-02",
      batasAkhir: "2025-02-15"
    },
    "spp-pascasarjana": {
      keterangan: "Pembayaran SPP Mahasiswa Pascasarjana Semester Genap 2024/2025",
      tahunAkademik: "2024/2025 Genap",
      tahunAkademikSebelum: "2024/2025 Ganjil",
      batasAwal: "2025-01-02",
      batasAkhir: "2025-02-15"
    },
    "yudisium": {
      keterangan: "Pendaftaran Yudisium Periode Februari 2025",
      tahunAkademik: "2024/2025 Genap",
      tahunAkademikSebelum: "2024/2025 Ganjil",
      batasAwal: "2025-01-15",
      batasAkhir: "2025-02-10"
    },
    "krs-pascasarjana": {
      keterangan: "Pengisian KRS Mahasiswa Pascasarjana Semester Genap 2024/2025",
      tahunAkademik: "2024/2025 Genap",
      tahunAkademikSebelum: "2024/2025 Ganjil",
      batasAwal: "2025-01-15",
      batasAkhir: "2025-02-01"
    },
    "krs-fsp": {
      keterangan: "Pengisian KRS Mahasiswa FSP Semester Genap 2024/2025",
      tahunAkademik: "2024/2025 Genap",
      tahunAkademikSebelum: "2024/2025 Ganjil",
      batasAwal: "2025-01-15",
      batasAkhir: "2025-02-01"
    },
    "krs-fsrd": {
      keterangan: "Pengisian KRS Mahasiswa FSRD Semester Genap 2024/2025",
      tahunAkademik: "2024/2025 Genap",
      tahunAkademikSebelum: "2024/2025 Ganjil",
      batasAwal: "2025-01-15",
      batasAkhir: "2025-02-01"
    },
    "krs-mahasiswa-baru": {
      keterangan: "Pengisian KRS Mahasiswa Baru Angkatan 2025",
      tahunAkademik: "2024/2025 Genap",
      tahunAkademikSebelum: "2024/2025 Ganjil",
      batasAwal: "2025-02-16",
      batasAkhir: "2025-03-01"
    },
    "krs-smt-antara": {
      keterangan: "Pengisian KRS Semester Antara Tahun 2024/2025",
      tahunAkademik: "2024/2025 Genap",
      tahunAkademikSebelum: "2024/2025 Ganjil",
      batasAwal: "2025-06-15",
      batasAkhir: "2025-06-30"
    },
    "krs-isbi": {
      keterangan: "Pengisian KRS Mahasiswa ISBI Semester Genap 2024/2025",
      tahunAkademik: "2024/2025 Genap",
      tahunAkademikSebelum: "2024/2025 Ganjil",
      batasAwal: "2025-01-15",
      batasAkhir: "2025-02-01"
    },
    "entri-nilai": {
      keterangan: "Entri Nilai Semester Genap 2024/2025",
      tahunAkademik: "2024/2025 Genap",
      tahunAkademikSebelum: "2024/2025 Ganjil",
      batasAwal: "2025-06-16",
      batasAkhir: "2025-06-30"
    },
    "entri-nilai-pasca": {
      keterangan: "Entri Nilai Pascasarjana Semester Genap 2024/2025",
      tahunAkademik: "2024/2025 Genap",
      tahunAkademikSebelum: "2024/2025 Ganjil",
      batasAwal: "2025-06-16",
      batasAkhir: "2025-06-30"
    },
    "entri-nilai-isbi": {
      keterangan: "Entri Nilai ISBI Semester Genap 2024/2025",
      tahunAkademik: "2024/2025 Genap",
      tahunAkademikSebelum: "2024/2025 Ganjil",
      batasAwal: "2025-06-16",
      batasAkhir: "2025-06-30"
    },
  };

  const handlePilihAktivitas = () => {
    if (!selectedAktivitas) {
      toast.error("Pilih aktivitas terlebih dahulu");
      return;
    }

    const data = aktivitasData[selectedAktivitas];
    if (data) {
      setKeterangan(data.keterangan);
      setTahunAkademik(data.tahunAkademik);
      setTahunAkademikSebelum(data.tahunAkademikSebelum);
      setBatasAwal(data.batasAwal);
      setBatasAkhir(data.batasAkhir);
      setShowForm(true);
    }
  };

  const handleUbah = () => {
    if (!keterangan || !tahunAkademik || !tahunAkademikSebelum || !batasAwal || !batasAkhir) {
      toast.error("Harap lengkapi semua field");
      return;
    }

    // Validasi tanggal
    const awal = new Date(batasAwal);
    const akhir = new Date(batasAkhir);
    
    if (akhir < awal) {
      toast.error("Batas akhir tidak boleh lebih awal dari batas awal");
      return;
    }

    toast.success("Batas aktivitas berhasil diubah");
    console.log({
      aktivitas: selectedAktivitas,
      keterangan,
      tahunAkademik,
      tahunAkademikSebelum,
      batasAwal,
      batasAkhir
    });
  };

  const handleReset = () => {
    setSelectedAktivitas("");
    setShowForm(false);
    setKeterangan("");
    setTahunAkademik("");
    setTahunAkademikSebelum("");
    setBatasAwal("");
    setBatasAkhir("");
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-gray-800">Ubah Batas Aktivitas</h1>
        <p className="text-gray-600">
          Atur batas waktu untuk berbagai aktivitas akademik
        </p>
      </div>

      {/* Selection Card */}
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-4">
            <div className="flex items-end gap-3">
              <div className="flex-1">
                <Label className="text-gray-700 mb-2 block">Aktivitas:</Label>
                <Select value={selectedAktivitas} onValueChange={(value) => setSelectedAktivitas(value as AktivitasType)}>
                  <SelectTrigger className="bg-white">
                    <SelectValue placeholder="--Pilih Transaksi--" />
                  </SelectTrigger>
                  <SelectContent>
                    {aktivitasOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button 
                onClick={handlePilihAktivitas}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Pilih
              </Button>
            </div>

            {!showForm && (
              <div className="bg-gray-100 border border-gray-300 rounded p-4 text-center text-gray-600">
                Please select an item in the list.
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Form Card */}
      {showForm && (
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-4">
              {/* Keterangan */}
              <div className="grid grid-cols-12 gap-4 items-center">
                <Label className="col-span-3 text-gray-700">Keterangan</Label>
                <Input
                  value={keterangan}
                  onChange={(e) => setKeterangan(e.target.value)}
                  className="col-span-9 bg-white"
                  placeholder="Masukkan keterangan"
                />
              </div>

              {/* Tahun Akademik */}
              <div className="grid grid-cols-12 gap-4 items-center">
                <Label className="col-span-3 text-gray-700">Tahun Akademik</Label>
                <Input
                  value={tahunAkademik}
                  onChange={(e) => setTahunAkademik(e.target.value)}
                  className="col-span-9 bg-white"
                  placeholder="Contoh: 2024/2025 Genap"
                />
              </div>

              {/* Tahun Akademik Sebelum */}
              <div className="grid grid-cols-12 gap-4 items-center">
                <Label className="col-span-3 text-gray-700">Tahun Akademik Sebelum</Label>
                <Input
                  value={tahunAkademikSebelum}
                  onChange={(e) => setTahunAkademikSebelum(e.target.value)}
                  className="col-span-9 bg-white"
                  placeholder="Contoh: 2024/2025 Ganjil"
                />
              </div>

              {/* Batas Awal */}
              <div className="grid grid-cols-12 gap-4 items-center">
                <Label className="col-span-3 text-gray-700">Batas Awal</Label>
                <div className="col-span-9 relative">
                  <Input
                    type="date"
                    value={batasAwal}
                    onChange={(e) => setBatasAwal(e.target.value)}
                    className="bg-white"
                  />
                  <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
              </div>

              {/* Batas Akhir */}
              <div className="grid grid-cols-12 gap-4 items-center">
                <Label className="col-span-3 text-gray-700">Batas Akhir</Label>
                <div className="col-span-9 relative">
                  <Input
                    type="date"
                    value={batasAkhir}
                    onChange={(e) => setBatasAkhir(e.target.value)}
                    className="bg-white"
                  />
                  <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-4">
                <Button 
                  onClick={handleUbah}
                  className="bg-green-600 hover:bg-green-700"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Ubah
                </Button>
                <Button 
                  onClick={handleReset}
                  variant="outline"
                  className="border-gray-300"
                >
                  Reset
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Info Card */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="pt-6">
          <div className="space-y-2 text-sm text-gray-700">
            <p className="flex items-start gap-2">
              <span className="text-blue-600">ℹ</span>
              <span>Pastikan batas waktu yang diatur sesuai dengan kalender akademik</span>
            </p>
            <p className="flex items-start gap-2">
              <span className="text-blue-600">ℹ</span>
              <span>Batas akhir harus lebih besar dari batas awal</span>
            </p>
            <p className="flex items-start gap-2">
              <span className="text-blue-600">ℹ</span>
              <span>Perubahan batas aktivitas akan berlaku segera setelah disimpan</span>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
