import { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../ui/dialog";

interface EditPendaftarPageProps {
  isOpen: boolean;
  onClose: () => void;
  pendaftar?: {
    id: number;
    nama: string;
    noPendaftaran: string;
    sekolah: string;
    kotaKabupaten: string;
  };
}

export function EditPendaftarPage({ isOpen, onClose, pendaftar }: EditPendaftarPageProps) {
  const [formData, setFormData] = useState({
    nomor: pendaftar?.noPendaftaran || "",
    namaLengkap: pendaftar?.nama || "",
    pilihanProdi1: "",
    pilihanProdi2: "",
    agama: "",
    tempatLahir: "",
    pekerjaan: "",
    desa: "",
    jalanKampung: "",
    kecamatan: "",
    teleponHp: "",
    email: "",
    ijazahSlta: "",
    namaSlta: pendaftar?.sekolah || "",
    jurusan: "",
    jalurSeleksi: "",
    jenisKelamin: "",
    tahunMasuk: "",
    statusKawin: "",
    tanggalLahir: "",
    wargaNegara: "",
    menggunakanNilaiUtbk: "",
    rt: "",
    rw: "",
    kodePos: "",
    lulusSltaTahun: "",
    alamatSlta: "",
    rataNilaiUn: "",
    nisn: "",
    nik: "",
    namaIbu: "",
    namaAyah: "",
    hubunganPeserta: "",
    desaOrtu: "",
    rtOrtu: "",
    rwOrtu: "",
    jalanKampungOrtu: "",
    teleponHpOrtu: "",
    pekerjaanIbu: "",
    pekerjaanAyah: "",
    pendidikanIbu: "",
    pendidikanAyah: "",
    penghasilanIbu: "",
    penghasilanAyah: "",
    jumlahTertanggung: "",
    ipiProdiPil1: "",
    yangMembiayai: "",
    ipiProdiPil2: "",
    perolehInformasiIsiSka: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    console.log("Saving data:", formData);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-center text-gray-600">
            EDIT DATA PENDAFTAR
          </DialogTitle>
          <DialogDescription className="sr-only">
            Form untuk mengedit data pendaftar sistem akademik ISI Surakarta
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Row 1 */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Nomor</Label>
              <Input
                value={formData.nomor}
                onChange={(e) => handleInputChange("nomor", e.target.value)}
                className="bg-gray-100"
              />
            </div>
            <div className="space-y-2">
              <Label>Jalur Seleksi</Label>
              <Select
                value={formData.jalurSeleksi}
                onValueChange={(value) => handleInputChange("jalurSeleksi", value)}
              >
                <SelectTrigger className="bg-gray-100">
                  <SelectValue placeholder="Jalur SNBP" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="snbp">Jalur SNBP</SelectItem>
                  <SelectItem value="snbt">Jalur SNBT</SelectItem>
                  <SelectItem value="mandiri">Jalur Mandiri</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Nama Lengkap *</Label>
              <Input
                value={formData.namaLengkap}
                onChange={(e) => handleInputChange("namaLengkap", e.target.value)}
                className="bg-gray-100"
              />
            </div>
            <div className="space-y-2">
              <Label>Jenis Kelamin *</Label>
              <Select
                value={formData.jenisKelamin}
                onValueChange={(value) => handleInputChange("jenisKelamin", value)}
              >
                <SelectTrigger className="bg-gray-100">
                  <SelectValue placeholder="Laki-Laki" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="laki">Laki-Laki</SelectItem>
                  <SelectItem value="perempuan">Perempuan</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Row 3 */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Pilihan Prodi 1</Label>
              <Select
                value={formData.pilihanProdi1}
                onValueChange={(value) => handleInputChange("pilihanProdi1", value)}
              >
                <SelectTrigger className="bg-gray-100">
                  <SelectValue placeholder="Kriya" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="kriya">Kriya</SelectItem>
                  <SelectItem value="seni-rupa">Seni Rupa Murni</SelectItem>
                  <SelectItem value="dkv">Desain Komunikasi Visual</SelectItem>
                  <SelectItem value="desain-interior">Desain Interior</SelectItem>
                  <SelectItem value="seni-musik">Seni Musik</SelectItem>
                  <SelectItem value="tari">Tari</SelectItem>
                  <SelectItem value="teater">Teater</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Tahun Masuk</Label>
              <Input
                value={formData.tahunMasuk}
                onChange={(e) => handleInputChange("tahunMasuk", e.target.value)}
                placeholder="2024"
                className="bg-gray-100"
              />
            </div>
          </div>

          {/* Row 4 */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Pilihan Prodi 2</Label>
              <Select
                value={formData.pilihanProdi2}
                onValueChange={(value) => handleInputChange("pilihanProdi2", value)}
              >
                <SelectTrigger className="bg-gray-100">
                  <SelectValue placeholder="Desain Mode Batik" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="desain-mode">Desain Mode Batik</SelectItem>
                  <SelectItem value="kriya">Kriya</SelectItem>
                  <SelectItem value="seni-rupa">Seni Rupa Murni</SelectItem>
                  <SelectItem value="dkv">Desain Komunikasi Visual</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Status Kawin *</Label>
              <Select
                value={formData.statusKawin}
                onValueChange={(value) => handleInputChange("statusKawin", value)}
              >
                <SelectTrigger className="bg-gray-100">
                  <SelectValue placeholder="Belum Kawin" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="belum">Belum Kawin</SelectItem>
                  <SelectItem value="kawin">Kawin</SelectItem>
                  <SelectItem value="cerai">Cerai</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Row 5 */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Agama *</Label>
              <Select
                value={formData.agama}
                onValueChange={(value) => handleInputChange("agama", value)}
              >
                <SelectTrigger className="bg-gray-100">
                  <SelectValue placeholder="Islam" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="islam">Islam</SelectItem>
                  <SelectItem value="kristen">Kristen</SelectItem>
                  <SelectItem value="katolik">Katolik</SelectItem>
                  <SelectItem value="hindu">Hindu</SelectItem>
                  <SelectItem value="buddha">Buddha</SelectItem>
                  <SelectItem value="konghucu">Konghucu</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Tanggal Lahir *</Label>
              <Input
                type="date"
                value={formData.tanggalLahir}
                onChange={(e) => handleInputChange("tanggalLahir", e.target.value)}
                className="bg-gray-100"
              />
            </div>
          </div>

          {/* Row 6 */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Tempat Lahir *</Label>
              <Input
                value={formData.tempatLahir}
                onChange={(e) => handleInputChange("tempatLahir", e.target.value)}
                placeholder="KLATEN"
                className="bg-gray-100"
              />
            </div>
            <div className="space-y-2">
              <Label>Warga Negara *</Label>
              <Select
                value={formData.wargaNegara}
                onValueChange={(value) => handleInputChange("wargaNegara", value)}
              >
                <SelectTrigger className="bg-gray-100">
                  <SelectValue placeholder="WNI" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="wni">WNI</SelectItem>
                  <SelectItem value="wna">WNA</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Row 7 */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Pekerjaan *</Label>
              <Select
                value={formData.pekerjaan}
                onValueChange={(value) => handleInputChange("pekerjaan", value)}
              >
                <SelectTrigger className="bg-gray-100">
                  <SelectValue placeholder="Tidak Bekerja" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tidak-bekerja">Tidak Bekerja</SelectItem>
                  <SelectItem value="pelajar">Pelajar/Mahasiswa</SelectItem>
                  <SelectItem value="pegawai-swasta">Pegawai Swasta</SelectItem>
                  <SelectItem value="pegawai-negeri">Pegawai Negeri</SelectItem>
                  <SelectItem value="wiraswasta">Wiraswasta</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Menggunakan Nilai UTBK *</Label>
              <Select
                value={formData.menggunakanNilaiUtbk}
                onValueChange={(value) => handleInputChange("menggunakanNilaiUtbk", value)}
              >
                <SelectTrigger className="bg-gray-100">
                  <SelectValue placeholder="YA" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ya">YA</SelectItem>
                  <SelectItem value="tidak">TIDAK</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Alamat Section */}
          <div className="space-y-2">
            <Label>Alamat :</Label>
          </div>

          {/* Row 8 */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Desa *</Label>
              <Input
                value={formData.desa}
                onChange={(e) => handleInputChange("desa", e.target.value)}
                placeholder="JUNGKARE"
                className="bg-gray-100"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label>Rt *</Label>
                <Input
                  value={formData.rt}
                  onChange={(e) => handleInputChange("rt", e.target.value)}
                  placeholder="13"
                  className="bg-gray-100"
                />
              </div>
              <div className="space-y-2">
                <Label>Rw *</Label>
                <Input
                  value={formData.rw}
                  onChange={(e) => handleInputChange("rw", e.target.value)}
                  placeholder="6"
                  className="bg-gray-100"
                />
              </div>
            </div>
          </div>

          {/* Row 9 */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Jalan / Kampung</Label>
              <Input
                value={formData.jalanKampung}
                onChange={(e) => handleInputChange("jalanKampung", e.target.value)}
                placeholder="JUNGKARE"
                className="bg-gray-100"
              />
            </div>
            <div className="space-y-2">
              <Label>Kode Pos</Label>
              <Input
                value={formData.kodePos}
                onChange={(e) => handleInputChange("kodePos", e.target.value)}
                placeholder="57475"
                className="bg-gray-100"
              />
            </div>
          </div>

          {/* Row 10 */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Kecamatan</Label>
              <Select
                value={formData.kecamatan}
                onValueChange={(value) => handleInputChange("kecamatan", value)}
              >
                <SelectTrigger className="bg-gray-100">
                  <SelectValue placeholder="Kec. Karangnom, Kab. Klaten, Prop. Jawa Tengah" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="karangnom">Kec. Karangnom, Kab. Klaten, Prop. Jawa Tengah</SelectItem>
                  <SelectItem value="lainnya">Lainnya</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>E-mail</Label>
              <Input
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                placeholder="dafialfi634@gmail.com"
                className="bg-gray-100"
              />
            </div>
          </div>

          {/* Row 11 */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Telepon / HP</Label>
              <Input
                value={formData.teleponHp}
                onChange={(e) => handleInputChange("teleponHp", e.target.value)}
                className="bg-gray-100"
              />
            </div>
            <div className="space-y-2">
              <Label>Lulus SLTA Tahun *</Label>
              <Input
                value={formData.lulusSltaTahun}
                onChange={(e) => handleInputChange("lulusSltaTahun", e.target.value)}
                placeholder="2022"
                className="bg-gray-100"
              />
            </div>
          </div>

          {/* Row 12 */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Ijazah SLTA *</Label>
              <Select
                value={formData.ijazahSlta}
                onValueChange={(value) => handleInputChange("ijazahSlta", value)}
              >
                <SelectTrigger className="bg-gray-100">
                  <SelectValue placeholder="SMK" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sma">SMA</SelectItem>
                  <SelectItem value="smk">SMK</SelectItem>
                  <SelectItem value="ma">MA</SelectItem>
                  <SelectItem value="paket-c">Paket C</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Alamat SLTA *</Label>
              <Input
                value={formData.alamatSlta}
                onChange={(e) => handleInputChange("alamatSlta", e.target.value)}
                placeholder="Jl. Raya Solo - Yogyakarta, Cawas, Belang Wetan, Kec. Klaten Utara, Kabup"
                className="bg-gray-100"
              />
            </div>
          </div>

          {/* Row 13 */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Nama SLTA *</Label>
              <Input
                value={formData.namaSlta}
                onChange={(e) => handleInputChange("namaSlta", e.target.value)}
                placeholder="SMK N4 KLATEN"
                className="bg-gray-100"
              />
            </div>
            <div className="space-y-2">
              <Label>Alamat SLTA *</Label>
              <Input
                value={formData.alamatSlta}
                onChange={(e) => handleInputChange("alamatSlta", e.target.value)}
                placeholder="Jl. Raya Solo - Yogyakarta, Cawas, Belang Wetan, Kec. Klaten Utara, Kabup"
                className="bg-gray-100"
              />
            </div>
          </div>

          {/* Row 14 */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Jurusan *</Label>
              <Input
                value={formData.jurusan}
                onChange={(e) => handleInputChange("jurusan", e.target.value)}
                placeholder="TEKNIK KOMPUTER & JARINGAN"
                className="bg-gray-100"
              />
            </div>
            <div className="space-y-2">
              <Label>Rata-rata Nilai UN</Label>
              <div className="flex items-center gap-2">
                <Input
                  value={formData.rataNilaiUn}
                  onChange={(e) => handleInputChange("rataNilaiUn", e.target.value)}
                  className="bg-gray-100"
                />
                <span className="text-sm text-gray-500 whitespace-nowrap">Format 99.99</span>
              </div>
            </div>
          </div>

          {/* Row 15 - NISN & NIK */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>NISN *</Label>
              <Input
                value={formData.nisn}
                onChange={(e) => handleInputChange("nisn", e.target.value)}
                placeholder="0038372018"
                className="bg-gray-100"
              />
            </div>
            <div className="space-y-2">
              <Label>NIK (KTP) *</Label>
              <Input
                value={formData.nik}
                onChange={(e) => handleInputChange("nik", e.target.value)}
                placeholder="3310180806030002"
                className="bg-gray-100"
              />
            </div>
          </div>

          {/* Orang Tua / Wali Section */}
          <div className="space-y-2 pt-4">
            <Label>Orang tua / Wali :</Label>
          </div>

          {/* Row 16 - Nama Ibu & Nama Ayah */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Nama Ibu *</Label>
              <Input
                value={formData.namaIbu}
                onChange={(e) => handleInputChange("namaIbu", e.target.value)}
                placeholder="TENTREM"
                className="bg-gray-100"
              />
            </div>
            <div className="space-y-2">
              <Label>Nama Ayah *</Label>
              <Input
                value={formData.namaAyah}
                onChange={(e) => handleInputChange("namaAyah", e.target.value)}
                placeholder="TARIYANTO"
                className="bg-gray-100"
              />
            </div>
          </div>

          {/* Row 17 - Hubungan dengan peserta */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Hubungan dengan peserta *</Label>
              <Select
                value={formData.hubunganPeserta}
                onValueChange={(value) => handleInputChange("hubunganPeserta", value)}
              >
                <SelectTrigger className="bg-gray-100">
                  <SelectValue placeholder="Orangtua kandung" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="kandung">Orangtua kandung</SelectItem>
                  <SelectItem value="wali">Wali</SelectItem>
                  <SelectItem value="saudara">Saudara</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div></div>
          </div>

          {/* Alamat Orang Tua Section */}
          <div className="space-y-2 pt-2">
            <Label>Alamat *</Label>
          </div>

          {/* Row 18 - Desa & RT/RW Orang Tua */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Desa *</Label>
              <Input
                value={formData.desaOrtu}
                onChange={(e) => handleInputChange("desaOrtu", e.target.value)}
                className="bg-gray-100"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label>Rt *</Label>
                <Input
                  value={formData.rtOrtu}
                  onChange={(e) => handleInputChange("rtOrtu", e.target.value)}
                  className="bg-gray-100"
                />
              </div>
              <div className="space-y-2">
                <Label>Rw *</Label>
                <Input
                  value={formData.rwOrtu}
                  onChange={(e) => handleInputChange("rwOrtu", e.target.value)}
                  className="bg-gray-100"
                />
              </div>
            </div>
          </div>

          {/* Row 19 - Jalan/Kampung & Telepon/HP Orang Tua */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Jalan / Kampung</Label>
              <Input
                value={formData.jalanKampungOrtu}
                onChange={(e) => handleInputChange("jalanKampungOrtu", e.target.value)}
                className="bg-gray-100"
              />
            </div>
            <div className="space-y-2">
              <Label>Telepon / HP</Label>
              <Input
                value={formData.teleponHpOrtu}
                onChange={(e) => handleInputChange("teleponHpOrtu", e.target.value)}
                className="bg-gray-100"
              />
            </div>
          </div>

          {/* Row 20 - Pekerjaan Ibu & Pekerjaan Ayah */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Pekerjaan Ibu *</Label>
              <Select
                value={formData.pekerjaanIbu}
                onValueChange={(value) => handleInputChange("pekerjaanIbu", value)}
              >
                <SelectTrigger className="bg-gray-100">
                  <SelectValue placeholder="PNS" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pns">PNS</SelectItem>
                  <SelectItem value="swasta">Pegawai Swasta</SelectItem>
                  <SelectItem value="wiraswasta">Wiraswasta</SelectItem>
                  <SelectItem value="petani">Petani</SelectItem>
                  <SelectItem value="ibu-rumah-tangga">Ibu Rumah Tangga</SelectItem>
                  <SelectItem value="lainnya">Lainnya</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Pekerjaan Ayah *</Label>
              <Select
                value={formData.pekerjaanAyah}
                onValueChange={(value) => handleInputChange("pekerjaanAyah", value)}
              >
                <SelectTrigger className="bg-gray-100">
                  <SelectValue placeholder="Lainnya" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pns">PNS</SelectItem>
                  <SelectItem value="swasta">Pegawai Swasta</SelectItem>
                  <SelectItem value="wiraswasta">Wiraswasta</SelectItem>
                  <SelectItem value="petani">Petani</SelectItem>
                  <SelectItem value="lainnya">Lainnya</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Row 21 - Pendidikan Ibu & Pendidikan Ayah */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Pendidikan Ibu *</Label>
              <Select
                value={formData.pendidikanIbu}
                onValueChange={(value) => handleInputChange("pendidikanIbu", value)}
              >
                <SelectTrigger className="bg-gray-100">
                  <SelectValue placeholder="SD / sederajat" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sd">SD / sederajat</SelectItem>
                  <SelectItem value="smp">SMP / sederajat</SelectItem>
                  <SelectItem value="sma">SMA / sederajat</SelectItem>
                  <SelectItem value="d3">D3</SelectItem>
                  <SelectItem value="s1">S1</SelectItem>
                  <SelectItem value="s2">S2</SelectItem>
                  <SelectItem value="s3">S3</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Pendidikan Ayah *</Label>
              <Select
                value={formData.pendidikanAyah}
                onValueChange={(value) => handleInputChange("pendidikanAyah", value)}
              >
                <SelectTrigger className="bg-gray-100">
                  <SelectValue placeholder="SD / sederajat" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sd">SD / sederajat</SelectItem>
                  <SelectItem value="smp">SMP / sederajat</SelectItem>
                  <SelectItem value="sma">SMA / sederajat</SelectItem>
                  <SelectItem value="d3">D3</SelectItem>
                  <SelectItem value="s1">S1</SelectItem>
                  <SelectItem value="s2">S2</SelectItem>
                  <SelectItem value="s3">S3</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Row 22 - Penghasilan Ibu & Penghasilan Ayah */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Penghasilan Ibu per Bulan *</Label>
              <Input
                value={formData.penghasilanIbu}
                onChange={(e) => handleInputChange("penghasilanIbu", e.target.value)}
                placeholder="0"
                className="bg-gray-100"
              />
            </div>
            <div className="space-y-2">
              <Label>Penghasilan Ayah per Bulan *</Label>
              <Input
                value={formData.penghasilanAyah}
                onChange={(e) => handleInputChange("penghasilanAyah", e.target.value)}
                placeholder="1300000"
                className="bg-gray-100"
              />
            </div>
          </div>

          {/* Row 23 - Jumlah tertanggung & IPI Prodi pil.I */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Jumlah tertanggung *</Label>
              <Input
                value={formData.jumlahTertanggung}
                onChange={(e) => handleInputChange("jumlahTertanggung", e.target.value)}
                placeholder="2"
                className="bg-gray-100"
              />
            </div>
            <div className="space-y-2">
              <Label>IPI Prodi pil.I *</Label>
              <Input
                value={formData.ipiProdiPil1}
                onChange={(e) => handleInputChange("ipiProdiPil1", e.target.value)}
                className="bg-gray-100"
              />
            </div>
          </div>

          {/* Row 24 - Yang membiayai & IPI Prodi pil.II */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Yang membiayai *</Label>
              <Select
                value={formData.yangMembiayai}
                onValueChange={(value) => handleInputChange("yangMembiayai", value)}
              >
                <SelectTrigger className="bg-gray-100">
                  <SelectValue placeholder="AYAH" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ayah">AYAH</SelectItem>
                  <SelectItem value="ibu">IBU</SelectItem>
                  <SelectItem value="wali">WALI</SelectItem>
                  <SelectItem value="sendiri">SENDIRI</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>IPI Prodi pil.II *</Label>
              <Input
                value={formData.ipiProdiPil2}
                onChange={(e) => handleInputChange("ipiProdiPil2", e.target.value)}
                className="bg-gray-100"
              />
            </div>
          </div>

          {/* Row 25 - Peroleh Informasi ISI SKA dari */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Peroleh Informasi ISI SKA dari *</Label>
              <Select
                value={formData.perolehInformasiIsiSka}
                onValueChange={(value) => handleInputChange("perolehInformasiIsiSka", value)}
              >
                <SelectTrigger className="bg-gray-100">
                  <SelectValue placeholder="Brosur/Leaflet" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="brosur">Brosur/Leaflet</SelectItem>
                  <SelectItem value="website">Website</SelectItem>
                  <SelectItem value="media-sosial">Media Sosial</SelectItem>
                  <SelectItem value="teman">Teman/Keluarga</SelectItem>
                  <SelectItem value="sekolah">Sekolah</SelectItem>
                  <SelectItem value="lainnya">Lainnya</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div></div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" onClick={onClose}>
              Kembali
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700" onClick={handleSave}>
              Simpan
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
