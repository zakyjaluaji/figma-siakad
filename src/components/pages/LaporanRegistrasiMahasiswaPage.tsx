import { useState } from "react";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { FileText, FileSpreadsheet } from "lucide-react";
import { useFilter } from "../FilterContext";

type LaporanType = "registrasi" | "rekap" | "tak-registrasi" | null;

export function LaporanRegistrasiMahasiswaPage() {
  const { selectedProdi, selectedTahun } = useFilter();
  const [selectedLaporan, setSelectedLaporan] = useState<LaporanType>(null);

  // Mapping prodi slug ke nama lengkap
  const getProdiDisplayName = (slug: string): string => {
    const mapping: { [key: string]: string } = {
      "kriya": "S1 - Kriya",
      "seni-murni": "S1 - Seni Rupa Murni",
      "desain-komunikasi-visual": "S1 - Desain Komunikasi Visual",
      "film-dan-televisi": "S1 - Televisi dan Film",
      "fotografi": "S1 - Fotografi",
      "desain-interior": "S1 - Desain Interior",
      "desain-mode-batik": "S1 - Desain Mode",
      "animasi": "S1 - Animasi",
      "karawitan": "S1 - Seni Karawitan",
      "pedalangan": "S1 - Seni Pedalangan",
      "etnomusikologi": "S1 - Etnomusikologi",
      "teater": "S1 - Teater",
      "tari": "S1 - Seni Tari",
      "tata-kelola-seni": "S1 - Tata Kelola Seni",
      "koreografi": "S1 - Koreografi",
      "": "Semua Program Studi"
    };
    return mapping[slug] || slug;
  };

  // Data dummy untuk mahasiswa registrasi - KESELURUHAN ISI SURAKARTA
  const dataMahasiswaRegistrasi = [
    { 
      nim: "20210101", 
      nama: "ANDI WIJAYA", 
      tempatLahir: "Surakarta",
      tanggalLahir: "15-03-2003",
      jenisKelamin: "Laki-Laki",
      statusNikah: "Belum Kawin",
      agama: "Islam",
      dosenPA: "Dr. Ahmad Susanto, S.Sn., M.Sn 198001012005011001",
      ijazahTahun: "2021",
      namaOrtu: "Budi Hartono",
      alamatOrtu: "Jl. Mawar No.10, Rt.02, Rw.05, Kec.Jebres",
      totalSKS: 144,
      prodi: "S1 - Kriya"
    },
    { 
      nim: "20210102", 
      nama: "BUNGA LESTARI", 
      tempatLahir: "Semarang",
      tanggalLahir: "22-07-2003",
      jenisKelamin: "Perempuan",
      statusNikah: "Belum Kawin",
      agama: "Islam",
      dosenPA: "Dr. Ahmad Susanto, S.Sn., M.Sn 198001012005011001",
      ijazahTahun: "2021",
      namaOrtu: "Cahyo Pramono",
      alamatOrtu: "Jl. Melati Raya No.5, Rt.03, Rw.08",
      totalSKS: 140,
      prodi: "S1 - Kriya"
    },
    { 
      nim: "20210201", 
      nama: "CANDRA PERMANA", 
      tempatLahir: "Yogyakarta",
      tanggalLahir: "10-11-2003",
      jenisKelamin: "Laki-Laki",
      statusNikah: "Belum Kawin",
      agama: "Kristen",
      dosenPA: "Dra. Siti Rahayu, M.Sn 197805152006042001",
      ijazahTahun: "2021",
      namaOrtu: "Dwi Santoso",
      alamatOrtu: "Jl. Anggrek No.12, Rt.01, Rw.03, Kec.Laweyan",
      totalSKS: 138,
      prodi: "S1 - Seni Musik"
    },
    { 
      nim: "20210202", 
      nama: "DESI KARTIKA", 
      tempatLahir: "Solo",
      tanggalLahir: "05-02-2003",
      jenisKelamin: "Perempuan",
      statusNikah: "Belum Kawin",
      agama: "Islam",
      dosenPA: "Prof. Dr. Eko Nugroho, M.A 196907102000121001",
      ijazahTahun: "2021",
      namaOrtu: "Eko Prasetyo",
      alamatOrtu: "Jl. Dahlia No.8, Rt.04, Rw.10, Kec.Banjarsari",
      totalSKS: 142,
      prodi: "S1 - Seni Musik"
    },
    { 
      nim: "20210301", 
      nama: "ENDRA SAPUTRA", 
      tempatLahir: "Klaten",
      tanggalLahir: "18-09-2003",
      jenisKelamin: "Laki-Laki",
      statusNikah: "Belum Kawin",
      agama: "Islam",
      dosenPA: "Dr. Fitri Handayani, S.Sn., M.Sn 198203152008122001",
      ijazahTahun: "2021",
      namaOrtu: "Gunawan Susilo",
      alamatOrtu: "Jl. Kenanga No.15, Rt.02, Rw.06, Kec.Delanggu",
      totalSKS: 140,
      prodi: "S1 - Seni Rupa Murni"
    },
    { 
      nim: "20210302", 
      nama: "FITRI RAHAYU", 
      tempatLahir: "Boyolali",
      tanggalLahir: "30-04-2003",
      jenisKelamin: "Perempuan",
      statusNikah: "Belum Kawin",
      agama: "Islam",
      dosenPA: "Dr. Hendra Wijaya, M.Sn 197511202002121001",
      ijazahTahun: "2021",
      namaOrtu: "Hadi Pranoto",
      alamatOrtu: "Jl. Flamboyan No.20, Rt.05, Rw.12",
      totalSKS: 144,
      prodi: "S1 - Seni Rupa Murni"
    },
    { 
      nim: "20210401", 
      nama: "GILANG PRATAMA", 
      tempatLahir: "Wonogiri",
      tanggalLahir: "12-06-2003",
      jenisKelamin: "Laki-Laki",
      statusNikah: "Belum Kawin",
      agama: "Katholik",
      dosenPA: "Drs. Indra Setiyawan, M.A 196808252000031001",
      ijazahTahun: "2021",
      namaOrtu: "Iman Subroto",
      alamatOrtu: "Jl. Merpati No.7, Rt.03, Rw.07, Kec.Wuryantoro",
      totalSKS: 138,
      prodi: "S1 - Desain Interior"
    },
    { 
      nim: "20210402", 
      nama: "HANI NURJANAH", 
      tempatLahir: "Karanganyar",
      tanggalLahir: "25-12-2003",
      jenisKelamin: "Perempuan",
      statusNikah: "Belum Kawin",
      agama: "Islam",
      dosenPA: "Dr. Joko Purwanto, S.Sn., M.Sn 197912122005011002",
      ijazahTahun: "2021",
      namaOrtu: "Jatmiko Wibowo",
      alamatOrtu: "Jl. Cempaka No.18, Rt.06, Rw.14, Kec.Kebakkramat",
      totalSKS: 142,
      prodi: "S1 - Desain Interior"
    },
    { 
      nim: "20220101", 
      nama: "INDRA GUNAWAN", 
      tempatLahir: "Surakarta",
      tanggalLahir: "08-01-2004",
      jenisKelamin: "Laki-Laki",
      statusNikah: "Belum Kawin",
      agama: "Islam",
      dosenPA: "Dr. Kuncoro Adi, S.Sn., M.A 198005152005011002",
      ijazahTahun: "2022",
      namaOrtu: "Kadir Santoso",
      alamatOrtu: "Jl. Slamet Riyadi No.45, Rt.01, Rw.02",
      totalSKS: 120,
      prodi: "S1 - Televisi dan Film"
    },
    { 
      nim: "20220102", 
      nama: "JASMINE PUTRI", 
      tempatLahir: "Jakarta",
      tanggalLahir: "14-03-2004",
      jenisKelamin: "Perempuan",
      statusNikah: "Belum Kawin",
      agama: "Islam",
      dosenPA: "Dra. Linda Wijayanti, M.Sn 197805202006042001",
      ijazahTahun: "2022",
      namaOrtu: "Lukman Hakim",
      alamatOrtu: "Jl. Gatot Subroto No.88, Rt.05, Rw.10",
      totalSKS: 118,
      prodi: "S1 - Televisi dan Film"
    },
  ];

  // Data dummy untuk rekap registrasi - KESELURUHAN ISI SURAKARTA
  const dataRekapRegistrasi = {
    jenisKelamin: [
      { kategori: "Perempuan", jumlah: 892 },
      { kategori: "Laki-Laki", jumlah: 1108 },
    ],
    agama: [
      { kategori: "Islam", jumlah: 1756 },
      { kategori: "Katholik", jumlah: 98 },
      { kategori: "Kristen", jumlah: 124 },
      { kategori: "Hindu", jumlah: 15 },
      { kategori: "Buddha", jumlah: 7 },
    ],
    negara: [
      { kategori: "WNI", jumlah: 1980 },
      { kategori: "WNA", jumlah: 20 },
    ],
    ijazah: [
      { kategori: "SMA", jumlah: 1245 },
      { kategori: "SMK", jumlah: 743 },
      { kategori: "MA", jumlah: 12 },
    ],
    statusNikah: [
      { kategori: "Belum Kawin", jumlah: 1956 },
      { kategori: "Kawin", jumlah: 44 },
    ],
    pekerjaanOrtu: [
      { kategori: "Lainnya", jumlah: 245 },
      { kategori: "Buruh", jumlah: 156 },
      { kategori: "Wirausaha", jumlah: 312 },
      { kategori: "Wiraswasta", jumlah: 428 },
      { kategori: "Pedagang Besar", jumlah: 67 },
      { kategori: "Pedagang Kecil", jumlah: 189 },
      { kategori: "Karyawan Swasta", jumlah: 298 },
      { kategori: "PNS/TNI/Polri", jumlah: 178 },
      { kategori: "Petani", jumlah: 52 },
      { kategori: "Tidak bekerja", jumlah: 23 },
      { kategori: "Sudah Meninggal", jumlah: 34 },
      { kategori: "Pensiunan", jumlah: 18 },
    ],
    statusKerja: [
      { kategori: "Tidak Bekerja", jumlah: 1867 },
      { kategori: "Bekerja Part-time", jumlah: 112 },
      { kategori: "Bekerja Full-time", jumlah: 21 },
    ],
  };

  // Data dummy untuk mahasiswa tak registrasi - KESELURUHAN ISI SURAKARTA
  const dataMahasiswaTakRegistrasi = [
    {
      nim: "20190201",
      nama: "AGUS SETIAWAN",
      tempatLahir: "Surakarta",
      tanggalLahir: "15-08-2001",
      jenisKelamin: "Laki-laki",
      statusNikah: "Belum Kawin",
      agama: "Islam",
      dosenPA: "Dr. Kuncoro Adi, S.Sn., M.A 198005152005011002",
      ijazahTahun: "2019",
      namaOrtu: "Bambang Supriyadi",
      alamatOrtu: "Jl. Kembang Setaman No.25, Rt.05, Rw.08, Kec.Pasar Kliwon",
      angkatan: "2019",
      totalSKS: 128,
      prodi: "S1 - Kriya"
    },
    {
      nim: "20190202",
      nama: "BIMA SAKTI PRATAMA",
      tempatLahir: "Malang",
      tanggalLahir: "20-11-2001",
      jenisKelamin: "Laki-laki",
      statusNikah: "Belum Kawin",
      agama: "Islam",
      dosenPA: "Dra. Linda Wijayanti, M.Sn 197805202006042001",
      ijazahTahun: "2019",
      namaOrtu: "Cahyo Nugroho",
      alamatOrtu: "Jl. Surya Mandala No.12, Rt.03, Rw.06, Kec.Serengan",
      angkatan: "2019",
      totalSKS: 124,
      prodi: "S1 - Seni Musik"
    },
    {
      nim: "20200315",
      nama: "CITRA DEWI ANGGRAINI",
      tempatLahir: "Semarang",
      tanggalLahir: "05-05-2002",
      jenisKelamin: "Perempuan",
      statusNikah: "Belum Kawin",
      agama: "Kristen",
      dosenPA: "Dr. Ahmad Susanto, S.Sn., M.Sn 198001012005011001",
      ijazahTahun: "2020",
      namaOrtu: "Darmawan Budiman",
      alamatOrtu: "Jl. Veteran No.32, Rt.02, Rw.04, Kec.Laweyan",
      angkatan: "2020",
      totalSKS: 106,
      prodi: "S1 - Desain Komunikasi Visual"
    },
  ];

  // Filter data berdasarkan prodi yang dipilih
  const getFilteredData = (data: any[]) => {
    if (!selectedProdi || selectedProdi === "") {
      return data;
    }
    const prodiDisplayName = getProdiDisplayName(selectedProdi);
    return data.filter(item => item.prodi === prodiDisplayName);
  };

  const filteredMahasiswaRegistrasi = getFilteredData(dataMahasiswaRegistrasi);
  const filteredMahasiswaTakRegistrasi = getFilteredData(dataMahasiswaTakRegistrasi);

  const handleDownload = (type: LaporanType, format: 'pdf' | 'xlsx') => {
    console.log(`Downloading ${type} in ${format} format...`);
    alert(`Mengunduh ${type === 'registrasi' ? 'Mahasiswa Registrasi' : type === 'rekap' ? 'Rekap Registrasi' : 'Mahasiswa Tak Registrasi'} dalam format ${format.toUpperCase()}...`);
  };

  const renderPreview = () => {
    if (!selectedLaporan) {
      return null;
    }

    if (selectedLaporan === "registrasi") {
      return (
        <div className="bg-white p-8 space-y-6">
          {/* Header Kop Surat */}
          <div className="border-b-2 border-black pb-4">
            <div className="flex items-start gap-4">
              <div className="text-xs">Logo ISI</div>
              <div className="flex-1 text-center">
                <div className="text-sm">
                  KEMENTERIAN PENDIDIKAN TINGGI, SAINS, DAN TEKNOLOGI
                </div>
                <div className="text-sm">
                  <strong>INSTITUT SENI INDONESIA SURAKARTA</strong>
                </div>
                <div className="text-xs">
                  Jl. Ki Hajar Dewantara No. 19 Kentingan, Jebres, Surakarta (57126)
                </div>
                <div className="text-xs">
                  Telp. 0271-647658, Fax: 0271-646175
                </div>
              </div>
            </div>
          </div>

          {/* Judul Laporan */}
          <div className="text-center space-y-1">
            <h2 className="text-base">
              <strong>DAFTAR MAHASISWA REGISTRASI</strong>
            </h2>
            <h3 className="text-base">
              <strong>TAHUN AKADEMIK {selectedTahun ? selectedTahun.replace("-ganjil", " GANJIL").replace("-genap", " GENAP").replace(/-/g, "/") : "2024/2025"}</strong>
            </h3>
          </div>

          {/* Program Studi */}
          <div className="text-sm">
            <strong>Program Studi : {getProdiDisplayName(selectedProdi)}</strong>
          </div>

          {/* Tabel */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-black text-xs">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-black p-2 text-center" rowSpan={2}>No.</th>
                  <th className="border border-black p-2 text-center" rowSpan={2}>NIM<br/>NAMA</th>
                  <th className="border border-black p-2 text-center" rowSpan={2}>Tempat, Tanggal Lahir</th>
                  <th className="border border-black p-2 text-center" colSpan={2}>Jenis Kelamin<br/>Status Nikah</th>
                  <th className="border border-black p-2 text-center" rowSpan={2}>Agama</th>
                  <th className="border border-black p-2 text-center" rowSpan={2}>Dosen PA</th>
                  <th className="border border-black p-2 text-center" rowSpan={2}>Ijazah<br/>Tahun</th>
                  <th className="border border-black p-2 text-center" colSpan={2}>Nama Orang Tua<br/>Alamat Orang Tua</th>
                  <th className="border border-black p-2 text-center" rowSpan={2}>Total<br/>SKS</th>
                </tr>
              </thead>
              <tbody>
                {filteredMahasiswaRegistrasi.length > 0 ? (
                  filteredMahasiswaRegistrasi.map((mhs, idx) => (
                    <tr key={idx}>
                      <td className="border border-black p-2 text-center">{idx + 1}</td>
                      <td className="border border-black p-2">
                        <div>{mhs.nim}</div>
                        <div><strong>{mhs.nama}</strong></div>
                      </td>
                      <td className="border border-black p-2">{mhs.tempatLahir}, {mhs.tanggalLahir}</td>
                      <td className="border border-black p-2 text-center" colSpan={2}>
                        <div>{mhs.jenisKelamin}</div>
                        <div>{mhs.statusNikah}</div>
                      </td>
                      <td className="border border-black p-2 text-center">{mhs.agama}</td>
                      <td className="border border-black p-2 text-xs">{mhs.dosenPA}</td>
                      <td className="border border-black p-2 text-center">{mhs.ijazahTahun || "-"}</td>
                      <td className="border border-black p-2" colSpan={2}>
                        <div>{mhs.namaOrtu}</div>
                        <div className="text-xs">{mhs.alamatOrtu}</div>
                      </td>
                      <td className="border border-black p-2 text-center">{mhs.totalSKS}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={11} className="border border-black p-4 text-center text-gray-500">
                      Tidak ada data mahasiswa untuk prodi yang dipilih
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      );
    }

    if (selectedLaporan === "rekap") {
      return (
        <div className="bg-white p-8 space-y-6">
          {/* Header Kop Surat */}
          <div className="border-b-2 border-black pb-4">
            <div className="flex items-start gap-4">
              <div className="text-xs">Logo ISI</div>
              <div className="flex-1 text-center">
                <div className="text-sm">
                  KEMENTERIAN PENDIDIKAN TINGGI SAINS, DAN TEKNOLOGI
                </div>
                <div className="text-sm">
                  <strong>INSTITUT SENI INDONESIA SURAKARTA</strong>
                </div>
                <div className="text-xs italic">
                  Jl. Ki Hajar Dewantara No. 19 Kentingan, Jebres, Surakarta (57127)
                </div>
                <div className="text-xs italic">
                  Telp. 0271-647658, Fax. 0271-646175
                </div>
              </div>
            </div>
          </div>

          {/* Judul Laporan */}
          <div className="text-center space-y-2">
            <h2 className="text-base underline">
              <strong>REKAP JUMLAH MAHASISWA</strong>
            </h2>
            <div className="text-sm">
              <div>Program Studi : <strong>{getProdiDisplayName(selectedProdi)}</strong></div>
              <div>Tahun Akademik : <strong>{selectedTahun ? selectedTahun.replace("-ganjil", " GANJIL").replace("-genap", " GENAP").replace(/-/g, "/") : "2024/2025"}</strong></div>
            </div>
          </div>

          {/* Konten Rekap - 2 Kolom */}
          <div className="grid grid-cols-2 gap-8 text-sm mt-8">
            {/* Kolom Kiri */}
            <div className="space-y-6">
              {/* I. PER JENIS KELAMIN */}
              <div>
                <div className="mb-2"><strong>I. PER JENIS KELAMIN</strong></div>
                {dataRekapRegistrasi.jenisKelamin.map((item, idx) => (
                  <div key={idx} className="flex justify-between pl-4">
                    <span>{item.kategori}</span>
                    <span>: {item.jumlah}</span>
                  </div>
                ))}
              </div>

              {/* II. PER AGAMA */}
              <div>
                <div className="mb-2"><strong>II. PER AGAMA</strong></div>
                {dataRekapRegistrasi.agama.map((item, idx) => (
                  <div key={idx} className="flex justify-between pl-4">
                    <span>{item.kategori}</span>
                    <span>: {item.jumlah}</span>
                  </div>
                ))}
              </div>

              {/* III. PER NEGARA */}
              <div>
                <div className="mb-2"><strong>III. PER NEGARA</strong></div>
                {dataRekapRegistrasi.negara.map((item, idx) => (
                  <div key={idx} className="flex justify-between pl-4">
                    <span>{item.kategori}</span>
                    <span>: {item.jumlah}</span>
                  </div>
                ))}
              </div>

              {/* IV. PER IJAZAH */}
              <div>
                <div className="mb-2"><strong>IV. PER IJAZAH</strong></div>
                {dataRekapRegistrasi.ijazah.map((item, idx) => (
                  <div key={idx} className="flex justify-between pl-4">
                    <span>{item.kategori}</span>
                    <span>: {item.jumlah}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Kolom Kanan */}
            <div className="space-y-6">
              {/* V. PER STATUS NIKAH */}
              <div>
                <div className="mb-2"><strong>V. PER STATUS NIKAH</strong></div>
                {dataRekapRegistrasi.statusNikah.map((item, idx) => (
                  <div key={idx} className="flex justify-between pl-4">
                    <span>{item.kategori}</span>
                    <span>: {item.jumlah}</span>
                  </div>
                ))}
              </div>

              {/* VI. PER PEKERJAAN ORTU */}
              <div>
                <div className="mb-2"><strong>VI. PER PEKERJAAN ORTU</strong></div>
                {dataRekapRegistrasi.pekerjaanOrtu.map((item, idx) => (
                  <div key={idx} className="flex justify-between pl-4">
                    <span>{item.kategori}</span>
                    <span>: {item.jumlah}</span>
                  </div>
                ))}
              </div>

              {/* VII. PER STATUS KERJA */}
              <div>
                <div className="mb-2"><strong>VII. PER STATUS KERJA</strong></div>
                {dataRekapRegistrasi.statusKerja.map((item, idx) => (
                  <div key={idx} className="flex justify-between pl-4">
                    <span>{item.kategori}</span>
                    <span>: {item.jumlah}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (selectedLaporan === "tak-registrasi") {
      return (
        <div className="bg-white p-8 space-y-6">
          {/* Header Kop Surat */}
          <div className="border-b-2 border-black pb-4">
            <div className="flex items-start gap-4">
              <div className="text-xs">Logo ISI</div>
              <div className="flex-1 text-center">
                <div className="text-sm">
                  KEMENTERIAN PENDIDIKAN TINGGI, SAINS, DAN TEKNOLOGI
                </div>
                <div className="text-sm">
                  <strong>INSTITUT SENI INDONESIA SURAKARTA</strong>
                </div>
                <div className="text-xs italic">
                  Jl. Ki Hajar Dewantara No. 19 Kentingan, Jebres, Surakarta (57127)
                </div>
                <div className="text-xs italic">
                  Telp. 0271-647658, Fax. 0271-646175
                </div>
              </div>
            </div>
          </div>

          {/* Judul Laporan */}
          <div className="text-center space-y-1">
            <h2 className="text-base">
              <strong>DAFTAR MAHASISWA TIDAK REGISTRASI</strong>
            </h2>
            <h3 className="text-base">
              <strong>PROGRAM STUDI {getProdiDisplayName(selectedProdi).toUpperCase()}</strong>
            </h3>
            <h3 className="text-base">
              <strong>TAHUN AKADEMIK {selectedTahun ? selectedTahun.replace("-ganjil", " GANJIL").replace("-genap", " GENAP").replace(/-/g, "/") : "2024/2025 GANJIL"}</strong>
            </h3>
          </div>

          {/* Tabel */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-black text-xs">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-black p-2 text-center" rowSpan={2}>No.</th>
                  <th className="border border-black p-2 text-center" rowSpan={2}>NIM<br/>Nama</th>
                  <th className="border border-black p-2 text-center" rowSpan={2}>Tempat,<br/>Tanggal<br/>Lahir</th>
                  <th className="border border-black p-2 text-center" colSpan={2}>Jenis<br/>Kelamin<br/>Status<br/>Nikah</th>
                  <th className="border border-black p-2 text-center" rowSpan={2}>Agama</th>
                  <th className="border border-black p-2 text-center" rowSpan={2}>Dosen PA</th>
                  <th className="border border-black p-2 text-center" rowSpan={2}>Ijazah<br/>Tahun</th>
                  <th className="border border-black p-2 text-center" colSpan={2}>Nama Orang Tua<br/>Alamat Orang<br/>Tua</th>
                  <th className="border border-black p-2 text-center" rowSpan={2}>Angkatan</th>
                  <th className="border border-black p-2 text-center" rowSpan={2}>Total<br/>SKS</th>
                </tr>
              </thead>
              <tbody>
                {filteredMahasiswaTakRegistrasi.length > 0 ? (
                  filteredMahasiswaTakRegistrasi.map((mhs, idx) => (
                    <tr key={idx}>
                      <td className="border border-black p-2 text-center">{idx + 1}</td>
                      <td className="border border-black p-2">
                        <div>{mhs.nim}</div>
                        <div><strong>{mhs.nama}</strong></div>
                      </td>
                      <td className="border border-black p-2">{mhs.tempatLahir}, {mhs.tanggalLahir}</td>
                      <td className="border border-black p-2 text-center" colSpan={2}>
                        <div>{mhs.jenisKelamin}</div>
                        <div>{mhs.statusNikah}</div>
                      </td>
                      <td className="border border-black p-2 text-center">{mhs.agama}</td>
                      <td className="border border-black p-2 text-xs">{mhs.dosenPA}</td>
                      <td className="border border-black p-2 text-center">{mhs.ijazahTahun || "-"}</td>
                      <td className="border border-black p-2" colSpan={2}>
                        <div>{mhs.namaOrtu}</div>
                        <div className="text-xs">{mhs.alamatOrtu}</div>
                      </td>
                      <td className="border border-black p-2 text-center">{mhs.angkatan}</td>
                      <td className="border border-black p-2 text-center">{mhs.totalSKS}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={12} className="border border-black p-4 text-center text-gray-500">
                      Tidak ada data mahasiswa untuk prodi yang dipilih
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      );
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-gray-800">Laporan Registrasi Mahasiswa</h1>
        <p className="text-gray-600">
          Pilih jenis laporan untuk melihat preview dan mengunduh data keseluruhan mahasiswa ISI Surakarta
        </p>
      </div>

      {/* Simple Buttons */}
      <div className="flex flex-wrap gap-3">
        <Button
          onClick={() => setSelectedLaporan('registrasi')}
          className="bg-blue-600 hover:bg-blue-700 px-6 py-5 text-white"
        >
          Cetak Mahasiswa Registrasi
        </Button>
        <Button
          onClick={() => setSelectedLaporan('rekap')}
          className="bg-green-600 hover:bg-green-700 px-6 py-5 text-white"
        >
          Rekap Mahasiswa Registrasi
        </Button>
        <Button
          onClick={() => setSelectedLaporan('tak-registrasi')}
          className="bg-red-600 hover:bg-red-700 px-6 py-5 text-white"
        >
          Cetak Mahasiswa Tidak Registrasi
        </Button>
      </div>

      {/* Preview Area */}
      {selectedLaporan && (
        <Card>
          <CardContent className="pt-6">
            {/* Preview Content */}
            {renderPreview()}

            {/* Download Options - Bottom Right */}
            <div className="flex justify-end gap-2 mt-6">
              <Button
                onClick={() => handleDownload(selectedLaporan, 'pdf')}
                variant="outline"
                size="sm"
              >
                <FileText className="mr-2 h-4 w-4 text-red-600" />
                Download PDF
              </Button>
              <Button
                onClick={() => handleDownload(selectedLaporan, 'xlsx')}
                variant="outline"
                size="sm"
              >
                <FileSpreadsheet className="mr-2 h-4 w-4 text-green-600" />
                Download XLSX
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Empty State */}
      {!selectedLaporan && (
        <Card className="py-20">
          <CardContent>
            <div className="flex items-center justify-center text-gray-400">
              <div className="text-center space-y-2">
                <FileText className="h-16 w-16 mx-auto opacity-20" />
                <p>Pilih jenis laporan untuk melihat preview</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
