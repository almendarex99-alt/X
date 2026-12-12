# "EL ÚLTIMO VIAJE" · short vertical. (escena, voz, texto, pronunciación, cap1, cap2, pausa, fx)
import json,os
S=[
('hook','n','Si tu conductor no se parece a la foto de la aplicación… no te subas.','Si tu conductor no se parece a la foto de la aplicación... no te subas.','NO SE PARECE','*A LA FOTO*',.45,''),
('app','n','Eran las tres de la mañana. Pedí un coche para volver a casa.','','3:00 AM','',.25,''),
('app','n','Andrés. Cuatro coma nueve estrellas. Sedán gris.','','ANDRÉS','*★ 4,9*',.4,''),
('arrive','n','La matrícula coincidía. Así que subí.','','LA MATRÍCULA','*COINCIDÍA*',.6,''),
('inside','n','El conductor llevaba la gorra muy bajada. No dijo ni una palabra.','','NI UNA','*PALABRA*',.35,''),
('lock','n','Al arrancar, oí el seguro de las puertas.','','','',.6,''),
('mirror','n','Por el retrovisor, sus ojos no miraban la carretera. Me miraban a mí.','','ME MIRABAN','*A MÍ*',.5,''),
('map','n','En el mapa, el coche se salió de la ruta.','','FUERA','*DE LA RUTA*',.4,''),
('notif','n','Entonces vibró el móvil. «Andrés ha cancelado tu viaje.»','Entonces vibró el móvil. Andrés ha cancelado tu viaje.','HA CANCELADO','*TU VIAJE*',.5,'hit'),
('thump','n','Y desde el maletero, alguien golpeó tres veces.','','EL','*MALETERO*',1.6,''),
('door','n','Tiré de la manilla. Bloqueada.','','','*BLOQUEADA*',.4,''),
('call','n','Pulsé «llamar al conductor».','Pulsé: llamar al conductor.','','',.5,''),
('ring','n','Y su móvil empezó a sonar… dentro del maletero.','Y su móvil empezó a sonar... dentro del maletero.','SONABA','*EN EL MALETERO*',1.0,'stinger'),
('radio','n','El hombre de la gorra subió la radio. Y habló, sin girarse.','','','',.2,''),
('radio','d','Abróchate el cinturón. Ya queda poco.','','YA QUEDA','*POCO*',.8,''),
('police','n','En un semáforo, paró una patrulla a nuestro lado. Golpeé el cristal con todas mis fuerzas.','','','',.5,''),
('after','n','Encontraron a Andrés en el maletero. Vivo. El de la gorra huyó a pie.','','','',.4,''),
('rating','n','Esa noche, la aplicación ya tenía una valoración mía. Del conductor.','','UNA','*VALORACIÓN*',.5,''),
('final','n','Cinco estrellas. «Pasajero tranquilo. Repetiría.»','Cinco estrellas. Pasajero tranquilo. Repetiría.','«REPETIRÍA»','',.3,'stinger'),
]
d=os.path.dirname(os.path.abspath(__file__))
json.dump([dict(scene=a,voice=v,text=b,say=c or b,cap1=e,cap2=f,pad=g,fx=h,speed=(.9 if v=='d' else .97)) for a,v,b,c,e,f,g,h in S],open(os.path.join(d,'lines.json'),'w'),ensure_ascii=False,indent=0)
print(len(S),'líneas',sum(len(b.split()) for a,v,b,*_ in S),'palabras')
