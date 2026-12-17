'use client'

import type { Editor } from '@tiptap/core';
import { useEditorState } from '@tiptap/react';
import {
  Bold,
  Braces,
  CheckSquare,
  Code2,
  CornerDownLeft,
  Eraser,
  Heading1,
  Heading2,
  Heading3,
  Heading4,
  Heading5,
  Heading6,
  Italic,
  List,
  ListOrdered,
  Minus,
  Pilcrow,
  Quote,
  Redo2,
  Strikethrough,
  Undo2,
} from 'lucide-react';
import { menuBarStateSelector } from './lib/menuBarState';

export const MenuBar = ({ editor }: { editor: Editor }) => {
  const editorState = useEditorState({
    editor,
    selector: menuBarStateSelector,
  })

  if (!editor) {
    return null;
  }

  return (
    <div className="control-group sticky top-0 z-10 border-b border-slate-200 bg-white/95 px-3 py-3 shadow-sm backdrop-blur">
      <div className="button-group mx-auto flex max-w-5xl flex-wrap items-center gap-1 [&>button]:inline-flex [&>button]:size-8 [&>button]:items-center [&>button]:justify-center [&>button]:rounded-md [&>button]:text-slate-600 [&>button]:transition-colors [&>button:hover]:bg-slate-100 [&>button:hover]:text-slate-900 [&>button:focus-visible]:outline-2 [&>button:focus-visible]:outline-indigo-500 [&>button:disabled]:cursor-not-allowed [&>button:disabled]:opacity-40 [&>button.is-active]:bg-indigo-100 [&>button.is-active]:text-indigo-700">
        <button
          onClick={() => editor.chain().focus().toggleBold().run()}
          disabled={!editorState.canBold}
          className={editorState.isBold ? 'is-active' : ''}
          type="button"
          aria-label="Bold"
          title="Bold"
        >
          <Bold className="size-4" aria-hidden="true" />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleItalic().run()}
          disabled={!editorState.canItalic}
          className={editorState.isItalic ? 'is-active' : ''}
          type="button"
          aria-label="Italic"
          title="Italic"
        >
          <Italic className="size-4" aria-hidden="true" />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleStrike().run()}
          disabled={!editorState.canStrike}
          className={editorState.isStrike ? 'is-active' : ''}
          type="button"
          aria-label="Strikethrough"
          title="Strikethrough"
        >
          <Strikethrough className="size-4" aria-hidden="true" />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleCode().run()}
          disabled={!editorState.canCode}
          className={editorState.isCode ? 'is-active' : ''}
          type="button"
          aria-label="Inline code"
          title="Inline code"
        >
          <Code2 className="size-4" aria-hidden="true" />
        </button>
        <button
          onClick={() => editor.chain().focus().unsetAllMarks().run()}
          type="button"
          aria-label="Clear marks"
          title="Clear marks"
        >
          <Eraser className="size-4" aria-hidden="true" />
        </button>
        <button
          onClick={() => editor.chain().focus().clearNodes().run()}
          type="button"
          aria-label="Clear formatting"
          title="Clear formatting"
        >
          <Braces className="size-4" aria-hidden="true" />
        </button>
        <button
          onClick={() => editor.chain().focus().setParagraph().run()}
          className={editorState.isParagraph ? 'is-active' : ''}
          type="button"
          aria-label="Paragraph"
          title="Paragraph"
        >
          <Pilcrow className="size-4" aria-hidden="true" />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          className={editorState.isHeading1 ? 'is-active' : ''}
          type="button"
          aria-label="Heading 1"
          title="Heading 1"
        >
          <Heading1 className="size-4" aria-hidden="true" />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          className={editorState.isHeading2 ? 'is-active' : ''}
          type="button"
          aria-label="Heading 2"
          title="Heading 2"
        >
          <Heading2 className="size-4" aria-hidden="true" />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          className={editorState.isHeading3 ? 'is-active' : ''}
          type="button"
          aria-label="Heading 3"
          title="Heading 3"
        >
          <Heading3 className="size-4" aria-hidden="true" />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 4 }).run()}
          className={editorState.isHeading4 ? 'is-active' : ''}
          type="button"
          aria-label="Heading 4"
          title="Heading 4"
        >
          <Heading4 className="size-4" aria-hidden="true" />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 5 }).run()}
          className={editorState.isHeading5 ? 'is-active' : ''}
          type="button"
          aria-label="Heading 5"
          title="Heading 5"
        >
          <Heading5 className="size-4" aria-hidden="true" />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 6 }).run()}
          className={editorState.isHeading6 ? 'is-active' : ''}
          type="button"
          aria-label="Heading 6"
          title="Heading 6"
        >
          <Heading6 className="size-4" aria-hidden="true" />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={editorState.isBulletList ? 'is-active' : ''}
          type="button"
          aria-label="Bullet list"
          title="Bullet list"
        >
          <List className="size-4" aria-hidden="true" />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={editorState.isOrderedList ? 'is-active' : ''}
          type="button"
          aria-label="Ordered list"
          title="Ordered list"
        >
          <ListOrdered className="size-4" aria-hidden="true" />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleTaskList().run()}
          className={editorState.isTaskList ? 'is-active' : ''}
          type="button"
          aria-label="Task list"
          title="Task list"
        >
          <CheckSquare className="size-4" aria-hidden="true" />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
          className={editorState.isCodeBlock ? 'is-active' : ''}
          type="button"
          aria-label="Code block"
          title="Code block"
        >
          <Braces className="size-4" aria-hidden="true" />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          className={editorState.isBlockquote ? 'is-active' : ''}
          type="button"
          aria-label="Blockquote"
          title="Blockquote"
        >
          <Quote className="size-4" aria-hidden="true" />
        </button>
        <button
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
          type="button"
          aria-label="Horizontal rule"
          title="Horizontal rule"
        >
          <Minus className="size-4" aria-hidden="true" />
        </button>
        <button
          onClick={() => editor.chain().focus().setHardBreak().run()}
          type="button"
          aria-label="Hard break"
          title="Hard break"
        >
          <CornerDownLeft className="size-4" aria-hidden="true" />
        </button>
        <button
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editorState.canUndo}
          type="button"
          aria-label="Undo"
          title="Undo"
        >
          <Undo2 className="size-4" aria-hidden="true" />
        </button>
        <button
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editorState.canRedo}
          type="button"
          aria-label="Redo"
          title="Redo"
        >
          <Redo2 className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
