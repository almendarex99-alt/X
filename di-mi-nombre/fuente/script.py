# "DI MI NOMBRE" · Nº 3/100 · short vertical de terror GRÁFICO (cámaras a color de un taller de chapa de Barakaldo, 1996).
# Hecho real: Orléans, 28 de junio de 1905. Guillotinan a Henri Languille. El doctor Beaurieux observa la cabeza: tras unos segundos de
# espasmos, grita «¡Languille!» y los párpados se levantan y los ojos se fijan en los suyos; lo llama otra vez y vuelve a mirarle; a la
# tercera ya no responde. Lo publicó en los Archivos de Antropología Criminal; el relato sigue discutido.
# El resto (Barakaldo 1996, Íñigo, Aitor, la cizalla y las cámaras) es ficción. Rotación del canal: tipo A (gráfico, muy sangriento).
import json,os
S=[
('hook','Esta es la cámara de la nave donde trabajaba. Eso de detrás de la cizalla es la cabeza de mi compañero. Y acaba de abrir los ojos.','ACABA DE','*ABRIR LOS OJOS*',.45,''),
('real1','En mil novecientos cinco, en Orléans, guillotinaron a un hombre llamado Henri Languille. Un médico se acercó a la cabeza y gritó su nombre.','GRITÓ','*SU NOMBRE*',.4,''),
('real2','Los párpados se levantaron, y los ojos le miraron. Lo llamó otra vez, y volvió a mirarle. A la tercera, nada. Fueron unos treinta segundos.','UNOS TREINTA','*SEGUNDOS*',.4,''),
('setup','En mil novecientos noventa y seis yo hacía el turno de noche en un taller de Barakaldo, con Íñigo. A la cizalla grande la llamábamos la guillotina.','LA LLAMÁBAMOS','*LA GUILLOTINA*',.35,''),
('jam','A las dos y catorce se atascó una chapa. Íñigo levantó el protector y metió la cabeza para verla.','METIÓ','*LA CABEZA*',.3,''),
('drop','Y pisó el pedal.','PISÓ','*EL PEDAL*',7.2,''),
('call','Corrí hacia él y grité su nombre. Abrió los ojos. Me estaba mirando.','ME ESTABA','*MIRANDO*',.4,''),
('call2','Le llamé otra vez. Movió los labios. A la tercera, ya no.','MOVIÓ','*LOS LABIOS*',.5,''),
('after','Precintaron la guillotina. Fregamos el suelo con lejía. La mancha no se fue nunca.','LA MANCHA','*NO SE FUE*',.35,''),
('back','Un mes después volví al turno de noche, solo. A las dos y catorce, el pedal bajó solo. Y la cuchilla también.','BAJÓ','*LA CUCHILLA*',.45,''),
('walkie','Entonces sonó el walkie de Íñigo, el que guardábamos en la oficina. Dijo mi nombre.','DIJO','*MI NOMBRE*',1.7,''),
('go','Era su voz. Me llamaba desde la nave. Y fui.','ME LLAMABA','*DESDE LA NAVE*',.35,''),
('climax','A las dos y dieciséis, la cámara de la nave grabó esto.','','',8.6,''),
('twist','Desde esa noche, cada vez que alguien dice mi nombre, abro los ojos.','ABRO','*LOS OJOS*',.6,''),
('end','El taller está cerrado desde entonces. La cámara sigue grabando. Esto es de anoche.','','',4.4,''),
('last','Acabas de leer mi nombre.','ACABAS DE LEER','*MI NOMBRE*',0,''),
]
d=os.path.dirname(os.path.abspath(__file__))
L=[]
for a,b,e,f,g,h in S:
    L.append(dict(scene=a,voice='n',text=b,say=b.replace('Orléans','Orleáns').replace('walkie','guoki'),cap1=e,cap2=f,pad=g,fx=h,speed=.97))
L[-1]['tail']=5.2   # estática y la cartela con el título y el número
json.dump(L,open(os.path.join(d,'lines.json'),'w'),ensure_ascii=False,indent=0)
# voces dentro de la escena (las graba la cámara o salen por el walkie)
VX=[('grito1','¡Íñigo!',1.0),('grito2','¡Íñigo!',.95),('grito3','¡Íñigo!',.92),('walkie1','Aitor.',.78),('walkie2','Aitor.',.74),('walkie3','Aitor...',.7),('maite','¿Aitor?',1.0)]
json.dump([dict(scene=k,voice='n',text=t,say=t,cap1='',cap2='',pad=0,fx='',speed=s) for k,t,s in VX],open(os.path.join(d,'vx.json'),'w'),ensure_ascii=False,indent=0)
print(len(S),'líneas',sum(len(b.split()) for a,b,*_ in S),'palabras')
