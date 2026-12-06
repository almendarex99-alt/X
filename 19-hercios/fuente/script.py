# "19 HERCIOS" · short vertical de terror analógico (cámaras de seguridad de una fábrica, 1998). (escena, voz, texto, pronunciación, cap1, cap2, pausa, fx)
# Hecho real: Vic Tandy (1998, "The Ghost in the Machine"): un extractor nuevo creaba una onda de ~19 Hz en su laboratorio;
# el infrasonido hace vibrar el globo ocular y se ven figuras grises por el rabillo del ojo. Su florete, sujeto en un tornillo de banco, vibraba solo.
import json,os
S=[
('hook','n','Esta es la cámara uno del taller de una fábrica. El que está de espaldas soy yo. Lo que tengo detrás, no.','','LO QUE TENGO','*DETRÁS*',.45,''),
('tandy','n','En mil novecientos noventa y ocho, un ingeniero inglés explicó por qué su laboratorio parecía encantado.','','1998','',.4,''),
('hz','n','Un extractor nuevo vibraba a diecinueve hercios. No se oye, pero hace temblar el ojo. Y se ven figuras grises.','','19','*HERCIOS*',.45,''),
('job','n','Ese año yo era vigilante de noche en una fábrica. En marzo instalaron un extractor nuevo en el taller.','','UN EXTRACTOR','*NUEVO*',.4,''),
('dread','n','Desde entonces, en cada ronda sentía frío en la nuca, y algo gris en el borde de la vista.','','ALGO','*GRIS*',.4,''),
('turn','n','Me giraba con la linterna, y no había nadie.','','','',.5,''),
('vise','n','Una noche vi que la hoja de sierra del tornillo de banco temblaba sola.','','TEMBLABA','*SOLA*',.45,''),
('off','n','Apagué el extractor. La hoja se quedó quieta, y el frío desapareció.','','','',.5,''),
('tapes','n','Para estar seguro, revisé las cintas de las cámaras de esas noches.','','','',.4,''),
('noeyes','n','Pero las cámaras no tienen ojos que vibren.','','NO TIENEN','*OJOS*',.5,'hit'),
('closer','n','Estaba en todas las cintas. Detrás de mí. Cada noche, un poco más cerca.','','CADA NOCHE','*MÁS CERCA*',.45,''),
('letme','n','El extractor no me hacía ver cosas. Me dejaba verlo.','','ME DEJABA','*VERLO*',.6,'hit'),
('tonight','n','Esta noche lo he dejado apagado. En la cámara uno, el taller está vacío.','','','',.45,''),
('cold','n','Pero hace un rato que vuelvo a sentir el frío en la nuca.','','','',.45,''),
('chair','n','Y en la cámara tres, la de esta sala, hay alguien de pie detrás de mi silla.','','DETRÁS DE','*MI SILLA*',.4,''),
('end','n','No pienso girarme.','','NO PIENSO','*GIRARME*',0,'stinger'),
]
d=os.path.dirname(os.path.abspath(__file__))
L=[dict(scene=a,voice=v,text=b,say=c or b,cap1=e,cap2=f,pad=g,fx=h,speed=(.9 if v=='v' else .97)) for a,v,b,c,e,f,g,h in S]
L[-1]['tail']=6.2   # el final necesita tiempo: se inclina hasta su oreja y mira a la cámara
json.dump(L,open(os.path.join(d,'lines.json'),'w'),ensure_ascii=False,indent=0)
print(len(S),'líneas',sum(len(b.split()) for a,v,b,*_ in S),'palabras')
