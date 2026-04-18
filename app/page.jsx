import Link from "next/link";
import { ArrowRight, CheckCircle2, Zap, Users, Shield } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Image from "next/image";
import { FEATURES, STEPS } from "@/lib/landing";

export default function LandingPage() {
  return (
    <div className="flex flex-col">
      {/* ───── Hero Section (Asymmetric Layout) ───── */}
      <section className="relative pt-24 pb-20 md:pt-32 md:pb-32 overflow-hidden">
        {/* Subtle Background Glows */}
        <div className="absolute top-0 -left-4 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob" />
        <div className="absolute top-0 -right-4 w-72 h-72 bg-sky-300 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000" />

        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="text-left space-y-8">
            <Badge variant="outline" className="px-4 py-1.5 border-blue-200 bg-blue-50/50 text-blue-700 backdrop-blur-sm">
              ✨ Smart Expense Tracking
            </Badge>

            <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[1.1]">
              Splitting bills <br />
              <span className="gradient-title">without the math.</span>
            </h1>

            <p className="max-w-[500px] text-slate-600 text-lg md:text-xl leading-relaxed">
              Join thousands of friends who use <b>Splitly</b> to track shared costs, settle debts, and stay friends—all in one place.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="h-14 px-8 bg-blue-600 hover:bg-blue-700 shadow-xl shadow-blue-200/50 transition-all hover:-translate-y-1">
                <Link href="/dashboard" className="flex items-center">
                  Start Splitting Now <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="ghost" size="lg" className="h-14 px-8 text-blue-600 hover:bg-blue-50">
                <Link href="#features">See features</Link>
              </Button>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-sky-400 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
            <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-100">
              <Image
                src="/hero.png" 
                width={800}
                height={600}
                alt="Splitly Dashboard"
                className="w-full h-auto transform transition duration-500 group-hover:scale-105"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* ───── Features (Grid with Hover Effects) ───── */}
      <section id="features" className="py-24 bg-slate-50/50 border-y border-slate-100">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900">Built for modern groups</h2>
            <p className="text-slate-500 text-lg">No more spreadsheets or awkward "who owes who" texts.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {FEATURES.map(({ title, Icon, bg, color, description }) => (
              <Card key={title} className="group p-8 border-none bg-white shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-colors ${bg.replace('green', 'blue')}`}>
                  <Icon className={`h-7 w-7 ${color.replace('green', 'blue')}`} />
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-800">{title}</h3>
                <p className="text-slate-500 leading-relaxed">{description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ───── How It Works (Timeline UI) ───── */}
      <section id="how-it-works" className="py-24">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/3 space-y-6">
              <h2 className="text-4xl font-bold leading-tight">Three steps to <br/> financial peace.</h2>
              <p className="text-slate-500">We handled the complex logic so you don't have to.</p>
              <div className="h-1 w-20 bg-blue-600 rounded-full"></div>
            </div>
            
            <div className="md:w-2/3 grid gap-6">
              {STEPS.map(({ label, title, description }) => (
                <div key={label} className="flex gap-6 p-6 rounded-2xl hover:bg-slate-50 transition-colors group">
                  <span className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold shadow-lg shadow-blue-200">
                    {label}
                  </span>
                  <div>
                    <h3 className="text-xl font-bold mb-1 group-hover:text-blue-600 transition-colors">{title}</h3>
                    <p className="text-slate-500">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───── Modernized CTA ───── */}
      <section className="container mx-auto px-6 mb-24">
        <div className="gradient rounded-3xl p-12 md:p-20 text-center relative overflow-hidden shadow-2xl shadow-blue-200">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px'}}></div>
            
            <div className="relative z-10 space-y-8">
                <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
                    Ready to settle up?
                </h2>
                <p className="text-blue-50 text-xl max-w-xl mx-auto">
                    Create your first group in seconds. No credit card required.
                </p>
                <Button asChild size="lg" variant="secondary" className="h-16 px-10 text-lg font-bold hover:scale-105 transition-transform bg-white text-blue-600 border-none shadow-xl">
                    <Link href="/dashboard" className="flex items-center">
                        Get Splitly Free <ArrowRight className="ml-2" />
                    </Link>
                </Button>
            </div>
        </div>
      </section>

      <footer className="py-12 border-t border-slate-100 bg-white">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
            <span className="text-2xl font-black text-blue-600">Splitly.</span>
            <p className="text-slate-400 text-sm italic">
                Settle smarter, not harder.
            </p>
            <p className="text-slate-400 text-sm">
                © {new Date().getFullYear()} Splitly. All rights reserved.
            </p>
        </div>
      </footer>
    </div>
  );
}