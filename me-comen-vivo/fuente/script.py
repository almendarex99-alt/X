# "ME COMEN VIVO" · Nº 12/100 · short vertical GRÁFICO (tipo A): los vídeos del móvil de un chico que volvió de Costa Rica con un
# arañazo en el tobillo. Hechos reales: el gusano barrenador del Nuevo Mundo (Cochliomyia hominivorax, «devoradora de hombres»).
# La mosca pone de 200 a 300 huevos de una vez en una herida (CDC); las larvas nacen en un día (USDA), se meten cabeza abajo con los
# espiráculos de atrás a la vista (CDC), comen carne viva unos 7 días, se meten más hondo si las molestas, luego se dejan caer al
# suelo y se entierran para hacerse pupa; la mosca sale de la tierra días después. Es azul verdosa metálica con la cara naranja.
# EE. UU. la erradicó (1966) soltando machos estériles desde aviones. Volvió a Centroamérica en 2023, a México en 2024; en 2025, 837
# casos humanos en 8 países; de enero a septiembre de 2026, 1.355 casos humanos y 5 muertes (OPS); junio de 2026, Texas (USDA).
# Ficción del canal: el chico, el arañazo, las 42 larvas, la maceta, las moscas en su cuarto, la ventana y el final.
import json,os
S=[
('hook','Esto es mi pierna. Lo blanco que se mueve no es pus. Llevan cinco días comiéndome vivo.',None,'ME COMEN','*VIVO*',.5),
('costa','Volví de Costa Rica con un arañazo en el tobillo. Picaba un poco. Pensé que era un mosquito.',None,'COSTA RICA','*UN ARAÑAZO*',.4),
('agujero','Al tercer día ya era un agujero. Esos puntos negros no son costra. Comen cabeza abajo, y respiran por ahí.',None,'COMEN','*CABEZA ABAJO*',.5),
('real1','Es el gusano barrenador. Una mosca pone hasta trescientos huevos en una herida. En un día, ya han nacido.',None,'300 HUEVOS','*EN UNA HERIDA*',.3),
('real2','En latín, su nombre significa «devoradora de hombres». Come carne viva. Y si la tocas, se mete más adentro.','En latín, su nombre significa: devoradora de hombres. Come carne viva. Y si la tocas, se mete más adentro.','DEVORADORA','*DE HOMBRES*',.3),
('real3','Comen durante una semana. Luego se dejan caer al suelo, se entierran… y salen convertidas en moscas.','Comen durante una semana. Luego se dejan caer al suelo, se entierran... y salen convertidas en moscas.','CAEN AL SUELO','*Y SE ENTIERRAN*',.3),
('real4','En 1966, Estados Unidos la echó soltando moscas estériles desde aviones. Pero ha vuelto: este año ya ha infectado a más de 1.300 personas.','En mil novecientos sesenta y seis, Estados Unidos la echó soltando moscas estériles desde aviones. Pero ha vuelto: este año ya ha infectado a más de mil trescientas personas.','ESTE AÑO','*+1.300 PERSONAS*',.5),
('urgencias','En urgencias me sacaron cuarenta y dos. Con pinzas, una a una. Se agarraban a la carne, y había que tirar.',None,'42','*CON PINZAS*',.4),
('cama','Volví a casa. En la sábana había gotitas de sangre, en fila. Bajaban de la cama… hasta la maceta.','Volví a casa. En la sábana había gotitas de sangre, en fila. Bajaban de la cama... hasta la maceta.','HASTA','*LA MACETA*',.4),
('maceta','En la tierra había diecinueve cápsulas: las que se cayeron de mí antes del hospital. Todas abiertas. Vacías.',None,'19','*VACÍAS*',.4),
('moscas','Y en la ventana, estas. Azul metálico. La cara naranja.',None,'AZUL METÁLICO','*CARA NARANJA*',.5),
('ventana','Dormí toda la semana con la ventana abierta. Esta mosca no vivía en España. Ahora sí.',None,'AHORA','*SÍ*',.5),
('venda','Esta mañana, la herida me picaba otra vez. Debajo de la venda.',None,'ME PICABA','*OTRA VEZ*',.4),
('last','No se fueron. Volvieron a la herida donde nacieron. Su casa… soy yo.','No se fueron. Volvieron a la herida donde nacieron. Su casa... soy yo.','SU CASA','*SOY YO*',0),
]
d=os.path.dirname(os.path.abspath(__file__))
L=[]
for a,b,s,e,f,g in S:
    L.append(dict(scene=a,voice='n',text=b,say=s or b,cap1=e,cap2=f,pad=g,fx='',speed=.97))
L[-1]['tail']=6.6   # la mosca se posa en el objetivo, el móvil cae, la imagen se rompe y la cartela
json.dump(L,open(os.path.join(d,'lines.json'),'w'),ensure_ascii=False,indent=0)
print(len(S),'líneas',sum(len((s or b).split()) for a,b,s,*_ in S),'palabras')
