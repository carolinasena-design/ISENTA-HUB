/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  TrendingUp, 
  Target, 
  BookOpen, 
  Share2, 
  BarChart2, 
  ArrowRight, 
  CheckCircle2, 
  Phone, 
  Mail, 
  Globe, 
  Users 
} from "lucide-react";

const IMAGES = {
  logoIsenta: "https://lh3.googleusercontent.com/aida/ADBb0uiLVZ4T9Lwn9noRQjUiZcZuRxqvchnAgAiVMVlfXMCho8qU-oy64w7WtPl9mkfFfuc-t_1YCcH2XccpqWaFaLiivcadIEv5SlXINuV_47lhZRDWO3Z5MwROzNOe4rzNtTLR_6bo8gi5gbHk9hUdz78i2Y-Em-dTZSFCfdPMFRkuWzlyOJ1rO1v88gGkpOE1KUuadiypxj63PXiktFymRuaNY0DiYQIgNeIM4KNmQNGZfGvOq48Do1nJ_cVBDXKETdpeCJaiRFWsCg",
  teamPhoto: "https://lh3.googleusercontent.com/aida/ADBb0uhLQX95j3ASky5gN_wtDlsab5dGAzJBpnuYV1U6xk0zgp9NW9Kzeadgvparm3WNkvV12ZVIKpYI8RFoeXxgpCDxcYytzi4bUOHhVuqzWETMUzo34wla09qj1bWjsqP-adnUPsBNOzHV6HVv-EdDWxdDrUE_ud0jynQS9Yy0nrT6UcXKCMgCOeLgyHfrBxa4WLkAePtHoA6z45dlopuLyrWRkPJthug0w4_oIWiTKRokRtR9U9MRKmzoAWJ4ISlKr6I6eOIToGTvsLo",
  logoProdutiva: "https://lh3.googleusercontent.com/aida/ADBb0uh5dS0MliOnBkTN0LT-f7QEJ8g8-8u-1BZG92UhQX4_v4InKh961fccTSGgrh4ItJ51TU5Zl8xjBL1IO8ZirRGFonNFuKSOpdvQJcTogLmiheGxvyhK4zlZvJFquayxdwp9-wEcDYRf0ONUcjUnGvCWAbCASRhSAyjp03ysk7RmPUBQaBNbEHTUpnDZZLwHob_dskAD-d3gmV9mzNvg9E3kl7lN7tHvwIA2tS1ZLsv4bgharkCqR-u4fj3g2ySYByMwhY31uV-o1A"
};

const DELIVERABLES = [
  {
    id: "crm",
    title: "CRM",
    description: "Sistema de controle de clientes com automações.",
    icon: TrendingUp,
    progress: 100,
    colSpan: 1
  },
  {
    id: "manual",
    title: "Manual de Utilização",
    description: "Manual e Vídeo para suporte da utilização do CRM.",
    icon: Target,
    progress: 75,
    colSpan: 1
  },
  {
    id: "mapping",
    title: "Mapeamento e Modelagem",
    description: "Mapeamento e Modelagem dos processos e serviços da Isenta Prime.",
    icon: BookOpen,
    progress: 50,
    colSpan: 1
  },
  {
    id: "pop",
    title: "Procedimento Operacional Padrão",
    description: "Documentação dos processos internos da Isenta Prime, bem como dos mapeamentos.",
    icon: Share2,
    progress: 25,
    colSpan: 2
  },
  {
    id: "journey",
    title: "Jornada do Cliente",
    description: "Quadro da Jornada ideal do Cliente da Isenta Prime.",
    icon: BarChart2,
    progress: 0,
    colSpan: 1
  }
];

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-surface/80 backdrop-blur-xl sticky top-0 z-50 shadow-sm">
        <nav className="max-w-screen-2xl mx-auto px-8 py-4 flex justify-between items-center font-headline">
          <div className="flex items-center gap-3">
            <img 
              src={IMAGES.logoIsenta} 
              alt="Isenta Prime Logo" 
              className="h-10 w-auto" 
              referrerPolicy="no-referrer"
            />
            <span className="text-xl font-extrabold text-primary">Isenta Prime</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-primary font-bold border-b-2 border-primary pb-1">Visão Geral</a>
          </div>
          <div className="w-10 h-10 bg-primary rounded-lg"></div>
        </nav>
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative min-h-[600px] flex items-center overflow-hidden px-8 py-16">
          <div className="absolute inset-0 z-0">
            <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-bl from-primary/5 to-transparent opacity-50"></div>
            <div className="absolute -bottom-48 -left-24 w-96 h-96 bg-primary/10 rounded-full blur-[100px]"></div>
          </div>

          <div className="max-w-screen-2xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-low text-primary font-headline text-[10px] font-bold tracking-widest uppercase">
                Portal ISENTA PRIME
              </div>
              <h1 className="font-headline text-5xl md:text-6xl font-extrabold text-on-surface tracking-tighter leading-[1.1]">
                Hub de Entregáveis<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-container">
                  Isenta Prime
                </span>
              </h1>
              <p className="text-on-surface-variant text-lg md:text-xl leading-relaxed max-w-xl">
                Esta plataforma centraliza todos os entregáveis do seu projeto. Navegue pelos cards abaixo para visualizar os detalhes e baixar cada documento estratégico desenvolvido em nossa parceria.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl bg-white p-1">
                <img 
                  src={IMAGES.teamPhoto} 
                  alt="Time Isenta Prime" 
                  className="w-full h-full object-cover rounded-xl"
                  referrerPolicy="no-referrer"
                />
              </div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="absolute -bottom-10 -right-10 glass-panel p-8 rounded-xl shadow-xl hidden md:block max-w-[280px]"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center">
                    <CheckCircle2 className="text-primary w-6 h-6" />
                  </div>
                  <span className="font-headline font-bold text-on-surface">Equipe Produtiva</span>
                </div>
                <p className="text-sm text-on-surface-variant leading-snug">
                  Time responsável pela realização e sucesso do projeto.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Deliverables Section */}
        <section className="py-24 px-8 bg-surface-container-low" id="deliverables">
          <div className="max-w-screen-2xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <h2 className="font-headline text-4xl md:text-5xl font-extrabold text-on-surface tracking-tight">
                Entregas do Projeto
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {DELIVERABLES.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`group bg-surface-container-lowest p-8 rounded-xl transition-all hover:shadow-2xl hover:shadow-primary/5 flex flex-col justify-between min-h-[280px] relative overflow-hidden ${
                    item.colSpan === 2 ? "lg:col-span-2" : ""
                  }`}
                >
                  <div className="absolute top-0 left-0 w-full h-1 bg-surface-container-low">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.progress}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                      className="h-full bg-primary-fixed-dim"
                    />
                  </div>
                  
                  <div>
                    <div className="w-14 h-14 rounded-lg bg-surface-container-low flex items-center justify-center mb-6 group-hover:bg-primary-fixed transition-colors">
                      <item.icon className="text-primary w-8 h-8" />
                    </div>
                    <h3 className="font-headline text-xl font-bold text-on-surface mb-3">
                      {item.title}
                    </h3>
                    <p className="text-on-surface-variant leading-relaxed text-sm">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center text-primary font-bold text-sm cursor-pointer group/link">
                    Ver Detalhes 
                    <ArrowRight className="ml-2 w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-surface-container-low w-full py-16 px-8 mt-20">
        <div className="max-w-screen-2xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1">
            <div className="mb-6 flex items-center gap-3">
              <img 
                src={IMAGES.logoProdutiva} 
                alt="Produtiva Júnior Logo" 
                className="h-10 w-auto" 
                referrerPolicy="no-referrer"
              />
              <div className="text-lg font-bold text-on-surface-variant uppercase tracking-widest font-headline">
                Produtiva Júnior
              </div>
            </div>
            <a 
              href="https://produtivajunior.com.br" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary hover:underline font-bold block mb-2"
            >
              produtivajunior.com.br
            </a>
            <div className="mt-8 flex gap-4">
              <a href="#" className="text-on-surface-variant hover:text-primary transition-colors">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="text-on-surface-variant hover:text-primary transition-colors">
                <Users className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="col-span-1">
            <h4 className="font-bold text-primary mb-6 uppercase tracking-widest text-[10px]">GERENTE</h4>
            <div className="space-y-6">
              <div>
                <p className="font-semibold text-on-surface mb-1">Natália Freire</p>
                <div className="flex items-center gap-2 text-xs text-on-surface-variant mb-1">
                  <Phone className="w-4 h-4" />
                  (84) 99105-0060
                </div>
                <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                  <Mail className="w-4 h-4" />
                  nataliamorais@produtivajunior.com.br
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-1">
            <h4 className="font-bold text-primary mb-6 uppercase tracking-widest text-[10px]">CONSULTORES</h4>
            <div className="space-y-8">
              <div>
                <p className="font-bold text-[10px] text-on-surface-variant uppercase tracking-widest mb-2">CONSULTOR</p>
                <p className="font-semibold text-on-surface mb-1">Felipe Coelho</p>
                <div className="flex items-center gap-2 text-xs text-on-surface-variant mb-1">
                  <Phone className="w-4 h-4" />
                  (84) 98158-0714
                </div>
                <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                  <Mail className="w-4 h-4" />
                  fellipecoelho@produtivajunior.com.br
                </div>
              </div>
              <div>
                <p className="font-bold text-[10px] text-on-surface-variant uppercase tracking-widest mb-2">CONSULTORA</p>
                <p className="font-semibold text-on-surface mb-1">Maria Carolina Sena</p>
                <div className="flex items-center gap-2 text-xs text-on-surface-variant mb-1">
                  <Phone className="w-4 h-4" />
                  (84) 99617-7774
                </div>
                <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                  <Mail className="w-4 h-4" />
                  carolinasena@produtivajunior.com.br
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-1 flex flex-col justify-between">
            <div className="space-y-6">
              <h4 className="font-bold text-primary mb-6 uppercase tracking-widest text-[10px]">Links Úteis</h4>
              <div className="flex gap-4">
                <a href="#" className="text-on-surface-variant hover:text-primary transition-colors">LinkedIn</a>
                <a href="#" className="text-on-surface-variant hover:text-primary transition-colors">Instagram</a>
              </div>
            </div>
            <div className="text-on-surface-variant text-[10px] mt-12 opacity-60">
              © 2026 Produtiva Júnior.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
