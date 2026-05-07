import React from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { Markdown } from 'tiptap-markdown'
import { TaskList } from '@tiptap/extension-task-list'
import { TaskItem } from '@tiptap/extension-task-item'
import { Placeholder } from '@tiptap/extension-placeholder'
import { Link } from '@tiptap/extension-link'
import { Table } from '@tiptap/extension-table'
import { TableRow } from '@tiptap/extension-table-row'
import { TableCell } from '@tiptap/extension-table-cell'
import { TableHeader } from '@tiptap/extension-table-header'
import { 
  Bold, Italic, List, ListOrdered, CheckSquare, 
  Quote, Code, Heading1, Heading2, Link as LinkIcon,
  Undo, Redo, Table as TableIcon, Plus, Trash2
} from 'lucide-react'

const Toolbar = ({ editor }) => {
  if (!editor) return null

  const toggleLink = () => {
    const url = window.prompt('URL')
    if (url) {
      editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run()
    } else {
      editor.chain().focus().extendMarkRange('link').unsetLink().run()
    }
  }

  return (
    <div className="editor-toolbar">
      <button 
        onClick={() => editor.chain().focus().toggleBold().run()}
        className={`toolbar-btn ${editor.isActive('bold') ? 'active' : ''}`}
        title="Bold"
      >
        <Bold size={16} />
      </button>
      <button 
        onClick={() => editor.chain().focus().toggleItalic().run()}
        className={`toolbar-btn ${editor.isActive('italic') ? 'active' : ''}`}
        title="Italic"
      >
        <Italic size={16} />
      </button>
      <button 
        onClick={() => editor.chain().focus().toggleCode().run()}
        className={`toolbar-btn ${editor.isActive('code') ? 'active' : ''}`}
        title="Inline Code"
      >
        <Code size={16} />
      </button>
      
      <div className="toolbar-divider" />
      
      <button 
        onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
        className={`toolbar-btn ${editor.isActive('heading', { level: 1 }) ? 'active' : ''}`}
        title="Heading 1"
      >
        <Heading1 size={16} />
      </button>
      <button 
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        className={`toolbar-btn ${editor.isActive('heading', { level: 2 }) ? 'active' : ''}`}
        title="Heading 2"
      >
        <Heading2 size={16} />
      </button>
      
      <div className="toolbar-divider" />
      
      <button 
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        className={`toolbar-btn ${editor.isActive('bulletList') ? 'active' : ''}`}
        title="Bullet List"
      >
        <List size={16} />
      </button>
      <button 
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        className={`toolbar-btn ${editor.isActive('orderedList') ? 'active' : ''}`}
        title="Ordered List"
      >
        <ListOrdered size={16} />
      </button>
      <button 
        onClick={() => editor.chain().focus().toggleTaskList().run()}
        className={`toolbar-btn ${editor.isActive('taskList') ? 'active' : ''}`}
        title="Task List"
      >
        <CheckSquare size={16} />
      </button>
      
      <div className="toolbar-divider" />
      
      <button 
        onClick={() => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}
        className="toolbar-btn"
        title="Insert Table"
      >
        <TableIcon size={16} />
      </button>

      <button 
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
        className={`toolbar-btn ${editor.isActive('blockquote') ? 'active' : ''}`}
        title="Quote"
      >
        <Quote size={16} />
      </button>
      <button 
        onClick={toggleLink}
        className={`toolbar-btn ${editor.isActive('link') ? 'active' : ''}`}
        title="Link"
      >
        <LinkIcon size={16} />
      </button>

      <div className="toolbar-divider" style={{ marginLeft: 'auto' }} />
      
      <button 
        onClick={() => editor.chain().focus().undo().run()}
        className="toolbar-btn"
        title="Undo"
      >
        <Undo size={16} />
      </button>
      <button 
        onClick={() => editor.chain().focus().redo().run()}
        className="toolbar-btn"
        title="Redo"
      >
        <Redo size={16} />
      </button>
    </div>
  )
}

const Editor = ({ content, onChange }) => {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Markdown,
      TaskList,
      TaskItem.configure({
        nested: true,
      }),
      Table.configure({
        resizable: true,
      }),
      TableRow,
      TableHeader,
      TableCell,
      Placeholder.configure({
        placeholder: 'Escribe algo increíble...',
      }),
      Link.configure({
        openOnClick: false,
      }),
    ],
    content: content,
    onUpdate: ({ editor }) => {
      onChange(editor.storage.markdown.getMarkdown())
    },
  })

  return (
    <div className="content-area">
      <Toolbar editor={editor} />
      <div className="tiptap-container">
        <EditorContent editor={editor} />
      </div>
    </div>
  )
}

export default Editor
