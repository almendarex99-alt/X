# "LA CARTA DE AJUSTE" · short vertical de terror analógico (televisión de tubo). (escena, voz, texto, pronunciación, cap1, cap2, pausa, fx)
import json,os
S=[
('hook','n','Cuando la tele cerraba de madrugada, dejaba una imagen fija con un pitido. Se llamaba carta de ajuste.','','CARTA DE','*AJUSTE*',.4,''),
('rule','n','Mi abuela decía que nunca había que quedarse mirándola.','','NUNCA TE','*QUEDES MIRANDO*',.45,''),
('sleep','n','Yo tenía insomnio, y la dejaba puesta para dormirme con el pitido.','','3:00 AM','',.4,''),
('n1','n','Una noche, en el círculo del centro, había una silueta.','','UNA','*SILUETA*',.5,''),
('n2','n','La noche siguiente estaba más cerca.','','','',.55,''),
('breath','n','Y el pitido ya no era un pitido. Sonaba como alguien respirando.','','','',.5,''),
('n3','n','La tercera noche, la carta de ajuste no salió. Salía un salón.','','','',.35,''),
('mine','n','Mi salón. Visto desde la tele.','','MI','*SALÓN*',.45,''),
('hand','n','Levanté la mano. En la pantalla, yo también la levanté.','','','',.45,''),
('behind','n','Y detrás de mí, de pie, había alguien.','','DETRÁS','*DE MÍ*',.55,'hit'),
('turn','n','Me giré. No había nadie.','','','',.55,''),
('lean','n','Volví a mirar la pantalla. Se había inclinado sobre mí.','','','',.5,'hit'),
('off','n','Apagué la tele con el mando.','','','',.4,''),
('glass','n','En el cristal negro se reflejaba el salón.','','','',.35,''),
('face','n','Y en el reflejo, su cara estaba pegada a la mía.','','SU CARA','*PEGADA A LA MÍA*',.6,'hit'),
('dawn','n','No me moví hasta que entró la luz por la ventana.','','','',.4,''),
('day','n','Con luz, el reflejo solo me mostraba a mí.','','','',.55,''),
('on','n','A las tres de la madrugada siguiente, la tele se encendió sola.','','3:00 AM','',.4,''),
('empty','n','Carta de ajuste. El círculo del centro estaba vacío.','','','',.5,''),
('end','n','Ya no le hacía falta la tele.','','YA NO LE HACÍA FALTA','*LA TELE*',.3,'stinger'),
]
d=os.path.dirname(os.path.abspath(__file__))
json.dump([dict(scene=a,voice=v,text=b,say=c or b,cap1=e,cap2=f,pad=g,fx=h,speed=(.9 if v=='v' else .97)) for a,v,b,c,e,f,g,h in S],open(os.path.join(d,'lines.json'),'w'),ensure_ascii=False,indent=0)
print(len(S),'líneas',sum(len(b.split()) for a,v,b,*_ in S),'palabras')
