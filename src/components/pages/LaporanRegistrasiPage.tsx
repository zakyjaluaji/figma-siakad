import { useState } from "react";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { FileText, FileSpreadsheet } from "lucide-react";

type LaporanType = "registrasi" | "rekap" | "tak-registrasi" | null;

export function LaporanRegistrasiPage() {
  const [selectedLaporan, setSelectedLaporan] = useState<LaporanType>(null);

  // Data dummy untuk mahasiswa registrasi
  const dataMahasiswaRegistrasi = [
    { 
      nim: "20210101", 
      nama: "ANDI WIJAYA", 
      tempatLahir: "Surakarta",
      tanggalLahir: "15-03-1999",
      jenisKelamin: "Laki-Laki",
      statusNikah: "Belum Kawin",
      agama: "Islam",
      dosenPA: "Dr. Ahmad Susanto, S.Sn., M.Sn 198001012005011001",
      ijazahTahun: "2021",
      namaOrtu: "Budi Hartono",
      alamatOrtu: "Jl. Mawar No.10, Rt.02, Rw.05, Kec.Jebres",
      totalSKS: 380
    },
    { 
      nim: "20210102", 
      nama: "BUNGA LESTARI", 
      tempatLahir: "Semarang",
      tanggalLahir: "22-07-1999",
      jenisKelamin: "Perempuan",
      statusNikah: "Belum Kawin",
      agama: "Islam",
      dosenPA: "Dr. Ahmad Susanto, S.Sn., M.Sn 198001012005011001",
      ijazahTahun: "2021",
      namaOrtu: "Cahyo Pramono",
      alamatOrtu: "Jl. Melati Raya No.5, Rt.03, Rw.08",
      totalSKS: 372
    },
    { 
      nim: "20210103", 
      nama: "CANDRA PERMANA", 
      tempatLahir: "Yogyakarta",
      tanggalLahir: "10-11-1999",
      jenisKelamin: "Laki-Laki",
      statusNikah: "Belum Kawin",
      agama: "Kristen",
      dosenPA: "Dra. Siti Rahayu, M.Sn 197805152006042001",
      ijazahTahun: "2021",
      namaOrtu: "Dwi Santoso",
      alamatOrtu: "Jl. Anggrek No.12, Rt.01, Rw.03, Kec.Laweyan",
      totalSKS: 360
    },
    { 
      nim: "20210104", 
      nama: "DESI KARTIKA", 
      tempatLahir: "Solo",
      tanggalLahir: "05-02-2000",
      jenisKelamin: "Perempuan",
      statusNikah: "Belum Kawin",
      agama: "Islam",
      dosenPA: "Prof. Dr. Eko Nugroho, M.A 196907102000121001",
      ijazahTahun: "2021",
      namaOrtu: "Eko Prasetyo",
      alamatOrtu: "Jl. Dahlia No.8, Rt.04, Rw.10, Kec.Banjarsari",
      totalSKS: 346
    },
    { 
      nim: "20210105", 
      nama: "FAHRI RAMADHAN", 
      tempatLahir: "Klaten",
      tanggalLahir: "18-09-1999",
      jenisKelamin: "Laki-Laki",
      statusNikah: "Belum Kawin",
      agama: "Islam",
      dosenPA: "Dr. Fitri Handayani, S.Sn., M.Sn 198203152008122001",
      ijazahTahun: "2021",
      namaOrtu: "Gunawan Susilo",
      alamatOrtu: "Jl. Kenanga No.15, Rt.02, Rw.06, Kec.Delanggu",
      totalSKS: 376
    },
    { 
      nim: "20210106", 
      nama: "GITA PURNAMA", 
      tempatLahir: "Boyolali",
      tanggalLahir: "30-04-2000",
      jenisKelamin: "Perempuan",
      statusNikah: "Belum Kawin",
      agama: "Islam",
      dosenPA: "Dr. Hendra Wijaya, M.Sn 197511202002121001",
      ijazahTahun: "2021",
      namaOrtu: "Hadi Pranoto",
      alamatOrtu: "Jl. Flamboyan No.20, Rt.05, Rw.12",
      totalSKS: 376
    },
    { 
      nim: "20210107", 
      nama: "HENDRA KUSUMA", 
      tempatLahir: "Wonogiri",
      tanggalLahir: "12-06-1999",
      jenisKelamin: "Laki-Laki",
      statusNikah: "Belum Kawin",
      agama: "Katholik",
      dosenPA: "Drs. Indra Setiyawan, M.A 196808252000031001",
      ijazahTahun: "2021",
      namaOrtu: "Iman Subroto",
      alamatOrtu: "Jl. Merpati No.7, Rt.03, Rw.07, Kec.Wuryantoro",
      totalSKS: 368
    },
    { 
      nim: "20210108", 
      nama: "IKA SEPTIANI", 
      tempatLahir: "Karanganyar",
      tanggalLahir: "25-12-1999",
      jenisKelamin: "Perempuan",
      statusNikah: "Belum Kawin",
      agama: "Islam",
      dosenPA: "Dr. Joko Purwanto, S.Sn., M.Sn 197912122005011002",
      ijazahTahun: "2021",
      namaOrtu: "Jatmiko Wibowo",
      alamatOrtu: "Jl. Cempaka No.18, Rt.06, Rw.14, Kec.Kebakkramat",
      totalSKS: 384
    },
  ];

  // Data dummy untuk rekap registrasi
  const dataRekapRegistrasi = {
    jenisKelamin: [
      { kategori: "Perempuan", jumlah: 23 },
      { kategori: "Laki-Laki", jumlah: 17 },
    ],
    agama: [
      { kategori: "Islam", jumlah: 35 },
      { kategori: "Katholik", jumlah: 2 },
      { kategori: "Kristen", jumlah: 3 },
    ],
    negara: [
      { kategori: "WNI", jumlah: 40 },
    ],
    ijazah: [
      { kategori: "SMA", jumlah: 23 },
      { kategori: "SMK", jumlah: 17 },
    ],
    statusNikah: [
      { kategori: "Belum Kawin", jumlah: 40 },
    ],
    pekerjaanOrtu: [
      { kategori: "Lainnya", jumlah: 5 },
      { kategori: "Buruh", jumlah: 3 },
      { kategori: "Wirausaha", jumlah: 4 },
      { kategori: "Wiraswasta", jumlah: 10 },
      { kategori: "Pedagang Besar", jumlah: 1 },
      { kategori: "Pedagang Kecil", jumlah: 3 },
      { kategori: "Karyawan Swasta", jumlah: 5 },
      { kategori: "PNS/TNI/Polri", jumlah: 4 },
      { kategori: "Petani", jumlah: 1 },
      { kategori: "Tidak bekerja", jumlah: 1 },
      { kategori: "Sudah Meninggal", jumlah: 2 },
      { kategori: "Pensiunan", jumlah: 1 },
    ],
    statusKerja: [
      { kategori: "Tidak Bekerja", jumlah: 40 },
    ],
  };

  // Data dummy untuk mahasiswa tak registrasi
  const dataMahasiswaTakRegistrasi = [
    {
      nim: "20190201",
      nama: "AGUS SETIAWAN",
      tempatLahir: "Surakarta",
      tanggalLahir: "15-08-1997",
      jenisKelamin: "Laki-laki",
      statusNikah: "Belum Kawin",
      agama: "Islam",
      dosenPA: "Dr. Kuncoro Adi, S.Sn., M.A 198005152005011002",
      ijazahTahun: "2019",
      namaOrtu: "Bambang Supriyadi",
      alamatOrtu: "Jl. Kembang Setaman No.25, Rt.05, Rw.08, Kec.Pasar Kliwon",
      angkatan: "2019",
      totalSKS: 404
    },
    {
      nim: "20190202",
      nama: "BIMA SAKTI PRATAMA",
      tempatLahir: "Malang",
      tanggalLahir: "20-11-1998",
      jenisKelamin: "Laki-laki",
      statusNikah: "Belum Kawin",
      agama: "Islam",
      dosenPA: "Dra. Linda Wijayanti, M.Sn 197805202006042001",
      ijazahTahun: "2019",
      namaOrtu: "Cahyo Nugroho",
      alamatOrtu: "Jl. Surya Mandala No.12, Rt.03, Rw.06, Kec.Serengan",
      angkatan: "2019",
      totalSKS: 406
    },
  ];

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
              <strong>TAHUN AKADEMIK 2021/2022</strong>
            </h3>
          </div>

          {/* Program Studi */}
          <div className="text-sm">
            <strong>Program Studi : S1 - Kriya</strong>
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
                {dataMahasiswaRegistrasi.map((mhs, idx) => (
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
                ))}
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
              <div>Program Studi : <strong>Kriya</strong></div>
              <div>Tahun Akademik : <strong>2021</strong></div>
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
              <strong>PROGRAM STUDI KRIYA</strong>
            </h3>
            <h3 className="text-base">
              <strong>TAHUN AKADEMIK 2024/2025 SEMESTER GANJIL</strong>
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
                {dataMahasiswaTakRegistrasi.map((mhs, idx) => (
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
                ))}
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
          Pilih jenis laporan untuk melihat preview dan mengunduh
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
