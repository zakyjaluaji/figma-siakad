import { useState } from "react";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Checkbox } from "../ui/checkbox";
import { Save } from "lucide-react";

type Mahasiswa = {
  id: number;
  nama: string;
  nomorIdentitas: string;
  noPend: string;
  statusSeleksi: string;
  prodiDiterima: string;
  jalurDiterima: string;
};

export function StatusSeleksiPage() {
  const [jalurSeleksi, setJalurSeleksi] = useState("Mandiri");
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selectedRows, setSelectedRows] = useState<number[]>([]);

  // Data dummy mahasiswa
  const [dataMahasiswa, setDataMahasiswa] = useState<Mahasiswa[]>([
    {
      id: 1,
      nama: "Ahmad Fauzi",
      nomorIdentitas: "3301010101010001",
      noPend: "211355",
      statusSeleksi: "Lulus",
      prodiDiterima: "Kriya",
      jalurDiterima: "Mandiri",
    },
    {
      id: 2,
      nama: "Budi Santoso",
      nomorIdentitas: "3301020202020002",
      noPend: "211331",
      statusSeleksi: "Lulus",
      prodiDiterima: "Kriya",
      jalurDiterima: "Mandiri",
    },
    {
      id: 3,
      nama: "Citra Dewi",
      nomorIdentitas: "3301030303030003",
      noPend: "211313",
      statusSeleksi: "Lulus",
      prodiDiterima: "Kriya",
      jalurDiterima: "Mandiri",
    },
    {
      id: 4,
      nama: "Deni Kurniawan",
      nomorIdentitas: "3301040404040004",
      noPend: "211264",
      statusSeleksi: "Lulus",
      prodiDiterima: "Kriya",
      jalurDiterima: "Mandiri",
    },
    {
      id: 5,
      nama: "Eka Wijaya",
      nomorIdentitas: "3301050505050005",
      noPend: "211146",
      statusSeleksi: "Lulus",
      prodiDiterima: "Kriya",
      jalurDiterima: "Mandiri",
    },
    {
      id: 6,
      nama: "Fitri Handayani",
      nomorIdentitas: "3301060606060006",
      noPend: "211113",
      statusSeleksi: "Lulus",
      prodiDiterima: "Kriya",
      jalurDiterima: "Mandiri",
    },
    {
      id: 7,
      nama: "Gilang Ramadhan",
      nomorIdentitas: "3301070707070007",
      noPend: "211105",
      statusSeleksi: "Lulus",
      prodiDiterima: "Kriya",
      jalurDiterima: "Mandiri",
    },
    {
      id: 8,
      nama: "Hani Putri",
      nomorIdentitas: "3301080808080008",
      noPend: "211099",
      statusSeleksi: "Lulus",
      prodiDiterima: "Kriya",
      jalurDiterima: "Mandiri",
    },
    {
      id: 9,
      nama: "Indra Permana",
      nomorIdentitas: "3301090909090009",
      noPend: "211066",
      statusSeleksi: "Lulus",
      prodiDiterima: "Kriya",
      jalurDiterima: "Mandiri",
    },
    {
      id: 10,
      nama: "Joko Widodo",
      nomorIdentitas: "3301101010101010",
      noPend: "211064",
      statusSeleksi: "Lulus",
      prodiDiterima: "Kriya",
      jalurDiterima: "Mandiri",
    },
    {
      id: 11,
      nama: "Kartika Sari",
      nomorIdentitas: "3301111111111011",
      noPend: "211023",
      statusSeleksi: "Lulus",
      prodiDiterima: "Kriya",
      jalurDiterima: "Mandiri",
    },
    {
      id: 12,
      nama: "Linda Maharani",
      nomorIdentitas: "3301121212121012",
      noPend: "211022",
      statusSeleksi: "Lulus",
      prodiDiterima: "Kriya",
      jalurDiterima: "Mandiri",
    },
    {
      id: 13,
      nama: "Muhammad Iqbal",
      nomorIdentitas: "3301131313131013",
      noPend: "211021",
      statusSeleksi: "Lulus",
      prodiDiterima: "Kriya",
      jalurDiterima: "Mandiri",
    },
    {
      id: 14,
      nama: "Nita Anggraini",
      nomorIdentitas: "3301141414141014",
      noPend: "211020",
      statusSeleksi: "Lulus",
      prodiDiterima: "Kriya",
      jalurDiterima: "Mandiri",
    },
    {
      id: 15,
      nama: "Oki Setiawan",
      nomorIdentitas: "3301151515151015",
      noPend: "211019",
      statusSeleksi: "Lulus",
      prodiDiterima: "Kriya",
      jalurDiterima: "Mandiri",
    },
  ]);

  const handleCheckboxChange = (id: number) => {
    setSelectedRows((prev) =>
      prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]
    );
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      const allIds = displayedData.map((item) => item.id);
      setSelectedRows(allIds);
    } else {
      setSelectedRows([]);
    }
  };

  const handleStatusChange = (id: number, field: keyof Mahasiswa, value: string) => {
    setDataMahasiswa((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const handleSimpan = () => {
    console.log("Data yang disimpan:", dataMahasiswa.filter((m) => selectedRows.includes(m.id)));
    alert(`Menyimpan ${selectedRows.length} data mahasiswa yang dipilih`);
  };

  const handleTampilkan = () => {
    console.log("Menampilkan data untuk jalur:", jalurSeleksi);
  };

  // Filter data berdasarkan rows per page
  const displayedData = dataMahasiswa.slice(0, rowsPerPage);

  const allSelected = displayedData.length > 0 && selectedRows.length === displayedData.length;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-gray-800">Lulus Seleksi Mahasiswa Baru Jalur Mandiri</h1>
      </div>

      {/* Filter Jalur Seleksi */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-4">
            <label className="text-sm text-gray-700 min-w-[100px]">
              Jalur Seleksi:
            </label>
            <Select value={jalurSeleksi} onValueChange={setJalurSeleksi}>
              <SelectTrigger className="w-[250px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Mandiri">Mandiri</SelectItem>
                <SelectItem value="SNBP">SNBP</SelectItem>
                <SelectItem value="SNBT">SNBT</SelectItem>
                <SelectItem value="Prestasi">Prestasi</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={handleTampilkan} className="bg-blue-600 hover:bg-blue-700">
              Tampilkan
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Filter Show Rows */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-700">Show</span>
        <Select
          value={rowsPerPage.toString()}
          onValueChange={(value) => setRowsPerPage(parseInt(value))}
        >
          <SelectTrigger className="w-[80px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="5">5</SelectItem>
            <SelectItem value="10">10</SelectItem>
            <SelectItem value="50">50</SelectItem>
          </SelectContent>
        </Select>
        <span className="text-sm text-gray-700">rows</span>
      </div>

      {/* Tabel */}
      <Card>
        <CardContent className="pt-6">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50">
                  <TableHead className="text-center w-[50px]">No</TableHead>
                  <TableHead>Nama Peserta</TableHead>
                  <TableHead className="text-center">No. Pend</TableHead>
                  <TableHead className="text-center w-[150px]">Status Seleksi</TableHead>
                  <TableHead className="text-center w-[180px]">Prodi Diterima</TableHead>
                  <TableHead className="text-center w-[150px]">Jalur Diterima</TableHead>
                  <TableHead className="text-center w-[80px]">
                    <Checkbox
                      checked={allSelected}
                      onCheckedChange={handleSelectAll}
                    />
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {displayedData.map((mhs, index) => (
                  <TableRow key={mhs.id}>
                    <TableCell className="text-center">{index + 1}</TableCell>
                    <TableCell>
                      <div>{mhs.nama} ,</div>
                      <div className="text-sm text-gray-600">{mhs.nomorIdentitas}</div>
                    </TableCell>
                    <TableCell className="text-center">{mhs.noPend}</TableCell>
                    <TableCell>
                      <Select
                        value={mhs.statusSeleksi}
                        onValueChange={(value) =>
                          handleStatusChange(mhs.id, "statusSeleksi", value)
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Lulus">Lulus</SelectItem>
                          <SelectItem value="Tidak Lulus">Tidak Lulus</SelectItem>
                          <SelectItem value="Cadangan">Cadangan</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell>
                      <Select
                        value={mhs.prodiDiterima}
                        onValueChange={(value) =>
                          handleStatusChange(mhs.id, "prodiDiterima", value)
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Kriya">Kriya</SelectItem>
                          <SelectItem value="Seni Rupa Murni">Seni Rupa Murni</SelectItem>
                          <SelectItem value="Desain Interior">Desain Interior</SelectItem>
                          <SelectItem value="Seni Musik">Seni Musik</SelectItem>
                          <SelectItem value="Seni Tari">Seni Tari</SelectItem>
                          <SelectItem value="Desain Komunikasi Visual">Desain Komunikasi Visual</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell>
                      <Select
                        value={mhs.jalurDiterima}
                        onValueChange={(value) =>
                          handleStatusChange(mhs.id, "jalurDiterima", value)
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Mandiri">Mandiri</SelectItem>
                          <SelectItem value="SNBP">SNBP</SelectItem>
                          <SelectItem value="SNBT">SNBT</SelectItem>
                          <SelectItem value="Prestasi">Prestasi</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell className="text-center">
                      <Checkbox
                        checked={selectedRows.includes(mhs.id)}
                        onCheckedChange={() => handleCheckboxChange(mhs.id)}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Info */}
          <div className="mt-4 text-sm text-gray-600">
            Menampilkan {displayedData.length} dari {dataMahasiswa.length} data
          </div>
        </CardContent>
      </Card>

      {/* Tombol Simpan */}
      <div className="flex justify-end">
        <Button
          onClick={handleSimpan}
          className="bg-green-600 hover:bg-green-700"
          disabled={selectedRows.length === 0}
        >
          <Save className="mr-2 h-4 w-4" />
          Simpan ({selectedRows.length} data dipilih)
        </Button>
      </div>
    </div>
  );
}
