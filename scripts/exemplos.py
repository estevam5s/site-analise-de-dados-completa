# Gera as bases de treino. Flores: Fisher (1936), domínio público. Loja e Turma: inventadas, com sorteio fixo.
import random, datetime, math
S="5.1 3.5 1.4 .2 4.9 3 1.4 .2 4.7 3.2 1.3 .2 4.6 3.1 1.5 .2 5 3.6 1.4 .2 5.4 3.9 1.7 .4 4.6 3.4 1.4 .3 5 3.4 1.5 .2 4.4 2.9 1.4 .2 4.9 3.1 1.5 .1 5.4 3.7 1.5 .2 4.8 3.4 1.6 .2 4.8 3 1.4 .1 4.3 3 1.1 .1 5.8 4 1.2 .2 5.7 4.4 1.5 .4 5.4 3.9 1.3 .4 5.1 3.5 1.4 .3 5.7 3.8 1.7 .3 5.1 3.8 1.5 .3 5.4 3.4 1.7 .2 5.1 3.7 1.5 .4 4.6 3.6 1 .2 5.1 3.3 1.7 .5 4.8 3.4 1.9 .2 5 3 1.6 .2 5 3.4 1.6 .4 5.2 3.5 1.5 .2 5.2 3.4 1.4 .2 4.7 3.2 1.6 .2 4.8 3.1 1.6 .2 5.4 3.4 1.5 .4 5.2 4.1 1.5 .1 5.5 4.2 1.4 .2 4.9 3.1 1.5 .2 5 3.2 1.2 .2 5.5 3.5 1.3 .2 4.9 3.6 1.4 .1 4.4 3 1.3 .2 5.1 3.4 1.5 .2 5 3.5 1.3 .3 4.5 2.3 1.3 .3 4.4 3.2 1.3 .2 5 3.5 1.6 .6 5.1 3.8 1.9 .4 4.8 3 1.4 .3 5.1 3.8 1.6 .2 4.6 3.2 1.4 .2 5.3 3.7 1.5 .2 5 3.3 1.4 .2"
V="7 3.2 4.7 1.4 6.4 3.2 4.5 1.5 6.9 3.1 4.9 1.5 5.5 2.3 4 1.3 6.5 2.8 4.6 1.5 5.7 2.8 4.5 1.3 6.3 3.3 4.7 1.6 4.9 2.4 3.3 1 6.6 2.9 4.6 1.3 5.2 2.7 3.9 1.4 5 2 3.5 1 5.9 3 4.2 1.5 6 2.2 4 1 6.1 2.9 4.7 1.4 5.6 2.9 3.6 1.3 6.7 3.1 4.4 1.4 5.6 3 4.5 1.5 5.8 2.7 4.1 1 6.2 2.2 4.5 1.5 5.6 2.5 3.9 1.1 5.9 3.2 4.8 1.8 6.1 2.8 4 1.3 6.3 2.5 4.9 1.5 6.1 2.8 4.7 1.2 6.4 2.9 4.3 1.3 6.6 3 4.4 1.4 6.8 2.8 4.8 1.4 6.7 3 5 1.7 6 2.9 4.5 1.5 5.7 2.6 3.5 1 5.5 2.4 3.8 1.1 5.5 2.4 3.7 1 5.8 2.7 3.9 1.2 6 2.7 5.1 1.6 5.4 3 4.5 1.5 6 3.4 4.5 1.6 6.7 3.1 4.7 1.5 6.3 2.3 4.4 1.3 5.6 3 4.1 1.3 5.5 2.5 4 1.3 5.5 2.6 4.4 1.2 6.1 3 4.6 1.4 5.8 2.6 4 1.2 5 2.3 3.3 1 5.6 2.7 4.2 1.3 5.7 3 4.2 1.2 5.7 2.9 4.2 1.3 6.2 2.9 4.3 1.3 5.1 2.5 3 1.1 5.7 2.8 4.1 1.3"
G="6.3 3.3 6 2.5 5.8 2.7 5.1 1.9 7.1 3 5.9 2.1 6.3 2.9 5.6 1.8 6.5 3 5.8 2.2 7.6 3 6.6 2.1 4.9 2.5 4.5 1.7 7.3 2.9 6.3 1.8 6.7 2.5 5.8 1.8 7.2 3.6 6.1 2.5 6.5 3.2 5.1 2 6.4 2.7 5.3 1.9 6.8 3 5.5 2.1 5.7 2.5 5 2 5.8 2.8 5.1 2.4 6.4 3.2 5.3 2.3 6.5 3 5.5 1.8 7.7 3.8 6.7 2.2 7.7 2.6 6.9 2.3 6 2.2 5 1.5 6.9 3.2 5.7 2.3 5.6 2.8 4.9 2 7.7 2.8 6.7 2 6.3 2.7 4.9 1.8 6.7 3.3 5.7 2.1 7.2 3.2 6 1.8 6.2 2.8 4.8 1.8 6.1 3 4.9 1.8 6.4 2.8 5.6 2.1 7.2 3 5.8 1.6 7.4 2.8 6.1 1.9 7.9 3.8 6.4 2 6.4 2.8 5.6 2.2 6.3 2.8 5.1 1.5 6.1 2.6 5.6 1.4 7.7 3 6.1 2.3 6.3 3.4 5.6 2.4 6.4 3.1 5.5 1.8 6 3 4.8 1.8 6.9 3.1 5.4 2.1 6.7 3.1 5.6 2.4 6.9 3.1 5.1 2.3 5.8 2.7 5.1 1.9 6.8 3.2 5.9 2.3 6.7 3.3 5.7 2.5 6.7 3 5.2 2.3 6.3 2.5 5 1.9 6.5 3 5.2 2 6.2 3.4 5.4 2.3 5.9 3 5.1 1.8"
f=lambda x:('%g'%float(x)).replace('.',',')
def grava(n,t,ls): open(f'public/exemplos/{n}.csv','w').write('\n'.join([';'.join(t)]+[';'.join(map(str,l)) for l in ls])+'\n')
ls=[]
for e,s in (('setosa',S),('versicolor',V),('virginica',G)):
    a=s.split(); assert len(a)==200,(e,len(a)); ls+=[[f(x) for x in a[i:i+4]]+[e] for i in range(0,200,4)]
grava('flores',['sepala_comprimento','sepala_largura','petala_comprimento','petala_largura','especie'],ls)
r=random.Random(2026); ls=[]; d=datetime.date(2023,1,1); prod=[('Café','Bebidas',9.5),('Suco','Bebidas',12),('Pão de queijo','Lanches',8),('Sanduíche','Lanches',24),('Bolo','Doces',14),('Brigadeiro','Doces',5)]
while d<datetime.date(2026,1,1):
    t=(d-datetime.date(2023,1,1)).days; dia=1+.22*math.sin((d.timetuple().tm_yday-20)/365*2*math.pi+1.3)+(.45 if d.weekday()>=5 else 0)+t/2600
    for p,c,v in r.sample(prod,2):
        q=max(1,round(r.gauss(11,2.6)*dia*(1.25 if c=='Bebidas' else 1))); pag=r.choices(['Pix','Cartão','Dinheiro'],[5,4,1])[0]; loja=r.choices(['Centro','Praia','Shopping'],[5,3,2])[0]
        val=round(q*v*r.uniform(.93,1.05),2); x=[d.strftime('%d/%m/%Y'),loja,p,c,q,f(val) if val<1e5 else val,pag]
        if r.random()<.012: x[6]=''
        if r.random()<.006: x[5]=''
        if r.random()<.01: x[1]={'Centro':'centro','Praia':'PRAIA','Shopping':'Shoping'}[loja]
        ls.append(x)
    d+=datetime.timedelta(1)
ls.insert(400,ls[399][:]); ls.insert(900,ls[899][:]); ls[1200][5]='9800'
grava('loja',['data','loja','produto','categoria','quantidade','valor','pagamento'],ls)
ls=[]
for i in range(320):
    turno=r.choice(['Manhã','Noite']); h=max(0,r.gauss(8 if turno=='Manhã' else 6.2,3)); fal=max(0,round(r.gauss(7 if turno=='Manhã' else 9.5,4))); trab='sim' if r.random()<(.35 if turno=='Manhã' else .8) else 'não'; met=r.choice(['Presencial','Híbrido'])
    n=max(0,min(10,4.1+.42*h-.14*fal+(.35 if met=='Presencial' else 0)-(.3 if trab=='sim' else 0)+r.gauss(0,1.05))); ls.append([i+1,turno,met,trab,r.randint(18,47),f(round(h,1)),fal,f(round(n,1)),'aprovado' if n>=6 else 'reprovado'])
grava('turma',['aluno','turno','modalidade','trabalha','idade','horas_estudo','faltas','nota','situacao'],ls)
