import numpy as np, wave, sys
SR=44100; DUR=62.7; N=int(SR*DUR)
rng=np.random.default_rng(11)
def midi(m): return 440*2**((m-69)/12)
class Mix:
    def __init__(s): s.o=np.zeros((N,2),np.float32)
    def add(s,x,t0,pan=.5):
        i=int(t0*SR); e=min(N,i+len(x))
        if e>i: s.o[i:e,0]+=x[:e-i]*(1-pan)*1.4; s.o[i:e,1]+=x[:e-i]*pan*1.4
def dark(n):
    k=np.ones(10)/10
    for _ in range(2): n=np.convolve(n,k,'same')
    return n*3
def T(d): return np.arange(int(d*SR))/SR
def mallet(f,amp):   # marimba-ish: fundamental + 4th harmonic, fast decay
    t=T(1.2); return amp*(np.sin(2*np.pi*f*t)+.12*np.sin(2*np.pi*4*f*t)*np.exp(-t*25))*np.exp(-t*4)*np.minimum(1,t/.003)
def epiano(f,amp,d):  # rhodes-ish: sine + soft 2nd, slow decay, no bell
    t=T(d+.6); env=np.exp(-t*1.1)*np.minimum(1,t/.01)*np.where(t<d,1,np.exp(-(t-d)*8))
    return amp*env*(np.sin(2*np.pi*f*t+.4*np.sin(2*np.pi*f*t)*np.exp(-t*3))+.15*np.sin(2*np.pi*2*f*t))
def guitar(f,amp):    # nylon pluck: harmonics decaying, upper ones faster
    t=T(1.6); s=sum((1/h**1.3)*np.sin(2*np.pi*f*h*t)*np.exp(-t*(2+h*1.8)) for h in range(1,7))
    return amp*s*np.minimum(1,t/.005)
def bass(f,amp,d):
    t=T(d); return amp*(np.sin(2*np.pi*f*t)+.2*np.sin(2*np.pi*2*f*t))*np.minimum(1,t/.01)*np.exp(-t*1.5)*np.minimum(1,(d-t)/.03)
def kick(amp):
    t=T(.3); f=45+55*np.exp(-t*35); return amp*np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*12)
def brush(amp,d=.18):
    t=T(d); n=dark(rng.standard_normal(len(t))); return amp*n*np.exp(-t*25)*np.minimum(1,t/.004)
def clap(amp):
    t=T(.2); n=dark(rng.standard_normal(len(t))); return amp*n*np.exp(-t*30)
def pad(f,amp,d):
    t=T(d+1); env=np.minimum(1,t/.6)*np.where(t<d,1,np.exp(-(t-d)*3))
    return amp*env*(np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*1.003*t))
C={'C':[48,60,64,67],'G':[43,59,62,67],'Am':[45,60,64,69],'F':[41,60,65,69],'Dm':[38,57,62,65],'Em':[40,59,64,67],'E7':[40,59,62,68],'Bb':[46,58,62,65]}
def finish(m,name,lp=5000):
    o=m.o; 
    for dly,g in [(.041,.18),(.067,.14),(.101,.1),(.151,.07)]:
        d=int(dly*SR); o[d:,0]+=g*o[:-d,1]; o[d:,1]+=g*o[:-d,0]
    t=np.arange(N)/SR; o*=(np.minimum(1,t/1.2)*np.minimum(1,(DUR-t)/3))[:,None]
    o/=np.max(np.abs(o))*1.1
    with wave.open(f'/tmp/mus/{name}.wav','wb') as w:
        w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((o*32767).astype(np.int16).tobytes())
# A · Morning walk: marimba arpeggio, 100 bpm, soft kick, bass. bright-ish, cheerful
def A():
    m=Mix(); bpm=100; b=60/bpm; prog=['C','Am','F','G']
    for k in range(int(DUR/(4*b))+1):
        ch=C[prog[k%4]]; t0=k*4*b
        m.add(bass(midi(ch[0]-12),.35,2*b),t0); m.add(bass(midi(ch[0]-12),.28,2*b),t0+2*b)
        arp=[ch[1],ch[2],ch[3],ch[2]+12,ch[3],ch[2],ch[1]+12,ch[2]]
        for j,n in enumerate(arp): m.add(mallet(midi(n),.16 if j%2==0 else .11),t0+j*b/2,.35+.3*(j%2))
        if k>=1:
            for j in range(4): m.add(kick(.3 if j%2==0 else .18),t0+j*b)
        if k>=2:
            for j in range(4): m.add(brush(.035),t0+j*b+b/2,.6)
    finish(m,'A-morning-walk')
# B · Café piano: e-piano offbeat chords, walking bass, brushes, 92 bpm, warm & relaxed but moving
def B():
    m=Mix(); bpm=92; b=60/bpm; prog=['F','Em','Dm','C','Bb','Am','Dm','G']
    for k in range(int(DUR/(4*b))+1):
        ch=C[prog[k%8]]; t0=k*4*b
        walk=[ch[0],ch[0]+4,ch[0]+7,ch[0]+5]
        for j,n in enumerate(walk): m.add(bass(midi(n-12),.33,b*.95),t0+j*b)
        for j in (1,3):
            for q,n in enumerate(ch[1:]): m.add(epiano(midi(n),.09,b*.8),t0+j*b+q*.012,.4+.1*q)
        if k%2==1: m.add(epiano(midi(ch[3]+12),.06,b*1.5),t0+3.5*b,.7)
        if k>=1:
            for j in range(8): m.add(brush(.05 if j%2 else .03,.22),t0+j*b/2,.55)
            m.add(kick(.22),t0); m.add(kick(.15),t0+2.5*b)
    finish(m,'B-cafe-piano')
# C · Folk strum: nylon guitar strum, 112 bpm, claps on 2 & 4 (soft), optimistic
def Cc():
    m=Mix(); bpm=112; b=60/bpm; prog=['G','C','Em','C','G','C','D7' if False else 'Am','F']
    patt=[(0,'d'),(1,'d'),(1.5,'u'),(2.5,'u'),(3,'d'),(3.5,'u')]
    for k in range(int(DUR/(4*b))+1):
        ch=C[prog[k%8]]; t0=k*4*b
        m.add(bass(midi(ch[0]-12),.3,b*1.9),t0); m.add(bass(midi(ch[0]-5),.22,b*1.9),t0+2*b)
        for pos,dr in patt:
            notes=ch[1:] if dr=='d' else ch[:0:-1]
            for q,n in enumerate(notes): m.add(guitar(midi(n),.07 if dr=='d' else .05),t0+pos*b+q*.014,.3+.15*q)
        if k>=2:
            m.add(clap(.05),t0+b,.45); m.add(clap(.05),t0+3*b,.55)
            m.add(kick(.25),t0); m.add(kick(.2),t0+2*b)
    finish(m,'C-folk-strum')
# D · Lo-fi study: 84 bpm, warm chords with gentle pump, soft kick/snare, a bit of groove
def D():
    m=Mix(); bpm=84; b=60/bpm; prog=['F','Em','Am','C']
    for k in range(int(DUR/(4*b))+1):
        ch=C[prog[k%4]]; t0=k*4*b
        for q,n in enumerate(ch[1:]+[ch[2]+12]): m.add(epiano(midi(n),.07,4*b*.95),t0+q*.03,.35+.1*q)
        m.add(bass(midi(ch[0]-12),.32,b*1.4),t0); m.add(bass(midi(ch[0]-12),.25,b*.9),t0+1.75*b); m.add(bass(midi(ch[0]-5),.25,b*1.2),t0+2.5*b)
        if k>=1:
            m.add(kick(.32),t0); m.add(kick(.22),t0+1.75*b); m.add(kick(.26),t0+2.5*b)
            m.add(brush(.09,.25),t0+b,.5); m.add(brush(.09,.25),t0+3*b,.5)
            for j in range(8): m.add(brush(.018,.06),t0+j*b/2+(0.04 if j%2 else 0),.65)
    finish(m,'D-lofi-study')
for f in (A,B,Cc,D): f()
