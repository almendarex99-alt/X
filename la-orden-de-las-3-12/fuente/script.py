# "LA ORDEN DE LAS 3:12" · short vertical. (escena, voz, texto, pronunciación, cap1, cap2, pausa, fx)
import json,os
S=[
('hook','n','Mi altavoz inteligente lleva tres noches obedeciendo órdenes que yo no he dado.','','ÓRDENES','*QUE NO DI*',.45,''),
('hist','n','Esta mañana abrí el historial de voz. Todas eran de madrugada.','','TODAS','*DE MADRUGADA*',.35,''),
('hist','n','«Nube, desactiva la alarma.»','Nube, desactiva la alarma.','','',.25,''),
('hist','n','«Nube, ¿cuánto tarda un somnífero en hacer efecto?»','Nube, ¿cuánto tarda un somnífero en hacer efecto?','','',.25,''),
('hist','n','«Nube, ¿Mario está dormido?»','Nube, ¿Mario está dormido?','MARIO','*SOY YO*',.6,''),
('wardrobe','n','Desde que me mudé, el armario del salón amanecía entreabierto. Lo cerraba con una silla.','','UNA','*SILLA*',.4,''),
('rec','n','Esa noche dejé el móvil grabando el salón. Y me hice el dormido.','','','',.5,''),
('blue','n','A las tres y doce, el anillo del altavoz se encendió en azul.','','3:12','',.7,''),
('chair','n','La silla se movió sola. Poco a poco.','','','',.6,''),
('emerge','n','Y del armario salió un hombre.','','UN','*HOMBRE*',1.0,'stinger'),
('speak','v','Nube… desactiva la alarma.','Nube... desactiva la alarma.','','',.35,''),
('speak','a','Alarma desactivada.','','','',.5,''),
('speak','v','Nube… ¿Mario sigue dormido?','Nube... ¿Mario sigue dormido?','','',.4,''),
('watch','n','Mi reloj lo medía todo. Y mi corazón se me desbocó.','','MI RELOJ','*LO MEDÍA TODO*',.5,''),
('speak2','a','El pulso de Mario es de ciento diez. Probablemente esté despierto.','','PROBABLEMENTE','*DESPIERTO*',.7,''),
('turn','n','El hombre giró la cabeza. Y echó a andar hacia mi cuarto.','','','',.5,''),
('door','n','Su sombra se paró en mi puerta.','','','',.9,''),
('sos','n','Bajo la manta, pulsé el botón de emergencias.','','','',.5,''),
('retreat','n','Oyó el pitido. Y volvió al armario, sin ninguna prisa.','','SIN','*PRISA*',.5,''),
('hide','n','La policía encontró un tabique falso. Un colchón. Botellas. Y una libreta con mis horarios.','','','',.4,''),
('hide','n','De él, ni rastro.','','NI RASTRO','',.5,''),
('final','n','Esta noche duermo en casa de mi hermano. Pero el altavoz acaba de avisarme.','','','',.4,''),
('final','v','Nube… avísame cuando vuelva Mario.','Nube... avísame cuando vuelva Mario.','AVÍSAME CUANDO','*VUELVA MARIO*',.3,'stinger'),
]
d=os.path.dirname(os.path.abspath(__file__))
json.dump([dict(scene=a,voice=v,text=b,say=c or b,cap1=e,cap2=f,pad=g,fx=h,speed=(.88 if v=='v' else .97)) for a,v,b,c,e,f,g,h in S],open(os.path.join(d,'lines.json'),'w'),ensure_ascii=False,indent=0)
print(len(S),'líneas',sum(len(b.split()) for a,v,b,*_ in S),'palabras')
