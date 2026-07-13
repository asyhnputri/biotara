export default function Footer() {
  return (
    <footer className="bg-green-700 text-white">

      <div className="max-w-6xl mx-auto px-6 py-12">

        <div className="grid gap-10 md:grid-cols-3">

          {/* Brand */}
          <div>

            <h3 className="text-2xl font-bold">
              BIOTARA
            </h3>

            <p className="mt-4 leading-relaxed text-green-100">
              Platform inovasi biogas yang mengubah limbah organik
              menjadi energi terbarukan untuk mendukung lingkungan
              yang lebih berkelanjutan.
            </p>

          </div>

          {/* Navigasi */}
          <div>

            <h4 className="mb-4 text-lg font-semibold">
              Navigasi
            </h4>

            <ul className="space-y-3 text-green-100">

              <li>
                <a
                  href="#about"
                  className="transition hover:text-white"
                >
                  Tentang
                </a>
              </li>

              <li>
                <a
                  href="#technology"
                  className="transition hover:text-white"
                >
                  Teknologi
                </a>
              </li>

              <li>
                <a
                  href="#features"
                  className="transition hover:text-white"
                >
                  Fitur
                </a>
              </li>

              <li>
                <a
                  href="#impact"
                  className="transition hover:text-white"
                >
                  Dampak
                </a>
              </li>

              <li>
                <a
                  href="#kontak"
                  className="transition hover:text-white"
                >
                  Kontak
                </a>
              </li>

            </ul>

          </div>

          {/* Logo BIOTARA */}
          <div>

            <h4 className="mb-4 text-lg font-semibold">
              Tentang BIOTARA
            </h4>

            <img
              src="/images/logo/logo.png"
              alt="Logo BIOTARA"
              className="mb-4 w-40"
            />

            <p className="leading-relaxed text-green-100">
              Inovasi energi terbarukan melalui pemanfaatan
              biogas untuk mendukung masa depan Indonesia
              yang lebih hijau dan berkelanjutan.
            </p>

          </div>

        </div>

        {/* Copyright */}
        <div className="mt-10 border-t border-green-600 pt-6 text-center text-green-200">

          <p>
            © 2026 BIOTARA. All Rights Reserved.
          </p>

        </div>

      </div>

    </footer>
  );
}