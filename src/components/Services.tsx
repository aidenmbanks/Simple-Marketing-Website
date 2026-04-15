import { motion } from 'motion/react';
import { Globe, Zap, Layout } from 'lucide-react';

const services = [
  {
    title: "Digital Presence",
    description: "Modern web design and local SEO strategies that help your business stand out in the community.",
    icon: Globe,
    color: "bg-blue-500",
  },
  {
    title: "Simple AI Automations",
    description: "Time-saving workflows like lead categorization and customer service routing to free up your day.",
    icon: Zap,
    color: "bg-brand-accent",
  },
  {
    title: "Custom Solutions",
    description: "Bespoke apps, dashboards, and internal tools built specifically for your unique business needs.",
    icon: Layout,
    color: "bg-purple-500",
  }
];

export default function Services() {
  return (
    <section id="services" className="pb-14">
      <div className="max-w-7xl mx-auto px-10 md:px-[60px]">
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-2xl border border-black/5 bg-white shadow-sleek transition-all group"
            >
              <div className="w-11 h-11 bg-[#ECFDF5] rounded-xl flex items-center justify-center mb-5">
                <service.icon className="w-6 h-6 text-brand-accent" />
              </div>
              <h3 className="text-lg font-bold mb-3">{service.title}</h3>
              <p className="text-sm text-brand-text-muted leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
