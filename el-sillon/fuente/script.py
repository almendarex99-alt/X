# "EL SILLÓN" · short vertical de terror analógico (cámaras de un piso viejo de Zaragoza, noviembre de 2003).
# Hecho real: poltergeist de Enfield (Londres, 1977-1979). El 1-9-1977, hacia la 1 de la madrugada, la agente Carolyn Heeps vio una silla
# levantarse un poco y deslizarse sola 3,5-4 pies (más de un metro) por el salón; buscó cables, no encontró nada y lo firmó en una declaración.
# Una de las niñas de la casa (11 años) habló con la voz ronca de un hombre: «justo antes de morir me quedé ciego, tuve una hemorragia,
# me dormí y me morí en el sillón de la esquina, abajo». Un vecino reconoció a su padre, que vivió y murió en esa casa (1963), en un sillón.
# Escépticos: la niña admitió haber fingido algunas cosas; el caso sigue discutido.
import json,os
S=[
('hook','Esta es la cámara de mi salón. Nadie lo empuja. Y ahora, alguien se acaba de sentar.','ALGUIEN SE','*HA SENTADO*',.45,'',None),
('police','En mil novecientos setenta y siete, en Enfield, Londres, una policía vio una silla deslizarse sola más de un metro. Lo firmó en su declaración.','UNA POLICÍA','*LO VIO*',.4,'',None),
('tape','Luego, una niña de la casa empezó a hablar con la voz ronca de un hombre muerto. Decía:','LA VOZ','*DE UN MUERTO*',.45,'','Me morí en el sillón de la esquina.'),
('ad','En dos mil tres alquilé un piso viejo en Zaragoza. Venía con un sillón. El inquilino anterior había muerto sentado en él.','MURIÓ','*SENTADO EN ÉL*',.45,'',None),
('cams','Lo dejé en su esquina y puse dos cámaras: una en el salón y otra en el pasillo.','','',.3,'',None),
('first','La primera noche, a las tres y treinta y tres, se movió diez centímetros. Por la mañana había dos rayas en el parquet.','DOS RAYAS','*EN EL PARQUET*',.45,'',None),
('sat','La segunda noche salió de la esquina, se giró hacia la cámara, y el cojín se hundió.','','',.5,'',None),
('hall','La tercera noche apareció en el pasillo, delante de la puerta de mi cuarto.','DELANTE DE','*MI PUERTA*',.45,'',None),
('street','Lo bajé a la calle, junto al contenedor. Esa noche llovió.','','',.4,'',None),
('back','A las tres y treinta y tres, la puerta de casa se abrió sola, y el sillón entró, empapado.','ENTRÓ','*EMPAPADO*',.45,'',None),
('chain','Volvió a su esquina. Lo até al radiador con una cadena.','','',.4,'',None),
('sit','Anoche me senté en él, para demostrarme que no pasaba nada. Me dormí.','','',.35,'',None),
('throw','A las tres y treinta y tres, la cadena se tensó, y el sillón me tiró al suelo.','ME TIRÓ','*AL SUELO*',.4,'',None),
('voice','El cojín se hundió. Y el micrófono grabó una voz ronca:','','',.45,'','Es mi sitio.'),
('end','Hoy el dueño me ha dicho la verdad. Al de antes no lo encontraron en el sillón. Lo encontraron en el suelo, delante de él.','EN EL SUELO','*DELANTE DE ÉL*',0,'',None),
]
d=os.path.dirname(os.path.abspath(__file__))
L=[]
for a,b,e,f,g,h,q in S:
    l=dict(scene=a,voice='n',text=b+(f' «{q[:-1]}».' if q else ''),say=b,cap1=e,cap2=f,pad=g,fx=h,speed=.97)
    if q: l['quote']=q
    L.append(l)
L[-1]['tail']=3.6   # en el suelo delante del sillón; el sillón avanza; estática
json.dump(L,open(os.path.join(d,'lines.json'),'w'),ensure_ascii=False,indent=0)
print(len(S),'líneas',sum(len(b.split()) for a,b,*_ in S),'palabras')
