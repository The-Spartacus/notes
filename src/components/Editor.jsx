import React, { useState, useEffect } from 'react';
import { Save, FileText } from 'lucide-react';

function Editor({ activeNote, onUpdateNote }) {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        if (activeNote) {
            setTitle(activeNote.title);
            setContent(activeNote.content);
            setIsSaving(false);
        }
    }, [activeNote]);

    if (!activeNote) {
        return (
            <div className="editor-empty glass">
                <div className="empty-content">
                    <FileText size={48} style={{ opacity: 0.1, marginBottom: '20px' }} />
                    <p style={{ letterSpacing: '1px', textTransform: 'uppercase', fontSize: '12px' }}>
                        Select a note or create a new one
                    </p>
                </div>
            </div>
        );
    }

    const handleSave = async () => {
        if (isSaving) return;
        setIsSaving(true);
        try {
            await onUpdateNote({
                ...activeNote,
                title: title || 'Untitled Note',
                content: content,
                updatedAt: Date.now()
            });
        } catch (error) {
            setIsSaving(false);
        }
    };

    return (
        <div className="editor glass">
            <div className="editor-header">
                <input
                    type="text"
                    className="title-input"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Note Title"
                />
                <div className="editor-actions">
                    <button
                        className={`save-btn clickable ${isSaving ? 'disabled' : ''}`}
                        onClick={handleSave}
                        disabled={isSaving}
                        title="Save Changes"
                    >
                        <Save size={16} />
                        <span>{isSaving ? 'Saving...' : 'Save'}</span>
                    </button>
                </div>
            </div>

            <div className="editor-content">
                <textarea
                    className="content-textarea"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Start writing..."
                    autoFocus
                />
            </div>
        </div>
    );
}

export default Editor;
