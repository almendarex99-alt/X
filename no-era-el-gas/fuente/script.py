# "NO ERA EL GAS" · Nº 8/100 · short vertical de terror SIN SANGRE (tipo C: cámara wifi barata de un estudio, color de día, infrarrojos de noche).
# Hecho real: en 1921 el oftalmólogo William H. Wilmer publicó en el American Journal of Ophthalmology («Effects of Carbon Monoxid upon
# the Eye») el caso de la «señora H.» y su familia: en una casa vieja oían pasos y campanillas de noche, tenían dolores de cabeza y llegaron
# a ver figuras. Un médico descubrió que la caldera (un horno de calefacción) estaba rota y llenaba la casa de monóxido de carbono; al
# arreglarla se acabaron las «apariciones». El resto (el estudio de Burgos, la cámara, el detector, la señora) es ficción del canal.
import json,os
S=[
('hook','Esta es la cámara de mi estudio, anoche. Ese aparato de la pared mide el monóxido de carbono. Marca cero. Así que esta vez no es el gas.','ESTA VEZ','*NO ES EL GAS*',.5,''),
('real1','Pasó de verdad. En mil novecientos veintiuno, un médico publicó el caso de una familia que oía pasos de noche, se despertaba con dolor de cabeza y veía gente que no estaba.','VEÍAN GENTE','*QUE NO ESTABA*',.4,''),
('real2','Era la caldera. Llenaba la casa de monóxido de carbono, un gas que no se ve ni se huele. Cuando la arreglaron, los fantasmas se fueron.','ERA','*LA CALDERA*',.4,''),
('setup','Yo me mudé en octubre a un estudio viejo de Burgos. La cama, a dos metros de una caldera de gas de los ochenta.','UNA CALDERA','*DE LOS OCHENTA*',.4,''),
('cam','De noche oía pasos alrededor de la cama. Puse una cámara que avisa si algo se mueve. Nunca avisó.','NUNCA','*AVISÓ*',.6,''),
('dolor','Me despertaba con la cabeza a punto de estallar. Una noche abrí los ojos, y vi a una señora mayor, de pie junto a mi cama.','DE PIE','*JUNTO A MI CAMA*',.6,''),
('detector','Compré un detector de monóxido. Nada más enchufarlo, empezó a pitar. La salida de humos de la caldera estaba atascada.','EMPEZÓ','*A PITAR*',.4,''),
('arreglo','Me cambiaron la caldera. Se me quitó el dolor de cabeza, y dejé de verla. Igual que aquella familia.','DEJÉ','*DE VERLA*',.6,''),
('hoy','Esta mañana me he despertado otra vez con la cabeza a punto de estallar. Y el detector, desenchufado.','EL DETECTOR','*DESENCHUFADO*',.5,''),
('tarjeta','He mirado la tarjeta de la cámara. Solo avisa si detecta calor. Y ella no da calor.','ELLA','*NO DA CALOR*',.5,''),
('noches','Sale todas las noches, de pie junto a mi cama. También después de cambiar la caldera.','TODAS','*LAS NOCHES*',.5,''),
('giro','El gas no me hacía ver cosas. Era lo único que me dejaba verla.','ME DEJABA','*VERLA*',.9,''),
('anoche','Anoche, a las tres y doce, desenchufó el detector, soltó el tubo de la caldera, y se sentó en mi cama. A esperar.','A','*ESPERAR*',.7,''),
('ahora','Ahora mismo, mientras te hablo, la estoy viendo. Y no me puedo levantar.','LA ESTOY','*VIENDO*',.8,''),
('last','Si tienes un detector de monóxido, mira esta noche si sigue enchufado.','MIRA SI SIGUE','*ENCHUFADO*',0,''),
]
d=os.path.dirname(os.path.abspath(__file__))
L=[]
for a,b,e,f,g,h in S:
    L.append(dict(scene=a,voice='n',text=b,say=b,cap1=e,cap2=f,pad=g,fx=h,speed=.97))
L[-1]['tail']=7.2   # ella gira la cabeza hacia la cámara, corte, nieve y la cartela con el título y el número
json.dump(L,open(os.path.join(d,'lines.json'),'w'),ensure_ascii=False,indent=0)
print(len(S),'líneas',sum(len(b.split()) for a,b,*_ in S),'palabras')
