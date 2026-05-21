import { useMemo, useState } from 'react'
import {
  ArrowLeftRight,
  BookOpen,
  Check,
  ClipboardCheck,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Plus,
  Search,
  ShieldCheck,
  Star,
  UserPlus,
  Users,
  X,
} from 'lucide-react'
import { initialStickers, tradeRequests, traders } from './data'

const tabs = [
  { id: 'dashboard', label: 'Resumo', icon: LayoutDashboard },
  { id: 'collection', label: 'Colecao', icon: BookOpen },
  { id: 'trades', label: 'Trocas', icon: ArrowLeftRight },
  { id: 'requests', label: 'Pedidos', icon: MessageSquare },
]

function App() {
  const [isLogged, setIsLogged] = useState(false)
  const [authMode, setAuthMode] = useState('login')
  const [activeTab, setActiveTab] = useState('dashboard')
  const [stickers, setStickers] = useState(initialStickers)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const owned = stickers.filter((sticker) => sticker.status === 'owned')
  const wanted = stickers.filter((sticker) => sticker.status === 'wanted')
  const duplicates = owned.filter((sticker) => sticker.quantity > 1)

  const filteredStickers = useMemo(() => {
    return stickers.filter((sticker) => {
      const matchesText = `${sticker.code} ${sticker.name} ${sticker.category}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
      const matchesStatus = statusFilter === 'all' || sticker.status === statusFilter
      return matchesText && matchesStatus
    })
  }, [searchTerm, statusFilter, stickers])

  function addDemoSticker() {
    const nextId = Math.max(...stickers.map((sticker) => sticker.id)) + 1
    setStickers([
      {
        id: nextId,
        code: `NEW-${String(nextId).padStart(2, '0')}`,
        name: 'Nova Figurinha',
        category: 'Album Escola',
        status: 'owned',
        quantity: 1,
      },
      ...stickers,
    ])
  }

  function updateStickerStatus(id, status) {
    setStickers((current) =>
      current.map((sticker) =>
        sticker.id === id
          ? { ...sticker, status, quantity: status === 'wanted' ? 0 : Math.max(1, sticker.quantity) }
          : sticker,
      ),
    )
  }

  function incrementSticker(id) {
    setStickers((current) =>
      current.map((sticker) =>
        sticker.id === id
          ? { ...sticker, status: 'owned', quantity: sticker.quantity + 1 }
          : sticker,
      ),
    )
  }

  if (!isLogged) {
    return (
      <AuthScreen
        authMode={authMode}
        setAuthMode={setAuthMode}
        onSubmit={() => setIsLogged(true)}
      />
    )
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileMenuOpen ? 'is-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark">TF</div>
          <div>
            <strong>Troca de Figurinhas</strong>
            <span>MVP escolar</span>
          </div>
        </div>

        <nav className="nav-list" aria-label="Navegacao principal">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                className={activeTab === tab.id ? 'nav-item active' : 'nav-item'}
                onClick={() => {
                  setActiveTab(tab.id)
                  setMobileMenuOpen(false)
                }}
              >
                <Icon size={18} />
                {tab.label}
              </button>
            )
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="user-card">
            <span className="avatar">MV</span>
            <div>
              <strong>Maria Vitoria</strong>
              <span>3A Informatica</span>
            </div>
          </div>
          <button className="ghost-button" onClick={() => setIsLogged(false)}>
            <LogOut size={18} />
            Sair
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <button
            className="icon-button mobile-only"
            onClick={() => setMobileMenuOpen((value) => !value)}
            aria-label="Abrir menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div>
            <p className="eyebrow">Album Copa Escolar</p>
            <h1>{tabs.find((tab) => tab.id === activeTab)?.label}</h1>
          </div>
          <button className="primary-button" onClick={addDemoSticker}>
            <Plus size={18} />
            Figurinha
          </button>
        </header>

        {activeTab === 'dashboard' && (
          <Dashboard owned={owned} wanted={wanted} duplicates={duplicates} />
        )}
        {activeTab === 'collection' && (
          <Collection
            filteredStickers={filteredStickers}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            updateStickerStatus={updateStickerStatus}
            incrementSticker={incrementSticker}
          />
        )}
        {activeTab === 'trades' && <Trades duplicates={duplicates} wanted={wanted} />}
        {activeTab === 'requests' && <Requests />}
      </main>
    </div>
  )
}

function AuthScreen({ authMode, setAuthMode, onSubmit }) {
  const isLogin = authMode === 'login'

  return (
    <main className="auth-page">
      <section className="auth-visual" aria-label="Previa do aplicativo">
        <div className="album-board">
          {['BRA-01', 'ARG-07', 'JPN-04', 'FRA-11', 'GER-09', 'ESP-03'].map((code, index) => (
            <div className={`sticker-preview tone-${index + 1}`} key={code}>
              <Star size={18} />
              <span>{code}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="auth-panel">
        <div className="brand compact">
          <div className="brand-mark">TF</div>
          <div>
            <strong>Troca de Figurinhas</strong>
            <span>Projeto TCC</span>
          </div>
        </div>
        <div>
          <p className="eyebrow">MVP funcional</p>
          <h1>{isLogin ? 'Entrar na conta' : 'Criar cadastro'}</h1>
          <p className="muted">
            Controle sua colecao, encontre colegas com duplicadas e combine trocas.
          </p>
        </div>

        <form className="auth-form" onSubmit={(event) => {
          event.preventDefault()
          onSubmit()
        }}>
          {!isLogin && (
            <label>
              Nome
              <input type="text" placeholder="Seu nome" />
            </label>
          )}
          <label>
            Email
            <input type="email" placeholder="aluno@escola.com" />
          </label>
          <label>
            Senha
            <input type="password" placeholder="********" />
          </label>
          <button className="primary-button full" type="submit">
            {isLogin ? <ShieldCheck size={18} /> : <UserPlus size={18} />}
            {isLogin ? 'Entrar' : 'Cadastrar'}
          </button>
        </form>

        <button
          className="link-button"
          onClick={() => setAuthMode(isLogin ? 'register' : 'login')}
        >
          {isLogin ? 'Nao tenho conta' : 'Ja tenho conta'}
        </button>
      </section>
    </main>
  )
}

function Dashboard({ owned, wanted, duplicates }) {
  return (
    <section className="content-grid">
      <MetricCard title="Possuidas" value={owned.length} description="Figurinhas no album" icon={BookOpen} />
      <MetricCard title="Repetidas" value={duplicates.length} description="Disponiveis para troca" icon={ArrowLeftRight} />
      <MetricCard title="Desejadas" value={wanted.length} description="Faltando na colecao" icon={Search} />

      <div className="panel wide">
        <div className="panel-header">
          <div>
            <p className="eyebrow">Proximos passos</p>
            <h2>Fluxo recomendado do MVP</h2>
          </div>
        </div>
        <div className="timeline">
          {[
            'Cadastrar figurinhas possuidas e desejadas',
            'Identificar duplicadas',
            'Ver colegas compativeis para troca',
            'Criar pedido simples de troca',
          ].map((item, index) => (
            <div className="timeline-item" key={item}>
              <span>{index + 1}</span>
              <p>{item}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="panel">
        <div className="panel-header">
          <div>
            <p className="eyebrow">Qualidade</p>
            <h2>Checklist de teste</h2>
          </div>
          <ClipboardCheck size={22} />
        </div>
        <ul className="check-list">
          <li><Check size={16} /> Login abre o sistema</li>
          <li><Check size={16} /> Filtro busca por codigo</li>
          <li><Check size={16} /> Status muda entre possuida e desejada</li>
          <li><Check size={16} /> Cards se adaptam no celular</li>
        </ul>
      </div>
    </section>
  )
}

function MetricCard({ title, value, description, icon: Icon }) {
  return (
    <article className="metric-card">
      <div>
        <p>{title}</p>
        <strong>{value}</strong>
        <span>{description}</span>
      </div>
      <Icon size={24} />
    </article>
  )
}

function Collection({
  filteredStickers,
  searchTerm,
  setSearchTerm,
  statusFilter,
  setStatusFilter,
  updateStickerStatus,
  incrementSticker,
}) {
  return (
    <section className="panel">
      <div className="toolbar">
        <label className="search-field">
          <Search size={18} />
          <input
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Buscar por codigo, nome ou selecao"
          />
        </label>
        <div className="segmented">
          <button className={statusFilter === 'all' ? 'active' : ''} onClick={() => setStatusFilter('all')}>Todas</button>
          <button className={statusFilter === 'owned' ? 'active' : ''} onClick={() => setStatusFilter('owned')}>Possuidas</button>
          <button className={statusFilter === 'wanted' ? 'active' : ''} onClick={() => setStatusFilter('wanted')}>Desejadas</button>
        </div>
      </div>

      <div className="sticker-grid">
        {filteredStickers.map((sticker) => (
          <article className="sticker-card" key={sticker.id}>
            <div className="sticker-art">
              <Star size={24} />
              <strong>{sticker.code}</strong>
            </div>
            <div className="sticker-info">
              <span className={`status-pill ${sticker.status}`}>
                {sticker.status === 'owned' ? 'Possuida' : 'Desejada'}
              </span>
              <h3>{sticker.name}</h3>
              <p>{sticker.category}</p>
              <div className="quantity-row">
                <span>Qtd: {sticker.quantity}</span>
                <button className="icon-button" onClick={() => incrementSticker(sticker.id)} aria-label="Adicionar quantidade">
                  <Plus size={16} />
                </button>
              </div>
            </div>
            <div className="card-actions">
              <button onClick={() => updateStickerStatus(sticker.id, 'owned')}>Tenho</button>
              <button onClick={() => updateStickerStatus(sticker.id, 'wanted')}>Quero</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Trades({ duplicates, wanted }) {
  return (
    <section className="trade-layout">
      <div className="panel">
        <div className="panel-header">
          <div>
            <p className="eyebrow">Matches</p>
            <h2>Colegas para trocar</h2>
          </div>
          <Users size={22} />
        </div>

        <div className="trader-list">
          {traders.map((trader) => (
            <article className="trader-card" key={trader.id}>
              <div className="trader-header">
                <span className="avatar">{trader.name.slice(0, 2).toUpperCase()}</span>
                <div>
                  <h3>{trader.name}</h3>
                  <p>{trader.classGroup}</p>
                </div>
                <strong>{trader.score}%</strong>
              </div>
              <div className="trade-tags">
                <span>Oferece: {trader.gives.join(', ')}</span>
                <span>Procura: {trader.wants.join(', ')}</span>
              </div>
              <button className="primary-button full">
                <ArrowLeftRight size={18} />
                Propor troca
              </button>
            </article>
          ))}
        </div>
      </div>

      <aside className="panel">
        <div className="panel-header">
          <div>
            <p className="eyebrow">Sua base</p>
            <h2>Para comparar</h2>
          </div>
        </div>
        <div className="mini-section">
          <h3>Duplicadas</h3>
          <p>{duplicates.map((item) => item.code).join(', ') || 'Nenhuma duplicada cadastrada'}</p>
        </div>
        <div className="mini-section">
          <h3>Desejadas</h3>
          <p>{wanted.map((item) => item.code).join(', ') || 'Nenhuma desejada cadastrada'}</p>
        </div>
      </aside>
    </section>
  )
}

function Requests() {
  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Interacao simples</p>
          <h2>Pedidos de troca</h2>
        </div>
        <MessageSquare size={22} />
      </div>

      <div className="request-list">
        {tradeRequests.map((request) => (
          <article className="request-card" key={request.id}>
            <div>
              <h3>{request.user}</h3>
              <p>Oferece {request.offered} por {request.requested}</p>
            </div>
            <span className={`status-pill ${request.status === 'Aceita' ? 'owned' : 'pending'}`}>
              {request.status}
            </span>
          </article>
        ))}
      </div>
    </section>
  )
}

export default App
