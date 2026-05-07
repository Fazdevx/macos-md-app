import React, { useState, useEffect } from 'react'
import './App.css'
import Editor from './components/Editor'
import { 
  FileText, Search, Plus, Moon, Sun, 
  Sidebar as SidebarIcon, MoreHorizontal,
  FolderOpen, Download, Trash2
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const initialContent = `# Bienvenido a su nuevo README
Este es un editor **gráfico** estilo macOS Monterey. 

## Características principales
- [x] Edición gráfica (WYSIWYG)
- [x] Soporte para Markdown automático
- [x] Diseño Premium Monterey
- [ ] Soporte para imágenes (próximamente)

> "La simplicidad es la máxima sofisticación." — Steve Jobs

Pruébelo ahora mismo.
`

function App() {
  // Cargar archivos desde localStorage o usar los iniciales
  const [files, setFiles] = useState(() => {
    const saved = localStorage.getItem('markedit_files')
    return saved ? JSON.parse(saved) : [
      { id: 1, name: 'README.md', lastModified: 'Hace 2 min', content: initialContent },
      { id: 2, name: 'PROYECTO.md', lastModified: 'Hace 1 hora', content: '# Proyecto\n\nContenido del proyecto...' },
    ]
  })

  const [activeFileId, setActiveFileId] = useState(() => {
    const savedId = localStorage.getItem('markedit_active_id')
    return savedId ? parseInt(savedId) : 1
  })

  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('dark_mode') === 'true'
  })
  
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  // El contenido actual es el del archivo activo
  const activeFile = files.find(f => f.id === activeFileId) || files[0]
  const [content, setContent] = useState(activeFile.content)

  // Actualizar el contenido cuando cambia el archivo activo
  useEffect(() => {
    const file = files.find(f => f.id === activeFileId)
    if (file) {
      setContent(file.content)
      localStorage.setItem('markedit_active_id', activeFileId)
    }
  }, [activeFileId])

  // Guardar cambios en el contenido del archivo activo
  useEffect(() => {
    setFiles(prevFiles => prevFiles.map(f => 
      f.id === activeFileId ? { ...f, content, lastModified: 'Ahora mismo' } : f
    ))
  }, [content])

  // Persistir la lista de archivos completa
  useEffect(() => {
    localStorage.setItem('markedit_files', JSON.stringify(files))
  }, [files])

  // Persistir modo oscuro
  useEffect(() => {
    localStorage.setItem('dark_mode', isDarkMode)
    if (isDarkMode) {
      document.body.classList.add('dark')
    } else {
      document.body.classList.remove('dark')
    }
  }, [isDarkMode])

  const handleDownload = () => {
    const blob = new Blob([content], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = activeFile.name
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleOpenFile = async () => {
    try {
      const [fileHandle] = await window.showOpenFilePicker({
        types: [{
          description: 'Archivos Markdown',
          accept: { 'text/markdown': ['.md', '.markdown'] }
        }]
      })
      const file = await fileHandle.getFile()
      const text = await file.text()
      
      const newFile = {
        id: Date.now(),
        name: file.name,
        lastModified: 'Ahora mismo',
        content: text
      }
      
      setFiles([newFile, ...files])
      setActiveFileId(newFile.id)
    } catch (err) {
      const input = document.createElement('input')
      input.type = 'file'
      input.accept = '.md,.markdown'
      input.onchange = async (e) => {
        const file = e.target.files[0]
        if (file) {
          const text = await file.text()
          const newFile = {
            id: Date.now(),
            name: file.name,
            lastModified: 'Ahora mismo',
            content: text
          }
          setFiles([newFile, ...files])
          setActiveFileId(newFile.id)
        }
      }
      input.click()
    }
  }

  const handleDeleteFile = (id, e) => {
    e.stopPropagation()
    if (files.length <= 1) return alert('Debes tener al menos un archivo.')
    
    const newFiles = files.filter(f => f.id !== id)
    setFiles(newFiles)
    if (activeFileId === id) {
      setActiveFileId(newFiles[0].id)
    }
  }

  return (
    <div className={`mac-window`}>
      {/* Title Bar */}
      <div className="window-title-bar">
        <div className="traffic-lights">
          <span className="red"></span>
          <span className="yellow"></span>
          <span className="green"></span>
        </div>

        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="toolbar-btn"
          style={{ 
            background: isSidebarOpen ? 'rgba(0,0,0,0.05)' : 'transparent',
            marginLeft: '8px'
          }}
        >
          <SidebarIcon size={18} />
        </button>
        
        <div className="window-title">
          <FileText size={14} className="text-accent-blue" />
          <span>{activeFile.name}</span>
        </div>

        <div className="window-actions">
          <button className="toolbar-btn" onClick={handleOpenFile} title="Abrir archivo .md">
            <FolderOpen size={18} />
          </button>
          <button className="toolbar-btn" onClick={handleDownload} title="Descargar como .md">
            <Download size={18} />
          </button>
          <div className="toolbar-divider" />
          <button 
            className="toolbar-btn" 
            onClick={() => setIsDarkMode(!isDarkMode)}
            title="Cambiar tema"
          >
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>

      <div className="main-layout">
        {/* Sidebar */}
        <AnimatePresence initial={false}>
          {isSidebarOpen && (
            <motion.div 
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 260, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              className="sidebar"
              style={{ overflow: 'hidden' }}
            >
              <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '16px', minWidth: '260px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-muted-light)', letterSpacing: '0.5px' }}>NOTAS RECIENTES</span>
                  <Plus 
                    size={14} 
                    className="cursor-pointer" 
                    onClick={() => {
                      const newFile = { 
                        id: Date.now(), 
                        name: `Nota ${files.length + 1}.md`, 
                        lastModified: 'Ahora mismo', 
                        content: '# Nueva Nota\n\nEmpieza a escribir...' 
                      }
                      setFiles([newFile, ...files])
                      setActiveFileId(newFile.id)
                    }}
                  />
                </div>
                
                <div className="file-list" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {files.map(file => (
                    <div 
                      key={file.id}
                      onClick={() => setActiveFileId(file.id)}
                      className="sidebar-item"
                      style={{
                        padding: '10px 12px',
                        borderRadius: '10px',
                        fontSize: '13px',
                        cursor: 'pointer',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        background: activeFileId === file.id ? 'rgba(0, 122, 255, 0.1)' : 'transparent',
                        color: activeFileId === file.id ? 'var(--accent-blue)' : 'inherit',
                        transition: 'all 0.2s'
                      }}
                    >
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontWeight: activeFileId === file.id ? 600 : 400 }}>{file.name}</span>
                        <span style={{ fontSize: '10px', opacity: 0.6 }}>{file.lastModified}</span>
                      </div>
                      <Trash2 
                        size={14} 
                        className="delete-icon" 
                        onClick={(e) => handleDeleteFile(file.id, e)}
                        style={{ opacity: 0, transition: 'opacity 0.2s' }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Editor Area */}
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, position: 'relative', overflow: 'hidden' }}>
          <Editor key={activeFileId} content={content} onChange={setContent} />
        </div>
      </div>

      {/* Status Bar */}
      <div style={{ 
        height: '24px', 
        padding: '0 16px', 
        fontSize: '10px', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        borderTop: '1px solid var(--border-light)',
        color: 'var(--text-muted-light)',
        background: 'rgba(0,0,0,0.02)'
      }}>
        <span>UTF-8 · Markdown · {content.length} caracteres</span>
        <span>Guardado automático en navegador</span>
      </div>
    </div>
  )
}

export default App
