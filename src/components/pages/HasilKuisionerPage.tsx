import { useState } from "react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Badge } from "../ui/badge";
import { FileText, Printer } from "lucide-react";
import { useFilter } from "../FilterContext";
import { toast } from "sonner@2.0.3";
import { RekapKuisionerDialog } from "./RekapKuisionerDialog";

interface KuisionerData {
  id: number;
  kodeMakul: string;
  mataKuliah: string;
  kelas: string;
  dosenPengampu: string;
  jenjang: string;
  score: number;
  totalMahasiswa: number;
  mahasiswaTelahMengisi: number;
  prodi: string;
  prodiNama: string;
}

export function HasilKuisionerPage() {
  const { selectedProdi, selectedTahun } = useFilter();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedKuisioner, setSelectedKuisioner] = useState<KuisionerData | null>(null);
  
  // Data dummy kuisioner
  const allKuisionerData: KuisionerData[] = [
    // Kriya
    {
      id: 1,
      kodeMakul: "241470101101",
      mataKuliah: "Agama",
      kelas: "A",
      dosenPengampu: "Jiyanto, S.Pd.I., M.Pd.I.",
      jenjang: "S1",
      score: 4.2,
      totalMahasiswa: 49,
      mahasiswaTelahMengisi: 45,
      prodi: "kriya",
      prodiNama: "Kriya"
    },
    {
      id: 2,
      kodeMakul: "241470101101",
      mataKuliah: "Agama",
      kelas: "C",
      dosenPengampu: "Rahayu Adi Prabowo, S.Sn., M.Sn",
      jenjang: "S1",
      score: 4.5,
      totalMahasiswa: 1,
      mahasiswaTelahMengisi: 1,
      prodi: "kriya",
      prodiNama: "Kriya"
    },
    {
      id: 3,
      kodeMakul: "241470101104",
      mataKuliah: "Bahasa Indonesia",
      kelas: "A",
      dosenPengampu: "Dr. Ana Rosmiati, S.Pd, M.Hum",
      jenjang: "S1",
      score: 4.8,
      totalMahasiswa: 50,
      mahasiswaTelahMengisi: 48,
      prodi: "kriya",
      prodiNama: "Kriya"
    },
    {
      id: 4,
      kodeMakul: "IS1472103",
      mataKuliah: "Bahasa Inggris",
      kelas: "A",
      dosenPengampu: "Devi Nirmala Muthia Sayekti, S.S., M.A.",
      jenjang: "S1",
      score: 4.3,
      totalMahasiswa: 1,
      mahasiswaTelahMengisi: 1,
      prodi: "kriya",
      prodiNama: "Kriya"
    },
    {
      id: 5,
      kodeMakul: "241470201101",
      mataKuliah: "Bahasa Inggris",
      kelas: "A",
      dosenPengampu: "Devi Nirmala Muthia Sayekti, S.S., M.A.",
      jenjang: "S1",
      score: 4.6,
      totalMahasiswa: 50,
      mahasiswaTelahMengisi: 47,
      prodi: "kriya",
      prodiNama: "Kriya"
    },
    {
      id: 6,
      kodeMakul: "241470401106",
      mataKuliah: "Ergonomi",
      kelas: "A",
      dosenPengampu: "Drs. Kusmadi, M.Sn",
      jenjang: "S1",
      score: 4.4,
      totalMahasiswa: 35,
      mahasiswaTelahMengisi: 32,
      prodi: "kriya",
      prodiNama: "Kriya"
    },
    {
      id: 7,
      kodeMakul: "241470201102",
      mataKuliah: "Estetika Nusantara",
      kelas: "A",
      dosenPengampu: "Rahayu Adi Prabowo, S.Sn., M.Sn",
      jenjang: "S1",
      score: 4.7,
      totalMahasiswa: 35,
      mahasiswaTelahMengisi: 34,
      prodi: "kriya",
      prodiNama: "Kriya"
    },
    {
      id: 8,
      kodeMakul: "SR1471101",
      mataKuliah: "Etika Profesi dan HKI",
      kelas: "A",
      dosenPengampu: "Ageng Satria Pamungkas, M.Pd.",
      jenjang: "S1",
      score: 4.1,
      totalMahasiswa: 9,
      mahasiswaTelahMengisi: 8,
      prodi: "kriya",
      prodiNama: "Kriya"
    },
    // Seni Rupa Murni
    {
      id: 9,
      kodeMakul: "241410101101",
      mataKuliah: "Gambar Dasar",
      kelas: "A",
      dosenPengampu: "Drs. Suwarno Wisetrotomo, M.Hum",
      jenjang: "S1",
      score: 4.5,
      totalMahasiswa: 45,
      mahasiswaTelahMengisi: 42,
      prodi: "seni-murni",
      prodiNama: "Seni Rupa Murni"
    },
    {
      id: 10,
      kodeMakul: "241410201103",
      mataKuliah: "Sejarah Seni Rupa",
      kelas: "A",
      dosenPengampu: "Dr. Dharsono Sony Kartika, M.Sn",
      jenjang: "S1",
      score: 4.6,
      totalMahasiswa: 40,
      mahasiswaTelahMengisi: 38,
      prodi: "seni-murni",
      prodiNama: "Seni Rupa Murni"
    },
    // Seni Musik
    {
      id: 11,
      kodeMakul: "241220101104",
      mataKuliah: "Teori Musik Dasar",
      kelas: "A",
      dosenPengampu: "Drs. Suraji, M.Hum",
      jenjang: "S1",
      score: 4.4,
      totalMahasiswa: 38,
      mahasiswaTelahMengisi: 35,
      prodi: "seni-musik",
      prodiNama: "Seni Musik"
    },
    {
      id: 12,
      kodeMakul: "241220201105",
      mataKuliah: "Harmoni",
      kelas: "A",
      dosenPengampu: "Dr. Andre Indrawan, M.Hum, M.Mus",
      jenjang: "S1",
      score: 4.7,
      totalMahasiswa: 42,
      mahasiswaTelahMengisi: 40,
      prodi: "seni-musik",
      prodiNama: "Seni Musik"
    },
    // DKV
    {
      id: 13,
      kodeMakul: "241450101102",
      mataKuliah: "Dasar Desain",
      kelas: "A",
      dosenPengampu: "Drs. Bedjo Riyanto, M.Hum",
      jenjang: "S1",
      score: 4.3,
      totalMahasiswa: 50,
      mahasiswaTelahMengisi: 48,
      prodi: "dkv",
      prodiNama: "Desain Komunikasi Visual"
    },
    {
      id: 14,
      kodeMakul: "241450201104",
      mataKuliah: "Tipografi",
      kelas: "A",
      dosenPengampu: "Drs. Aming Prayitno, M.Sn",
      jenjang: "S1",
      score: 4.8,
      totalMahasiswa: 45,
      mahasiswaTelahMengisi: 44,
      prodi: "dkv",
      prodiNama: "Desain Komunikasi Visual"
    },
  ];

  // Filter data berdasarkan prodi yang dipilih
  const getFilteredData = () => {
    if (!selectedProdi) return allKuisionerData;
    
    // Mapping untuk prodi slug ke prodi ID
    const prodiMapping: { [key: string]: string[] } = {
      "seni-murni": ["seni-murni"],
      "kriya": ["kriya"],
      "dkv": ["dkv"],
      "desain-interior": ["desain-interior"],
      "seni-musik": ["seni-musik"],
      "etnomusikologi": ["etnomusikologi"],
      "seni-tari": ["seni-tari"],
      "seni-teater": ["seni-teater"],
      "televisi-film": ["televisi-film"],
      "fotografi": ["fotografi"],
      "seni-pedalangan": ["seni-pedalangan"],
      "karawitan": ["karawitan"],
      "desain-fashion": ["desain-fashion"],
      "batik": ["batik"],
      "magister-penciptaan-seni": ["magister-penciptaan-seni"]
    };

    const allowedProdi = prodiMapping[selectedProdi] || [];
    return allKuisionerData.filter(item => allowedProdi.includes(item.prodi));
  };

  const filteredData = getFilteredData();

  // Hitung rata-rata score
  const calculateAverageScore = () => {
    if (filteredData.length === 0) return 0;
    const totalScore = filteredData.reduce((sum, item) => sum + item.score, 0);
    return (totalScore / filteredData.length).toFixed(2);
  };

  // Hitung total mahasiswa dan yang sudah mengisi
  const calculateTotals = () => {
    const totalMahasiswa = filteredData.reduce((sum, item) => sum + item.totalMahasiswa, 0);
    const totalSudahMengisi = filteredData.reduce((sum, item) => sum + item.mahasiswaTelahMengisi, 0);
    return { totalMahasiswa, totalSudahMengisi };
  };

  const handleCetak = () => {
    toast.info("Mencetak laporan kuisioner...");
    // Logic untuk print/download PDF
  };

  const handleLihatDetail = (kuisioner: KuisionerData) => {
    setSelectedKuisioner(kuisioner);
    setDialogOpen(true);
  };

  // Get semester dari tahun akademik
  const getSemester = () => {
    if (!selectedTahun) return "Ganjil";
    return selectedTahun.includes("Ganjil") ? "Ganjil" : "Genap";
  };

  // Get nama prodi
  const getNamaProdi = () => {
    const prodiNames: { [key: string]: string } = {
      "seni-murni": "Seni Rupa Murni",
      "kriya": "Kriya",
      "dkv": "Desain Komunikasi Visual",
      "desain-interior": "Desain Interior",
      "seni-musik": "Seni Musik",
      "etnomusikologi": "Etnomusikologi",
      "seni-tari": "Seni Tari",
      "seni-teater": "Seni Teater",
      "televisi-film": "Televisi dan Film",
      "fotografi": "Fotografi",
      "seni-pedalangan": "Seni Pedalangan",
      "karawitan": "Karawitan",
      "desain-fashion": "Desain Fashion",
      "batik": "Batik",
      "magister-penciptaan-seni": "Magister Penciptaan dan Pengkajian Seni"
    };

    return selectedProdi ? prodiNames[selectedProdi] : "Semua Prodi";
  };

  const totals = calculateTotals();

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-gray-800">Tingkat Kepuasan Mahasiswa</h1>
        <p className="text-gray-600">
          Hasil kuisioner kepuasan mahasiswa terhadap perkuliahan
        </p>
      </div>

      {/* Info Card */}
      <Card>
        <CardHeader>
          <CardTitle className="text-center">TINGKAT KEPUASAN MAHASISWA</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-3 text-gray-700">Semester</div>
            <div className="col-span-9">: {getSemester()}</div>
            
            <div className="col-span-3 text-gray-700">Tahun Ajaran</div>
            <div className="col-span-9">: {selectedTahun || "2025/2026"}</div>
            
            <div className="col-span-3 text-gray-700">Prodi</div>
            <div className="col-span-9">: {getNamaProdi()}</div>
          </div>

          <div className="flex justify-center pt-2">
            <Button 
              onClick={handleCetak}
              variant="outline"
              className="border-gray-400"
            >
              <Printer className="w-4 h-4 mr-2" />
              Cetak
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Table Card */}
      <Card>
        <CardContent className="pt-6">
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50">
                  <TableHead className="text-center w-12">No</TableHead>
                  <TableHead>Kode Makul</TableHead>
                  <TableHead>Mata Kuliah</TableHead>
                  <TableHead className="text-center w-16">Kelas</TableHead>
                  <TableHead>Dosen Pengampu</TableHead>
                  <TableHead className="text-center w-20">Jenjang</TableHead>
                  <TableHead className="text-center w-20">Rekap</TableHead>
                  <TableHead className="text-center w-20">Score</TableHead>
                  <TableHead className="text-center">Total Mahasiswa</TableHead>
                  <TableHead className="text-center">Mahasiswa Telah Mengisi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredData.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={10} className="text-center py-8 text-gray-500">
                      Tidak ada data kuisioner
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredData.map((item, index) => (
                    <TableRow key={item.id}>
                      <TableCell className="text-center">{index + 1}</TableCell>
                      <TableCell>{item.kodeMakul}</TableCell>
                      <TableCell>{item.mataKuliah}</TableCell>
                      <TableCell className="text-center">{item.kelas}</TableCell>
                      <TableCell>{item.dosenPengampu}</TableCell>
                      <TableCell className="text-center">
                        <Badge variant="outline" className="border-blue-300 text-blue-700">
                          {item.jenjang}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        <button
                          onClick={() => handleLihatDetail(item)}
                          className="text-blue-600 hover:underline"
                        >
                          Lihat
                        </button>
                      </TableCell>
                      <TableCell className="text-center">
                        {item.score.toFixed(2)}
                      </TableCell>
                      <TableCell className="text-center">{item.totalMahasiswa}</TableCell>
                      <TableCell className="text-center">{item.mahasiswaTelahMengisi}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Rata-rata Score Prodi */}
      {filteredData.length > 0 && (
        <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg p-4 shadow-sm border border-blue-100">
                <div className="text-sm text-gray-600 mb-1">Rata-rata Score Prodi</div>
                <div className="text-3xl text-blue-600">
                  {calculateAverageScore()}
                </div>
                <div className="text-xs text-gray-500 mt-1">dari skala 5.00</div>
              </div>

              <div className="bg-white rounded-lg p-4 shadow-sm border border-blue-100">
                <div className="text-sm text-gray-600 mb-1">Total Mahasiswa</div>
                <div className="text-3xl text-gray-800">
                  {totals.totalMahasiswa}
                </div>
                <div className="text-xs text-gray-500 mt-1">mahasiswa terdaftar</div>
              </div>

              <div className="bg-white rounded-lg p-4 shadow-sm border border-blue-100">
                <div className="text-sm text-gray-600 mb-1">Sudah Mengisi</div>
                <div className="text-3xl text-green-600">
                  {totals.totalSudahMengisi}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {totals.totalMahasiswa > 0 
                    ? `${((totals.totalSudahMengisi / totals.totalMahasiswa) * 100).toFixed(1)}% partisipasi`
                    : "0% partisipasi"
                  }
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Info Note */}
      <Card className="bg-amber-50 border-amber-200">
        <CardContent className="pt-6">
          <div className="flex gap-3">
            <FileText className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="space-y-2 text-sm text-gray-700">
              <p>
                <strong>Catatan:</strong>
              </p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>Score kuisioner menggunakan skala 1-5 (1: Sangat Tidak Puas, 5: Sangat Puas)</li>
                <li>Klik "Lihat" pada kolom Rekap untuk melihat detail hasil kuisioner per mata kuliah</li>
                <li>Data ditampilkan berdasarkan filter Program Studi dan Tahun Akademik yang dipilih</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Dialog Rekap Kuisioner */}
      {selectedKuisioner && (
        <RekapKuisionerDialog
          open={dialogOpen}
          onOpenChange={setDialogOpen}
          data={{
            semester: getSemester(),
            tahunAjaran: selectedTahun || "2024/2025",
            mataKuliah: selectedKuisioner.mataKuliah,
            prodi: selectedKuisioner.prodiNama,
            dosen: selectedKuisioner.dosenPengampu
          }}
        />
      )}
    </div>
  );
}
