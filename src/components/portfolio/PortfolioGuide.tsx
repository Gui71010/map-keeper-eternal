import { ArrowUpRight, BarChart3, Database, Workflow, BrainCircuit } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Reveal from './Reveal';

export default function PortfolioGuide({ onNavigate }: { onNavigate: (tab: string) => void }) {
  return <>
    <Reveal><section aria-labelledby="guide-title" className="mb-12 rounded-xl border border-border bg-card/40 p-6 md:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4"><div><span className="eyebrow">GUIA / EXPLORE O PORTFÓLIO</span><h2 id="guide-title" className="mt-3 text-xl font-semibold">Conheça meu trabalho por diferentes caminhos.</h2></div><span className="font-mono text-[10px] text-muted-foreground">EXPERIÊNCIA → SOLUÇÕES → CONVERSA</span></div>
      <div className="mt-6 grid gap-3 md:grid-cols-3">{[
        { tab: 'projetos', title: 'Ver projetos e relatórios', description: 'Explore imagens, ferramentas e detalhes de cada projeto.' },
        { tab: 'automacoes', title: 'Explorar automações', description: 'Conheça fluxos em Python e a abordagem técnica das rotinas.' },
        { tab: 'contato', title: 'Conversar sobre um desafio', description: 'Encontre os canais de contato e envie sua mensagem.' },
      ].map((item, i) => <Reveal key={item.tab} delay={i * 0.05} className="h-full"><Button variant="ghost" onClick={() => onNavigate(item.tab)} className="explore-card group h-full w-full items-start justify-start whitespace-normal rounded-lg border border-border bg-background/50 p-5 text-left"><span className="mr-3 mt-0.5 font-mono text-[10px] text-primary">0{i + 1}</span><span className="min-w-0 flex-1"><span className="block text-sm font-semibold">{item.title}</span><span className="mt-2 block text-xs font-normal leading-6 text-muted-foreground">{item.description}</span></span><ArrowUpRight className="ml-2 mt-0.5 size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" /></Button></Reveal>)}</div>
    </section></Reveal>
    <Reveal delay={0.08}><section aria-labelledby="competencies-title" className="mb-12 py-4">
      <div className="mb-7 grid gap-4 lg:grid-cols-2"><div><span className="eyebrow">COMPETÊNCIAS / VISÃO INTEGRADA</span><h2 id="competencies-title" className="mt-3 text-2xl font-semibold">Ferramentas conectadas ao negócio.</h2></div><p className="text-sm leading-7 text-muted-foreground lg:self-end">Minha atuação reúne dados, análise e automação. Cada ferramenta entra conforme o desafio, sem perder de vista a clareza da informação e a decisão que ela precisa apoiar.</p></div>
      <div className="grid gap-4 sm:grid-cols-2">{[
        { icon: Database, title: 'Estruturar os dados', tools: 'T-SQL · Modelagem · Pipelines', text: 'Organizar consultas e modelos para dar consistência às análises.' },
        { icon: BarChart3, title: 'Dar clareza às análises', tools: 'Power BI · Excel · DAX', text: 'Transformar informações em dashboards e relatórios de negócio.' },
        { icon: Workflow, title: 'Simplificar as rotinas', tools: 'Python · Pandas · RPA', text: 'Conectar etapas e automatizar processos manuais.' },
        { icon: BrainCircuit, title: 'Aplicar inteligência com critério', tools: 'IA · Contexto · Revisão humana', text: 'Usar IA estrategicamente como apoio ao raciocínio e à construção de soluções.' },
      ].map((item, i) => <Reveal key={item.title} delay={i * 0.06} className="h-full"><article className="technical-panel h-full rounded-lg border border-border bg-card p-6"><div className="flex items-center gap-3"><item.icon className="size-5 text-primary" /><h3 className="text-base font-semibold">{item.title}</h3></div><p className="mt-4 font-mono text-[10px] text-accent">{item.tools}</p><p className="mt-3 text-sm leading-7 text-muted-foreground">{item.text}</p></article></Reveal>)}</div>
    </section></Reveal>
  </>;
}