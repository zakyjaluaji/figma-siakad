import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { toast } from "sonner@2.0.3";
import { Save, CheckCircle, AlertCircle } from "lucide-react";

interface SemesterConfig {
  jenis: "Ganjil" | "Genap";
  tahunAkademik: string;
}

interface SemesterSettings {
  semesterAktif: SemesterConfig;
  semesterSebelum: SemesterConfig;
  semesterKKN: SemesterConfig;
  semesterWisuda: SemesterConfig;
}

export function UbahSemesterAktifPage() {
  // Initial settings
  const [settings, setSettings] = useState<SemesterSettings>({
    semesterAktif: { jenis: "Ganjil", tahunAkademik: "2024/2025" },
    semesterSebelum: { jenis: "Genap", tahunAkademik: "2023/2024" },
    semesterKKN: { jenis: "Genap", tahunAkademik: "2023/2024" },
    semesterWisuda: { jenis: "Ganjil", tahunAkademik: "2024/2025" },
  });

  // Temporary form state
  const [formData, setFormData] = useState<SemesterSettings>(settings);
  const [isConfirmDialogOpen, setIsConfirmDialogOpen] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  // Generate tahun akademik options (5 tahun ke depan)
  const generateTahunAkademik = () => {
    const currentYear = 2024;
    const options = [];
    for (let i = -2; i <= 2; i++) {
      const year = currentYear + i;
      options.push(`${year}/${year + 1}`);
    }
    return options;
  };

  const tahunAkademikOptions = generateTahunAkademik();

  const handleInputChange = (
    type: keyof SemesterSettings,
    field: keyof SemesterConfig,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      [type]: {
        ...prev[type],
        [field]: value,
      },
    }));
    setHasChanges(true);
  };

  const handleSave = () => {
    setIsConfirmDialogOpen(true);
  };

  const handleConfirmSave = () => {
    setSettings(formData);
    setHasChanges(false);
    setIsConfirmDialogOpen(false);
    toast.success("Pengaturan semester berhasil disimpan!");
  };

  const handleReset = () => {
    setFormData(settings);
    setHasChanges(false);
    toast.info("Perubahan dibatalkan");
  };

  const semesterTypes = [
    { key: "semesterAktif" as keyof SemesterSettings, label: "Semester Aktif" },
    { key: "semesterSebelum" as keyof SemesterSettings, label: "Semester Sebelum" },
    { key: "semesterKKN" as keyof SemesterSettings, label: "Semester KKN" },
    { key: "semesterWisuda" as keyof SemesterSettings, label: "Semester Wisuda" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-gray-900 mb-2">Ubah Semester Aktif</h2>
        <p className="text-sm text-gray-600">
          Kelola pengaturan semester aktif untuk berbagai keperluan akademik
        </p>
      </div>

      {/* Alert Info */}
      {hasChanges && (
        <Card className="p-4 bg-yellow-50 border-yellow-200">
          <div className="flex gap-3">
            <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-yellow-900 mb-1">Perubahan Belum Disimpan</div>
              <p className="text-sm text-yellow-800">
                Anda memiliki perubahan yang belum disimpan. Klik "Simpan" untuk menerapkan
                atau "Batal" untuk membatalkan.
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Table */}
      <Card>
        <div className="p-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[200px]">Jenis</TableHead>
                <TableHead className="w-[200px]">Semester</TableHead>
                <TableHead>Tahun Akademik</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {semesterTypes.map((type) => {
                const currentValue = formData[type.key];
                return (
                  <TableRow key={type.key}>
                    <TableCell>{type.label}</TableCell>
                    <TableCell>
                      <Select
                        value={currentValue.jenis}
                        onValueChange={(value) =>
                          handleInputChange(type.key, "jenis", value)
                        }
                      >
                        <SelectTrigger className="w-[180px]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Ganjil">Ganjil</SelectItem>
                          <SelectItem value="Genap">Genap</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell>
                      <Select
                        value={currentValue.tahunAkademik}
                        onValueChange={(value) =>
                          handleInputChange(type.key, "tahunAkademik", value)
                        }
                      >
                        <SelectTrigger className="w-[180px]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {tahunAkademikOptions.map((tahun) => (
                            <SelectItem key={tahun} value={tahun}>
                              {tahun}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>

          {/* Action Buttons */}
          <div className="flex justify-end gap-2 mt-6 pt-6 border-t">
            {hasChanges && (
              <Button variant="outline" onClick={handleReset}>
                Batal
              </Button>
            )}
            <Button
              onClick={handleSave}
              disabled={!hasChanges}
              className="bg-blue-600 hover:bg-blue-700"
            >
              <Save className="w-4 h-4 mr-2" />
              Simpan
            </Button>
          </div>
        </div>
      </Card>

      {/* Info Card */}
      <Card className="p-4 bg-blue-50 border-blue-200">
        <div className="text-sm text-blue-900">
          <p className="mb-2">Informasi:</p>
          <ul className="list-disc list-inside space-y-1 text-blue-800">
            <li>Perubahan semester akan mempengaruhi seluruh sistem akademik</li>
            <li>Pastikan semester yang dipilih sudah sesuai dengan kalender akademik</li>
            <li>Hanya superadmin yang dapat mengubah pengaturan semester</li>
          </ul>
        </div>
      </Card>

      {/* Confirmation Dialog */}
      <Dialog open={isConfirmDialogOpen} onOpenChange={setIsConfirmDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Konfirmasi Perubahan Semester</DialogTitle>
            <DialogDescription>
              Pastikan perubahan yang akan disimpan sudah benar
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3">
            {semesterTypes.map((type) => {
              const currentValue = formData[type.key];
              const originalValue = settings[type.key];
              const isChanged =
                currentValue.jenis !== originalValue.jenis ||
                currentValue.tahunAkademik !== originalValue.tahunAkademik;

              if (!isChanged) return null;

              return (
                <Card key={type.key} className="p-4">
                  <div className="text-sm text-gray-900 mb-2">{type.label}</div>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-gray-600">
                      {originalValue.jenis} {originalValue.tahunAkademik}
                    </span>
                    <span className="text-gray-400">→</span>
                    <span className="text-blue-600">
                      {currentValue.jenis} {currentValue.tahunAkademik}
                    </span>
                  </div>
                </Card>
              );
            })}
          </div>

          <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
            <div className="flex gap-2">
              <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-yellow-800">
                Perubahan akan mempengaruhi seluruh sistem. Pastikan data sudah benar sebelum
                menyimpan.
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsConfirmDialogOpen(false)}>
              Batal
            </Button>
            <Button onClick={handleConfirmSave} className="bg-blue-600 hover:bg-blue-700">
              <CheckCircle className="w-4 h-4 mr-2" />
              Simpan
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
