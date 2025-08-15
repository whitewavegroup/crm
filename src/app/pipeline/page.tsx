import { prisma } from '@/lib/db';
const STAGES = ['NEW','DISCOVERY','DOCS','UNDERWRITING','CLEAR_TO_CLOSE','FUNDED','LOST'] as const;
export default async function PipelinePage(){ const leads = await prisma.lead.findMany({ include:{ contact: true } }); const groups: Record<string, any[]> = Object.fromEntries(STAGES.map(s=>[s,[]])); for (const l of leads) groups[l.stage].push(l);
  return (<div><h1 className='text-2xl font-semibold'>Pipeline</h1><div className='grid' style={{gridTemplateColumns:'repeat(3, minmax(0,1fr))', gap: '16px'}}>
  {STAGES.map(stage=> (<div key={stage} className='border rounded p-2 bg-white'><h2 className='font-semibold text-sm'>{stage}</h2><div className='space-y-2 mt-2'>
    {groups[stage].map(l=> (<div key={l.id} className='border rounded p-2 text-sm bg-[#f8fafc]'><div>{l.contact?.firstName} {l.contact?.lastName}</div><div className='text-xs opacity-70'>Created: {new Date(l.createdAt).toLocaleDateString()}</div></div>))}
    {groups[stage].length === 0 && <div className='text-xs opacity-50'>No leads</div>}
  </div></div>))}
  </div></div>); }
