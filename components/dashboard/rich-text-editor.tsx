"use client"

import { useState, useRef, useEffect } from "react"
import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  AlignLeft,
  AlignCenter,
  AlignRight,
  List,
  ListOrdered,
  Quote,
  LinkIcon,
  ImageIcon,
  Code,
  Undo,
  Redo,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface RichTextEditorProps {
  content: string
  onChange: (content: string) => void
  placeholder?: string
}

export default function RichTextEditor({ content, onChange, placeholder = "Start writing..." }: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null)
  const [showLinkDialog, setShowLinkDialog] = useState(false)
  const [showImageDialog, setShowImageDialog] = useState(false)
  const [linkUrl, setLinkUrl] = useState("")
  const [linkText, setLinkText] = useState("")
  const [imageUrl, setImageUrl] = useState("")
  const [imageAlt, setImageAlt] = useState("")

  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== content) {
      editorRef.current.innerHTML = content
    }
  }, [content])

  const executeCommand = (command: string, value?: string) => {
    document.execCommand(command, false, value)
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML)
    }
  }

  const handleInput = () => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML)
    }
  }

  const insertLink = () => {
    if (linkUrl && linkText) {
      executeCommand("insertHTML", `<a href="${linkUrl}" target="_blank" rel="noopener noreferrer">${linkText}</a>`)
      setLinkUrl("")
      setLinkText("")
      setShowLinkDialog(false)
    }
  }

  const insertImage = () => {
    if (imageUrl) {
      executeCommand(
        "insertHTML",
        `<img src="${imageUrl}" alt="${imageAlt}" style="max-width: 100%; height: auto; border-radius: 8px; margin: 16px 0;" />`,
      )
      setImageUrl("")
      setImageAlt("")
      setShowImageDialog(false)
    }
  }

  const toolbarButtons = [
    {
      group: "format",
      buttons: [
        { icon: Bold, command: "bold", tooltip: "Bold" },
        { icon: Italic, command: "italic", tooltip: "Italic" },
        { icon: Underline, command: "underline", tooltip: "Underline" },
        { icon: Strikethrough, command: "strikeThrough", tooltip: "Strikethrough" },
      ],
    },
    {
      group: "align",
      buttons: [
        { icon: AlignLeft, command: "justifyLeft", tooltip: "Align Left" },
        { icon: AlignCenter, command: "justifyCenter", tooltip: "Align Center" },
        { icon: AlignRight, command: "justifyRight", tooltip: "Align Right" },
      ],
    },
    {
      group: "list",
      buttons: [
        { icon: List, command: "insertUnorderedList", tooltip: "Bullet List" },
        { icon: ListOrdered, command: "insertOrderedList", tooltip: "Numbered List" },
        { icon: Quote, command: "formatBlock", value: "blockquote", tooltip: "Quote" },
      ],
    },
    {
      group: "insert",
      buttons: [
        { icon: LinkIcon, action: () => setShowLinkDialog(true), tooltip: "Insert Link" },
        { icon: ImageIcon, action: () => setShowImageDialog(true), tooltip: "Insert Image" },
        { icon: Code, command: "formatBlock", value: "pre", tooltip: "Code Block" },
      ],
    },
    {
      group: "history",
      buttons: [
        { icon: Undo, command: "undo", tooltip: "Undo" },
        { icon: Redo, command: "redo", tooltip: "Redo" },
      ],
    },
  ]

  return (
    <div className="border border-border rounded-lg overflow-hidden">
      {/* Toolbar */}
      <div className="bg-muted/30 border-b border-border p-2">
        <div className="flex items-center gap-1 flex-wrap">
          {/* Format Dropdown */}
          <select
            onChange={(e) => executeCommand("formatBlock", e.target.value)}
            className="px-3 py-1 text-sm border border-border rounded bg-background text-foreground mr-2"
          >
            <option value="div">Normal</option>
            <option value="h1">Heading 1</option>
            <option value="h2">Heading 2</option>
            <option value="h3">Heading 3</option>
            <option value="h4">Heading 4</option>
            <option value="h5">Heading 5</option>
            <option value="h6">Heading 6</option>
          </select>

          {toolbarButtons.map((group, groupIndex) => (
            <div key={group.group} className="flex items-center">
              {group.buttons.map((button, buttonIndex) => (
                <Button
                  key={buttonIndex}
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0"
                  onClick={() => {
                    if (button.action) {
                      button.action()
                    } else {
                      executeCommand(button.command, button.value)
                    }
                  }}
                  title={button.tooltip}
                >
                  <button.icon className="h-4 w-4" />
                </Button>
              ))}
              {groupIndex < toolbarButtons.length - 1 && <Separator orientation="vertical" className="h-6 mx-1" />}
            </div>
          ))}
        </div>
      </div>

      {/* Editor */}
      <div
        ref={editorRef}
        contentEditable
        onInput={handleInput}
        className="min-h-[400px] p-4 focus:outline-none prose prose-sm max-w-none"
        style={{
          lineHeight: "1.6",
        }}
        data-placeholder={placeholder}
        suppressContentEditableWarning={true}
      />

      {/* Link Dialog */}
      <Popover open={showLinkDialog} onOpenChange={setShowLinkDialog}>
        <PopoverTrigger asChild>
          <div />
        </PopoverTrigger>
        <PopoverContent className="w-80">
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Insert Link</h4>
            <div className="space-y-2">
              <Label htmlFor="link-text">Link Text</Label>
              <Input
                id="link-text"
                placeholder="Enter link text..."
                value={linkText}
                onChange={(e) => setLinkText(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="link-url">URL</Label>
              <Input
                id="link-url"
                placeholder="https://..."
                value={linkUrl}
                onChange={(e) => setLinkUrl(e.target.value)}
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" size="sm" onClick={() => setShowLinkDialog(false)}>
                Cancel
              </Button>
              <Button size="sm" onClick={insertLink}>
                Insert Link
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>

      {/* Image Dialog */}
      <Popover open={showImageDialog} onOpenChange={setShowImageDialog}>
        <PopoverTrigger asChild>
          <div />
        </PopoverTrigger>
        <PopoverContent className="w-80">
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Insert Image</h4>
            <div className="space-y-2">
              <Label htmlFor="image-url">Image URL</Label>
              <Input
                id="image-url"
                placeholder="https://..."
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="image-alt">Alt Text</Label>
              <Input
                id="image-alt"
                placeholder="Describe the image..."
                value={imageAlt}
                onChange={(e) => setImageAlt(e.target.value)}
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" size="sm" onClick={() => setShowImageDialog(false)}>
                Cancel
              </Button>
              <Button size="sm" onClick={insertImage}>
                Insert Image
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>

      <style jsx>{`
        [contenteditable]:empty:before {
          content: attr(data-placeholder);
          color: hsl(var(--muted-foreground));
          pointer-events: none;
        }
        
        [contenteditable] h1 {
          font-size: 2rem;
          font-weight: bold;
          margin: 1rem 0;
          color: hsl(var(--foreground));
        }
        
        [contenteditable] h2 {
          font-size: 1.5rem;
          font-weight: bold;
          margin: 0.875rem 0;
          color: hsl(var(--foreground));
        }
        
        [contenteditable] h3 {
          font-size: 1.25rem;
          font-weight: bold;
          margin: 0.75rem 0;
          color: hsl(var(--foreground));
        }
        
        [contenteditable] blockquote {
          border-left: 4px solid hsl(var(--palette-medium-blue));
          padding-left: 1rem;
          margin: 1rem 0;
          font-style: italic;
          color: hsl(var(--muted-foreground));
        }
        
        [contenteditable] pre {
          background: hsl(var(--muted));
          padding: 1rem;
          border-radius: 0.5rem;
          overflow-x: auto;
          font-family: monospace;
          margin: 1rem 0;
        }
        
        [contenteditable] a {
          color: hsl(var(--palette-medium-blue));
          text-decoration: underline;
        }
        
        [contenteditable] ul, [contenteditable] ol {
          margin: 1rem 0;
          padding-left: 2rem;
        }
        
        [contenteditable] li {
          margin: 0.25rem 0;
        }
      `}</style>
    </div>
  )
}
