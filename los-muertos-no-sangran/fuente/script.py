# "LOS MUERTOS NO SANGRAN" · Nº 6/100 · short vertical de terror GRÁFICO (tipo A: cámara de seguridad A COLOR de una sala de autopsias).
# Hecho real: 7 de enero de 2018, Asturias. Un preso de 29 años del centro penitenciario de Villabona apareció sin signos vitales en el
# recuento de la mañana; dos médicos de la prisión y un médico forense certificaron su muerte. Lo llevaron en una bolsa al Instituto de
# Medicina Legal de Oviedo y allí, ya con las marcas de la autopsia pintadas en el cuerpo, despertó dentro de la bolsa (se habló de
# catalepsia). El resto (el depósito de 2004, el celador, el motorista, el forense y la cinta) es ficción del canal.
import json,os
S=[
('hook','Los muertos no sangran. Por eso, cuando el forense hizo el primer corte y el pecho empezó a sangrar, supo que el hombre de la mesa estaba vivo.','LOS MUERTOS','*NO SANGRAN*',.5,''),
('real1','Pasó de verdad. En dos mil dieciocho, en Asturias, tres médicos dieron por muerto a un preso de veintinueve años.','TRES MÉDICOS','*LO DIERON POR MUERTO*',.4,''),
('real2','Despertó en la morgue, dentro de una bolsa, cuando ya le habían pintado en el cuerpo las líneas de la autopsia.','LAS LÍNEAS','*DE LA AUTOPSIA*',.4,''),
('setup','Yo era celador de noche en un depósito. En dos mil cuatro, a las dos y media, nos trajeron a un motorista.','UN','*MOTORISTA*',.4,''),
('bag','A las tres menos cuarto, la bolsa se movió.','LA BOLSA','*SE MOVIÓ*',.9,''),
('gas','El forense dijo que eran gases. Que lo subiera a la mesa.','SON','*GASES*',.6,''),
('lines','Le pintó las líneas con un rotulador. De los hombros al pecho. Del pecho a la tripa.','LE PINTÓ','*LAS LÍNEAS*',.6,''),
('cut','Al primer corte salió sangre. Mucha. Caliente.','SALIÓ','*SANGRE*',1.0,''),
('eyes','El motorista abrió los ojos. No se podía mover. Solo lloraba.','ABRIÓ','*LOS OJOS*',.8,''),
('look','El forense lo vio. Levantó la vista a la cámara. Me miró a mí. Y siguió cortando.','Y SIGUIÓ','*CORTANDO*',1.0,''),
('nada','Yo estaba delante del monitor. No hice nada.','NO HICE','*NADA*',.8,''),
('tape','Guardé la cinta veintidós años. No se la enseñé a nadie.','GUARDÉ','*LA CINTA*',.5,''),
('twist','Esta noche me han traído a mí. Un infarto, dicen.','ME HAN TRAÍDO','*A MÍ*',.9,''),
('still','No me puedo mover. Pero lo oigo todo. Ya me han pintado las líneas.','YA ME HAN PINTADO','*LAS LÍNEAS*',.7,''),
('same','El forense acaba de coger el bisturí. Es el mismo de entonces.','ES','*EL MISMO*',.9,''),
('last','Y ahora el que mira el monitor eres tú. No hagas lo que hice yo.','NO HAGAS','*LO QUE HICE YO*',0,''),
]
d=os.path.dirname(os.path.abspath(__file__))
L=[]
for a,b,e,f,g,h in S:
    L.append(dict(scene=a,voice='n',text=b,say=b,cap1=e,cap2=f,pad=g,fx=h,speed=.97))
L[-1]['tail']=7.4   # el corte, la sangre, el forense que mira a la cámara y sigue, y la cartela con el título y el número
json.dump(L,open(os.path.join(d,'lines.json'),'w'),ensure_ascii=False,indent=0)
print(len(S),'líneas',sum(len(b.split()) for a,b,*_ in S),'palabras')
