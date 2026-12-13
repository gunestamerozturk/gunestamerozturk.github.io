import { Bot, BrainCircuit, Database, Network, ShieldCheck, Workflow } from 'lucide-react'
import type { Skill } from '../types'

export const skills: Skill[] = [
  {
    id: '01',
    title: "Süreç Analizi ve İyileştirme",
    description: "İş süreçlerini analiz edebilir, otomasyona uygunluğunu değerlendirebilir ve süreç iyileştirme önerileri sunabilirim.",
    icon: Workflow,
    items: [
      "İş süreçlerinin analizi ve haritalandırılması",
      "Süreç modelleme (BPMN)",
      "Otomasyon uygunluk analizi",
      "İş kurallarının belirlenmesi",
      "Process Design Document (PDD) hazırlama",
    ],
  },
  {
    id: '02',
    title: "Otomasyon Tasarımı ve Mimarisi",
    description: "Otomasyon çözümlerini modüler, ölçeklenebilir ve sürdürülebilir mimari prensiplerle tasarlayabilirim.",
    icon: Network,
    items: [
      "Solution Design Document (SDD) hazırlama",
      "REFramework ve State Machine",
      "Dispatcher–Performer mimarisi",
      "Modüler ve yeniden kullanılabilir workflow tasarımı",
      "Exception Handling ve Retry mekanizmaları",
    ],
  },
  {
    id: '03',
    title: "Robotik Süreç Otomasyonu (RPA) Geliştirme",
    description: "Tekrarlayan iş süreçlerine yönelik uçtan uca robotik süreç otomasyonları geliştirebilirim.",
    icon: Bot,
    items: [
      "UiPath Studio ve Studio Web",
      "Web ve masaüstü otomasyonu",
      "UI Automation ve Selector yönetimi",
      "Excel, PDF ve e-posta otomasyonu",
      "DataTable ve veri işleme aktiviteleri",
    ],
  },
  {
    id: '04',
    title: "Sistem ve Veri Entegrasyonları",
    description: "Farklı uygulamalar, kurumsal sistemler ve veri kaynakları arasında entegrasyonlar oluşturabilirim.",
    icon: Database,
    items: [
      "REST API entegrasyonları",
      "SAP ve ERP sistemleriyle entegrasyon",
      "SQL ve ilişkisel veritabanı işlemleri",
      "JSON, XML ve CSV veri işleme",
      "HTTP Request ve API Response yönetimi",
    ],
  },
  {
    id: '05',
    title: "Akıllı Otomasyon ve Yapay Zekâ",
    description: "Yapay zekâ teknolojilerini otomasyon süreçlerine entegre ederek doküman işleme, veri çıkarımı ve akıllı otomasyon çözümleri geliştirebilirim.",
    icon: BrainCircuit,
    items: [
      "Document Understanding",
      "Intelligent Xtraction & Processing (IXP)",
      "LLM entegrasyonları",
      "Agentic Automation ve Autopilot",
      "OCR ve akıllı veri çıkarımı",
    ],
  },
  {
    id: '06',
    title: "Otomasyon Yönetimi ve Kalite",
    description: "Otomasyon süreçlerinin yayınlanması, yönetilmesi, test edilmesi ve izlenmesine yönelik çalışmalar gerçekleştirebilirim.",
    icon: ShieldCheck,
    items: [
      "UiPath Orchestrator",
      "Queue ve Transaction yönetimi",
      "Asset, Trigger ve Process yönetimi",
      "Logging ve süreç takibi",
      "Test, Debugging ve hata analizi",
    ],
  },
]
