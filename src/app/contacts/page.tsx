import { prisma } from '@/lib/db';
export default async function ContactsPage(){ const contacts = await prisma.contact.findMany({ orderBy:{createdAt:'desc'}});
  return (<div><div className='flex items-center justify-between'><h1 className='text-2xl font-semibold'>Contacts</h1><a className='underline' href='/api/export/contacts'>Export CSV</a></div>
  <table className='mt-4 w-full text-sm'><thead><tr><th align='left'>Name</th><th align='left'>Email</th><th align='left'>Phone</th></tr></thead><tbody>
  {contacts.map(c=> (<tr key={c.id}><td>{c.firstName} {c.lastName}</td><td>{c.email}</td><td>{c.phone}</td></tr>))}
  </tbody></table></div>); }
