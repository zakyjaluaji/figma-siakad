import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Search, Download, TrendingUp, Award, Filter } from "lucide-react";

export function CapaianIPKPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterProdi, setFilterProdi] = useState("all");
  const [filterAngkatan, setFilterAngkatan] = useState("all");

  // Mock data for charts
  const ipkDistribution = [
    { range: "3.51-4.00", jumlah: 342, label: "Cum Laude" },
    { range: "3.01-3.50", jumlah: 587, label: "Sangat Memuaskan" },
    { range: "2.51-3.00", jumlah: 412, label: "Memuaskan" },
    { range: "2.00-2.50", jumlah: 145, label: "Cukup" },
    { range: "<2.00", jumlah: 53, label: "Kurang" },
  ];

  const prodiComparison = [
    { prodi: "Seni Rupa", avgIPK: 3.45 },
    { prodi: "DKV", avgIPK: 3.52 },
    { prodi: "Musik", avgIPK: 3.38 },
    { prodi: "Tari", avgIPK: 3.61 },
    { prodi: "Teater", avgIPK: 3.29 },
  ];

  const pieData = [
    { name: "Cum Laude (≥3.51)", value: 342, color: "#10b981" },
    { name: "Sangat Memuaskan", value: 587, color: "#3b82f6" },
    { name: "Memuaskan", value: 412, color: "#f59e0b" },
    { name: "Cukup/Kurang", value: 198, color: "#ef4444" },
  ];

  // Mock top students
  const topStudents = [
    {
      id: 1,
      nama: "Dewi Lestari",
      nim: "22002045",
      prodi: "S1 Tari",
      semester: 5,
      ipk: 3.95,
      ips: 3.92,
    },
    {
      id: 2,
      nama: "Siti Nurhaliza",
      nim: "21002015",
      prodi: "S1 Desain Komunikasi Visual",
      semester: 7,
      ipk: 3.89,
      ips: 3.85,
    },
    {
      id: 3,
      nama: "Ahmad Fauzi",
      nim: "21001023",
      prodi: "S1 Seni Rupa Murni",
      semester: 7,
      ipk: 3.87,
      ips: 3.90,
    },
    {
      id: 4,
      nama: "Rina Wijaya",
      nim: "22003012",
      prodi: "S1 Seni Musik",
      semester: 5,
      ipk: 3.82,
      ips: 3.78,
    },
    {
      id: 5,
      nama: "Budi Hartono",
      nim: "21004008",
      prodi: "S1 Teater",
      semester: 7,
      ipk: 3.80,
      ips: 3.88,
    },
  ];

  const getInitials = (nama: string) => {
    return nama
      .split(" ")
      .slice(0, 2)
      .map((n) => n[0])
      .join("");
  };

  const getIPKColor = (ipk: number) => {
    if (ipk >= 3.51) return "text-green-600";
    if (ipk >= 3.01) return "text-blue-600";
    if (ipk >= 2.51) return "text-yellow-600";
    return "text-red-600";
  };

  const getIPKBadge = (ipk: number) => {
    if (ipk >= 3.51) return <Badge className="bg-green-500 hover:bg-green-600">Cum Laude</Badge>;
    if (ipk >= 3.01) return <Badge className="bg-blue-500 hover:bg-blue-600">Sangat Memuaskan</Badge>;
    if (ipk >= 2.51) return <Badge className="bg-yellow-500 hover:bg-yellow-600">Memuaskan</Badge>;
    return <Badge className="bg-red-500 hover:bg-red-600">Cukup</Badge>;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-gray-900 mb-2">Capaian IPK & IPS Mahasiswa</h2>
          <p className="text-sm text-gray-600">
            Analisis prestasi akademik mahasiswa berdasarkan IPK dan IPS
          </p>
        </div>
        <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
          <Download className="w-4 h-4" />
          Export Laporan
        </Button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 p-3 rounded-lg">
              <TrendingUp className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <div className="text-sm text-gray-600">Rata-rata IPK</div>
              <div className="text-blue-600">3.42</div>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="bg-green-100 p-3 rounded-lg">
              <Award className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <div className="text-sm text-gray-600">Cum Laude</div>
              <div className="text-green-600">342 Mhs</div>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 p-3 rounded-lg">
              <Award className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <div className="text-sm text-gray-600">Sangat Memuaskan</div>
              <div className="text-blue-600">587 Mhs</div>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="bg-purple-100 p-3 rounded-lg">
              <TrendingUp className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <div className="text-sm text-gray-600">IPK Tertinggi</div>
              <div className="text-purple-600">3.95</div>
            </div>
          </div>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart - IPK Distribution */}
        <Card className="p-6">
          <h3 className="text-gray-800 mb-4">Distribusi IPK Mahasiswa</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={ipkDistribution}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="range" tick={{ fontSize: 12 }} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="jumlah" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Pie Chart - Predikat */}
        <Card className="p-6">
          <h3 className="text-gray-800 mb-4">Persentase Predikat</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Bar Chart - Prodi Comparison */}
      <Card className="p-6">
        <h3 className="text-gray-800 mb-4">Perbandingan Rata-rata IPK per Program Studi</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={prodiComparison}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="prodi" tick={{ fontSize: 12 }} />
            <YAxis domain={[0, 4]} />
            <Tooltip />
            <Bar dataKey="avgIPK" fill="#10b981" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Top Students Table */}
      <Card>
        <div className="p-6 border-b">
          <div className="flex items-center justify-between">
            <h3 className="text-gray-800">Top 10 Mahasiswa Berprestasi</h3>
            <div className="flex gap-2">
              <Select value={filterProdi} onValueChange={setFilterProdi}>
                <SelectTrigger className="w-[180px]">
                  <div className="flex items-center gap-2">
                    <Filter className="w-4 h-4" />
                    <SelectValue placeholder="Semua Prodi" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Prodi</SelectItem>
                  <SelectItem value="seni-rupa">Seni Rupa Murni</SelectItem>
                  <SelectItem value="dkv">DKV</SelectItem>
                  <SelectItem value="musik">Musik</SelectItem>
                  <SelectItem value="tari">Tari</SelectItem>
                  <SelectItem value="teater">Teater</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-16">Rank</TableHead>
                <TableHead>Mahasiswa</TableHead>
                <TableHead>NIM</TableHead>
                <TableHead>Program Studi</TableHead>
                <TableHead className="text-center">Semester</TableHead>
                <TableHead className="text-center">IPK</TableHead>
                <TableHead className="text-center">IPS</TableHead>
                <TableHead>Predikat</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {topStudents.map((student, index) => (
                <TableRow key={student.id}>
                  <TableCell>
                    <div className="flex items-center justify-center">
                      {index === 0 ? (
                        <div className="w-8 h-8 rounded-full bg-yellow-400 flex items-center justify-center text-white">
                          🏆
                        </div>
                      ) : index === 1 ? (
                        <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-white">
                          🥈
                        </div>
                      ) : index === 2 ? (
                        <div className="w-8 h-8 rounded-full bg-orange-400 flex items-center justify-center text-white">
                          🥉
                        </div>
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600">
                          {index + 1}
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-blue-100 text-blue-600">
                          {getInitials(student.nama)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="text-sm">{student.nama}</div>
                    </div>
                  </TableCell>
                  <TableCell className="text-blue-600">{student.nim}</TableCell>
                  <TableCell className="text-sm">{student.prodi}</TableCell>
                  <TableCell className="text-center">{student.semester}</TableCell>
                  <TableCell className={`text-center ${getIPKColor(student.ipk)}`}>
                    {student.ipk.toFixed(2)}
                  </TableCell>
                  <TableCell className={`text-center ${getIPKColor(student.ips)}`}>
                    {student.ips.toFixed(2)}
                  </TableCell>
                  <TableCell>{getIPKBadge(student.ipk)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
