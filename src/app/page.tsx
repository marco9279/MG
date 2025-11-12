"use client"

import { useState } from 'react'
import { BookOpen, ChevronLeft, ChevronRight, DollarSign, TrendingUp, Users, Zap, Star, Download, Menu, X } from 'lucide-react'

interface Capitulo {
  id: number
  titulo: string
  conteudo: string[]
  dicas: string[]
  exemplos?: string[]
}

const capitulos: Capitulo[] = [
  {
    id: 1,
    titulo: "Introdução ao Dinheiro Online",
    conteudo: [
      "Bem-vindo ao mundo das oportunidades digitais! Este ebook vai te mostrar métodos comprovados para gerar renda na internet.",
      "A economia digital cresceu exponencialmente nos últimos anos. Milhões de pessoas já descobriram como transformar suas habilidades em fonte de renda online.",
      "Não importa sua idade, formação ou experiência - existe uma oportunidade digital para você. O importante é começar e ser consistente.",
      "Este guia contém estratégias práticas, testadas e aprovadas por milhares de pessoas que já alcançaram a liberdade financeira online."
    ],
    dicas: [
      "Dedique pelo menos 1 hora por dia para implementar as estratégias",
      "Comece com um método e domine antes de partir para outros",
      "Seja paciente - resultados consistentes levam tempo para aparecer",
      "Invista em conhecimento - é o melhor investimento que você pode fazer"
    ]
  },
  {
    id: 2,
    titulo: "Marketing de Afiliados",
    conteudo: [
      "O marketing de afiliados é uma das formas mais populares de ganhar dinheiro online. Você promove produtos de outras pessoas e recebe comissões pelas vendas.",
      "Escolha nichos que você tem interesse ou conhecimento. Isso tornará seu trabalho mais autêntico e eficaz.",
      "Plataformas como Amazon Associates, Hotmart, Monetizze e Eduzz oferecem milhares de produtos para promover.",
      "O segredo está em criar conteúdo de valor que eduque e ajude seu público, não apenas vender."
    ],
    dicas: [
      "Comece promovendo produtos que você realmente usa e recomenda",
      "Crie reviews honestas e detalhadas dos produtos",
      "Use múltiplos canais: blog, YouTube, Instagram, TikTok",
      "Acompanhe suas métricas e otimize constantemente"
    ],
    exemplos: [
      "Blog de tecnologia promovendo gadgets da Amazon",
      "Canal no YouTube sobre fitness promovendo suplementos",
      "Perfil no Instagram sobre moda promovendo roupas"
    ]
  },
  {
    id: 3,
    titulo: "Criação de Produtos Digitais",
    conteudo: [
      "Produtos digitais são ativos que você cria uma vez e pode vender infinitas vezes. Ebooks, cursos online, templates e softwares são exemplos.",
      "Identifique problemas que você pode resolver com seu conhecimento. Cada problema é uma oportunidade de produto digital.",
      "Plataformas como Hotmart, Udemy, Teachable e Gumroad facilitam a venda de produtos digitais.",
      "O investimento inicial é baixo, mas o potencial de lucro é altíssimo. Alguns criadores faturam milhões por ano."
    ],
    dicas: [
      "Valide sua ideia antes de criar o produto completo",
      "Comece com um produto simples e vá evoluindo",
      "Crie uma audiência antes de lançar o produto",
      "Ofereça garantia para reduzir a resistência à compra"
    ],
    exemplos: [
      "Ebook sobre organização financeira pessoal",
      "Curso online de marketing digital",
      "Templates de apresentação para empresas"
    ]
  },
  {
    id: 4,
    titulo: "Freelancing e Serviços Online",
    conteudo: [
      "Oferecer serviços online é uma forma rápida de começar a ganhar dinheiro. Use suas habilidades existentes para atender clientes remotamente.",
      "Plataformas como Upwork, Fiverr, 99Freelas e Workana conectam freelancers com clientes do mundo todo.",
      "Serviços mais demandados incluem: redação, design gráfico, programação, tradução, marketing digital e consultoria.",
      "Com o tempo, você pode aumentar seus preços e construir uma base sólida de clientes recorrentes."
    ],
    dicas: [
      "Crie um portfólio profissional mostrando seus melhores trabalhos",
      "Comece com preços competitivos para ganhar avaliações positivas",
      "Seja proativo na comunicação com os clientes",
      "Especialize-se em um nicho para se tornar referência"
    ],
    exemplos: [
      "Redator criando conteúdo para blogs e redes sociais",
      "Designer criando logos e materiais gráficos",
      "Programador desenvolvendo sites e aplicativos"
    ]
  },
  {
    id: 5,
    titulo: "YouTube e Monetização de Conteúdo",
    conteudo: [
      "O YouTube é uma plataforma poderosa para criar audiência e gerar renda através de anúncios, patrocínios e produtos próprios.",
      "Para monetizar, você precisa de 1.000 inscritos e 4.000 horas de visualização nos últimos 12 meses.",
      "Além dos anúncios do YouTube, você pode ganhar com: patrocínios, produtos próprios, afiliados e Super Chat.",
      "Consistência é fundamental. Poste regularmente e interaja com sua audiência para crescer mais rápido."
    ],
    dicas: [
      "Escolha um nicho específico e seja consistente",
      "Invista em boa qualidade de áudio - é mais importante que vídeo",
      "Crie thumbnails atrativas para aumentar o clique",
      "Use títulos chamativos mas honestos"
    ],
    exemplos: [
      "Canal de culinária com receitas práticas",
      "Canal de educação financeira",
      "Canal de gaming com gameplay e reviews"
    ]
  },
  {
    id: 6,
    titulo: "E-commerce e Dropshipping",
    conteudo: [
      "O e-commerce permite vender produtos físicos online sem precisar de uma loja física. O dropshipping elimina a necessidade de estoque.",
      "No dropshipping, você vende produtos de fornecedores que fazem a entrega diretamente ao cliente final.",
      "Plataformas como Shopify, WooCommerce e Nuvemshop facilitam a criação de lojas online profissionais.",
      "O segredo está em encontrar produtos com demanda, boa margem de lucro e fornecedores confiáveis."
    ],
    dicas: [
      "Pesquise tendências de produtos usando Google Trends",
      "Teste produtos com pequenos investimentos primeiro",
      "Invista em marketing digital para atrair clientes",
      "Ofereça excelente atendimento ao cliente"
    ],
    exemplos: [
      "Loja de produtos fitness e suplementos",
      "E-commerce de acessórios para pets",
      "Loja de produtos de beleza e cuidados pessoais"
    ]
  },
  {
    id: 7,
    titulo: "Investimentos e Renda Passiva",
    conteudo: [
      "Criar renda passiva online significa gerar dinheiro mesmo quando você não está trabalhando ativamente.",
      "Opções incluem: dividendos de ações, fundos imobiliários, criptomoedas, empréstimos P2P e royalties de produtos digitais.",
      "Plataformas como Rico, XP Investimentos e Binance facilitam o acesso a diferentes tipos de investimentos.",
      "Comece pequeno, estude muito e diversifique seus investimentos para reduzir riscos."
    ],
    dicas: [
      "Nunca invista dinheiro que você não pode perder",
      "Estude antes de investir em qualquer ativo",
      "Diversifique seus investimentos",
      "Pense no longo prazo, não em ganhos rápidos"
    ],
    exemplos: [
      "Carteira de ações pagadoras de dividendos",
      "Investimento em fundos imobiliários",
      "Staking de criptomoedas"
    ]
  },
  {
    id: 8,
    titulo: "Estratégias Avançadas e Automação",
    conteudo: [
      "Depois de dominar os métodos básicos, você pode automatizar processos e escalar seus resultados.",
      "Ferramentas como Zapier, chatbots e email marketing automatizado podem trabalhar por você 24/7.",
      "Construa sistemas que funcionem sem sua presença constante - esse é o verdadeiro poder da internet.",
      "Combine múltiplas fontes de renda para criar um império digital diversificado e resiliente."
    ],
    dicas: [
      "Automatize tarefas repetitivas sempre que possível",
      "Construa listas de email para marketing direto",
      "Use dados para tomar decisões estratégicas",
      "Reinvista seus lucros para acelerar o crescimento"
    ],
    exemplos: [
      "Funil de vendas automatizado para produtos digitais",
      "Chatbot que qualifica leads automaticamente",
      "Sistema de email marketing segmentado"
    ]
  }
]

export default function EbookDinheiroOnline() {
  const [capituloAtual, setCapituloAtual] = useState(0)
  const [menuAberto, setMenuAberto] = useState(false)
  const [progresso, setProgresso] = useState(0)

  const proximoCapitulo = () => {
    if (capituloAtual < capitulos.length - 1) {
      const novoCapitulo = capituloAtual + 1
      setCapituloAtual(novoCapitulo)
      setProgresso(((novoCapitulo + 1) / capitulos.length) * 100)
    }
  }

  const capituloAnterior = () => {
    if (capituloAtual > 0) {
      const novoCapitulo = capituloAtual - 1
      setCapituloAtual(novoCapitulo)
      setProgresso(((novoCapitulo + 1) / capitulos.length) * 100)
    }
  }

  const irParaCapitulo = (indice: number) => {
    setCapituloAtual(indice)
    setProgresso(((indice + 1) / capitulos.length) * 100)
    setMenuAberto(false)
  }

  const capitulo = capitulos[capituloAtual]

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-100">
      {/* Header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-r from-emerald-500 to-teal-600 p-2 rounded-lg">
                <DollarSign className="text-white" size={24} />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">Como Fazer Dinheiro Online</h1>
                <p className="text-sm text-gray-600">Guia Completo 2024</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-2 text-sm text-gray-600">
                <BookOpen size={16} />
                Capítulo {capituloAtual + 1} de {capitulos.length}
              </div>
              <button
                onClick={() => setMenuAberto(!menuAberto)}
                className="md:hidden p-2 hover:bg-gray-100 rounded-lg"
              >
                {menuAberto ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {/* Barra de Progresso */}
          <div className="mt-4">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-emerald-500 to-teal-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progresso}%` }}
              ></div>
            </div>
            <p className="text-xs text-gray-500 mt-1">{Math.round(progresso)}% concluído</p>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Menu Lateral */}
          <aside className={`${menuAberto ? 'block' : 'hidden'} md:block w-full md:w-80 bg-white rounded-xl shadow-lg p-6 h-fit sticky top-24`}>
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <BookOpen size={20} className="text-emerald-600" />
              Índice
            </h2>
            <nav className="space-y-2">
              {capitulos.map((cap, index) => (
                <button
                  key={cap.id}
                  onClick={() => irParaCapitulo(index)}
                  className={`w-full text-left p-3 rounded-lg transition-all ${
                    index === capituloAtual
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-md'
                      : 'hover:bg-gray-50 text-gray-700'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      index === capituloAtual ? 'bg-white text-emerald-600' : 'bg-gray-200'
                    }`}>
                      {index + 1}
                    </span>
                    <span className="text-sm font-medium">{cap.titulo}</span>
                  </div>
                </button>
              ))}
            </nav>

            {/* CTA Download */}
            <div className="mt-8 p-4 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-lg text-white">
              <div className="flex items-center gap-2 mb-2">
                <Download size={20} />
                <span className="font-semibold">Versão PDF</span>
              </div>
              <p className="text-sm opacity-90 mb-3">
                Baixe o ebook completo para ler offline
              </p>
              <button className="w-full bg-white text-emerald-600 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                Download Grátis
              </button>
            </div>
          </aside>

          {/* Conteúdo Principal */}
          <main className="flex-1">
            <article className="bg-white rounded-xl shadow-lg p-8">
              {/* Cabeçalho do Capítulo */}
              <header className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Capítulo {capituloAtual + 1}
                  </div>
                  {capituloAtual === 0 && <Star className="text-yellow-500" size={20} />}
                </div>
                <h1 className="text-3xl font-bold text-gray-800 mb-4">{capitulo.titulo}</h1>
                <div className="h-1 w-20 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full"></div>
              </header>

              {/* Conteúdo */}
              <div className="prose max-w-none">
                {capitulo.conteudo.map((paragrafo, index) => (
                  <p key={index} className="text-gray-700 leading-relaxed mb-6 text-lg">
                    {paragrafo}
                  </p>
                ))}
              </div>

              {/* Dicas */}
              <div className="mt-8 p-6 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border-l-4 border-emerald-500">
                <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <Zap className="text-emerald-600" size={20} />
                  Dicas Práticas
                </h3>
                <ul className="space-y-3">
                  {capitulo.dicas.map((dica, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">{dica}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Exemplos */}
              {capitulo.exemplos && (
                <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border-l-4 border-blue-500">
                  <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <TrendingUp className="text-blue-600" size={20} />
                    Exemplos Práticos
                  </h3>
                  <ul className="space-y-3">
                    {capitulo.exemplos.map((exemplo, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700">{exemplo}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Navegação */}
              <div className="flex justify-between items-center mt-12 pt-8 border-t border-gray-200">
                <button
                  onClick={capituloAnterior}
                  disabled={capituloAtual === 0}
                  className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
                    capituloAtual === 0
                      ? 'text-gray-400 cursor-not-allowed'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <ChevronLeft size={20} />
                  Anterior
                </button>

                <div className="text-center">
                  <p className="text-sm text-gray-500">
                    {capituloAtual + 1} de {capitulos.length} capítulos
                  </p>
                </div>

                <button
                  onClick={proximoCapitulo}
                  disabled={capituloAtual === capitulos.length - 1}
                  className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
                    capituloAtual === capitulos.length - 1
                      ? 'text-gray-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:shadow-lg'
                  }`}
                >
                  Próximo
                  <ChevronRight size={20} />
                </button>
              </div>
            </article>

            {/* CTA Final */}
            {capituloAtual === capitulos.length - 1 && (
              <div className="mt-8 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl p-8 text-white text-center">
                <h2 className="text-2xl font-bold mb-4">🎉 Parabéns! Você completou o ebook!</h2>
                <p className="text-lg opacity-90 mb-6">
                  Agora você tem todas as ferramentas para começar a ganhar dinheiro online. 
                  O próximo passo é colocar em prática!
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button 
                    onClick={() => irParaCapitulo(0)}
                    className="bg-white text-emerald-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors"
                  >
                    Revisar do Início
                  </button>
                  <button className="bg-emerald-700 px-6 py-3 rounded-lg font-medium hover:bg-emerald-800 transition-colors">
                    Baixar PDF Completo
                  </button>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <DollarSign className="text-emerald-400" size={24} />
            <span className="text-xl font-bold">Como Fazer Dinheiro Online</span>
          </div>
          <p className="text-gray-400">
            © 2024 - Guia completo para gerar renda na internet
          </p>
        </div>
      </footer>
    </div>
  )
}