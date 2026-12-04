# "LA EMISORA DE LOS NÚMEROS" · short vertical. (escena, voz, texto, pronunciación, cap1, cap2, pausa, fx)
import json,os
S=[
('hook','n','Hay radios que llevan décadas leyendo números sin parar. Y nadie sabe para quién.','','NÚMEROS','*SIN PARAR*',.45,''),
('find','n','Son emisoras de números: mensajes en clave para espías. Yo encontré una a las tres de la madrugada.','','3:00 AM','',.35,''),
('radio','r','Atención. Atención. Cuatro, siete, nueve. Cero, dos, uno.','','','',.4,''),
('rec','n','La grabé en una cinta y apunté los números en mi libreta.','','','',.4,''),
('key','n','Pegada a la tapa trasera de la radio de mi abuelo, había una tabla de claves.','','UNA TABLA','*DE CLAVES*',.4,''),
('decode','n','Con la tabla, los números se convirtieron en letras. La primera palabra fue mi nombre.','','MI','*NOMBRE*',.5,''),
('msg1','n','«Daniel. No abras la puerta.»','Daniel. No abras la puerta.','NO ABRAS','*LA PUERTA*',1.0,'hit'),
('knock','n','Entonces llamaron. Tres golpes, muy despacio.','','','',1.1,''),
('neigh','w','Daniel… soy Carmen, la del cuarto. Ábreme, por favor. Tengo miedo.','Daniel... soy Carmen, la del cuarto. Ábreme, por favor. Tengo miedo.','','',.5,''),
('decode2','n','La radio seguía leyendo. Y mi lápiz seguía escribiendo.','','','',.4,''),
('msg2','n','«No es tu vecina.»','No es tu vecina.','NO ES','*TU VECINA*',.8,'hit'),
('peep','n','Me acerqué a la mirilla. Era Carmen. Pero sus pies apuntaban hacia atrás.','','SUS PIES','*HACIA ATRÁS*',.7,''),
('lips','n','Y sus labios se movían al ritmo de la radio.','','','',.35,''),
('digits','r','Siete. Tres. Ocho.','','','',.5,''),
('ask','n','Susurré, pegado a la puerta: «¿Quién eres?»','Susurré, pegado a la puerta: ¿Quién eres?','','',.9,''),
('msg3','n','«Ya tiene tu voz.»','Ya tiene tu voz.','YA TIENE','*TU VOZ*',.5,'stinger'),
('off','n','Apagué la radio. No abrí. Pasé la noche en el suelo.','','','',.5,''),
('dawn','n','A las siete volvió la verdadera Carmen, con su maleta. Llevaba una semana fuera.','','','',.5,''),
('end','n','Anoche, a las tres, la radio se encendió sola.','','','',.5,''),
('final','m','Daniel… soy yo. Ábreme.','Daniel... soy yo. Ábreme.','«ÁBREME»','',.3,'stinger'),
]
d=os.path.dirname(os.path.abspath(__file__))
json.dump([dict(scene=a,voice=v,text=b,say=c or b,cap1=e,cap2=f,pad=g,fx=h,speed=(.9 if v in 'rw' else .97)) for a,v,b,c,e,f,g,h in S],open(os.path.join(d,'lines.json'),'w'),ensure_ascii=False,indent=0)
print(len(S),'líneas',sum(len(b.split()) for a,v,b,*_ in S),'palabras')
