# "YA NO BRILLA" · Nº 13/100 · short vertical ANALÓGICO SANGRIENTO (tipo B): la cámara de vigilancia vieja de una relojería, en
# blanco y negro y sin infrarrojos. Hechos reales: las «chicas del radio» (Radium Girls): desde 1917, en fábricas de EE. UU., chicas
# jóvenes pintaban a mano esferas de reloj con pintura de radio; les enseñaron a afinar el pincel con los labios («labio, tinta,
# pinta») y les dijeron que era inofensivo; algunas se pintaban los dientes y las uñas para brillar; el radio se fija en los huesos
# como el calcio; encías que sangran, dientes que se caen, necrosis de la mandíbula («mandíbula de radio»); en 1927 habían muerto
# más de 50. Las esferas viejas dejan de brillar porque se estropea el sulfuro de zinc, pero el radio-226 sigue ahí (semivida 1.600
# años). Ficción del canal: la relojería, la caja del rastro, la chica de la cinta, el trozo de mandíbula, el contador y el final.
import json,os
S=[
('hook','Esto lo grabó la cámara de mi relojería a las tres de la mañana. No hay ninguna luz encendida. Lo que brilla… es su boca.','Esto lo grabó la cámara de mi relojería, a las tres de la mañana. No hay ninguna luz encendida. Lo que brilla... es su boca.','LO QUE BRILLA','*ES SU BOCA*',0.8),
('rastro','Compré en un rastro una caja de relojes de los años veinte. Las esferas ya no brillaban.',None,'AÑOS 20','*YA NO BRILLAN*',.4),
('real1','Esos números los pintaban chicas jóvenes en Estados Unidos, con pintura de radio.',None,'PINTURA','*DE RADIO*',.3),
('real2','Les enseñaron a afilar el pincel con los labios. Labio, tinta, pinta. Les dijeron que era inofensivo.','Les enseñaron a afilar el pincel con los labios. Labio. Tinta. Pinta. Les dijeron que era inofensivo.','LABIO, TINTA,','*PINTA*',.3),
('real3','Algunas se pintaban los dientes para brillar en la oscuridad.',None,'SE PINTABAN','*LOS DIENTES*',.3),
('real4','El radio se queda en los huesos, como el calcio. Les sangraban las encías, se les caían los dientes… y se les deshacía la mandíbula.','El radio se queda en los huesos, como el calcio. Les sangraban las encías, se les caían los dientes... y se les deshacía la mandíbula.','SE LES DESHACÍA','*LA MANDÍBULA*',.3),
('real5','La pintura deja de brillar con los años. El radio no: tarda 1.600 años en perder la mitad.','La pintura deja de brillar con los años. El radio no: tarda mil seiscientos años en perder la mitad.','1.600 AÑOS','*Y SIGUE AHÍ*',.4),
('noche1','La primera noche, la cámara grabó una de las esferas muertas… encendida.','La primera noche, la cámara grabó una de las esferas muertas... encendida.','UNA ESFERA','*ENCENDIDA*',0.9),
('noche2','La segunda, la grabó a ella. Moja el pincel, se lo mete en la boca… y pinta mis relojes.','La segunda, la grabó a ella. Moja el pincel, se lo mete en la boca... y pinta mis relojes.','MOJA. AFILA.','*PINTA.*',.4),
('noche3','Cada noche brillaba más. Y le quedaban menos dientes.',None,'CADA NOCHE','*MENOS DIENTES*',1.2),
('noche4','La cuarta noche escupió algo en mi mesa. Por la mañana seguía ahí: un trozo de mandíbula.','La cuarta noche escupió algo en mi mesa. Por la mañana seguía ahí. Un trozo de mandíbula.','UN TROZO','*DE MANDÍBULA*',0.8),
('tiro','Lo tiré todo al contenedor y dejé un contador Geiger encendido. Esa noche, la cinta salió negra.','Lo tiré todo al contenedor, y dejé un contador Gáiguer encendido. Esa noche, la cinta salió negra.','LA CINTA','*SALIÓ NEGRA*',0.6),
('geiger','Pero el contador no paró de crepitar en toda la noche.',None,'NO PARÓ','*DE CREPITAR*',1.6),
('brillo','Subí el brillo de la cinta al máximo.',None,'BRILLO','*AL MÁXIMO*',2.2),
('last','Ya no brilla. Pero sigue ahí.','Ya no brilla. Pero sigue ahí.','YA NO BRILLA','*SIGUE AHÍ*',0),
]
d=os.path.dirname(os.path.abspath(__file__))
L=[]
for a,b,s,e,f,g in S:
    L.append(dict(scene=a,voice='n',text=b,say=s or b,cap1=e,cap2=f,pad=g,fx='',speed=.97))
L[-1]['tail']=6.4   # se levanta de la silla, aparece debajo de la cámara, la cinta se corta y la cartela
json.dump(L,open(os.path.join(d,'lines.json'),'w'),ensure_ascii=False,indent=0)
print(len(S),'líneas',sum(len((s or b).split()) for a,b,s,*_ in S),'palabras')
