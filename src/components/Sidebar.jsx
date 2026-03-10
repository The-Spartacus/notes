import React from 'react';
import { Plus, Trash2, Search, FileText } from 'lucide-react';

function Sidebar({ notes, onAddNote, onDeleteNote, activeNoteId, setActiveNoteId }) {
    const [searchTerm, setSearchTerm] = React.useState('');

    const filteredNotes = notes.filter((note) =>
        note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        note.content.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="sidebar glass">
            <div className="sidebar-header">
                <h2 className="brand">Notes</h2>
                <button onClick={onAddNote} className="add-btn clickable">
                    <Plus size={20} />
                    <span>New Note</span>
                </button>
            </div>

            <div className="search-bar">
                <Search size={18} className="search-icon" />
                <input
                    type="text"
                    placeholder="Search notes..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <div className="notes-list">
                {filteredNotes.map((note) => (
                    <div
                        key={note.id}
                        className={`note-item clickable ${note.id === activeNoteId ? 'active' : ''}`}
                        onClick={() => setActiveNoteId(note.id)}
                    >
                        <div className="note-info">
                            <FileText size={16} />
                            <span className="note-title">{note.title || 'Untitled'}</span>
                        </div>
                        <button
                            className="delete-btn"
                            onClick={(e) => {
                                e.stopPropagation();
                                onDeleteNote(note.id);
                            }}
                        >
                            <Trash2 size={14} />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Sidebar;
