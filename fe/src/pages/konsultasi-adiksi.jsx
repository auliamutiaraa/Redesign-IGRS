import { Wrench } from 'lucide-react';
import StatusPage from '@/components/shared/status-page';

export default function KonsultasiAdiksi() {
  return (
    <StatusPage
      icon={Wrench}
      title="Halaman Sedang Dalam Pengembangan"
      descriptions={[
        'Fitur ini masih dalam tahap pengembangan.',
        'Kami sedang berusaha menghadirkan fitur ini sebaik mungkin agar dapat digunakan dalam waktu dekat.',
      ]}
      footnote="Terima kasih atas pengertian dan kesabaran Anda."
      buttonText="Kembali ke Beranda"
      buttonTo="/"
    />
  );
}
