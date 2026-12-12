# "NO LA MIRES" · Nº 4/100 · short vertical de terror ANALÓGICO SANGRIENTO (tipo B: cámaras de infrarrojos en blanco y negro, VHS, 1999).
# Hecho real: la hematidrosis (hematohidrosis): la piel suda sangre sin heridas. En 2017 dos dermatólogos de la Universidad de Florencia
# publicaron el caso de una mujer de 21 años que llevaba tres años sangrando por la cara y las palmas; a veces dormida, a veces haciendo
# ejercicio, y los episodios más intensos, con estrés emocional fuerte, duraban de uno a cinco minutos. Mejoró con propranolol.
# El resto (Marta, el narrador, su hermano, las cámaras y las cintas) es ficción del canal.
import json,os
S=[
('hook','Esta es mi mujer, dormida. Lo negro de la almohada es sangre. Le sale por la piel. Y cuanto más la miras, más sale.','CUANTO MÁS LA MIRAS','*MÁS SALE*',.45,''),
('real1','Existe. Se llama hematidrosis. En dos mil diecisiete, unos médicos de Florencia publicaron el caso de una chica de veintiún años que sudaba sangre por la cara y las manos.','SUDABA','*SANGRE*',.4,''),
('real2','Le pasaba con la angustia o el miedo extremo. A veces, mientras dormía. Hasta cinco minutos seguidos.','MIENTRAS','*DORMÍA*',.4,''),
('setup','En mil novecientos noventa y nueve, Marta empezó a despertarse con la almohada empapada. Y decía que no había soñado nada.','LA ALMOHADA','*EMPAPADA*',.35,''),
('cam','Puse una cámara con infrarrojos en el dormitorio. A las tres y siete empezó a sudar sangre.','A LAS','*3:07*',2.2,''),
('eyes','En la habitación no había nada. Pero tenía los ojos abiertos. Y miraba a la cámara.','MIRABA','*A LA CÁMARA*',.8,''),
('test','La noche siguiente me quedé en el salón y puse esa cinta.','PUSE','*ESA CINTA*',.5,''),
('proof','A la misma hora, en el dormitorio, empezó a sangrar. Le di al stop, y paró. Al play, y otra vez.','LE DI','*AL PLAY*',1.2,''),
('realize','No le daba miedo nada de la habitación. Le daba miedo que la mirasen.','QUE LA','*MIRASEN*',.5,''),
('brother','Para que me creyera, se la puse a mi hermano. Dos mirándola.','DOS','*MIRÁNDOLA*',.4,''),
('climax','Marta se levantó sangrando por los ojos, vino hasta la cámara y la tapó con la mano.','LA TAPÓ','*CON LA MANO*',2.6,''),
('after','Estuvo una semana ingresada. Guardé las cintas en una caja y no las volví a poner.','NO LAS VOLVÍ','*A PONER*',.4,''),
('upload','Ayer las encontré, y las subí a internet.','LAS SUBÍ','*A INTERNET*',.5,''),
('twist','Esta es Marta, esta noche. Llevaba veintisiete años durmiendo tranquila.','','',.6,''),
('end','Empezó a sangrar cuando le diste al play.','CUANDO LE DISTE','*AL PLAY*',1.4,''),
('last','Y ya sabe quién la está mirando.','YA SABE QUIÉN','*LA ESTÁ MIRANDO*',0,''),
]
d=os.path.dirname(os.path.abspath(__file__))
L=[]
for a,b,e,f,g,h in S:
    L.append(dict(scene=a,voice='n',text=b,say=b.replace('hematidrosis','ematidrosis'),cap1=e,cap2=f,pad=g,fx=h,speed=.97))
L[-1]['tail']=5.6   # se acerca a la cámara, la tapa, estática y la cartela con el título y el número
json.dump(L,open(os.path.join(d,'lines.json'),'w'),ensure_ascii=False,indent=0)
print(len(S),'líneas',sum(len(b.split()) for a,b,*_ in S),'palabras')
