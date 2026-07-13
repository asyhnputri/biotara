import {
  Cpu,
  Bell,
  BarChart3,
  Flame,
  MapPinned,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: Cpu,
    title: "Monitoring IoT",
    description:
      "Memantau tekanan, suhu, volume gas, dan kondisi biodigester secara real-time.",
  },
  {
    icon: BarChart3,
    title: "Dashboard Analytics",
    description:
      "Visualisasi data produksi biogas dan performa sistem dalam satu dashboard.",
  },
  {
    icon: Bell,
    title: "Notifikasi Otomatis",
    description:
      "Memberikan peringatan ketika terjadi penurunan performa atau kondisi abnormal.",
  },
  {
    icon: Flame,
    title: "Monitoring Biogas",
    description:
      "Mengawasi kualitas dan jumlah biogas yang dihasilkan setiap saat.",
  },
  {
    icon: MapPinned,
    title: "Pelacakan Lokasi",
    description:
      "Menampilkan lokasi BioBin dan biodigester melalui peta interaktif.",
  },
  {
    icon: ShieldCheck,
    title: "Keamanan Data",
    description:
      "Seluruh data monitoring tersimpan secara aman dan dapat diakses kapan saja.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="text-center max-w-3xl mx-auto">
          <span className="text-green-600 font-semibold uppercase tracking-widest">
            Fitur Utama
          </span>

          <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-gray-900">
            Teknologi yang Membuat BIOTARA Lebih Cerdas
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            BIOTARA menghadirkan berbagai fitur yang membantu proses
            pengelolaan biogas menjadi lebih efisien, aman, dan mudah dipantau.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className="group rounded-3xl border border-gray-200 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:border-green-500 hover:shadow-xl"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 transition group-hover:bg-green-600">
                  <Icon className="text-green-600 transition group-hover:text-white" />
                </div>

                <h3 className="mt-6 text-2xl font-semibold text-gray-900">
                  {feature.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-600">
                  {feature.description}
                </p>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}