import { Leaf, Recycle, Cpu } from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      className="py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Heading */}
        <div className="max-w-3xl mx-auto text-center">

          <span className="text-green-600 font-semibold uppercase tracking-widest">
            Tentang BIOTARA
          </span>

          <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-gray-900">
            Mengubah Sampah Organik Menjadi Energi Bersih Berbasis Teknologi
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            BIOTARA atau Bioenergi untuk Nusantara merupakan platform pengelolaan biogas yang mengintegrasikan
            teknologi Internet of Things (IoT), aplikasi digital, dan sistem
            monitoring real-time untuk mengoptimalkan proses pengolahan sampah
            organik menjadi energi terbarukan yang lebih efisien, aman, dan
            berkelanjutan.
          </p>

        </div>

        {/* Card */}
        <div className="mt-20 grid gap-8 md:grid-cols-3">

          <div className="rounded-3xl border bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl">

            <Leaf className="h-10 w-10 text-green-600" />

            <h3 className="mt-6 text-2xl font-semibold">
              Ramah Lingkungan
            </h3>

            <p className="mt-3 leading-7 text-gray-600">
              Mengurangi limbah organik sekaligus menekan emisi gas rumah kaca
              melalui pemanfaatan energi terbarukan.
            </p>

          </div>

          <div className="rounded-3xl border bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl">

            <Cpu className="h-10 w-10 text-green-600" />

            <h3 className="mt-6 text-2xl font-semibold">
              Monitoring IoT
            </h3>

            <p className="mt-3 leading-7 text-gray-600">
              Sensor pintar memantau tekanan gas, suhu, volume biogas, serta
              performa biodigester secara real-time.
            </p>

          </div>

          <div className="rounded-3xl border bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl">

            <Recycle className="h-10 w-10 text-green-600" />

            <h3 className="mt-6 text-2xl font-semibold">
              Ekonomi Sirkular
            </h3>

            <p className="mt-3 leading-7 text-gray-600">
              Menghubungkan masyarakat, pemerintah, dan pelaku industri dalam
              satu ekosistem pengelolaan sampah yang berkelanjutan.
            </p>

          </div>

        </div>

        {/* Statistik */}
        <div className="mt-24 grid grid-cols-2 gap-6 lg:grid-cols-4">

          <div className="rounded-3xl bg-green-50 p-8 text-center">
            <h3 className="text-4xl font-bold text-green-600">
              500+
            </h3>
            <p className="mt-2 text-gray-600">
              Pengguna Potensial
            </p>
          </div>

          <div className="rounded-3xl bg-green-50 p-8 text-center">
            <h3 className="text-4xl font-bold text-green-600">
              2 Ton
            </h3>
            <p className="mt-2 text-gray-600">
              Sampah Organik / Hari
            </p>
          </div>

          <div className="rounded-3xl bg-green-50 p-8 text-center">
            <h3 className="text-4xl font-bold text-green-600">
              85%
            </h3>
            <p className="mt-2 text-gray-600">
              Efisiensi Metana
            </p>
          </div>

          <div className="rounded-3xl bg-green-50 p-8 text-center">
            <h3 className="text-4xl font-bold text-green-600">
              24/7
            </h3>
            <p className="mt-2 text-gray-600">
              Monitoring IoT
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}