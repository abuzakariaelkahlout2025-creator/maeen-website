
import { useEffect, useState } from 'react'
import './App.css'
import Login from './Login'
import { supabase } from './supabase'

// بيانات التواصل الرسمية
const CONTACT_INFO = {
  whatsapp1: {
    display: '+970 567 649 869',
    link: 'https://wa.me/970567649869',
  },
  whatsapp2: {
    display: '+970 595 432 466',
    link: 'https://wa.me/970595432466',
  },
  telegram: {
    display: '@MAEEN27',
    link: 'https://t.me/MAEEN27',
  },
  phone: {
    display: 'يُضاف لاحقاً',
    tel: '',
  },
  email: {
    display: 'maeenagheth2027@gmail.com',
    mailto: 'mailto:maeenagheth2027@gmail.com',
  },
  facebook: {
    display: 'صفحة فيسبوك الرسمية',
    link: 'https://www.facebook.com/share/1BTHZUiwWF/',
  },
  instagram: {
    display: 'حساب إنستغرام الرسمي',
    link: 'https://www.instagram.com/maeen.n2027?avpt=MjB3bnM2YjExeTk1',
  },
  location: {
    display: 'قطاع غزة - فلسطين',
  },
}

// أيقونات التواصل
const ContactIcons = {
  whatsapp: (
    <svg viewBox="0 0 24 24" width="25" height="25" fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20zm4.4-6c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1-.2.2-.6.8-.8.9-.1.2-.3.2-.5.1-.2-.1-1-.4-1.9-1.2-.7-.6-1.2-1.4-1.3-1.6-.1-.2 0-.3.1-.5l.4-.4c.1-.1.2-.2.2-.4.1-.2 0-.3 0-.4l-.7-1.7c-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2.9 2.4c.1.2 1.6 2.5 3.9 3.5 1.5.7 2.1.7 2.9.6.5-.1 1.4-.6 1.6-1.1.2-.5.2-1 .1-1.1 0-.1-.2-.2-.4-.3z"/>
    </svg>
  ),
  telegram: (
    <svg viewBox="0 0 24 24" width="25" height="25" fill="currentColor">
      <path d="M21.9 4.2 18.6 20c-.2 1.1-.9 1.4-1.8.9l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.1 9.3-8.4c.4-.4-.1-.6-.6-.2L6 13.6l-4.9-1.5c-1.1-.3-1.1-1 .2-1.5L20.4 3.2c.9-.3 1.7.2 1.5 1z"/>
    </svg>
  ),
  phone: (
    <svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7 12.8 12.8 0 0 0 .7 2.8 2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5 12.8 12.8 0 0 0 2.8.7 2 2 0 0 1 1.7 2.1z"/>
    </svg>
  ),
  email: (
    <svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2"/>
      <path d="m22 7-9 6a2 2 0 0 1-2 0L2 7"/>
    </svg>
  ),
  facebook: (
    <svg viewBox="0 0 24 24" width="25" height="25" fill="currentColor">
      <path d="M13.5 22v-8h3l.5-4h-3.5V7.5c0-1.2.4-2 2-2h2V2a25 25 0 0 0-2.8-.1c-2.8 0-4.7 1.7-4.7 4.9V10H7v4h3v8z"/>
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none"/>
    </svg>
  ),
  location: (
    <svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  ),
}

function ContactCard({ icon, title, value, href, external = false }) {
  const content = (
    <>
      <span className="contact-icon">{icon}</span>
      <span className="contact-details">
        <strong>{title}</strong>
        <span dir="auto">{value}</span>
      </span>
    </>
  )

  if (!href) {
    return <div className="contact-card contact-card--static">{content}</div>
  }

  return (
    <a
      className="contact-card"
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
    >
      {content}
    </a>
  )
}

// أدوات عرض المرفقات
function getDrivePreviewUrl(rawUrl) {
  try {
    const url = new URL(rawUrl)
    const isDrive = url.hostname.includes('drive.google.com')
    const isDocs = url.hostname.includes('docs.google.com')
    if (!isDrive && !isDocs) return null

    let fileId = url.searchParams.get('id')
    const pathMatch = url.pathname.match(/\/d\/([^/]+)/)
    if (!fileId && pathMatch) fileId = pathMatch[1]
    if (!fileId) return null

    if (isDocs) {
      const docType = url.pathname.split('/').filter(Boolean)[0]
      if (['document', 'spreadsheets', 'presentation', 'drawings'].includes(docType)) {
        return `https://docs.google.com/${docType}/d/${fileId}/preview`
      }
    }

    return `https://drive.google.com/file/d/${fileId}/preview`
  } catch {
    return null
  }
}

function getAttachmentType(rawUrl) {
  const cleanUrl = String(rawUrl || '').split('?')[0].split('#')[0].toLowerCase()
  if (/\.(jpg|jpeg|png|gif|webp|bmp|svg)$/.test(cleanUrl)) return 'image'
  if (/\.(mp4|webm|ogg|mov|m4v)$/.test(cleanUrl)) return 'video'
  if (/\.(mp3|wav|m4a|aac|flac)$/.test(cleanUrl)) return 'audio'
  if (/\.pdf$/.test(cleanUrl)) return 'pdf'
  return 'file'
}

function getInitiativeAttachments(initiative) {
  const saved = Array.isArray(initiative.attachments) ? initiative.attachments : []
  const items = saved
    .map((item) => typeof item === 'string' ? { url: item } : item)
    .filter((item) => item && item.url)
  if (initiative.image_url && !items.some((item) => item.url === initiative.image_url)) {
    items.unshift({ url: initiative.image_url, name: 'صورة المبادرة' })
  }
  return items
}

function MediaAttachment({ attachment, title }) {
  const url = attachment.url
  const drivePreview = getDrivePreviewUrl(url)
  const type = drivePreview ? 'drive' : getAttachmentType(url)
  const name = attachment.name || title || 'المرفق'

  if (type === 'image') {
    return (
      <a href={url} target="_blank" rel="noopener noreferrer" className="initiative-media-link">
        <img src={url} alt={name} className="published-initiative-image" style={{ width: '100%', height: 'auto', objectFit: 'cover', borderRadius: '12px' }} loading="lazy" />
      </a>
    )
  }

  if (type === 'video') {
    return (
      <video className="initiative-video" style={{ width: '100%', maxHeight: '360px', borderRadius: '12px', background: '#000' }} controls preload="metadata">
        <source src={url} />
        متصفحك لا يدعم تشغيل الفيديو.
      </video>
    )
  }

  if (type === 'audio') {
    return <audio className="initiative-audio" style={{ width: '100%' }} controls preload="metadata"><source src={url} />متصفحك لا يدعم تشغيل الصوت.</audio>
  }

  if (type === 'pdf') {
    return (
      <div className="initiative-document" style={{ width: '100%' }}>
        <iframe src={url} title={name} loading="lazy" style={{ width: '100%', minHeight: '320px', border: 0, borderRadius: '12px' }} />
        <a href={url} target="_blank" rel="noopener noreferrer">فتح ملف PDF</a>
      </div>
    )
  }

  if (type === 'drive') {
    return (
      <div className="initiative-document initiative-drive-preview" style={{ width: '100%' }}>
        <iframe
          style={{ width: '100%', minHeight: '320px', border: 0, borderRadius: '12px' }}
          src={drivePreview}
          title={name}
          loading="lazy"
          allow="autoplay"
          allowFullScreen
        />
        <a href={url} target="_blank" rel="noopener noreferrer">فتح المرفق في Google Drive</a>
      </div>
    )
  }

  return (
    <a className="initiative-file-link" style={{ display: 'block', padding: '12px', margin: '8px 0', borderRadius: '10px', background: '#f3f4f6', color: '#166534', textDecoration: 'none' }} href={url} target="_blank" rel="noopener noreferrer">
      📎 {name} — فتح أو تنزيل الملف
    </a>
  )
}

// الموقع العام
function PublicWebsite() {
  const [initiatives, setInitiatives] = useState([])
  const [initiativesLoading, setInitiativesLoading] = useState(true)
    useEffect(() => {
    let active = true

    async function loadPublishedInitiatives() {
      const { data, error } = await supabase
        .from('initiatives')
        .select('id, title, description, image_url, attachments')
        .eq('status', 'published')
        .order('created_at', { ascending: false })

      if (!active) return

      if (error) {
        console.error('Initiatives loading error:', error)
      } else {
        setInitiatives(data || [])
      }

      setInitiativesLoading(false)
    }

    loadPublishedInitiatives()

    return () => {
      active = false
    }
  }, [])
  return (
    <div dir="rtl" className="website">
      <header className="navbar">
        <a href="#" className="brand">
          <img src="/maeen-logo.png" alt="شعار جمعية معين" className="site-logo" />
          <span>
            <strong>مَعين</strong>
            <small>أغث غزة</small>
          </span>
        </a>

        <nav>
          <a href="#home">الرئيسية</a>
          <a href="#about">عن الجمعية</a>
          <a href="#initiatives">مبادراتنا</a>
          <a href="#contact">تواصل معنا</a>
        </nav>

        <div className="navbar-actions">
  <a className="admin-btn" href="/admin">
    لوحة الإدارة
  </a>

  <a className="donate-btn" href="#contact">
    ساهم بالخير
  </a>
</div>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-content">
            <span className="eyebrow">جمعية مَعين الإغاثية</span>
            <h1>معًا نصنع الأمل<br />ونمدّ يد العون لغزة</h1>
            <p>
              نعمل على إيصال المساعدات الإنسانية إلى مستحقيها،
              ونؤمن أن العطاء الصادق قادر على صناعة الفرق.
            </p>
            <div className="hero-actions">
              <a href="#initiatives" className="primary-btn">اكتشف مبادراتنا</a>
              <a href="#about" className="secondary-btn">تعرف علينا</a>
            </div>
          </div>

          <div className="hero-art">
            <div className="art-circle">
              <span>مَعين</span>
              <strong>خير الناس<br />أنفعهم للناس</strong>
              <div className="art-heart">♡</div>
            </div>
          </div>
        </section>

        <section className="about-section" id="about">
          <span className="eyebrow">من نحن</span>
          <h2>العطاء مسؤولية، والإنسان أولويتنا</h2>
          <p>
            جمعية مَعين تسعى إلى دعم الأسر المحتاجة في قطاع غزة
            من خلال مبادرات إنسانية وإغاثية، تقوم على الرحمة
            والشفافية واحترام كرامة الإنسان.
          </p>
        </section>

        <section className="initiatives-section" id="initiatives">
          <span className="eyebrow">أبواب الخير</span>
          <h2>مجالات عملنا</h2>
          <p className="section-intro">نسعى لتقديم العون في الاحتياجات الإنسانية الأساسية.</p>

          <div className="initiative-grid">
            <article className="initiative-card">
              <span className="card-icon">♧</span>
              <h3>المساعدات الغذائية</h3>
              <p>المساهمة في توفير الاحتياجات الغذائية للأسر المحتاجة.</p>
            </article>

            <article className="initiative-card">
              <span className="card-icon">✚</span>
              <h3>الدعم الطبي</h3>
              <p>المساعدة في توفير الأدوية والاحتياجات الصحية الأساسية.</p>
            </article>

            <article className="initiative-card">
              <span className="card-icon">⌂</span>
              <h3>الإيواء والكساء</h3>
              <p>دعم الأسر بالملابس ومستلزمات الإيواء والاحتياجات الضرورية.</p>
            </article>
          </div>
        </section>
          <div className="published-initiatives">
            {initiativesLoading ? (
              <p>جارٍ تحميل المبادرات...</p>
            ) : initiatives.length === 0 ? (
              <p>لا توجد مبادرات منشورة حاليًا.</p>
            ) : (
              <div className="initiative-grid">
                {initiatives.map((initiative) => (
                  <article className="initiative-card" key={initiative.id}>
                    <div className="initiative-attachments" style={{ display: 'grid', gap: '12px', marginBottom: '12px' }}>
                      {getInitiativeAttachments(initiative).map((attachment, index) => (
                        <MediaAttachment
                          key={`${initiative.id}-attachment-${index}`}
                          attachment={attachment}
                          title={initiative.title}
                        />
                      ))}
                    </div>

                    <h3>{initiative.title}</h3>
                    <p>{initiative.description}</p>
                  </article>
                ))}
              </div>
            )}
          </div>
        <section className="contact-section" id="contact">
          <div className="contact-header">
            <span className="eyebrow">نحن هنا من أجلكم</span>
            <h2>تواصل معنا</h2>
            <p>
              يسعدنا تواصلكم معنا للاستفسار أو التطوع
              أو معرفة سبل المساهمة في دعم أهلنا في غزة.
            </p>
          </div>

          <div className="contact-grid">
            <ContactCard
              icon={ContactIcons.whatsapp}
              title="واتساب الأول"
              value={CONTACT_INFO.whatsapp1.display}
              href={CONTACT_INFO.whatsapp1.link}
              external
            />

            <ContactCard
              icon={ContactIcons.whatsapp}
              title="واتساب الثاني"
              value={CONTACT_INFO.whatsapp2.display}
              href={CONTACT_INFO.whatsapp2.link}
              external
            />

            <ContactCard
              icon={ContactIcons.telegram}
              title="تيليجرام"
              value={CONTACT_INFO.telegram.display}
              href={CONTACT_INFO.telegram.link}
              external
            />

            <ContactCard
            icon={ContactIcons.telegram}
            title="مجموعة تيليجرام"
            value="انضم إلى مجموعة جمعية مَعين"
            href="https://t.me/Maeen_2027"
            external
            />

            <ContactCard
              icon={ContactIcons.email}
              title="البريد الإلكتروني"
              value={CONTACT_INFO.email.display}
              href={CONTACT_INFO.email.mailto}
            />

            <ContactCard
              icon={ContactIcons.facebook}
              title="فيسبوك"
              value={CONTACT_INFO.facebook.display}
              href={CONTACT_INFO.facebook.link}
              external
            />

            <ContactCard
              icon={ContactIcons.instagram}
              title="إنستغرام"
              value={CONTACT_INFO.instagram.display}
              href={CONTACT_INFO.instagram.link}
              external
            />

            <ContactCard
              icon={ContactIcons.location}
              title="موقع الجمعية"
              value={CONTACT_INFO.location.display}
            />
          </div>

          <div className="contact-cta">
            <a
              href={CONTACT_INFO.whatsapp1.link}
              target="_blank"
              rel="noopener noreferrer"
              className="primary-btn"
            >
              تواصل معنا عبر واتساب
            </a>
          </div>
        </section>
      </main>

      <footer>
        <div className="brand footer-brand">
          <img src="/maeen-logo.png" alt="شعار جمعية معين" className="site-logo" />
          <span>
            <strong>مَعين</strong>
            <small>أغث غزة</small>
          </span>
        </div>

        <p>خير الناس أنفعهم للناس</p>

        <div className="footer-social">
          <a href={CONTACT_INFO.whatsapp1.link} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
            {ContactIcons.whatsapp}
          </a>
          <a href={CONTACT_INFO.telegram.link} target="_blank" rel="noopener noreferrer" aria-label="Telegram">
            {ContactIcons.telegram}
          </a>
        </div>

<div className="footer-developer">
  <span>© 2026 جمعية مَعين. جميع الحقوق محفوظة.</span>

  <details className="developer-details">
    <summary aria-label="معلومات المطور">
      <img
        src="/developer-logo.png"
        alt="شعار المطور"
      />
    </summary>

    <div className="developer-popup">
      <strong>مطور الموقع الإلكتروني</strong>
      <p>تصميم وتطوير الموقع</p>
      <a
        href="https://wa.me/972594154695"
        target="_blank"
        rel="noopener noreferrer"
      >
        +972 594 154 695
      </a>
    </div>
  </details>
</div>

      </footer>
    </div>
  )
}

// التطبيق ولوحة الإدارة

function App() {
  const isAdminRoute = window.location.pathname.startsWith('/admin')

  const [status, setStatus] = useState('loading')
  const [account, setAccount] = useState(null)

  const [initiatives, setInitiatives] = useState([])
  const [loadingData, setLoadingData] = useState(false)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const [editingId, setEditingId] = useState(null)

  const [form, setForm] = useState({
    title: '',
    description: '',
    image_url: '',
    attachments: '',
    status: 'draft',
  })

  const isAdmin = account?.profile?.role === 'admin'

  // التحقق من تسجيل الدخول عند فتح لوحة الإدارة
  useEffect(() => {
    if (!isAdminRoute) return

    let mounted = true

    async function checkSession() {
      try {
        const { data, error } = await supabase.auth.getSession()

        if (error) throw error

        if (!mounted) return

        if (!data.session) {
          setAccount(null)
          setStatus('login')
          return
        }

        const user = data.session.user

        const { data: profile, error: profileError } = await supabase
          .from('profiles')
          .select('id, full_name, role')
          .eq('id', user.id)
          .single()

        if (profileError) throw profileError

        if (!mounted) return

        if (!profile || !['admin', 'editor'].includes(profile.role)) {
          await supabase.auth.signOut()

          if (!mounted) return

          setAccount(null)
          setStatus('login')
          return
        }

        setAccount({ user, profile })
        setStatus('dashboard')
      } catch (error) {
        console.error('Session check error:', error)

        if (mounted) {
          setAccount(null)
          setStatus('login')
        }
      }
    }

    checkSession()

    return () => {
      mounted = false
    }
  }, [isAdminRoute])

  // تحميل جميع المبادرات داخل لوحة الإدارة
  async function loadInitiatives() {
    setLoadingData(true)
    setError('')

    const { data, error } = await supabase
      .from('initiatives')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      setError('تعذر تحميل المبادرات: ' + error.message)
    } else {
      setInitiatives(data || [])
    }

    setLoadingData(false)
  }

  // تحميل المبادرات عند الدخول إلى لوحة الإدارة
  useEffect(() => {
    if (status === 'dashboard') {
      loadInitiatives()
    }
  }, [status])

  // إعادة ضبط النموذج
  function resetForm() {
    setEditingId(null)

    setForm({
      title: '',
      description: '',
      image_url: '',
      attachments: '',
      status: 'draft',
    })

    setMessage('')
    setError('')
  }

  // إضافة مبادرة أو تعديلها
  async function handleSave(e) {
    e.preventDefault()

    if (!form.title.trim()) {
      setError('يرجى كتابة عنوان المبادرة.')
      return
    }

    setSaving(true)
    setError('')
    setMessage('')

    const initiativeData = {
      title: form.title.trim(),
      description: form.description.trim(),
      image_url: null,
      attachments: form.attachments
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean)
        .map((url) => ({ url })),
      status: form.status,
      updated_at: new Date().toISOString(),
    }

    let result

    if (editingId) {
      result = await supabase
        .from('initiatives')
        .update(initiativeData)
        .eq('id', editingId)
    } else {
      result = await supabase
        .from('initiatives')
        .insert({
          ...initiativeData,
          created_by: account.user.id,
        })
    }

    if (result.error) {
      setError('لم يتم حفظ المبادرة: ' + result.error.message)
    } else {
      setMessage(
        editingId
          ? 'تم تعديل المبادرة بنجاح.'
          : 'تمت إضافة المبادرة بنجاح.'
      )

      resetForm()
      await loadInitiatives()
    }

    setSaving(false)
  }

  // بدء تعديل مبادرة
  function startEditing(initiative) {
    setEditingId(initiative.id)

    setForm({
      title: initiative.title || '',
      description: initiative.description || '',
      image_url: initiative.image_url || '',
      attachments: getInitiativeAttachments(initiative).map((item) => item.url).join('\n'),
      status: initiative.status || 'draft',
    })

    setMessage('')
    setError('')

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  // حذف مبادرة (للمدير فقط)
  async function deleteInitiative(id) {
    if (!isAdmin) return

    const confirmed = window.confirm(
      'هل أنت متأكد من حذف هذه المبادرة؟ لا يمكن التراجع عن الحذف.'
    )

    if (!confirmed) return

    setError('')
    setMessage('')

    const { error } = await supabase
      .from('initiatives')
      .delete()
      .eq('id', id)

    if (error) {
      setError('تعذر حذف المبادرة: ' + error.message)
    } else {
      setMessage('تم حذف المبادرة بنجاح.')

      if (editingId === id) {
        resetForm()
      }

      await loadInitiatives()
    }
  }

  // تسجيل الخروج
  async function handleLogout() {
    const { error } = await supabase.auth.signOut()

    if (error) {
      setError('تعذر تسجيل الخروج: ' + error.message)
      return
    }

    setAccount(null)
    setStatus('login')
  }

  // الصفحة الرئيسية للزوار
  if (!isAdminRoute) {
    return <PublicWebsite />
  }

  // التحقق من الجلسة
  if (status === 'loading') {
    return (
      <div
        dir="rtl"
        style={{
          minHeight: '100vh',
          display: 'grid',
          placeItems: 'center',
        }}
      >
        جارٍ التحقق من تسجيل الدخول...
      </div>
    )
  }

  // صفحة تسجيل الدخول
  if (status === 'login') {
    return (
      <Login
        onLogin={({ user, profile }) => {
          setAccount({ user, profile })
          setStatus('dashboard')
        }}
      />
    )
  }

  // لوحة الإدارة
  return (
    <div dir="rtl" className="admin-dashboard">

      <header className="admin-header">
        <div>
          <h1>لوحة إدارة جمعية مَعين</h1>

          <p>
            مرحباً، {account?.profile?.full_name || 'المستخدم'}
            {' — '}
            الصلاحية: {isAdmin ? 'مدير' : 'محرر'}
          </p>
        </div>

        <button
          className="admin-logout"
          onClick={handleLogout}
        >
          تسجيل الخروج
        </button>
      </header>

      <main className="admin-content">

        {/* نموذج إضافة وتعديل المبادرات */}
        <section className="admin-panel">

          <h2>
            {editingId ? 'تعديل المبادرة' : 'إضافة مبادرة جديدة'}
          </h2>

          <form
            className="initiative-form"
            onSubmit={handleSave}
          >

            <label>عنوان المبادرة *</label>

            <input
              type="text"
              value={form.title}
              onChange={(e) =>
                setForm({ ...form, title: e.target.value })
              }
              placeholder="مثال: مبادرة السلة الغذائية"
              required
            />

            <label>وصف المبادرة</label>

            <textarea
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder="اكتب تفاصيل المبادرة..."
              rows="5"
            />

            <label>روابط المرفقات (رابط واحد في كل سطر)</label>

            <textarea
              value={form.attachments}
              onChange={(e) =>
                setForm({ ...form, attachments: e.target.value })
              }
              placeholder={'ألصق روابط الصور أو الفيديوهات أو ملفات PDF وGoogle Drive...\nيمكن إضافة أكثر من رابط، كل رابط في سطر مستقل.'}
              rows="4"
              dir="ltr"
            />

            <small className="attachment-help">
              تأكد من ضبط مشاركة ملفات Google Drive على «أي شخص لديه الرابط — مشاهد».
            </small>

            <label>حالة المبادرة</label>

            <select
              value={form.status}
              onChange={(e) =>
                setForm({ ...form, status: e.target.value })
              }
            >
              <option value="draft">
                مسودة — غير منشورة
              </option>

              <option value="published">
                منشورة — تظهر للزوار
              </option>
            </select>

            {form.attachments.trim() && (
              <div className="image-preview">
                <p>المرفقات التي ستُضاف:</p>
                <ul>
                  {form.attachments.split(/\r?\n/).map((url) => url.trim()).filter(Boolean).map((url, index) => (
                    <li key={`attachment-preview-${index}`} dir="ltr">
                      {url}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {error && (
              <p className="admin-error">{error}</p>
            )}

            {message && (
              <p className="admin-success">{message}</p>
            )}

            <div className="form-actions">

              <button
                type="submit"
                disabled={saving}
              >
                {saving
                  ? 'جارٍ الحفظ...'
                  : editingId
                    ? 'حفظ التعديلات'
                    : 'إضافة المبادرة'}
              </button>

              {editingId && (
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={resetForm}
                >
                  إلغاء التعديل
                </button>
              )}

            </div>

          </form>
        </section>

        {/* قائمة إدارة المبادرات */}
        <section className="admin-panel">

          <div className="initiatives-heading">

            <h2>إدارة المبادرات</h2>

            <button
              onClick={loadInitiatives}
              disabled={loadingData}
            >
              {loadingData
                ? 'جارٍ التحديث...'
                : 'تحديث القائمة'}
            </button>

          </div>

          {loadingData ? (
            <p>جارٍ تحميل المبادرات...</p>
          ) : initiatives.length === 0 ? (
            <p>
              لا توجد مبادرات حتى الآن. يمكنك إضافة أول مبادرة من النموذج أعلاه.
            </p>
          ) : (

            <div className="admin-initiative-list">

              {initiatives.map((initiative) => (

                <article
                  className="admin-initiative-card"
                  key={initiative.id}
                >

                  <div className="initiative-attachments admin-initiative-attachments" style={{ display: 'grid', gap: '12px', marginBottom: '12px' }}>
                    {getInitiativeAttachments(initiative).map((attachment, index) => (
                      <MediaAttachment
                        key={`${initiative.id}-admin-attachment-${index}`}
                        attachment={attachment}
                        title={initiative.title}
                      />
                    ))}
                  </div>

                  <div className="admin-initiative-info">

                    <h3>{initiative.title}</h3>

                    <p>
                      {initiative.description || 'لا يوجد وصف.'}
                    </p>

                    <span
                      className={
                        initiative.status === 'published'
                          ? 'status-published'
                          : 'status-draft'
                      }
                    >
                      {initiative.status === 'published'
                        ? 'منشورة'
                        : 'مسودة'}
                    </span>

                    <div className="initiative-actions">

                      <button
                        onClick={() => startEditing(initiative)}
                      >
                        تعديل
                      </button>

                      {isAdmin && (
                        <button
                          className="delete-btn"
                          onClick={() =>
                            deleteInitiative(initiative.id)
                          }
                        >
                          حذف
                        </button>
                      )}

                    </div>

                  </div>

                </article>

              ))}

            </div>

          )}

        </section>

      </main>

    </div>
  )
}




export default App
