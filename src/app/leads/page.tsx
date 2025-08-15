import Link from 'next/link';
import { prisma } from '@/lib/db';
export default async function LeadsPage(){ const leads = await prisma.lead.findMany({ include:{contact:true}, orderBy:{createdAt:'desc'}});
  return (<div><div className='flex items-center justify-between'><h1 className='text-2xl font-semibold'>Leads</h1><div className='space-x-4'><Link className='underline' href='/leads/new'>Add Lead</Link><Link className='underline' href='/leads/import'>Import CSV</Link><a className='underline' href='/api/export/leads'>Export CSV</a></div></div>
  <table className='mt-4 w-full text-sm'><thead><tr><th align='left'>Name</th><th align='left'>Stage</th><th align='left'>Created</th></tr></thead><tbody>
  {leads.map(l=> (<tr key={l.id}><td><Link className='underline' href={`/leads/${l.id}`}>{l.contact?.firstName} {l.contact?.lastName}</Link></td><td>{l.stage}</td><td>{new Date(l.createdAt).toLocaleString()}</td></tr>))}
  </tbody></table></div>); }
