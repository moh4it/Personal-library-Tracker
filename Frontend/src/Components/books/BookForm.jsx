import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { BookOpen, Tag, AlignLeft, Image as ImageIcon, FileText, Upload, Plus, AlertCircle, CheckCircle } from 'lucide-react';
import Input from '../common/Input';
import Button from '../common/Button';

export const BookForm = ({ onSubmit, onSuccess, onCancel }) => {
  const [formData, setFormData] = useState({ title: '', author: '', genre: '', description: '' });
  const [coverFile, setCoverFile] = useState(null);
  const [coverPreview, setCoverPreview] = useState(null);
  const [pdfFile, setPdfFile] = useState(null);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const coverInputRef = useRef(null);
  const pdfInputRef = useRef(null);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    
    const data = new FormData();
    Object.keys(formData).forEach(key => data.append(key, formData[key]));
    if (coverFile) data.append('cover', coverFile);
    if (pdfFile) data.append('pdf', pdfFile);

    try {
      const newBook = await onSubmit(data);
      if (onSuccess) onSuccess(newBook);
    } catch (err) {
      setError(err.message || 'Failed to submit.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-md p-6 max-w-2xl mx-auto">
      <h3 className="text-lg font-bold mb-6">Publish New Book</h3>
      
      <form onSubmit={handleFormSubmit} className="space-y-5">
        {error && <div className="p-3 bg-red-50 text-red-600 rounded-xl text-sm">{error}</div>}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input 
            label="Book Title" 
            value={formData.title} 
            onChange={(e) => setFormData({...formData, title: e.target.value})} 
            required 
          />
          <Input 
            label="Author Name" 
            value={formData.author} 
            onChange={(e) => setFormData({...formData, author: e.target.value})} 
            required 
          />
        </div>

        <Input 
          label="Genre" 
          value={formData.genre} 
          onChange={(e) => setFormData({...formData, genre: e.target.value})} 
          required 
        />

        <div className="space-y-1">
          <label className="text-xs font-semibold text-gray-600 uppercase">Summary</label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
            className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm"
            rows={3}
            required
          />
        </div>

        {/* File Uploads remain as custom UI elements to maintain your specific interactive design */}
        <div className="grid grid-cols-2 gap-4">
           {/* Cover Upload ... [Keep your existing file input logic here] ... */}
        </div>

        <Button type="submit" className="w-full" disabled={submitting}>
          {submitting ? 'Publishing...' : 'Publish to Catalog'}
        </Button>
      </form>
    </div>
  );
};

export default BookForm;