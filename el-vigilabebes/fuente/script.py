# "EL VIGILABEBÉS" · short vertical de terror analógico (infrarrojo). (escena, voz, texto, pronunciación, cap1, cap2, pausa, fx)
import json,os
S=[
('hook','n','Los vigilabebés antiguos ven en infrarrojo. Y hay cosas que solo existen en esa luz.','','INFRARROJO','*LUZ QUE NO VES*',.45,''),
('setup','n','Acosté a Lía a las diez y dejé el monitor sobre la mesa de la cocina.','','10:00 PM','',.4,''),
('night','n','A las tres de la madrugada, el altavoz soltó un susurro.','','3:00 AM','',.35,''),
('hum','v','Duérmete, mi niña… duérmete ya…','Duérmete, mi niña... duérmete ya...','','',.4,''),
('screen','n','En la pantalla, Lía dormía. Y junto al balancín había alguien de pie.','','ALGUIEN','*DE PIE*',.4,''),
('shadow','n','Pensé que era la sombra del balancín.','','','',.55,''),
('turn','n','Entonces giró la cabeza hacia la cámara.','','','',.6,'hit'),
('run','n','Cogí el monitor y corrí por el pasillo.','','','',.35,''),
('room','n','Encendí la luz. Lía dormía. El rincón estaba vacío.','','','',.5,''),
('dark','n','Apagué la luz y miré la pantalla otra vez.','','','',.45,''),
('see','n','Seguía ahí, a dos pasos de la cuna. Mis ojos no veían nada.','','MIS OJOS','*NO VEÍAN NADA*',.6,''),
('warn','v','No la despiertes.','','','',.5,'hit'),
('take','n','Cogí a Lía y salí de espaldas, sin quitar los ojos de la pantalla.','','','',.45,''),
('close','n','Cerré la puerta. En la pantalla, ella se quedó mirando la cuna vacía.','','','',.5,''),
('tape','n','Al amanecer tapé con cinta los LED infrarrojos de la cámara. Sin esa luz, ya no podía verla.','','CINTA SOBRE','*LOS LED*',.5,''),
('black','n','La pantalla se quedó negra. Y entonces fue peor.','','','',.55,''),
('night2','n','Esa noche, Lía dormía en mis brazos. El monitor no mostraba nada, pero el altavoz seguía encendido.','','','',.5,''),
('smile','n','Y Lía, con los ojos abiertos, sonreía a algo por encima de mi hombro.','','POR ENCIMA','*DE MI HOMBRO*',.4,'stinger'),
('lull','v','Duérmete ya…','Duérmete ya...','«DUÉRMETE YA»','',.3,''),
]
d=os.path.dirname(os.path.abspath(__file__))
json.dump([dict(scene=a,voice=v,text=b,say=c or b,cap1=e,cap2=f,pad=g,fx=h,speed=(.9 if v=='v' else .97)) for a,v,b,c,e,f,g,h in S],open(os.path.join(d,'lines.json'),'w'),ensure_ascii=False,indent=0)
print(len(S),'líneas',sum(len(b.split()) for a,v,b,*_ in S),'palabras')
