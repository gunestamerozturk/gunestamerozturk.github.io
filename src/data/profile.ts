import { Github, Linkedin, Mail } from 'lucide-react'
import type { Resume } from '../types'

export const navigation = [
  { id: 'anasayfa', label: 'Anasayfa' },
  { id: 'hakkimda', label: 'Hakkımda' },
  { id: 'yetkinlikler', label: 'Yetkinlikler' },
  { id: 'projeler', label: 'Projeler' },
  { id: 'iletisim', label: 'İletişim' },
] as const

export const profile = {
  name: 'Güneş Tamer Öztürk',
  firstName: 'Güneş Tamer',
  lastName: 'Öztürk',
  role: 'RPA Developer',
  focus: 'DİJİTAL DÖNÜŞÜM & OTOMASYON',
  introduction: 'Robotik süreç otomasyonu, sistem entegrasyonları ve yapay zekâ destekli otomasyon teknolojileri üzerine çalışıyor, iş süreçlerinin dijital dönüşümüne yönelik çözümler geliştiriyorum.',
  about: [
    'Yönetim Bilişim Sistemleri mezunuyum. İş süreçlerinin analiz edilmesi, iyileştirilmesi ve dijital dönüşüm teknolojileriyle otomatikleştirilmesine olan ilgim doğrultusunda Robotik Süreç Otomasyonu (RPA) alanına odaklanıyorum.',
    'Katıldığım eğitim ve bootcamp programlarıyla birlikte otomasyon mimarileri, sistem entegrasyonları, süreç yönetimi ve yapay zekâ destekli otomasyon teknolojileri üzerine çeşitli çalışmalar gerçekleştirdim.',
    'Teknik bilgi birikimimi iş süreçlerine yönelik uygulanabilir çözümlere dönüştürerek RPA alanında kariyerimi geliştirmeyi hedefliyorum.',
  ],
  availableForWork: true,
  availabilityLabel: 'Yeni kariyer fırsatlarına açığım',
  contactIntro: 'RPA, akıllı otomasyon ve dijital dönüşüm alanındaki kariyer fırsatları ve iş birlikleri için benimle iletişime geçebilirsiniz.',
}

export const contacts = [
  { label: 'LinkedIn', subtitle: 'Profesyonel profilim', icon: Linkedin, href: 'https://www.linkedin.com/in/gunestamerozturk', external: true },
  { label: 'GitHub', subtitle: 'Kod ve proje depolarım', icon: Github, href: 'https://github.com/gunestamerozturk', external: true },
  { label: 'E-posta', subtitle: 'gunestamerozturk@gmail.com', icon: Mail, href: 'mailto:gunestamerozturk@gmail.com', external: false },
]

export const resumes: Resume[] = [
  { language: 'tr', label: 'Türkçe CV', filename: 'Gunes-Tamer-Ozturk-CV-TR.pdf', href: '/documents/Gunes-Tamer-Ozturk-CV-TR.pdf' },
  { language: 'en', label: 'İngilizce CV', filename: 'Gunes-Tamer-Ozturk-CV-EN.pdf', href: '/documents/Gunes-Tamer-Ozturk-CV-EN.pdf' },
]
