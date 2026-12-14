import { productContent } from './product-content'

export const whatsappUrl =
  'https://wa.me/556332177000?text=Ol%C3%A1%2C%20visualizei%20seu%20portif%C3%B3lio%20e%20gostaria%20de%20um%20or%C3%A7amento'

export const products = [
  { name: 'Painel Treliçado', slug: 'painel-trelicado', image: '/assets/painel-trelicado.webp' },
  { name: 'Cortina Treliçada', slug: 'cortina-trelicada', image: '/assets/cortina-trelicada.webp' },
  { name: 'Pingadeira Simples', slug: 'pingadeira-simples', image: '/assets/pingadeira-simples.webp' },
  { name: 'Meio Fio', slug: 'meio-fio', image: '/assets/meio-fio.webp' },
  { name: 'Elemento Vazado um furo', slug: 'elemeto-vazado-um-furo', image: '/assets/elemento-vazado.webp' },
  { name: 'Canaleta de Concreto em J', slug: 'canaleta-de-concreto-em-j', image: '/assets/canaleta-j.webp' },
  { name: 'Canaletas de Concreto', slug: 'canaleta-de-concreto', image: '/assets/canaleta.webp' },
  { name: 'Bloco de Concreto sem Fundo (Estrutural)', slug: 'bloco-de-concreto-s-fundo', image: '/assets/bloco-sem-fundo.webp' },
  { name: 'Bloquete Intertravado (Paver)', slug: 'paver', image: '/assets/paver.webp' },
  { name: 'Bloquete Sextavado', slug: 'bloquete-sextavado', image: '/assets/bloquete-sextavado.webp' },
  { name: 'Bloquete Unistein', slug: 'bloquete-unistein', image: '/assets/bloquete-unistein.webp' },
  { name: 'Bloquete Concregrama', slug: 'bloquete-congregrama', image: '/assets/bloquete-concregrama.webp' },
  { name: 'Laje Treliçada', slug: 'laje-trelicada', image: '/assets/laje-trelicada.webp' },
  { name: 'Laje Convencional', slug: 'laje-convencional', image: '/assets/laje-convencional.webp' },
  { name: 'Mourão Curvado ou Reto', slug: 'mourao-curvado-ou-reto', image: '/assets/mourao.webp' },
  { name: 'Bloco de Concreto com Fundo (Vedação)', slug: 'blocos-de-concreto', image: '/assets/blocos-concreto.webp' },
].map((product) => ({ ...product, ...productContent[product.slug] }))

// Preserve the home page order; apply this sequence only to the catalog.
const catalogSlugs = [
  'laje-trelicada',
  'painel-trelicado',
  'cortina-trelicada',
  'bloco-de-concreto-s-fundo',
  'blocos-de-concreto',
  'canaleta-de-concreto',
  'paver',
  'mourao-curvado-ou-reto',
  'bloquete-sextavado',
  'bloquete-unistein',
  'bloquete-congregrama',
  'canaleta-de-concreto-em-j',
  'pingadeira-simples',
  'meio-fio',
  'elemeto-vazado-um-furo',
  'laje-convencional',
]

export const catalogProducts = catalogSlugs.map((slug) => products.find((product) => product.slug === slug))

export const faqs = [
  {
    question: 'Quais produtos a Nova Precil oferece?',
    answer:
      'A Precil fabrica blocos de concreto, canaletas, lajes treliçadas, painel treliçado, cortina treliçada, mourões de concreto para cercamento de áreas, bloquetes para calçamento, meio fio, caixas de passagem, pingadeiras para muro dentre outros. O item blocos de concreto por exemplo a Precil possui mais de 50 configurações. Escolha um deles mas caso não saiba procure um consultor que encontramos a melhor opção para você!',
  },
  {
    question: 'Como posso fazer um pedido na Nova Precil?',
    answer:
      'Fazer um pedido na Nova Precil é simples. Você pode entrar em contato conosco por telefone, e-mail ou visitar nossa sede para discutir suas necessidades específicas e fazer seu pedido. Nosso Whatsapp é o 633217-7000.',
  },
  {
    question: 'A Nova Precil oferece entrega dos produtos?',
    answer:
      'Sim, oferecemos serviço de entrega para garantir que seus produtos de concreto sejam entregues diretamente no local da obra, proporcionando conveniência e economia de tempo para nossos clientes. Nossa entrega é racional e usamos caminhão equipado com munk o que agiliza o descarregamento.',
  },
  {
    question: 'Quais são os benefícios dos produtos pré-moldados de concreto da Nova Precil?',
    answer:
      'Nossos produtos oferecem uma série de benefícios, incluindo durabilidade, resistência, facilidade de instalação e manutenção, além de contribuir para a eficiência e economia de custos em projetos de construção. Respeitamos rigorosamente as normas para que tenhamos o melhor produto do mercado.',
  },
  {
    question: 'A Nova Precil oferece serviços de instalação?',
    answer:
      'Embora não ofereçamos serviços de instalação, fornecemos orientações e suporte técnico para garantir que nossos produtos sejam instalados corretamente. Também podemos recomendar profissionais qualificados em sua região, se necessário.',
  },
  {
    question: 'Quais regiões a Nova Precil atende?',
    answer:
      'A Nova Precil atende a região norte do Brasil, com destaque para os estados do Tocantins, Pará e Maranhão. No entanto, também podemos atender a outras regiões mediante consulta.',
  },
  {
    question: 'Qual o tempo médio para entrega de algum produto?',
    answer:
      'Caso o produto esteja no estoque o tempo médio é de 2 dias, caso o produto não esteja no estoque o prazo médio é de 7 dias, isso tudo depende do produto que irá adquirir.',
  },
]

export const workImages = [
  '/assets/obra-1.jpg',
  '/assets/obra-4.jpg',
  '/assets/obra-2.jpg',
  '/assets/obra-3.jpg',
  '/assets/obra-5.jpg',
  ...Array.from({ length: 9 }, (_, index) => `/assets/galeria-${index + 1}.webp`),
]

export const workVideos = [
  '3sjAlL6ke9I',
  'Pz7ng4fxBSU',
  'eiSlsruNgMw',
  'TOPdQ_JI2Wg',
  '3fb-f8kz_24',
  'MoRbRZjeWE8',
]
