import Link from 'next/link'
 
export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-brand-bg px-6 text-center">
      <h2 className="text-4xl font-poppins font-bold text-brand-purple mb-4">404 - Não Encontrado</h2>
      <p className="text-slate-600 font-montserrat mb-8">Desculpe, não conseguimos encontrar a página que você está procurando.</p>
      <Link
        href="/"
        className="bg-brand-purple text-white px-8 py-3 rounded-full font-bold uppercase tracking-wider hover:bg-brand-purple/90 transition-all font-montserrat"
      >
        Voltar para a Home
      </Link>
    </div>
  )
}
