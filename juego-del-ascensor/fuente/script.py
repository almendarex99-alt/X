# "EL JUEGO DEL ASCENSOR" · short vertical. (escena, voz, texto, pronunciación, cap1, cap2, pausa, fx)
import json,os
S=[
('hook','n','En el juego del ascensor hay una regla: nunca mires a la mujer de la quinta.','','NUNCA MIRES','A LA MUJER *DE LA QUINTA*',.5,''),
('lobby','n','Lo jugué a las dos de la mañana, en el edificio vacío de mi oficina.','Lo jugué a las dos de la mañana, en el edificio vacío de mi oficina.','2:00 AM','*EDIFICIO VACÍO*',.35,''),
('seq','n','Entré solo y pulsé la secuencia. Cuatro. Dos. Seis. Dos. Diez.','','4 · 2 · 6','*2 · 10*',.3,''),
('floors','n','En cada planta, las puertas se abrían a un pasillo a oscuras.','','','',.3,''),
('five','n','En la décima, pulsé el cinco.','','PULSÉ','*EL CINCO*',.9,''),
('enter','n','Quinta planta. Y entró alguien.','','Y ENTRÓ','*ALGUIEN*',.8,'stinger'),
('refl','n','No la miré. Solo vi sus zapatos en el reflejo de la puerta.','','NO LA MIRÉ','',.5,''),
('up','n','Pulsé el uno. Pero el ascensor empezó a subir.','','EMPEZÓ','*A SUBIR*',.2,''),
('count','n','Seis. Siete. Ocho. Nueve. Diez.','','','',.5,''),
('ten','n','Las puertas se abrieron a un pasillo rojo. Al fondo, una cruz encendida.','','UN PASILLO','*ROJO*',.6,''),
('again','n','Sabía que no debía salir. Volví a pulsar la secuencia.','','','',.3,''),
('whisper','n','Entonces ella habló, pegada a mi nuca.','','','',.15,''),
('whisper','w','¿No te bajas?','','¿NO TE','*BAJAS?*',.9,'hit'),
('down','n','No contesté. Pulsé el uno. Y esta vez, bajamos.','','','',.6,''),
('cctv','n','Al día siguiente, el vigilante me enseñó la grabación.','','LA','*GRABACIÓN*',.3,''),
('cctv','n','El ascensor no se movió en toda la noche.','','NO SE','*MOVIÓ*',.3,''),
('cctv','n','Yo estaba ahí, pulsando botones durante veinte minutos.','','20','*MINUTOS*',.3,''),
('cctv2','n','Y detrás de mí, quieta, había una mujer. Desde el principio.','','DESDE','*EL PRINCIPIO*',.6,'stinger'),
('face','n','En el último fotograma, levanta la cabeza… y mira a la cámara.','En el último fotograma, levanta la cabeza... y mira a la cámara.','','*MIRA A LA CÁMARA*',.3,''),
]
d=os.path.dirname(os.path.abspath(__file__))
json.dump([dict(scene=a,voice=v,text=b,say=c or b,cap1=e,cap2=f,pad=g,fx=h,speed=(1.0 if v=='w' else .96)) for a,v,b,c,e,f,g,h in S],open(os.path.join(d,'lines.json'),'w'),ensure_ascii=False,indent=0)
print(len(S),'líneas',sum(len(b.split()) for a,v,b,*_ in S),'palabras')
