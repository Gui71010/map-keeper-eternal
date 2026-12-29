import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Linkedin, Github, Mail, MessageCircle, Send, CheckCircle2, ArrowUpRight, Terminal } from 'lucide-react';
import { useAdmin } from '@/contexts/AdminContext';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import Reveal from './Reveal';

const ContatoPage = () => {
  const { isAdmin, content, updateContent } = useAdmin();
  const reduce = useReducedMotion();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async () => {
    if (!name.trim() || !message.trim()) return;
    setSending(true);
    try {
      await supabase.from('feedback_site').insert({ tipo: 'contato', matricula: email || 'portfolio', comentario: `${name}: ${message}` });
    } catch (e) {
      console.error(e);
    }
    setSending(false);
    setSent(true);
  };

  const links = [
    { label: 'LinkedIn', detail: 'Conexões & trajetória', icon: Linkedin, href: content.linkedinUrl, field: 'linkedinUrl' as const, tone: 'text-primary' },
    { label: 'GitHub', detail: 'Código & projetos', icon: Github, href: content.githubUrl, field: 'githubUrl' as const, tone: 'text-foreground' },
    { label: 'E-mail', detail: 'Oportunidades & propostas', icon: Mail, href: `mailto:${content.contactEmail}`, field: 'contactEmail' as const, tone: 'text-signal' },
    { label: 'WhatsApp', detail: 'Uma conversa direta', icon: MessageCircle, href: `https://wa.me/${content.whatsappNumber}`, field: 'whatsappNumber' as const, tone: 'text-accent' },
  ];
  return <div className="py-8 md:py-12">
    <Reveal><section className="mb-10 border-b border-border pb-10 md:mb-14"><span className="eyebrow">CONTACT / VAMOS CONECTAR</span><h1 className="mt-5 text-3xl font-semibold tracking-tight md:text-5xl">Boas soluções começam<br /><span className="text-muted-foreground">com uma boa conversa.</span></h1><p className="mt-5 max-w-xl text-sm leading-7 text-muted-foreground">Uma oportunidade, um desafio de dados ou uma troca sobre BI e automação. Escolha um canal ou envie sua mensagem.</p></section></Reveal>
    <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
      <section aria-labelledby="channels-title"><div className="mb-6 flex items-center gap-3"><span className="font-mono text-xs text-primary">01</span><h2 id="channels-title" className="text-lg font-semibold">Canais de contato</h2></div><div className="space-y-3">{links.map((link, i) => <motion.div key={link.label} initial={reduce ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }} className="contact-channel rounded-lg border border-border bg-card p-5"><a href={link.href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4"><span className={`flex size-11 shrink-0 items-center justify-center rounded-md border border-border bg-secondary/40 ${link.tone}`}><link.icon className="size-5" /></span><span className="min-w-0 flex-1"><span className="block text-sm font-semibold">{link.label}</span><span className="mt-1 block text-xs text-muted-foreground">{link.detail}</span></span><ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></a>{isAdmin && <Input aria-label={`Editar ${link.label}`} className="mt-3 text-xs" value={content[link.field]} onChange={e => updateContent({ [link.field]: e.target.value })} />}</motion.div>)}</div><p className="mt-7 border-l border-primary/40 pl-4 text-xs leading-6 text-muted-foreground">Dados, código e inteligência de negócios.<br />Vamos encontrar o próximo desafio.</p></section>
      <motion.section initial={reduce ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }} aria-labelledby="message-title" className="technical-panel overflow-hidden rounded-xl border border-border bg-card">
        <div className="console-bar border-b border-border"><span className="flex items-center gap-2"><Terminal className="size-3.5" />contact.message</span><span className="text-accent">LET’S CONNECT</span></div>
        <div className="p-6 md:p-8">{sent ? <div className="flex min-h-96 flex-col items-center justify-center text-center"><CheckCircle2 className="mb-5 size-12 text-accent" /><h2 id="message-title" className="text-2xl font-semibold">Mensagem enviada!</h2><p className="mt-3 text-sm text-muted-foreground">Obrigado pelo contato.</p><Button variant="outline" className="mt-7" onClick={() => { setSent(false); setName(''); setEmail(''); setMessage(''); }}>Enviar outra mensagem</Button></div> : <><span className="eyebrow">02 / MENSAGEM DIRETA</span><h2 id="message-title" className="mt-3 text-2xl font-semibold">Envie uma mensagem</h2><p className="mb-7 mt-2 text-sm text-muted-foreground">Conte um pouco sobre o que você tem em mente.</p><div className="space-y-5"><div className="grid gap-5 sm:grid-cols-2"><div className="space-y-2"><Label htmlFor="contact-name">Seu nome</Label><Input id="contact-name" value={name} onChange={e => setName(e.target.value)} placeholder="Como posso chamar você?" className="h-11 bg-background/60" /></div><div className="space-y-2"><Label htmlFor="contact-email">Seu e-mail <span className="text-xs text-muted-foreground">(opcional)</span></Label><Input id="contact-email" value={email} onChange={e => setEmail(e.target.value)} placeholder="voce@exemplo.com" type="email" className="h-11 bg-background/60" /></div></div><div className="space-y-2"><Label htmlFor="contact-message">Sua mensagem</Label><Textarea id="contact-message" value={message} onChange={e => setMessage(e.target.value)} placeholder="Uma oportunidade, um projeto ou uma ideia..." rows={6} className="resize-y bg-background/60 leading-6" /></div><div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5"><span className="font-mono text-[10px] text-muted-foreground">GUILHERME SANTIAGO / DATA & BI</span><Button onClick={handleSubmit} disabled={sending || !name.trim() || !message.trim()} className="h-11 w-full px-5 sm:w-auto">{sending ? 'Enviando...' : 'Enviar mensagem'}<Send className="size-4" /></Button></div></div></>}</div>
      </motion.section>
    </div>
  </div>;
};
export default ContatoPage;
