# "LLUEVE CARNE" · Nº 9/100 · short vertical de terror GRÁFICO (tipo A: cámara de seguridad del patio de una casa de pueblo, en color).
# Hecho real: el 3 de marzo de 1876, cerca de Olympia Springs (condado de Bath, Kentucky), cayeron trozos de carne del cielo despejado
# durante varios minutos sobre una granja. Al microscopio se identificaron pulmón, músculo y cartílago. La explicación más aceptada
# (propuesta ese mismo año por el doctor L. D. Kastenbine) es que eran buitres que vomitaban: los buitres regurgitan cuando se asustan
# para pesar menos y poder despegar. Y también dan de comer a sus crías regurgitando la comida en su boca.
# El resto (el pueblo de Teruel, el pajar, el perro, la oreja, la senderista y lo que vive en el pajar) es ficción del canal.
import json,os
S=[
('hook','Esta es la cámara del patio de mi casa, ayer a mediodía. Eso que cae del cielo es carne cruda. Y no es la primera vez.','LLUEVE','*CARNE*',.5,''),
('real1','Ya ha pasado antes. El tres de marzo de mil ochocientos setenta y seis, en una granja de Kentucky, llovió carne durante varios minutos, con el cielo despejado.','YA PASÓ','*EN 1876*',.4,''),
('real2','La analizaron: era pulmón, músculo y cartílago. La explicación más aceptada: buitres. Cuando algo los asusta, vomitan para pesar menos y escapar.','ERAN','*BUITRES*',.4,''),
('setup','Detrás de mi casa, en un pueblo de Teruel, hay un cortado lleno de buitres. Así que pensé lo mismo.','PENSÉ','*LO MISMO*',.4,''),
('pajar','Pero aquí nada los asusta. Y la carne cae siempre en el mismo sitio: delante del pajar.','DELANTE','*DEL PAJAR*',.5,''),
('noche','Por la mañana, ya no está. Y mi perro no se acerca al pajar. Se pasa la noche ladrándole.','YA NO','*ESTÁ*',.5,''),
('oreja','El martes, entre la carne, cayó una oreja. Con un pendiente.','UNA','*OREJA*',.6,''),
('chica','Desde el domingo buscan a una chica que se perdió haciendo una ruta por la sierra.','SE PERDIÓ','*EN LA SIERRA*',.5,''),
('puerta','Anoche dejé la cámara grabando. A las tres y diez, la puerta del pajar se abrió desde dentro.','SE ABRIÓ','*DESDE DENTRO*',.5,''),
('crias','Los buitres no solo vomitan cuando tienen miedo. También lo hacen para dar de comer a sus crías.','DAN DE COMER','*A SUS CRÍAS*',.6,''),
('giro','Llevan un mes dando de comer a algo que vive en mi pajar.','ALGO VIVE','*EN MI PAJAR*',.9,''),
('hoy','Hoy no ha caído carne. Y la cadena del perro está rota.','LA CADENA','*ROTA*',.7,''),
('ahora','Ahora mismo, la puerta del pajar está abierta. Y tiene hambre.','TIENE','*HAMBRE*',.8,''),
('last','Si ves buitres dando vueltas encima de tu casa, no es por ti. Es por lo que vive dentro.','NO ES','*POR TI*',0,''),
]
d=os.path.dirname(os.path.abspath(__file__))
L=[]
for a,b,e,f,g,h in S:
    L.append(dict(scene=a,voice='n',text=b,say=b,cap1=e,cap2=f,pad=g,fx=h,speed=.97))
L[-1]['tail']=7.4   # sale del pajar hacia la cámara, el pico abierto, corte, nieve y la cartela con el título y el número
json.dump(L,open(os.path.join(d,'lines.json'),'w'),ensure_ascii=False,indent=0)
print(len(S),'líneas',sum(len(b.split()) for a,b,*_ in S),'palabras')
