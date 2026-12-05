import { Helmet } from "react-helmet-async";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Camera,
  CheckCircle2,
  Clock,
  ExternalLink,
  GitBranch,
  Lightbulb,
  Scissors,
  Server,
  Shield,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import {
  EKOYA_URL,
  EKOYA_DEMO_URL,
  problemItems,
  solutionItems,
  keyFeatures,
  howItWorksSteps,
  operationsFlow,
  architectureLayers,
  edgeFunctions,
  reliabilityPoints,
  impactItems,
  implementationItems,
  tools,
  takeaways,
  screenshots,
  screenshotNote,
} from "@/data/ekoyaData";

const PAGE_TITLE = "Ekoya: Salon Booking SaaS for Nigeria | Moruf Adebola";
const PAGE_DESCRIPTION =
  "Case study: Ekoya, a live booking SaaS for Nigerian salons and barbers with one-link booking, double-booking protection, Paystack deposits, reminders and reports. Built with React, Supabase and Paystack.";
const PAGE_URL = "https://www.morufstackdev.com.ng/case-study/ekoya";

const CaseStudyEkoya = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen bg-background overflow-hidden">
      <Helmet>
        <title>{PAGE_TITLE}</title>
        <meta name="description" content={PAGE_DESCRIPTION} />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:title" content={PAGE_TITLE} />
        <meta property="og:description" content={PAGE_DESCRIPTION} />
      </Helmet>
      <AnimatedBackground opacity={0.6} subtle={true} />
      <div className="container mx-auto px-4 pt-20 pb-16 max-w-4xl relative z-10">
        <Button
          variant="ghost"
          onClick={() => navigate("/")}
          className="mb-8 hover:text-white hover:bg-primary/20 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Button>

        <article className="space-y-8 animate-fade-in">
          <header className="space-y-4">
            <div className="flex items-center gap-2 text-primary">
              <Scissors className="w-6 h-6" />
              <span className="text-sm font-semibold uppercase tracking-wider">
                Case Study · My Own SaaS Product
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Ekoya
            </h1>
            <p className="text-xl text-muted-foreground">
              Online Booking & Salon Management SaaS for Nigerian Salons and
              Barbers
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              A live product I designed, built and run: salons share one link,
              customers book a service, stylist and a genuinely free time, and
              the salon runs its whole day from one calendar.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Button asChild className="bg-primary hover:bg-primary/90">
                <a href={EKOYA_URL} target="_blank" rel="noopener noreferrer">
                  Visit ekoya.com.ng
                  <ExternalLink className="w-4 h-4 ml-2" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-primary/30 text-primary hover:bg-primary/10"
              >
                <a
                  href={EKOYA_DEMO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Try the live demo
                  <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </Button>
            </div>
          </header>

          <div className="w-full h-64 md:h-80 bg-gradient-primary rounded-2xl overflow-hidden flex items-center justify-center group">
            <img
              src="/projects/ekoya/home.png"
              alt="Ekoya website homepage"
              className="w-full h-full object-cover object-left-top group-hover:scale-105 transition-transform duration-300"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </div>

          <div className="w-full h-1 bg-gradient-primary rounded-full" />

          <section className="space-y-12">
            {/* OVERVIEW */}
            <div className="space-y-3 pt-2">
              <h2 className="text-2xl font-bold">Overview</h2>
              <p className="text-foreground/90 leading-relaxed">
                Most salons and barbershops in Nigeria take bookings by phone
                calls and WhatsApp. The owner answers messages between clients,
                keeps the day in their head or a notebook, and hopes two people
                don't turn up for the same chair at the same time.
              </p>
              <p className="text-foreground/90 leading-relaxed">
                Before writing any code, I spoke with salon owners running 4, 8
                and 15 stylists. They all depended on calls and WhatsApp, still
                cared about walk-ins, had customers who only wanted their own
                stylist, and many offered home service.
              </p>
              <p className="text-foreground/90 leading-relaxed">
                Ekoya is the product I built from those conversations: a
                complete booking and salon management SaaS, priced at ₦3,500 a
                month with no booking commission, live at{" "}
                <a
                  href={EKOYA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline underline-offset-4"
                >
                  ekoya.com.ng
                </a>
                .
              </p>
            </div>

            {/* PROBLEM */}
            <Card className="p-6 md:p-8 bg-destructive/10 border-destructive/30">
              <div className="flex items-start gap-4">
                <BadgeCheck className="w-8 h-8 text-destructive flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-2xl font-bold mb-3">The Problem</h2>
                  <p className="text-foreground/90 leading-relaxed mb-4">
                    Taking bookings by hand costs salons time, customers and
                    money every day.
                  </p>
                  <ul className="space-y-2">
                    {problemItems.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="text-destructive mt-1">&bull;</span>
                        <span className="text-foreground/90">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>

            {/* SOLUTION */}
            <div className="space-y-4 pt-2">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <Lightbulb className="w-8 h-8 text-primary" />
                The Solution
              </h2>
              <p className="text-foreground/90 leading-relaxed">
                I designed and built Ekoya end to end, from the database rules
                to the marketing website, so a salon can stop answering booking
                calls without losing control of its day.
              </p>
              <p className="text-foreground/90 leading-relaxed font-semibold">
                With Ekoya, a salon can:
              </p>
              <ul className="space-y-2 pl-4">
                {solutionItems.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-primary mt-1">&bull;</span>
                    <span className="text-foreground/90">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* HOW IT WORKS */}
            <div className="space-y-6 pt-2">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <GitBranch className="w-7 h-7 text-primary" />
                How It Works
              </h2>
              <p className="text-foreground/90 leading-relaxed">
                From sign-up to a full day of appointments in six steps.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {howItWorksSteps.map((step) => (
                  <Card
                    key={step.step}
                    className="p-5 bg-primary/5 border-primary/20 hover:border-primary/40 transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center">
                        <step.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-primary/60 tracking-widest">
                          STEP {step.step}
                        </span>
                        <h4 className="font-bold text-foreground mb-1 mt-0.5">
                          {step.title}
                        </h4>
                        <p className="text-sm text-foreground/75 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* KEY FEATURES */}
            <div className="space-y-4 pt-2">
              <h2 className="text-2xl font-bold">Key Features</h2>
              <div className="space-y-4">
                {keyFeatures.map((feature) => (
                  <div key={feature.title} className="space-y-1">
                    <p className="text-foreground/90 font-semibold flex items-start gap-2">
                      <span className="text-primary">&bull;</span>
                      <span>{feature.title}</span>
                    </p>
                    <p className="text-foreground/80 leading-relaxed pl-5">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* WHO IT SERVES */}
            <div className="space-y-6 pt-2">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <Clock className="w-7 h-7 text-primary" />
                One Product, Three Sides
              </h2>
              <p className="text-foreground/90 leading-relaxed">
                Ekoya serves the customer booking a visit, the salon running its
                day, and the business behind the product.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {operationsFlow.map((phase, index) => (
                  <div key={phase.phase} className="relative">
                    <Card className="p-5 bg-primary/5 border-primary/20 h-full">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                          <phase.icon className="w-4 h-4 text-primary" />
                        </div>
                        <h4 className="font-bold text-foreground">
                          {phase.phase}
                        </h4>
                      </div>
                      <ul className="space-y-2">
                        {phase.steps.map((step) => (
                          <li
                            key={step}
                            className="flex items-start gap-2 text-sm text-foreground/80"
                          >
                            <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </Card>
                    {index < operationsFlow.length - 1 && (
                      <div className="hidden md:flex absolute -right-2 top-1/2 -translate-y-1/2 z-10">
                        <ArrowRight className="w-4 h-4 text-primary" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* SYSTEM ARCHITECTURE */}
            <Card className="p-6 md:p-8 bg-primary/5 border-primary/20">
              <div className="flex items-start gap-4 mb-6">
                <GitBranch className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-2xl font-bold mb-1">
                    System Architecture
                  </h2>
                  <p className="text-foreground/80 text-sm">
                    A React app on Vercel, secure Edge Functions for anything
                    public or paid, and Postgres as the source of truth.
                  </p>
                </div>
              </div>
              <div className="space-y-3">
                {architectureLayers.map((layer, index) => (
                  <div key={layer.layer}>
                    <Card className={`p-4 border ${layer.color}`}>
                      <div className="flex items-center gap-3 mb-3">
                        <layer.icon className={`w-5 h-5 ${layer.textColor}`} />
                        <span
                          className={`text-sm font-bold uppercase tracking-wider ${layer.textColor}`}
                        >
                          {layer.layer}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {layer.components.map((comp) => (
                          <span
                            key={comp}
                            className={`text-xs px-3 py-1.5 rounded-full border font-medium ${layer.color} ${layer.textColor}`}
                          >
                            {comp}
                          </span>
                        ))}
                      </div>
                    </Card>
                    {index < architectureLayers.length - 1 && (
                      <div className="flex justify-center py-1">
                        <ArrowRight className="w-4 h-4 text-primary rotate-90" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Card>

            {/* BACKEND FUNCTIONS */}
            <div className="space-y-5 pt-2">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <Server className="w-7 h-7 text-primary" />
                Backend Functions
              </h2>
              <p className="text-foreground/90 leading-relaxed">
                Public bookings, payments and messages go through Supabase Edge
                Functions, so secrets and business rules never sit in the
                browser.
              </p>
              <div className="space-y-3">
                {edgeFunctions.map((fn) => (
                  <Card
                    key={fn.endpoint}
                    className="p-4 bg-muted/20 border-border/50 hover:border-primary/30 transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                      <span
                        className={`text-xs font-bold px-3 py-1 rounded border w-fit ${fn.color}`}
                      >
                        {fn.method}
                      </span>
                      <code className="text-sm font-mono text-primary font-semibold">
                        {fn.endpoint}
                      </code>
                      <span className="text-sm text-foreground/70 sm:ml-auto">
                        {fn.description}
                      </span>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* SCREENSHOTS */}
            <div className="space-y-5 pt-2">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <Camera className="w-7 h-7 text-primary" />
                Product Screenshots
              </h2>
              <p className="text-foreground/90 leading-relaxed">
                The salon dashboard and the customer booking page, as they look
                in the live product.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {screenshots.map((item) => (
                  <a
                    key={item.label}
                    href={item.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border border-primary/20 bg-primary/5 overflow-hidden hover:border-primary/50 transition-colors"
                  >
                    <div className="h-48 w-full overflow-hidden">
                      <img
                        src={item.image}
                        alt={`Ekoya ${item.label}`}
                        loading="lazy"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="px-4 py-3">
                      <p className="text-sm font-semibold text-foreground/80">
                        {item.label}
                      </p>
                      <p className="text-xs text-foreground/50 leading-snug">
                        {item.description}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
              <p className="flex items-start gap-1.5 text-xs text-foreground/50 leading-snug">
                <Shield className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                <span>{screenshotNote}</span>
              </p>
            </div>

            {/* RELIABILITY & SECURITY */}
            <div className="space-y-5 pt-2">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <Shield className="w-7 h-7 text-primary" />
                Reliability & Security
              </h2>
              <p className="text-foreground/90 leading-relaxed">
                Salons trust Ekoya with their calendar and their money, so the
                important rules live in the database and every payment path is
                verified on the server.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {reliabilityPoints.map((point) => (
                  <Card
                    key={point.title}
                    className="p-5 bg-primary/5 border-primary/20 hover:border-primary/40 transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-lg bg-primary/15 flex items-center justify-center flex-shrink-0">
                        <point.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-bold text-foreground mb-1">
                          {point.title}
                        </h4>
                        <p className="text-sm text-foreground/75 leading-relaxed">
                          {point.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* RESULTS & IMPACT */}
            <Card className="p-6 md:p-8 bg-primary/5 border-primary/20">
              <div className="flex items-start gap-4">
                <TrendingUp className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-2xl font-bold mb-3">Results & Impact</h2>
                  <p className="text-foreground/90 leading-relaxed mb-4">
                    Ekoya took salon booking from calls and WhatsApp to a
                    complete, self-serve product.
                  </p>
                  <ul className="space-y-3">
                    {impactItems.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="text-primary font-bold">&#10003;</span>
                        <span className="text-foreground/90">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>

            {/* TECHNICAL IMPLEMENTATION */}
            <div className="space-y-4 pt-2">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <Lightbulb className="w-8 h-8 text-primary" />
                Technical Implementation
              </h2>
              <ul className="space-y-2 pl-4">
                {implementationItems.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-primary mt-1">&bull;</span>
                    <span className="text-foreground/90">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* TECH STACK */}
            <div className="space-y-4 pt-2">
              <h2 className="text-2xl font-bold">Tech Stack</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {tools.map((tool) => (
                  <Card
                    key={tool}
                    className="p-3 bg-primary/5 border-primary/20 text-center"
                  >
                    <p className="font-semibold text-foreground text-sm">
                      {tool}
                    </p>
                  </Card>
                ))}
              </div>
            </div>

            {/* KEY TAKEAWAYS */}
            <div className="space-y-4 pt-2">
              <h2 className="text-3xl font-bold">Key Takeaways</h2>
              <Card className="p-6 bg-muted/30">
                <div className="space-y-4">
                  {takeaways.map((takeaway) => (
                    <div key={takeaway.title}>
                      <h4 className="font-semibold text-lg mb-2 text-primary">
                        {takeaway.title}
                      </h4>
                      <p className="text-foreground/90 text-sm leading-relaxed">
                        {takeaway.description}
                      </p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            <div className="pt-8 border-t border-border flex flex-wrap gap-3">
              <Button
                onClick={() => navigate("/")}
                size="lg"
                className="bg-primary hover:bg-primary/90"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to All Case Studies
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-primary/30 text-primary hover:bg-primary/10"
              >
                <a href={EKOYA_URL} target="_blank" rel="noopener noreferrer">
                  Visit ekoya.com.ng
                  <ExternalLink className="w-4 h-4 ml-2" />
                </a>
              </Button>
            </div>
          </section>
        </article>
      </div>

      <Footer />
    </div>
  );
};

export default CaseStudyEkoya;
