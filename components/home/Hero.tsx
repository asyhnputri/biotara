"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, Leaf, Cpu, Flame } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-green-50 via-white to-white pt-28">
      {/* Background */}
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_top_right,#bbf7d0,transparent_35%)]" />
      <div className="absolute left-0 bottom-0 h-[350px] w-[350px] rounded-full bg-green-100 blur-3xl opacity-60" />
      <div className="absolute right-0 top-0 h-[450px] w-[450px] rounded-full bg-green-200 blur-[120px] opacity-40" />

      <div className="mx-auto grid min-h-[90vh] max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-8">

        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .7 }}
        >

          <div className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-white px-5 py-2 shadow-sm">
            <Leaf className="text-green-600" size={18} />
            <span className="text-sm font-semibold text-green-700">
              Renewable Energy Platform
            </span>
          </div>

          <h1 className="mt-7 text-5xl font-extrabold leading-tight tracking-tight text-gray-900 lg:text-7xl">
            Turning Organic Waste
            <span className="block text-green-600">
              Into Clean Energy
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-gray-600">
            BIOTARA transforms organic waste into renewable biogas using
            smart IoT monitoring, helping communities, industries, and
            governments build a cleaner and more sustainable future.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Button
              size="lg"
              className="rounded-full bg-green-600 px-8 hover:bg-green-700"
            >
              Explore BIOTARA
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="rounded-full px-8"
            >
              Watch Demo
            </Button>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-5">

            <div className="rounded-2xl border bg-white p-5 shadow-sm">
              <Cpu className="mb-3 text-green-600" />
              <h3 className="font-semibold">
                Smart IoT
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Real-time monitoring
              </p>
            </div>

            <div className="rounded-2xl border bg-white p-5 shadow-sm">
              <Flame className="mb-3 text-orange-500" />
              <h3 className="font-semibold">
                Renewable
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Clean Biogas Energy
              </p>
            </div>

            <div className="rounded-2xl border bg-white p-5 shadow-sm">
              <Leaf className="mb-3 text-green-600" />
              <h3 className="font-semibold">
                ESG Impact
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Sustainable Solution
              </p>
            </div>

          </div>

        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: .8 }}
          className="relative flex justify-center"
        >

          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative"
          >

            <div className="relative">
  <Image
    src="/images/hero/biotara-dashboard.png"
    alt="BIOTARA App"
    width={340}
    height={720}
    priority
    className="rounded-[38px]"
  />
</div>
            {/* Floating Card 1 */}
            <div className="absolute -left-14 top-20 rounded-2xl bg-white p-5 shadow-xl">
              <p className="text-3xl font-bold text-green-600">
                85%
              </p>
              <p className="text-sm text-gray-500">
                Methane
              </p>
            </div>

            {/* Floating Card 2 */}
            <div className="absolute -right-10 bottom-24 rounded-2xl bg-white p-5 shadow-xl">
              <p className="text-3xl font-bold text-orange-500">
                2 Ton
              </p>
              <p className="text-sm text-gray-500">
                Waste / Day
              </p>
            </div>

          </motion.div>

        </motion.div>

      </div>
    </section>
  );
}