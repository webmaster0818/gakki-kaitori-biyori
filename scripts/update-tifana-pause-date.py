# ティファナ宅配停止注記の日付を一括で更新する（2026-11-25 朝ルーチン）。
# 使い方: python3 scripts/update-tifana-pause-date.py . 2026年11月26日 [--apply]  （--apply なしは件数だけ）
# 文型5つ×（リテラル・JSON-LD の \u エスケープ形）。東京・埼玉54本の「一時停止中（公式のお知らせ・D確認）」も含む。
# 生成器 scripts/fix-tifana-shipping-pause-202610.py の CHECKED は別に書き換えること。
raise SystemExit("2026-12-26 に宅配買取の再開を公式で確認し、注記を外した。このスクリプトは使わない")
import re,sys,pathlib,json,collections
ROOT=pathlib.Path(sys.argv[1]); NEW=sys.argv[2]; APPLY=len(sys.argv)>3 and sys.argv[3]=='--apply'
def esc(s): return json.dumps(s,ensure_ascii=True)[1:-1]
D=r'2026年\d{1,2}月\d{1,2}日'
DE=r'2026\\u5e74\d{1,2}\\u6708\d{1,2}\\u65e5'
pats=[('（','確認・再開時期の記載なし）'),('','時点は一時停止中'),('','時点で一時停止中'),('','時点で公式サイトのお知らせにより一時停止'),('一時停止中（公式のお知らせ・','確認）')]
rx=[]
for pre,post in pats:
    rx.append(('lit',re.compile('('+re.escape(pre)+')('+D+')('+re.escape(post)+')')))
    rx.append(('esc',re.compile('('+re.escape(esc(pre))+')('+DE+')('+re.escape(esc(post))+')')))
newlit=NEW; newesc=esc(NEW)
stat=collections.Counter(); files=0; total=0
for p in sorted(list((ROOT/'app').rglob('*.tsx'))+list((ROOT/'components').rglob('*.tsx'))):
    t=p.read_text(encoding='utf-8'); o=t
    for kind,r in rx:
        def f(m):
            global total
            d=m.group(2)
            if kind=='esc': d=json.loads('"'+d+'"')
            stat[(kind,d,r.pattern[:30])]+=1
            total+=1
            return m.group(1)+(newlit if kind=='lit' else newesc)+m.group(3)
        t=r.sub(f,t)
    if t!=o:
        files+=1
        if APPLY: p.write_text(t,encoding='utf-8')
for k,v in sorted(stat.items(),key=lambda x:-x[1]): print(v,k)
print('files',files,'total',total)
