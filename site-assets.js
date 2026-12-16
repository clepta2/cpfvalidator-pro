// site-assets.js — sincronizado do Worker vivo atual (2026-12-15, landing sem marca legada).
export const STYLES_CSS = `
/* ==============================================================
   REDE PROPRIA DE FONTES & ASSETS SOBERANOS (ICONS & ASSETS PRO)
   100% Zero Dependencias Externas (Sem Google Fonts / Sem CDNs)
   ============================================================== */






:root {\r
  color-scheme: light;\r
  --ink: #0c1715;\r
  --ink-secondary: #253833;\r
  --muted: #576863;\r
  --subtle: #849690;\r
  --line: #e2e8e4;\r
  --line-light: #edf2ee;\r
  --line-hover: #cbd6ce;\r
  --canvas: #f8faf8;\r
  --paper: #ffffff;\r
  --paper-elevated: #f1f5f2;\r
  --forest-950: #0a1312;\r
  --forest-900: #0e1c19;\r
  --forest-850: #142421;\r
  --forest-800: #1a2f2b;\r
  --forest-700: #253e39;\r
  --mint: #a3e635;\r
  --mint-light: #d9f99d;\r
  --mint-glow: rgba(163, 230, 53, 0.28);\r
  --emerald: #10b981;\r
  --emerald-light: #d1fae5;\r
  --coral: #f97316;\r
  --coral-light: #ffedd5;\r
  --blue: #3b82f6;\r
  --blue-light: #dbeafe;\r
  --purple: #8b5cf6;\r
  --purple-light: #ede9fe;\r
  --amber: #f59e0b;\r
  --amber-light: #fef3c7;\r
  --shadow-xs: 0 1px 2px rgba(12, 23, 21, 0.04);\r
  --shadow-sm: 0 2px 6px -1px rgba(12, 23, 21, 0.05), 0 1px 3px rgba(12, 23, 21, 0.03);\r
  --shadow-md: 0 6px 18px -3px rgba(12, 23, 21, 0.07), 0 2px 6px -1px rgba(12, 23, 21, 0.03);\r
  --shadow-lg: 0 14px 32px -4px rgba(12, 23, 21, 0.09), 0 4px 12px -2px rgba(12, 23, 21, 0.04);\r
  --shadow-xl: 0 25px 60px -10px rgba(12, 23, 21, 0.22), 0 10px 24px -5px rgba(12, 23, 21, 0.08);\r
  --radius-sm: 6px;\r
  --radius-md: 10px;\r
  --radius-lg: 14px;\r
  --radius-xl: 18px;\r
  --radius-full: 9999px;\r
  font-family: "Plus Jakarta Sans", "DM Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;\r
  font-synthesis: none;\r
  text-rendering: optimizeLegibility;\r
  -webkit-font-smoothing: antialiased;\r
}\r
\r
:root[data-theme="dark"] {\r
  color-scheme: dark;\r
  --ink: #f8fafc;\r
  --ink-secondary: #cbd5e1;\r
  --muted: #94a3b8;\r
  --subtle: #64748b;\r
  --line: #1e293b;\r
  --line-light: #162032;\r
  --line-hover: #334155;\r
  --canvas: #0b0f19;\r
  --paper: #111827;\r
  --paper-elevated: #162032;\r
  --forest-950: #060911;\r
  --forest-900: #0b0f19;\r
  --forest-850: #0f172a;\r
  --forest-800: #1e293b;\r
  --forest-700: #334155;\r
  --shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.4);\r
  --shadow-sm: 0 2px 6px -1px rgba(0, 0, 0, 0.5), 0 1px 3px rgba(0, 0, 0, 0.3);\r
  --shadow-md: 0 6px 18px -3px rgba(0, 0, 0, 0.6), 0 2px 6px -1px rgba(0, 0, 0, 0.4);\r
  --shadow-lg: 0 14px 32px -4px rgba(0, 0, 0, 0.7);\r
  --shadow-xl: 0 25px 60px -10px rgba(0, 0, 0, 0.85);\r
}\r
\r
* { box-sizing: border-box; }\r
body {\r
  margin: 0;\r
  min-width: 320px;\r
  background-color: var(--canvas);\r
  background-image: \r
    radial-gradient(1000px 500px at 50% -80px, rgba(163, 230, 53, 0.05) 0%, transparent 60%),\r
    radial-gradient(800px 400px at 100% 50%, rgba(59, 130, 246, 0.02) 0%, transparent 50%);\r
  color: var(--ink);\r
  line-height: 1.5;\r
  /* transition eliminada para evitar que a tela pisque */\r
}\r
\r
:root[data-theme="dark"] body {\r
  background-color: #0b0f19;\r
  background-image: \r
    radial-gradient(1000px 500px at 50% -80px, rgba(99, 102, 241, 0.07) 0%, transparent 60%),\r
    radial-gradient(800px 400px at 100% 50%, rgba(56, 189, 248, 0.04) 0%, transparent 50%);\r
  color: #f8fafc;\r
}\r
\r
button, input, select, textarea {\r
  font-family: inherit;\r
  font-size: inherit;\r
}\r
button { color: inherit; }\r
button:focus-visible, input:focus-visible, select:focus-visible, textarea:focus-visible {\r
  outline: 2px solid var(--mint);\r
  outline-offset: 2px;\r
}\r
svg { width: 18px; height: 18px; stroke-width: 1.8; }\r
\r
/* Layout Geral */\r
.app-shell {\r
  display: grid;\r
  grid-template-columns: 260px minmax(0, 1fr);\r
  min-height: 100vh;\r
}\r
\r
/* Sidebar Elegante */\r
.sidebar {\r
  position: sticky;\r
  top: 0;\r
  display: flex;\r
  flex-direction: column;\r
  height: 100vh;\r
  padding: 24px 16px 18px;\r
  background: linear-gradient(180deg, var(--forest-950) 0%, var(--forest-900) 50%, var(--forest-850) 100%);\r
  border-right: 1px solid rgba(255, 255, 255, 0.07);\r
  color: #f3f6f4;\r
  box-shadow: inset -1px 0 0 rgba(255, 255, 255, 0.03);\r
  overflow-y: auto;\r
  overflow-x: hidden;\r
  scrollbar-width: none;\r
}\r
.sidebar::-webkit-scrollbar { display: none; }\r
\r
.brand {\r
  display: flex;\r
  align-items: center;\r
  gap: 12px;\r
  margin: 0 4px 28px;\r
  color: inherit;\r
  text-decoration: none;\r
  transition: transform 0.16s ease;\r
}\r
.brand:hover { transform: translateY(-1px); }\r
\r
.brand-mark {\r
  display: grid;\r
  width: 40px;\r
  height: 40px;\r
  place-items: center;\r
  border-radius: 12px;\r
  background: linear-gradient(135deg, #bef264 0%, #a3e635 100%);\r
  color: var(--forest-950);\r
  box-shadow: 0 4px 16px var(--mint-glow), inset 0 1px 1px rgba(255, 255, 255, 0.6);\r
}\r
.brand-mark svg { width: 22px; height: 22px; }\r
\r
.brand strong {\r
  display: block;\r
  font-family: Manrope, sans-serif;\r
  font-size: 20px;\r
  font-weight: 800;\r
  line-height: 1.1;\r
  letter-spacing: -0.02em;\r
  color: #ffffff;\r
}\r
.brand small {\r
  display: inline-block;\r
  margin-top: 3px;\r
  padding: 2px 6px;\r
  background: rgba(255, 255, 255, 0.08);\r
  border: 1px solid rgba(255, 255, 255, 0.08);\r
  border-radius: 4px;\r
  color: #a3e635;\r
  font-size: 8.5px;\r
  font-weight: 800;\r
  letter-spacing: 1.2px;\r
}\r
\r
.primary-nav {\r
  display: grid;\r
  gap: 3px;\r
}\r
\r
.nav-section-label {\r
  margin: 18px 10px 6px;\r
  color: #5d756c;\r
  font-size: 9px;\r
  font-weight: 800;\r
  letter-spacing: 1.4px;\r
  text-transform: uppercase;\r
}\r
.nav-section-label:first-child {\r
  margin-top: 0;\r
}\r
\r
.nav-link {\r
  position: relative;\r
  display: flex;\r
  align-items: center;\r
  gap: 11px;\r
  width: 100%;\r
  min-height: 38px;\r
  padding: 0 10px;\r
  border: 1px solid transparent;\r
  border-radius: var(--radius-md);\r
  background: transparent;\r
  color: #9cb0a7;\r
  cursor: pointer;\r
  text-align: left;\r
  font-size: 12.5px;\r
  font-weight: 500;\r
  transition: all 0.16s cubic-bezier(0.16, 1, 0.3, 1);\r
}\r
.nav-link svg {\r
  width: 17px;\r
  height: 17px;\r
  color: #72877e;\r
  transition: color 0.16s ease, transform 0.16s ease;\r
}\r
.nav-link:hover {\r
  background: rgba(255, 255, 255, 0.05);\r
  color: #ffffff;\r
}\r
.nav-link:hover svg {\r
  color: #ffffff;\r
  transform: translateX(1px);\r
}\r
.nav-link.is-active {\r
  background: linear-gradient(90deg, rgba(163, 230, 53, 0.12) 0%, rgba(163, 230, 53, 0.04) 100%);\r
  border-color: rgba(163, 230, 53, 0.22);\r
  color: #ffffff;\r
  font-weight: 600;\r
}\r
.nav-link.is-active svg {\r
  color: var(--mint);\r
}\r
.nav-link.is-active::before {\r
  content: "";\r
  position: absolute;\r
  left: 0;\r
  top: 8px;\r
  bottom: 8px;\r
  width: 3px;\r
  border-radius: 0 3px 3px 0;\r
  background: var(--mint);\r
}\r
\r
.nav-count {\r
  display: grid;\r
  width: 19px;\r
  height: 19px;\r
  place-items: center;\r
  margin-left: auto;\r
  border-radius: var(--radius-full);\r
  background: rgba(163, 230, 53, 0.16);\r
  border: 1px solid rgba(163, 230, 53, 0.3);\r
  color: var(--mint-light);\r
  font-size: 9.5px;\r
  font-weight: 700;\r
}\r
\r
.nav-badge {\r
  margin-left: auto;\r
  padding: 1px 6px;\r
  border-radius: 4px;\r
  font-size: 9px;\r
  font-weight: 800;\r
  letter-spacing: 0.4px;\r
  text-transform: uppercase;\r
}\r
.nav-badge.purple {\r
  background: rgba(139, 92, 246, 0.2);\r
  color: #c4b5fd;\r
  border: 1px solid rgba(139, 92, 246, 0.35);\r
}\r
.nav-badge.blue {\r
  background: rgba(59, 130, 246, 0.2);\r
  color: #93c5fd;\r
  border: 1px solid rgba(59, 130, 246, 0.35);\r
}\r
.nav-badge.muted {\r
  background: rgba(255, 255, 255, 0.07);\r
  color: #849690;\r
  border: 1px solid rgba(255, 255, 255, 0.1);\r
}\r
\r
.nav-ext {\r
  margin-left: auto;\r
  color: #62776e;\r
  display: grid;\r
  place-items: center;\r
}\r
.nav-ext svg { width: 13px; height: 13px; }\r
\r
.sidebar-bottom {\r
  margin-top: auto;\r
  padding-top: 18px;\r
  display: grid;\r
  gap: 10px;\r
}\r
\r
.sidebar-version {\r
  padding: 0 4px;\r
  color: #556c63;\r
  font-family: "JetBrains Mono", monospace;\r
  font-size: 9.5px;\r
  letter-spacing: 0.5px;\r
}\r
\r
.status-row {\r
  display: flex;\r
  align-items: center;\r
  gap: 9px;\r
  padding: 10px 12px;\r
  border-radius: var(--radius-md);\r
  background: rgba(255, 255, 255, 0.03);\r
  border: 1px solid rgba(255, 255, 255, 0.05);\r
  color: #9cb0a7;\r
  font-size: 11px;\r
  font-weight: 500;\r
}\r
.status-dot {\r
  position: relative;\r
  flex: 0 0 auto;\r
  width: 7px;\r
  height: 7px;\r
  border-radius: 50%;\r
  background: #9ac754;\r
  box-shadow: 0 0 0 3px rgba(154, 199, 84, 0.18);\r
}\r
.status-dot.connected {\r
  background: #10b981;\r
  box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.25);\r
  animation: beacon 2.4s infinite;\r
}\r
@keyframes beacon {\r
  0% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.6); }\r
  70% { box-shadow: 0 0 0 6px rgba(16, 185, 129, 0); }\r
  100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }\r
}\r
\r
.profile-row {\r
  display: flex;\r
  align-items: center;\r
  gap: 11px;\r
  padding: 12px;\r
  border-radius: var(--radius-lg);\r
  background: rgba(255, 255, 255, 0.04);\r
  border: 1px solid rgba(255, 255, 255, 0.07);\r
}\r
.avatar {\r
  display: grid;\r
  flex: 0 0 auto;\r
  width: 34px;\r
  height: 34px;\r
  place-items: center;\r
  border: 0;\r
  border-radius: var(--radius-full);\r
  background: linear-gradient(135deg, #d9f99d 0%, #a3e635 100%);\r
  color: var(--forest-950);\r
  font-size: 11px;\r
  font-weight: 800;\r
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);\r
}\r
.avatar.lg {\r
  width: 48px;\r
  height: 48px;\r
  font-size: 15px;\r
  font-weight: 800;\r
}\r
.profile-copy {\r
  display: grid;\r
  gap: 2px;\r
  min-width: 0;\r
}\r
.profile-copy strong {\r
  overflow: hidden;\r
  color: #ffffff;\r
  font-size: 12px;\r
  font-weight: 600;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
}\r
.profile-copy span {\r
  color: #83978f;\r
  font-size: 10.5px;\r
}\r
.icon-button {\r
  position: relative;\r
  display: grid;\r
  flex: 0 0 auto;\r
  width: 34px;\r
  height: 34px;\r
  place-items: center;\r
  border: 1px solid transparent;\r
  border-radius: var(--radius-md);\r
  background: transparent;\r
  color: inherit;\r
  cursor: pointer;\r
  transition: all 0.16s ease;\r
}\r
.icon-button:hover {\r
  border-color: var(--line);\r
  background: var(--paper);\r
  color: var(--ink);\r
  transform: translateY(-1px);\r
}\r
.profile-menu {\r
  margin-left: auto;\r
  color: #8ea39b;\r
}\r
.profile-menu:hover {\r
  background: rgba(255, 255, 255, 0.08);\r
  border-color: rgba(255, 255, 255, 0.1);\r
  color: #ffffff;\r
}\r
\r
/* Main Area & Topbar */\r
.main-area {\r
  min-width: 0;\r
}\r
.topbar {\r
  position: sticky;\r
  z-index: 4;\r
  top: 0;\r
  display: flex;\r
  height: 68px;\r
  align-items: center;\r
  justify-content: space-between;\r
  padding: 0 36px;\r
  border-bottom: 1px solid var(--line);\r
  background: rgba(248, 250, 248, 0.84);\r
  backdrop-filter: blur(16px) saturate(160%);\r
  -webkit-backdrop-filter: blur(16px) saturate(160%);\r
}\r
\r
.content-wrap {\r
  padding: 32px 36px 60px;\r
  max-width: 1600px;\r
  margin: 0 auto;\r
  width: 100%;\r
  box-sizing: border-box;\r
}\r
\r
.breadcrumb {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  color: var(--subtle);\r
  font-size: 12.5px;\r
}\r
.breadcrumb svg { width: 14px; height: 14px; color: #a4b4ad; }\r
.breadcrumb strong { color: var(--ink); font-weight: 600; }\r
\r
.topbar-actions {\r
  display: flex;\r
  align-items: center;\r
  gap: 14px;\r
}\r
.environment {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 8px;\r
  padding: 5px 12px;\r
  border-radius: var(--radius-full);\r
  background: var(--paper);\r
  border: 1px solid var(--line);\r
  box-shadow: var(--shadow-xs);\r
  color: var(--ink-secondary);\r
  font-size: 11px;\r
  font-weight: 600;\r
}\r
.notification-button {\r
  color: var(--muted);\r
  border-color: var(--line);\r
  background: var(--paper);\r
}\r
.notification-button span {\r
  position: absolute;\r
  top: 7px;\r
  right: 7px;\r
  width: 7px;\r
  height: 7px;\r
  border: 1.5px solid white;\r
  border-radius: 50%;\r
  background: var(--coral);\r
}\r
.avatar-small {\r
  width: 32px;\r
  height: 32px;\r
  cursor: pointer;\r
  border: 1px solid var(--line);\r
  transition: transform 0.16s ease;\r
}\r
.avatar-small:hover { transform: scale(1.05); }\r
\r
.role-toggle {\r
  min-height: 36px;\r
  gap: 8px;\r
  padding: 0 13px;\r
  white-space: nowrap;\r
  border-radius: var(--radius-full);\r
  border-color: #cbd8cf;\r
  background: var(--paper);\r
  color: var(--forest-900);\r
  font-weight: 600;\r
  box-shadow: var(--shadow-xs);\r
  transition: all 0.16s ease;\r
}\r
.role-toggle:hover {\r
  background: #f1f5f2;\r
  border-color: #a4b9ab;\r
  transform: translateY(-1px);\r
  box-shadow: var(--shadow-sm);\r
}\r
.role-toggle svg { width: 15px; height: 15px; color: #166534; }\r
\r
.topbar-login-btn {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 6px;\r
  min-height: 36px;\r
  padding: 0 13px;\r
  border-radius: var(--radius-full);\r
  border: 1px solid var(--line);\r
  background: var(--paper);\r
  color: var(--ink-secondary);\r
  font-size: 11.5px;\r
  font-weight: 700;\r
  text-decoration: none;\r
  box-shadow: var(--shadow-xs);\r
  transition: all 0.16s ease;\r
}\r
.topbar-login-btn:hover {\r
  background: #f1f5f2;\r
  border-color: var(--line-hover);\r
  color: var(--ink);\r
  transform: translateY(-1px);\r
}\r
.topbar-login-btn svg { width: 14px; height: 14px; color: #0284c7; }\r
[data-theme="dark"] .topbar-login-btn {\r
  background: #111827;\r
  border-color: #1e293b;\r
  color: #cbd5e1;\r
}\r
[data-theme="dark"] .topbar-login-btn:hover {\r
  background: #1e293b;\r
  color: #ffffff;\r
}\r
\r
/* Hero do Desenvolvedor */\r
.developer-hero {\r
  position: relative;\r
  display: grid;\r
  grid-template-columns: 1.35fr 1fr;\r
  gap: 32px;\r
  align-items: center;\r
  margin-bottom: 30px;\r
  padding: 34px 38px;\r
  border-radius: var(--radius-xl);\r
  background: \r
    radial-gradient(ellipse 600px 300px at 0% 0%, rgba(163, 230, 53, 0.12) 0%, transparent 70%),\r
    linear-gradient(145deg, #0d1a17 0%, #162a26 60%, #11201d 100%);\r
  border: 1px solid rgba(255, 255, 255, 0.09);\r
  box-shadow: 0 20px 48px -10px rgba(10, 20, 18, 0.35);\r
  color: #ffffff;\r
  overflow: hidden;\r
}\r
.developer-hero::after {\r
  content: "";\r
  position: absolute;\r
  top: 0;\r
  right: 0;\r
  bottom: 0;\r
  width: 50%;\r
  background: radial-gradient(circle at 80% 30%, rgba(59, 130, 246, 0.06) 0%, transparent 70%);\r
  pointer-events: none;\r
}\r
\r
.hero-tag {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 8px;\r
  padding: 4px 11px;\r
  margin-bottom: 14px;\r
  border-radius: var(--radius-full);\r
  background: rgba(163, 230, 53, 0.12);\r
  border: 1px solid rgba(163, 230, 53, 0.3);\r
  color: var(--mint);\r
  font-size: 10px;\r
  font-weight: 800;\r
  letter-spacing: 1.2px;\r
}\r
.hero-dot {\r
  width: 6px;\r
  height: 6px;\r
  border-radius: 50%;\r
  background: var(--mint);\r
  box-shadow: 0 0 8px var(--mint);\r
}\r
.hero-title {\r
  margin: 0 0 12px;\r
  font-family: Manrope, sans-serif;\r
  font-size: 30px;\r
  font-weight: 800;\r
  line-height: 1.2;\r
  letter-spacing: -0.03em;\r
  color: #ffffff;\r
}\r
.hero-subtitle {\r
  margin: 0 0 22px;\r
  color: #a7bbb2;\r
  font-size: 13.5px;\r
  line-height: 1.6;\r
}\r
.hero-features {\r
  display: grid;\r
  grid-template-columns: repeat(4, 1fr);\r
  gap: 12px;\r
}\r
.hero-feature-item {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  padding: 9px 11px;\r
  border-radius: var(--radius-md);\r
  background: rgba(255, 255, 255, 0.04);\r
  border: 1px solid rgba(255, 255, 255, 0.06);\r
}\r
.feature-icon {\r
  display: grid;\r
  flex: 0 0 auto;\r
  width: 28px;\r
  height: 28px;\r
  place-items: center;\r
  border-radius: 6px;\r
  background: rgba(163, 230, 53, 0.15);\r
  color: var(--mint);\r
}\r
.feature-icon svg { width: 15px; height: 15px; }\r
.hero-feature-item strong {\r
  display: block;\r
  font-size: 12px;\r
  font-weight: 800;\r
  color: #ffffff;\r
}\r
.hero-feature-item span {\r
  display: block;\r
  font-size: 10px;\r
  color: #8fa59b;\r
}\r
\r
/* Terminal interativo no Hero */\r
.hero-terminal-wrap {\r
  position: relative;\r
  z-index: 2;\r
}\r
.code-terminal {\r
  border-radius: var(--radius-lg);\r
  background: #091210;\r
  border: 1px solid rgba(255, 255, 255, 0.12);\r
  box-shadow: 0 14px 34px rgba(0, 0, 0, 0.45);\r
  overflow: hidden;\r
  font-family: "JetBrains Mono", monospace;\r
}\r
.terminal-header {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  padding: 10px 14px;\r
  background: rgba(255, 255, 255, 0.03);\r
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);\r
}\r
.terminal-dots {\r
  display: flex;\r
  gap: 6px;\r
}\r
.t-dot {\r
  width: 9px;\r
  height: 9px;\r
  border-radius: 50%;\r
}\r
.t-dot.red { background: #ef4444; }\r
.t-dot.yellow { background: #f59e0b; }\r
.t-dot.green { background: #10b981; }\r
.terminal-title {\r
  color: #7b9489;\r
  font-size: 10.5px;\r
}\r
.terminal-copy-btn {\r
  display: grid;\r
  place-items: center;\r
  width: 26px;\r
  height: 26px;\r
  padding: 0;\r
  border: 0;\r
  border-radius: 4px;\r
  background: transparent;\r
  color: #8ea59b;\r
  cursor: pointer;\r
  transition: all 0.16s ease;\r
}\r
.terminal-copy-btn:hover {\r
  background: rgba(255, 255, 255, 0.08);\r
  color: #ffffff;\r
}\r
.terminal-copy-btn svg { width: 14px; height: 14px; }\r
.terminal-code {\r
  padding: 14px 16px;\r
  color: #e5ebe7;\r
  font-size: 11.5px;\r
  line-height: 1.7;\r
}\r
.t-cmd { color: var(--mint); font-weight: 700; }\r
.t-url { color: #60a5fa; }\r
.t-auth { color: #f59e0b; }\r
.terminal-status-row {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  padding: 9px 14px;\r
  background: rgba(16, 185, 129, 0.08);\r
  border-top: 1px solid rgba(255, 255, 255, 0.05);\r
  font-size: 10.5px;\r
}\r
.status-live-pill {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 5px;\r
  color: #34d399;\r
  font-weight: 700;\r
}\r
.status-live-pill svg { width: 12px; height: 12px; }\r
.status-payload {\r
  color: #8ca298;\r
  font-size: 10px;\r
}\r
\r
/* Atalho de Busca */\r
.search-shortcut {\r
  position: absolute;\r
  top: 10px;\r
  right: 12px;\r
}\r
.search-shortcut kbd {\r
  display: inline-block;\r
  padding: 2px 7px;\r
  border: 1px solid var(--line);\r
  border-radius: 4px;\r
  background: #f4f6f4;\r
  color: var(--subtle);\r
  font-family: inherit;\r
  font-size: 11px;\r
  font-weight: 700;\r
}\r
\r
/* Novo Card de API Reestruturado */\r
.api-card {\r
  position: relative;\r
  display: flex;\r
  flex-direction: column;\r
  padding: 20px;\r
  border: 1px solid var(--line);\r
  border-radius: var(--radius-lg);\r
  background: var(--paper);\r
  box-shadow: var(--shadow-sm);\r
  transition: all 0.22s cubic-bezier(0.16, 1, 0.3, 1);\r
  overflow: hidden;\r
  box-sizing: border-box;\r
  min-width: 0;\r
  width: 100%;\r
}\r
.api-card:hover {\r
  transform: translateY(-3px);\r
  border-color: #c4d4c9;\r
  box-shadow: var(--shadow-lg);\r
}\r
.api-card.is-connected {\r
  border-color: rgba(16, 185, 129, 0.35);\r
  background: linear-gradient(180deg, #ffffff 0%, #f9fdfa 100%);\r
}\r
\r
.card-header {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 8px;\r
  margin-bottom: 14px;\r
}\r
.card-badges {\r
  display: flex;\r
  align-items: center;\r
  gap: 6px;\r
  flex-wrap: wrap;\r
}\r
.category-pill {\r
  padding: 3px 8px;\r
  border-radius: 6px;\r
  background: #f1f5f2;\r
  border: 1px solid var(--line);\r
  color: var(--ink-secondary);\r
  font-size: 10px;\r
  font-weight: 700;\r
}\r
.category-pill.blue { background: #eff6ff; border-color: #dbeafe; color: #1e40af; }\r
.category-pill.coral { background: #fff7ed; border-color: #ffedd5; color: #9a3412; }\r
.category-pill.lilac { background: #f5f3ff; border-color: #ede9fe; color: #5b21b6; }\r
.category-pill.yellow { background: #fefce8; border-color: #fef3c7; color: #854d0e; }\r
\r
.method-pill {\r
  padding: 2.5px 6px;\r
  border-radius: 5px;\r
  font-family: "JetBrains Mono", monospace;\r
  font-size: 9px;\r
  font-weight: 800;\r
  letter-spacing: 0.5px;\r
}\r
.method-pill.get { background: #ecfdf5; border: 1px solid #a7f3d0; color: #065f46; }\r
.method-pill.post { background: #eff6ff; border: 1px solid #bfdbfe; color: #1e40af; }\r
\r
.latency-pill {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 4px;\r
  padding: 2.5px 7px;\r
  border-radius: 6px;\r
  background: #f8faf8;\r
  border: 1px solid var(--line-light);\r
  color: #4b6357;\r
  font-family: "JetBrains Mono", monospace;\r
  font-size: 9.5px;\r
  font-weight: 600;\r
}\r
.ping-dot {\r
  width: 5px;\r
  height: 5px;\r
  border-radius: 50%;\r
  background: #10b981;\r
}\r
\r
.status-badge {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 4px;\r
  font-size: 10px;\r
  font-weight: 700;\r
}\r
.status-badge.ready { color: #059669; }\r
.status-badge.connected { color: #0284c7; }\r
.status-badge svg { width: 13px; height: 13px; }\r
\r
.card-main {\r
  display: flex;\r
  align-items: center;\r
  gap: 13px;\r
  margin-bottom: 10px;\r
}\r
.api-icon-wrap {\r
  display: grid;\r
  flex: 0 0 auto;\r
  width: 44px;\r
  height: 44px;\r
  place-items: center;\r
  border-radius: 12px;\r
  background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);\r
  border: 1px solid rgba(16, 185, 129, 0.25);\r
  color: #15803d;\r
  box-shadow: 0 2px 8px rgba(16, 185, 129, 0.12);\r
}\r
.api-icon-wrap.blue { background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%); border-color: rgba(59, 130, 246, 0.25); color: #1d4ed8; box-shadow: 0 2px 8px rgba(59, 130, 246, 0.12); }\r
.api-icon-wrap.coral { background: linear-gradient(135deg, #fff7ed 0%, #ffedd5 100%); border-color: rgba(249, 115, 22, 0.25); color: #c2410c; box-shadow: 0 2px 8px rgba(249, 115, 22, 0.12); }\r
.api-icon-wrap.lilac { background: linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%); border-color: rgba(139, 92, 246, 0.25); color: #6d28d9; box-shadow: 0 2px 8px rgba(139, 92, 246, 0.12); }\r
.api-icon-wrap.yellow { background: linear-gradient(135deg, #fefce8 0%, #fef3c7 100%); border-color: rgba(245, 158, 11, 0.25); color: #b45309; box-shadow: 0 2px 8px rgba(245, 158, 11, 0.12); }\r
.api-icon-wrap svg { width: 22px; height: 22px; }\r
\r
.api-info { min-width: 0; }\r
.api-title {\r
  margin: 0 0 3px;\r
  font-family: Manrope, sans-serif;\r
  font-size: 16px;\r
  font-weight: 800;\r
  letter-spacing: -0.02em;\r
  color: var(--ink);\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
}\r
.api-provider {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 5px;\r
  color: var(--subtle);\r
  font-size: 11px;\r
}\r
.api-provider svg { width: 12px; height: 12px; }\r
\r
.endpoint-preview {\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
  padding: 6px 10px;\r
  margin: 8px 0 12px;\r
  border-radius: var(--radius-sm);\r
  background: #f7faf8;\r
  border: 1px solid var(--line-light);\r
  font-family: "JetBrains Mono", monospace;\r
  font-size: 11px;\r
  overflow: hidden;\r
}\r
.method-tag {\r
  flex: 0 0 auto;\r
  padding: 2px 5px;\r
  border-radius: 3px;\r
  background: var(--forest-950);\r
  color: var(--mint);\r
  font-size: 8.5px;\r
  font-weight: 800;\r
}\r
.method-tag.post { color: #60a5fa; }\r
.endpoint-preview code {\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
  color: var(--ink-secondary);\r
}\r
\r
/* Links de GitHub e Sites de Exemplos nos Cards */\r
.card-repo-links {\r
  display: flex;\r
  align-items: center;\r
  gap: 7px;\r
  margin: 4px 0 10px;\r
  flex-wrap: wrap;\r
}\r
.repo-link {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 5px;\r
  padding: 3px 8px;\r
  border-radius: var(--radius-sm);\r
  background: #f1f5f2;\r
  border: 1px solid var(--line);\r
  color: var(--ink-secondary);\r
  font-size: 10px;\r
  font-weight: 700;\r
  text-decoration: none;\r
  transition: all 0.16s ease;\r
}\r
.repo-link:hover {\r
  background: var(--paper);\r
  border-color: var(--line-hover);\r
  color: var(--ink);\r
  transform: translateY(-1px);\r
}\r
.repo-link.github:hover {\r
  color: #0f172a;\r
  border-color: #94a3b8;\r
}\r
.repo-link.demo {\r
  color: #0284c7;\r
  background: #f0f9ff;\r
  border-color: #bae6fd;\r
}\r
.repo-link.demo:hover {\r
  background: #e0f2fe;\r
}\r
.repo-link svg { width: 12px; height: 12px; }\r
\r
/* Links de Recursos no Modal */\r
.modal-resources-row {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  margin: 14px 0 6px;\r
  flex-wrap: wrap;\r
}\r
.resource-badge {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 7px;\r
  padding: 8px 14px;\r
  border-radius: var(--radius-md);\r
  font-size: 11.5px;\r
  font-weight: 700;\r
  text-decoration: none;\r
  transition: all 0.16s ease;\r
}\r
.resource-badge.github {\r
  background: #0f172a;\r
  color: #f8fafc;\r
  border: 1px solid #334155;\r
  box-shadow: var(--shadow-xs);\r
}\r
.resource-badge.github:hover {\r
  background: #1e293b;\r
  transform: translateY(-1px);\r
}\r
.resource-badge.demo {\r
  background: #eff6ff;\r
  color: #1d4ed8;\r
  border: 1px solid #bfdbfe;\r
  box-shadow: var(--shadow-xs);\r
}\r
.resource-badge.demo:hover {\r
  background: #dbeafe;\r
  transform: translateY(-1px);\r
}\r
.resource-badge svg { width: 14px; height: 14px; }\r
\r
/* Barra de Status de Sa\xFAde e SLA Uptime */\r
.card-sla-strip {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  padding: 5px 9px;\r
  margin: 6px 0 10px;\r
  background: #f8faf8;\r
  border: 1px solid var(--line-light);\r
  border-radius: var(--radius-sm);\r
  transition: background 0.16s ease;\r
}\r
[data-theme="dark"] .card-sla-strip {\r
  background: #0b0f19;\r
  border-color: #1e293b;\r
}\r
.sla-left {\r
  display: flex;\r
  align-items: center;\r
  gap: 6px;\r
}\r
.sla-indicator {\r
  width: 6px;\r
  height: 6px;\r
  border-radius: 50%;\r
  background: #10b981;\r
  box-shadow: 0 0 6px rgba(16, 185, 129, 0.6);\r
}\r
.sla-label {\r
  font-family: "JetBrains Mono", monospace;\r
  font-size: 9.5px;\r
  font-weight: 700;\r
  color: #059669;\r
}\r
[data-theme="dark"] .sla-label { color: #34d399; }\r
.sla-bars {\r
  display: flex;\r
  gap: 3px;\r
  align-items: center;\r
}\r
.sla-bar {\r
  width: 3.5px;\r
  height: 12px;\r
  border-radius: 2px;\r
  background: #e2e8f0;\r
}\r
.sla-bar.up {\r
  background: #10b981;\r
  opacity: 0.9;\r
}\r
[data-theme="dark"] .sla-bar { background: #334155; }\r
[data-theme="dark"] .sla-bar.up { background: #10b981; }\r
\r
/* Feedback t\xE1til nos bot\xF5es de c\xF3pia */\r
.action-btn.is-copied, .copy-mini.is-copied, .terminal-copy-btn.is-copied {\r
  background: #10b981 !important;\r
  color: #ffffff !important;\r
  border-color: #059669 !important;\r
  transform: scale(0.96);\r
  transition: all 0.15s ease;\r
}\r
\r
/* Skeleton Loader Elegante */\r
.skeleton-card {\r
  pointer-events: none;\r
  background: var(--paper);\r
  border-color: var(--line);\r
}\r
.skeleton-line, .skeleton-block {\r
  background: linear-gradient(90deg, #f1f5f2 25%, #e6ece7 50%, #f1f5f2 75%);\r
  background-size: 200% 100%;\r
  animation: shimmer 1.5s infinite;\r
  border-radius: 4px;\r
}\r
[data-theme="dark"] .skeleton-line,\r
[data-theme="dark"] .skeleton-block {\r
  background: linear-gradient(90deg, #1e293b 25%, #2a374a 50%, #1e293b 75%);\r
  background-size: 200% 100%;\r
}\r
.skeleton-line {\r
  height: 10px;\r
}\r
.skeleton-line.sm {\r
  height: 8px;\r
}\r
.skeleton-footer {\r
  display: flex;\r
  justify-content: space-between;\r
  align-items: center;\r
  margin-top: auto;\r
  padding-top: 14px;\r
  border-top: 1px solid var(--line-light);\r
}\r
@keyframes shimmer {\r
  0% { background-position: 200% 0; }\r
  100% { background-position: -200% 0; }\r
}\r
\r
.card-footer {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 12px;\r
  margin-top: auto;\r
  padding-top: 14px;\r
  border-top: 1px solid var(--line-light);\r
  width: 100%;\r
  box-sizing: border-box;\r
}\r
\r
.pricing-block {\r
  display: flex;\r
  align-items: baseline;\r
  justify-content: space-between;\r
  width: 100%;\r
  gap: 8px;\r
}\r
.price-val {\r
  color: var(--muted);\r
  font-size: 11px;\r
  white-space: nowrap;\r
}\r
.price-val strong {\r
  color: var(--ink);\r
  font-size: 15px;\r
  font-weight: 800;\r
}\r
.rating-val {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 4px;\r
  color: var(--ink-secondary);\r
  font-size: 11px;\r
  font-weight: 600;\r
  white-space: nowrap;\r
}\r
.rating-val svg { width: 12px; height: 12px; fill: #f59e0b; stroke: #f59e0b; }\r
.rating-val small { color: var(--subtle); font-size: 9.5px; }\r
\r
.card-actions {\r
  display: grid;\r
  grid-template-columns: 1fr 1fr;\r
  gap: 8px;\r
  width: 100%;\r
  box-sizing: border-box;\r
}\r
\r
.action-btn {\r
  display: inline-flex;\r
  min-height: 34px;\r
  width: 100%;\r
  align-items: center;\r
  justify-content: center;\r
  gap: 6px;\r
  padding: 0 8px;\r
  border-radius: var(--radius-md);\r
  font-size: 11.5px;\r
  font-weight: 700;\r
  cursor: pointer;\r
  box-sizing: border-box;\r
  white-space: nowrap;\r
  transition: all 0.16s ease;\r
}\r
.action-btn svg { width: 14px; height: 14px; }\r
.details-btn {\r
  border: 1px solid var(--line);\r
  background: var(--paper);\r
  color: var(--ink-secondary);\r
}\r
.details-btn:hover {\r
  background: #f3f6f3;\r
  border-color: var(--line-hover);\r
  color: var(--ink);\r
  transform: translateY(-1px);\r
}\r
.connect-btn {\r
  border: 1px solid var(--forest-950);\r
  background: var(--forest-950);\r
  color: #ffffff;\r
  box-shadow: 0 2px 6px rgba(10, 19, 18, 0.2);\r
}\r
.connect-btn:hover {\r
  background: var(--forest-850);\r
  transform: translateY(-1px);\r
  box-shadow: 0 4px 10px rgba(10, 19, 18, 0.3);\r
}\r
.connect-btn.active {\r
  background: #ecfdf5;\r
  border-color: #a7f3d0;\r
  color: #065f46;\r
  box-shadow: none;\r
}\r
.connect-btn.active svg { color: #10b981; }\r
\r
/* Modal Hero e Playground */\r
.modal-header-hero {\r
  display: flex;\r
  align-items: center;\r
  gap: 16px;\r
  padding-right: 42px;\r
  margin-bottom: 12px;\r
}\r
.api-glyph.lg {\r
  width: 52px;\r
  height: 52px;\r
  border-radius: 14px;\r
}\r
.api-glyph.lg svg { width: 26px; height: 26px; }\r
.modal-header-tags {\r
  display: flex;\r
  align-items: center;\r
  gap: 6px;\r
  margin-bottom: 4px;\r
}\r
.modal-provider {\r
  margin: 0;\r
  color: var(--subtle);\r
  font-size: 11.5px;\r
  display: flex;\r
  align-items: center;\r
  gap: 5px;\r
}\r
.modal-provider svg { width: 13px; height: 13px; }\r
\r
.playground-panel {\r
  margin: 18px 0;\r
  border-radius: var(--radius-lg);\r
  background: #091311;\r
  border: 1px solid rgba(255, 255, 255, 0.1);\r
  overflow: hidden;\r
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.25);\r
}\r
.playground-header {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  padding: 10px 14px;\r
  background: rgba(255, 255, 255, 0.04);\r
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);\r
  color: #ffffff;\r
  font-size: 11.5px;\r
}\r
.playground-header span {\r
  display: flex;\r
  align-items: center;\r
  gap: 7px;\r
}\r
.playground-header svg { width: 14px; height: 14px; color: var(--mint); }\r
.copy-mini {\r
  min-height: 25px;\r
  padding: 0 8px;\r
  font-size: 10px;\r
  background: rgba(255, 255, 255, 0.08);\r
  border: 1px solid rgba(255, 255, 255, 0.1);\r
  color: #d1ded8;\r
}\r
.copy-mini:hover { background: rgba(255, 255, 255, 0.15); color: #fff; }\r
\r
.playground-bar {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  padding: 10px 14px;\r
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);\r
}\r
.endpoint-code {\r
  flex: 1;\r
  font-family: "JetBrains Mono", monospace;\r
  font-size: 11px;\r
  color: #7dd3fc;\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
}\r
.test-btn {\r
  min-height: 30px;\r
  padding: 0 12px;\r
  font-size: 11px;\r
}\r
.test-btn svg { width: 12px; height: 12px; }\r
\r
.playground-console {\r
  padding: 12px 14px;\r
  min-height: 80px;\r
  font-family: "JetBrains Mono", monospace;\r
  font-size: 11px;\r
}\r
.console-idle {\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
  color: #647d73;\r
  font-style: italic;\r
  font-size: 11px;\r
}\r
.console-idle svg { width: 15px; height: 15px; color: #40574f; }\r
.console-loading {\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
  color: var(--mint);\r
}\r
.console-loading svg { animation: spin 1s linear infinite; }\r
@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }\r
\r
.console-response-header {\r
  display: flex;\r
  gap: 12px;\r
  margin-bottom: 8px;\r
  color: #8da499;\r
  font-size: 10.5px;\r
}\r
.badge-200 {\r
  color: #34d399;\r
  font-weight: 800;\r
}\r
.console-json {\r
  margin: 0;\r
  color: #f1f5f3;\r
  line-height: 1.5;\r
  white-space: pre-wrap;\r
  font-size: 11px;\r
}\r
\r
.endpoints-list {\r
  display: grid;\r
  gap: 6px;\r
}\r
.endpoint-row {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  padding: 8px 12px;\r
  border-radius: var(--radius-md);\r
  background: #f8faf8;\r
  border: 1px solid var(--line-light);\r
  font-family: "JetBrains Mono", monospace;\r
  font-size: 11px;\r
}\r
.endpoint-row code { flex: 1; color: var(--ink-secondary); }\r
.endpoint-type {\r
  color: var(--subtle);\r
  font-size: 9.5px;\r
  font-weight: 700;\r
}\r
\r
.modal-footer-bar {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 16px;\r
  margin-top: 22px;\r
  padding-top: 18px;\r
  border-top: 1px solid var(--line);\r
}\r
.connect-modal-btn { min-height: 44px; padding: 0 24px; font-size: 13px; }\r
\r
/* Stat Icons */\r
.stat-icon {\r
  display: grid;\r
  width: 36px;\r
  height: 36px;\r
  place-items: center;\r
  margin-bottom: 10px;\r
  border-radius: 8px;\r
  background: rgba(163, 230, 53, 0.15);\r
  color: #3f6212;\r
}\r
.stat-icon svg { width: 18px; height: 18px; }\r
\r
/* Responsividade do Hero */\r
@media (max-width: 1000px) {\r
  .developer-hero {\r
    grid-template-columns: 1fr;\r
    gap: 24px;\r
    padding: 26px 24px;\r
  }\r
  .hero-features {\r
    grid-template-columns: repeat(2, 1fr);\r
  }\r
}\r
@media (max-width: 760px) {\r
  .hero-title { font-size: 22px; }\r
  .hero-features { grid-template-columns: 1fr; }\r
  .modal-header-hero { flex-direction: column; align-items: flex-start; }\r
}\r
\r
\r
.page-heading {\r
  display: flex;\r
  align-items: flex-end;\r
  justify-content: space-between;\r
  gap: 24px;\r
  margin-bottom: 28px;\r
}\r
.eyebrow {\r
  margin: 0 0 6px;\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 6px;\r
  color: #4d7c0f;\r
  background: rgba(163, 230, 53, 0.15);\r
  border: 1px solid rgba(163, 230, 53, 0.35);\r
  padding: 2px 8px;\r
  border-radius: 4px;\r
  font-size: 9.5px;\r
  font-weight: 800;\r
  letter-spacing: 1.2px;\r
  text-transform: uppercase;\r
}\r
h1 {\r
  margin: 0 0 6px;\r
  font-family: Manrope, sans-serif;\r
  font-size: 29px;\r
  font-weight: 800;\r
  letter-spacing: -0.025em;\r
  color: var(--ink);\r
}\r
.page-subtitle {\r
  margin: 0;\r
  color: var(--muted);\r
  font-size: 13.5px;\r
}\r
\r
/* Bot\xF5es Modernos */\r
.primary-button, .secondary-button {\r
  display: inline-flex;\r
  min-height: 40px;\r
  align-items: center;\r
  justify-content: center;\r
  gap: 8px;\r
  padding: 0 16px;\r
  border: 1px solid transparent;\r
  border-radius: var(--radius-md);\r
  cursor: pointer;\r
  font-size: 12.5px;\r
  font-weight: 600;\r
  transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1);\r
}\r
.primary-button:active, .secondary-button:active {\r
  transform: scale(0.98);\r
}\r
.primary-button {\r
  background: linear-gradient(180deg, var(--forest-800) 0%, var(--forest-950) 100%);\r
  border-color: rgba(0, 0, 0, 0.4);\r
  color: #ffffff;\r
  box-shadow: 0 2px 8px rgba(10, 19, 18, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.15);\r
}\r
.primary-button:hover {\r
  transform: translateY(-1px);\r
  box-shadow: 0 4px 14px rgba(10, 19, 18, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2);\r
  background: linear-gradient(180deg, var(--forest-700) 0%, var(--forest-900) 100%);\r
}\r
.primary-button.accent {\r
  background: linear-gradient(180deg, #bef264 0%, #a3e635 100%);\r
  border-color: #84cc16;\r
  color: var(--forest-950);\r
  font-weight: 700;\r
  box-shadow: 0 2px 10px var(--mint-glow), inset 0 1px 0 rgba(255, 255, 255, 0.6);\r
}\r
.primary-button.accent:hover {\r
  transform: translateY(-1px);\r
  background: linear-gradient(180deg, #d9f99d 0%, #bef264 100%);\r
  box-shadow: 0 4px 16px rgba(163, 230, 53, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.8);\r
}\r
.secondary-button {\r
  border-color: var(--line);\r
  background: var(--paper);\r
  color: var(--ink-secondary);\r
  box-shadow: var(--shadow-xs);\r
}\r
.secondary-button:hover {\r
  background: #f4f7f5;\r
  border-color: var(--line-hover);\r
  color: var(--ink);\r
  transform: translateY(-1px);\r
  box-shadow: var(--shadow-sm);\r
}\r
\r
/* Toolbar de Busca e Filtros */\r
.catalog-toolbar {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 16px;\r
  margin: 24px 0 16px;\r
}\r
.search-wrap {\r
  position: relative;\r
  width: min(380px, 100%);\r
}\r
.search-wrap > svg {\r
  position: absolute;\r
  top: 12px;\r
  left: 14px;\r
  width: 17px;\r
  height: 17px;\r
  color: var(--subtle);\r
  pointer-events: none;\r
}\r
.search-input {\r
  width: 100%;\r
  height: 42px;\r
  padding: 0 14px 0 40px;\r
  border: 1px solid var(--line);\r
  border-radius: var(--radius-md);\r
  background: var(--paper);\r
  color: var(--ink);\r
  font-size: 13px;\r
  box-shadow: var(--shadow-xs);\r
  transition: all 0.16s ease;\r
}\r
.search-input:focus {\r
  border-color: #a3e635;\r
  box-shadow: 0 0 0 3px rgba(163, 230, 53, 0.22);\r
}\r
.search-input::placeholder { color: #94a39b; }\r
\r
.toolbar-right {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
}\r
.sort-select {\r
  height: 42px;\r
  padding: 0 32px 0 14px;\r
  border: 1px solid var(--line);\r
  border-radius: var(--radius-md);\r
  background: var(--paper);\r
  color: var(--ink-secondary);\r
  font-size: 12px;\r
  font-weight: 500;\r
  box-shadow: var(--shadow-xs);\r
  cursor: pointer;\r
  transition: all 0.16s ease;\r
}\r
.sort-select:hover { border-color: var(--line-hover); }\r
\r
.filter-button {\r
  display: inline-flex;\r
  height: 42px;\r
  align-items: center;\r
  gap: 8px;\r
  padding: 0 14px;\r
  border: 1px solid var(--line);\r
  border-radius: var(--radius-md);\r
  background: var(--paper);\r
  color: var(--ink-secondary);\r
  cursor: pointer;\r
  font-size: 12px;\r
  font-weight: 600;\r
  box-shadow: var(--shadow-xs);\r
  transition: all 0.16s ease;\r
}\r
.filter-button:hover {\r
  background: #f4f7f5;\r
  border-color: var(--line-hover);\r
  transform: translateY(-1px);\r
}\r
.filter-button svg { width: 16px; height: 16px; color: #4d7c0f; }\r
\r
/* Categorias em P\xEDlulas */\r
.category-row {\r
  display: flex;\r
  gap: 8px;\r
  overflow-x: auto;\r
  padding: 2px 0 6px;\r
  scrollbar-width: thin;\r
}\r
.category-chip {\r
  flex: 0 0 auto;\r
  min-height: 33px;\r
  padding: 0 14px;\r
  border: 1px solid var(--line);\r
  border-radius: var(--radius-full);\r
  background: var(--paper);\r
  color: var(--muted);\r
  cursor: pointer;\r
  font-size: 12px;\r
  font-weight: 600;\r
  box-shadow: var(--shadow-xs);\r
  transition: all 0.16s ease;\r
}\r
.category-chip:hover {\r
  background: #f3f6f3;\r
  color: var(--ink);\r
  border-color: var(--line-hover);\r
  transform: translateY(-1px);\r
}\r
.category-chip.is-selected {\r
  border-color: var(--forest-950);\r
  background: var(--forest-950);\r
  color: #ffffff;\r
  box-shadow: 0 2px 8px rgba(10, 19, 18, 0.2);\r
}\r
\r
.catalog-meta {\r
  display: flex;\r
  justify-content: space-between;\r
  margin: 18px 2px 14px;\r
  color: var(--subtle);\r
  font-size: 12px;\r
}\r
.catalog-meta strong { color: var(--ink-secondary); font-weight: 700; }\r
\r
/* Grid de APIs Responsiva */\r
.api-grid {\r
  display: grid;\r
  grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));\r
  gap: 18px;\r
  width: 100%;\r
  box-sizing: border-box;\r
}\r
\r
/* Empty State Moderno */\r
.empty-state {\r
  display: grid;\r
  min-height: 280px;\r
  place-items: center;\r
  align-content: center;\r
  padding: 36px;\r
  border: 1.5px dashed var(--line);\r
  border-radius: var(--radius-lg);\r
  background: var(--paper);\r
  text-align: center;\r
  box-shadow: var(--shadow-xs);\r
}\r
.empty-icon {\r
  display: grid;\r
  width: 52px;\r
  height: 52px;\r
  place-items: center;\r
  margin-bottom: 16px;\r
  border-radius: var(--radius-lg);\r
  background: rgba(163, 230, 53, 0.15);\r
  border: 1px solid rgba(163, 230, 53, 0.35);\r
  color: #3f6212;\r
}\r
.empty-icon svg { width: 24px; height: 24px; }\r
.empty-state h2 {\r
  margin: 0 0 6px;\r
  font-family: Manrope, sans-serif;\r
  font-size: 16px;\r
  font-weight: 700;\r
  color: var(--ink);\r
}\r
.empty-state p {\r
  max-width: 360px;\r
  margin: 0 0 18px;\r
  color: var(--muted);\r
  font-size: 12.5px;\r
  line-height: 1.6;\r
}\r
\r
/* Dashboard Metrics */\r
.dashboard-stats {\r
  display: grid;\r
  grid-template-columns: repeat(3, 1fr);\r
  gap: 14px;\r
  margin: 24px 0;\r
}\r
.stat {\r
  padding: 20px 22px;\r
  border: 1px solid var(--line);\r
  border-radius: var(--radius-lg);\r
  background: var(--paper);\r
  box-shadow: var(--shadow-sm);\r
  transition: transform 0.16s ease;\r
}\r
.stat:hover { transform: translateY(-2px); }\r
.stat span {\r
  display: block;\r
  margin-bottom: 8px;\r
  color: var(--muted);\r
  font-size: 11px;\r
  font-weight: 600;\r
  text-transform: uppercase;\r
  letter-spacing: 0.5px;\r
}\r
.stat strong {\r
  font-family: Manrope, sans-serif;\r
  font-size: 24px;\r
  font-weight: 800;\r
  letter-spacing: -0.02em;\r
  color: var(--ink);\r
}\r
\r
.section-heading {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  margin: 28px 2px 14px;\r
}\r
.section-heading h2 {\r
  margin: 0;\r
  font-family: Manrope, sans-serif;\r
  font-size: 15px;\r
  font-weight: 700;\r
  color: var(--ink);\r
}\r
.section-heading span {\r
  color: var(--subtle);\r
  font-size: 11px;\r
}\r
\r
/* Painel Master */\r
.master-welcome {\r
  display: flex;\r
  align-items: center;\r
  gap: 16px;\r
  padding: 20px 24px;\r
  border: 1px solid rgba(163, 230, 53, 0.4);\r
  border-radius: var(--radius-lg);\r
  background: linear-gradient(135deg, rgba(163, 230, 53, 0.12) 0%, rgba(163, 230, 53, 0.04) 100%);\r
  box-shadow: var(--shadow-xs);\r
}\r
.master-welcome-icon {\r
  display: grid;\r
  flex: 0 0 auto;\r
  width: 44px;\r
  height: 44px;\r
  place-items: center;\r
  border-radius: var(--radius-md);\r
  background: var(--paper);\r
  color: #3f6212;\r
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);\r
}\r
.master-welcome-icon svg { width: 22px; height: 22px; }\r
.master-welcome h2 {\r
  margin: 0 0 4px;\r
  font-family: Manrope, sans-serif;\r
  font-size: 15px;\r
  font-weight: 700;\r
  color: var(--ink);\r
}\r
.master-welcome p {\r
  margin: 0;\r
  color: var(--muted);\r
  font-size: 12px;\r
  line-height: 1.5;\r
}\r
.master-welcome .secondary-button {\r
  margin-left: auto;\r
  white-space: nowrap;\r
}\r
\r
.quick-actions {\r
  display: grid;\r
  grid-template-columns: repeat(2, minmax(0, 1fr));\r
  gap: 14px;\r
}\r
.quick-action {\r
  display: flex;\r
  min-height: 74px;\r
  align-items: center;\r
  gap: 14px;\r
  padding: 16px 18px;\r
  border: 1px solid var(--line);\r
  border-radius: var(--radius-lg);\r
  background: var(--paper);\r
  color: var(--ink-secondary);\r
  cursor: pointer;\r
  text-align: left;\r
  box-shadow: var(--shadow-xs);\r
  transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1);\r
}\r
.quick-action:hover {\r
  border-color: #cbd8cf;\r
  background: #ffffff;\r
  transform: translateY(-2px);\r
  box-shadow: var(--shadow-md);\r
}\r
.quick-action:hover > svg:last-child {\r
  transform: translate(2px, -2px);\r
  color: var(--ink);\r
}\r
.quick-action > svg:first-child {\r
  width: 20px;\r
  height: 20px;\r
  color: #4d7c0f;\r
}\r
.quick-action > svg:last-child {\r
  width: 16px;\r
  height: 16px;\r
  margin-left: auto;\r
  color: var(--subtle);\r
  transition: all 0.16s ease;\r
}\r
.quick-action span { display: grid; gap: 3px; }\r
.quick-action strong { color: var(--ink); font-size: 12.5px; font-weight: 700; }\r
.quick-action small { color: var(--muted); font-size: 11px; }\r
\r
/* Tabelas e Listas */\r
.simple-panel, .master-list {\r
  overflow: hidden;\r
  border: 1px solid var(--line);\r
  border-radius: var(--radius-lg);\r
  background: var(--paper);\r
  box-shadow: var(--shadow-sm);\r
}\r
\r
.table-row, .master-table-row {\r
  display: grid;\r
  grid-template-columns: minmax(190px, 1.5fr) 1fr 0.8fr 0.8fr auto;\r
  align-items: center;\r
  gap: 14px;\r
  min-height: 62px;\r
  padding: 10px 18px;\r
  border-bottom: 1px solid var(--line-light);\r
  font-size: 12px;\r
  transition: background 0.14s ease;\r
}\r
.master-table-row {\r
  grid-template-columns: minmax(200px, 1.4fr) minmax(130px, 0.8fr) minmax(120px, 0.7fr) auto;\r
}\r
.table-row:hover, .master-table-row:hover {\r
  background: #fcfdfc;\r
}\r
.table-row:last-child, .master-table-row:last-child {\r
  border-bottom: 0;\r
}\r
\r
.table-head, .master-table-head {\r
  min-height: 40px;\r
  background: #f8faf8;\r
  border-bottom: 1px solid var(--line);\r
  color: var(--muted);\r
  font-size: 10px;\r
  font-weight: 700;\r
  letter-spacing: 0.8px;\r
  text-transform: uppercase;\r
}\r
\r
.table-api {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  font-weight: 600;\r
  min-width: 0;\r
}\r
.table-api .api-glyph {\r
  width: 32px;\r
  height: 32px;\r
  border-radius: 8px;\r
}\r
.table-api span strong { font-size: 12.5px; }\r
.table-api span small { color: var(--subtle); font-size: 10px; }\r
\r
.key-preview {\r
  color: var(--muted);\r
  font-family: "JetBrains Mono", monospace;\r
  font-size: 11px;\r
}\r
.state-pill {\r
  width: max-content;\r
  padding: 3px 8px;\r
  border-radius: var(--radius-full);\r
  background: #ecfdf5;\r
  border: 1px solid rgba(16, 185, 129, 0.25);\r
  color: #065f46;\r
  font-size: 10px;\r
  font-weight: 700;\r
}\r
.doc-missing {\r
  width: max-content;\r
  padding: 3px 8px;\r
  border-radius: var(--radius-full);\r
  background: #fff7ed;\r
  border: 1px solid rgba(249, 115, 22, 0.25);\r
  color: #9a3412;\r
  font-size: 10px;\r
  font-weight: 700;\r
}\r
\r
.row-action {\r
  min-height: 32px;\r
  padding: 0 11px;\r
  font-size: 11px;\r
  white-space: nowrap;\r
}\r
.row-action svg { width: 14px; height: 14px; }\r
\r
/* Documenta\xE7\xE3o List */\r
.docs-list {\r
  display: grid;\r
  gap: 12px;\r
}\r
.docs-row {\r
  padding: 18px 20px;\r
  border: 1px solid var(--line);\r
  border-radius: var(--radius-lg);\r
  background: var(--paper);\r
  box-shadow: var(--shadow-sm);\r
  transition: all 0.18s ease;\r
}\r
.docs-row:hover {\r
  border-color: #cbd8cf;\r
  box-shadow: var(--shadow-md);\r
}\r
.docs-row-heading {\r
  display: flex;\r
  align-items: center;\r
  gap: 12px;\r
}\r
.docs-row-heading h2 {\r
  margin: 0 0 2px;\r
  font-family: Manrope, sans-serif;\r
  font-size: 14.5px;\r
  font-weight: 700;\r
  color: var(--ink);\r
}\r
.docs-row-heading p {\r
  margin: 0;\r
  color: var(--subtle);\r
  font-size: 11px;\r
}\r
.docs-excerpt {\r
  overflow: hidden;\r
  max-height: 80px;\r
  margin: 14px 0 12px;\r
  color: var(--muted);\r
  font-size: 11.5px;\r
  line-height: 1.6;\r
  white-space: pre-wrap;\r
}\r
.docs-excerpt.is-empty {\r
  color: var(--subtle);\r
  font-style: italic;\r
}\r
\r
/* Modais de Luxo */\r
.modal-backdrop {\r
  position: fixed;\r
  z-index: 10;\r
  inset: 0;\r
  display: grid;\r
  place-items: center;\r
  padding: 20px;\r
  background: rgba(10, 20, 18, 0.52);\r
  backdrop-filter: blur(10px);\r
  -webkit-backdrop-filter: blur(10px);\r
  animation: fadeIn 0.16s ease-out;\r
}\r
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }\r
.modal-backdrop[hidden] { display: none; }\r
\r
.modal {\r
  position: relative;\r
  width: min(560px, 100%);\r
  max-height: min(780px, 92vh);\r
  overflow: auto;\r
  padding: 28px;\r
  border-radius: var(--radius-xl);\r
  background: var(--paper);\r
  border: 1px solid rgba(255, 255, 255, 0.8);\r
  box-shadow: var(--shadow-xl);\r
  animation: modalScale 0.18s cubic-bezier(0.16, 1, 0.3, 1);\r
}\r
@keyframes modalScale { from { opacity: 0; transform: scale(0.97) translateY(8px); } to { opacity: 1; transform: scale(1) translateY(0); } }\r
\r
.modal-close {\r
  position: absolute;\r
  top: 18px;\r
  right: 18px;\r
  background: #f4f6f4;\r
  border-color: var(--line);\r
}\r
.modal-close:hover { background: #e9ece9; }\r
\r
.modal-title-row {\r
  display: flex;\r
  align-items: center;\r
  gap: 14px;\r
  padding-right: 40px;\r
}\r
.modal-title-row h2 {\r
  margin: 0 0 3px;\r
  font-family: Manrope, sans-serif;\r
  font-size: 20px;\r
  font-weight: 800;\r
  color: var(--ink);\r
}\r
.modal-title-row p {\r
  margin: 0;\r
  color: var(--muted);\r
  font-size: 12px;\r
}\r
\r
.modal-description {\r
  margin: 18px 0;\r
  color: var(--ink-secondary);\r
  font-size: 13px;\r
  line-height: 1.65;\r
}\r
\r
.modal-section {\r
  padding: 16px 0;\r
  border-top: 1px solid var(--line);\r
}\r
.modal-section h3 {\r
  margin: 0 0 10px;\r
  color: var(--muted);\r
  font-size: 10px;\r
  font-weight: 800;\r
  letter-spacing: 1.2px;\r
  text-transform: uppercase;\r
}\r
\r
.endpoint-row {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  padding: 8px 10px;\r
  margin-bottom: 6px;\r
  border-radius: var(--radius-md);\r
  background: #f8faf8;\r
  border: 1px solid var(--line-light);\r
  font-family: "JetBrains Mono", monospace;\r
  font-size: 11.5px;\r
}\r
.method {\r
  padding: 3px 6px;\r
  border-radius: 4px;\r
  background: var(--forest-950);\r
  color: var(--mint);\r
  font-size: 9.5px;\r
  font-weight: 800;\r
  letter-spacing: 0.5px;\r
}\r
\r
.api-documentation {\r
  padding: 14px;\r
  border-radius: var(--radius-md);\r
  background: #f8faf8;\r
  border: 1px solid var(--line);\r
  color: var(--ink-secondary);\r
  font-family: "JetBrains Mono", monospace;\r
  font-size: 11.5px;\r
  line-height: 1.7;\r
  white-space: pre-wrap;\r
  overflow-wrap: anywhere;\r
}\r
.docs-placeholder {\r
  margin: 0;\r
  color: var(--subtle);\r
  font-size: 12px;\r
  font-style: italic;\r
}\r
\r
.modal-price {\r
  display: flex;\r
  align-items: baseline;\r
  gap: 6px;\r
  margin: 14px 0 20px;\r
}\r
.modal-price strong {\r
  font-family: Manrope, sans-serif;\r
  font-size: 28px;\r
  font-weight: 800;\r
  color: var(--ink);\r
}\r
.modal-price span {\r
  color: var(--muted);\r
  font-size: 12px;\r
}\r
\r
.modal .primary-button { width: 100%; min-height: 44px; }\r
\r
/* Formul\xE1rios */\r
.form-grid {\r
  display: grid;\r
  grid-template-columns: 1fr 1fr;\r
  gap: 14px;\r
  margin: 20px 0;\r
}\r
.field { display: grid; gap: 6px; }\r
.field.full { grid-column: 1 / -1; }\r
.field label {\r
  color: var(--ink-secondary);\r
  font-size: 11px;\r
  font-weight: 700;\r
}\r
.field input, .field select, .field textarea {\r
  width: 100%;\r
  min-height: 42px;\r
  padding: 10px 12px;\r
  border: 1px solid var(--line);\r
  border-radius: var(--radius-md);\r
  background: var(--paper);\r
  color: var(--ink);\r
  font-size: 12px;\r
  box-shadow: var(--shadow-xs);\r
  transition: all 0.16s ease;\r
}\r
.field input:focus, .field select:focus, .field textarea:focus {\r
  border-color: #a3e635;\r
  box-shadow: 0 0 0 3px rgba(163, 230, 53, 0.22);\r
}\r
.field textarea {\r
  min-height: 84px;\r
  resize: vertical;\r
}\r
.field-hint { color: var(--subtle); font-size: 10px; font-weight: 400; }\r
.documentation-input { min-height: 160px !important; font-family: "JetBrains Mono", monospace; line-height: 1.6; }\r
\r
.filter-grid { display: grid; gap: 16px; margin: 20px 0; }\r
.filter-check {\r
  display: flex;\r
  align-items: flex-start;\r
  gap: 12px;\r
  padding: 14px;\r
  border: 1px solid var(--line);\r
  border-radius: var(--radius-md);\r
  background: #fcfdfc;\r
  cursor: pointer;\r
  transition: all 0.16s ease;\r
}\r
.filter-check:hover { background: #f4f7f4; border-color: var(--line-hover); }\r
.filter-check input { flex: 0 0 auto; width: 16px; height: 16px; margin: 2px 0 0; accent-color: #4d7c0f; }\r
.filter-check span { display: grid; gap: 3px; }\r
.filter-check strong { color: var(--ink); font-size: 12px; }\r
.filter-check small { color: var(--muted); font-size: 11px; }\r
\r
.modal-actions { display: flex; justify-content: space-between; gap: 12px; margin-top: 20px; }\r
.modal-actions .primary-button { min-height: 42px; }\r
\r
.notification-empty {\r
  display: grid;\r
  justify-items: center;\r
  gap: 10px;\r
  padding: 36px 14px;\r
  margin: 20px 0;\r
  border: 1.5px dashed var(--line);\r
  border-radius: var(--radius-lg);\r
  background: #fafbf9;\r
  text-align: center;\r
}\r
.notification-empty svg { width: 26px; height: 26px; color: #10b981; }\r
.notification-empty strong { font-family: Manrope, sans-serif; font-size: 14px; font-weight: 700; color: var(--ink); }\r
.notification-empty span { color: var(--muted); font-size: 12px; }\r
\r
.account-summary {\r
  display: flex;\r
  align-items: center;\r
  gap: 12px;\r
  margin: 20px 0;\r
  padding: 16px;\r
  border: 1px solid var(--line);\r
  border-radius: var(--radius-lg);\r
  background: #fafbf9;\r
}\r
.account-summary strong { color: var(--ink); font-size: 13px; }\r
.account-summary span { color: var(--muted); font-size: 11px; }\r
\r
.modal-full-button { width: 100%; min-height: 44px; }\r
\r
/* Saldo e Recarga no Topbar */\r
.balance-badge {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 7px;\r
  padding: 6px 12px;\r
  border-radius: var(--radius-full);\r
  background: var(--paper);\r
  border: 1px solid var(--line);\r
  box-shadow: var(--shadow-xs);\r
  font-size: 11.5px;\r
}\r
.balance-dot {\r
  width: 7px;\r
  height: 7px;\r
  border-radius: 50%;\r
  background: #f43f5e;\r
  box-shadow: 0 0 6px rgba(244, 63, 94, 0.6);\r
}\r
.balance-label {\r
  color: var(--subtle);\r
  font-weight: 700;\r
  font-size: 10px;\r
  letter-spacing: 0.5px;\r
}\r
.balance-badge strong {\r
  color: var(--ink);\r
  font-weight: 800;\r
}\r
\r
.recharge-btn {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 6px;\r
  min-height: 34px;\r
  padding: 0 12px;\r
  border-radius: var(--radius-full);\r
  border: 1px solid #7c3aed;\r
  background: linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%);\r
  color: #ffffff;\r
  font-size: 11.5px;\r
  font-weight: 700;\r
  cursor: pointer;\r
  box-shadow: 0 2px 8px rgba(109, 40, 217, 0.25);\r
  transition: all 0.16s ease;\r
}\r
.recharge-btn:hover {\r
  transform: translateY(-1px);\r
  box-shadow: 0 4px 12px rgba(109, 40, 217, 0.4);\r
}\r
.recharge-btn svg { width: 14px; height: 14px; }\r
\r
.theme-toggle-btn {\r
  border-color: var(--line);\r
  background: var(--paper);\r
  color: var(--ink-secondary);\r
}\r
.theme-toggle-btn:hover {\r
  color: #f59e0b;\r
}\r
\r
/* Pre-header estilo APIBrasil */\r
.catalog-pre-header {\r
  margin-bottom: 20px;\r
}\r
.pre-eyebrow {\r
  display: block;\r
  margin-bottom: 4px;\r
  color: var(--subtle);\r
  font-size: 10px;\r
  font-weight: 800;\r
  letter-spacing: 1.4px;\r
  text-transform: uppercase;\r
}\r
.catalog-pre-title {\r
  margin: 0;\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
  font-family: Manrope, sans-serif;\r
  font-size: 28px;\r
  font-weight: 800;\r
  letter-spacing: -0.02em;\r
  color: var(--ink);\r
}\r
.title-dollar {\r
  display: grid;\r
  width: 32px;\r
  height: 32px;\r
  place-items: center;\r
  border-radius: 8px;\r
  background: linear-gradient(135deg, #ede9fe 0%, #ddd6fe 100%);\r
  color: #7c3aed;\r
  font-size: 18px;\r
}\r
\r
/* Banner de Dica Dispens\xE1vel */\r
.tip-banner {\r
  display: flex;\r
  align-items: flex-start;\r
  gap: 14px;\r
  padding: 16px 18px;\r
  margin-bottom: 22px;\r
  border-radius: var(--radius-lg);\r
  background: linear-gradient(135deg, rgba(37, 99, 235, 0.08) 0%, rgba(59, 130, 246, 0.03) 100%);\r
  border: 1px solid rgba(59, 130, 246, 0.25);\r
}\r
.tip-icon {\r
  display: grid;\r
  flex: 0 0 auto;\r
  width: 32px;\r
  height: 32px;\r
  place-items: center;\r
  border-radius: 8px;\r
  background: rgba(59, 130, 246, 0.12);\r
  color: #2563eb;\r
}\r
.tip-icon svg { width: 17px; height: 17px; }\r
.tip-body {\r
  display: grid;\r
  gap: 3px;\r
  flex: 1;\r
}\r
.tip-body strong {\r
  color: var(--ink);\r
  font-size: 13px;\r
  font-weight: 700;\r
}\r
.tip-body span {\r
  color: var(--muted);\r
  font-size: 12px;\r
  line-height: 1.5;\r
}\r
.tip-close-btn {\r
  display: grid;\r
  flex: 0 0 auto;\r
  width: 26px;\r
  height: 26px;\r
  place-items: center;\r
  padding: 0;\r
  border: 0;\r
  background: transparent;\r
  color: var(--subtle);\r
  cursor: pointer;\r
  border-radius: 4px;\r
  transition: all 0.16s ease;\r
}\r
.tip-close-btn:hover {\r
  background: rgba(0, 0, 0, 0.05);\r
  color: var(--ink);\r
}\r
\r
/* Dois Cards de Modelo: Cr\xE9dito vs Assinatura */\r
.billing-models-grid {\r
  display: grid;\r
  grid-template-columns: 1fr 1fr;\r
  gap: 18px;\r
  margin-bottom: 28px;\r
}\r
.model-card {\r
  display: flex;\r
  flex-direction: column;\r
  padding: 24px;\r
  border-radius: var(--radius-xl);\r
  background: var(--paper);\r
  border: 1px solid var(--line);\r
  box-shadow: var(--shadow-sm);\r
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);\r
}\r
.model-card:hover {\r
  transform: translateY(-2px);\r
  box-shadow: var(--shadow-md);\r
  border-color: var(--line-hover);\r
}\r
.credit-card {\r
  border-top: 3px solid #0284c7;\r
}\r
.sub-card {\r
  border-top: 3px solid #7c3aed;\r
}\r
\r
.model-card-header {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 10px;\r
  margin-bottom: 16px;\r
}\r
.model-badge {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 6px;\r
  padding: 3px 9px;\r
  border-radius: 4px;\r
  font-size: 10px;\r
  font-weight: 800;\r
  letter-spacing: 0.8px;\r
}\r
.model-badge.credit {\r
  background: #e0f2fe;\r
  color: #0369a1;\r
}\r
.model-badge.sub {\r
  background: #ede9fe;\r
  color: #6d28d9;\r
}\r
.model-badge svg { width: 13px; height: 13px; }\r
.model-sub {\r
  color: var(--subtle);\r
  font-size: 11.5px;\r
  font-weight: 600;\r
}\r
\r
.model-metric {\r
  margin-bottom: 10px;\r
}\r
.metric-label {\r
  display: block;\r
  color: var(--muted);\r
  font-size: 11px;\r
  font-weight: 600;\r
  margin-bottom: 2px;\r
}\r
.metric-val {\r
  display: block;\r
  font-family: Manrope, sans-serif;\r
  font-size: 32px;\r
  font-weight: 800;\r
  letter-spacing: -0.03em;\r
  color: var(--ink);\r
}\r
\r
.model-pitch {\r
  margin: 0 0 14px;\r
  color: var(--ink-secondary);\r
  font-size: 12.5px;\r
  line-height: 1.5;\r
}\r
.model-pitch strong { font-weight: 700; color: var(--ink); }\r
\r
.model-bullets {\r
  list-style: none;\r
  padding: 0;\r
  margin: 0 0 20px;\r
  display: grid;\r
  gap: 6px;\r
  color: var(--muted);\r
  font-size: 11.5px;\r
  line-height: 1.5;\r
}\r
\r
.model-actions {\r
  margin-top: auto;\r
  display: flex;\r
  align-items: center;\r
  gap: 14px;\r
  flex-wrap: wrap;\r
}\r
.cyan-pill {\r
  background: linear-gradient(135deg, #0284c7 0%, #0369a1 100%);\r
  color: #ffffff;\r
  border-radius: var(--radius-full);\r
  min-height: 38px;\r
  font-size: 12px;\r
  font-weight: 700;\r
  box-shadow: 0 2px 8px rgba(2, 132, 199, 0.25);\r
}\r
.cyan-pill:hover {\r
  background: linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%);\r
  transform: translateY(-1px);\r
}\r
.purple-pill {\r
  background: linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%);\r
  color: #ffffff;\r
  border-radius: var(--radius-full);\r
  min-height: 38px;\r
  font-size: 12px;\r
  font-weight: 700;\r
  box-shadow: 0 2px 8px rgba(124, 58, 237, 0.25);\r
}\r
.purple-pill:hover {\r
  background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);\r
  transform: translateY(-1px);\r
}\r
.text-link-btn {\r
  padding: 0;\r
  border: 0;\r
  background: transparent;\r
  color: var(--muted);\r
  font-size: 11.5px;\r
  font-weight: 600;\r
  cursor: pointer;\r
  text-decoration: underline;\r
  text-underline-offset: 3px;\r
  transition: color 0.16s ease;\r
}\r
.text-link-btn:hover { color: var(--ink); }\r
\r
/* Header da Se\xE7\xE3o do Cat\xE1logo */\r
.catalog-section-header {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  margin: 10px 0 16px;\r
}\r
.catalog-section-header h2 {\r
  margin: 0;\r
  font-family: Manrope, sans-serif;\r
  font-size: 20px;\r
  font-weight: 800;\r
  color: var(--ink);\r
}\r
.export-btn {\r
  border: 1px solid var(--line);\r
  background: var(--paper);\r
  color: var(--ink-secondary);\r
}\r
.export-btn:hover { background: #f4f6f4; color: var(--ink); }\r
\r
/* Tabs de Modelo de Cobran\xE7a */\r
.billing-mode-tabs {\r
  display: flex;\r
  padding: 3px;\r
  border-radius: var(--radius-md);\r
  background: #f1f5f2;\r
  border: 1px solid var(--line);\r
}\r
.mode-tab {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 5px;\r
  height: 34px;\r
  padding: 0 11px;\r
  border: 0;\r
  border-radius: 6px;\r
  background: transparent;\r
  color: var(--muted);\r
  font-size: 11.5px;\r
  font-weight: 600;\r
  cursor: pointer;\r
  transition: all 0.14s ease;\r
}\r
.mode-tab:hover { color: var(--ink); }\r
.mode-tab.is-active {\r
  background: var(--paper);\r
  color: var(--ink);\r
  box-shadow: var(--shadow-xs);\r
}\r
.mode-tab small {\r
  padding: 1px 5px;\r
  border-radius: var(--radius-full);\r
  background: rgba(0, 0, 0, 0.05);\r
  font-size: 9.5px;\r
}\r
\r
/* Badges e Pre\xE7o Duplo nos Cards */\r
.badge-novo {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 3px;\r
  padding: 2.5px 7px;\r
  border-radius: 6px;\r
  background: #d1fae5;\r
  border: 1px solid #10b981;\r
  color: #064e3b;\r
  font-size: 9.5px;\r
  font-weight: 800;\r
  letter-spacing: 0.2px;\r
}\r
[data-theme="dark"] .badge-novo {\r
  background: rgba(16, 185, 129, 0.22);\r
  border-color: #10b981;\r
  color: #6ee7b7;\r
}\r
.price-thousand {\r
  color: var(--subtle);\r
  font-size: 10px;\r
  margin-top: 1px;\r
}\r
.api-card.clickable {\r
  cursor: pointer;\r
}\r
\r
/* Modal de Recarga */\r
.recharge-amounts {\r
  display: grid;\r
  grid-template-columns: repeat(3, 1fr);\r
  gap: 12px;\r
  margin: 18px 0;\r
}\r
.recharge-option {\r
  display: grid;\r
  place-items: center;\r
  gap: 3px;\r
  padding: 14px 10px;\r
  border-radius: var(--radius-lg);\r
  border: 1.5px solid var(--line);\r
  background: var(--paper);\r
  color: var(--ink);\r
  cursor: pointer;\r
  transition: all 0.16s ease;\r
}\r
.recharge-option:hover {\r
  border-color: #7c3aed;\r
  background: #faf5ff;\r
}\r
.recharge-option.active {\r
  border-color: #7c3aed;\r
  background: #f5f3ff;\r
  box-shadow: 0 0 0 2px rgba(124, 58, 237, 0.2);\r
}\r
.recharge-option span {\r
  font-size: 14px;\r
  font-weight: 800;\r
  color: var(--ink);\r
}\r
.recharge-option small {\r
  color: var(--muted);\r
  font-size: 10px;\r
}\r
\r
.payment-methods-grid {\r
  display: grid;\r
  grid-template-columns: 1fr 1fr;\r
  gap: 12px;\r
  margin: 16px 0;\r
}\r
.pay-method {\r
  display: flex;\r
  align-items: center;\r
  gap: 12px;\r
  padding: 12px 14px;\r
  border-radius: var(--radius-md);\r
  border: 1px solid var(--line);\r
  background: #fbfcfb;\r
  cursor: pointer;\r
  transition: all 0.16s ease;\r
}\r
.pay-method:hover { border-color: var(--line-hover); }\r
.pay-method.selected {\r
  border-color: #059669;\r
  background: #f0fdf4;\r
}\r
[data-theme="dark"] .pay-method {\r
  background: #0f172a;\r
  border-color: #1e293b;\r
}\r
[data-theme="dark"] .pay-method.selected {\r
  background: rgba(16, 185, 129, 0.12);\r
  border-color: rgba(16, 185, 129, 0.35);\r
}\r
[data-theme="dark"] .recharge-option {\r
  background: #0f172a;\r
  border-color: #1e293b;\r
}\r
[data-theme="dark"] .recharge-option:hover {\r
  background: #1e293b;\r
}\r
[data-theme="dark"] .recharge-option.active {\r
  background: rgba(59, 130, 246, 0.15);\r
  border-color: #3b82f6;\r
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.25);\r
}\r
.pay-icon {\r
  display: grid;\r
  width: 32px;\r
  height: 32px;\r
  place-items: center;\r
  border-radius: 6px;\r
  background: rgba(0, 0, 0, 0.05);\r
  color: var(--ink);\r
}\r
.pay-icon svg { width: 17px; height: 17px; }\r
.pay-method strong {\r
  display: block;\r
  font-size: 11.5px;\r
  color: var(--ink);\r
}\r
.pay-method span {\r
  display: block;\r
  font-size: 10px;\r
  color: var(--muted);\r
}\r
\r
/* ==============================================================\r
   TEMA ESCURO NATIVO (MODO DARK COMPLETO)\r
   ============================================================== */\r
[data-theme="dark"] .topbar {\r
  background: rgba(11, 15, 25, 0.88);\r
  border-bottom-color: #1e293b;\r
}\r
[data-theme="dark"] .breadcrumb { color: #64748b; }\r
[data-theme="dark"] .breadcrumb svg { color: #475569; }\r
[data-theme="dark"] .environment {\r
  background: #111827;\r
  border-color: #1e293b;\r
  color: #94a3b8;\r
}\r
[data-theme="dark"] .balance-badge {\r
  background: #111827;\r
  border-color: #1e293b;\r
  color: #f8fafc;\r
}\r
[data-theme="dark"] .balance-badge strong { color: #f8fafc; }\r
[data-theme="dark"] .theme-toggle-btn,\r
[data-theme="dark"] .notification-button {\r
  background: #111827;\r
  border-color: #1e293b;\r
  color: #94a3b8;\r
}\r
[data-theme="dark"] .role-toggle {\r
  background: #111827;\r
  border-color: #1e293b;\r
  color: #cbd5e1;\r
}\r
[data-theme="dark"] .role-toggle:hover {\r
  background: #1e293b;\r
  color: #f8fafc;\r
}\r
\r
[data-theme="dark"] .tip-banner {\r
  background: linear-gradient(135deg, rgba(30, 58, 138, 0.25) 0%, rgba(17, 24, 39, 0.6) 100%);\r
  border-color: rgba(59, 130, 246, 0.35);\r
}\r
[data-theme="dark"] .tip-icon {\r
  background: rgba(59, 130, 246, 0.2);\r
  color: #60a5fa;\r
}\r
\r
[data-theme="dark"] .model-card {\r
  background: #111827;\r
  border-color: #1e293b;\r
}\r
[data-theme="dark"] .model-card:hover {\r
  border-color: #334155;\r
}\r
[data-theme="dark"] .model-badge.credit {\r
  background: rgba(14, 165, 233, 0.16);\r
  color: #38bdf8;\r
}\r
[data-theme="dark"] .model-badge.sub {\r
  background: rgba(139, 92, 246, 0.16);\r
  color: #a78bfa;\r
}\r
\r
[data-theme="dark"] .billing-mode-tabs {\r
  background: #0b0f19;\r
  border-color: #1e293b;\r
}\r
[data-theme="dark"] .mode-tab.is-active {\r
  background: #1e293b;\r
  color: #ffffff;\r
}\r
\r
[data-theme="dark"] .search-input,\r
[data-theme="dark"] .sort-select,\r
[data-theme="dark"] .filter-button,\r
[data-theme="dark"] .export-btn,\r
[data-theme="dark"] .category-chip {\r
  background: #111827;\r
  border-color: #1e293b;\r
  color: #cbd5e1;\r
}\r
[data-theme="dark"] .category-chip:hover {\r
  background: #1e293b;\r
  color: #ffffff;\r
}\r
[data-theme="dark"] .category-chip.is-selected {\r
  background: #38bdf8;\r
  border-color: #38bdf8;\r
  color: #0b0f19;\r
}\r
[data-theme="dark"] .search-shortcut kbd {\r
  background: #1e293b;\r
  border-color: #334155;\r
  color: #94a3b8;\r
}\r
\r
[data-theme="dark"] .api-card {\r
  background: #111827;\r
  border-color: #1e293b;\r
}\r
[data-theme="dark"] .api-card:hover {\r
  border-color: #334155;\r
}\r
[data-theme="dark"] .api-card.is-connected {\r
  background: linear-gradient(180deg, #111827 0%, #0d1a1f 100%);\r
  border-color: rgba(16, 185, 129, 0.35);\r
}\r
[data-theme="dark"] .endpoint-preview {\r
  background: #0b0f19;\r
  border-color: #1e293b;\r
}\r
[data-theme="dark"] .endpoint-preview code {\r
  color: #93c5fd;\r
}\r
[data-theme="dark"] .tag {\r
  background: #1e293b;\r
  border-color: #334155;\r
  color: #94a3b8;\r
}\r
[data-theme="dark"] .details-btn {\r
  background: #111827;\r
  border-color: #1e293b;\r
  color: #cbd5e1;\r
}\r
[data-theme="dark"] .details-btn:hover {\r
  background: #1e293b;\r
  color: #ffffff;\r
}\r
[data-theme="dark"] .card-footer {\r
  border-top-color: #1e293b;\r
}\r
\r
[data-theme="dark"] .stat,\r
[data-theme="dark"] .simple-panel,\r
[data-theme="dark"] .master-list,\r
[data-theme="dark"] .docs-row {\r
  background: #111827;\r
  border-color: #1e293b;\r
}\r
[data-theme="dark"] .table-head,\r
[data-theme="dark"] .master-table-head {\r
  background: #0b0f19;\r
  border-bottom-color: #1e293b;\r
}\r
[data-theme="dark"] .table-row,\r
[data-theme="dark"] .master-table-row {\r
  border-bottom-color: #1e293b;\r
}\r
[data-theme="dark"] .table-row:hover,\r
[data-theme="dark"] .master-table-row:hover {\r
  background: #162032;\r
}\r
\r
[data-theme="dark"] .modal {\r
  background: #111827;\r
  border-color: #1e293b;\r
  color: #f8fafc;\r
}\r
[data-theme="dark"] .modal-close {\r
  background: #1e293b;\r
  border-color: #334155;\r
  color: #f8fafc;\r
}\r
[data-theme="dark"] .endpoint-row,\r
[data-theme="dark"] .api-documentation {\r
  background: #0b0f19;\r
  border-color: #1e293b;\r
}\r
[data-theme="dark"] .modal-section,\r
[data-theme="dark"] .modal-footer-bar {\r
  border-top-color: #1e293b;\r
}\r
[data-theme="dark"] .field input,\r
[data-theme="dark"] .field select,\r
[data-theme="dark"] .field textarea {\r
  background: #0b0f19;\r
  border-color: #1e293b;\r
  color: #f8fafc;\r
}\r
[data-theme="dark"] .field label {\r
  color: #cbd5e1;\r
}\r
[data-theme="dark"] .field input::placeholder,\r
[data-theme="dark"] .field textarea::placeholder,\r
[data-theme="dark"] .search-input::placeholder {\r
  color: #64748b;\r
}\r
\r
[data-theme="dark"] .filter-check {\r
  background: #0b0f19;\r
  border-color: #1e293b;\r
}\r
[data-theme="dark"] .filter-check:hover {\r
  background: #162032;\r
  border-color: #334155;\r
}\r
[data-theme="dark"] .filter-check strong {\r
  color: #f8fafc;\r
}\r
[data-theme="dark"] .filter-check small {\r
  color: #94a3b8;\r
}\r
[data-theme="dark"] .filter-check input {\r
  accent-color: #10b981;\r
}\r
\r
[data-theme="dark"] .notification-empty {\r
  background: #0b0f19;\r
  border-color: #1e293b;\r
}\r
[data-theme="dark"] .notification-empty strong {\r
  color: #f8fafc;\r
}\r
[data-theme="dark"] .notification-empty span {\r
  color: #94a3b8;\r
}\r
\r
[data-theme="dark"] .account-summary {\r
  background: #0b0f19;\r
  border-color: #1e293b;\r
}\r
[data-theme="dark"] .account-summary strong {\r
  color: #f8fafc;\r
}\r
[data-theme="dark"] .account-summary span {\r
  color: #94a3b8;\r
}\r
\r
[data-theme="dark"] .empty-state {\r
  background: #111827;\r
  border-color: #1e293b;\r
}\r
[data-theme="dark"] .empty-state h2 {\r
  color: #f8fafc;\r
}\r
[data-theme="dark"] .empty-state p {\r
  color: #94a3b8;\r
}\r
\r
[data-theme="dark"] .quick-action {\r
  background: #111827;\r
  border-color: #1e293b;\r
}\r
[data-theme="dark"] .quick-action:hover {\r
  background: #162032;\r
  border-color: #334155;\r
}\r
[data-theme="dark"] .quick-action strong {\r
  color: #f8fafc;\r
}\r
[data-theme="dark"] .quick-action small {\r
  color: #94a3b8;\r
}\r
\r
[data-theme="dark"] .master-welcome {\r
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.12) 0%, rgba(15, 23, 42, 0.6) 100%);\r
  border-color: rgba(16, 185, 129, 0.25);\r
}\r
[data-theme="dark"] .master-welcome-icon {\r
  background: #111827;\r
  color: #34d399;\r
}\r
[data-theme="dark"] .master-welcome h2 {\r
  color: #f8fafc;\r
}\r
[data-theme="dark"] .master-welcome p {\r
  color: #94a3b8;\r
}\r
\r
[data-theme="dark"] .eyebrow {\r
  color: #bef264;\r
  background: rgba(163, 230, 53, 0.14);\r
  border-color: rgba(163, 230, 53, 0.35);\r
}\r
\r
[data-theme="dark"] .secondary-button {\r
  background: #111827;\r
  border-color: #334155;\r
  color: #cbd5e1;\r
}\r
[data-theme="dark"] .secondary-button:hover {\r
  background: #1e293b;\r
  border-color: #475569;\r
  color: #ffffff;\r
}\r
\r
[data-theme="dark"] .category-pill {\r
  background: #1e293b;\r
  border-color: #334155;\r
  color: #cbd5e1;\r
}\r
[data-theme="dark"] .category-pill.blue {\r
  background: rgba(30, 64, 175, 0.25);\r
  border-color: rgba(59, 130, 246, 0.45);\r
  color: #93c5fd;\r
}\r
[data-theme="dark"] .category-pill.coral {\r
  background: rgba(194, 65, 12, 0.25);\r
  border-color: rgba(249, 115, 22, 0.45);\r
  color: #fdba74;\r
}\r
[data-theme="dark"] .category-pill.lilac {\r
  background: rgba(109, 40, 217, 0.25);\r
  border-color: rgba(139, 92, 246, 0.45);\r
  color: #c4b5fd;\r
}\r
[data-theme="dark"] .category-pill.yellow {\r
  background: rgba(180, 83, 9, 0.25);\r
  border-color: rgba(245, 158, 11, 0.45);\r
  color: #fde047;\r
}\r
\r
[data-theme="dark"] .rating-val,\r
[data-theme="dark"] .rating {\r
  color: #f8fafc;\r
}\r
[data-theme="dark"] .rating-val small,\r
[data-theme="dark"] .rating small,\r
[data-theme="dark"] .price-thousand {\r
  color: #94a3b8;\r
}\r
[data-theme="dark"] .recharge-option {\r
  background: #111827;\r
  border-color: #1e293b;\r
}\r
[data-theme="dark"] .recharge-option:hover {\r
  background: #1e293b;\r
}\r
[data-theme="dark"] .recharge-option.active {\r
  background: #2e1065;\r
  border-color: #8b5cf6;\r
}\r
[data-theme="dark"] .pay-method {\r
  background: #0b0f19;\r
  border-color: #1e293b;\r
}\r
[data-theme="dark"] .toast {\r
  background: #111827;\r
  border-color: #10b981;\r
  color: #f8fafc;\r
}\r
[data-theme="dark"] .repo-link {\r
  background: #1e293b;\r
  border-color: #334155;\r
  color: #cbd5e1;\r
}\r
[data-theme="dark"] .repo-link.demo {\r
  background: rgba(2, 132, 199, 0.15);\r
  border-color: rgba(2, 132, 199, 0.35);\r
  color: #38bdf8;\r
}\r
[data-theme="dark"] .resource-badge.github {\r
  background: #1e293b;\r
  border-color: #475569;\r
  color: #f8fafc;\r
}\r
[data-theme="dark"] .resource-badge.demo {\r
  background: rgba(37, 99, 235, 0.2);\r
  border-color: rgba(59, 130, 246, 0.4);\r
  color: #93c5fd;\r
}\r
\r
/* Responsividade adicional */\r
@media (max-width: 900px) {\r
  .billing-models-grid { grid-template-columns: 1fr; }\r
  .balance-badge { display: none; }\r
  .api-list-row { grid-template-columns: 1fr; gap: 10px; }\r
  .list-col-endpoint, .list-col-perf { display: none; }\r
}\r
\r
/* Alternador de Layout Grade vs Lista */\r
.view-layout-toggle {\r
  display: flex;\r
  padding: 3px;\r
  border-radius: var(--radius-md);\r
  background: var(--paper);\r
  border: 1px solid var(--line);\r
  box-shadow: var(--shadow-xs);\r
}\r
.layout-toggle-btn {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 5px;\r
  height: 34px;\r
  padding: 0 10px;\r
  border: 0;\r
  border-radius: 6px;\r
  background: transparent;\r
  color: var(--muted);\r
  font-size: 11px;\r
  font-weight: 700;\r
  cursor: pointer;\r
  transition: all 0.14s ease;\r
}\r
.layout-toggle-btn svg { width: 14px; height: 14px; }\r
.layout-toggle-btn:hover { color: var(--ink); }\r
.layout-toggle-btn.is-active {\r
  background: var(--forest-950);\r
  color: #ffffff;\r
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.18);\r
}\r
[data-theme="dark"] .layout-toggle-btn.is-active {\r
  background: #38bdf8;\r
  color: #0b0f19;\r
}\r
\r
/* Modo Lista Compacta */\r
.api-list-view {\r
  display: grid;\r
  gap: 10px;\r
}\r
.api-list-row {\r
  display: grid;\r
  grid-template-columns: 2fr 1.6fr 0.9fr 1.2fr auto;\r
  align-items: center;\r
  gap: 16px;\r
  padding: 13px 18px;\r
  border-radius: 10px;\r
  background: var(--paper);\r
  border: 1px solid var(--line);\r
  box-shadow: var(--shadow-xs);\r
  cursor: pointer;\r
  transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1);\r
}\r
.api-list-row:hover {\r
  transform: translateY(-2px);\r
  border-color: #cbd8cf;\r
  box-shadow: var(--shadow-md);\r
}\r
.api-list-row.is-connected {\r
  border-color: rgba(16, 185, 129, 0.35);\r
  background: linear-gradient(90deg, #ffffff 0%, #f9fdfa 100%);\r
}\r
[data-theme="dark"] .api-list-row.is-connected {\r
  background: linear-gradient(90deg, #111827 0%, #0d1a1f 100%);\r
}\r
\r
.list-col-main {\r
  display: flex;\r
  align-items: center;\r
  gap: 12px;\r
  min-width: 0;\r
}\r
.api-glyph.sm {\r
  width: 36px;\r
  height: 36px;\r
  border-radius: 8px;\r
}\r
.api-glyph.sm svg { width: 18px; height: 18px; }\r
.list-info { min-width: 0; }\r
.list-title-row {\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
  margin-bottom: 3px;\r
  flex-wrap: wrap;\r
}\r
.list-title-row strong {\r
  font-family: Manrope, sans-serif;\r
  font-size: 14.5px;\r
  font-weight: 700;\r
  color: var(--ink);\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
}\r
.badge-novo.sm {\r
  font-size: 9px;\r
  padding: 2px 6px;\r
  border-radius: 5px;\r
  background: #d1fae5;\r
  border: 1px solid #10b981;\r
  color: #064e3b;\r
  font-weight: 800;\r
}\r
[data-theme="dark"] .badge-novo.sm {\r
  background: rgba(16, 185, 129, 0.22);\r
  border-color: #10b981;\r
  color: #6ee7b7;\r
}\r
.category-pill.sm {\r
  font-size: 9px;\r
  padding: 2px 7px;\r
  border-radius: 5px;\r
  font-weight: 700;\r
}\r
.list-desc {\r
  margin: 0;\r
  color: var(--muted);\r
  font-size: 11.5px;\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
}\r
.list-col-endpoint {\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
  padding: 6px 10px;\r
  border-radius: 6px;\r
  background: #f8faf8;\r
  border: 1px solid var(--line-light);\r
  font-family: "JetBrains Mono", monospace;\r
  font-size: 11px;\r
  overflow: hidden;\r
}\r
.list-col-endpoint code {\r
  color: var(--ink-secondary);\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
}\r
.list-col-perf {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 4px;\r
}\r
.rating-val.sm { font-size: 10px; }\r
.list-col-price {\r
  display: flex;\r
  flex-direction: column;\r
}\r
.list-price-main strong {\r
  font-size: 14px;\r
  color: var(--ink);\r
  font-weight: 800;\r
}\r
.list-price-main small { color: var(--muted); font-size: 10px; }\r
.list-thousand {\r
  color: var(--subtle);\r
  font-size: 9.5px;\r
}\r
.list-col-actions {\r
  display: flex;\r
  align-items: center;\r
  gap: 6px;\r
}\r
.action-btn.sm {\r
  min-height: 31px;\r
  padding: 0 10px;\r
  border-radius: 7px;\r
  font-size: 11px;\r
}\r
\r
/* Snippets Multi-Linguagem no Playground */\r
.snippet-lang-tabs {\r
  display: flex;\r
  gap: 4px;\r
  padding: 2px;\r
  background: rgba(255, 255, 255, 0.05);\r
  border-radius: var(--radius-sm);\r
}\r
.snippet-tab {\r
  padding: 3px 8px;\r
  border: 0;\r
  border-radius: 4px;\r
  background: transparent;\r
  color: #8da499;\r
  font-family: "JetBrains Mono", monospace;\r
  font-size: 10.5px;\r
  font-weight: 600;\r
  cursor: pointer;\r
  transition: all 0.14s ease;\r
}\r
.snippet-tab:hover { color: #ffffff; }\r
.snippet-tab.is-active {\r
  background: rgba(163, 230, 53, 0.18);\r
  color: var(--mint);\r
  font-weight: 700;\r
}\r
.snippet-code-box {\r
  padding: 12px 14px;\r
  background: #080f0e;\r
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);\r
}\r
.snippet-pre {\r
  margin: 0;\r
  font-family: "JetBrains Mono", monospace;\r
  font-size: 11px;\r
  line-height: 1.6;\r
  color: #e6ede9;\r
  overflow-x: auto;\r
  scrollbar-width: thin;\r
}\r
\r
/* Gr\xE1fico Anal\xEDtico de Consumo */\r
.analytics-card {\r
  margin: 20px 0 28px;\r
  padding: 24px;\r
  border-radius: var(--radius-xl);\r
  background: var(--paper);\r
  border: 1px solid var(--line);\r
  box-shadow: var(--shadow-sm);\r
}\r
.analytics-header {\r
  display: flex;\r
  align-items: flex-start;\r
  justify-content: space-between;\r
  gap: 16px;\r
  margin-bottom: 24px;\r
  flex-wrap: wrap;\r
}\r
.analytics-header h3 {\r
  margin: 0 0 3px;\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
  font-family: Manrope, sans-serif;\r
  font-size: 16px;\r
  font-weight: 800;\r
  color: var(--ink);\r
}\r
.analytics-header h3 svg { color: #10b981; }\r
.analytics-header p {\r
  margin: 0;\r
  color: var(--muted);\r
  font-size: 12px;\r
}\r
.chart-badges {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
}\r
.badge-status-ok {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 6px;\r
  padding: 4px 10px;\r
  border-radius: var(--radius-full);\r
  background: #ecfdf5;\r
  border: 1px solid rgba(16, 185, 129, 0.3);\r
  color: #065f46;\r
  font-size: 11px;\r
  font-weight: 700;\r
}\r
.badge-status-err {\r
  padding: 4px 10px;\r
  border-radius: var(--radius-full);\r
  background: #fef2f2;\r
  border: 1px solid rgba(239, 68, 68, 0.3);\r
  color: #991b1b;\r
  font-size: 11px;\r
  font-weight: 700;\r
}\r
.chart-bars-wrap {\r
  display: grid;\r
  grid-template-columns: repeat(7, 1fr);\r
  gap: 16px;\r
  align-items: flex-end;\r
  min-height: 180px;\r
  padding-top: 20px;\r
  border-bottom: 1px solid var(--line);\r
}\r
.chart-bar-col {\r
  display: flex;\r
  flex-direction: column;\r
  align-items: center;\r
  gap: 8px;\r
  height: 100%;\r
}\r
.bar-val {\r
  color: var(--subtle);\r
  font-family: "JetBrains Mono", monospace;\r
  font-size: 10px;\r
  font-weight: 600;\r
}\r
.bar-track {\r
  position: relative;\r
  width: 100%;\r
  max-width: 48px;\r
  flex: 1;\r
  display: flex;\r
  align-items: flex-end;\r
  border-radius: 8px 8px 0 0;\r
  background: #f1f5f2;\r
  overflow: hidden;\r
}\r
[data-theme="dark"] .bar-track { background: #1e293b; }\r
.bar-fill {\r
  width: 100%;\r
  border-radius: 8px 8px 0 0;\r
  background: linear-gradient(180deg, #10b981 0%, #059669 100%);\r
  transition: height 0.6s cubic-bezier(0.16, 1, 0.3, 1);\r
  box-shadow: 0 0 10px rgba(16, 185, 129, 0.35);\r
}\r
.chart-bar-col:last-child .bar-fill {\r
  background: linear-gradient(180deg, #a3e635 0%, #84cc16 100%);\r
  box-shadow: 0 0 12px var(--mint-glow);\r
}\r
.bar-day {\r
  margin-top: 6px;\r
  color: var(--muted);\r
  font-size: 11px;\r
  font-weight: 600;\r
}\r
\r
/* Floating AI Widget (Estilo APIBrasil) */\r
.ai-widget-container {\r
  position: fixed;\r
  z-index: 100;\r
  right: 28px;\r
  bottom: 28px;\r
}\r
.ai-fab-btn {\r
  position: relative;\r
  display: grid;\r
  place-items: center;\r
  width: 54px;\r
  height: 54px;\r
  border-radius: 50%;\r
  border: 1.5px solid rgba(255, 255, 255, 0.3);\r
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);\r
  color: #ffffff;\r
  cursor: pointer;\r
  box-shadow: 0 8px 24px rgba(16, 185, 129, 0.4), 0 2px 6px rgba(0, 0, 0, 0.15);\r
  transition: all 0.22s cubic-bezier(0.16, 1, 0.3, 1);\r
}\r
.ai-fab-btn:hover {\r
  transform: scale(1.08) translateY(-2px);\r
  box-shadow: 0 12px 32px rgba(16, 185, 129, 0.55);\r
}\r
.ai-fab-btn svg { width: 24px; height: 24px; }\r
.ai-fab-dot {\r
  position: absolute;\r
  top: 3px;\r
  right: 3px;\r
  width: 11px;\r
  height: 11px;\r
  border-radius: 50%;\r
  background: #a3e635;\r
  border: 2px solid #059669;\r
}\r
\r
.ai-chat-popover {\r
  position: absolute;\r
  bottom: 68px;\r
  right: 0;\r
  width: 370px;\r
  max-width: calc(100vw - 36px);\r
  border-radius: var(--radius-xl);\r
  background: var(--paper);\r
  border: 1px solid var(--line);\r
  box-shadow: var(--shadow-xl);\r
  overflow: hidden;\r
  animation: modalScale 0.2s cubic-bezier(0.16, 1, 0.3, 1);\r
}\r
.ai-chat-popover[hidden] { display: none; }\r
.ai-chat-header {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  padding: 14px 16px;\r
  background: linear-gradient(135deg, #0e1c19 0%, #162a26 100%);\r
  color: #ffffff;\r
}\r
.ai-header-info {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
}\r
.ai-avatar {\r
  display: grid;\r
  width: 32px;\r
  height: 32px;\r
  place-items: center;\r
  border-radius: 8px;\r
  background: rgba(16, 185, 129, 0.25);\r
  color: var(--mint);\r
}\r
.ai-avatar svg { width: 17px; height: 17px; }\r
.ai-header-info strong {\r
  display: block;\r
  font-size: 13px;\r
  font-weight: 700;\r
}\r
.ai-header-info span {\r
  display: flex;\r
  align-items: center;\r
  gap: 5px;\r
  color: #8da499;\r
  font-size: 10px;\r
}\r
.pulse-dot {\r
  width: 6px;\r
  height: 6px;\r
  border-radius: 50%;\r
  background: #10b981;\r
  box-shadow: 0 0 6px #10b981;\r
}\r
.ai-close-btn { color: #8da499; }\r
.ai-close-btn:hover { background: rgba(255, 255, 255, 0.1); color: #fff; }\r
\r
.ai-chat-body {\r
  padding: 16px;\r
  max-height: 340px;\r
  overflow-y: auto;\r
  display: flex;\r
  flex-direction: column;\r
  gap: 12px;\r
  background: var(--canvas);\r
}\r
.ai-bubble {\r
  padding: 11px 14px;\r
  border-radius: 12px;\r
  font-size: 12px;\r
  line-height: 1.5;\r
  max-width: 90%;\r
}\r
.ai-bubble.bot {\r
  background: var(--paper);\r
  border: 1px solid var(--line);\r
  color: var(--ink);\r
  align-self: flex-start;\r
  box-shadow: var(--shadow-xs);\r
}\r
.ai-bubble.user {\r
  background: #10b981;\r
  color: #ffffff;\r
  align-self: flex-end;\r
  font-weight: 600;\r
}\r
.ai-bubble p { margin: 0; }\r
\r
.ai-suggestions {\r
  display: grid;\r
  gap: 6px;\r
  margin-top: 4px;\r
}\r
.ai-sug-btn {\r
  display: block;\r
  width: 100%;\r
  padding: 8px 10px;\r
  border-radius: var(--radius-md);\r
  border: 1px solid var(--line);\r
  background: var(--paper);\r
  color: var(--ink-secondary);\r
  font-size: 11px;\r
  text-align: left;\r
  cursor: pointer;\r
  transition: all 0.16s ease;\r
}\r
.ai-sug-btn:hover {\r
  background: #f1f5f2;\r
  border-color: var(--line-hover);\r
  color: var(--ink);\r
  transform: translateX(2px);\r
}\r
[data-theme="dark"] .ai-sug-btn:hover {\r
  background: #1e293b;\r
}\r
\r
.ai-recommendation-card {\r
  margin-top: 8px;\r
  padding: 10px;\r
  border-radius: 8px;\r
  background: #f8faf8;\r
  border: 1px solid var(--line-light);\r
}\r
[data-theme="dark"] .ai-recommendation-card { background: #0b0f19; border-color: #1e293b; }\r
.ai-rec-top {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  margin-bottom: 4px;\r
}\r
.ai-rec-top strong { font-size: 12px; color: var(--ink); }\r
.ai-rec-top span { font-size: 10.5px; color: #10b981; font-weight: 700; }\r
.ai-recommendation-card p {\r
  font-size: 10.5px;\r
  color: var(--muted);\r
  margin-bottom: 6px;\r
}\r
.ai-recommendation-card code {\r
  display: block;\r
  padding: 3px 6px;\r
  margin-bottom: 8px;\r
  border-radius: 4px;\r
  background: var(--forest-950);\r
  color: var(--mint);\r
  font-family: "JetBrains Mono", monospace;\r
  font-size: 10px;\r
}\r
\r
.ai-chat-footer {\r
  display: flex;\r
  gap: 8px;\r
  padding: 12px;\r
  background: var(--paper);\r
  border-top: 1px solid var(--line);\r
}\r
.ai-chat-footer input {\r
  flex: 1;\r
  height: 38px;\r
  padding: 0 12px;\r
  border: 1px solid var(--line);\r
  border-radius: var(--radius-md);\r
  background: var(--canvas);\r
  color: var(--ink);\r
  font-size: 12px;\r
}\r
.ai-chat-footer input:focus {\r
  border-color: #10b981;\r
  outline: none;\r
}\r
.ai-send-btn {\r
  display: grid;\r
  place-items: center;\r
  width: 38px;\r
  height: 38px;\r
  border: 0;\r
  border-radius: var(--radius-md);\r
  background: #10b981;\r
  color: #ffffff;\r
  cursor: pointer;\r
  transition: all 0.16s ease;\r
}\r
.ai-send-btn:hover {\r
  background: #059669;\r
}\r
.ai-send-btn svg { width: 16px; height: 16px; }\r
\r
.toast {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  min-width: 250px;\r
  padding: 14px 16px;\r
  border: 1px solid rgba(16, 185, 129, 0.3);\r
  border-radius: var(--radius-md);\r
  background: #ffffff;\r
  box-shadow: var(--shadow-lg);\r
  color: var(--forest-950);\r
  font-size: 12px;\r
  font-weight: 600;\r
  animation: toast-in 0.22s cubic-bezier(0.16, 1, 0.3, 1);\r
}\r
.toast svg { width: 18px; height: 18px; color: #10b981; }\r
@keyframes toast-in { from { opacity: 0; transform: translateY(10px) scale(0.96); } to { opacity: 1; transform: translateY(0) scale(1); } }\r
\r
/* ==============================================================\r
   BARRA DE NAVEGA\xC7\xC3O INFERIOR MOBILE & MENU LATERAL (DRAWER)\r
   ============================================================== */\r
.mobile-bottom-nav {\r
  display: none;\r
}\r
.mobile-hamburger-btn {\r
  display: none;\r
  width: 36px;\r
  height: 36px;\r
  border-radius: var(--radius-md);\r
  background: var(--paper);\r
  border: 1px solid var(--line);\r
  color: var(--ink);\r
  place-items: center;\r
  cursor: pointer;\r
  margin-right: 8px;\r
  flex-shrink: 0;\r
  transition: all 0.15s ease;\r
}\r
.mobile-hamburger-btn:hover {\r
  background: var(--paper-elevated);\r
}\r
.sidebar-drawer-backdrop {\r
  position: fixed;\r
  inset: 0;\r
  z-index: 98;\r
  background: rgba(0, 0, 0, 0.65);\r
  backdrop-filter: blur(4px);\r
  -webkit-backdrop-filter: blur(4px);\r
  transition: opacity 0.2s ease;\r
}\r
.sidebar-drawer-backdrop[hidden] {\r
  display: none !important;\r
}\r
.sidebar-drawer-close {\r
  display: none;\r
  position: absolute;\r
  top: 14px;\r
  right: 14px;\r
  width: 32px;\r
  height: 32px;\r
  border-radius: 6px;\r
  background: rgba(255, 255, 255, 0.08);\r
  border: 1px solid rgba(255, 255, 255, 0.12);\r
  color: #fff;\r
  place-items: center;\r
  cursor: pointer;\r
}\r
\r
@media (max-width: 768px) {\r
  body {\r
    padding-bottom: 74px !important; /* Espa\xE7o para n\xE3o cobrir o conte\xFAdo */\r
  }\r
\r
  /* Sidebar transforma-se em gaveta m\xF3vel (Drawer) */
  .sidebar {
    position: fixed !important;
    top: 0 !important;
    left: -320px !important;
    bottom: 0 !important;
    width: 285px !important;
    max-width: 85vw !important;
    z-index: 100 !important;
    transform: none !important;
    transition: left 0.25s cubic-bezier(0.16, 1, 0.3, 1) !important;
    display: flex !important;
    box-shadow: var(--shadow-xl) !important;
  }
  .sidebar.is-open {
    left: 0 !important;
    transform: none !important;
  }\r
  .mobile-hamburger-btn {\r
    display: grid !important;\r
  }\r
  .sidebar-drawer-close {\r
    display: grid !important;\r
  }\r
\r
  .mobile-bottom-nav {\r
    position: fixed;\r
    z-index: 90;\r
    bottom: 0;\r
    left: 0;\r
    right: 0;\r
    height: 64px;\r
    display: flex;\r
    justify-content: space-around;\r
    align-items: center;\r
    background: rgba(255, 255, 255, 0.94);\r
    backdrop-filter: blur(20px) saturate(180%);\r
    -webkit-backdrop-filter: blur(20px) saturate(180%);\r
    border-top: 1px solid var(--line);\r
    box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.06);\r
    padding: 0 4px;\r
  }\r
\r
  [data-theme="dark"] .mobile-bottom-nav {\r
    background: rgba(17, 24, 39, 0.94);\r
    border-top-color: #1e293b;\r
    box-shadow: 0 -4px 25px rgba(0, 0, 0, 0.5);\r
  }\r
\r
  .mobile-nav-item {\r
    position: relative;\r
    display: flex;\r
    flex-direction: column;\r
    align-items: center;\r
    justify-content: center;\r
    gap: 4px;\r
    height: 100%;\r
    flex: 1;\r
    padding: 6px 2px;\r
    background: transparent;\r
    border: 0;\r
    color: var(--muted);\r
    font-size: 10px;\r
    font-weight: 600;\r
    text-decoration: none;\r
    cursor: pointer;\r
    transition: all 0.15s ease;\r
  }\r
  .mobile-nav-item svg {\r
    width: 20px;\r
    height: 20px;\r
    transition: transform 0.15s ease, color 0.15s ease;\r
  }\r
  .mobile-nav-item:hover, .mobile-nav-item:active {\r
    color: var(--ink);\r
  }\r
  .mobile-nav-item.is-active {\r
    color: #10b981;\r
    font-weight: 800;\r
  }\r
  [data-theme="dark"] .mobile-nav-item.is-active {\r
    color: var(--mint);\r
  }\r
  .mobile-nav-item.is-active svg {\r
    color: #10b981;\r
    transform: translateY(-2px);\r
  }\r
  [data-theme="dark"] .mobile-nav-item.is-active svg {\r
    color: var(--mint);\r
  }\r
\r
  .mobile-badge-count {\r
    position: absolute;\r
    top: 6px;\r
    right: calc(50% - 18px);\r
    min-width: 15px;\r
    height: 15px;\r
    padding: 0 4px;\r
    border-radius: 999px;\r
    background: #10b981;\r
    color: #ffffff;\r
    font-size: 8.5px;\r
    font-weight: 800;\r
    display: grid;\r
    place-items: center;\r
    box-shadow: 0 1px 4px rgba(16, 185, 129, 0.4);\r
  }\r
\r
  /* Reposiciona o bot\xE3o flutuante de IA no mobile para n\xE3o sobrepor a barra */\r
  .ai-widget-container {\r
    bottom: 80px;\r
    right: 18px;\r
  }\r
  .ai-fab-btn {\r
    width: 48px;\r
    height: 48px;\r
  }\r
  .ai-fab-btn svg {\r
    width: 20px;\r
    height: 20px;\r
  }\r
  .ai-chat-popover {\r
    bottom: 60px;\r
    right: 0;\r
    width: calc(100vw - 32px);\r
    max-height: 70vh;\r
  }\r
\r
  /* Ajustes gerais de layout mobile */\r
  .app-shell {\r
    grid-template-columns: 1fr !important;\r
  }\r
  .topbar {\r
    position: sticky;\r
    top: 0;\r
    height: 56px;\r
    padding: 0 12px;\r
    border-bottom: 1px solid var(--line);\r
    z-index: 40;\r
    width: 100%;\r
    box-sizing: border-box;\r
    overflow: hidden;\r
  }\r
  .breadcrumb {\r
    font-size: 13px;\r
    white-space: nowrap;\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    max-width: 45%;\r
  }\r
  .breadcrumb span, .breadcrumb svg {\r
    display: none !important;\r
  }\r
  .breadcrumb strong {\r
    display: inline-block;\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
  }\r
  .environment {\r
    display: none !important;\r
  }\r
  .role-toggle {\r
    display: none !important;\r
  }\r
  .balance-badge {\r
    display: none !important;\r
  }\r
  .notification-button {\r
    display: none !important;\r
  }\r
  .topbar-actions {\r
    gap: 6px !important;\r
    flex-shrink: 0;\r
  }\r
  .recharge-btn {\r
    padding: 0 10px !important;\r
    min-height: 32px !important;\r
    font-size: 11px !important;\r
  }\r
  .topbar-login-btn {\r
    padding: 0 10px !important;\r
    min-height: 32px !important;\r
    font-size: 11px !important;\r
  }\r
  .content-wrap {\r
    padding: 16px 12px 32px;\r
    width: 100%;\r
    box-sizing: border-box;\r
  }\r
\r
  /* Modais e Pain\xE9is Mobile */\r
  .modal {\r
    width: calc(100vw - 20px) !important;\r
    max-width: calc(100vw - 20px) !important;\r
    padding: 18px 14px !important;\r
    max-height: 92vh !important;\r
    margin: 10px auto !important;\r
  }\r
  .recharge-amounts {\r
    grid-template-columns: 1fr !important;\r
    gap: 8px !important;\r
  }\r
  .payment-methods-grid {\r
    grid-template-columns: 1fr !important;\r
    gap: 8px !important;\r
  }\r
  .playground-split {\r
    grid-template-columns: 1fr !important;\r
    gap: 16px !important;\r
  }\r
  .plate-render-svg-wrap {\r
    max-width: 100% !important;\r
  }\r
  .card-actions {\r
    grid-template-columns: 1fr !important;\r
  }\r
\r
  /* Cards e bot\xF5es mais confort\xE1veis para toque no celular */\r
  .billing-models-grid {\r
    grid-template-columns: 1fr;\r
    gap: 14px;\r
  }\r
  .catalog-toolbar {\r
    flex-direction: column;\r
    gap: 10px;\r
  }\r
  .toolbar-right {\r
    width: 100%;\r
    justify-content: space-between;\r
    overflow-x: auto;\r
  }\r
  .category-row {\r
    padding-bottom: 8px;\r
  }\r
  .category-chip {\r
    padding: 0 12px;\r
    font-size: 11px;\r
  }\r
  .api-card {\r
    padding: 18px;\r
  }\r
  .developer-hero {\r
    padding: 22px 18px;\r
    gap: 18px;\r
  }\r
  .hero-features {\r
    grid-template-columns: 1fr;\r
    gap: 8px;\r
  }\r
  .code-terminal {\r
    font-size: 10.5px;\r
  }\r
}\r
\r
/* Responsividade Aprimorada */\r
@media (max-width: 1200px) {\r
  .content-wrap { padding: 24px 20px 48px; }\r
  .topbar { padding: 0 20px; }\r
}\r
\r
@media (max-width: 760px) {\r
  .page-heading { align-items: flex-start; flex-direction: column; gap: 14px; margin-bottom: 20px; }\r
  h1 { font-size: 24px; }\r
  .catalog-toolbar { align-items: stretch; flex-direction: column; gap: 10px; margin-top: 18px; }\r
  .search-wrap { width: 100%; }\r
  .api-grid { grid-template-columns: 1fr; }\r
  .dashboard-stats { gap: 10px; }\r
  .stat { padding: 14px 12px; }\r
  .stat strong { font-size: 18px; }\r
  .table-panel { overflow-x: auto; }\r
  .table-row { min-width: 620px; }\r
  .master-table-row { min-width: 570px; }\r
  .master-welcome { align-items: flex-start; flex-wrap: wrap; }\r
  .master-welcome .secondary-button { margin-left: 0; margin-top: 10px; }\r
  .quick-actions { grid-template-columns: 1fr; }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  *, *::before, *::after {\r
    scroll-behavior: auto !important;\r
    animation-duration: 0.01ms !important;\r
    animation-iteration-count: 1 !important;\r
    transition-duration: 0.01ms !important;\r
  }\r
}\r
\r
/* \u2500\u2500 Otimiza\xE7\xF5es para Telas Estreitas (<1024px) \u2500\u2500 */\r
@media (max-width: 1024px) {\r
  .app-shell {\r
    grid-template-columns: 1fr !important;\r
  }\r
  .sidebar {\r
    position: fixed !important;\r
    top: 0 !important;\r
    left: -320px !important;
    bottom: 0 !important;
    width: 285px !important;
    max-width: 85vw !important;
    z-index: 100 !important;
    transform: none !important;
    transition: left 0.25s cubic-bezier(0.16, 1, 0.3, 1) !important;
    display: flex !important;
    box-shadow: var(--shadow-xl) !important;
  }
  .sidebar.is-open {
    left: 0 !important;
    transform: none !important;
  }\r
  .mobile-hamburger-btn {\r
    display: grid !important;\r
  }\r
  .sidebar-drawer-close {\r
    display: grid !important;\r
  }\r
  .topbar {\r
    padding: 0 14px !important;\r
    height: 52px !important;\r
  }\r
  .environment, .role-toggle, .balance-badge {\r
    display: none !important;\r
  }\r
  .content-wrap {\r
    padding: 16px 14px 60px !important;\r
  }\r
  .developer-hero {\r
    grid-template-columns: 1fr !important;\r
    padding: 18px 16px !important;\r
    gap: 16px !important;\r
  }\r
  .hero-title {\r
    font-size: 20px !important;\r
  }\r
  .hero-description {\r
    font-size: 12px !important;\r
  }\r
  .hero-features {\r
    grid-template-columns: repeat(2, 1fr) !important;\r
    gap: 8px !important;\r
  }\r
  .hero-feature-item {\r
    padding: 8px 10px !important;\r
  }\r
  .hero-feature-item span {\r
    font-size: 11px !important;\r
  }\r
  .api-grid {\r
    grid-template-columns: 1fr !important;\r
    gap: 12px !important;\r
  }\r
  .api-card {\r
    padding: 14px 16px !important;\r
  }\r
\r
  /* Compacta\xE7\xE3o de P\xEDlulas e Terminais para Telas Estreitas */\r
  .category-chip {\r
    min-height: 28px !important;\r
    height: 28px !important;\r
    padding: 0 10px !important;\r
    font-size: 11px !important;\r
  }\r
  .action-btn {\r
    min-height: 32px !important;\r
    font-size: 11px !important;\r
  }\r
  .playground-console {\r
    padding: 12px !important;\r
    min-height: 180px !important;\r
  }\r
  .console-json, #console-output {\r
    color: #f8fafc !important;\r
    font-size: 11px !important;\r
  }\r
}\r
\r
/* Regras Globais de Terminal e Contraste */\r
.console-json, #console-output {\r
  color: #f8fafc !important;\r
  font-family: 'JetBrains Mono', monospace !important;\r
}\r
.sample-placa, .sample-chassi, .sample-renavam, .sample-boleto, .cat-btn, #btn-mode-mercosul, #btn-mode-antiga {\r
  min-height: 28px !important;\r
  height: 28px !important;\r
  line-height: 26px !important;\r
  padding: 0 10px !important;\r
  font-size: 11px !important;\r
  border-radius: 6px !important;\r
}\r
\r
/* ==============================================================\r
   REGRAS UNIVERSAIS DE RESPONSIVIDADE E ZERO-OVERFLOW (MOBILE & TABLET)\r
   ============================================================== */\r
html, body {\r
  max-width: 100vw;\r
  overflow-x: hidden;\r
}\r
\r
.playground-split {\r
  display: grid;\r
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);\r
  gap: 24px;\r
  width: 100%;\r
  min-width: 0;\r
}\r
\r
.playground-left,\r
.playground-right,\r
.tab-pane,\r
.card-dashboard,\r
.terminal-window {\r
  min-width: 0 !important;\r
  max-width: 100% !important;\r
  overflow: hidden;\r
}\r
\r
.specs-table {\r
  width: 100% !important;\r
  max-width: 100% !important;\r
  table-layout: fixed !important;\r
}\r
\r
.specs-table td {\r
  word-break: break-word !important;\r
  overflow-wrap: anywhere !important;\r
}\r
\r
.specs-table td.label-col {\r
  width: 40% !important;\r
}\r
\r
.specs-table td.val-col {\r
  width: 60% !important;\r
}\r
\r
.snippet-pre, .console-json, pre code {\r
  white-space: pre-wrap !important;\r
  word-break: break-all !important;\r
  overflow-x: auto !important;\r
  max-width: 100% !important;\r
}\r
\r
input[type="text"], input[type="password"], input[type="number"], select, textarea {\r
  max-width: 100% !important;\r
  box-sizing: border-box !important;\r
}\r
\r
@media (max-width: 1080px) {\r
  .playground-split {\r
    grid-template-columns: 1fr !important;\r
    gap: 18px !important;\r
  }\r
}\r
\r
\r
`;
export const HTML_INDEX = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>CpfValidator Pro \u2022 Super Validador Anycast & SINTEGRA</title>
  <link rel="icon" type="image/svg+xml" href="brand/cpf-mark.svg" />
  <meta name="description" content="Super Validador de Borda Anycast (<2ms): Valida\xE7\xE3o de CPF M\xF3dulo 11 da Receita Federal, Inscri\xE7\xE3o Estadual das 27 UFs (SINTEGRA/CONFAZ) e Inspe\xE7\xE3o Forense de IP." />
  
  
  <link href="" rel="stylesheet" />
  <link rel="stylesheet" href="styles.css?v=4.0.0" />
  <script>
    (function() {
      const savedTheme = localStorage.getItem('cpfvalidator.theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      document.documentElement.setAttribute('data-theme', savedTheme);
    })();
  <\/script>
  <script src=""><\/script>
  <style>
    svg.lucide, .lucide {
      width: 18px !important;
      height: 18px !important;
      stroke-width: 2 !important;
      display: inline-block;
      vertical-align: middle;
    }
    .nav-link svg, .nav-link .lucide {
      width: 18px !important;
      height: 18px !important;
    }
    .brand-mark svg {
      width: 22px !important;
      height: 22px !important;
    }
    .playground-split {
      display: grid;
      grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
      gap: 24px;
      margin-top: 24px;
      width: 100%;
      min-width: 0;
    }
    @media (max-width: 1100px) {
      .playground-split { grid-template-columns: 1fr !important; gap: 18px !important; }
    }
    .playground-left,
    .playground-right,
    .tab-pane,
    .card-dashboard,
    .terminal-window {
      min-width: 0 !important;
      max-width: 100% !important;
      overflow: hidden;
    }
    .specs-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 13px;
    }
    .specs-table tr {
      border-bottom: 1px solid var(--line-light);
    }
    .specs-table td {
      padding: 12px 16px;
      vertical-align: middle;
    }
    .specs-table td.label-col {
      color: var(--muted);
      font-weight: 600;
      width: 40%;
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.6px;
    }
    .specs-table td.val-col {
      color: var(--ink);
      font-weight: 700;
      text-align: right;
    }
    .tab-nav-bar {
      display: flex;
      gap: 8px;
      background: var(--paper-elevated, #f1f5f2);
      padding: 6px;
      border-radius: var(--radius-lg);
      border: 1px solid var(--line);
      margin-bottom: 24px;
      overflow-x: auto;
    }
    :root[data-theme="dark"] .tab-nav-bar {
      background: #0d1527;
      border-color: #1e293b;
    }
    .tab-nav-btn {
      flex: 1;
      min-height: 40px;
      padding: 0 18px;
      border: none;
      background: transparent;
      border-radius: var(--radius-md);
      font-size: 12.5px;
      font-weight: 600;
      color: var(--muted);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      white-space: nowrap;
      transition: all 0.16s ease;
    }
    .tab-nav-btn:hover {
      color: var(--ink);
      background: rgba(255, 255, 255, 0.05);
    }
    .tab-nav-btn.is-active {
      background: var(--paper);
      color: var(--ink);
      font-weight: 800;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);
    }
    :root[data-theme="dark"] .tab-nav-btn.is-active {
      background: #1e293b;
      color: #fff;
    }
    .status-badge-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 11px;
      border-radius: var(--radius-full);
      font-size: 11.5px;
      font-weight: 700;
      letter-spacing: 0.3px;
    }
    .status-badge-pill.green {
      background: rgba(16, 185, 129, 0.12);
      color: #10b981;
      border: 1px solid rgba(16, 185, 129, 0.3);
    }
    .status-badge-pill.red {
      background: rgba(239, 68, 68, 0.12);
      color: #ef4444;
      border: 1px solid rgba(239, 68, 68, 0.3);
    }
    .status-badge-pill.blue {
      background: rgba(59, 130, 246, 0.12);
      color: #3b82f6;
      border: 1px solid rgba(59, 130, 246, 0.3);
    }
    .terminal-window {
      background: #091311;
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: var(--radius-xl);
      overflow: hidden;
      box-shadow: var(--shadow-xl);
      display: flex;
      flex-direction: column;
    }
    .terminal-topbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 18px;
      background: rgba(255, 255, 255, 0.04);
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    }
    .terminal-dots {
      display: flex;
      gap: 7px;
    }
    .terminal-dot {
      width: 11px;
      height: 11px;
      border-radius: 50%;
    }
    .terminal-dot.red { background: #ef4444; }
    .terminal-dot.yellow { background: #f59e0b; }
    .terminal-dot.green { background: #10b981; }
    .card-dashboard {
      background: var(--paper);
      border: 1px solid var(--line);
      border-radius: var(--radius-xl);
      padding: 24px;
      box-shadow: var(--shadow-sm);
    }
  </style>
</head>
<body>
  <div class="sidebar-drawer-backdrop" id="sidebar-drawer-backdrop" hidden></div>
  <div class="app-shell">
    <!-- Sidebar CpfValidator Pro -->
    <aside class="sidebar" aria-label="Navega\xE7\xE3o principal">
      <button class="sidebar-drawer-close" id="sidebar-drawer-close" aria-label="Fechar menu lateral"><i data-lucide="x"></i></button>
      <a class="brand" href="#cpf" aria-label="CpfValidator Pro">
        <img src="brand/cpf-mark.svg" alt="CpfValidator Pro" style="width:38px;height:38px;border-radius:10px;object-fit:contain;background:var(--mint);padding:4px;box-shadow:0 4px 12px rgba(163,230,53,0.35);" />
        <span><strong>CpfValidator</strong><small>PRO API</small></span>
      </a>

      <nav class="primary-nav" id="primary-nav">
        <div class="nav-section-label">FUNCIONALIDADES</div>
        <button class="nav-link is-active" data-view="cpf">
          <i data-lucide="shield-check"></i> <span>Validador de CPF</span>
        </button>
        <button class="nav-link" data-view="ie">
          <i data-lucide="file-check"></i> <span>Inscri\xE7\xE3o Estadual (27 UFs)</span>
        </button>
        <button class="nav-link" data-view="inspector">
          <i data-lucide="cpu"></i> <span>ClientInspector (IP & WebGL)</span>
        </button>
        <button class="nav-link" data-view="docs">
          <i data-lucide="book-open"></i> <span>Documenta\xE7\xE3o REST</span>
        </button>

        <a class="nav-link" href="https://github.com/clepta2/cpfvalidator-pro" target="_blank" rel="noopener">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
          <span>GitHub do Projeto</span>
          <span class="nav-ext"><i data-lucide="arrow-up-right"></i></span>
        </a>
      </nav>

      <div class="sidebar-bottom">
        <div class="status-row">
          <span class="status-dot connected"></span>
          <span>Cloudflare Edge \xB7 &lt;2ms</span>
        </div>
        <div class="profile-row">
          <div class="avatar lg">CV</div>
          <div class="profile-copy">
            <strong>CpfValidator Pro</strong>
            <span>Super Validador Anycast</span>
          </div>
        </div>
        <div class="sidebar-version">v1.2.0 \xB7 M\xF3dulo 11 \xB7 SINTEGRA 27 UFs</div>
      </div>
    </aside>

    <!-- \xC1rea Principal -->
    <main class="main-area">
      <!-- Topbar Oficial -->
      <header class="topbar">
        <button class="mobile-hamburger-btn" id="mobile-hamburger-btn" aria-label="Abrir menu lateral"><i data-lucide="menu"></i></button>
        <div class="breadcrumb">
          <span>Workspace</span>
          <i data-lucide="chevron-right"></i>
          <span>Valida\xE7\xE3o & Seguran\xE7a</span>
          <i data-lucide="chevron-right"></i>
          <strong id="breadcrumb-title">Validador de CPF</strong>
        </div>
        <div class="topbar-actions">
          <span class="environment">
            <span class="status-dot connected"></span>
            Cloudflare Anycast Global (330+ Cidades)
          </span>
          <button class="icon-button theme-toggle-btn" id="theme-toggle-btn" aria-label="Alternar tema" title="Alternar tema claro/escuro">
            <i data-lucide="moon"></i>
          </button>
        </div>
      </header>

      <!-- Conte\xFAdo da P\xE1gina -->
      <div class="content-wrap">
        <div class="page-heading">
          <div>
            <p class="eyebrow">SUPER VALIDADOR DETERMIN\xC3\x8DSTICO DE BORDA</p>
            <h1>CpfValidator Pro \u2022 Console Oficial Anycast</h1>
            <p class="page-subtitle">
              Valida\xE7\xE3o matem\xE1tica de CPF (M\xF3dulo 11 da Receita Federal com dedu\xE7\xE3o de Regi\xE3o Fiscal), Inscri\xE7\xE3o Estadual das 27 UFs (SINTEGRA/CONFAZ) e inspe\xE7\xE3o forense de IP/User-Agent em menos de 2ms.
            </p>
          </div>
        </div>

        <!-- Cards de M\xE9tricas -->
        <div class="billing-models-grid" style="grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); margin-bottom: 26px;">
          <div class="model-card credit-card" style="padding:18px 22px;">
            <div class="model-card-header" style="margin-bottom:10px;">
              <span class="model-badge credit"><i data-lucide="shield-check"></i> M\xD3DULO 11 RFB</span>
            </div>
            <div style="font-size:20px;font-weight:800;color:var(--ink);margin-bottom:4px;">Receita Federal</div>
            <p style="font-size:12.5px;color:var(--muted);margin:0;line-height:1.45;">C\xE1lculo dos dois d\xEDgitos verificadores com pesos 10 e 11 e rejei\xE7\xE3o de repetidos.</p>
          </div>

          <div class="model-card subscription-card" style="padding:18px 22px;">
            <div class="model-card-header" style="margin-bottom:10px;">
              <span class="model-badge sub"><i data-lucide="file-check"></i> 27 UFS SINTEGRA</span>
            </div>
            <div style="font-size:20px;font-weight:800;color:var(--ink);margin-bottom:4px;">Inscri\xE7\xE3o Estadual</div>
            <p style="font-size:12.5px;color:var(--muted);margin:0;line-height:1.45;">Algoritmos oficiais das SEFAZ estaduais (M\xF3dulos 10, 11 e regras espec\xEDficas).</p>
          </div>

          <div class="model-card tier-card" style="padding:18px 22px;">
            <div class="model-card-header" style="margin-bottom:10px;">
              <span class="model-badge tier"><i data-lucide="zap"></i> SUB-2MS ANYCAST</span>
            </div>
            <div style="font-size:20px;font-weight:800;color:var(--ink);margin-bottom:4px;">Zero Lat\xEAncia</div>
            <p style="font-size:12.5px;color:var(--muted);margin:0;line-height:1.45;">Valida\xE7\xE3o determin\xEDstica pura sem depend\xEAncia externa, executada na mem\xF3ria RAM.</p>
          </div>
        </div>

        <!-- Abas -->
        <div class="tab-nav-bar">
          <button class="tab-nav-btn is-active" data-tab="cpf">
            <i data-lucide="shield-check"></i> <span>Validador & Gerador de CPF</span>
          </button>
          <button class="tab-nav-btn" data-tab="ie">
            <i data-lucide="file-check"></i> <span>Inscri\xE7\xE3o Estadual (SINTEGRA 27 UFs)</span>
          </button>
        </div>

        <!-- Playground Split-Screen de 2 Colunas -->
        <div class="playground-split">
          <!-- Coluna 1: Formul\xE1rio e Painel Visual -->
          <div class="playground-left">
            <!-- TAB 1: CPF -->
            <div id="section-cpf" class="tab-pane">
              <div class="card-dashboard">
                <div style="font-size:14px;font-weight:700;color:var(--ink);margin-bottom:8px;display:flex;align-items:center;justify-content:space-between;">
                  <span style="display:flex;align-items:center;gap:8px;">
                    <i data-lucide="search" style="color:var(--blue);"></i>
                    <span>Validar ou Gerar CPF Homologado</span>
                  </span>
                  <span class="status-badge-pill green">M\xF3dulo 11 Ativo</span>
                </div>
                <p style="font-size:12.5px;color:var(--muted);margin-bottom:16px;line-height:1.5;">
                  Digite um CPF para validar a integridade dos d\xEDgitos verificadores ou gere um CPF v\xE1lido para testes:
                </p>

                <div style="display:flex;gap:10px;margin-bottom:14px;flex-wrap:wrap;">
                  <input type="text" id="cpf-input" value="529.982.247-25" placeholder="529.982.247-25..." maxlength="14" style="flex:2;min-width:140px;height:44px;padding:0 14px;border:1px solid var(--line);border-radius:var(--radius-md);font-family:'JetBrains Mono',monospace;font-size:14px;font-weight:700;color:var(--ink);background:var(--paper);outline:none;" />
                  <button id="btn-exec-cpf" class="primary-button accent" style="height:44px;padding:0 18px;font-size:13px;font-weight:700;display:inline-flex;align-items:center;gap:7px;">
                    <i data-lucide="check"></i> <span>Validar CPF</span>
                  </button>
                  <button id="btn-gerar-cpf" class="secondary-button" style="height:44px;padding:0 16px;font-size:12.5px;font-weight:700;display:inline-flex;align-items:center;gap:7px;">
                    <i data-lucide="sparkles"></i> <span>Gerar V\xE1lido</span>
                  </button>
                </div>

                <div style="border:1px solid var(--line);border-radius:var(--radius-lg);overflow:hidden;background:var(--paper);margin-top:16px;">
                  <div style="padding:12px 16px;background:var(--paper-elevated,#f8fafc);border-bottom:1px solid var(--line);font-size:13px;font-weight:700;color:var(--ink);display:flex;align-items:center;gap:7px;">
                    <i data-lucide="clipboard-list"></i>
                    <span>Laudo de Valida\xE7\xE3o da Receita Federal</span>
                  </div>
                  <table class="specs-table">
                    <tbody>
                      <tr>
                        <td class="label-col">Status Matem\xE1tico</td>
                        <td class="val-col" id="val-cpf-status"><span class="status-badge-pill green">V\xC1LIDO</span></td>
                      </tr>
                      <tr>
                        <td class="label-col">CPF Formatado</td>
                        <td class="val-col" id="val-cpf-formatado" style="font-family:'JetBrains Mono',monospace;">529.982.247-25</td>
                      </tr>
                      <tr>
                        <td class="label-col">Regi\xE3o Fiscal (RFB)</td>
                        <td class="val-col" id="val-cpf-regiao">8\xC2\xAA Regi\xE3o Fiscal (S\xE3o Paulo)</td>
                      </tr>
                      <tr>
                        <td class="label-col">D\xEDgitos Verificadores</td>
                        <td class="val-col" id="val-cpf-dvs" style="font-family:'JetBrains Mono',monospace;">25 (Calculados com Sucesso)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <!-- TAB 2: INSCRI\xC7\xC3O ESTADUAL -->
            <div id="section-ie" class="tab-pane" style="display:none;">
              <div class="card-dashboard">
                <div style="font-size:14px;font-weight:700;color:var(--ink);margin-bottom:8px;display:flex;align-items:center;justify-content:space-between;">
                  <span style="display:flex;align-items:center;gap:8px;">
                    <i data-lucide="file-check" style="color:var(--blue);"></i>
                    <span>Validador de Inscri\xE7\xE3o Estadual (SINTEGRA / CONFAZ)</span>
                  </span>
                  <span class="status-badge-pill blue">27 UFs Oficiais</span>
                </div>
                <p style="font-size:12.5px;color:var(--muted);margin-bottom:16px;line-height:1.5;">
                  Valida\xE7\xE3o com os pesos, m\xF3dulos e regras fiscais espec\xEDficas de cada um dos 26 Estados e Distrito Federal:
                </p>

                <div style="display:grid;grid-template-columns:1fr 2fr;gap:12px;margin-bottom:14px;">
                  <div>
                    <label style="display:block;font-size:12px;font-weight:700;color:var(--muted);margin-bottom:6px;">Estado (UF)</label>
                    <select id="ie-uf" style="width:100%;height:44px;padding:0 12px;border:1px solid var(--line);border-radius:var(--radius-md);background:var(--paper);color:var(--ink);outline:none;font-weight:700;">
                      <option value="SP" selected>SP - S\xE3o Paulo</option>
                      <option value="RJ">RJ - Rio de Janeiro</option>
                      <option value="MG">MG - Minas Gerais</option>
                      <option value="PR">PR - Paran\xE1</option>
                      <option value="RS">RS - Rio Grande do Sul</option>
                      <option value="SC">SC - Santa Catarina</option>
                      <option value="BA">BA - Bahia</option>
                      <option value="GO">GO - Goi\xE1s</option>
                      <option value="PE">PE - Pernambuco</option>
                      <option value="CE">CE - Cear\xE1</option>
                      <option value="DF">DF - Distrito Federal</option>
                    </select>
                  </div>
                  <div>
                    <label style="display:block;font-size:12px;font-weight:700;color:var(--muted);margin-bottom:6px;">Inscri\xE7\xE3o Estadual</label>
                    <input type="text" id="ie-input" value="110.042.490.114" style="width:100%;height:44px;padding:0 14px;border:1px solid var(--line);border-radius:var(--radius-md);font-family:'JetBrains Mono',monospace;font-size:14px;font-weight:700;color:var(--ink);background:var(--paper);outline:none;" />
                  </div>
                </div>

                <button id="btn-exec-ie" class="primary-button accent" style="width:100%;height:44px;font-size:13px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;gap:7px;">
                  <i data-lucide="check"></i> <span>Validar Inscri\xE7\xE3o Estadual</span>
                </button>
              </div>
            </div>
          </div>

          <!-- Coluna 2: Terminal Console Dark do CpfValidator Pro -->
          <div class="playground-right">
            <div class="terminal-window">
              <div class="terminal-topbar">
                <div class="terminal-dots">
                  <div class="terminal-dot red"></div>
                  <div class="terminal-dot yellow"></div>
                  <div class="terminal-dot green"></div>
                </div>
                <div class="snippet-lang-tabs" role="tablist">
                  <button class="snippet-tab is-active" data-lang="curl">cURL</button>
                  <button class="snippet-tab" data-lang="nodejs">Node.js</button>
                  <button class="snippet-tab" data-lang="python">Python</button>
                  <button class="snippet-tab" data-lang="php">PHP</button>
                </div>
                <button class="icon-button copy-mini" id="btn-copy-code" title="Copiar Snippet">
                  <i data-lucide="copy" style="width:14px;height:14px;"></i>
                </button>
              </div>

              <!-- Caixa de C\xF3digo do Snippet -->
              <div class="snippet-code-box" style="padding:14px 18px;background:rgba(0,0,0,0.30);border-bottom:1px solid rgba(255,255,255,0.06);">
                <pre class="snippet-pre" style="margin:0;font-family:'JetBrains Mono',monospace;font-size:12px;color:#7dd3fc;line-height:1.5;overflow-x:auto;"><code id="snippet-code">curl -s "https://cpfvalidator-pro-api.maputo2.workers.dev/api/validar-cpf?cpf=52998224725"   -H "Authorization: ******"   -H "x-api-key: SUA_CHAVE"</code></pre>
              </div>

              <!-- Barra de Execu\xE7\xE3o Sandbox -->
              <div class="playground-bar">
                <span class="method-tag get">GET</span>
                <code class="endpoint-code" id="endpoint-display" style="font-size:12px;">/api/validar-cpf?cpf=52998224725</code>
                <button class="primary-button accent test-btn" id="btn-run-sandbox" style="white-space:nowrap;padding:0 14px;height:32px;">
                  <i data-lucide="play"></i> <span>Executar</span>
                </button>
              </div>

              <!-- Console de Resposta JSON -->
              <div class="playground-console" style="min-height:300px;max-height:540px;overflow-y:auto;padding:16px;">
                <div class="console-response-header" id="console-header" style="font-size:11.5px;margin-bottom:10px;">
                  <span class="badge-200" id="console-status">200 OK</span>
                  <span id="console-latency">Lat\xEAncia: 1.1ms</span>
                  <span>Cloudflare Anycast</span>
                </div>
                <pre class="console-json" id="console-output" style="margin:0;font-family:'JetBrains Mono',monospace;font-size:11.5px;color:#f8fafc;line-height:1.5;"></pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>

  <!-- Script da Aplica\xE7\xE3o e Integra\xE7\xE3o -->
  <script type="module">

    // Controle do Menu Lateral Mobile (Drawer)
    function setupMobileNav() {
      const drawerBtn = document.getElementById('mobile-hamburger-btn');
      const drawerClose = document.getElementById('sidebar-drawer-close');
      const drawerBackdrop = document.getElementById('sidebar-drawer-backdrop');
      const sidebarEl = document.querySelector('.sidebar');

      function openDrawer() {
        if (sidebarEl) sidebarEl.classList.add('is-open');
        if (drawerBackdrop) drawerBackdrop.hidden = false;
      }
      function closeDrawer() {
        if (sidebarEl) sidebarEl.classList.remove('is-open');
        if (drawerBackdrop) drawerBackdrop.hidden = true;
      }

      drawerBtn?.addEventListener('click', openDrawer);
      drawerClose?.addEventListener('click', closeDrawer);
      drawerBackdrop?.addEventListener('click', closeDrawer);

      // Sincroniza\xE7\xE3o de Abas (Desktop, Sidebar e Mobile Bottom Nav)
      const allTabBtns = document.querySelectorAll('.tab-nav-btn, .primary-nav .nav-link[data-view], .mobile-bottom-nav .mobile-nav-item[data-tab]');
      allTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          const tabKey = btn.dataset.tab || btn.dataset.view;
          if (!tabKey) return;
          document.querySelectorAll('.tab-nav-btn').forEach(b => b.classList.toggle('is-active', b.dataset.tab === tabKey));
          document.querySelectorAll('.primary-nav .nav-link[data-view]').forEach(b => b.classList.toggle('is-active', b.dataset.view === tabKey));
          document.querySelectorAll('.mobile-bottom-nav .mobile-nav-item[data-tab]').forEach(b => b.classList.toggle('is-active', b.dataset.tab === tabKey));
          document.querySelectorAll('.tab-pane').forEach(p => p.style.display = 'none');
          const target = document.getElementById('section-' + tabKey);
          if (target) target.style.display = 'block';
          closeDrawer();
          if (typeof updateSnippet === 'function') updateSnippet();
          if (window.lucide) window.lucide.createIcons();
        });
      });
    }
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', setupMobileNav);
    } else {
      setupMobileNav();
    }

    // Tema Claro / Escuro
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const cur = document.documentElement.getAttribute('data-theme') || 'light';
        const next = cur === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('cpfvalidator.theme', next);
        renderLucide();
      });
    }

    function renderLucide() {
      if (window.lucide) window.lucide.createIcons();
    }

    // Navega\xE7\xE3o de Abas
    const tabBtns = document.querySelectorAll('.tab-nav-btn, .primary-nav .nav-link[data-view]');
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const tabKey = btn.dataset.tab || btn.dataset.view;
        if (!tabKey) return;
        document.querySelectorAll('.tab-nav-btn').forEach(b => b.classList.toggle('is-active', b.dataset.tab === tabKey));
        document.querySelectorAll('.primary-nav .nav-link[data-view]').forEach(b => b.classList.toggle('is-active', b.dataset.view === tabKey));
        document.querySelectorAll('.tab-pane').forEach(p => p.style.display = 'none');
        const target = document.getElementById('section-' + tabKey);
        if (target) target.style.display = 'block';

        const bread = document.getElementById('breadcrumb-title');
        const titles = {
          cpf: 'Validador de CPF',
          ie: 'Inscri\xE7\xE3o Estadual (SINTEGRA 27 UFs)',
          docs: 'Documenta\xE7\xE3o REST'
        };
        if (bread && titles[tabKey]) bread.textContent = titles[tabKey];
        updateSnippet();
        renderLucide();
      });
    });

    let currentSnippetLang = 'curl';
    document.querySelectorAll('.snippet-tab').forEach(t => {
      t.addEventListener('click', () => {
        document.querySelectorAll('.snippet-tab').forEach(b => b.classList.remove('is-active'));
        t.classList.add('is-active');
        currentSnippetLang = t.dataset.lang;
        updateSnippet();
      });
    });

    function getActiveTab() {
      const active = document.querySelector('.tab-nav-btn.is-active');
      return active ? active.dataset.tab : 'cpf';
    }

    function getEndpointInfo() {
      const tab = getActiveTab();
      if (tab === 'ie') {
        const uf = document.getElementById('ie-uf').value;
        const ie = document.getElementById('ie-input').value.replace(/\\D/g, '');
        return { ep: \`/api/validar-ie?ie=\${ie}&uf=\${uf}\`, full: \`https://cpfvalidator-pro-api.maputo2.workers.dev/api/validar-ie?ie=\${ie}&uf=\${uf}\` };
      }
      const cpf = document.getElementById('cpf-input').value.replace(/\\D/g, '');
      return { ep: \`/api/validar-cpf?cpf=\${cpf}\`, full: \`https://cpfvalidator-pro-api.maputo2.workers.dev/api/validar-cpf?cpf=\${cpf}\` };
    }

    function updateSnippet() {
      const info = getEndpointInfo();
      document.getElementById('endpoint-display').textContent = info.ep;
      const codeEl = document.getElementById('snippet-code');

      if (currentSnippetLang === 'curl') {
        codeEl.textContent = \`curl -s "\${info.full}" \\
  -H "Authorization: ******" \\
  -H "x-api-key: SUA_CHAVE"\`;
      } else if (currentSnippetLang === 'nodejs') {
        codeEl.textContent = \`const res = await fetch("\${info.full}", {
  headers: { "Authorization": "******", "x-api-key": "SUA_CHAVE" }
});
const data = await res.json();
console.log(data);\`;
      } else if (currentSnippetLang === 'python') {
        codeEl.textContent = \`import requests
res = requests.get("\${info.full}", headers={"Authorization": "******", "x-api-key": "SUA_CHAVE"})
print(res.json())\`;
      } else if (currentSnippetLang === 'php') {
        codeEl.textContent = \`$ch = curl_init("\${info.full}");
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ["Authorization: ******", "x-api-key: SUA_CHAVE"]);
$res = curl_exec($ch);
print_r(json_decode($res, true));\`;
      }
    }

    document.getElementById('btn-copy-code').addEventListener('click', () => {
      const txt = document.getElementById('snippet-code').textContent;
      navigator.clipboard.writeText(txt).then(() => alert('Snippet copiado com sucesso!'));
    });

    // \xE2\u201D\u20AC\xE2\u201D\u20AC L\xD3GICA DE VALIDA\xC7\xC3O DE CPF \xE2\u201D\u20AC\xE2\u201D\u20AC
    async function executarValidacaoCpf() {
      const raw = document.getElementById('cpf-input').value;
      const clean = raw.replace(/\\D/g, '');
      updateSnippet();

      const consoleOutput = document.getElementById('console-output');
      const consoleStatus = document.getElementById('console-status');
      const consoleLat = document.getElementById('console-latency');
      consoleOutput.textContent = 'Validando CPF com algoritmo M\xF3dulo 11 da Receita Federal...';

      const t0 = performance.now();
      try {
        const res = await fetch(\`https://cpfvalidator-pro-api.maputo2.workers.dev/api/validar-cpf?cpf=\${clean}\`);
        const data = await res.json();
        const lat = Math.round(performance.now() - t0);

        consoleStatus.textContent = res.ok ? '200 OK' : '422 INV\xC1LIDO';
        consoleStatus.className = res.ok ? 'badge-200' : 'badge-500';
        consoleLat.textContent = \`Lat\xEAncia: \${lat}ms\`;
        consoleOutput.textContent = JSON.stringify(data, null, 2);

        if (data.valido) {
          document.getElementById('val-cpf-status').innerHTML = '<span class="status-badge-pill green">V\xC1LIDO</span>';
          document.getElementById('val-cpf-formatado').textContent = data.cpfFormatado || clean;
          document.getElementById('val-cpf-regiao').textContent = data.regiaoFiscal ? data.regiaoFiscal.descricao : 'N\xE3o identificada';
          document.getElementById('val-cpf-dvs').textContent = \`\${clean.slice(-2)} (C\xE1lculo M\xF3dulo 11 OK)\`;
        } else {
          document.getElementById('val-cpf-status').innerHTML = '<span class="status-badge-pill red">INV\xC1LIDO</span>';
          document.getElementById('val-cpf-formatado').textContent = clean;
          document.getElementById('val-cpf-regiao').textContent = '-';
          document.getElementById('val-cpf-dvs').textContent = data.motivo || 'D\xEDgitos verificadores incompat\xEDveis';
        }
      } catch (err) {
        consoleOutput.textContent = \`Erro: \${err.message}\`;
      }
    }

    document.getElementById('btn-exec-cpf').addEventListener('click', executarValidacaoCpf);
    document.getElementById('cpf-input').addEventListener('keypress', (e) => {
      if (e.key === 'Enter') executarValidacaoCpf();
    });

    document.getElementById('btn-gerar-cpf').addEventListener('click', async () => {
      const res = await fetch('https://cpfvalidator-pro-api.maputo2.workers.dev/api/gerar-cpf');
      const data = await res.json();
      if (data.cpf) {
        document.getElementById('cpf-input').value = data.cpf;
        executarValidacaoCpf();
      }
    });

    // \xE2\u201D\u20AC\xE2\u201D\u20AC L\xD3GICA DE VALIDA\xC7\xC3O DE IE \xE2\u201D\u20AC\xE2\u201D\u20AC
    async function executarValidacaoIe() {
      const uf = document.getElementById('ie-uf').value;
      const raw = document.getElementById('ie-input').value;
      const clean = raw.replace(/\\D/g, '');
      updateSnippet();

      const consoleOutput = document.getElementById('console-output');
      const consoleStatus = document.getElementById('console-status');
      const consoleLat = document.getElementById('console-latency');
      consoleOutput.textContent = \`Validando Inscri\xE7\xE3o Estadual para \${uf}...\`;

      const t0 = performance.now();
      try {
        const res = await fetch(\`https://cpfvalidator-pro-api.maputo2.workers.dev/api/validar-ie?ie=\${clean}&uf=\${uf}\`);
        const data = await res.json();
        const lat = Math.round(performance.now() - t0);

        consoleStatus.textContent = res.ok ? '200 OK' : '422 INV\xC1LIDO';
        consoleStatus.className = res.ok ? 'badge-200' : 'badge-500';
        consoleLat.textContent = \`Lat\xEAncia: \${lat}ms\`;
        consoleOutput.textContent = JSON.stringify(data, null, 2);
      } catch (err) {
        consoleOutput.textContent = \`Erro: \${err.message}\`;
      }
    }

    document.getElementById('btn-exec-ie').addEventListener('click', executarValidacaoIe);

    document.getElementById('btn-run-sandbox').addEventListener('click', () => {
      const tab = getActiveTab();
      if (tab === 'ie') executarValidacaoIe();
      else executarValidacaoCpf();
    });

    // Inicializa\xE7\xE3o
    renderLucide();
    setTimeout(() => {
      renderLucide();
      executarValidacaoCpf();
    }, 100);
  <\/script>

    <!-- Barra de Navega\xE7\xE3o Inferior Mobile Oficial -->
    <nav class="mobile-bottom-nav" id="mobile-bottom-nav" aria-label="Navega\xE7\xE3o mobile">
      <button class="mobile-nav-item is-active" data-tab="cpf">
        <i data-lucide="shield-check"></i><span>CPF</span>
      </button>
      <button class="mobile-nav-item " data-tab="ie">
        <i data-lucide="file-check"></i><span>IE 27 UFs</span>
      </button>
      <button class="mobile-nav-item " data-tab="inspector">
        <i data-lucide="cpu"></i><span>Inspector</span>
      </button>
      <button class="mobile-nav-item " data-tab="docs">
        <i data-lucide="book-open"></i><span>Docs</span>
      </button>
    </nav>

</body>
</html>
`;
export const CPF_MARK_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><rect width="256" height="256" rx="48" fill="#a3e635"/><path d="M128 36l72 26v54c0 48-30 84-72 104-42-20-72-56-72-104V62z" fill="none" stroke="#14240a" stroke-width="16" stroke-linejoin="round"/><path d="M92 128l26 26 48-52" fill="none" stroke="#14240a" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/></svg>';
