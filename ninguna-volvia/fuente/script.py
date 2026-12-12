# "NINGUNA VOLVÍA" · Nº 2/100 · short vertical de terror analógico (cámaras de una casa aislada del Pirineo de Huesca, febrero de 2001).
# Hecho real: Hinterkaifeck (Baviera, 1922). Días antes del crimen, el granjero Andreas Gruber contó a sus vecinos que había huellas en la
# nieve que iban del bosque a la granja y ninguna de vuelta; oyó pasos en el desván y le desapareció una llave. El 31 de marzo de 1922
# mataron a las seis personas de la granja; nunca se resolvió. Durante los días siguientes alguien dio de comer a los animales y los
# vecinos vieron salir humo de la chimenea. El resto (Huesca 2001, las cámaras, lo que pasa) es ficción.
import json,os
S=[
('hook','Esta es la cámara de la puerta de mi casa. No hay nadie. Pero en la nieve están apareciendo huellas. Y vienen hacia aquí.','VIENEN','*HACIA AQUÍ*',.45,''),
('real1','En mil novecientos veintidós, en una granja de Baviera, el granjero encontró huellas en la nieve. Venían del bosque. Ninguna volvía.','NINGUNA','*VOLVÍA*',.4,''),
('real2','Oyó pasos en el desván, y le desapareció una llave de casa. Días después mataron a las seis personas de la granja. Nunca se supo quién.','NUNCA SE SUPO','*QUIÉN*',.4,''),
('real3','Y los vecinos notaron algo más. Esos días, alguien dio de comer a los animales. Y salía humo por la chimenea.','SALÍA HUMO','*POR LA CHIMENEA*',.45,''),
('setup','En dos mil uno yo vivía solo en una casa del Pirineo de Huesca. Tenía dos cámaras: la de la puerta, y la de la entrada.','','',.35,''),
('own','El tres de febrero nevó. Salí a por leña. Mis huellas: de la puerta a la leñera, y vuelta.','DE LA PUERTA','*A LA LEÑERA*',.45,''),
('night','A las tres y veinte de esa noche aparecieron otras. Venían del bosque. Llegaban a mi puerta. Y ninguna volvía.','Y NINGUNA','*VOLVÍA*',.45,''),
('inside','La puerta seguía cerrada con llave. Pero dentro aparecieron huellas mojadas. Subían por la escalera.','SUBÍAN','*LA ESCALERA*',.4,''),
('hatch','Hasta la trampilla del desván. Desde esa noche, oía pasos ahí arriba.','PASOS','*AHÍ ARRIBA*',.45,''),
('keys','El día cinco me faltaban las llaves de casa. Y comida de la despensa.','ME FALTABAN','*LAS LLAVES*',.4,''),
('guards','Vino la Guardia Civil. Subieron al desván. No había nadie. Solo una manta, latas vacías, y mis llaves.','Y MIS','*LLAVES*',.45,''),
('leave','Esa tarde me fui a casa de mi hermano, a Jaca. Las cámaras se quedaron grabando.','','',.35,''),
('climax','A las tres y veinte, la cámara de la entrada grabó esto.','','',8.2,''),
('morning','Por la mañana salía humo por la chimenea. Y en la nieve había huellas: de la puerta a la leñera, y vuelta. Como las mías.','COMO','*LAS MÍAS*',.45,''),
('end','La casa está vacía desde entonces. Nunca desconecté la cámara de la puerta. Esto es de anoche. Ha vuelto a salir a por leña.','HA VUELTO A SALIR','*A POR LEÑA*',0,''),
]
d=os.path.dirname(os.path.abspath(__file__))
L=[]
for a,b,e,f,g,h in S:
    L.append(dict(scene=a,voice='n',text=b,say=b.replace('«','').replace('»',''),cap1=e,cap2=f,pad=g,fx=h,speed=.97))
L[-1]['tail']=8.9   # vuelve con la leña flotando, se cierra la puerta, sale humo; estática; la cartela con el título y el número
json.dump(L,open(os.path.join(d,'lines.json'),'w'),ensure_ascii=False,indent=0)
print(len(S),'líneas',sum(len(b.split()) for a,b,*_ in S),'palabras')
