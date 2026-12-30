import { Link, useLocation } from 'react-router-dom';

const admin = [
  ['/admin','Overview'], ['/admin/users','People'], ['/admin/rfqs','Requests'], ['/admin/orders','Orders'],
  ['/admin/products','Products'], ['/admin/products/import','Product import'], ['/admin/categories','Categories'],
  ['/admin/vendors/import','Manufacturer import'], ['/admin/files','Files'],
];
const catalogue = [['/castings','Castings'],['/manufacturers','Foundries'],['/furniture/jodhpur/manufacturers','Jodhpur manufacturers'],['/products','Supplier products'],['/suppliers','Supplier profiles']];
export default function WorkspaceNav() {
  const {pathname}=useLocation();
  const current = ({'/admin/dashboard':'/admin','/admin-panel':'/admin/users','/admin-products':'/admin/products'} as Record<string,string>)[pathname] || pathname;
  const isAdmin = current === '/admin' || current.startsWith('/admin/');
  const links = isAdmin ? admin : catalogue;
  const active = links.find(([url])=>current===url) || links.find(([url])=>current.startsWith(url+'/'));
  if (!active) return null;
  return <nav aria-label={isAdmin?'Admin tools':'Browse directories'} className="bg-muted">
    <div className="frame flex flex-wrap items-center gap-x-4 gap-y-1 py-2">
      {links.map(([url,title])=><Link key={url} to={url} aria-current={url===active[0]?'page':undefined}
        className={'text-sm py-2 ' + (url===active[0]?'font-semibold underline underline-offset-4':'text-muted-foreground hover:underline')}>{title}</Link>)}
    </div>
  </nav>;
}
