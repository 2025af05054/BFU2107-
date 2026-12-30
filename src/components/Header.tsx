import { families } from '@/lib/engineering';
import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, ChevronDown, Menu, ShoppingBag, User } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import QuoteNotification from "./QuoteNotification";
import { useAuth } from "@/contexts/AuthContext";
import { useUserRole } from "@/hooks/useUserRole";
import { useRFQCart } from "@/contexts/RFQCartContext";
import { industries, resources, company } from "@/lib/industries";

export function Brand() {
  return <Link to="/" className="inline-flex items-center gap-2 font-bold tracking-tight whitespace-nowrap text-base sm:text-xl">
    <img src="/favicon.svg" alt="" width="35" height="35" />BUY FOR US
  </Link>;
}

function MenuLinks({name, items}: {name:string; items:{path:string; title:string}[]}) {
  const { pathname } = useLocation();
  return <DropdownMenu>
    <DropdownMenuTrigger className={'inline-flex items-center gap-1 py-3 hover:text-accent ' + (items.some(i => i.path === pathname) ? 'underline underline-offset-8' : '')}>
      {name}<ChevronDown size={15}/>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="start" className="min-w-56 p-2">
      {items.map(i => <DropdownMenuItem key={i.path} asChild className="py-3 cursor-pointer"><Link to={i.path}>{i.title}</Link></DropdownMenuItem>)}
    </DropdownMenuContent>
  </DropdownMenu>;
}

export default function Header() {
  const [open,setOpen] = useState(false);
  const {user,signOut} = useAuth();
  const {role} = useUserRole();
  const {getCartCount} = useRFQCart();
  const count = getCartCount();
  const {pathname, search} = useLocation();
  const account = [
    ...(role === 'admin' ? [{path:'/admin',title:'Administration'},{path:'/admin/products',title:'Manage products'}] : []),
    ...(role === 'supplier' ? [{path:'/supplier-dashboard',title:'Supplier dashboard'}] : []),
    ...(role !== 'supplier' ? [{path:'/user-dashboard',title:'My account'}] : []),
    ...(role === 'customer' ? [{path:'/rfq',title:'Create an RFQ'},{path:'/rfq-dashboard',title:'Track requests'}] : []),
    {path:'/sourcing-assistant',title:'Sourcing assistant'},
  ];
  const family = families.find(f => pathname === '/engineering/' + f.slug);
  const engineering = pathname.startsWith('/engineering') || ['/castings','/manufacturers'].includes(pathname);
  const destination = engineering
    ? '/enquiry?line=engineering&item=' + encodeURIComponent(family?.title || '')
    : pathname.startsWith('/furniture') || pathname === '/handicrafts' ? pathname + search + '#brief' : '/enquiry';
  const groups: [string,typeof company][] = [['Industries',industries],['Catalogues',resources],['Company',company],['Account',user?account:[{title:'Sign in or register',path:'/auth'}]]];
  return <header className="border-b border-black bg-black text-white relative z-30">
    <a className="sr-only focus:not-sr-only" href="#main">Skip to content</a>
    <div className="frame h-[72px] flex items-center justify-between gap-3">
      <Brand/>
      <nav aria-label="Main navigation" className="hidden xl:flex gap-7 items-center text-sm font-medium">
        <MenuLinks name="Industries" items={industries}/>
        <MenuLinks name="Catalogues" items={resources.filter(i=>!i.path.endsWith("/manufacturers"))}/>
        <MenuLinks name="Manufacturers" items={resources.filter(i=>i.path.endsWith("/manufacturers"))}/>
        {company.slice(0,2).map(i=><NavLink key={i.path} to={i.path} className="hover:text-accent underline-offset-8">{i.title}</NavLink>)}
      </nav>
      <div className="flex items-center gap-3 sm:gap-5">
        {user && <QuoteNotification/>}
        {!user && <Link className="text-sm sm:hidden font-medium" to="/auth">Sign in</Link>}
        {(role==='customer'||(!user && count>0)) && <Link to="/rfq" aria-label={'RFQ basket, '+count+' items'} className="inline-flex items-center gap-1"><ShoppingBag size={19}/>{count}</Link>}
        <div className="hidden xl:block text-sm font-medium">
          {user ? <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-2"><User size={17}/>Account<ChevronDown size={15}/></DropdownMenuTrigger>
            <DropdownMenuContent align="end">{account.map(i=><DropdownMenuItem key={i.path} asChild><Link to={i.path}>{i.title}</Link></DropdownMenuItem>)}
              <DropdownMenuItem onSelect={()=>void signOut()}>Sign out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu> : <Link to="/auth">Sign in</Link>}
        </div>
        <Link className="action hidden sm:inline-flex" to={destination}>Start an enquiry <ArrowUpRight size={17}/></Link>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger aria-label="Open navigation" className="xl:hidden p-2 text-accent"><Menu/></SheetTrigger>
          <SheetContent className="overflow-y-auto">
            <SheetTitle>BUY FOR US</SheetTitle>
            <nav className="flex flex-col mt-5" aria-label="Mobile navigation" onClick={e=>{if((e.target as Element).closest('a'))setOpen(false)}}>
              <Link className="action" to={destination}>Start an enquiry</Link>
              {groups.map(([title,links])=><div key={title} className="mt-6">
                <p className="eyebrow mb-1">{title}</p>
                {links.map(i=><Link key={i.path} className="block py-2" to={i.path}>{i.title}</Link>)}
              </div>)}
              {user && <button className="text-left py-3" onClick={()=>{setOpen(false);void signOut()}}>Sign out</button>}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  </header>;
}
