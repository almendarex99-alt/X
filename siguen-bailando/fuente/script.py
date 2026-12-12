# "SIGUEN BAILANDO" · Nº 11/100 · short vertical de terror ANALÓGICO SIN SANGRE (tipo C): la cinta VHS de una videocámara casera
# grabada en la verbena de las fiestas de un pueblo, en agosto de 1998.
# Hechos reales: la epidemia de baile de Estrasburgo (julio de 1518). Una mujer se puso a bailar en la calle y siguió casi una
# semana; en pocos días se le unieron unas tres docenas de personas y en un mes llegaron a unas 400 (crónica de la familia Imlin).
# Las autoridades, aconsejadas por los médicos, recetaron «más baile»: despejaron dos salones de gremio y el mercado del grano,
# levantaron un escenario de madera frente a la feria de caballos y pagaron músicos y bailarines para que no pararan. Salió al
# revés: animó a más gente a bailar. Las muertes se discuten (los documentos de la época no las mencionan claramente; una
# fuente habla de quince al día en lo peor). Terminó en septiembre: prohibieron bailar en público y llevaron a los bailarines a
# un santuario de san Vito.
# El resto (el pueblo, la cinta, la mujer de la verbena, el tío y el bar) es ficción del canal.
import json,os
S=[
('hook','Son las cuatro de la mañana. Hace una hora que no suena la música. Y nadie ha dejado de bailar.',None,'SIGUEN','*BAILANDO*',.5),
('cinta','Es una cinta de las fiestas de mi pueblo, de agosto del 98. La grabó mi tío.','Es una cinta de las fiestas de mi pueblo, de agosto del noventa y ocho. La grabó mi tío.','AGOSTO','*DE 1998*',.4),
('una','A la una, la orquesta paró a descansar. Todos aplaudieron. Menos una mujer, que siguió bailando sola.',None,'SIGUIÓ','*BAILANDO SOLA*',.4),
('nopodia','Al principio, la gente se reía. Luego, ya no: ella lloraba, y decía que no podía parar.',None,'NO PODÍA','*PARAR*',.5),
('real1','En julio de 1518, en Estrasburgo, pasó lo mismo. Una mujer empezó a bailar en la calle, y no paró en casi una semana.','En julio de mil quinientos dieciocho, en Estrasburgo, pasó lo mismo. Una mujer empezó a bailar en la calle, y no paró en casi una semana.','ESTRASBURGO','*1518*',.3),
('real2','Antes de una semana, ya eran más de treinta. En un mes, unas 400 personas bailaban sin poder parar.','Antes de una semana, ya eran más de treinta. En un mes, unas cuatrocientas personas bailaban sin poder parar.','400','*SIN PODER PARAR*',.3),
('real3','Los médicos dijeron que la cura era bailar más. Les montaron un escenario, y pagaron músicos para que no pararan.',None,'LA CURA:','*BAILAR MÁS*',.3),
('real4','Fue peor: cuanta más gente los miraba, más gente se ponía a bailar. Dicen que llegaron a morir quince al día.',None,'SE CONTAGIABA','*AL MIRARLOS*',.5),
('alcalde','En mi pueblo hicieron lo mismo: el alcalde mandó volver a la orquesta, para que la mujer se cansara.',None,'VOLVIÓ','*LA MÚSICA*',.4),
('tres','A las tres, bailaban cuarenta. Los músicos también: soltaron los instrumentos y bajaron a la plaza.',None,'LOS MÚSICOS','*TAMBIÉN*',.4),
('cuatro','A las cuatro ya no había música. Solo se oían sus pies. Y fíjate: la cámara también se mueve.',None,'LA CÁMARA','*TAMBIÉN SE MUEVE*',.5),
('tio','Mi tío no podía soltar la cámara. Estaba bailando.',None,'ÉL TAMBIÉN','*BAILABA*',.6),
('bar','Al día siguiente, la pusieron en el bar, para que la viera todo el pueblo. Esa noche, los que la vieron salieron a bailar.',None,'LOS QUE LA VIERON','*SALIERON*',.6),
('last','Ahora la estás viendo tú. Ese golpe que oyes son sus pies. Si los tuyos lo siguen... ya es tarde.',None,'YA ES','*TARDE*',0),
]
d=os.path.dirname(os.path.abspath(__file__))
L=[]
for a,b,s,e,f,g in S:
    L.append(dict(scene=a,voice='n',text=b,say=s or b,cap1=e,cap2=f,pad=g,fx='',speed=.97))
L[-1]['tail']=7.4   # todos se vuelven hacia la cámara, se acercan bailando, los pies junto al objetivo, nieve y la cartela
json.dump(L,open(os.path.join(d,'lines.json'),'w'),ensure_ascii=False,indent=0)
print(len(S),'líneas',sum(len((s or b).split()) for a,b,s,*_ in S),'palabras')
