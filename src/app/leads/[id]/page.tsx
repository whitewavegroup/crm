import { prisma } from '@/lib/db';
import Link from 'next/link';

export default async function LeadDetail({ params }: { params: { id: string } }) {
  const lead = await prisma.lead.findUnique({ where: { id: params.id }, include: { contact: true, notes: true } });
  if (!lead) return <div>Lead not found</div>;
  const stages = ['NEW','DISCOVERY','DOCS','UNDERWRITING','CLEAR_TO_CLOSE','FUNDED','LOST'];
  const calendly = process.env.CALENDLY_URL || '#';

  return (
    <div>
      <Link className="underline" href="/leads">← Back</Link>
      <h1 className="text-2xl font-semibold mt-2">{lead.contact?.firstName} {lead.contact?.lastName}</h1>
      <p className="text-sm opacity-80">Stage: <b>{lead.stage}</b></p>

      <div className="mt-3 flex items-center gap-3">
        <a className="border px-3 py-1" href={calendly} target="_blank">Book Meeting (Calendly)</a>
      </div>

      <form action={`/api/leads/${lead.id}/stage`} method="POST" className="mt-4 space-x-2" onSubmit={(e)=>{}}>
        {/* The PATCH is done client-side in a real app; here we'll let you call API with fetch from browser */}
      </form>

      <h2 className="mt-6 font-semibold">Notes</h2>
      <ul className="text-sm mt-2 space-y-2">
        {lead.notes.map(n => <li key={n.id} className="border rounded p-2 bg-white">{n.body} — {new Date(n.createdAt).toLocaleString()}</li>)}
        {lead.notes.length === 0 && <li className="text-xs opacity-60">No notes yet</li>}
      </ul>

      <div className="mt-4">
        <p className="text-sm">To change stage, run in browser console (temporary helper):</p>
        <pre className="text-xs bg-[#f8fafc] p-2 border overflow-auto">{`fetch('/api/leads/${lead.id}/stage',{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({stage:'DOCS'})}).then(r=>r.json()).then(console.log)`}</pre>
      </div>
    </div>
  );
}
