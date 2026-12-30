"""Generate the Excel handoff and public URL list. Requires openpyxl."""
from pathlib import Path
import argparse, json, re, textwrap
from urllib.parse import urlsplit
from openpyxl import Workbook, load_workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter

root = Path(__file__).resolve().parents[1]
data = root / 'data/jodhpur'
args = argparse.ArgumentParser()
args.add_argument('--queue-only', action='store_true')
draft = args.parse_args().queue_only
read = lambda file: json.loads((data / file).read_text())
queue = read('queue.json')
profiles = [] if draft else read('profiles.json')
categories = {c['id']:c for c in read('categories.json')}
index = {p['id']:p for p in profiles}
base = 'https://www.buyforus.in/furniture/jodhpur/manufacturers'
check = lambda url: urlsplit(url).scheme in ('http','https') and bool(urlsplit(url).hostname)
assert len({q['id'] for q in queue}) == len(queue)
assert all(q['category'] in categories and check(q['source']) for q in queue)
assert len(set(urlsplit(q['website']).hostname.removeprefix('www.') for q in queue))==len(queue)
if not draft:
    assert len(index)==len(profiles)==len(queue) and set(index)=={q['id'] for q in queue}
    for p in profiles:
        assert isinstance(p['id'],int) and p['id']>0 and p['name'].strip()
        assert p['categories'] and set(p['categories'])<=categories.keys(), p['name']
        assert p['sources'] and all(map(check,p['sources'])) and check(p['website']),p['name']
        assert p['products'] and p['description'] and 'jodhpur' in p['address'].lower(),p['name']
        assert not p['email'] or re.fullmatch(r'[^\s@]+@[^\s@]+\.[^\s@]+',p['email']),p['name']

book=Workbook()
book.remove(book.active)
def sheet(title, note, headers, widths, rows):
    ws=book.create_sheet(title)
    ws.sheet_view.showGridLines=False
    ws.sheet_properties.pageSetUpPr.fitToPage=True
    ws.sheet_properties.tabColor='FFC51B'
    ws.page_setup.orientation='landscape'
    ws.page_setup.fitToWidth=1
    ws.page_setup.fitToHeight=0
    ws.print_title_rows='1:4'
    ws.freeze_panes='C5'
    ws.sheet_view.zoomScale=85
    for col,w in enumerate(widths,1):
        ws.column_dimensions[get_column_letter(col)].width=w
    for r,txt in [(1,'BUY FOR US    /    JODHPUR      •      '+title.upper()),(2,note)]:
        ws.merge_cells(start_row=r,end_row=r,start_column=1,end_column=len(headers))
        c=ws.cell(r,1,txt)
        c.font=Font(name='Aptos',bold=r==1,color='FFFFFF' if r==1 else '303030',size=15 if r==1 else 11)
        c.fill=PatternFill('solid',fgColor='101010' if r==1 else 'FFF4CD')
        c.alignment=Alignment(vertical='center',indent=1,wrap_text=True)
        ws.row_dimensions[r].height=34
    ws.row_dimensions[3].height=6
    for r,row in enumerate([headers]+rows,4):
        lines=1
        for col,val in enumerate(row,1):
            link=None
            if isinstance(val,tuple): val,link=val
            c=ws.cell(r,col,val)
            if isinstance(val,str): c.data_type='s'
            if link: c.hyperlink=link
            c.font=Font(name='Aptos',size=11,bold=r==4 or col==2,color='125192' if link else '181818',underline='single' if link else None)
            c.fill=PatternFill('solid',fgColor='FFCA24' if r==4 else 'F3F4F6' if r%2==0 else 'FFFFFF')
            c.alignment=Alignment(vertical='center',horizontal='left',wrap_text=True,indent=1)
            lines=max(lines,len(textwrap.wrap(str(val),width=max(6,int(widths[col-1]*.82)-3))))
        ws.row_dimensions[r].height=max(34,18*lines+15)
    ws.auto_filter.ref='A4:'+get_column_letter(len(headers))+str(len(rows)+4)
    return ws

sheet('Supplier queue', 'Agent 1  /  Discovery shortlist. IDs are tracking numbers. Categories are research starting points, not rankings.',
 ['ID','Manufacturer','Initial category','Website','Discovery evidence','Agent 2 status'],[10,36,32,36,26,28],
 [[q['id'],q['name'],categories[q['category']]['title'],(urlsplit(q['website']).hostname,q['website']),('Open source',q['source']),'Profile prepared' if q['id'] in index else 'Pending'] for q in queue])
if profiles:
    sheet('Supplier profiles','Agent 2  /  Public business details. Confirm contact details, production site and current capability directly before placing orders.',
    ['ID','Manufacturer','Email','Business phone','Address as published','Product range','Categories','Company overview','Website','Public profile','Research date'],
    [10,34,39,27,55,58,40,60,26,24,19],
    [[p['id'],p['name'],(p['email'],'mailto:'+p['email']) if p['email'] else 'Not confirmed',p['phone'] or 'Not confirmed',p['address'],', '.join(p['products']),', '.join(categories[k]['title'] for k in p['categories']),p['description'],('Company site',p['website']),('Open profile',base+'/'+str(p['id'])),p['checked']] for p in sorted(profiles,key=lambda p:p['id'])])
sheet('Market map','BUY FOR US classification informed by EPCH exhibitor listings. Example products describe the market. Confirm specific SKUs with the company.',
 ['Line','Category','Subcategory','Product examples','Buyer checks','Matching profiles in category'],[19,37,30,52,58,26],
 [[c['group'],c['title'],sub,', '.join(items),c['check'],sum(c['id'] in p['categories'] for p in profiles)] for c in categories.values() for sub,items in c['subgroups'].items()])
if profiles:
    sheet('Category shortlist','A supplier may cover several categories. Sort by category to compare candidates. Products show each company’s full researched range.',
    ['Category','Company','ID','Reported products','Buyer checks','Company website'],[33,36,10,62,52,26],
    [[c['title'],p['name'],p['id'],', '.join(p['products']),c['check'],('Website',p['website'])] for c in categories.values() for p in profiles if c['id'] in p['categories']])
    sheet('Product index','Filter by product or supplier for sourcing. These are public examples, not stock or price commitments.',
    ['ID','Product','Manufacturer','Profile','Email'],[10,36,44,27,42],
    [[p['id'],item,p['name'],('View profile',base+'/'+str(p['id'])),p['email'] or 'Not confirmed'] for p in profiles for item in p['products']])
    assert all(check(c['url']) and c['label'] for p in profiles for c in p['catalogues'])
    sheet('Catalogues','Select a link to browse the manufacturer’s range. Some websites require sign-in. Use the email link to request the latest catalogue.',
    ['ID','Manufacturer','Catalogue or collection','URL','Request by email'],[10,38,44,85,40],
    [[p['id'],p['name'],(c['label'],c['url']) if c else 'Email request only',(c['url'],c['url']) if c else '',(p['email'],'mailto:'+p['email']) if p['email'] else ''] for p in profiles for c in (p['catalogues'] or [None])])
    sheet('Sources','Evidence is company-published unless otherwise indicated. No independent factory audit or confirmation of export eligibility is implied.',
    ['ID','Publisher','Research date','Source URL'],[10,38,22,95],
    [['Market','EPCH exhibitor directory','2026-12-30',('https://handicraftsexpo.epch.in/exhibitorlist.pdf',)*2]]+[[p['id'],p['name'],p['checked'],(url,url)] for p in profiles for url in dict.fromkeys(p['sources'])])
    notes = {
        1: 'Use the published contact address. Confirm factory and dispatch location separately.',
        6: 'No direct business phone confirmed. Use the published email.',
        10: 'Sunrise International also appears on this site. Confirm legal entity and relationship with ID 14 before comparing bids.',
        14: 'The company site also lists a contact at ID 10. Check ownership before treating offers as independent.',
    }
    sheet('Buyer review','Before a purchase order, request a legal entity name, factory address, commercial terms, evidence for product claims and an approved sample.',
    ['ID','Manufacturer','Follow-up','Profile link'],[10,38,80,25],
    [[p['id'],p['name'],notes.get(p['id'],'Confirm production site and minimum order for your design.'),('View profile',base+'/'+str(p['id']))] for p in profiles])
    sitemap=root/'public/sitemap.xml'
    s=re.sub(r'  <url><loc>https://www.buyforus.in/furniture/jodhpur/manufacturers(?:/\d+)?</loc></url>\n','',sitemap.read_text())
    links=[base]+[base+'/'+str(i) for i in sorted(index)]
    sitemap.write_text(s.replace('</urlset>', ''.join('  <url><loc>'+url+'</loc></url>\n' for url in links)+'</urlset>'))
out=data/('Supplier-queue.xlsx' if draft else 'Jodhpur-suppliers.xlsx')
book.save(out)
print([(s.title,s.max_row-4) for s in load_workbook(out)])
