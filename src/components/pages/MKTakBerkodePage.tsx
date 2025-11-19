import { useState, useMemo } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { useFilter } from "../FilterContext";
import { FilterWarning } from "../FilterWarning";
import { getProdiName } from "../utils/prodiMapping";
import { allMKTakBerkodeData } from "../data/mkTakBerkodeData";
import { toast } from "sonner@2.0.3";

export function MKTakBerkodePage() {
  const { selectedProdi, selectedTahun } = useFilter();
  const [kodeMK, setKodeMK] = useState<{ [key: number]: string }>({});

  // Filter MK tak berkode by selected prodi
  const mkTakBerkodeData = useMemo(() => {
    if (!selectedProdi) return [];
    const prodiName = getProdiName(selectedProdi);
    return allMKTakBerkodeData.filter((mk) => mk.prodi === prodiName);
  }, [selectedProdi]);

  // Calculate statistics
  const totalMKTakBerkode = useMemo(() => mkTakBerkodeData.length, [mkTakBerkodeData]);

  // Check if filters are selected - AFTER all hooks
  if (!selectedProdi || !selectedTahun) {
    return <FilterWarning />;
  }

  const prodiName = getProdiName(selectedProdi);

  const handleKodeChange = (id: number, value: string) => {
    setKodeMK((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleSubmit = (mk: any) => {
    const kode = kodeMK[mk.id];
    if (!kode || kode.trim() === "") {
      toast.error("Kode mata kuliah tidak boleh kosong!");
      return;
    }

    // Simulate submit
    toast.success(`Kode "${kode}" berhasil disimpan untuk mata kuliah "${mk.nama}"`);
    console.log("Submit kode:", { mkId: mk.id, mkNama: mk.nama, kode });
    
    // Clear input after submit
    setKodeMK((prev) => ({
      ...prev,
      [mk.id]: "",
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-gray-900 mb-2">Laporan Mata Kuliah Tak Berkode</h1>
        <p className="text-gray-600">
          Daftar mata kuliah yang belum memiliki kode untuk Program Studi {prodiName}
        </p>
      </div>

      {/* Stats Card */}
      <Card className="p-4">
        <div className="flex items-center gap-3">
          <div className="bg-orange-100 p-3 rounded-lg">
            <AlertCircle className="w-5 h-5 text-orange-600" />
          </div>
          <div>
            <div className="text-sm text-gray-600">Total MK Tak Berkode</div>
            <div className="text-gray-900">{totalMKTakBerkode} Mata Kuliah</div>
          </div>
        </div>
      </Card>

      {/* Main Card */}
      <Card className="p-6">
        <div className="space-y-6">
          {/* Title */}
          <div className="text-center pb-4 border-b">
            <h2 className="text-gray-900 uppercase">
              Laporan Mata Kuliah Tak Berkode
            </h2>
            <p className="text-gray-600 mt-1">
              Program Studi {prodiName}
            </p>
          </div>

          {/* Table */}
          {mkTakBerkodeData.length === 0 ? (
            <div className="text-center py-12">
              <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <p className="text-gray-900 mb-2">Semua Mata Kuliah Sudah Berkode</p>
              <p className="text-sm text-gray-600">
                Tidak ada mata kuliah yang belum memiliki kode untuk prodi {prodiName}
              </p>
            </div>
          ) : (
            <div className="border rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-100">
                    <TableHead className="w-16 text-center">No</TableHead>
                    <TableHead>Mata Kuliah</TableHead>
                    <TableHead className="w-24 text-center">Semester</TableHead>
                    <TableHead className="w-20 text-center">SKS</TableHead>
                    <TableHead className="w-96">Masukkan Kode</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mkTakBerkodeData.map((mk, index) => (
                    <TableRow key={mk.id}>
                      <TableCell className="text-center">{index + 1}</TableCell>
                      <TableCell className="text-gray-900">{mk.nama}</TableCell>
                      <TableCell className="text-center text-gray-900">
                        {mk.semester}
                      </TableCell>
                      <TableCell className="text-center text-gray-900">
                        {mk.sks}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Input
                            placeholder="Masukkan kode mata kuliah..."
                            value={kodeMK[mk.id] || ""}
                            onChange={(e) => handleKodeChange(mk.id, e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                handleSubmit(mk);
                              }
                            }}
                            className="flex-1"
                          />
                          <Button
                            onClick={() => handleSubmit(mk)}
                            className="bg-blue-600 hover:bg-blue-700"
                          >
                            Submit
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}

          {/* Footer Info */}
          {mkTakBerkodeData.length > 0 && (
            <div className="pt-4 border-t">
              <div className="flex items-start gap-2 text-sm text-gray-600">
                <AlertCircle className="w-4 h-4 mt-0.5 text-orange-500 flex-shrink-0" />
                <p>
                  Masukkan kode mata kuliah yang sesuai untuk setiap mata kuliah yang belum berkode. 
                  Kode akan disimpan setelah Anda menekan tombol <span className="font-medium">Submit</span> atau tekan <span className="font-medium">Enter</span>.
                </p>
              </div>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
