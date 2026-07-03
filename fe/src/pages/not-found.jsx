import { FileQuestion } from 'lucide-react';
import StatusPage from '@/components/shared/status-page';

export default function NotFound() {
  return (
    <StatusPage
      icon={FileQuestion}
      title="404 - Halaman Tidak Ditemukan"
      descriptions={[
        'Maaf, halaman yang Anda cari tidak dapat ditemukan.',
        'Kemungkinan halaman telah dipindahkan, dihapus, atau URL yang Anda masukkan tidak valid.',
        'Silakan kembali ke halaman utama untuk melanjutkan.',
      ]}
      buttonText="Coba Lagi"
      buttonTo="/"
    />
  );
}
