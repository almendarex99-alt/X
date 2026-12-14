# "EL CAJÓN 14" · short vertical de terror analógico (cámaras de seguridad de un depósito de cadáveres). (escena, voz, texto, pronunciación, cap1, cap2, pausa, fx)
import json,os
S=[
('hook','n','Esta es la cámara dos del depósito de cadáveres de un hospital. Son las cuatro y doce de la madrugada.','','CÁMARA 2','*4:12 AM*',.4,''),
('lazaro','n','Existe el síndrome de Lázaro: corazones que vuelven a latir minutos después de dar a alguien por muerto.','','SÍNDROME','*DE LÁZARO*',.45,''),
('shift','n','Yo hacía el turno de noche en el depósito. A las tres y cuarenta bajaron a un hombre.','','3:40 AM','',.4,''),
('cpr','n','Cuarenta minutos de reanimación. Tenía el pecho hundido de las compresiones.','','PECHO','*HUNDIDO*',.45,''),
('drawer','n','Lo metí en el cajón catorce y cerré.','','CAJÓN','*14*',.45,''),
('knock','n','A las cuatro empezaron los golpes. Desde dentro.','','DESDE','*DENTRO*',.5,'hit'),
('open','n','Fui a abrir. Estaba igual: frío, gris, con los ojos abiertos.','','','',.45,''),
('nails','n','Pero tenía los dedos en carne viva. Se había arrancado las uñas arañando la puerta.','','SIN','*UÑAS*',.55,'hit'),
('call','n','Lo devolví al cajón y llamé a la doctora de guardia. Me dijo que los cuerpos se mueven al enfriarse.','','','',.4,''),
('watch','n','Me senté a vigilar las cámaras.','','','',.4,''),
('lights','n','A las cuatro y doce se apagaron todas las luces.','','4:12 AM','',.45,''),
('opens','n','En la cámara dos, el cajón catorce se abrió desde dentro.','','','',.45,'hit'),
('crawl','n','Salió arrastrándose, y dejaba un rastro de sangre en el suelo.','','UN RASTRO','*DE SANGRE*',.45,''),
('stand','n','Se levantó. Las costillas rotas se le movían bajo la piel.','','','',.45,''),
('neck','n','Y giró la cabeza hacia la cámara. Del todo. Le crujió el cuello.','','DEL','*TODO*',.55,'hit'),
('hide','n','Apagué el monitor y me escondí debajo de la mesa.','','','',.4,''),
('doc','n','Entonces sonó el ascensor. La doctora bajaba a verlo.','','','',.45,''),
('thud','n','Oí un golpe seco. Y después, un cajón cerrándose.','','','',.5,'hit'),
('morning','n','A las siete, el turno de mañana encontró el cajón catorce vacío.','','','',.45,''),
('end','n','Y desde dentro del quince, la doctora arañaba la puerta.','','LA DOCTORA','*ARAÑABA LA PUERTA*',.3,'stinger'),
]
d=os.path.dirname(os.path.abspath(__file__))
json.dump([dict(scene=a,voice=v,text=b,say=c or b,cap1=e,cap2=f,pad=g,fx=h,speed=(.9 if v=='v' else .97)) for a,v,b,c,e,f,g,h in S],open(os.path.join(d,'lines.json'),'w'),ensure_ascii=False,indent=0)
print(len(S),'líneas',sum(len(b.split()) for a,v,b,*_ in S),'palabras')
