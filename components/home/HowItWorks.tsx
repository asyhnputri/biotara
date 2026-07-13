import {
  Trash2,
  Factory,
  Smartphone,
  Flame,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    icon: Trash2,
    title: "Sampah Organik",
    description:
      "Masyarakat atau mitra memasukkan sampah organik ke dalam BioBin.",
  },
  {
    icon: Factory,
    title: "Proses Biodigester",
    description:
      "Sampah diproses menjadi biogas melalui sistem biodigester yang efisien.",
  },
  {
    icon: Smartphone,
    title: "Monitoring IoT",
    description:
      "Sensor IoT memantau kondisi biodigester secara real-time melalui aplikasi BIOTARA.",
  },
  {
    icon: Flame,
    title: "Energi Terbarukan",
    description:
      "Biogas dimanfaatkan sebagai energi bersih untuk kebutuhan rumah tangga maupun industri.",
  },
];

export default function HowItWorks() {
  return (
    <section id="technology" className="py-24 bg-green-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="text-center max-w-3xl mx-auto">
          <span className="text-green-600 font-semibold uppercase tracking-widest">
            Cara Kerja
          </span>

          <h2 className="mt-4 text-4xl lg:text-5xl font-bold">
            Bagaimana BIOTARA Bekerja?
          </h2>

          <p className="mt-6 text-lg text-gray-600 leading-8">
            BIOTARA menghubungkan pengelolaan sampah organik, teknologi IoT,
            dan produksi biogas menjadi satu ekosistem energi terbarukan yang
            efisien dan berkelanjutan.
          </p>
        </div>

        <div className="mt-20 grid gap-8 lg:grid-cols-4">

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={index}
                className="relative rounded-3xl bg-white p-8 shadow-sm hover:-translate-y-2 hover:shadow-xl transition-all"
              >
                <div className="w-14 h-14 rounded-2xl bg-green-100 flex items-center justify-center">
                  <Icon className="text-green-600" />
                </div>

                <h3 className="mt-6 text-2xl font-semibold">
                  {step.title}
                </h3>

                <p className="mt-3 text-gray-600 leading-7">
                  {step.description}
                </p>

                {index !== steps.length - 1 && (
                  <ArrowRight className="hidden lg:block absolute -right-5 top-1/2 text-green-500" />
                )}
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}