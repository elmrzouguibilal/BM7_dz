"use client";

import { motion } from "framer-motion";
import {
  Brain,
  CalendarDays,
  Moon,
  Zap,
  Palette,
  Globe,
  Download,
  Shield,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "ذكاء اصطناعي متقدم",
    description:
      "يحلل ذكاء الاصطناعي مدخلاتك وينشئ جدولاً يوميًا مثاليًا مخصصًا لك بالكامل.",
    color: "from-violet-500 to-purple-600",
  },
  {
    icon: CalendarDays,
    title: "جدول يومي ذكي",
    description:
      "توزيع متوازن للوقت بين العمل، الدراسة، الهوايات، والراحة بشكل تلقائي.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Moon,
    title: "أوقات الصلاة التلقائية",
    description:
      "يحدد موقعك الجغرافي ويضيف أوقات الصلاة الخمسة تلقائيًا في جدولك اليومي.",
    color: "from-emerald-500 to-teal-600",
  },
  {
    icon: Zap,
    title: "تحسين الإنتاجية",
    description:
      "اقتراحات ذكية لتحسين روتينك اليومي وزيادة إنتاجيتك بنسبة تصل إلى 40%.",
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: Palette,
    title: "تصميم عصري",
    description:
      "واجهة مستخدم مستوحاة من Apple وNotion مع دعم الوضع الليلي والنهاري.",
    color: "from-pink-500 to-rose-500",
  },
  {
    icon: Globe,
    title: "دعم كامل للعربية",
    description:
      "واجهة عربية بالكامل مع دعم RTL وجميع الميزات مترجمة بشكل احترافي.",
    color: "from-indigo-500 to-blue-600",
  },
  {
    icon: Download,
    title: "تصدير الجدول",
    description:
      "حمل جدولك كصورة PNG أو انسخه بنقرة واحدة لمشاركته مع الآخرين.",
    color: "from-cyan-500 to-sky-500",
  },
  {
    icon: Shield,
    title: "مجاني بالكامل",
    description:
      "استخدم جميع الميزات الأساسية مجانًا. قريبًا: خطة Premium بدون إعلانات.",
    color: "from-green-500 to-emerald-600",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 sm:py-32 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            ميزات <span className="gradient-text">متكاملة</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            كل ما تحتاجه لتنظيم يومك في مكان واحد
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="group relative p-6 rounded-2xl glass border border-border/50 hover:border-primary/20 transition-all duration-300"
            >
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-lg`}
              >
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
