# "NO LE HAGAS FOTOS" · Nº 1/100 · short vertical de terror analógico (cámaras de un museo de juguetes de Asturias, noviembre de 1997).
# Hecho real: Robert, el muñeco de Key West (Florida, h. 1904). Su dueño de niño, Gene Otto, le echaba la culpa de todo («lo hizo Robert»).
# Desde 1994 está en un museo de Key West; a los visitantes se les dice que le pidan permiso antes de hacerle una foto, y la pared de al
# lado está llena de cartas de gente que le pide perdón y culpa al muñeco de sus desgracias. El resto (Asturias, el vigilante) es ficción.
import json,os
S=[
('hook','Esta es la cámara de la sala de un museo. Ese muñeco lleva cien años quieto. Y ahora está abriendo la vitrina desde dentro.','LA ABRE','*DESDE DENTRO*',.45,''),
('real1','En Key West, Florida, hay un muñeco de mil novecientos cuatro llamado Robert. Su dueño, de niño, le echaba la culpa de todo.','SE LLAMA','*ROBERT*',.4,''),
('letters','Hoy está en un museo. Hay que pedirle permiso para hacerle una foto. Y al lado hay una pared llena de cartas pidiéndole perdón.','CARTAS','*PIDIENDO PERDÓN*',.45,''),
('note','En mil novecientos noventa y siete yo era vigilante de noche en un museo de Asturias. Nos donaron un muñeco antiguo, con una nota: «No le hagáis fotos sin pedirle permiso».','NO LE HAGÁIS','*FOTOS*',.45,''),
('cams','La sala tenía una cámara. Yo la veía desde la garita, en un monitor.','','',.3,''),
('flash','El primer día, el director le hizo fotos para el catálogo. Con flash. Sin pedirle permiso.','SIN PEDIRLE','*PERMISO*',.45,''),
('turn','Esa noche, a las tres y diez, giró la cabeza hacia la cámara. Y ya no la volvió a girar.','GIRÓ','*LA CABEZA*',.45,''),
('prints','El director reveló el carrete. En las doce fotos, el muñeco miraba al objetivo.','MIRABA','*AL OBJETIVO*',.45,''),
('wrists','Esa semana se cayó por las escaleras. Se rompió las dos muñecas.','LAS DOS','*MUÑECAS*',.45,''),
('letter','Yo le escribí una carta pidiéndole perdón, y la dejé encima de la vitrina.','','',.35,''),
('inside','A las tres y diez, la carta estaba dentro, en sus manos. Y la vitrina seguía cerrada con llave.','DENTRO','*CERRADA CON LLAVE*',.45,''),
('stand','La noche siguiente lo vi en el monitor. Se puso de pie.','','',.3,''),
('open','Abrió la vitrina, bajó, y vino andando hasta debajo de la cámara.','','',.3,''),
('fall','Tiró del cable. La cámara se cayó al suelo. Y lo último que grabó fue esto.','','',2.6,''),
('morning','Por la mañana estaba otra vez en su vitrina, cerrada con llave, mirando al suelo. Colgamos otra cámara.','','',.4,''),
('end','Un vídeo son veinticinco fotos por segundo. Llevas casi cien segundos mirándolo. Son más de dos mil fotos. Y no le has pedido permiso.','Y NO LE HAS','*PEDIDO PERMISO*',0,''),
]
d=os.path.dirname(os.path.abspath(__file__))
L=[]
for a,b,e,f,g,h in S:
    L.append(dict(scene=a,voice='n',text=b,say=b.replace('«','').replace('»',''),cap1=e,cap2=f,pad=g,fx=h,speed=.97))
L[-1]['tail']=3.8   # levanta la cabeza hacia la cámara; estática; luego la cartela con el título y el número
json.dump(L,open(os.path.join(d,'lines.json'),'w'),ensure_ascii=False,indent=0)
print(len(S),'líneas',sum(len(b.split()) for a,b,*_ in S),'palabras')
