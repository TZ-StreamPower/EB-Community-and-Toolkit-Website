import numpy as np, wave
SR=44100; BPM=104; beat=60/BPM; bar=4*beat
DUR=62.7
N=int(SR*(DUR+1)); out=np.zeros(N,np.float32)
def midi(m): return 440*2**((m-69)/12)
def pluck(f,t0,dur,amp):
    n=int(dur*SR); t=np.arange(n)/SR
    s=np.zeros(n,np.float32)
    for h,a in [(1,1),(2,.5),(3,.28),(4,.15),(5,.08),(6,.05)]:
        s+=a*np.sin(2*np.pi*f*h*t)*np.exp(-t*(3.2+h*1.6))
    s*=np.minimum(1,t/0.004)
    i=int(t0*SR); e=min(N,i+n)
    if e>i: out[i:e]+=amp*s[:e-i]
def pad(f,t0,dur,amp):
    n=int(dur*SR); t=np.arange(n)/SR
    s=(np.sin(2*np.pi*f*t)+.3*np.sin(2*np.pi*2*f*t)+.12*np.sin(2*np.pi*3*f*t))
    env=np.minimum(1,t/0.25)*np.minimum(1,(dur-t)/0.4)
    i=int(t0*SR); e=min(N,i+n)
    if e>i: out[i:e]+=amp*(s*env)[:e-i]
rng=np.random.default_rng(3)
def shaker(t0,amp):
    n=int(0.09*SR); t=np.arange(n)/SR
    s=rng.standard_normal(n)*np.exp(-t*55); s=np.diff(np.concatenate([[0],s]))  # bright
    i=int(t0*SR); e=min(N,i+n)
    if e>i: out[i:e]+=amp*s[:e-i]
def kick(t0,amp):
    n=int(0.25*SR); t=np.arange(n)/SR
    f=48+60*np.exp(-t*30); s=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*14)
    i=int(t0*SR); e=min(N,i+n)
    if e>i: out[i:e]+=amp*s[:e-i]
# C G Am F  (and a lift: F G C C at section ends)
chords={'C':[60,64,67],'G':[55,59,62],'Am':[57,60,64],'F':[53,57,60],'Dm':[50,53,57],'Em':[52,55,59]}
prog=['C','G','Am','F']*2+['F','G','Em','Am','Dm','G','C','C']
patt=[0,2,1,2, 0,2,1,2]  # arpeggio index per eighth
mel=[None]*0
nb=int(DUR/bar)+1
for b in range(nb):
    ch=prog[b%len(prog)]; notes=chords[ch]; t0=b*bar
    section=b//8
    pad(midi(notes[0]-12),t0,bar,0.10)
    pad(midi(notes[0]-24),t0,bar,0.07)
    for k in range(8):
        n=notes[patt[k]]+(12 if k in(3,7) else 0)
        pluck(midi(n+12),t0+k*beat/2,0.9,0.16 if k%2==0 else 0.11)
    if b>=2:
        for k in range(8):
            if k%2==1: shaker(t0+k*beat/2,0.05)
        kick(t0,0.35); kick(t0+2*beat,0.28)
    # simple whistle-like melody in sections 2+
    if section>=1 and b<nb-2:
        top=notes[2]+12
        for k,(off,d) in enumerate([(0,1.5),(1.5,.5),(2,1),(3,1)]):
            m=top+[0,2,-1,0][k] if k else top
            m=max(min(m,84),67)
            pad(midi(m+12),t0+off*beat,d*beat*0.95,0.035)
out=out[:int(SR*DUR)]
# gentle reverb: few delays
for dly,g in [(0.031,.25),(0.047,.2),(0.071,.15),(0.113,.1)]:
    d=int(dly*SR); out[d:]+=g*out[:-d]
t=np.arange(len(out))/SR
out*=np.minimum(1,t/1.5)*np.minimum(1,(DUR-t)/3.0)
out/=np.max(np.abs(out))*1.12
st=np.stack([out,np.roll(out,int(0.012*SR))*0.96],1)
with wave.open('/tmp/mus/music.wav','wb') as w:
    w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((st*32767).astype(np.int16).tobytes())
