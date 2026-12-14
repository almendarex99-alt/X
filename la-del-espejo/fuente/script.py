# "LA DEL ESPEJO" · Nº 5/100 · short vertical de terror ANALÓGICO SIN SANGRE (tipo C: videocámara casera, VHS-C, 1998).
# Hecho real: la ilusión de la cara extraña en el espejo (Giovanni Caputo, Universidad de Urbino, revista Perception, 2010).
# 50 adultos jóvenes se miraron a su propio reflejo durante 10 minutos en una habitación con muy poca luz (unos 0,8 lux en la cara).
# Al minuto, más o menos, todos empezaron a ver cosas. El 66 % vio su cara muy deformada; el 48 %, seres fantásticos o monstruosos;
# el 28 %, a una persona desconocida; el 18 %, la cara de uno de sus padres con los rasgos cambiados (el 10 %, de un padre ya muerto);
# el 18 %, la cara de un animal. El resto (Lucía, el narrador, la cinta y lo que pasa en ella) es ficción del canal.
import json,os
S=[
('hook','Mi hermana lleva nueve minutos mirándose al espejo. Fíjate en el reflejo. No la está mirando a ella. Te está mirando a ti.','TE ESTÁ','*MIRANDO A TI*',.5,''),
('real1','Es un experimento real. En dos mil diez, un psicólogo italiano sentó a cincuenta personas frente a un espejo, con muy poca luz, durante diez minutos.','DIEZ MINUTOS','*FRENTE AL ESPEJO*',.4,''),
('real2','Dos de cada tres vieron cómo se les deformaba la cara. Casi la mitad vio monstruos. Y algunos, la cara de un familiar muerto.','UN FAMILIAR','*MUERTO*',.4,''),
('setup','En mil novecientos noventa y ocho, mi hermana Lucía lo hizo para un trabajo de clase. Yo lo grababa con la cámara de mi padre.','UN TRABAJO','*DE CLASE*',.4,''),
('min3','Al minuto tres, al reflejo se le borraron los ojos.','SE LE BORRARON','*LOS OJOS*',.9,''),
('min6','Al seis, la cara del espejo ya no era la suya. Era la de una mujer mayor.','YA NO','*ERA LA SUYA*',.9,''),
('min9','Al nueve, le pedí que cerrara los ojos. Los cerró. El reflejo, no.','EL REFLEJO','*NO*',.9,''),
('turn','Le dije que parara. Lucía se giró hacia mí. El reflejo se quedó mirando a la cámara.','SE QUEDÓ','*MIRANDO*',.6,''),
('dark','Y se fue la luz.','SE FUE','*LA LUZ*',1.5,''),
('knock','En la oscuridad, alguien dio tres golpes en el cristal. Desde dentro.','DESDE','*DENTRO*',1.6,''),
('light','Cuando volvió la luz, Lucía me sonrió. Mi hermana nunca sonreía así.','NUNCA SONREÍA','*ASÍ*',.6,''),
('left','Desde esa noche, escribe al revés, como en un espejo. Y el lunar que tenía en la mejilla derecha ahora lo tiene en la izquierda.','ESCRIBE','*AL REVÉS*',.5,''),
('twist','Mi madre dice que es la misma. Pero la que salió del baño era la del espejo.','LA DEL','*ESPEJO*',.7,''),
('inside','La de verdad se quedó dentro. Y lleva veintiocho años buscando otro espejo por donde salir.','BUSCANDO','*OTRO ESPEJO*',.6,''),
('end','Cuando acabe este vídeo, tu pantalla se va a quedar negra.','TU PANTALLA','*SE QUEDA NEGRA*',.7,''),
('last','No te mires en ella.','NO TE','*MIRES EN ELLA*',0,''),
]
d=os.path.dirname(os.path.abspath(__file__))
L=[]
for a,b,e,f,g,h in S:
    L.append(dict(scene=a,voice='n',text=b,say=b,cap1=e,cap2=f,pad=g,fx=h,speed=.97))
L[-1]['tail']=6.2   # la pantalla negra, la cara que aparece en ella, los tres golpes y la cartela con el título y el número
json.dump(L,open(os.path.join(d,'lines.json'),'w'),ensure_ascii=False,indent=0)
print(len(S),'líneas',sum(len(b.split()) for a,b,*_ in S),'palabras')
