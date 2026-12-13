import {
  Bot, BrainCircuit, Camera, CheckCircle2, Clock, Database, Download,
  FileText, Inbox, ListOrdered, Mail, Monitor, Paperclip, ScanText, Search,
  Upload, Workflow,
} from 'lucide-react'
import type { Project } from '../types'

export const projects: Project[] = [
  {
    id: 'generate-yearly-report',
    name: 'Generate Yearly Report',
    problem: 'Aylık raporların tek bir yıllık dosyada birleştirilmesi ve sisteme geri yüklenmesi.',
    description: 'ACME System 1 üzerinde aylık raporların işlenerek yıllık raporların oluşturulmasını ve sisteme yüklenmesini sağlayan, Dispatcher–Performer mimarisine dayalı uçtan uca otomasyon projesi.',
    method: 'REFramework ile Dispatcher–Performer',
    technologies: ['UiPath', 'REFramework', 'Dispatcher–Performer', 'Orchestrator', 'Queues'],
    steps: [
      { label: 'ACME System 1', icon: Monitor },
      { label: 'Dispatcher', icon: Workflow },
      { label: 'Orchestrator Queue', icon: ListOrdered },
      { label: 'Performer', icon: Bot },
      { label: 'Aylık raporları indir', icon: Download },
      { label: 'Yıllık raporu oluştur ve yükle', icon: Upload },
    ],
    accentStep: 2,
    repositories: [
      { label: 'Dispatcher', href: 'https://github.com/gunestamerozturk/UiPathAcademy_GenerateYearlyReport_Dispatcher' },
      { label: 'Performer', href: 'https://github.com/gunestamerozturk/UiPathAcademy_GenerateYearlyReport_Performer' },
    ],
  },
  {
    id: 'uipath-jobfinder',
    name: 'AI Destekli Kariyer Danışmanı',
    problem: 'Adaya uygun iş ilanlarının tek tek incelenmesi ve seçilmesi.',
    description: 'Kariyer.net’teki güncel ilanları adayın özgeçmişiyle karşılaştıran, seçilen ilanları ayrıntılı olarak puanlayan ve uygun ilanları e-postayla raporlayan UiPath otomasyonu.',
    method: 'REFramework ile kuyruk tabanlı Dispatcher–Performer ve yapay zekâ destekli puanlama',
    technologies: ['UiPath', 'REFramework', 'Queues', 'OpenAI', 'Web Automation'],
    steps: [
      { label: 'CV özeti çıkar', icon: FileText },
      { label: 'İlanları tara ve filtrele', icon: Search },
      { label: 'Orchestrator Queue', icon: ListOrdered },
      { label: 'AI ile uyumu puanla', icon: BrainCircuit },
      { label: 'E-posta raporu gönder', icon: Mail },
    ],
    accentStep: 3,
    repositories: [
      { label: 'GitHub’da İncele', href: 'https://github.com/gunestamerozturk/UiPath-JobFinder' },
    ],
  },
  {
    id: 'sap-mail-z-tablo',
    name: 'E-Mail ve SAP Veri Girişi Otomasyonu',
    problem: 'E-postayla gelen verilerin SAP kayıtlarına aktarılması ve işlem durumlarının izlenmesi.',
    description: 'E-posta üzerinden alınan verilerin talep durumuna göre işlenerek SAP sistemine aktarılmasını ve işlem durumlarının güncellenmesini sağlayan otomasyon projesi.',
    method: 'E-posta tetiklemeli iş akışı ve SAP UI Automation',
    technologies: ['UiPath', 'SAP', 'ERP entegrasyonu', 'E-posta otomasyonu', 'Veri işleme'],
    steps: [
      { label: 'E-posta tetikleme', icon: Mail },
      { label: 'Ek dosyayı al', icon: Paperclip },
      { label: 'Veriyi işle', icon: Inbox },
      { label: 'SAP’ye aktar', icon: Database },
      { label: 'Durumu güncelle', icon: CheckCircle2 },
    ],
    accentStep: 3,
    repositories: [
      { label: 'GitHub’da İncele', href: 'https://github.com/gunestamerozturk/UiPath-SAP-Teknik_Servis_Senaryosu' },
    ],
  },
  {
    id: 'uipath-otopark-otomasyonu',
    name: 'UiPath Otopark Otomasyonu',
    problem: 'Araç giriş ve çıkış kayıtlarının tutulması, ücretin park süresine göre hesaplanması.',
    description: 'Araç fotoğrafındaki plakayı OCR ile okuyan, SQL’de giriş kaydı oluşturan ve çıkışta park süresiyle ücreti hesaplayıp gösteren UiPath otomasyonu.',
    method: 'Giriş ve çıkış için ayrı iş akışları, plaka eşleştirme ve SQL ile kayıt kontrolü',
    technologies: ['UiPath', 'Tesseract OCR', 'SQL Server', 'UI Automation'],
    steps: [
      { label: 'Fotoğrafı al, işlem seç', icon: Camera },
      { label: 'OCR ile plakayı oku', icon: ScanText },
      { label: 'SQL’de kaydı kontrol et', icon: Database },
      { label: 'Giriş kaydı veya süre ve ücret hesabı', icon: Clock },
    ],
    accentStep: 1,
    repositories: [
      { label: 'GitHub’da İncele', href: 'https://github.com/gunestamerozturk/UiPath-Otopark_Otomasyonu' },
    ],
  },
]
