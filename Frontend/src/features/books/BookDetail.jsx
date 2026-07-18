import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { BookOpen, FileText, ArrowLeft, Loader2 } from 'lucide-react';
import axios from 'axios';

const BookDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBook = async () => {
      try {
       
        const response = await axios.get(`/api/books/${id}`);
        setBook(response.data);
      } catch (error) {
        console.error("Error fetching book details", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBook();
  }, [id]);

  if (loading) return <div className="flex justify-center p-20"><Loader2 className="animate-spin w-8 h-8" /></div>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to Library
      </button>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <h1 className="text-3xl font-bold text-gray-900">{book.title}</h1>
        <p className="text-lg text-slate-600 mt-2">{book.author}</p>
        
        <div className="mt-6 p-4 bg-gray-50 rounded-xl">
          <h4 className="text-xs font-bold uppercase text-gray-400 mb-2">Description</h4>
          <p className="text-sm text-gray-700">{book.description}</p>
        </div>

        <div className="mt-8">
          <a 
            href={`/api/books/${id}/download`} 
            className="flex items-center gap-3 bg-slate-950 text-white px-6 py-3 rounded-xl hover:bg-slate-900 transition-all"
          >
            <FileText className="w-5 h-5" /> Download PDF Document
          </a>
        </div>
      </div>
    </div>
  );
};

export default BookDetail;