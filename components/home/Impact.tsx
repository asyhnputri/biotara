import { Leaf, Users, Building2, TrendingUp } from "lucide-react";

const impacts = [
  {
    icon: Leaf,
    title: "Environmental",
    description:
      "Mengurangi limbah organik, emisi gas rumah kaca, dan mendukung penggunaan energi terbarukan.",
  },
  {
    icon: Users,
    title: "Social",
    description:
      "Memberdayakan masyarakat melalui pengelolaan sampah yang lebih bernilai dan berkelanjutan.",
  },
  {
    icon: Building2,
    title: "Governance",
    description:
      "Menyediakan data monitoring yang transparan untuk pemerintah, mitra, dan perusahaan.",
  },
];

export default function Impact() {
  return (
    <section
      id="impact"
      className="py-24 bg-gradient-to-br from-green-600 to-green-700 text-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="text-center max-w-3xl mx-auto">

          <span className="uppercase tracking-widest font-semibold text-green-100">
            Dampak BIOTARA
          </span>

          <h2 className="mt-4 text-4xl lg:text-5xl font-bold">
            Menciptakan Dampak Nyata Melalui ESG
          </h2>

          <p className="mt-6 text-lg text-green-100 leading-8">
            BIOTARA tidak hanya menghasilkan energi bersih, tetapi juga
            memberikan manfaat bagi lingkungan, masyarakat, dan tata kelola
            yang lebih baik.
          </p>

        </div>

        <div className="mt-20 grid gap-8 lg:grid-cols-3">

          {impacts.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 p-8 transition hover:-translate-y-2 hover:bg-white/20"
              >
                <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center">
                  <Icon size={30} />
                </div>

                <h3 className="mt-6 text-2xl font-semibold">
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-green-100">
                  {item.description}
                </p>
              </div>
            );
          })}

        </div>

        {/* Statistik */}

        <div className="mt-24 grid grid-cols-2 gap-6 lg:grid-cols-4">

          <div className="rounded-3xl bg-white text-center p-8">
            <TrendingUp className="mx-auto text-green-600 mb-4" />
            <h3 className="text-4xl font-bold text-green-600">
              2 Ton
            </h3>
            <p className="mt-2 text-gray-600">
              Sampah Organik / Hari
            </p>
          </div>

          <div className="rounded-3xl bg-white text-center p-8">
            <Leaf className="mx-auto text-green-600 mb-4" />
            <h3 className="text-4xl font-bold text-green-600">
              85%
            </h3>
            <p className="mt-2 text-gray-600">
              Efisiensi Metana
            </p>
          </div>

          <div className="rounded-3xl bg-white text-center p-8">
            <Users className="mx-auto text-green-600 mb-4" />
            <h3 className="text-4xl font-bold text-green-600">
              500+
            </h3>
            <p className="mt-2 text-gray-600">
              Pengguna Potensial
            </p>
          </div>

          <div className="rounded-3xl bg-white text-center p-8">
            <Building2 className="mx-auto text-green-600 mb-4" />
            <h3 className="text-4xl font-bold text-green-600">
              ESG
            </h3>
            <p className="mt-2 text-gray-600">
              Sustainable Solution
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}