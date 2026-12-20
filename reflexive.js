const REFLEXIVE=new Map(`lembrar|acordarse,recordar|to remember
esquecer|olvidarse|to forget
levantar|levantarse|to get up,to stand up
deitar|acostarse,tumbarse,echarse|to lie down,to go to bed
sentar|sentarse|to sit down
acordar|despertarse|to wake up
vestir|vestirse|to get dressed
despir|desnudarse,desvestirse|to undress
calçar|calzarse|to put on shoes
lavar|lavarse|to wash
pentear|peinarse|to comb one's hair
barbear|afeitarse|to shave
chamar|llamarse|to be called
sentir|sentirse|to feel
divertir|divertirse|to have fun
aborrecer|aburrirse,molestarse,enfadarse|to get bored,to get annoyed
chatear|aburrirse,enfadarse,molestarse|to get annoyed,to get bored
queixar|quejarse|to complain
arrepender|arrepentirse|to regret,to repent
preocupar|preocuparse|to worry
casar|casarse|to get married
divorciar|divorciarse|to get divorced
apaixonar|enamorarse|to fall in love
zangar|enfadarse,enojarse|to get angry
irritar|irritarse,enojarse|to get irritated
assustar|asustarse|to get scared
atrever|atreverse|to dare
suicidar|suicidarse|to kill oneself
parecer|parecerse|to look like,to resemble
tornar|convertirse,volverse,hacerse|to become
converter|convertirse|to become,to convert
transformar|transformarse,convertirse|to turn into,to become
fazer|hacerse|to become,to pretend to be
mudar|mudarse|to move house,to change
ir|irse,marcharse|to leave,to go away
aproximar|acercarse,aproximarse|to get closer,to approach
afastar|alejarse,apartarse|to move away
esconder|esconderse|to hide
queimar|quemarse|to burn oneself
magoar|hacerse daño,lastimarse|to hurt oneself,to get hurt
machucar|lastimarse,hacerse daño|to hurt oneself
ferir|herirse|to get injured
cortar|cortarse|to cut oneself
cair|caerse|to fall
perder|perderse|to get lost
encontrar|encontrarse|to meet,to be located
reunir|reunirse|to meet,to gather
despedir|despedirse|to say goodbye
apresentar|presentarse|to introduce oneself,to show up
calar|callarse|to shut up,to keep quiet
acalmar|calmarse|to calm down
cansar|cansarse|to get tired
adormecer|dormirse|to fall asleep
recusar|negarse|to refuse
negar|negarse|to refuse
decidir|decidirse|to make up one's mind
dedicar|dedicarse|to devote oneself
interessar|interesarse|to take an interest
orgulhar|enorgullecerse|to be proud
envergonhar|avergonzarse|to be ashamed
esforçar|esforzarse|to make an effort
aproveitar|aprovecharse|to take advantage
habituar|acostumbrarse,habituarse|to get used to
acostumar|acostumbrarse|to get used to
adaptar|adaptarse|to adapt
aperceber|darse cuenta,percatarse|to realise,to notice
dar|darse|to get along,to happen
portar|portarse,comportarse|to behave
comportar|comportarse|to behave
despachar|darse prisa,apresurarse|to hurry up
apressar|darse prisa,apresurarse|to hurry
atrasar|atrasarse,retrasarse|to be late,to fall behind
adiantar|adelantarse|to get ahead
enganar|equivocarse,engañarse|to be wrong,to make a mistake
rir|reírse|to laugh
sorrir|sonreírse,sonreír|to smile
mexer|moverse|to move
virar|volverse,darse la vuelta,arreglárselas|to turn around,to manage
desenrascar|apañárselas,arreglárselas|to manage,to get by
reformar|jubilarse|to retire
aposentar|jubilarse|to retire
inscrever|inscribirse|to sign up,to enrol
formar|graduarse,licenciarse|to graduate
constipar|resfriarse,constiparse,acatarrarse|to catch a cold
debruçar|asomarse,inclinarse|to lean over
ajoelhar|arrodillarse|to kneel
demorar|demorarse,tardar|to take long,to linger
ocupar|ocuparse,encargarse|to take care of
encarregar|encargarse|to take charge
importar|importarse|to mind,to care
dirigir|dirigirse|to head towards,to address
referir|referirse|to refer
tratar|tratarse|to be about,to take care of oneself
chegar|acercarse|to come closer`.split(`
`).map(e=>e.split("|")).map(([e,r,a])=>[e,{es:r.split(","),en:a.split(",")}]));function reflexiveFromEs(e){return[...REFLEXIVE].filter(([,r])=>r.es.includes(e)).map(([r,a])=>[r+"-se",a.en.join(", "),[]])}function reflexiveTop(e,r){const a=REFLEXIVE.get(e);return r.map(t=>{if(t.pos!=="verb")return t;if(a)return{...t,top:a.es,topen:a.en};const s=[...new Set(t.s.filter(isReflSense).flatMap(o=>(o.es||[]).map(n=>n[0])).filter(o=>/(?:ar|er|ir|ír)se$/.test(o)))];return s.length?{...t,top:s.slice(0,3)}:t})}
