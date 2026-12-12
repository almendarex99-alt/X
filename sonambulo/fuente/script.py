# "SONÁMBULO" · short vertical de terror analógico (cámaras de un piso de Madrid, marzo de 1999).
# Hecho real: Kenneth Parks (Toronto, 24-05-1987) se levantó dormido, condujo unos 20-23 km hasta casa de sus suegros y los atacó;
# no recordaba nada; los expertos del sueño declararon que era sonámbulo y el jurado lo absolvió (1988; confirmado en 1992, R v Parks).
# El sonambulismo ocurre en el sueño profundo: ojos abiertos, mirada perdida, sin recuerdo. Recomiendan cerrar con llave,
# esconder las llaves y poner alarmas o campanillas en las puertas.
import json,os
S=[
('hook','Esta es la cámara de mi dormitorio, anoche. El que duerme soy yo. El que acaba de entrar, también.','EL QUE ENTRA','*TAMBIÉN SOY YO*',.45,''),
('news','En mil novecientos ochenta y siete, en Canadá, un hombre se levantó dormido, condujo unos veinte kilómetros y atacó a sus suegros.','DORMIDO','*1987*',.4,''),
('court','No recordaba nada. Los médicos dijeron que era sonámbulo, y el jurado lo absolvió.','EL JURADO','*LO ABSOLVIÓ*',.45,''),
('photos','En mil novecientos noventa y nueve yo vivía solo, en un piso de Madrid. Empecé a despertarme con los pies llenos de barro.','LOS PIES','*LLENOS DE BARRO*',.45,''),
('cams','Puse dos cámaras, una en el dormitorio y otra en la entrada. La primera noche, a las tres y doce, me levanté.','','',.3,''),
('out','Con los ojos abiertos. Abrí la puerta de casa, y salí.','CON LOS OJOS','*ABIERTOS*',.6,''),
('back','Volví a las cuatro y cuarenta, descalzo y lleno de barro. No me acuerdo de nada.','','',.5,''),
('lock','Así que cerré con llave, guardé la llave en el cajón, y até una campanilla al picaporte.','','',.45,''),
('door','La segunda noche llegué hasta la puerta. Estaba cerrada. Me quedé ahí, de pie, una hora.','UNA','*HORA*',.6,''),
('slept','Anoche no me levanté. La cámara del dormitorio me grabó dormido toda la noche.','','',.5,''),
('bell','Pero a las cuatro y cuarenta, sonó la campanilla. La cerradura giró desde fuera.','DESDE','*FUERA*',.5,''),
('enter','Entró descalzo y lleno de barro. La llave seguía en el cajón.','','',.45,''),
('watch','Fue derecho al dormitorio. Se quedó a los pies de la cama, mirándome dormir.','MIRÁNDOME','*DORMIR*',.45,''),
('lean','Luego se inclinó sobre mí. Y ahí se corta la cinta.','','',.8,''),
('morning','Esta mañana me he despertado con los pies llenos de barro.','','',.45,''),
('end','Y yo, anoche, no salí.','YO ANOCHE','*NO SALÍ*',0,''),
]
d=os.path.dirname(os.path.abspath(__file__))
L=[dict(scene=a,voice='n',text=b,say=b,cap1=e,cap2=f,pad=g,fx=h,speed=.97) for a,b,e,f,g,h in S]
L[-1]['tail']=4.2   # se sienta en la cama, se mira los pies y mira a la cámara
json.dump(L,open(os.path.join(d,'lines.json'),'w'),ensure_ascii=False,indent=0)
print(len(S),'líneas',sum(len(b.split()) for a,b,*_ in S),'palabras')
