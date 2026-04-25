import React, { useState, useRef, useEffect } from 'react';
import { sendChatMessage } from './lib/gemini';
import { 
  Scale, 
  ShieldCheck, 
  FileSignature, 
  Gavel, 
  Building,
  DollarSign,
  UserX,
  Home,
  AlertTriangle,
  CheckCircle2,
  Award,
  Users,
  Lock,
  TrendingDown,
  Headphones,
  Check,
  MapPin,
  Mail,
  Phone,
  MessageSquare,
  X,
  MessageCircle,
  Send
} from 'lucide-react';

export default function App() {
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false);

  return (
    <div className="min-h-screen bg-[#050b14] text-slate-200 selection:bg-gold-500/30">
      <HeroSection />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-24">
        <ContentGrid />
        <TestimonialsSection />
        <PricingSection />
      </div>
      
      <Footer onOpenPrivacyPolicy={() => setShowPrivacyPolicy(true)} />
      <LiveChatWidget />
      <CookieConsentBanner onOpenPrivacyPolicy={() => setShowPrivacyPolicy(true)} />
      
      {showPrivacyPolicy && <PrivacyPolicyModal onClose={() => setShowPrivacyPolicy(false)} />}
    </div>
  );
}

function HeroSection() {
  return (
    <header className="relative pt-20 pb-16 lg:pt-28 lg:pb-24 overflow-hidden border-b border-gold-500/20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-gold-500/10 via-[#050b14] to-[#050b14] -z-10"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="relative mb-8 mt-4 group cursor-default">
              {/* Decorative outer rings */}
              <div className="absolute inset-0 rounded-full border border-gold-500/20 scale-110 group-hover:scale-[1.15] transition-transform duration-700 ease-out"></div>
              <div className="absolute inset-0 rounded-full border border-gold-500/10 scale-125 group-hover:scale-[1.35] transition-transform duration-700 ease-out delay-75"></div>
              
              {/* Logo Background & Shield */}
              <div className="w-48 h-48 md:w-56 md:h-56 rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(197,160,89,0.15)] overflow-hidden bg-gradient-to-b from-[#0a111e] to-[#02050a] border-2 border-gold-500/40 relative z-10 group-hover:border-gold-500/70 transition-colors duration-500">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,160,89,0.15)_0%,transparent_70%)] opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative w-full h-full flex flex-col items-center justify-center p-4">
                  <div className="relative flex items-center justify-center mb-2 mt-4">
                     <ShieldCheck className="w-20 h-20 md:w-24 md:h-24 text-gold-500/20 absolute" strokeWidth={1} />
                     <Scale className="w-12 h-12 md:w-14 md:h-14 text-gold-500 relative z-10 drop-shadow-[0_0_15px_rgba(197,160,89,0.5)]" strokeWidth={1.5} />
                  </div>
                  {/* Integrated text within the emblem */}
                  <div className="mt-3 text-center z-10">
                    <span className="block font-serif text-3xl md:text-4xl font-bold tracking-[0.15em] text-white leading-none">LEX</span>
                    <span className="block font-serif text-[9px] md:text-[11px] text-gold-500 tracking-[0.25em] uppercase mt-2 font-medium">Patrimonial</span>
                  </div>
                </div>
              </div>
            </div>
            <p className="text-sm md:text-base uppercase tracking-widest text-slate-400 font-medium max-w-[280px] px-2">
              Asesoría Jurídica Especializada en Arrendamientos
            </p>
          </div>

          <div className="lg:col-span-8 flex flex-col justify-center">
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-white mb-6 leading-tight text-center lg:text-left">
              PROTEGEMOS <br className="hidden md:block"/>
              <span className="text-gold-500">TU PATRIMONIO,</span><br className="hidden md:block"/>
              TU TRANQUILIDAD.
            </h2>
            <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl text-center lg:text-left font-light border-l-2 border-gold-500 pl-4">
              Soluciones jurídicas integrales para que rentar tu propiedad sea{' '}
              <strong className="text-gold-400 font-semibold">SEGURO, SIMPLE Y RENTABLE.</strong>
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-gold-500/20">
              <FeatureBadge icon={<ShieldCheck />} title="Prevención de Riesgos" />
              <FeatureBadge icon={<FileSignature />} title="Contratos Blindados" />
              <FeatureBadge icon={<Gavel />} title="Acompañamiento Legal" />
              <FeatureBadge icon={<Building />} title="Protección Patrimonial" />
            </div>
          </div>

        </div>
      </div>
    </header>
  );
}

function FeatureBadge({ icon, title }: { icon: React.ReactNode, title: string }) {
  return (
    <div className="flex flex-col items-center text-center group">
      <div className="w-14 h-14 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-500 mb-3 group-hover:bg-gold-500/20 group-hover:border-gold-500/50 transition-all duration-300">
        {React.cloneElement(icon as React.ReactElement, { className: 'w-6 h-6' })}
      </div>
      <p className="text-xs uppercase tracking-wider font-semibold text-slate-300 leading-tight">
        {title.split(' ').map((word, i) => <React.Fragment key={i}>{word}<br/></React.Fragment>)}
      </p>
    </div>
  );
}

function ContentGrid() {
  return (
    <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
      {/* Column 1: Te Preocupa */}
      <div className="space-y-8">
        <h3 className="font-serif text-2xl lg:text-3xl text-gold-500 text-center uppercase tracking-wider">¿Te Preocupa?</h3>
        <ul className="space-y-6">
          <WorryItem icon={<DollarSign />} text="Que no te paguen la renta." />
          <WorryItem icon={<UserX />} text="Que no quieran desocupar tu propiedad." />
          <WorryItem icon={<Home />} text="Que dañen tu inmueble." />
          <WorryItem icon={<AlertTriangle />} text="Que usen tu propiedad para actividades ilícitas." />
          <WorryItem icon={<ShieldCheck />} text="Que tu patrimonio quede expuesto a riesgos legales." />
        </ul>
        <div className="mt-8 p-6 bg-gold-500/10 border border-gold-500/30 text-center rounded-lg">
          <p className="font-serif text-xl text-white uppercase tracking-wider leading-relaxed">
            Nosotros te damos <br/>
            <span className="text-gold-500 font-bold">la protección</span> <br/>
            que necesitas.
          </p>
        </div>
      </div>

      {/* Column 2: Que Incluye */}
      <div className="space-y-8">
        <h3 className="font-serif text-2xl lg:text-3xl text-gold-500 text-center uppercase tracking-wider">¿Qué Incluye Nuestro Servicio?</h3>
        <ul className="space-y-5">
          <IncludeItem text="Validación del perfil del inquilino e investigación integral." />
          <IncludeItem text="Elaboración de contrato de arrendamiento blindado." />
          <IncludeItem text="Cláusulas de protección patrimonial y prevención de riesgos legales." />
          <IncludeItem text="Acompañamiento jurídico inicial ante cualquier incumplimiento." />
          <IncludeItem text="Preparación de demanda en caso de falta de pago o desocupación.*" />
          <IncludeItem text="Protección legal ante actividades ilícitas y riesgo de extinción de dominio." />
          <IncludeItem text="Asesoría personalizada durante toda la vigencia del contrato." />
        </ul>
        <div className="mt-6 p-5 border border-gold-500/50 rounded-lg bg-[#0a111e]">
          <div className="flex gap-4 items-start">
            <ShieldCheck className="w-8 h-8 text-gold-500 shrink-0 mt-1" />
            <p className="text-xs lg:text-sm text-slate-300 leading-relaxed uppercase tracking-wider font-medium">
              Implementamos mecanismos legales que te protegen frente a posibles delitos cometidos en tu propiedad y te brindan respaldo ante la extinción de dominio.
            </p>
          </div>
        </div>
        <p className="text-[10px] text-slate-500 italic mt-4 text-center">
          *La representación legal en juicio y ejecución de resoluciones se cotizan por separado según el caso.
        </p>
      </div>

      {/* Column 3: Por Que Elegir */}
      <div className="space-y-8 flex flex-col">
        <h3 className="font-serif text-2xl lg:text-3xl text-gold-500 text-center uppercase tracking-wider">¿Por Qué Elegir Lex Patrimonial?</h3>
        <ul className="space-y-6 flex-grow">
          <ChooseItem icon={<Award />} text="Especialistas en derecho inmobiliario." />
          <ChooseItem icon={<Users />} text="Experiencia en contratos y litigio en arrendamientos." />
          <ChooseItem icon={<Lock />} text="Estrategias legales personalizadas." />
          <ChooseItem icon={<TrendingDown />} text="Reducción de riesgos y protección de tu inversión." />
          <ChooseItem icon={<Headphones />} text="Atención cercana, clara y profesional." />
        </ul>
        <div className="mt-auto text-center space-y-2 pt-8">
          <p className="font-serif text-2xl text-gold-500 italic">Tu propiedad en buenas manos,</p>
          <p className="font-serif text-2xl text-white uppercase tracking-wider">Tu Tranquilidad <br/>En Buenas Manos.</p>
        </div>
      </div>
    </div>
  );
}

function WorryItem({ icon, text }: { icon: React.ReactNode, text: string }) {
  return (
    <li className="flex items-center gap-4">
      <div className="w-10 h-10 rounded-full border border-gold-500/50 flex items-center justify-center text-gold-500 shrink-0">
        {React.cloneElement(icon as React.ReactElement, { className: 'w-5 h-5' })}
      </div>
      <p className="text-slate-300 font-medium">{text}</p>
    </li>
  );
}

function IncludeItem({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-3">
      <CheckCircle2 className="w-6 h-6 text-gold-500 shrink-0 mt-0.5" />
      <p className="text-slate-300 text-sm lg:text-base leading-relaxed">{text}</p>
    </li>
  );
}

function ChooseItem({ icon, text }: { icon: React.ReactNode, text: string }) {
  return (
    <li className="flex items-center gap-4">
      <div className="w-12 h-12 rounded-lg bg-gold-500/10 flex items-center justify-center text-gold-500 shrink-0">
        {React.cloneElement(icon as React.ReactElement, { className: 'w-6 h-6' })}
      </div>
      <p className="text-slate-300 font-medium">{text}</p>
    </li>
  );
}

function TestimonialsSection() {
  const testimonials = [
    {
      quote: "Gracias a Lex Patrimonial pude recuperar mi departamento en tiempo récord cuando el inquilino dejó de pagar. Su nivel de profesionalismo y atención fue excepcional.",
      author: "Carlos M.",
      role: "Propietario de Inmuebles"
    },
    {
      quote: "La tranquilidad que tengo ahora al rentar mi propiedad comercial no tiene precio. Los contratos blindados que elaboran realmente te protegen ante cualquier imprevisto.",
      author: "María T. Garza",
      role: "Inversionista Inmobiliaria"
    },
    {
      quote: "El servicio integral de investigación de inquilinos nos ha evitado muchos problemas. Es la mejor inversión de protección que hemos hecho para nuestro patrimonio familiar.",
      author: "Roberto O.",
      role: "Padre de familia"
    }
  ];

  return (
    <div className="space-y-12">
      <h2 className="font-serif text-3xl md:text-4xl text-center text-gold-500 uppercase tracking-widest flex items-center justify-center gap-4">
        <span className="h-px w-12 bg-gold-500/50"></span>
        Lo Que Dicen Nuestros Clientes
        <span className="h-px w-12 bg-gold-500/50"></span>
      </h2>
      
      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((testimonial, i) => (
          <div key={i} className="bg-[#0a111e] border border-gold-500/20 p-8 rounded-lg flex flex-col relative group hover:border-gold-500/50 transition-all duration-300">
            <MessageSquare className="w-8 h-8 text-gold-500/20 absolute top-6 right-6 group-hover:text-gold-500/40 transition-colors" />
            <p className="text-slate-300 italic mb-8 relative z-10 font-light leading-relaxed flex-grow">
              "{testimonial.quote}"
            </p>
            <div className="border-t border-gold-500/20 pt-4 mt-auto">
              <p className="text-white font-medium uppercase tracking-wider">{testimonial.author}</p>
              <p className="text-gold-500/70 text-sm">{testimonial.role}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PricingSection() {
  return (
    <div className="space-y-12">
      <h2 className="font-serif text-3xl md:text-4xl text-center text-gold-500 uppercase tracking-widest flex items-center justify-center gap-4">
        <span className="h-px w-12 bg-gold-500/50"></span>
        Nuestros Paquetes de Protección
        <span className="h-px w-12 bg-gold-500/50"></span>
      </h2>

      <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-start">
        {/* Basic Package */}
        <PricingCard 
          title="BÁSICO"
          subtitle="PROTECCIÓN ESENCIAL"
          icon={<ShieldCheck className="w-8 h-8" />}
          features={[
            "Investigación básica del inquilino.",
            "Elaboración de contrato de arrendamiento.",
            "Cláusulas legales básicas.",
            "Asesoría durante la vigencia del contrato."
          ]}
          footer="Ideal para quienes buscan protección legal esencial desde el inicio."
        />

        {/* Plus Package */}
        <PricingCard 
          title="PLUS"
          subtitle="PROTECCIÓN AVANZADA"
          icon={<Award className="w-10 h-10" />}
          isPopular
          features={[
            "Todo lo del paquete Básico.",
            "Investigación integral del inquilino (Buró de Crédito, incidencias legales, validación de referencias, ingresos).",
            "Acompañamiento jurídico inicial.",
            "Preparación de demanda por falta de pago o desocupación.*",
            "Cláusulas de protección patrimonial y prevención de extinción de dominio."
          ]}
          footer="Mayor seguridad legal y respaldo ante cualquier incumplimiento."
        />

        {/* Premium Package */}
        <PricingCard 
          title="PREMIUM"
          subtitle="PROTECCIÓN TOTAL"
          icon={<Lock className="w-8 h-8" />}
          features={[
            "Todo lo del paquete Plus.",
            "Representación legal en juicio.*",
            "Gestión extrajudicial de cobranza.",
            "Visitas de inspección (1 por año).",
            "Asesoría ilimitada durante la vigencia del contrato."
          ]}
          footer="Protección total y acompañamiento hasta la recuperación de tu propiedad."
        />
      </div>
      
      <p className="text-xs text-center text-slate-500 mt-6">*Servicios adicionales y representación legal en juicio se cotizan por separado según el caso.</p>
    </div>
  );
}

function PricingCard({ 
  title, subtitle, icon, features, footer, isPopular 
}: { 
  title: string, subtitle: string, icon: React.ReactNode, features: string[], footer: string, isPopular?: boolean 
}) {
  return (
    <div className={`relative flex flex-col h-full rounded-xl border ${isPopular ? 'border-gold-400 bg-[#0a111e] shadow-[0_0_30px_rgba(197,160,89,0.15)]' : 'border-gold-500/20 bg-[#050b14]/50 hover:border-gold-500/40'} transition-all duration-300`}>
      {isPopular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gold-500 text-[#050b14] font-bold text-xs uppercase tracking-wider py-1 px-4 rounded-full whitespace-nowrap">
          Más Elegido
        </div>
      )}
      
      <div className={`p-8 pb-6 border-b ${isPopular ? 'border-gold-500/30' : 'border-gold-500/10'} text-center space-y-4`}>
        <h3 className={`font-serif text-2xl lg:text-3xl tracking-widest ${isPopular ? 'text-gold-400 font-bold' : 'text-gold-500'}`}>{title}</h3>
        <p className="text-xs lg:text-sm uppercase tracking-widest text-slate-300">{subtitle}</p>
        <div className="flex justify-center pt-4">
          <div className="w-16 h-16 rounded-full border-2 border-gold-500 flex items-center justify-center text-gold-500">
            {icon}
          </div>
        </div>
      </div>
      
      <div className="p-8 flex-grow">
        <ul className="space-y-4">
          {features.map((feature, i) => (
            <li key={i} className="flex gap-3 text-sm text-slate-300">
              <Check className="w-5 h-5 text-gold-500 shrink-0" />
              <span className="leading-relaxed">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
      
      <div className={`p-6 mt-auto border-t ${isPopular ? 'border-gold-500/30 bg-gold-500/5' : 'border-gold-500/10 bg-black/20'} rounded-b-xl flex items-center gap-4`}>
        <div className="w-8 h-8 rounded-full border border-gold-500/40 flex items-center justify-center text-gold-500 shrink-0">
           <ShieldCheck className="w-4 h-4" />
        </div>
        <p className="text-xs uppercase tracking-wider font-medium text-slate-400 leading-relaxed text-left">
          {footer}
        </p>
      </div>
    </div>
  );
}

function Footer({ onOpenPrivacyPolicy }: { onOpenPrivacyPolicy?: () => void }) {
  return (
    <footer className="mt-24 border-t border-gold-500/20 bg-[#02050a] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8">
          
          {/* Action */}
          <div className="space-y-6">
            <h4 className="font-serif text-xl tracking-widest text-gold-500 uppercase">Agenda tu asesoría</h4>
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-widest text-slate-400">Sin Compromiso</p>
              <a href="tel:6141987864" className="inline-flex items-center gap-4 text-3xl font-light text-white hover:text-gold-400 transition-colors">
                <Phone className="w-8 h-8 text-gold-500" />
                614 198 7864
              </a>
              <a href="https://wa.me/526141987864" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-4 px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-medium transition-colors w-fit">
                <MessageSquare className="w-5 h-5" />
                Contáctanos por WhatsApp
              </a>
            </div>
          </div>

          {/* Contact Person */}
          <div className="space-y-6">
             <h4 className="font-serif text-xl tracking-widest text-gold-500 uppercase">Titular</h4>
             <div className="space-y-2">
                <p className="text-lg tracking-widest text-white uppercase font-medium">LIC. LOURDES CORRAL</p>
                <a href="tel:6141987864" className="inline-flex items-center gap-3 text-xl font-light text-slate-300 hover:text-gold-400 transition-colors mt-2">
                  <Phone className="w-6 h-6 text-gold-500" />
                  614 198 7864
                </a>
             </div>
          </div>

          {/* Info */}
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <Mail className="w-6 h-6 text-gold-500 shrink-0 mt-1" />
              <a href="mailto:lexpatrimonialpolizas@gmail.com" className="text-slate-300 hover:text-gold-400 transition-colors break-all">
                lexpatrimonialpolizas@gmail.com
              </a>
            </div>
            <div className="flex items-start gap-4">
              <MapPin className="w-6 h-6 text-gold-500 shrink-0 mt-1" />
              <address className="not-italic text-slate-300 leading-relaxed text-sm">
                Calle República de Cuba 307<br/>
                CP. 31120 Chihuahua, Chih., México
              </address>
            </div>
          </div>

        </div>

        <div className="mt-12 overflow-hidden rounded-xl border border-gold-500/20 shadow-[0_0_20px_rgba(197,160,89,0.05)]">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.123567156!2d-106.0963389245!3d28.65603338!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x86ea43a1399676e1%3A0xb36f2ecdf4c676d!2sC.%20Rep%C3%BAblica%20de%20Cuba%20307%2C%20Panamericana%2C%2031120%20Chihuahua%2C%20Chih.%2C%20Mexico!5e0!3m2!1sen!2sus!4v1714088012345!5m2!1sen!2sus" 
            width="100%" 
            height="350" 
            style={{ border: 0 }} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Ubicación de Lex Patrimonial"
            className="w-full grayscale invert opacity-80 mix-blend-lighten hover:grayscale-0 hover:invert-0 hover:opacity-100 hover:mix-blend-normal transition-all duration-700"
          ></iframe>
        </div>

        <div className="mt-16 pt-8 border-t border-gold-500/10 flex flex-col md:flex-row items-center justify-between gap-6">
           <div className="flex items-center gap-4 text-center md:text-left">
             <ShieldCheck className="w-6 h-6 text-gold-500 shrink-0" />
             <p className="text-sm md:text-base font-serif uppercase tracking-widest text-gold-400">
               Prevenimos problemas hoy, para proteger tu patrimonio mañana.
             </p>
           </div>
           {onOpenPrivacyPolicy && (
             <button onClick={onOpenPrivacyPolicy} className="text-sm text-slate-400 hover:text-gold-500 transition-colors uppercase tracking-wider shrink-0">
               Política de Privacidad
             </button>
           )}
        </div>
        
        <div className="mt-12 text-center border-t border-slate-800/50 pt-6">
          <p className="text-xs text-slate-500 leading-relaxed max-w-4xl mx-auto">
            Descargo de responsabilidad: La información proporcionada en este sitio web es para fines informativos y de orientación general y no constituye asesoramiento legal formal ni crea una relación abogado-cliente. Te recomendamos contactarnos directamente para evaluar tu situación en particular.
          </p>
        </div>
      </div>
    </footer>
  );
}

function LiveChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [history, setHistory] = useState<Array<{ role: 'user' | 'model', parts: [{ text: string }] }>>([]);
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [history, isLoading, isOpen]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || isLoading) return;

    const userMessage = message.trim();
    setMessage('');
    
    // Add user message to UI immediately
    setHistory((prev) => [...prev, { role: 'user', parts: [{ text: userMessage }] }]);
    setIsLoading(true);

    const reply = await sendChatMessage(history, userMessage);
    
    setHistory((prev) => [
      ...prev, 
      { role: 'model', parts: [{ text: reply }] }
    ]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen ? (
        <div className="w-80 sm:w-96 bg-[#0a111e] border border-gold-500/30 rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-in slide-in-from-bottom-5 duration-300">
          {/* Header */}
          <div className="bg-[#050b14] border-b border-gold-500/20 p-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full border border-gold-500/50 flex items-center justify-center">
                <Scale className="w-4 h-4 text-gold-500" />
              </div>
              <div>
                <h4 className="font-serif text-gold-500 font-medium">LEX.IA</h4>
                <p className="text-[10px] text-emerald-400 uppercase tracking-widest flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  Asistente Virtual IA
                </p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-gold-500 transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="h-80 p-4 overflow-y-auto flex flex-col gap-4 bg-[#0a111e] text-sm">
            <div className="flex gap-3 max-w-[85%]">
              <div className="w-6 h-6 rounded-full border border-gold-500/30 flex-shrink-0 flex items-center justify-center mt-1 bg-[#050b14]">
                 <Scale className="w-3 h-3 text-gold-500" />
              </div>
              <div className="bg-[#050b14] border border-gold-500/20 rounded-2xl rounded-tl-sm p-3 text-slate-300">
                Hola. Soy LEX.IA, el asistente virtual de Lex Patrimonial. Somos especialistas en derecho inmobiliario. ¿En qué podemos ayudarte a proteger tu patrimonio hoy?
              </div>
            </div>

            {history.map((msg, idx) => (
              <div key={idx} className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'self-end flex-row-reverse' : ''}`}>
                {msg.role === 'model' && (
                  <div className="w-6 h-6 rounded-full border border-gold-500/30 flex-shrink-0 flex items-center justify-center mt-1 bg-[#050b14]">
                    <Scale className="w-3 h-3 text-gold-500" />
                  </div>
                )}
                <div className={`rounded-2xl p-3 text-slate-300 leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-gold-500/20 border border-gold-500/30 rounded-tr-sm text-white' 
                    : 'bg-[#050b14] border border-gold-500/20 rounded-tl-sm'
                }`}>
                  {msg.parts[0].text}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-3 max-w-[85%]">
                <div className="w-6 h-6 rounded-full border border-gold-500/30 flex-shrink-0 flex items-center justify-center mt-1 bg-[#050b14]">
                   <Scale className="w-3 h-3 text-gold-500" />
                </div>
                <div className="bg-[#050b14] border border-gold-500/20 rounded-2xl rounded-tl-sm p-3 flex gap-1 items-center">
                  <div className="w-1.5 h-1.5 bg-gold-500/50 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-1.5 h-1.5 bg-gold-500/50 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-1.5 h-1.5 bg-gold-500/50 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input form */}
          <form onSubmit={handleSend} className="p-4 bg-[#050b14] border-t border-gold-500/20 flex gap-2 items-center">
            <input 
              type="text" 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Escribe tu mensaje..." 
              disabled={isLoading}
              className="flex-1 bg-[#0a111e] border border-gold-500/30 rounded-full px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-gold-500 placeholder-slate-500 disabled:opacity-50 disabled:cursor-not-allowed"
            />
            <button type="submit" disabled={!message.trim() || isLoading} className="w-10 h-10 rounded-full bg-gold-500 hover:bg-gold-400 disabled:bg-gold-500/30 disabled:text-black/50 text-[#050b14] flex items-center justify-center transition-colors flex-shrink-0">
              <Send className="w-4 h-4 ml-0.5" />
            </button>
          </form>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 bg-yellow-500 border border-yellow-400 text-[#050b14] rounded-full shadow-[0_0_20px_rgba(234,179,8,0.5)] flex items-center justify-center hover:bg-yellow-400 transition-all hover:scale-105 group relative"
        >
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </span>
          <MessageCircle className="w-6 h-6 group-hover:scale-110 transition-transform" />
        </button>
      )}
    </div>
  );
}

function CookieConsentBanner({ onOpenPrivacyPolicy }: { onOpenPrivacyPolicy: () => void }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem('cookieConsent')) {
      setIsVisible(true);
    }
  }, []);

  const handleConsent = (status: 'accepted' | 'rejected') => {
    localStorage.setItem('cookieConsent', status);
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full z-[100] p-4 md:p-6 bg-[#02050a] border-t border-gold-500/30 shadow-[0_-10px_40px_rgba(0,0,0,0.5)] animate-in slide-in-from-bottom-full duration-500">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
        <div className="text-slate-300 text-sm md:text-base text-center lg:text-left leading-relaxed">
          Utilizamos cookies para asegurar que damos la mejor experiencia al usuario en nuestra web. 
          Puedes leer nuestra {' '}
          <button onClick={onOpenPrivacyPolicy} className="text-gold-500 hover:text-gold-400 font-medium underline underline-offset-4 decoration-gold-500/30 hover:decoration-gold-500 transition-colors">
            Política de Privacidad
          </button>
          {' '} para más información.
        </div>
        <div className="flex gap-4 shrink-0 w-full lg:w-auto justify-center">
          <button onClick={() => handleConsent('rejected')} className="flex-1 lg:flex-none px-6 py-2.5 text-sm text-slate-300 hover:text-white transition-colors border border-slate-700 hover:border-slate-500 rounded-full text-center">
            Rechazar
          </button>
          <button onClick={() => handleConsent('accepted')} className="flex-1 lg:flex-none px-6 py-2.5 text-sm text-[#050b14] bg-gold-500 hover:bg-gold-400 font-medium rounded-full transition-colors text-center shadow-[0_0_15px_rgba(197,160,89,0.3)] hover:shadow-[0_0_20px_rgba(197,160,89,0.5)]">
            Aceptar Cookies
          </button>
        </div>
      </div>
    </div>
  );
}

function PrivacyPolicyModal({ onClose }: { onClose: () => void }) {
  // Prevent scrolling on body when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 bg-[#02050a]/90 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-[#050b14] border border-gold-500/30 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.5)] max-w-3xl w-full max-h-[85vh] flex flex-col relative animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gold-500/20 shrink-0">
          <h2 className="font-serif text-2xl md:text-3xl text-gold-500 uppercase tracking-widest flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 md:w-8 md:h-8" />
            Política de Privacidad
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-gold-500 hover:bg-gold-500/10 p-2 rounded-full transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-6 md:p-8 space-y-6 text-slate-300 text-sm md:text-base leading-relaxed custom-scrollbar">
          <p className="text-emerald-400/80 text-xs uppercase tracking-widest font-medium">
            Última actualización: {new Date().toLocaleDateString('es-MX')}
          </p>
          
          <p className="text-lg text-white font-serif italic border-l-2 border-gold-500 pl-4 py-1">
            En Lex Patrimonial, protegemos tu información personal con el mismo rigor con el que protegemos tu patrimonio.
          </p>

          <div className="space-y-4 pt-4">
            <h3 className="font-serif text-xl tracking-widest uppercase text-gold-400">1. Información que Recopilamos</h3>
            <p>
              Podemos recopilar información personal que nos proporcionas directamente al contactarnos (ya sea por WhatsApp, correo electrónico o formulario de contacto), como tu nombre, número de teléfono, correo electrónico y detalles sobre tu propiedad o requerimientos legales.
            </p>
          </div>

          <div className="space-y-4 pt-4">
            <h3 className="font-serif text-xl tracking-widest uppercase text-gold-400">2. Uso de la Información</h3>
            <p>
              Utilizamos la información recopilada exclusivamente para brindarte asesoría legal, contactarte respecto a nuestros servicios, elaborar contratos, realizar investigaciones de inquilinos y mejorar la calidad de nuestra atención. No vendemos ni compartimos tu información con terceros sin tu consentimiento, salvo que sea requerido por ley.
            </p>
          </div>

          <div className="space-y-4 pt-4">
            <h3 className="font-serif text-xl tracking-widest uppercase text-gold-400">3. Uso de Cookies</h3>
            <p>
              Nuestro sitio web utiliza cookies y tecnologías similares para mejorar la experiencia de navegación, analizar tendencias del sitio web y recopilar información demográfica sobre nuestra base de usuarios en conjunto. Puedes controlar el uso de cookies desde la configuración de tu navegador.
            </p>
          </div>

          <div className="space-y-4 pt-4">
            <h3 className="font-serif text-xl tracking-widest uppercase text-gold-400">4. Seguridad</h3>
            <p>
              Implementamos medidas de seguridad administrativas, técnicas y físicas para proteger tu información personal contra pérdida, robo, uso no autorizado, divulgación o modificación.
            </p>
          </div>

          <div className="space-y-4 pt-4 pb-4 border-b border-gold-500/20">
            <h3 className="font-serif text-xl tracking-widest uppercase text-gold-400">5. Contacto</h3>
            <p>
              Si tienes alguna pregunta sobre esta política de privacidad o el manejo de tus datos, puedes contactarnos en:
            </p>
            <ul className="mt-2 space-y-2 opacity-90">
              <li className="flex gap-2 items-center"><Mail className="w-4 h-4 text-gold-500" /> lexpatrimonialpolizas@gmail.com</li>
              <li className="flex gap-2 items-center"><Phone className="w-4 h-4 text-gold-500" /> 614 198 7864</li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gold-500/20 bg-[#02050a] shrink-0 rounded-b-2xl flex justify-end">
          <button onClick={onClose} className="px-6 py-2.5 bg-gold-500 hover:bg-gold-400 text-[#050b14] font-medium rounded-full transition-colors shadow-[0_0_15px_rgba(197,160,89,0.2)]">
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}
