import React, { useState, useEffect } from 'react';
import './NoteEditor.css';

function NoteEditor({ note, onUpdateNote, onDeleteNote }) {
  const [title, setTitle] = useState(note.title || '');
  const [content, setContent] = useState(note.content || '');

  useEffect(() => {
    setTitle(note.title || '');
    setContent(note.content || '');
  }, [note.id]);

  const handleTitleChange = (e) => {
    const newTitle = e.target.value;
    setTitle(newTitle);
    onUpdateNote({
      ...note,
      title: newTitle
    });
  };

  const handleContentChange = (e) => {
    const newContent = e.target.value;
    setContent(newContent);
    onUpdateNote({
      ...note,
      content: newContent
    });
  };

  const handleDelete = () => {
    onDeleteNote(note.id);
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-200">
        <input
          type="text"
          className="flex-1 text-3xl font-bold border-0 outline-none bg-transparent text-gray-800 placeholder-gray-400"
          placeholder="제목을 입력하세요..."
          value={title}
          onChange={handleTitleChange}
        />
        <button
          className="bg-red-500 hover:bg-red-600 text-white text-sm font-semibold py-2 px-4 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 active:translate-y-0 flex items-center"
          onClick={handleDelete}
          aria-label="노트 삭제"
        >
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
          삭제
        </button>
      </div>
      <div className="mb-4">
        <div className="flex items-center text-sm text-gray-500">
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          수정됨: {new Date(note.updatedAt).toLocaleString('ko-KR')}
        </div>
      </div>
      <textarea
        className="w-full border-0 outline-none bg-transparent text-gray-800 placeholder-gray-400 resize-none"
        placeholder="내용을 입력하세요..."
        value={content}
        onChange={handleContentChange}
        rows={20}
        style={{
          fontSize: '1rem',
          lineHeight: '1.6',
          minHeight: '400px'
        }}
      />
    </div>
  );
}

export default NoteEditor;

