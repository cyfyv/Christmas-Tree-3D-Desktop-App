import { StrictMode, Component, useState, useEffect } from 'react'
import type { ErrorInfo, ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

// 全局错误收集
const errors: string[] = []
const addError = (msg: string) => {
  console.error(msg)
  errors.push(`[${new Date().toISOString()}] ${msg}`)
  // 尝试更新页面显示
  const errorDiv = document.getElementById('startup-errors')
  if (errorDiv) {
    errorDiv.innerHTML += `<p>${msg}</p>`
  }
}

// 捕获全局 JS 错误
window.onerror = (message, source, lineno, colno, error) => {
  addError(`Global Error: ${message} at ${source}:${lineno}:${colno}\n${error?.stack || ''}`)
  return true // 防止默认处理
}

// 捕获未处理的 Promise 错误
window.onunhandledrejection = (event) => {
  addError(`Unhandled Promise Rejection: ${event.reason}`)
}

console.log('=== Main.tsx Starting ===')
console.log('Location:', window.location.href)
console.log('Protocol:', window.location.protocol)
console.log('UserAgent:', navigator.userAgent)

// 错误边界组件
class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean; error: Error | null }> {
  constructor(props: { children: ReactNode }) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    addError(`React Error: ${error.message}\nStack: ${errorInfo.componentStack}`)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 20, color: '#ff6b6b', backgroundColor: '#111', minHeight: '100vh', fontFamily: 'monospace' }}>
          <h1>🎄 应用出错</h1>
          <pre style={{ background: '#222', padding: 10, whiteSpace: 'pre-wrap' }}>
            {this.state.error?.message}
            {'\n\n'}
            {this.state.error?.stack}
          </pre>
          <h2>环境信息：</h2>
          <pre style={{ background: '#222', padding: 10 }}>
            {window.location.href}
          </pre>
          <h2>所有错误：</h2>
          <pre style={{ background: '#222', padding: 10, whiteSpace: 'pre-wrap' }}>
            {errors.join('\n\n')}
          </pre>
        </div>
      )
    }
    return this.props.children
  }
}

// 延迟加载 App 组件
const LazyApp = () => {
  const [AppComponent, setAppComponent] = useState<React.ComponentType | null>(null)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [status, setStatus] = useState('正在加载...')

  useEffect(() => {
    console.log('LazyApp: Starting to load App component')
    setStatus('正在加载 3D 组件...')
    
    // 延迟加载 App
    import('./App.tsx')
      .then((module) => {
        console.log('LazyApp: App module loaded successfully')
        setStatus('加载完成，正在渲染...')
        setAppComponent(() => module.default)
      })
      .catch((err) => {
        console.error('LazyApp: Failed to load App', err)
        setLoadError(`加载失败: ${err.message}\n${err.stack}`)
        addError(`Failed to load App: ${err.message}`)
      })
  }, [])

  if (loadError) {
    return (
      <div style={{ padding: 20, color: '#ff6b6b', backgroundColor: '#111', minHeight: '100vh', fontFamily: 'monospace' }}>
        <h1>🎄 模块加载失败</h1>
        <pre style={{ background: '#222', padding: 10, whiteSpace: 'pre-wrap' }}>{loadError}</pre>
        <h2>环境信息：</h2>
        <pre style={{ background: '#222', padding: 10 }}>{window.location.href}</pre>
      </div>
    )
  }

  if (!AppComponent) {
    return (
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column',
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh', 
        backgroundColor: '#111', 
        color: '#FFD700',
        fontFamily: 'sans-serif'
      }}>
        <h1>🎄 圣诞树 3D</h1>
        <p>{status}</p>
        <p style={{ color: '#666', fontSize: 12, marginTop: 20 }}>
          {window.location.href}
        </p>
      </div>
    )
  }

  return <AppComponent />
}

console.log('=== Rendering React App ===')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <LazyApp />
    </ErrorBoundary>
  </StrictMode>,
)
