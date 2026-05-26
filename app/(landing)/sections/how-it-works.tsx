"use client";

import { motion } from "framer-motion";
import { Pencil, ListChecks, Sparkles, Eye } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Pencil,
    title: "أدخل بياناتك",
    description:
      "أدخل مهامك اليومية، أوقات العمل، الهوايات، وقت النوم، والموقع الجغرافي.",
  },
  {
    number: "02",
    icon: Sparkles,
    title: "يحلل الذكاء الاصطناعي",
    description:
      "يحلل النظام مدخلاتك ويحدد أفضل توزيع للوقت مع مراعاة أوقات الصلاة.",
  },
  {
    number: "03",
    icon: ListChecks,
    title: "ينشئ الجدول",
    description:
      "يولد جدول يومي ذكي ومتوازن بين العمل والراحة والعبادة.",
  },
  {
    number: "04",
    icon: Eye,
    title: "راجع وعدّل",
    description:
      "شاهد جدولك، عدّله يدويًا إذا أردت، ثم احفظه أو شاركه.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 sm:py-32 relative">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-violet-500/5 rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            كيف يعمل <span className="gradient-text">LifeFlow</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            أربع خطوات بسيطة لتنظيم يومك بالكامل
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative"
            >
              <div className="text-6xl font-bold text-muted/20 absolute -top-4 right-0">
                {step.number}
              </div>
              <div className="relative pt-8">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center mb-5 shadow-lg shadow-violet-500/20">
                  <step.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 -left-4 w-8 h-[2px] bg-gradient-to-l from-violet-500/50 to-transparent" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
