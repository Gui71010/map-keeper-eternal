import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import pipelineArtwork from '@/assets/portfolio/pipelines.asset.json';
import excelArtwork from '@/assets/portfolio/excel.asset.json';
import { supabase } from '@/integrations/supabase/client';

export interface Analyst {
  id: string;
  name: string;
  role: string;
  area: string;
  photo: string;
  bio: string;
  type?: 'bi' | 'admin' | 'design' | 'manager' | 'assistant' | 'intern';
  age?: string;
  attributions?: string[];
  skills?: string[];
}

export interface Report {
  id: string;
  name: string;
  creatorId: string;
  description: string;
  images: string[];
  metrics: string[];
  link?: string;
  eligibleAreas?: string[];
  tools?: string[];
  demonstration?: boolean;
  highlights?: string[];
  sampleCode?: string;
  sampleCodeFilename?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
}

export interface AreaReportCard {
  id: string;
  area: string;
  count: number;
  icon: string;
}

export interface RqCategory {
  id: string;
  label: string;
  description: string;
  callPath: string;
  responsibleAnalystIds: string[];
}

export interface RqReport {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  linkedReportId?: string;
}

export interface MapCity {
  id: string;
  name: string;
  imageUrl: string;
  description?: string;
  address?: string;
  analystName?: string;
  analystRole?: string;
  analystAge?: string;
  analystPhoto?: string;
  siteUrl?: string;
  siteImageUrl?: string;
}

export interface MapState {
  id: string;
  stateCode: string;
  stateName: string;
  cities: MapCity[];
}

export interface DataJourneyStat {
  id: string;
  value: string;
  label: string;
  icon: 'FileText' | 'Database' | 'Sparkles' | 'LineChart' | 'Users' | 'BarChart3' | 'Layers' | 'Cpu';
}

interface SiteContent {
  areaDescription: string;
  faqDescription: string;
  portfolioDescription: string;
  directoryEmail: string;
  analysts: Analyst[];
  reports: Report[];
  aboutUsTitle: string;
  aboutUsText: string;
  analystIntroText: string;
  orgChartUrl: string;
  orgChartTitle: string;
  areaTitle: string;
  portfolioTitle: string;
  faqTitle: string;
  faqSubtitle: string;
  portfolioSubtitle: string;
  biAnalystsTitle: string;
  adminAnalystsTitle: string;
  designAnalystsTitle: string;
  managerTitle: string;
  filterByAnalystTitle: string;
  ourAnalystsTitle: string;
  mapStates: MapState[];
  projects: Project[];
  areaReportCards: AreaReportCard[];
  rqTitle: string;
  rqDescription: string;
  rqCategories: RqCategory[];
  rqReports: RqReport[];
  rqTravelTitle: string;
  rqTravelDescription: string;
  rqTravelContactName: string;
  rqTravelContactEmail: string;
  rqTravelContactTeams: string;
  rqTravelContactWhatsapp: string;
  dataJourneyStats: DataJourneyStat[];
  gestaoxUrl: string;
  eligibleAreasOptions: string[];
  pythonTag: string;
  pythonTitle: string;
  pythonDescription: string;
  pythonCards: { id: string; title: string; subtitle: string; desc: string; tag: string }[];
  pythonCodeFilename: string;
  pythonCode: string;
  pythonImpactTitle: string;
  pythonImpactItems: { id: string; t: string; d: string }[];
  // Portfolio fields
  profileName: string;
  profileRole: string;
  profileEducation: string;
  profileBio: string;
  profileShortBio: string;
  profilePhoto: string;
  profileAge: string;
  aboutMePhoto: string;
  aboutMeTitle: string;
  aboutMeText: string;
  linkedinUrl: string;
  githubUrl: string;
  whatsappNumber: string;
  contactEmail: string;
  toolsOptions: string[];
  homeStats: { id: string; value: string; label: string }[];
}

interface AdminContextType {
  isAdmin: boolean;
  login: (password: string) => boolean;
  logout: () => void;
  content: SiteContent;
  updateContent: (content: Partial<SiteContent>) => void;
  addAnalyst: (analyst: Analyst) => void;
  updateAnalyst: (id: string, data: Partial<Analyst>) => void;
  removeAnalyst: (id: string) => void;
  addReport: (report: Report) => void;
  updateReport: (id: string, data: Partial<Report>) => void;
  removeReport: (id: string) => void;
  addProject: (project: Project) => void;
  updateProject: (id: string, data: Partial<Project>) => void;
  removeProject: (id: string) => void;
  addAreaReportCard: (card: AreaReportCard) => void;
  updateAreaReportCard: (id: string, data: Partial<AreaReportCard>) => void;
  removeAreaReportCard: (id: string) => void;
  addRqCategory: (cat: RqCategory) => void;
  updateRqCategory: (id: string, data: Partial<RqCategory>) => void;
  removeRqCategory: (id: string) => void;
  addRqReport: (report: RqReport) => void;
  updateRqReport: (id: string, data: Partial<RqReport>) => void;
  removeRqReport: (id: string) => void;
}

export const DEMONSTRATION_REPORTS: Report[] = [
  {"id": "demo-excel-operacional", "name": "Painel Operacional em Excel", "creatorId": "3", "description": "Estudo de relatório operacional com visão de volume, evolução mensal e comparativos por equipe. Dados fictícios para explorar a apresentação dos indicadores.", "images": [excelArtwork.url], "metrics": [], "tools": ["Excel"], "demonstration": true, "highlights": ["Organização da base para análise", "Comparação de períodos e equipes", "Visualização de indicadores em relatório"]},
  {"id": "demo-excel-consolidacao", "name": "Consolidação de Relatórios em Excel", "creatorId": "3", "description": "Estudo de organização de bases e construção de um relatório gerencial em Excel, com dados fictícios e visão consolidada.", "images": [excelArtwork.url], "metrics": [], "tools": ["Excel"], "demonstration": true, "highlights": ["Padronização de colunas", "Validação da base consolidada", "Relatório gerencial para leitura executiva"]},
  {"id": "demo-sql-historico", "name": "Histórico de Indicadores em T-SQL", "creatorId": "3", "description": "Estudo de modelagem de uma base histórica de indicadores com consultas por período e unidade, usando estruturas fictícias.", "images": [pipelineArtwork.url], "metrics": [], "tools": ["T-SQL"], "demonstration": true, "highlights": ["Organização por período e unidade", "Agregação de indicadores", "Consultas para acompanhamento histórico"]},
  {"id": "demo-python-validacao", "name": "Validação Automatizada de Bases", "creatorId": "3", "description": "Estudo de automação para identificar campos ausentes e registros duplicados antes da geração de relatórios. Arquivos e dados fictícios.", "images": [pipelineArtwork.url], "metrics": [], "tools": ["Python"], "demonstration": true, "highlights": ["Verificação de campos obrigatórios", "Identificação de duplicidades", "Separação de registros para revisão"]},

  {
    id: 'demo-sql-funil',
    name: 'Modelagem de Funil Admissional',
    creatorId: '3',
    description: 'Estudo demonstrativo de uma consulta T-SQL para consolidar candidatos por etapa do funil. O exemplo usa CTEs, agregações condicionais e uma estrutura de dados totalmente fictícia.',
    images: [pipelineArtwork.url],
    metrics: [],
    tools: ['T-SQL', 'SQL Server', 'Modelagem de Dados'],
    demonstration: true,
    highlights: ['Organização da consulta em CTEs por etapa', 'Agregações condicionais para comparar indicadores', 'Estrutura preparada para receber parâmetros de período'],
    sampleCodeFilename: 'funil_admissional_demo.sql',
    sampleCode: `-- Estudo demonstrativo com estruturas e dados fictícios
DECLARE @data_inicio date = '2026-01-01';
DECLARE @data_fim date = '2026-12-31';

WITH eventos_validos AS (
    SELECT
        candidato_id,
        etapa,
        data_evento,
        ROW_NUMBER() OVER (
            PARTITION BY candidato_id, etapa
            ORDER BY data_evento DESC
        ) AS sequencia
    FROM demo.eventos_funil
    WHERE data_evento BETWEEN @data_inicio AND @data_fim
),
funil AS (
    SELECT candidato_id, etapa
    FROM eventos_validos
    WHERE sequencia = 1
)
SELECT
    COUNT(DISTINCT candidato_id) AS candidatos,
    COUNT(DISTINCT CASE WHEN etapa = 'Entrevista' THEN candidato_id END) AS entrevistas,
    COUNT(DISTINCT CASE WHEN etapa = 'Aprovado' THEN candidato_id END) AS aprovados,
    COUNT(DISTINCT CASE WHEN etapa = 'Contratado' THEN candidato_id END) AS contratados
FROM funil;`,
  },
  {
    id: 'demo-sql-qualidade',
    name: 'Reconciliação e Qualidade de Dados',
    creatorId: '3',
    description: 'Exemplo demonstrativo de validação em T-SQL para localizar registros duplicados e divergências entre duas bases fictícias antes da atualização de um relatório.',
    images: [pipelineArtwork.url],
    metrics: [],
    tools: ['T-SQL', 'ETL', 'Data Quality'],
    demonstration: true,
    highlights: ['Identificação de duplicidades com funções de janela', 'Comparação entre origem e destino', 'Separação dos registros para revisão antes da carga'],
    sampleCodeFilename: 'qualidade_dados_demo.sql',
    sampleCode: `-- Estudo demonstrativo: nenhuma tabela representa dados reais
WITH origem_deduplicada AS (
    SELECT
        registro_id,
        chave_externa,
        valor,
        data_atualizacao,
        ROW_NUMBER() OVER (
            PARTITION BY chave_externa
            ORDER BY data_atualizacao DESC
        ) AS prioridade
    FROM demo.base_origem
),
divergencias AS (
    SELECT
        o.chave_externa,
        o.valor AS valor_origem,
        d.valor AS valor_destino
    FROM origem_deduplicada o
    LEFT JOIN demo.base_destino d
        ON d.chave_externa = o.chave_externa
    WHERE o.prioridade = 1
      AND (d.chave_externa IS NULL OR o.valor <> d.valor)
)
SELECT *
FROM divergencias
ORDER BY chave_externa;`,
  },
  {
    id: 'demo-python-pandas',
    name: 'Consolidação de Bases com Pandas',
    creatorId: '3',
    description: 'Estudo demonstrativo de automação em Python para combinar arquivos fictícios, padronizar colunas e gerar uma base consolidada para análise.',
    images: [pipelineArtwork.url],
    metrics: [],
    tools: ['Python', 'Pandas', 'Automação'],
    demonstration: true,
    highlights: ['Leitura e concatenação de múltiplos arquivos', 'Padronização de nomes e remoção de duplicidades', 'Geração de uma saída pronta para análise'],
    sampleCodeFilename: 'consolidar_bases_demo.py',
    sampleCode: `from pathlib import Path
import pandas as pd

# Exemplo demonstrativo com arquivos e colunas fictícias
pasta = Path("dados_exemplo")
arquivos = sorted(pasta.glob("*.csv"))

bases = [pd.read_csv(arquivo) for arquivo in arquivos]
consolidado = pd.concat(bases, ignore_index=True)

consolidado.columns = (
    consolidado.columns
    .str.strip()
    .str.lower()
    .str.replace(" ", "_")
)

consolidado = consolidado.drop_duplicates(subset=["registro_id"])
consolidado.to_csv("base_consolidada_exemplo.csv", index=False)`,
  },
  {
    id: 'demo-python-playwright',
    name: 'Coleta Web Estruturada',
    creatorId: '3',
    description: 'Exemplo conceitual de automação com Python e Playwright para ler linhas de uma tabela em uma página fictícia e organizar o resultado em uma estrutura de dados.',
    images: [pipelineArtwork.url],
    metrics: [],
    tools: ['Python', 'Playwright', 'RPA'],
    demonstration: true,
    highlights: ['Navegação automatizada em uma página de exemplo', 'Extração estruturada de linhas e colunas', 'Código conceitual sem conexão com sistemas reais'],
    sampleCodeFilename: 'coleta_web_demo.py',
    sampleCode: `import asyncio
from playwright.async_api import async_playwright

async def coletar_tabela():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page()

        # Endereço reservado apenas para demonstração conceitual
        await page.goto("https://example.com")
        linhas = page.locator("table tbody tr")
        resultado = []

        for indice in range(await linhas.count()):
            colunas = linhas.nth(indice).locator("td")
            resultado.append([
                (await colunas.nth(coluna).inner_text()).strip()
                for coluna in range(await colunas.count())
            ])

        await browser.close()
        return resultado

asyncio.run(coletar_tabela())`,
  },
];

const DEFAULT_CONTENT: SiteContent = {
  areaDescription:
    'Nossa área de Business Intelligence atua dentro da Diretoria de Pessoas, sendo responsável por transformar dados em insights estratégicos para a tomada de decisão. A equipe é composta por analistas especializados em diferentes squads, cada um focado em uma vertical do negócio.',
  faqDescription:
    'Bem-vindo ao FAQ dos Relatórios! Aqui você pode explorar as métricas de cada relatório criado pelo nosso time de dados. Selecione um analista para filtrar os relatórios por responsável e clique em qualquer relatório para ver seus detalhes e métricas.',
  portfolioDescription:
    'Conheça todos os relatórios produzidos pela nossa equipe de Business Intelligence. Selecione um analista para filtrar ou navegue por todo o portfólio.',
  directoryEmail: 'AeCDiretoriadePessoasPeopleAnalytics@aec.com.br',
  aboutUsTitle: 'O que fazemos',
  aboutUsText:
    '• Governança dos dados provenientes das áreas de Treinamento, Recrutamento, BP e DHO.\n\n• Construção, validação e garantia da assertividade dos indicadores de RH.\n\n• Gestão de todos os relatórios (Orbi) da Diretoria de Pessoas:\n  ✓ 28 relatórios ativos;\n  ✓ 3 relatórios em produção;\n  ✓ 9 relatórios a iniciar.\n\n• Análises e diagnósticos dos números de RH para fornecer informações para tomada de decisão da Diretoria.\n\n• Produção de apresentações executivas.\n\n• Produção de relatórios para as áreas.',
  analystIntroText: 'Conheça abaixo os analistas da nossa área e suas respectivas atribuições.',
  orgChartUrl: '',
  orgChartTitle: 'Organograma da Equipe',
  areaTitle: 'Nossa Área',
  portfolioTitle: 'Relatórios Criados',
  faqTitle: 'FAQ dos Relatórios',
  faqSubtitle: 'Métricas e detalhes dos nossos relatórios',
  portfolioSubtitle: 'AeC - People Analytics',
  biAnalystsTitle: 'Analistas de BI',
  adminAnalystsTitle: 'Analistas Administrativos',
  designAnalystsTitle: 'Analista de Design Gráfico',
  managerTitle: 'Gerente da Área',
  filterByAnalystTitle: 'Filtrar por Analista',
  ourAnalystsTitle: 'Nossos Analistas',
  mapStates: [
    { id: '1', stateCode: 'MG', stateName: 'Minas Gerais', cities: [{ id: '1', name: 'Belo Horizonte', imageUrl: 'https://images.unsplash.com/photo-1611605645802-0cb2e8284d49?w=400&h=300&fit=crop' }] },
    { id: '2', stateCode: 'RN', stateName: 'Rio Grande do Norte', cities: [{ id: '2', name: 'Natal', imageUrl: 'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=400&h=300&fit=crop' }] },
    { id: '3', stateCode: 'PB', stateName: 'Paraíba', cities: [{ id: '3', name: 'João Pessoa', imageUrl: 'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=400&h=300&fit=crop' }] },
    { id: '4', stateCode: 'SP', stateName: 'São Paulo', cities: [{ id: '4', name: 'São Paulo', imageUrl: 'https://images.unsplash.com/photo-1543059080-f9b1272213d5?w=400&h=300&fit=crop' }] },
    { id: '5', stateCode: 'BA', stateName: 'Bahia', cities: [{ id: '5', name: 'Salvador', imageUrl: 'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=400&h=300&fit=crop' }] },
  ],
  analysts: [
    { id: '0', name: 'Rogério', role: 'Gerente', area: 'People Analytics', photo: '', bio: 'Gerente da área de People Analytics.', type: 'manager' },
    { id: '1', name: 'Allyson Nunes', role: 'Analista de BI', area: 'Treinamento', photo: '', bio: 'Responsável pelos relatórios de treinamento e desenvolvimento de pessoas.', type: 'bi' },
    { id: '2', name: 'Alessa Kettney', role: 'Analista de BI', area: 'Medicina e Business Partner', photo: '', bio: 'Responsável pelos relatórios de medicina ocupacional e atuação como Business Partner.', type: 'bi' },
    { id: '3', name: 'Guilherme Santiago', role: 'Analista de BI', area: 'Recrutamento e Seleção', photo: '', bio: 'Responsável pelos relatórios de recrutamento, seleção e funil admissional.', type: 'bi' },
    { id: '4', name: 'Matheus Wilson', role: 'Analista de BI', area: 'Corporativo', photo: '', bio: 'Responsável pelos relatórios corporativos e indicadores estratégicos.', type: 'bi' },
    { id: '5', name: 'Laura', role: 'Analista Administrativo', area: 'Administrativo', photo: '', bio: 'Analista administrativo da equipe de People Analytics.', type: 'admin' },
    { id: '6', name: 'Henrique', role: 'Analista Administrativo', area: 'Administrativo', photo: '', bio: 'Analista administrativo da equipe de People Analytics.', type: 'admin' },
    { id: '7', name: 'Junior', role: 'Analista de Design Gráfico', area: 'Design', photo: '', bio: 'Analista de design gráfico da equipe de People Analytics.', type: 'design' },
    { id: '8', name: 'Novo Assistente', role: 'Assistente de Pessoas', area: 'People Analytics', photo: '', bio: 'Assistente de Pessoas da equipe de People Analytics.', type: 'assistant' },
    { id: '9', name: 'Novo Estagiário', role: 'Estagiário', area: 'People Analytics', photo: '', bio: 'Estagiário da equipe de People Analytics.', type: 'intern' },
  ],
  reports: [
    { id: '1', name: 'Gestão Candidato SOU', creatorId: '3', description: 'Funil admissional completo com métricas de inscritos, aprovados e contratados.', images: [], metrics: ['Inscritos Vaga: 10.691', 'Aprovados: 10.428', 'Doc Aprovado: 4.294', 'Assinatura Contrato: 3.566'], link: '', eligibleAreas: [] },
    { id: '2', name: 'Treinamento Corporativo', creatorId: '1', description: 'Acompanhamento de horas de treinamento e eficácia dos programas.', images: [], metrics: ['Horas Totais: 5.200', 'Participantes: 1.340'], link: '', eligibleAreas: [] },
    { id: '3', name: 'Indicadores de Saúde', creatorId: '2', description: 'Relatório de medicina ocupacional com indicadores de saúde dos colaboradores.', images: [], metrics: ['Exames Realizados: 3.800', 'Atestados: 420'], link: '', eligibleAreas: [] },
    { id: '4', name: 'Headcount Corporativo', creatorId: '4', description: 'Análise de headcount e movimentações de pessoal.', images: [], metrics: ['Headcount: 8.500', 'Turnover: 2.3%'], link: '', eligibleAreas: [] },
    ...DEMONSTRATION_REPORTS,
  ],
  projects: [
    { id: '1', title: 'Dashboard de People Analytics', description: 'Painel centralizado com indicadores estratégicos de RH.', imageUrl: '' },
    { id: '2', title: 'Automação de Relatórios', description: 'Sistema automatizado de geração e distribuição de relatórios.', imageUrl: '' },
  ],
  areaReportCards: [
    { id: '1', area: 'Treinamento', count: 5, icon: '📚' },
    { id: '2', area: 'Recrutamento', count: 8, icon: '🎯' },
    { id: '3', area: 'Corporativo', count: 6, icon: '🏢' },
    { id: '4', area: 'Medicina', count: 4, icon: '🏥' },
  ],
  rqTitle: 'Tratativa de Requisições (RQ)',
  rqDescription: 'Os Analistas Administrativos são responsáveis pela gestão e tratativa das requisições financeiras e operacionais da diretoria. Esse processo garante o controle orçamentário, acompanhamento de despesas, solicitações de compra e aprovações, assegurando que todos os recursos sejam alocados de forma eficiente e transparente.',
  rqCategories: [
    { id: '1', label: 'Controle Orçamentário', description: 'Acompanhamento e controle do orçamento da diretoria, garantindo que os gastos estejam dentro do planejado.', callPath: 'ServiceNow > Diretoria de Pessoas > Controle Orçamentário', responsibleAnalystIds: ['5'] },
    { id: '2', label: 'Solicitações de Compra', description: 'Gestão de todas as solicitações de compra de materiais e serviços da diretoria.', callPath: 'ServiceNow > Diretoria de Pessoas > Solicitação de Compra', responsibleAnalystIds: ['5'] },
    { id: '3', label: 'Aprovações Financeiras', description: 'Processo de aprovação de despesas e investimentos conforme alçadas definidas.', callPath: 'ServiceNow > Diretoria de Pessoas > Aprovação Financeira', responsibleAnalystIds: ['6'] },
    { id: '4', label: 'Gestão de Despesas', description: 'Controle e acompanhamento de todas as despesas operacionais da diretoria.', callPath: 'ServiceNow > Diretoria de Pessoas > Gestão de Despesas', responsibleAnalystIds: ['6'] },
  ],
  rqReports: [
    { id: '1', name: 'Relatório de Requisições', description: 'Painel completo com todas as requisições financeiras, status de aprovação e histórico de movimentações.', imageUrl: '' },
    { id: '2', name: 'Dashboard Orçamentário', description: 'Visão consolidada do orçamento da diretoria com comparativo planejado vs realizado.', imageUrl: '' },
  ],
  rqTravelTitle: 'Solicitações de Viagens',
  rqTravelDescription: 'Para solicitações relacionadas a viagens corporativas, entre em contato diretamente com a Ana Laura pelos canais abaixo:',
  rqTravelContactName: 'Ana Laura',
  rqTravelContactEmail: 'ana.laura@aec.com.br',
  rqTravelContactTeams: 'ana.laura@aec.com.br',
  rqTravelContactWhatsapp: '(31) 99999-9999',
  dataJourneyStats: [
    { id: '1', value: '28+', label: 'Relatórios ativos', icon: 'FileText' },
    { id: '2', value: '15M+', label: 'Registros processados', icon: 'Database' },
    { id: '3', value: '100%', label: 'Governança de dados', icon: 'Sparkles' },
    { id: '4', value: '24/7', label: 'Insights disponíveis', icon: 'LineChart' },
  ],
  gestaoxUrl: 'https://gestaox.aec.com.br',
  eligibleAreasOptions: ['Diretoria de RH', 'Talent Aquisition', 'ReS Sites', 'ReS Nic', 'Treinamento', 'Medicina', 'Corporativo', 'Recrutamento', 'Administrativo', 'Business Partner'],
  pythonTag: 'Python · Automação',
  pythonTitle: 'Automações em Python',
  pythonDescription: 'Desenvolvemos scripts e robôs em Python que automatizam tarefas repetitivas e auxiliam diretamente as áreas de Recrutamento & Seleção, Treinamento e demais frentes da Diretoria — entregando mais velocidade, menos erros e tempo livre para o que realmente importa: análise.',
  pythonCards: [
    { id: '1', title: 'ReS', subtitle: 'Recrutamento & Seleção', desc: 'Robôs que processam currículos, atualizam funis admissionais e geram extrações automáticas de candidatos por etapa.', tag: 'Bots' },
    { id: '2', title: 'Treinamento', subtitle: 'Desenvolvimento de Pessoas', desc: 'Scripts que consolidam horas, presenças e eficácia de treinamentos a partir de múltiplas fontes em um único output limpo.', tag: 'ETL' },
    { id: '3', title: 'Relatórios', subtitle: 'Distribuição automática', desc: 'Pipelines agendados que geram, atualizam e disparam relatórios para os squads — sem intervenção manual.', tag: 'Agendado' },
  ],
  pythonCodeFilename: 'automacao_res.py',
  pythonCode: `import pandas as pd
from automations.res import funil_admissional

# Coleta dados de múltiplas fontes
candidatos = funil_admissional.extrair()

# Processa, consolida e valida
df = (candidatos
      .pipe(funil_admissional.limpar)
      .pipe(funil_admissional.consolidar))

# Distribui o relatório automaticamente
funil_admissional.publicar(df, destino="ReS")
print(f"✓ {len(df)} registros processados")`,
  pythonImpactTitle: 'Impacto direto',
  pythonImpactItems: [
    { id: '1', t: 'Horas economizadas', d: 'Tarefas que levavam dias rodam em minutos.' },
    { id: '2', t: 'Zero retrabalho', d: 'Pipelines validados removem erros manuais.' },
    { id: '3', t: 'Escala sob demanda', d: 'Mesmo script atende uma ou todas as unidades.' },
    { id: '4', t: 'Integração transparente', d: 'Resultados entregues prontos para os relatórios e dashboards.' },
  ],
  profileName: 'Guilherme Santiago',
  profileRole: 'Analista de Dados & Automação de Processos',
  profileEducation: 'Graduação em Ciência de Dados · Em andamento',
  profileBio: 'Analista de Dados & Automação de Processos com quase 5 anos de experiência no desenvolvimento de soluções end-to-end para inteligência de negócios e analytics operacional. Especialista na criação de pipelines de dados eficientes utilizando T-SQL avançado, modelagem de dados e dashboards interativos em Power BI com personalização visual em HTML/CSS. Sólida atuação na automação de rotinas e web scraping com Python (Pandas, Selenium, Playwright, Streamlit), focando na otimização de processos, integração de sistemas e suporte à tomada de decisão estratégica.',
  profileShortBio: 'Transformo processos complexos e grandes volumes de dados em dashboards estratégicos e automações eficientes. Apaixonado por resolver problemas de negócio através de código limpo, visualização de dados intuitiva e otimização de rotinas.',
  profilePhoto: '/Guilherme.png',
  profileAge: '24',
  aboutMePhoto: '',
  aboutMeTitle: 'Sobre Mim',
  aboutMeText: 'Sou especialista em transformar dados brutos e processos manuais em inteligência estratégica e rotinas automatizadas. Com forte bagagem em T-SQL, Power BI e Python, atuo desde a engenharia das consultas e modelagem de métricas operacionais até a construção de interfaces e robôs de automação (RPA).\n\nBusco sempre unir eficiência técnica com excelente experiência visual, utilizando desde recursos avançados de DAX até customizações visuais para entregar painéis funcionais e de alto impacto para o negócio.',
  linkedinUrl: 'https://www.linkedin.com/in/guilherme-santiago',
  githubUrl: 'https://github.com/guilhermesantiago',
  whatsappNumber: '5538988690984',
  contactEmail: 'm.guilherme.santiago@aec.com.br',
  toolsOptions: ['Power BI', 'Python', 'T-SQL', 'Streamlit', 'DAX', 'HTML/CSS', 'Excel'],
  homeStats: [
    { id: '1', value: '~5', label: 'Anos de experiência' },
    { id: '2', value: '30+', label: 'Dashboards entregues' },
    { id: '3', value: '20+', label: 'Automações em produção' },
    { id: '4', value: '7', label: 'Ferramentas dominadas' },
  ],
};

const ADMIN_PASSWORD = 'Guisantos88';

const AdminContext = createContext<AdminContextType | null>(null);

export const useAdmin = () => {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error('useAdmin must be used within AdminProvider');
  return ctx;
};

export const AdminProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAdmin, setIsAdmin] = useState(() => sessionStorage.getItem('admin_auth') === 'true');
  const [content, setContentState] = useState<SiteContent>(DEFAULT_CONTENT);
  // 'loading' = still fetching, 'loaded' = successful fetch (safe to save),
  // 'error' = fetch failed — NEVER save while in this state (would overwrite good data).
  const [loadStatus, setLoadStatus] = useState<'loading' | 'loaded' | 'error'>('loading');
  const userEditedRef = useRef(false);
  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Load content from database on mount
  useEffect(() => {
    const loadContent = async () => {
      try {
        const { data, error } = await supabase
          .from('site_content')
          .select('content')
          .eq('id', 'main')
          .maybeSingle();

        if (error) {
          console.error('Error loading content:', error);
          setLoadStatus('error');
          return;
        }

        if (data && data.content && typeof data.content === 'object' && Object.keys(data.content as object).length > 0) {
          const dbContent = data.content as Record<string, unknown>;
          const merged = { ...DEFAULT_CONTENT, ...dbContent } as SiteContent;
          const validOpts = new Set(merged.eligibleAreasOptions || []);
          merged.reports = (merged.reports || []).map(r => ({
            ...r,
            eligibleAreas: (r.eligibleAreas || []).filter(a => validOpts.has(a)),
          }));
          setContentState(merged);
        }
        setLoadStatus('loaded');
      } catch (err) {
        console.error('Error loading content:', err);
        setLoadStatus('error');
      }
    };

    loadContent();
  }, []);

  // Save content to database with debounce
  const saveToDb = useCallback(async (newContent: SiteContent) => {
    if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    saveTimeoutRef.current = setTimeout(async () => {
      try {
        const { error } = await supabase
          .from('site_content')
          .upsert({ id: 'main', content: newContent as any, updated_at: new Date().toISOString() } as any);
        if (error) console.error('Error saving content:', error);
        else console.log('Content saved successfully');
      } catch (err) {
        console.error('Error saving content:', err);
      }
    }, 500);
  }, []);

  // Wrapper: only saves when load succeeded AND the change came from a user action.
  // This prevents overwriting DB with DEFAULT_CONTENT on load errors or first render.
  const setContent: typeof setContentState = useCallback((updater) => {
    setContentState((prev) => {
      const next = typeof updater === 'function' ? (updater as (p: SiteContent) => SiteContent)(prev) : updater;
      if (userEditedRef.current && loadStatus === 'loaded') {
        saveToDb(next);
      }
      return next;
    });
  }, [saveToDb, loadStatus]);

  const markEdited = () => { userEditedRef.current = true; };

  const login = (password: string) => {
    if (password === ADMIN_PASSWORD) {
      setIsAdmin(true);
      sessionStorage.setItem('admin_auth', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAdmin(false);
    sessionStorage.removeItem('admin_auth');
  };

  const updateContent = (partial: Partial<SiteContent>) => { markEdited(); setContent(prev => ({ ...prev, ...partial })); };

  const addAnalyst = (analyst: Analyst) => { markEdited(); setContent(prev => ({ ...prev, analysts: [...prev.analysts, analyst] })); };
  const updateAnalyst = (id: string, data: Partial<Analyst>) => { markEdited();
    setContent(prev => ({ ...prev, analysts: prev.analysts.map((a) => (a.id === id ? { ...a, ...data } : a)) })); };
  const removeAnalyst = (id: string) => { markEdited();
    setContent(prev => ({ ...prev, analysts: prev.analysts.filter((a) => a.id !== id) })); };

  const addReport = (report: Report) => { markEdited(); setContent(prev => ({ ...prev, reports: [...prev.reports, report] })); };
  const updateReport = (id: string, data: Partial<Report>) => { markEdited();
    setContent(prev => ({ ...prev, reports: prev.reports.map((r) => (r.id === id ? { ...r, ...data } : r)) })); };
  const removeReport = (id: string) => { markEdited();
    setContent(prev => ({ ...prev, reports: prev.reports.filter((r) => r.id !== id) })); };

  const addProject = (project: Project) => { markEdited(); setContent(prev => ({ ...prev, projects: [...prev.projects, project] })); };
  const updateProject = (id: string, data: Partial<Project>) => { markEdited();
    setContent(prev => ({ ...prev, projects: prev.projects.map((p) => (p.id === id ? { ...p, ...data } : p)) })); };
  const removeProject = (id: string) => { markEdited();
    setContent(prev => ({ ...prev, projects: prev.projects.filter((p) => p.id !== id) })); };

  const addAreaReportCard = (card: AreaReportCard) => { markEdited(); setContent(prev => ({ ...prev, areaReportCards: [...(prev.areaReportCards || []), card] })); };
  const updateAreaReportCard = (id: string, data: Partial<AreaReportCard>) => { markEdited();
    setContent(prev => ({ ...prev, areaReportCards: (prev.areaReportCards || []).map((c) => (c.id === id ? { ...c, ...data } : c)) })); };
  const removeAreaReportCard = (id: string) => { markEdited();
    setContent(prev => ({ ...prev, areaReportCards: (prev.areaReportCards || []).filter((c) => c.id !== id) })); };

  const addRqCategory = (cat: RqCategory) => { markEdited(); setContent(prev => ({ ...prev, rqCategories: [...(prev.rqCategories || []), cat] })); };
  const updateRqCategory = (id: string, data: Partial<RqCategory>) => { markEdited();
    setContent(prev => ({ ...prev, rqCategories: (prev.rqCategories || []).map((c) => (c.id === id ? { ...c, ...data } : c)) })); };
  const removeRqCategory = (id: string) => { markEdited();
    setContent(prev => ({ ...prev, rqCategories: (prev.rqCategories || []).filter((c) => c.id !== id) })); };

  const addRqReport = (report: RqReport) => { markEdited(); setContent(prev => ({ ...prev, rqReports: [...(prev.rqReports || []), report] })); };
  const updateRqReport = (id: string, data: Partial<RqReport>) => { markEdited();
    setContent(prev => ({ ...prev, rqReports: (prev.rqReports || []).map((r) => (r.id === id ? { ...r, ...data } : r)) })); };
  const removeRqReport = (id: string) => { markEdited();
    setContent(prev => ({ ...prev, rqReports: (prev.rqReports || []).filter((r) => r.id !== id) })); };

  return (
    <AdminContext.Provider
      value={{ isAdmin, login, logout, content, updateContent, addAnalyst, updateAnalyst, removeAnalyst, addReport, updateReport, removeReport, addProject, updateProject, removeProject, addAreaReportCard, updateAreaReportCard, removeAreaReportCard, addRqCategory, updateRqCategory, removeRqCategory, addRqReport, updateRqReport, removeRqReport }}
    >
      {children}
    </AdminContext.Provider>
  );
};
