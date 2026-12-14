# "LA CARA DEL SUELO" · short vertical de terror analógico (cámaras de seguridad de una casa de pueblo, abril de 1997).
# Hecho real: las caras de Bélmez (Bélmez de la Moraleda, Jaén, desde el 23-08-1971): una cara en el suelo de cemento de una cocina;
# la picaron y la cubrieron con cemento nuevo y volvió a salir; al excavar debajo aparecieron restos humanos (a unos 3 m).
import json,os
S=[
('hook','Esto lo grabó anoche la cámara de mi cocina. Esa cara del suelo no estaba ahí ayer.','ESA CARA','*NO ESTABA*',.45,''),
('news','En mil novecientos setenta y uno, en Bélmez, un pueblo de Jaén, apareció una cara en el suelo de una cocina.','BÉLMEZ','*1971*',.4,''),
('belmez','La picaron y echaron cemento nuevo. Volvió a salir. Y al cavar debajo, encontraron huesos humanos.','HUESOS','*HUMANOS*',.45,''),
('rent','En mil novecientos noventa y siete alquilé una casa vieja en un pueblo de la sierra.','','',.35,''),
('cams','El dueño anterior había dejado cámaras en la cocina y en el dormitorio. No me dijo por qué.','NO ME DIJO','*POR QUÉ*',.45,''),
('stain','A la semana salió una mancha en el suelo. Por más que frotaba, no se iba.','NO SE','*IBA*',.7,''),
('eyes','Al día siguiente, tenía ojos. Y boca.','TENÍA','*OJOS*',.5,'hit'),
('pick','Hice lo mismo que en Bélmez. La piqué, y eché cemento nuevo.','','',1.1,''),
('night','Esa noche dejé la cámara grabando. A las tres y diez, en el cemento fresco, volvió a salir.','VOLVIÓ A','*SALIR*',.9,''),
('dig','Así que cavé. A un metro, la pala tocó algo.','','',.8,''),
('bones','Huesos. La casa estaba construida encima del cementerio viejo del pueblo.','EL CEMENTERIO','*VIEJO*',.6,''),
('guardia','Vino la Guardia Civil y se llevó los huesos. Había cinco cráneos.','CINCO','*CRÁNEOS*',.45,''),
('more','Tapé el agujero. Pero las caras siguieron saliendo. Una cada noche. Hasta cinco.','UNA CADA','*NOCHE*',.7,''),
('sixth','Anoche salió la sexta. Tiene gafas.','LA','*SEXTA*',.45,''),
('mine','Es mi cara.','ES MI','*CARA*',.5,'hit'),
('rule','En Bélmez, debajo de cada cara había un muerto.','','',.4,''),
('end','Debajo de la mía, todavía no hay nadie.','TODAVÍA','*NO HAY NADIE*',0,''),
]
d=os.path.dirname(os.path.abspath(__file__))
L=[dict(scene=a,voice='n',text=b,say=b,cap1=e,cap2=f,pad=g,fx=h,speed=.97) for a,b,e,f,g,h in S]
L[-1]['tail']=4.6   # el suelo se agrieta alrededor de su cara y la losa se hunde
json.dump(L,open(os.path.join(d,'lines.json'),'w'),ensure_ascii=False,indent=0)
print(len(S),'líneas',sum(len(b.split()) for a,b,*_ in S),'palabras')
