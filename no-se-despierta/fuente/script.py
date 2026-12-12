# "NO SE DESPIERTA" · Nº 10/100 · short vertical de terror ANALÓGICO SANGRIENTO (tipo B: cámara vieja de vigilancia del corral, en
# blanco y negro de día e infrarrojos de noche; la sangre se ve gris o casi negra).
# Hechos reales: el murciélago vampiro común (Desmodus rotundus) solo vive en América (de México a Argentina, Chile y Uruguay).
# Se acerca a sus víctimas andando, de noche, mientras duermen; hace un corte pequeño con los dientes y lame la sangre; su saliva
# lleva anticoagulantes (draculina) y la herida sangra durante horas; vuelve a la misma víctima noches seguidas; detecta el calor con
# la nariz (un receptor TRPV1 que se activa hacia los 30 °C) para encontrar dónde pasa la sangre. En 2005, en un pueblo de Maranhão
# (Brasil) que se quedó sin luz, mordieron a 57 personas en 45 días; 16 murieron de rabia.
# El resto (el corral de Soria, la oveja, lo que baja de noche y la mancha de la esquina) es ficción del canal.
import json,os
S=[
('hook','Esto lo grabó anoche la cámara de mi corral. Cada noche baja algo a beber de la misma oveja. Y ella no se despierta.','NO SE','*DESPIERTA*',.5,''),
('empezo','Empezó hace tres semanas. Una oveja amanecía cada día con el cuello empapado de sangre.','EL CUELLO','*EMPAPADO*',.4,''),
('vet','El veterinario le encontró dos cortes pequeños. Y una sangre que no coagulaba.','NO','*COAGULABA*',.4,''),
('real1','Solo hay un animal que hace eso: el murciélago vampiro. Se acerca andando mientras duermes, te hace un corte y te lame la sangre.','TE LAME','*LA SANGRE*',.3,''),
('real2','Su saliva no deja que la sangre coagule: la herida sangra durante horas. Y vuelve a por la misma víctima, noche tras noche.','NOCHE','*TRAS NOCHE*',.4,''),
('brasil','En dos mil cinco, en un pueblo de Brasil que se quedó sin luz, mordieron a cincuenta y siete personas en mes y medio.','57','*PERSONAS*',.5,''),
('camara','Pero los vampiros solo viven en América, y esto es Soria. Así que puse esta cámara.','Y ESTO','*ES SORIA*',.4,''),
('lovi','La tercera noche lo vi bajar. No es un murciélago. Es más grande que un perro, y viene andando.','NO ES UN','*MURCIÉLAGO*',.5,''),
('murio','La oveja aguantó once noches. Al día siguiente, empezó con otra.','ONCE','*NOCHES*',.6,''),
('mancha','¿Ves esa mancha de la esquina? Sale en todas las imágenes. Creía que era la lente, que estaba sucia.','LA MANCHA','*DE LA ESQUINA*',.4,''),
('limpiar','Ayer fui a limpiarla. La mancha no estaba en la lente.','NO ESTABA','*EN LA LENTE*',.9,''),
('calor','Los vampiros encuentran la sangre por el calor. Y esta cámara, con los infrarrojos, está caliente toda la noche.','BUSCAN','*EL CALOR*',.5,''),
('ahora','Lleva todo este tiempo colgado al lado de la cámara. Esto es en directo. Y la mancha no está.','LA MANCHA','*NO ESTÁ*',.9,''),
('last','Si tienes una cámara de infrarrojos en casa, mira la esquina de la imagen.','MIRA','*LA ESQUINA*',0,''),
]
d=os.path.dirname(os.path.abspath(__file__))
L=[]
for a,b,e,f,g,h in S:
    L.append(dict(scene=a,voice='n',text=b,say=b,cap1=e,cap2=f,pad=g,fx=h,speed=.97))
L[-1]['tail']=7.6   # la cara boca abajo baja delante del objetivo, lame el cristal, el ala lo tapa, nieve y la cartela
json.dump(L,open(os.path.join(d,'lines.json'),'w'),ensure_ascii=False,indent=0)
print(len(S),'líneas',sum(len(b.split()) for a,b,*_ in S),'palabras')
