import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Construction, ArrowLeft } from "lucide-react";

interface ComingSoonPageProps {
  title: string;
  description?: string;
}

export function ComingSoonPage({ title, description }: ComingSoonPageProps) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-gray-900 mb-2">{title}</h2>
        {description && (
          <p className="text-sm text-gray-600">{description}</p>
        )}
      </div>

      {/* Coming Soon Card */}
      <Card className="p-12">
        <div className="text-center max-w-md mx-auto">
          <div className="mb-6">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-blue-100 mb-4">
              <Construction className="w-10 h-10 text-blue-600" />
            </div>
            <h3 className="text-gray-900 mb-2">Halaman Dalam Pengembangan</h3>
            <p className="text-sm text-gray-600">
              Fitur <span className="font-semibold">{title}</span> sedang dalam tahap pengembangan
              dan akan segera tersedia.
            </p>
          </div>

          <div className="space-y-3 text-sm text-gray-600">
            <p>Tim kami sedang bekerja keras untuk menghadirkan fitur terbaik untuk Anda.</p>
            <p className="text-xs text-gray-500">
              Untuk informasi lebih lanjut, silakan hubungi bagian IT atau admin sistem.
            </p>
          </div>
        </div>
      </Card>

      {/* Feature Preview (Optional) */}
      <Card className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-100">
        <div className="flex items-start gap-4">
          <div className="flex-1">
            <h4 className="text-gray-900 mb-2">Yang Akan Datang</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-600"></div>
                Interface yang user-friendly dan intuitif
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-600"></div>
                Fitur lengkap sesuai kebutuhan
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-600"></div>
                Integrasi dengan sistem akademik
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-600"></div>
                Export dan reporting yang komprehensif
              </li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
