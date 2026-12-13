import numpy as np, wave
SR=44100; DUR=62.7; N=int(SR*DUR); out=np.zeros((N,2),np.float32)
def midi(m): return 440*2**((m-69)/12)
rng=np.random.default_rng(7)
def tone(f,t0,dur,amp,pan=0.5,att=1.2,rel=1.8):
    n=int((dur+rel)*SR); t=np.arange(n)/SR
    det=[0,-0.12,0.1]  # slow chorus
    s=sum(np.sin(2*np.pi*f*(1+d/100)*t+rng.uniform(0,6))*(1 if i==0 else .5) for i,d in enumerate(det))
    s+=0.18*np.sin(2*np.pi*2*f*t)   # soft second harmonic only
    env=np.clip(t/att,0,1)**1.5*np.where(t<dur,1,np.exp(-(t-dur)/rel*2.5))
    s*=env*amp
    i=int(t0*SR); e=min(N,i+n)
    if e>i:
        out[i:e,0]+=s[:e-i]*(1-pan); out[i:e,1]+=s[:e-i]*pan
# slow: 4.8 s per chord, Fmaj7 - Cadd9/E - Dm7 - Bbmaj7 ... warm, unresolved, calm
B=4.8
prog=[[41,53,57,60,64],[40,52,55,62,64],[38,50,57,60,65],[34,50,57,62,65]]
for k in range(int(DUR/B)+1):
    ch=prog[k%4]; t0=k*B
    tone(midi(ch[0]),t0,B,0.20,0.5,0.8,1.5)          # bass
    for j,m in enumerate(ch[1:]):
        tone(midi(m),t0+0.08*j,B,0.075,0.3+0.13*j,1.6,2.0)
# low-pass (one-pole x3) to remove any brightness
def lp(x,fc):
    a=np.exp(-2*np.pi*fc/SR); y=np.empty_like(x); z=0.0
    from scipy.signal import lfilter
    return lfilter([1-a],[1,-a],x)
try:
    import scipy
    for c in range(2):
        for _ in range(3): out[:,c]=lp(out[:,c],1800)
except ImportError:
    print('no scipy')
# soft reverb via delays
for dly,g in [(0.053,.3),(0.089,.25),(0.131,.2),(0.197,.15),(0.263,.1)]:
    d=int(dly*SR); out[d:,0]+=g*out[:-d,1]; out[d:,1]+=g*out[:-d,0]
t=np.arange(N)/SR; fade=(np.minimum(1,t/2.5)*np.minimum(1,(DUR-t)/3.5))[:,None]
out*=fade; out/=np.max(np.abs(out))*1.15
with wave.open('/tmp/mus/music2.wav','wb') as w:
    w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((out*32767).astype(np.int16).tobytes())
