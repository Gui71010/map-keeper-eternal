import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Bot, Database, FileCode2, GitBranch, Layers3, Terminal, Workflow, Zap } from 'lucide-react';
import { useAdmin } from '@/contexts/AdminContext';
import { Button } from '@/components/ui/button';
import CodeBlock from './CodeBlock';

const stages = [
  { icon: Database, title: 'Entrada', detail: 'Bases & fontes de dados', tone: 'text-primary' },
  { icon: Workflow, title: 'Processamento', detail: 'Python & regras de negócio', tone: 'text-accent' },
  { icon: Layers3, title: 'Entrega', detail: 'Dados prontos para análise', tone: 'text-signal' },
];
const cardIcons = [Database, Bot, Workflow];

export default function AutomacoesPage() {
  const { isAdmin, content, updateContent } = useAdmin();
  const reduce = useReducedMotion();
  const reveal = (delay = 0) => ({
    initial: reduce ? false as const : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.12 },
    transition: { duration: 0.65, delay, ease: 'easeOut' as const },
  });

  return <div className="pb-14 md:pb-20">
    <section className="overview-hero border-b border-border pb-10 pt-8 md:pb-14 md:pt-12">
      <div className="mb-9 flex items-center justify-between gap-4 font-mono text-[10px] text-muted-foreground">
        <span className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-accent" />AUTOMATION / ENGINEERING</span>
        <span className="hidden sm:block">MENOS ROTINA. MAIS INTELIGÊNCIA.</span>
      </div>
      <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] xl:gap-16">
        <motion.div {...reveal()} className="min-w-0">
          <div className="mb-5 flex items-center gap-2 font-mono text-xs text-accent"><Bot className="size-4" />{isAdmin ? <input aria-label="Etiqueta de automações" className="admin-inline" value={content.pythonTag} onChange={e => updateContent({ pythonTag: e.target.value })} /> : content.pythonTag}</div>
          <h1 className="hero-heading max-w-xl font-semibold">{isAdmin ? <input aria-label="Título de automações" className="admin-inline" value={content.pythonTitle} onChange={e => updateContent({ pythonTitle: e.target.value })} /> : content.pythonTitle}<span className="text-primary">.</span></h1>
          <div className="mt-6 max-w-xl text-sm leading-7 text-muted-foreground md:text-base">{isAdmin ? <textarea aria-label="Descrição de automações" className="admin-inline min-h-[140px] resize-y" value={content.pythonDescription} onChange={e => updateContent({ pythonDescription: e.target.value })} /> : content.pythonDescription}</div>
          <div className="mt-6 flex flex-wrap gap-2">{['Python', 'Pandas', 'Selenium', 'Playwright', 'RPA'].map(tool => <span key={tool} className="tech-badge px-3 py-1.5">{tool}</span>)}</div>
          <Button asChild variant="outline" className="mt-8 h-11 gap-3"><a href="#automation-code">Explorar o código <ArrowDown className="size-4" /></a></Button>
        </motion.div>
        <motion.div {...reveal(0.1)} className="architecture-console technical-panel min-w-0">
          <div className="console-bar"><span className="flex items-center gap-2"><Terminal className="size-3.5" />automation.pipeline</span><span className="text-accent">FLUXO CONCEITUAL</span></div>
          <div className="console-grid p-5 md:p-7">
            <div className="mb-6 flex items-center justify-between font-mono text-[10px] text-muted-foreground"><span>DA FONTE À ENTREGA</span><GitBranch className="size-4" /></div>
            {stages.map((stage, index) => <div key={stage.title}>
              <div className="automation-node flex items-center gap-4 rounded-md border border-border bg-background/95 p-4">
                <div className={`flex size-11 shrink-0 items-center justify-center rounded-md border border-border bg-secondary/40 ${stage.tone}`}><stage.icon className="size-5" /></div>
                <div className="min-w-0 flex-1"><h2 className="text-sm font-semibold">{stage.title}</h2><p className="mt-1 font-mono text-[10px] leading-5 text-muted-foreground">{stage.detail}</p></div>
                <span className="font-mono text-xs text-muted-foreground/60">0{index + 1}</span>
              </div>
              {index < stages.length - 1 && <div aria-hidden="true" className="flow-connector ml-9 h-7 w-px bg-border" />}
            </div>)}
            <div className="mt-6 border-t border-border pt-4 font-mono text-[10px] leading-6"><span className="text-muted-foreground">$ </span><span className="text-code">transformar tarefas em processos</span><span aria-hidden="true" className="terminal-cursor ml-1 inline-block h-3 w-1.5 translate-y-0.5 bg-accent" /></div>
          </div>
          <div className="console-bar border-t border-border"><span>COLETAR → TRATAR → ENTREGAR</span><Workflow className="size-3.5 text-primary" /></div>
        </motion.div>
      </div>
    </section>

    <section aria-labelledby="automation-solutions" className="py-10 md:py-14">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><span className="eyebrow">01 / APLICAÇÕES</span><h2 id="automation-solutions" className="mt-3 text-2xl font-semibold">Automação aplicada ao negócio<span className="text-primary">.</span></h2></div><span className="font-mono text-[10px] text-muted-foreground">PROCESSOS / DADOS / INTEGRAÇÕES</span></div>
      <div className="grid gap-4 md:grid-cols-3">{content.pythonCards.map((card, index) => {
        const Icon = cardIcons[index % cardIcons.length];
        const edit = (patch: Partial<typeof card>) => updateContent({ pythonCards: content.pythonCards.map(c => c.id === card.id ? { ...c, ...patch } : c) });
        return <motion.article key={card.id} {...reveal(index * 0.06)} whileHover={reduce ? undefined : { y: -4, transition: { duration: 0.25, delay: 0 } }} className="automation-card technical-panel group flex min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-card p-6 md:p-7">
          <div className="mb-7 flex items-center justify-between"><div className="automation-icon flex size-11 items-center justify-center rounded-md border border-primary/20 bg-primary/5 text-primary"><Icon className="size-5" /></div><span className="font-mono text-xs text-muted-foreground/50">0{index + 1}</span></div>
          <div className="mb-3 font-mono text-[10px] uppercase tracking-wider text-accent">{isAdmin ? <input aria-label={`Etiqueta da automação ${index + 1}`} className="admin-inline" value={card.tag} onChange={e => edit({ tag: e.target.value })} /> : card.tag}</div>
          <h3 className="text-lg font-semibold">{isAdmin ? <input aria-label={`Título da automação ${index + 1}`} className="admin-inline" value={card.title} onChange={e => edit({ title: e.target.value })} /> : card.title}</h3>
          <p className="mt-2 text-xs text-primary">{isAdmin ? <input aria-label={`Subtítulo da automação ${index + 1}`} className="admin-inline" value={card.subtitle} onChange={e => edit({ subtitle: e.target.value })} /> : card.subtitle}</p>
          <div className="mt-4 flex-1 text-sm leading-7 text-muted-foreground">{isAdmin ? <textarea aria-label={`Descrição da automação ${index + 1}`} className="admin-inline min-h-[110px] resize-y" value={card.desc} onChange={e => edit({ desc: e.target.value })} /> : card.desc}</div>
          <div aria-hidden="true" className="mt-6 flex items-center justify-between border-t border-border pt-4 font-mono text-[10px] text-muted-foreground"><span>PYTHON / AUTOMATION</span><ArrowUpRight className="automation-arrow size-4 text-accent" /></div>
        </motion.article>;
      })}</div>
    </section>

    <section id="automation-code" aria-labelledby="automation-code-title" className="scroll-mt-24 border-t border-border pt-10 md:pt-14">
      <div className="mb-7"><span className="eyebrow">02 / POR DENTRO DA SOLUÇÃO</span><h2 id="automation-code-title" className="mt-3 text-2xl font-semibold">Código, processo e resultado<span className="text-primary">.</span></h2></div>
      <div className="grid items-start gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <motion.div {...reveal()} className="min-w-0">
          {isAdmin ? <div className="code-window"><div className="flex items-center gap-2 border-b border-border p-4"><FileCode2 className="size-4 shrink-0 text-primary" /><input aria-label="Nome do arquivo Python" className="admin-inline font-mono text-xs" value={content.pythonCodeFilename} onChange={e => updateContent({ pythonCodeFilename: e.target.value })} /></div><textarea aria-label="Código Python" className="min-h-[380px] w-full resize-y bg-background p-5 font-mono text-xs leading-7 text-code outline-none focus-visible:ring-1 focus-visible:ring-primary" value={content.pythonCode} onChange={e => updateContent({ pythonCode: e.target.value })} /></div> : <CodeBlock code={content.pythonCode} filename={content.pythonCodeFilename} />}
          <p className="mt-3 font-mono text-[10px] leading-5 text-muted-foreground">VISUALIZAÇÃO DO CÓDIGO / NÃO EXECUTA NO NAVEGADOR</p>
        </motion.div>
        <motion.div {...reveal(0.08)} className="technical-panel overflow-hidden rounded-lg border border-border bg-card">
          <div className="border-b border-border p-6"><span className="eyebrow">VALOR PARA O NEGÓCIO</span><h3 className="mt-3 flex items-center gap-3 text-xl font-semibold"><Zap className="size-5 shrink-0 text-accent" />{isAdmin ? <input aria-label="Título do impacto" className="admin-inline" value={content.pythonImpactTitle} onChange={e => updateContent({ pythonImpactTitle: e.target.value })} /> : content.pythonImpactTitle}</h3></div>
          <div className="divide-y divide-border">{content.pythonImpactItems.map((item, index) => {
            const edit = (patch: Partial<typeof item>) => updateContent({ pythonImpactItems: content.pythonImpactItems.map(x => x.id === item.id ? { ...x, ...patch } : x) });
            return <div key={item.id} className="automation-impact flex gap-4 p-6"><span className="pt-1 font-mono text-xs text-accent">0{index + 1}</span><div className="min-w-0 flex-1"><h4 className="text-sm font-semibold">{isAdmin ? <input aria-label={`Título do impacto ${index + 1}`} className="admin-inline" value={item.t} onChange={e => edit({ t: e.target.value })} /> : item.t}</h4><p className="mt-2 text-xs leading-6 text-muted-foreground">{isAdmin ? <input aria-label={`Descrição do impacto ${index + 1}`} className="admin-inline" value={item.d} onChange={e => edit({ d: e.target.value })} /> : item.d}</p></div></div>;
          })}</div>
        </motion.div>
      </div>
    </section>
  </div>;
}
