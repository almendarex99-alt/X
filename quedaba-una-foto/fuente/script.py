# "QUEDABA UNA FOTO" · short vertical de 1 minuto. (escena, texto, pronunciación, cap1, cap2, pausa, fx)
import json,os
S=[
('hook','Alguien me dejó una cámara desechable en el buzón. Le quedaba una sola foto.','','LE QUEDABA','*UNA SOLA FOTO*',.4,''),
('note','No tenía remitente. Solo una nota pegada: «Revela las demás».','No tenía remitente. Solo una nota pegada: Revela las demás.','«REVELA','*LAS DEMÁS*»',.5,''),
('photos','Las revelé esa misma tarde. La primera era mi portal, de noche.','','MI PORTAL','*DE NOCHE*',.25,''),
('photos','Luego, mi puerta. Mi pasillo. Mi habitación.','','MI PUERTA','*MI PASILLO*',.25,''),
('photos','Y en la última… estaba yo, durmiendo.','Y en la última... estaba yo, durmiendo.','ESTABA YO','*DURMIENDO*',.9,'stinger'),
('bed','Esa noche dejé la cámara en la mesilla. A las tres, se fue la luz.','Esa noche dejé la cámara en la mesilla. A las tres, se fue la luz.','A LAS 3','*SE FUE LA LUZ*',.5,''),
('whine','Y en la oscuridad, oí el silbido del flash cargándose.','','EL FLASH','*CARGÁNDOSE*',.6,''),
('grab','Cogí la cámara. Era lo único que podía iluminar algo.','','','',.3,''),
('flash','Disparé hacia la puerta. Nada.','','','*NADA*',.6,''),
('counter','El contador estaba a cero. Pero el flash volvió a cargarse.','','CONTADOR','*A CERO*',.5,''),
('flash','Disparé otra vez. Había alguien al fondo del pasillo.','','ALGUIEN','*EN EL PASILLO*',.5,'hit'),
('flash','Otra vez. Estaba en mi puerta.','','EN MI','*PUERTA*',.5,'hit'),
('flash','Otra. Ya no estaba.','','YA NO','*ESTABA*',1.2,''),
('behind','Entonces, el flash se disparó solo. Detrás de mí.','Entonces, el flash se disparó solo. Detrás de mí.','DETRÁS','*DE MÍ*',1.0,'stinger'),
('morning','Por la mañana, en mi buzón había una foto nueva.','','UNA FOTO','*NUEVA*',.3,''),
('lastphoto','Era yo, de espaldas, con la cámara en la mano.','','ERA YO','*DE ESPALDAS*',.5,''),
('loop','Y en la cámara… volvía a quedar una foto.','Y en la cámara... volvía a quedar una foto.','VOLVÍA A QUEDAR','*UNA FOTO*',.2,''),
]
d=os.path.dirname(os.path.abspath(__file__))
json.dump([dict(scene=a,text=b,say=c or b,cap1=e,cap2=f,pad=g,fx=h,speed=.95,voice='n') for a,b,c,e,f,g,h in S],open(os.path.join(d,'lines.json'),'w'),ensure_ascii=False,indent=0)
print(len(S),'líneas',sum(len(b.split()) for a,b,*_ in S),'palabras')
