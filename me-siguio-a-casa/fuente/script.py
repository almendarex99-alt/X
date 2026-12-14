# "ME SIGUIÓ A CASA" · short vertical de 1 minuto. (escena, texto, pronunciación, cap1, cap2, pausa, fx)
import json,os
S=[
('hook','Si alguien te sigue hasta casa, no enciendas la luz.','','SI ALGUIEN TE SIGUE','*NO ENCIENDAS* LA LUZ',.35,''),
('hook2','Y sobre todo… no pierdas las llaves.','Y sobre todo... no pierdas las llaves.','Y SOBRE TODO…','NO PIERDAS *LAS LLAVES*',.7,'hit'),
('street','Volvía del trabajo. Once de la noche, lloviendo.','','11:00 PM','',.3,''),
('street','A mitad de la calle, oí pasos detrás de mí.','','PASOS','*DETRÁS DE MÍ*',.15,''),
('street','Me paré. Los pasos también.','','ME PARÉ…','*Y ELLOS TAMBIÉN*',1.1,''),
('look','Bajo la farola de la esquina había alguien. Quieto.','','BAJO LA FAROLA','*HABÍA ALGUIEN*',.5,'stinger'),
('keys','Puse las llaves entre los dedos y caminé más rápido.','','LAS LLAVES','*ENTRE LOS DEDOS*',.2,''),
('portal','En el portal, las manos me temblaban tanto que se me cayeron.','','SE ME','*CAYERON*',.7,''),
('portal2','Las recogí, entré y cerré de golpe.','','','',.6,''),
('apt','Subí a oscuras y cerré con dos vueltas.','','DOS','*VUELTAS*',.7,''),
('switch','No encendí la luz. Así no sabría cuál era mi ventana.','','NO ENCENDÍ','*LA LUZ*',.4,''),
('window','Me asomé. La calle estaba vacía.','','LA CALLE','*VACÍA*',.9,''),
('phone','Entonces vibró el móvil. Número desconocido.','','NÚMERO','*DESCONOCIDO*',.3,''),
('phone','«Buena idea, lo de la luz. Pero se te cayó esto.»','Buena idea, lo de la luz. Pero se te cayó esto.','','',.4,'hit'),
('phone2','Era mi llavero. Con el número de mi piso.','','MI LLAVERO','*3º B*',.4,''),
('knock','Y alguien llamó a mi puerta.','','TOC','*TOC TOC*',1.9,''),
('under','Por debajo, asomó una foto. Era yo, en mi ventana. A oscuras.','','ERA YO','*A OSCURAS*',.3,'stinger'),
]
d=os.path.dirname(os.path.abspath(__file__))
json.dump([dict(scene=a,text=b,say=c or b,cap1=e,cap2=f,pad=g,fx=h,speed=.97,voice='n') for a,b,c,e,f,g,h in S],open(os.path.join(d,'lines.json'),'w'),ensure_ascii=False,indent=0)
print(len(S),'líneas',sum(len(b.split()) for a,b,*_ in S),'palabras')
