import React, { useState } from 'react';

// Set your actual Nugen API token here (no angle brackets)
const NUGEN_API_TOKEN = import.meta.env.VITE_NUGEN_API_TOKEN ?? '';

const fieldQuestions: { [key: string]: string } = {
  'Full Name': 'What is your full name?',
  'Wallet Address': 'Enter your XRPL wallet address',
  'Age': 'How old are you?',
  'Email Address': 'What is your email address?',
  'Organisation Name': 'What is the name of your organisation?'
};

const DeployedForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<any>({});
  const [fileData, setFileData] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fields = [
    'Full Name',
    'Wallet Address',
    'Age',
    'Email Address',
    'Organisation Name'
  ];
  const documentFields = ['Grant Proposal'];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFileData({ ...fileData, [e.target.name]: e.target.files[0] });
    }
  };

  const saveEmbeddingToHistory = (embeddingResult: any) => {
    const history = JSON.parse(localStorage.getItem('embeddings_history') || '[]');
    history.unshift({
      timestamp: new Date().toISOString(),
      embedding: embeddingResult
    });
    localStorage.setItem('embeddings_history', JSON.stringify(history));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(false);
    setError(null);
    setLoading(true);

    try {
      // 1. Upload the document to Nugen
      const file = fileData['Grant Proposal'];
      if (!file) {
        setError('Please upload a Grant Proposal document.');
        setLoading(false);
        return;
      }
      const form = new FormData();
      form.append('categories', JSON.stringify(['grant-proposal']));
      form.append('file', file);
      const uploadOptions: RequestInit = {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${NUGEN_API_TOKEN}`
        },
        body: form
      };
      const uploadRes = await fetch('https://api.nugen.in/api/v3/documents/', uploadOptions);
      const uploadJson = await uploadRes.json();
      if (!uploadRes.ok) {
        setError('Document upload failed: ' + (uploadJson?.detail || uploadJson?.message || uploadRes.statusText));
        setLoading(false);
        return;
      }
      // 2. Generate text embeddings (using a placeholder string for now)
      const embeddingOptions: RequestInit = {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${NUGEN_API_TOKEN}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          input: 'The quick brown fox jumped over the lazy dog', // TODO: Replace with actual document text if available
          model: 'nugen-flash-embed',
          dimensions: 123 // TODO: Replace with desired dimensions
        })
      };
      const embeddingRes = await fetch('https://api.nugen.in/api/v3/inference/inference/embeddings', embeddingOptions);
      const embeddingJson = await embeddingRes.json();
      if (!embeddingRes.ok) {
        setError('Embedding generation failed: ' + (embeddingJson?.detail || embeddingJson?.message || embeddingRes.statusText));
        setLoading(false);
        return;
      }
      // Save embedding result to localStorage history
      saveEmbeddingToHistory(embeddingJson);
      setSubmitted(true);
      setLoading(false);
    } catch (err: any) {
      setError('An error occurred: ' + (err?.message || err));
      setLoading(false);
    }
  };

  return (
    <div style={{maxWidth:480,margin:'40px auto',padding:24,background:'#fff',borderRadius:8,boxShadow:'0 2px 16px rgba(0,0,0,0.08)'}}>
      <h2 style={{marginBottom:24}}>Application Form</h2>
      <form onSubmit={handleSubmit}>
        {fields.map((label: string, idx: number) => (
          <div key={idx} style={{marginBottom:24}}>
            <div style={{fontWeight:500,marginBottom:6,fontSize:'1rem',color:'#000'}}>{label}</div>
            <input
              type="text"
              name={label}
              value={formData[label] || ''}
              onChange={handleChange}
              placeholder="Enter your answer"
              style={{width:'100%',padding:'10px',border:'1px solid #ccc',borderRadius:4,fontSize:'1rem'}}
              required
            />
          </div>
        ))}
        {documentFields.map((label: string, idx: number) => (
          <div key={idx} style={{marginBottom:24}}>
            <div style={{fontWeight:500,marginBottom:6,fontSize:'1rem',color:'#000'}}>{label} (.pdf, .docx, .txt)</div>
            <input
              type="file"
              accept=".pdf,.docx,.txt"
              name={label}
              onChange={handleFileChange}
              style={{width:'100%'}}
              required
            />
          </div>
        ))}
        <button type="submit" style={{background:'#6366f1',color:'#fff',padding:'10px 24px',border:'none',borderRadius:6,fontWeight:600,fontSize:'1rem',marginTop:8}} disabled={loading}>{loading ? 'Submitting...' : 'Submit'}</button>
      </form>
      {error && <div style={{marginTop:16,color:'#e11d48',fontWeight:600}}>{error}</div>}
      {submitted && !loading && !error && (
        <div style={{marginTop:24,color:'#10b981',fontWeight:600}}>
          Form submitted successfully!
        </div>
      )}
    </div>
  );
};

export default DeployedForm; 