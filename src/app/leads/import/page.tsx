'use client';
import { useState } from 'react';
export default function ImportLeadsPage(){ const [report, setReport] = useState<any>(null);
  return (<div style={{maxWidth:640}}><h1 className='text-2xl font-semibold'>Import Leads (CSV)</h1><p className='text-sm'>CSV headers: firstName,lastName,email,phone,stage</p>
  <form className='mt-3 space-y-3' onSubmit={async (e)=>{ e.preventDefault(); const file = (e.target as any).file.files[0]; const text = await file.text(); const res = await fetch('/api/import/leads',{ method:'POST', body: text }); const data = await res.json(); setReport(data); }}>
    <input name='file' type='file' accept='.csv' required/>
    <button className='border px-3 py-1'>Upload</button>
  </form>
  {report && <pre className='mt-4 p-3 bg-[#f8fafc] overflow-auto border' style={{whiteSpace:'pre-wrap'}}>{JSON.stringify(report,null,2)}</pre>}
  </div> ); }
