import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import {
  Building2,
  Users,
  CreditCard,
  BarChart3,
  ArrowRight,
  Check,
  Sparkles,
  Home,
  ChevronRight,
} from "lucide-react";
import heroImage from "@assets/generated_images/abstract_3d_dark_saas_hero.png";

function useScrollAnimation(threshold = 0.1) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return { ref, isInView };
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "glass-strong shadow-2xl" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[hsl(var(--primary))] to-[hsl(var(--accent))] flex items-center justify-center">
            <Home className="w-5 h-5 text-background" />
          </div>
          <span className="font-display text-xl font-semibold tracking-tight">
            RentFlow
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#features"
            className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium"
          >
            Features
          </a>
          <a
            href="#how-it-works"
            className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium"
          >
            How it Works
          </a>
          <a
            href="#benefits"
            className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium"
          >
            Benefits
          </a>
        </div>
        <button
          data-testid="button-get-started-nav"
          className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(174,72%,46%)] text-primary-foreground font-medium text-sm hover:shadow-lg hover:shadow-[hsl(var(--primary)/0.3)] transition-all duration-300 hover:scale-105"
        >
          Get Started
        </button>
      </div>
    </motion.nav>
  );
}

function HeroSection() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 150]);
  const y2 = useTransform(scrollY, [0, 500], [0, -100]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt=""
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
      </div>

      <motion.div
        style={{ y: y2 }}
        className="absolute top-20 left-[10%] w-72 h-72 rounded-full bg-[hsl(var(--primary)/0.15)] blur-[100px] animate-pulse-glow"
      />
      <motion.div
        style={{ y: y1 }}
        className="absolute bottom-20 right-[15%] w-96 h-96 rounded-full bg-[hsl(var(--accent)/0.1)] blur-[120px] animate-pulse-glow"
      />

      <motion.div
        className="absolute top-1/4 right-[20%] w-20 h-20 rounded-2xl glass rotate-12 animate-float opacity-60"
        style={{ y: y1 }}
      />
      <motion.div
        className="absolute bottom-1/3 left-[15%] w-16 h-16 rounded-full glass animate-float-delayed opacity-50"
        style={{ y: y2 }}
      />
      <motion.div
        className="absolute top-1/2 right-[10%] w-12 h-12 rounded-lg glass -rotate-12 animate-float-slow opacity-40"
        style={{ y: y1 }}
      />

      <motion.div
        style={{ opacity }}
        className="relative z-10 max-w-5xl mx-auto px-6 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
        >
          <Sparkles className="w-4 h-4 text-[hsl(var(--primary))]" />
          <span className="text-sm text-muted-foreground">
            Trusted by 2,000+ landlords
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6"
        >
          <span className="block">Simplify Rent</span>
          <span className="text-gradient text-glow">Collection</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          The modern platform for landlords to manage properties, track
          payments, and stay organized — all in one beautiful dashboard.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            data-testid="button-get-started-hero"
            className="group px-8 py-4 rounded-full bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(174,72%,46%)] text-primary-foreground font-semibold text-lg hover:shadow-xl hover:shadow-[hsl(var(--primary)/0.4)] transition-all duration-300 hover:scale-105 flex items-center gap-2"
          >
            Get Started Free
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            data-testid="button-watch-demo"
            className="px-8 py-4 rounded-full glass text-foreground font-semibold text-lg hover:bg-white/10 transition-all duration-300"
          >
            Watch Demo
          </button>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2"
        >
          <div className="w-1.5 h-3 rounded-full bg-muted-foreground/50" />
        </motion.div>
      </div>
    </section>
  );
}

const features = [
  {
    icon: Building2,
    title: "Property Management",
    description:
      "Organize all your properties in one place. Track addresses, units, and key details effortlessly.",
    gradient: "from-[hsl(var(--primary))] to-[hsl(174,72%,40%)]",
  },
  {
    icon: Users,
    title: "Tenant Tracking",
    description:
      "Manage tenant information, lease dates, and contact details with a clean, intuitive interface.",
    gradient: "from-[hsl(var(--accent))] to-[hsl(280,70%,50%)]",
  },
  {
    icon: CreditCard,
    title: "Payment Monitoring",
    description:
      "See who has paid and who hasn't at a glance. Never miss a late payment again.",
    gradient: "from-[hsl(350,80%,60%)] to-[hsl(20,90%,55%)]",
  },
  {
    icon: BarChart3,
    title: "Monthly Overview",
    description:
      "Visual dashboards show your income, pending amounts, and payment trends over time.",
    gradient: "from-[hsl(200,80%,55%)] to-[hsl(var(--primary))]",
  },
];

function FeaturesSection() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="features" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 noise-overlay" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[hsl(var(--primary)/0.05)] rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-[hsl(var(--primary)/0.1)] text-[hsl(var(--primary))] mb-4">
            Features
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Everything you need to
            <br />
            <span className="text-gradient">manage rent</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Powerful tools designed specifically for landlords and property
            managers
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative"
            >
              <div
                className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl blur-xl -z-10"
                style={{
                  background: `linear-gradient(135deg, hsl(var(--primary) / 0.1), hsl(var(--accent) / 0.1))`,
                }}
              />
              <div className="glass-strong rounded-3xl p-8 h-full hover:border-[hsl(var(--primary)/0.3)] transition-all duration-500 group-hover:translate-y-[-4px]">
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-display text-2xl font-semibold mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const steps = [
  {
    number: "01",
    title: "Add Your Properties",
    description:
      "Enter your property details — addresses, unit numbers, and rental amounts.",
  },
  {
    number: "02",
    title: "Register Tenants",
    description:
      "Add tenant information and link them to their respective properties.",
  },
  {
    number: "03",
    title: "Track Payments",
    description:
      "Mark rent as paid or pending. Get instant visibility into your cash flow.",
  },
];

function HowItWorksSection() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="how-it-works" className="relative py-32 overflow-hidden">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[hsl(var(--accent)/0.05)] rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-[hsl(var(--accent)/0.1)] text-[hsl(var(--accent))] mb-4">
            How It Works
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Get started in
            <br />
            <span className="text-gradient">three simple steps</span>
          </h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-[60px] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[hsl(var(--primary)/0.3)] to-transparent hidden lg:block" />

          <div className="space-y-12 lg:space-y-20">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="flex flex-col lg:flex-row items-start gap-8"
              >
                <div className="relative">
                  <div className="w-[120px] h-[120px] rounded-3xl glass-strong flex items-center justify-center">
                    <span className="font-display text-4xl font-bold text-gradient">
                      {step.number}
                    </span>
                  </div>
                  <div className="absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[hsl(var(--primary))] hidden lg:flex items-center justify-center">
                    <ChevronRight className="w-4 h-4 text-primary-foreground" />
                  </div>
                </div>
                <div className="flex-1 lg:pt-6">
                  <h3 className="font-display text-2xl lg:text-3xl font-semibold mb-3">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-lg leading-relaxed max-w-xl">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const benefits = [
  "Crystal-clear visibility into all payments",
  "Save hours on manual tracking",
  "Never miss a payment deadline",
  "Beautiful, intuitive interface",
  "Access from any device",
  "Secure and private data",
];

function BenefitsSection() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="benefits" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 noise-overlay" />
      <div className="absolute left-0 top-1/3 w-[500px] h-[500px] bg-[hsl(var(--primary)/0.08)] rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-[hsl(var(--primary)/0.1)] text-[hsl(var(--primary))] mb-4">
              Benefits
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Why landlords
              <br />
              <span className="text-gradient">love RentFlow</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
              We built RentFlow to eliminate the chaos of spreadsheets and
              sticky notes. Finally, a tool that respects your time and keeps
              you in control.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-6 h-6 rounded-full bg-[hsl(var(--primary)/0.15)] flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-[hsl(var(--primary))]" />
                  </div>
                  <span className="text-sm font-medium">{benefit}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--primary)/0.2)] to-[hsl(var(--accent)/0.2)] rounded-3xl blur-3xl" />
            <div className="relative glass-strong rounded-3xl p-8 lg:p-10">
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[hsl(var(--primary))] to-[hsl(var(--accent))] flex items-center justify-center">
                      <Building2 className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold">123 Oak Street</p>
                      <p className="text-sm text-muted-foreground">
                        Unit 4B • $1,800/mo
                      </p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-500/20 text-green-400">
                    Paid
                  </span>
                </div>

                <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                      <Building2 className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold">456 Maple Ave</p>
                      <p className="text-sm text-muted-foreground">
                        Unit 2A • $2,200/mo
                      </p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-yellow-500/20 text-yellow-400">
                    Pending
                  </span>
                </div>

                <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                      <Building2 className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold">789 Pine Road</p>
                      <p className="text-sm text-muted-foreground">
                        Unit 1 • $1,450/mo
                      </p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-500/20 text-green-400">
                    Paid
                  </span>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Total collected
                    </p>
                    <p className="font-display text-3xl font-bold text-gradient">
                      $3,250
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Pending</p>
                    <p className="font-display text-3xl font-bold text-yellow-400">
                      $2,200
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--primary)/0.15)] via-background to-[hsl(var(--accent)/0.1)]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[hsl(var(--primary)/0.1)] rounded-full blur-[200px] animate-pulse-glow" />
      </div>

      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-4xl mx-auto px-6 text-center"
      >
        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
          Ready to simplify your
          <br />
          <span className="text-gradient text-glow">rent management?</span>
        </h2>
        <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-10">
          Join thousands of landlords who've already made the switch. Start for
          free today.
        </p>
        <button
          data-testid="button-get-started-cta"
          className="group px-10 py-5 rounded-full bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(174,72%,46%)] text-primary-foreground font-semibold text-lg hover:shadow-2xl hover:shadow-[hsl(var(--primary)/0.5)] transition-all duration-300 hover:scale-105 flex items-center gap-3 mx-auto"
        >
          Get Started Free
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </motion.div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[hsl(var(--primary))] to-[hsl(var(--accent))] flex items-center justify-center">
              <Home className="w-4 h-4 text-background" />
            </div>
            <span className="font-display text-lg font-semibold">RentFlow</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Simplifying rent management for modern landlords.
          </p>
          <p className="text-xs text-muted-foreground/60">
            © 2025 RentFlow. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <main className="relative">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <BenefitsSection />
      <CTASection />
      <Footer />
    </main>
  );
}
