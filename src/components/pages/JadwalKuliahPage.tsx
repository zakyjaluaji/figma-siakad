import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Badge } from "../ui/badge";
import { Calendar, Clock, MapPin, User, Download, Filter } from "lucide-react";
import { useFilter } from "../FilterContext";
import { FilterWarning } from "../FilterWarning";

export function JadwalKuliahPage() {
  const { selectedProdi, selectedTahun } = useFilter();
  const [filterProdi, setFilterProdi] = useState("all");
  const [filterSemester, setFilterSemester] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  // Mock data jadwal per hari
  const jadwalData = {
    Senin: [
      {
        id: 1,
        kode: "SRM701",
        nama: "Proyek Seni Rupa",
        dosen: "Dr. Ahmad Wijaya",
        waktu: "08:00 - 11:30",
        ruang: "Studio A-201",
        kelas: "A",
        sks: 4,
      },
      {
        id: 2,
        kode: "DKV501",
        nama: "Desain Grafis Lanjut",
        dosen: "Siti Rahayu",
        waktu: "13:00 - 15:30",
        ruang: "Lab Komputer B-102",
        kelas: "B",
        sks: 3,
      },
    ],
    Selasa: [
      {
        id: 3,
        kode: "MUS301",
        nama: "Praktik Instrumen Piano",
        dosen: "Prof. Bambang Santoso",
        waktu: "09:00 - 11:30",
        ruang: "Ruang Musik C-301",
        kelas: "A",
        sks: 3,
      },
    ],
    Rabu: [
      {
        id: 4,
        kode: "SRM702",
        nama: "Estetika Seni Modern",
        dosen: "Prof. Dr. Suryani",
        waktu: "13:00 - 15:30",
        ruang: "Ruang Kelas A-105",
        kelas: "A",
        sks: 3,
      },
      {
        id: 5,
        kode: "TRI301",
        nama: "Koreografi Kontemporer",
        dosen: "Dewi Kusuma",
        waktu: "15:30 - 18:00",
        ruang: "Studio Tari D-101",
        kelas: "A",
        sks: 4,
      },
    ],
    Kamis: [
      {
        id: 6,
        kode: "TEA201",
        nama: "Teori Peran",
        dosen: "Eko Prasetyo",
        waktu: "10:00 - 12:30",
        ruang: "Studio Teater E-201",
        kelas: "B",
        sks: 3,
      },
    ],
    Jumat: [
      {
        id: 7,
        kode: "SRM703",
        nama: "Kritik Seni",
        dosen: "Dr. Bambang S.",
        waktu: "10:00 - 11:30",
        ruang: "Ruang Kelas A-107",
        kelas: "B",
        sks: 2,
      },
    ],
    Sabtu: [],
    Minggu: [],
  };

  const days = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];

  const getTimeColor = (waktu: string) => {
    const hour = parseInt(waktu.split(":")[0]);
    if (hour < 12) return "text-blue-600";
    if (hour < 15) return "text-orange-600";
    return "text-purple-600";
  };

  // Check if filters are selected - MUST be after all hooks
  if (!selectedProdi || !selectedTahun) {
    return <FilterWarning />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-gray-900 mb-2">Jadwal Kuliah</h2>
          <p className="text-sm text-gray-600">
            Lihat jadwal perkuliahan per minggu
          </p>
        </div>
        <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
          <Download className="w-4 h-4" />
          Export PDF
        </Button>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <Select value={filterProdi} onValueChange={setFilterProdi}>
            <SelectTrigger className="w-full md:w-[220px]">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4" />
                <SelectValue placeholder="Semua Prodi" />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Program Studi</SelectItem>
              <SelectItem value="seni-rupa">S1 Seni Rupa Murni</SelectItem>
              <SelectItem value="dkv">S1 Desain Komunikasi Visual</SelectItem>
              <SelectItem value="musik">S1 Seni Musik</SelectItem>
              <SelectItem value="tari">S1 Tari</SelectItem>
              <SelectItem value="teater">S1 Teater</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filterSemester} onValueChange={setFilterSemester}>
            <SelectTrigger className="w-full md:w-[150px]">
              <SelectValue placeholder="Semester" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Semester</SelectItem>
              <SelectItem value="1">Semester 1</SelectItem>
              <SelectItem value="2">Semester 2</SelectItem>
              <SelectItem value="3">Semester 3</SelectItem>
              <SelectItem value="4">Semester 4</SelectItem>
              <SelectItem value="5">Semester 5</SelectItem>
              <SelectItem value="6">Semester 6</SelectItem>
              <SelectItem value="7">Semester 7</SelectItem>
              <SelectItem value="8">Semester 8</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Card>

      {/* Calendar Grid View */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {days.map((day) => (
          <Card key={day} className={`overflow-hidden ${day === "Minggu" ? "opacity-50" : ""}`}>
            <div className="bg-blue-600 text-white p-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <h3 className="font-medium">{day}</h3>
              </div>
            </div>

            <div className="p-4 space-y-3">
              {jadwalData[day as keyof typeof jadwalData].length > 0 ? (
                jadwalData[day as keyof typeof jadwalData].map((jadwal) => (
                  <div
                    key={jadwal.id}
                    className="border rounded-lg p-3 hover:border-blue-300 hover:bg-blue-50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="text-blue-600 text-sm mb-1">
                          {jadwal.kode}
                        </div>
                        <div className="text-sm text-gray-900 line-clamp-2">
                          {jadwal.nama}
                        </div>
                      </div>
                      <Badge variant="outline" className="ml-2">
                        {jadwal.kelas}
                      </Badge>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <Clock className="w-3 h-3" />
                        <span className={getTimeColor(jadwal.waktu)}>
                          {jadwal.waktu}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <MapPin className="w-3 h-3" />
                        <span>{jadwal.ruang}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <User className="w-3 h-3" />
                        <span className="line-clamp-1">{jadwal.dosen}</span>
                      </div>
                    </div>

                    <div className="mt-2 pt-2 border-t flex justify-between items-center">
                      <span className="text-xs text-gray-500">{jadwal.sks} SKS</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-400">
                  <Calendar className="w-8 h-8 mx-auto mb-2 opacity-30" />
                  <p className="text-sm">Tidak ada jadwal</p>
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>

      {/* Summary */}
      <Card className="p-6">
        <h3 className="text-gray-800 mb-4">Ringkasan Jadwal</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <div className="text-sm text-gray-600 mb-1">Total Mata Kuliah</div>
            <div className="text-gray-900">7 MK</div>
          </div>
          <div>
            <div className="text-sm text-gray-600 mb-1">Total SKS</div>
            <div className="text-blue-600">22 SKS</div>
          </div>
          <div>
            <div className="text-sm text-gray-600 mb-1">Hari Kuliah</div>
            <div className="text-gray-900">5 Hari</div>
          </div>
          <div>
            <div className="text-sm text-gray-600 mb-1">Jam Kuliah/Minggu</div>
            <div className="text-gray-900">~30 Jam</div>
          </div>
        </div>
      </Card>
    </div>
  );
}
