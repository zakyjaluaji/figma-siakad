import { Alert, AlertDescription } from "./ui/alert";
import { AlertCircle } from "lucide-react";

export function FilterWarning() {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <Alert className="max-w-2xl border-yellow-200 bg-yellow-50">
        <AlertCircle className="h-5 w-5 text-yellow-600" />
        <AlertDescription className="text-yellow-800 ml-2">
          <div className="space-y-2">
            <p className="font-semibold">Silakan pilih Program Studi dan Tahun Akademik terlebih dahulu</p>
            <p className="text-sm">
              Gunakan filter Program Studi dan Tahun Akademik di sidebar sebelah kiri untuk menampilkan data.
            </p>
          </div>
        </AlertDescription>
      </Alert>
    </div>
  );
}
