"use client"

import { Button } from "@/components/ui/button"
import { BadgeCheck, ShieldCheck, ChevronDown } from "lucide-react"
import Image from "next/image"

export default function Home() {
  const scrollToPricing = () => {
    const pricingSection = document.getElementById("pricing")
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: "smooth", block: "center" })
    }
  }

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <main className="pt-8 pb-12 md:pt-12 md:pb-20">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-8 md:py-16">
          <div className="max-w-5xl mx-auto text-center mb-8 md:mb-12">
            <h1 className="text-3xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight tracking-tight drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]">
              20 ASSINATURAS PERSONALIZADAS
              <br />
              DO SEU NOME
            </h1>

            <p className="text-lg md:text-xl text-gray-300 mb-8 md:mb-10 max-w-3xl mx-auto leading-relaxed">
              20+ estilos profissionais criados sob medida pra você prontos pra usar em documentos, marca pessoal e
              redes sociais.
            </p>

            <div className="max-w-4xl mx-auto mb-10 bg-white rounded-xl p-4 md:p-8 border border-gray-200 shadow-[0_0_50px_rgba(255,255,255,0.1)] hover:shadow-[0_0_80px_rgba(255,255,255,0.15)] transition-all duration-300">
              <Image
                src="/images/grupo-20renato-20trader-20-283-29.png"
                alt="Exemplos de assinaturas personalizadas"
                width={1400}
                height={800}
                className="w-full h-auto object-contain"
                priority
              />
            </div>

            <div className="max-w-3xl mx-auto mb-12 grid gap-3 text-left md:text-center">
              {[
                "Visual mais profissional instantaneamente",
                "Assinaturas que destacam sua personalidade",
                "Modelos prontos para qualquer uso",
                "Estilo único sem precisar saber desenhar",
                "Variedade pra achar sua identidade ideal",
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center md:justify-center gap-3 text-gray-200 text-base md:text-lg font-medium"
                >
                  <BadgeCheck className="w-6 h-6 text-white fill-blue-500 flex-shrink-0" />
                  {item}
                </div>
              ))}
            </div>

            {/* Commercial signatures section */}
            <div className="max-w-2xl mx-auto mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4 text-center">Assinaturas comerciais</h2>
              <p className="text-base md:text-lg text-gray-300 mb-6 text-center leading-relaxed">
                Em propostas, contratos, PDFs e materiais online, a assinatura comercial faz você parecer preparado e
                profissional.
              </p>

              <div className="bg-white rounded-xl p-6 md:p-10 border border-gray-200 shadow-[0_0_50px_rgba(255,255,255,0.1)] hover:shadow-[0_0_80px_rgba(255,255,255,0.15)] transition-all duration-300">
                <Image
                  src="/images/grupo-renato-trader-5.png"
                  alt="Exemplos de assinaturas comerciais"
                  width={800}
                  height={1400}
                  className="w-full h-auto object-contain"
                />
              </div>

              <div className="bg-white rounded-xl p-6 md:p-10 border border-gray-200 shadow-[0_0_50px_rgba(255,255,255,0.1)] hover:shadow-[0_0_80px_rgba(255,255,255,0.15)] transition-all duration-300 mt-6">
                <Image
                  src="/images/grupo-renato-trader-6.png"
                  alt="Mais exemplos de assinaturas comerciais"
                  width={800}
                  height={1400}
                  className="w-full h-auto object-contain"
                />
              </div>

              <div className="bg-white rounded-xl p-6 md:p-10 border border-gray-200 shadow-[0_0_50px_rgba(255,255,255,0.1)] hover:shadow-[0_0_80px_rgba(255,255,255,0.15)] transition-all duration-300 mt-6">
                <Image
                  src="/images/grupo-renato-trader-7.png"
                  alt="Exemplos adicionais de assinaturas comerciais"
                  width={800}
                  height={1400}
                  className="w-full h-auto object-contain"
                />
              </div>

              <div className="mt-8 grid gap-3 text-left">
                {[
                  "Passa mais profissionalismo",
                  "Reforça sua marca pessoal",
                  "Facilita fechar negócios",
                  "Gera uma primeira impressão forte",
                  "Traz consistência visual",
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3 text-gray-200 text-base md:text-lg font-medium">
                    <BadgeCheck className="w-6 h-6 text-white fill-blue-500 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>

              <div className="mt-8 text-center">
                <Button
                  size="lg"
                  onClick={scrollToPricing}
                  className="w-full md:w-auto bg-white text-black hover:bg-gray-200 h-14 px-10 text-lg font-bold rounded-lg transition-all duration-300 hover:scale-105 shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:shadow-[0_0_60px_rgba(255,255,255,0.5)]"
                >
                  GARANTIR MINHAS ASSINATURAS
                </Button>
              </div>
            </div>

            {/* Autographed signatures section */}
            <div className="max-w-2xl mx-auto mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4 text-center">Assinaturas Autografadas</h2>
              <p className="text-base md:text-lg text-gray-300 mb-6 text-center leading-relaxed">
                Seu nome vira um elemento visual único, que te diferencia em documentos, redes sociais e apresentações.
              </p>

              <div className="bg-white rounded-xl p-6 md:p-10 border border-gray-200 shadow-[0_0_50px_rgba(255,255,255,0.1)] hover:shadow-[0_0_80px_rgba(255,255,255,0.15)] transition-all duration-300">
                <Image
                  src="/images/grupo-renato-trader-10.png"
                  alt="Exemplos de assinaturas autografadas estilo 1"
                  width={800}
                  height={1400}
                  className="w-full h-auto object-contain"
                />
              </div>

              <div className="bg-white rounded-xl p-6 md:p-10 border border-gray-200 shadow-[0_0_50px_rgba(255,255,255,0.1)] hover:shadow-[0_0_80px_rgba(255,255,255,0.15)] transition-all duration-300 mt-6">
                <Image
                  src="/images/grupo-renato-trader-8.png"
                  alt="Exemplos de assinaturas autografadas estilo 2"
                  width={800}
                  height={1400}
                  className="w-full h-auto object-contain"
                />
              </div>

              <div className="bg-white rounded-xl p-6 md:p-10 border border-gray-200 shadow-[0_0_50px_rgba(255,255,255,0.1)] hover:shadow-[0_0_80px_rgba(255,255,255,0.15)] transition-all duration-300 mt-6">
                <Image
                  src="/images/grupo-renato-trader-9.png"
                  alt="Exemplos de assinaturas autografadas estilo 3"
                  width={800}
                  height={1400}
                  className="w-full h-auto object-contain"
                />
              </div>

              <div className="mt-8 grid gap-3 text-left">
                {[
                  "Qualquer contrato, proposta ou PDF fica automaticamente mais elegante.",
                  "Uma assinatura estilizada transmite cuidado, capricho e responsabilidade.",
                  "Quem trabalha com clientes (designer, social media, vendedor, consultor, empresário) ganha autoridade visual imediata.",
                  "Quase ninguém tem, e os que têm passam uma imagem mais séria.",
                  "Diferente de um post ou algo passageiro, uma assinatura bem feita vira parte da sua imagem por muito tempo.",
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3 text-gray-200 text-base md:text-lg font-medium">
                    <BadgeCheck className="w-6 h-6 text-white fill-blue-500 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>

              <div className="mt-8 text-center">
                <Button
                  size="lg"
                  onClick={scrollToPricing}
                  className="w-full md:w-auto bg-white text-black hover:bg-gray-200 h-14 px-10 text-lg font-bold rounded-lg transition-all duration-300 hover:scale-105 shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:shadow-[0_0_60px_rgba(255,255,255,0.5)]"
                >
                  GARANTIR MINHAS ASSINATURAS
                </Button>
              </div>
            </div>

            {/* Hand-drawn signature section */}
            <div className="max-w-2xl mx-auto mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4 text-center">Assinatura desenhado à mão</h2>
              <p className="text-base md:text-lg text-gray-300 mb-6 text-center leading-relaxed">
                Deixa sua comunicação mais forte e reconhecível.
              </p>

              <div className="bg-white rounded-xl p-6 md:p-10 border border-gray-200 shadow-[0_0_50px_rgba(255,255,255,0.1)] hover:shadow-[0_0_80px_rgba(255,255,255,0.15)] transition-all duration-300">
                <Image
                  src="/images/grupo-renato-trader-11.png"
                  alt="Exemplos de assinaturas desenhadas à mão estilo 1"
                  width={800}
                  height={1400}
                  className="w-full h-auto object-contain"
                />
              </div>

              <div className="bg-white rounded-xl p-6 md:p-10 border border-gray-200 shadow-[0_0_50px_rgba(255,255,255,0.1)] hover:shadow-[0_0_80px_rgba(255,255,255,0.15)] transition-all duration-300 mt-6">
                <Image
                  src="/images/grupo-renato-trader-12.png"
                  alt="Exemplos de assinaturas desenhadas à mão estilo 2"
                  width={800}
                  height={1400}
                  className="w-full h-auto object-contain"
                />
              </div>

              <div className="bg-white rounded-xl p-6 md:p-10 border border-gray-200 shadow-[0_0_50px_rgba(255,255,255,0.1)] hover:shadow-[0_0_80px_rgba(255,255,255,0.15)] transition-all duration-300 mt-6">
                <Image
                  src="/images/grupo-renato-trader-13.png"
                  alt="Exemplos de assinaturas desenhadas à mão estilo 3"
                  width={800}
                  height={1400}
                  className="w-full h-auto object-contain"
                />
              </div>

              {/* Benefits list below images */}
              <div className="mt-8 grid gap-3 text-left">
                {[
                  "Mesmo um simples PDF ou contrato parece algo mais caro e mais profissional quando leva uma assinatura estilizada.",
                  "Enviar propostas com uma assinatura comercial passa a impressão de alguém preparado e sério.",
                  'Poucas pessoas têm uma assinatura bonita e única parece algo "feito para você".',
                  "A assinatura funciona como um símbolo da sua identidade profissional, deixando claro como você quer ser visto.",
                  "Clientes começam a associar sua assinatura à sua qualidade e estilo de trabalho.",
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3 text-gray-200 text-base md:text-lg font-medium">
                    <BadgeCheck className="w-6 h-6 text-white fill-blue-500 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>

              <div className="mt-8 text-center">
                <Button
                  size="lg"
                  onClick={scrollToPricing}
                  className="w-full md:w-auto bg-white text-black hover:bg-gray-200 h-16 px-10 text-lg font-bold rounded-lg transition-all duration-300 hover:scale-[1.02] shadow-lg hover:shadow-xl"
                >
                  QUERO MINHA ASSINATURA AGORA
                </Button>
                <p className="text-sm text-gray-500 mt-4">Pagamento único • Acesso imediato</p>
              </div>
            </div>

            {/* Hand-drawn autographed signature section */}
            <div className="max-w-2xl mx-auto mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4 text-center">
                Assinatura autografada desenhado à mão
              </h2>
              <p className="text-base md:text-lg text-gray-300 mb-6 text-center leading-relaxed">
                Quando seu nome vira uma &quot;logo&quot;, as pessoas lembram mais fácil de você e associam a
                profissionalismo.
              </p>

              <div className="bg-white rounded-xl p-6 md:p-10 border border-gray-200 shadow-[0_0_50px_rgba(255,255,255,0.1)] hover:shadow-[0_0_80px_rgba(255,255,255,0.15)] transition-all duration-300">
                <Image
                  src="/images/grupo-renato-trader-16.png"
                  alt="Exemplos de assinaturas autografadas desenhadas à mão estilo 1"
                  width={800}
                  height={1400}
                  className="w-full h-auto object-contain"
                />
              </div>

              <div className="bg-white rounded-xl p-6 md:p-10 border border-gray-200 shadow-[0_0_50px_rgba(255,255,255,0.1)] hover:shadow-[0_0_80px_rgba(255,255,255,0.15)] transition-all duration-300 mt-6">
                <Image
                  src="/images/grupo-renato-trader-14.png"
                  alt="Exemplos de assinaturas autografadas desenhadas à mão estilo 2"
                  width={800}
                  height={1400}
                  className="w-full h-auto object-contain"
                />
              </div>

              <div className="bg-white rounded-xl p-6 md:p-10 border border-gray-200 shadow-[0_0_50px_rgba(255,255,255,0.1)] hover:shadow-[0_0_80px_rgba(255,255,255,0.15)] transition-all duration-300 mt-6">
                <Image
                  src="/images/grupo-renato-trader-15.png"
                  alt="Exemplos de assinaturas autografadas desenhadas à mão estilo 3"
                  width={800}
                  height={1400}
                  className="w-full h-auto object-contain"
                />
              </div>

              <div className="mt-8 text-center">
                <Button
                  size="lg"
                  onClick={scrollToPricing}
                  className="w-full md:w-auto bg-white text-black hover:bg-gray-200 h-16 px-10 text-lg font-bold rounded-lg transition-all duration-300 hover:scale-[1.02] shadow-lg hover:shadow-xl"
                >
                  QUERO MINHA ASSINATURA AGORA
                </Button>
                <p className="text-sm text-gray-500 mt-4">Pagamento único • Acesso imediato</p>
              </div>
            </div>

            {/* Comprehensive benefits summary section */}
            <div className="max-w-3xl mx-auto mb-12 bg-gradient-to-br from-white/10 to-white/5 rounded-2xl p-8 md:p-12 border border-white/20 shadow-[0_0_60px_rgba(255,255,255,0.1)]">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
                Por que ter uma assinatura profissional?
              </h2>
              <p className="text-lg md:text-xl text-gray-300 mb-10 text-center leading-relaxed">
                Uma assinatura bem feita não é só estética. É credibilidade, memória e identidade em um traço.
              </p>

              <div className="grid gap-4 md:gap-5">
                {[
                  {
                    title: "Transmite profissionalismo instantâneo",
                    description:
                      "Contratos, propostas e e-mails ganham peso visual. Você passa de 'mais um' para 'diferenciado'.",
                  },
                  {
                    title: "Reforça sua marca pessoal",
                    description:
                      "Sua assinatura vira um símbolo visual que as pessoas associam diretamente a você e ao seu trabalho.",
                  },
                  {
                    title: "Facilita fechamentos e parcerias",
                    description:
                      "Uma assinatura elegante mostra que você cuida dos detalhes. Isso gera mais confiança em quem está do outro lado.",
                  },
                  {
                    title: "Diferencia você da concorrência",
                    description:
                      "Enquanto 99% assina de qualquer jeito, você se destaca com um estilo único e memorável.",
                  },
                  {
                    title: "Valoriza sua identidade profissional",
                    description:
                      "Seu nome deixa de ser apenas texto e vira uma identidade visual forte, como uma logo pessoal.",
                  },
                  {
                    title: "Funciona em qualquer contexto",
                    description:
                      "PDFs, contratos físicos, posts, assinatura de e-mail, apresentações — sempre com o mesmo impacto.",
                  },
                  {
                    title: "Pouca gente tem (e isso te valoriza)",
                    description:
                      "Ter uma assinatura bem feita ainda é raro. Quando você usa uma, todo mundo percebe a diferença.",
                  },
                  {
                    title: "É um investimento de longo prazo",
                    description:
                      "Diferente de posts ou campanhas, sua assinatura vai te acompanhar por anos — sempre agregando valor.",
                  },
                ].map((benefit, index) => (
                  <div
                    key={index}
                    className="flex gap-4 bg-black/30 p-5 md:p-6 rounded-xl border border-white/10 hover:border-white/30 hover:bg-black/40 transition-all duration-300"
                  >
                    <div className="flex-shrink-0 mt-1">
                      <BadgeCheck className="w-6 h-6 text-white fill-blue-500" />
                    </div>
                    <div>
                      <h3 className="text-lg md:text-xl font-bold mb-2">{benefit.title}</h3>
                      <p className="text-sm md:text-base text-gray-400 leading-relaxed">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero Image Showcase - Full Width & Visible */}
            <div className="max-w-6xl mx-auto bg-white/5 rounded-lg p-2 md:p-10 border border-white/10 shadow-[0_0_60px_rgba(255,255,255,0.04)] hover:shadow-[0_0_100px_rgba(255,255,255,0.08)] transition-all duration-500">
              <Image
                src="/images/grupo-20renato-20trader-20-282-29.png"
                alt="20 estilos de assinaturas personalizadas"
                width={1800}
                height={600}
                className="w-full h-auto object-contain invert"
                priority
              />
            </div>

            <div id="pricing" className="max-w-2xl mx-auto mt-20 mb-20">
              {/* Price card */}
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
                {/* Header with badge */}
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-3 text-center">
                  <span className="text-white text-sm font-bold tracking-wide">OFERTA ESPECIAL</span>
                </div>

                {/* Content */}
                <div className="p-8 md:p-10 text-center">
                  {/* Price */}
                  <div className="mb-8">
                    <div className="flex items-center justify-center gap-3 mb-2">
                      <span className="text-gray-400 text-lg line-through">R$ 47,90</span>
                      <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-bold">58% OFF</span>
                    </div>
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-gray-600 text-xl font-semibold">R$</span>
                      <span className="text-6xl md:text-7xl font-extrabold text-black tracking-tight">19,90</span>
                    </div>
                    <p className="text-gray-500 text-sm mt-2">Pagamento único</p>
                  </div>

                  {/* Benefits - Simplified */}
                  <div className="flex flex-col gap-3 mb-8 text-left max-w-xs mx-auto">
                    <div className="flex items-center gap-3">
                      <div className="flex-shrink-0">
                        <BadgeCheck className="w-5 h-5 text-white fill-blue-500" />
                      </div>
                      <span className="text-gray-700 font-medium">Entrega imediata no WhatsApp</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex-shrink-0">
                        <BadgeCheck className="w-5 h-5 text-white fill-blue-500" />
                      </div>
                      <span className="text-gray-700 font-medium">20 modelos exclusivos</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex-shrink-0">
                        <BadgeCheck className="w-5 h-5 text-white fill-blue-500" />
                      </div>
                      <span className="text-gray-700 font-medium">Alta resolução (PNG/SVG)</span>
                    </div>
                  </div>

                  {/* Button */}
                  <a
                    href="https://pay.kiwify.com.br/QHfbPGT"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full"
                  >
                    <Button
                      size="lg"
                      className="w-full bg-black text-white hover:bg-gray-900 h-14 text-lg font-bold rounded-xl transition-all duration-300 hover:scale-[1.02] shadow-lg hover:shadow-xl"
                    >
                      Garantir minha assinatura
                    </Button>
                  </a>

                  <div className="flex items-center justify-center gap-2 mt-4">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    <span className="text-gray-500 text-xs">Acesso imediato após pagamento</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Guarantee Section */}
        <section className="container mx-auto px-4 pb-12 text-center">
          <div className="flex flex-col items-center justify-center gap-3 text-gray-400">
            <ShieldCheck className="w-8 h-8 text-gray-500" />
            <h3 className="text-sm font-medium uppercase tracking-wider text-gray-500">Garantia de 7 dias</h3>
            <p className="text-xs text-gray-600 max-w-xs mx-auto">
              Se você não ficar satisfeito com o resultado, devolvemos 100% do seu dinheiro sem burocracia.
            </p>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="container mx-auto px-4 py-12 md:py-16 max-w-2xl border-t border-white/10">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 md:mb-10">Perguntas Frequentes</h2>
          <div className="space-y-3">
            {[
              {
                q: "Como vou receber minha assinatura?",
                a: "Você receberá o acesso para baixar seus arquivos diretamente pelo WhatsApp ou E-mail cadastrado, de forma prática e rápida.",
              },
              {
                q: "Posso mudar o nome depois?",
                a: "Sim, é permitido solicitar a alteração do nome apenas 1 vez após a entrega caso necessário.",
              },
              {
                q: "É entregue no mesmo dia?",
                a: "Sim, a entrega é feita praticamente imediatamente após a confirmação do pagamento pelo nosso sistema automático.",
              },
              {
                q: "Quais arquivos eu recebo?",
                a: "Você receberá as assinaturas em alta resolução com fundo transparente (PNG), prontas para uso em qualquer fundo.",
              },
              {
                q: "Serve para usar em fotos?",
                a: "Sim, é perfeito para usar como marca d'água em fotos, posts do Instagram e materiais de divulgação.",
              },
              {
                q: "É uma fonte instalável?",
                a: "Não, são imagens de assinaturas desenhadas digitalmente. Você recebe os arquivos de imagem, não um arquivo de fonte para instalar.",
              },
              {
                q: "Posso usar em contratos digitais?",
                a: "Com certeza! Passa muito mais profissionalismo em documentos, propostas e contratos digitais.",
              },
              {
                q: "Preciso de algum programa específico?",
                a: "Não. Como entregamos arquivos de imagem (PNG), você pode usar em qualquer lugar: Word, Canva, Photoshop ou direto no Celular.",
              },
              {
                q: "Quais as formas de pagamento?",
                a: "Aceitamos PIX e Cartão de Crédito. Ambas as formas têm aprovação imediata para você receber logo seu material.",
              },
              {
                q: "Tenho alguma garantia?",
                a: "Sim, oferecemos 7 dias de garantia incondicional. Se não gostar, devolvemos seu dinheiro.",
              },
            ].map((item, index) => (
              <details
                key={index}
                className="group bg-white/5 rounded-xl overflow-hidden border border-white/10 open:bg-white/10 transition-all"
              >
                <summary className="flex items-center justify-between p-4 cursor-pointer list-none outline-none">
                  <span className="font-medium text-gray-200">{item.q}</span>
                  <ChevronDown className="w-5 h-5 text-gray-500 transition-transform duration-300 group-open:rotate-180" />
                </summary>
                <div className="px-4 pb-4 text-sm text-gray-400 leading-relaxed">{item.a}</div>
              </details>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 bg-black">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-gray-500 mb-4">© 2025 - Todos os direitos reservados</p>
          <p className="text-xs text-gray-600 max-w-2xl mx-auto">
            Este site não faz parte do site do Facebook ou do Facebook Inc. Além disso, este site NÃO é endossado pelo
            Facebook de nenhuma maneira. FACEBOOK é uma marca comercial da FACEBOOK, Inc.
          </p>
        </div>
      </footer>
    </div>
  )
}
