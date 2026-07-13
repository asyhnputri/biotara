export default function Partners() {
  const partners = [
    {
      name: "Peternak Lokal",
      desc: "Penyedia sumber limbah organik sebagai bahan baku biogas.",
      icon: "🐄",
    },
    {
      name: "Kelompok Tani",
      desc: "Pemanfaatan hasil biogas untuk mendukung pertanian berkelanjutan.",
      icon: "🌱",
    },
    {
      name: "Pemerintah Desa",
      desc: "Mendukung program energi bersih dan pengelolaan lingkungan.",
      icon: "🏡",
    },
    {
      name: "UMKM",
      desc: "Membuka peluang pemanfaatan energi alternatif untuk usaha lokal.",
      icon: "🏪",
    },
    {
      name: "Komunitas Lingkungan",
      desc: "Bersama meningkatkan kesadaran terhadap energi terbarukan.",
      icon: "🌍",
    },
    {
      name: "Industri Energi",
      desc: "Kolaborasi dalam pengembangan teknologi energi hijau.",
      icon: "⚡",
    },
  ];

  return (
    <section
      id="mitra"
      className="py-20 bg-green-50"
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">

          <h2 className="text-3xl md:text-4xl font-bold text-green-800">
            Mitra BIOTARA
          </h2>

          <p className="mt-4 text-gray-600">
            BIOTARA berkolaborasi dengan berbagai pihak untuk membangun
            ekosistem energi biogas yang berkelanjutan.
          </p>

        </div>


        {/* Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-12">

          {partners.map((partner) => (
            <div
              key={partner.name}
              className="
                bg-white 
                rounded-2xl 
                p-6 
                text-center
                border border-green-100
                hover:shadow-lg
                hover:-translate-y-1
                transition
              "
            >

              <div className="
                w-14 
                h-14 
                mx-auto 
                rounded-full 
                bg-green-100 
                flex 
                items-center 
                justify-center
                text-2xl
                mb-4
              ">
                {partner.icon}
              </div>


              <h3 className="font-semibold text-green-800">
                {partner.name}
              </h3>


              <p className="text-sm text-gray-600 mt-2">
                {partner.desc}
              </p>


            </div>
          ))}

        </div>

      </div>
    </section>
  );
}