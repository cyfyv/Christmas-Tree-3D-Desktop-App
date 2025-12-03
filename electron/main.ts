import { app, BrowserWindow, dialog, ipcMain } from 'electron'
import path from 'path'
import fs from 'fs'

// 屏蔽安全警告（可选）
process.env['ELECTRON_DISABLE_SECURITY_WARNINGS'] = 'true'

// 注册 IPC 监听：获取资源路径
ipcMain.handle('get-resources-path', () => {
  return path.join(process.resourcesPath, 'photos')
})

// 注册 IPC 监听：选择文件
ipcMain.handle('select-file', async () => {
  const result = await dialog.showOpenDialog({
    properties: ['openFile'],
    filters: [{ name: 'Images', extensions: ['jpg', 'jpeg', 'png'] }]
  })
  return result.filePaths[0] // 返回选择的文件路径
})

// 错误日志文件路径 - 写到桌面，方便查找
const desktopPath = app.getPath('desktop')
const logPath = path.join(desktopPath, 'christmas-tree-error.log')

// 写入日志
const writeLog = (message: string) => {
  try {
    const timestamp = new Date().toISOString()
    const logMessage = `[${timestamp}] ${message}\n`
    fs.appendFileSync(logPath, logMessage)
    console.log(logMessage)
  } catch (e) {
    console.error('Failed to write log:', e)
  }
}

// 启动时立即写入日志
writeLog('=== Application Starting ===')
writeLog(`Electron version: ${process.versions.electron}`)
writeLog(`Node version: ${process.versions.node}`)
writeLog(`Platform: ${process.platform}`)
writeLog(`Desktop path: ${desktopPath}`)
writeLog(`Log file: ${logPath}`)

// 捕获未处理的异常
process.on('uncaughtException', (error) => {
  writeLog(`Uncaught Exception: ${error.message}\n${error.stack}`)
  dialog.showErrorBox('应用崩溃', `错误已保存到桌面: christmas-tree-error.log\n\n${error.message}`)
})

let win: BrowserWindow | null

function createWindow() {
  writeLog('Creating window...')
  writeLog(`App path: ${app.getAppPath()}`)
  writeLog(`User data path: ${app.getPath('userData')}`)
  writeLog(`Log file: ${logPath}`)

  win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      webSecurity: false, // 允许加载本地资源
      allowRunningInsecureContent: true, // 允许不安全内容（解决混合内容问题）
    },
    // 隐藏菜单栏（可选）
    autoHideMenuBar: true,
  })

  // 开发环境下加载 Vite 本地服务，生产环境加载打包后的 index.html
  if (process.env.VITE_DEV_SERVER_URL) {
    writeLog('Loading dev server: ' + process.env.VITE_DEV_SERVER_URL)
    win.loadURL(process.env.VITE_DEV_SERVER_URL)
  } else {
    // 生产环境路径处理
    const indexPath = path.join(app.getAppPath(), 'dist', 'index.html')
    writeLog('Loading file from: ' + indexPath)
    writeLog('File exists: ' + fs.existsSync(indexPath))
    
    // 检查 photos 目录
    const photosPath = path.join(process.resourcesPath, 'photos')
    writeLog('Photos path: ' + photosPath)
    writeLog('Photos dir exists: ' + fs.existsSync(photosPath))
    
    win.loadFile(indexPath)
  }

  // 监听渲染进程错误
  win.webContents.on('render-process-gone', (_event, details) => {
    writeLog(`Renderer process gone! Reason: ${details.reason}`)
  })

  win.webContents.on('did-fail-load', (_event, errorCode, errorDescription, validatedURL) => {
    writeLog(`Failed to load: ${errorCode} - ${errorDescription} (${validatedURL})`)
  })

  win.webContents.on('did-finish-load', () => {
    writeLog('Page finished loading')
  })

  // 打开开发者工具以便调试
  win.webContents.openDevTools()
}

app.whenReady().then(createWindow)

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})