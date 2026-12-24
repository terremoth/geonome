/* =========================================================================
   GeoNome — lógica do jogo (index.html + styles.css + app.js)
   Países/nações: 200 — 192 dos 193 membros da ONU (o Estado que reúne quatro
   nações entra desmembrado em Inglaterra, Escócia, País de Gales e Irlanda do
   Norte) + Vaticano, Palestina, Taiwan e Kosovo. A Antártida aparece sempre no
   mapa, mas não pontua.
   Dados: nomes pt-BR/inglês + variantes, ISO 3166-1 alfa-2 (bandeira) e
   ISO 3166-1 numérico (casamento com a geometria). Gerado por src/build.js:
   não edite este arquivo direto — edite src/countries.json / src/uk.json /
   src/app.template.js e rode `node src/build.js`.
   Geometria: world-atlas 2.0.2 (TopoJSON do Natural Earth, domínio público),
   decodificada aqui mesmo; projeções cartográficas implementadas neste arquivo.
   ========================================================================= */
const COUNTRIES = [{"key":"012","a2":"dz","pt":"Argélia","en":"Algeria","c":"af","x":["argelia"]},{"key":"024","a2":"ao","pt":"Angola","en":"Angola","c":"af"},{"key":"204","a2":"bj","pt":"Benim","en":"Benin","c":"af","x":["benin"]},{"key":"072","a2":"bw","pt":"Botsuana","en":"Botswana","c":"af","x":["botswana","bechuanalandia","bechuanaland"]},{"key":"854","a2":"bf","pt":"Burquina Faso","en":"Burkina Faso","c":"af","x":["burkina faso","burkina","burquina","burkinafaso"]},{"key":"108","a2":"bi","pt":"Burundi","en":"Burundi","c":"af"},{"key":"132","a2":"cv","pt":"Cabo Verde","en":"Cabo Verde","c":"af","x":["cape verde","caboverde","capeverde"]},{"key":"120","a2":"cm","pt":"Camarões","en":"Cameroon","c":"af","x":["cameroon","cameroun"]},{"key":"148","a2":"td","pt":"Chade","en":"Chad","c":"af","x":["chad","tchad"]},{"key":"174","a2":"km","pt":"Comores","en":"Comoros","c":"af","x":["comoros","comores"]},{"key":"178","a2":"cg","pt":"Congo","en":"Republic of the Congo","c":"af","x":["republica do congo","republic of the congo","congo brazzaville","congo-brazzaville","congo"]},{"key":"180","a2":"cd","pt":"República Democrática do Congo","en":"Democratic Republic of the Congo","c":"af","x":["rdc","drc","rd congo","rdcongo","congo democrata","democratic republic of the congo","dem rep congo","congo kinshasa","congo-quinxassa","congo quinxassa","zaire","zaires"]},{"key":"140","a2":"cf","pt":"República Centro-Africana","en":"Central African Republic","c":"af","x":["central african republic","car","centro-africana","republica centro africana","imperio centro-africano"]},{"key":"384","a2":"ci","pt":"Costa do Marfim","en":"Ivory Coast","c":"af","x":["cote divoire","cote d ivoire","cotedivoire","ivory coast","costadomarfim","costa do marfim"]},{"key":"818","a2":"eg","pt":"Egito","en":"Egypt","c":"af","x":["egypt"]},{"key":"232","a2":"er","pt":"Eritreia","en":"Eritrea","c":"af"},{"key":"748","a2":"sz","pt":"Essuatíni","en":"Eswatini","c":"af","x":["eswatini","suazilandia","swaziland","swazilandia","essuatini"]},{"key":"231","a2":"et","pt":"Etiópia","en":"Ethiopia","c":"af","x":["ethiopia","abissinia"]},{"key":"266","a2":"ga","pt":"Gabão","en":"Gabon","c":"af","x":["gabon"]},{"key":"270","a2":"gm","pt":"Gâmbia","en":"Gambia","c":"af","x":["gambia","the gambia"]},{"key":"288","a2":"gh","pt":"Gana","en":"Ghana","c":"af","x":["ghana","gana"]},{"key":"324","a2":"gn","pt":"Guiné","en":"Guinea","c":"af","x":["guinea","guine conacri","guine-conacri","guine conacry"]},{"key":"226","a2":"gq","pt":"Guiné Equatorial","en":"Equatorial Guinea","c":"af","x":["equatorial guinea","guine equatorial","guinea equatorial"]},{"key":"624","a2":"gw","pt":"Guiné-Bissau","en":"Guinea-Bissau","c":"af","x":["guine bissau","guinebissau","guinea bissau","guine-bissau"]},{"key":"426","a2":"ls","pt":"Lesoto","en":"Lesotho","c":"af","x":["lesotho"]},{"key":"430","a2":"lr","pt":"Libéria","en":"Liberia","c":"af","x":["liberia"]},{"key":"434","a2":"ly","pt":"Líbia","en":"Libya","c":"af","x":["libya","libia"]},{"key":"450","a2":"mg","pt":"Madagáscar","en":"Madagascar","c":"af","x":["madagascar","madagasca"]},{"key":"454","a2":"mw","pt":"Malaui","en":"Malawi","c":"af","x":["malawi","malaui","malaue","malauí"]},{"key":"466","a2":"ml","pt":"Mali","en":"Mali","c":"af"},{"key":"504","a2":"ma","pt":"Marrocos","en":"Morocco","c":"af","x":["morocco","marrocos","marrocos"]},{"key":"480","a2":"mu","pt":"Maurícia","en":"Mauritius","c":"af","x":["mauricio","mauricia","maurícia","mauritius","ilhas mauricio"]},{"key":"478","a2":"mr","pt":"Mauritânia","en":"Mauritania","c":"af","x":["mauritania"]},{"key":"508","a2":"mz","pt":"Moçambique","en":"Mozambique","c":"af","x":["mozambique","mocambique"]},{"key":"516","a2":"na","pt":"Namíbia","en":"Namibia","c":"af","x":["namibia"]},{"key":"562","a2":"ne","pt":"Níger","en":"Niger","c":"af","x":["niger"]},{"key":"566","a2":"ng","pt":"Nigéria","en":"Nigeria","c":"af","x":["nigeria"]},{"key":"404","a2":"ke","pt":"Quênia","en":"Kenya","c":"af","x":["quenia","kenya","quénia"]},{"key":"646","a2":"rw","pt":"Ruanda","en":"Rwanda","c":"af","x":["rwanda","ruanda"]},{"key":"678","a2":"st","pt":"São Tomé e Príncipe","en":"Sao Tome and Principe","c":"af","x":["sao tome e principe","saotomeeprincipe","saotome","sao tome","saotomeandprincipe","sao tome and principe","sao tome principe","saotomeprincipe"]},{"key":"686","a2":"sn","pt":"Senegal","en":"Senegal","c":"af","x":["senegal","sénégal"]},{"key":"690","a2":"sc","pt":"Seicheles","en":"Seychelles","c":"af","x":["seychelles","seicheles","seicheles","seicheles"]},{"key":"694","a2":"sl","pt":"Serra Leoa","en":"Sierra Leone","c":"af","x":["sierra leone","serra leoa","serraleoa"]},{"key":"706","a2":"so","pt":"Somália","en":"Somalia","c":"af","x":["somalia"]},{"key":"710","a2":"za","pt":"África do Sul","en":"South Africa","c":"af","x":["south africa","africa do sul","rsa"]},{"key":"728","a2":"ss","pt":"Sudão do Sul","en":"South Sudan","c":"af","x":["south sudan","sudao do sul"]},{"key":"729","a2":"sd","pt":"Sudão","en":"Sudan","c":"af","x":["sudan","sudao","soudan"]},{"key":"834","a2":"tz","pt":"Tanzânia","en":"Tanzania","c":"af","x":["tanzania","united republic of tanzania"]},{"key":"768","a2":"tg","pt":"Togo","en":"Togo","c":"af","x":["togo","togolesa"]},{"key":"788","a2":"tn","pt":"Tunísia","en":"Tunisia","c":"af","x":["tunisia","tunisia"]},{"key":"800","a2":"ug","pt":"Uganda","en":"Uganda","c":"af","x":["uganda"]},{"key":"894","a2":"zm","pt":"Zâmbia","en":"Zambia","c":"af","x":["zambia","zambia"]},{"key":"716","a2":"zw","pt":"Zimbábue","en":"Zimbabwe","c":"af","x":["zimbabwe","zimbabue","zimbabué","rodésia"]},{"key":"262","a2":"dj","pt":"Djibuti","en":"Djibouti","c":"af","x":["djibouti","djibuti","jibuti","jibouti"]},{"key":"004","a2":"af","pt":"Afeganistão","en":"Afghanistan","c":"as","x":["afghanistan","afeganistan","afgao"]},{"key":"682","a2":"sa","pt":"Arábia Saudita","en":"Saudi Arabia","c":"as","x":["saudi arabia","arabia saudita","arabia saudi","ksa"]},{"key":"050","a2":"bd","pt":"Bangladeche","en":"Bangladesh","c":"as","x":["bangladesh","bangladeche","bangladesh","bangla desh"]},{"key":"048","a2":"bh","pt":"Barém","en":"Bahrain","c":"as","x":["bahrain","barein","barem","bahrein","barém"]},{"key":"104","a2":"mm","pt":"Mianmar","en":"Myanmar","c":"as","x":["myanmar","birmania","burma","mianma","mianmar","mieranmar"]},{"key":"096","a2":"bn","pt":"Brunei","en":"Brunei","c":"as","x":["brunei darussalam","brunei","brunei darussalam"]},{"key":"064","a2":"bt","pt":"Butão","en":"Bhutan","c":"as","x":["bhutan","butao"]},{"key":"116","a2":"kh","pt":"Camboja","en":"Cambodia","c":"as","x":["cambodia","cambodja","camboja","kampuchea"]},{"key":"634","a2":"qa","pt":"Catar","en":"Qatar","c":"as","x":["qatar","catar","katar"]},{"key":"398","a2":"kz","pt":"Cazaquistão","en":"Kazakhstan","c":"as","x":["kazakhstan","cazaquistao","kazakistan","casaquistao"]},{"key":"156","a2":"cn","pt":"China","en":"China","c":"as","x":["prc","republica popular da china","people s republic of china","china"]},{"key":"408","a2":"kp","pt":"Coreia do Norte","en":"North Korea","c":"as","x":["north korea","coreia do norte","coreia norte","dprk","korea north","coreia do norte"]},{"key":"410","a2":"kr","pt":"Coreia do Sul","en":"South Korea","c":"as","x":["south korea","coreia do sul","coreia sul","rok","korea south"]},{"key":"784","a2":"ae","pt":"Emirados Árabes Unidos","en":"United Arab Emirates","c":"as","x":["uae","united arab emirates","emirados arabes unidos","emirados arabes","emirados"]},{"key":"608","a2":"ph","pt":"Filipinas","en":"Philippines","c":"as","x":["philippines","filipinas"]},{"key":"268","a2":"ge","pt":"Geórgia","en":"Georgia","c":"as","x":["georgia"]},{"key":"887","a2":"ye","pt":"Iêmen","en":"Yemen","c":"as","x":["yemen","iemen","iêmen"]},{"key":"356","a2":"in","pt":"Índia","en":"India","c":"as","x":["india"]},{"key":"360","a2":"id","pt":"Indonésia","en":"Indonesia","c":"as","x":["indonesia"]},{"key":"364","a2":"ir","pt":"Irã","en":"Iran","c":"as","x":["iran","irao","ira","persia"]},{"key":"368","a2":"iq","pt":"Iraque","en":"Iraq","c":"as","x":["iraq","iraque"]},{"key":"376","a2":"il","pt":"Israel","en":"Israel","c":"as","x":["israel"]},{"key":"392","a2":"jp","pt":"Japão","en":"Japan","c":"as","x":["japan","japao"]},{"key":"400","a2":"jo","pt":"Jordânia","en":"Jordan","c":"as","x":["jordan","jordania"]},{"key":"414","a2":"kw","pt":"Kuwait","en":"Kuwait","c":"as","x":["kuwait","kowait"]},{"key":"418","a2":"la","pt":"Laos","en":"Laos","c":"as","x":["lao","laos","lao pdr"]},{"key":"422","a2":"lb","pt":"Líbano","en":"Lebanon","c":"as","x":["lebanon","libano"]},{"key":"458","a2":"my","pt":"Malásia","en":"Malaysia","c":"as","x":["malaysia","malasia"]},{"key":"462","a2":"mv","pt":"Maldivas","en":"Maldives","c":"as","x":["maldives","maldivas","ilhas maldivas"]},{"key":"496","a2":"mn","pt":"Mongólia","en":"Mongolia","c":"as","x":["mongolia"]},{"key":"524","a2":"np","pt":"Nepal","en":"Nepal","c":"as","x":["nepal"]},{"key":"512","a2":"om","pt":"Omã","en":"Oman","c":"as","x":["oman","oma"]},{"key":"586","a2":"pk","pt":"Paquistão","en":"Pakistan","c":"as","x":["pakistan","paquistao","paquistao"]},{"key":"275","a2":"ps","pt":"Palestina","en":"Palestine","c":"as","x":["palestine","palestina","estado da palestina","state of palestine","territorios palestinos","faixa de gaza e cisjordania"]},{"key":"158","a2":"tw","pt":"Taiwan","en":"Taiwan","c":"as","x":["taiwan","formosa","republica da china","chinese taipei","taiwan"]},{"key":"702","a2":"sg","pt":"Singapura","en":"Singapore","c":"as","x":["singapore","singapura"]},{"key":"760","a2":"sy","pt":"Síria","en":"Syria","c":"as","x":["syria","siria"]},{"key":"144","a2":"lk","pt":"Sri Lanka","en":"Sri Lanka","c":"as","x":["srilanka","ceilao","ceylao","ceylon"]},{"key":"764","a2":"th","pt":"Tailândia","en":"Thailand","c":"as","x":["thailand","tailandia","tailandia"]},{"key":"762","a2":"tj","pt":"Tajiquistão","en":"Tajikistan","c":"as","x":["tajikistan","tajiquistao","tadjiquistao","tadjiquistan"]},{"key":"626","a2":"tl","pt":"Timor-Leste","en":"East Timor","c":"as","x":["timorleste","east timor","timor leste","timorloro sae","timor lorosae","timor"]},{"key":"795","a2":"tm","pt":"Turcomenistão","en":"Turkmenistan","c":"as","x":["turkmenistan","turcomenistao","turquemenistao","turkmenia"]},{"key":"792","a2":"tr","pt":"Turquia","en":"Turkey","c":"as","x":["turkey","turkiye","turquia"]},{"key":"860","a2":"uz","pt":"Uzbequistão","en":"Uzbekistan","c":"as","x":["uzbekistan","uzbequistao","usbequistao"]},{"key":"704","a2":"vn","pt":"Vietnã","en":"Vietnam","c":"as","x":["vietnam","vietname","vietna"]},{"key":"417","a2":"kg","pt":"Quirguistão","en":"Kyrgyzstan","c":"as","x":["kyrgyzstan","quirguistao","quirguizistao","kirguistao","kirghizia","quirguizia"]},{"key":"051","a2":"am","pt":"Armênia","en":"Armenia","c":"as","x":["armenia"]},{"key":"031","a2":"az","pt":"Azerbaijão","en":"Azerbaijan","c":"as","x":["azerbaijan","azerbaijao","azerbaiyan"]},{"key":"196","a2":"cy","pt":"Chipre","en":"Cyprus","c":"as","x":["cyprus","chipre"]},{"key":"008","a2":"al","pt":"Albânia","en":"Albania","c":"eu","x":["albania"]},{"key":"276","a2":"de","pt":"Alemanha","en":"Germany","c":"eu","x":["germany","alemanha","deutschland"]},{"key":"020","a2":"ad","pt":"Andorra","en":"Andorra","c":"eu","x":["andorra"]},{"key":"040","a2":"at","pt":"Áustria","en":"Austria","c":"eu","x":["austria"]},{"key":"056","a2":"be","pt":"Bélgica","en":"Belgium","c":"eu","x":["belgium","belgica"]},{"key":"112","a2":"by","pt":"Bielorrússia","en":"Belarus","c":"eu","x":["belarus","bielorrussia","bielo russia","bielorussia","white russia","russia branca","bielo-russia"]},{"key":"070","a2":"ba","pt":"Bósnia e Herzegovina","en":"Bosnia and Herzegovina","c":"eu","x":["bosnia","bosniaandherzegovina","bosnia herzegovina","bosnia e herzegovina","bosnia and herzegovina","bosnia"]},{"key":"100","a2":"bg","pt":"Bulgária","en":"Bulgaria","c":"eu","x":["bulgaria"]},{"key":"203","a2":"cz","pt":"Tchéquia","en":"Czechia","c":"eu","x":["czechia","czech republic","tchequia","chequia","republica tcheca","republica checa","checa"]},{"key":"191","a2":"hr","pt":"Croácia","en":"Croatia","c":"eu","x":["croatia","croacia"]},{"key":"208","a2":"dk","pt":"Dinamarca","en":"Denmark","c":"eu","x":["denmark","dinamarca"]},{"key":"703","a2":"sk","pt":"Eslováquia","en":"Slovakia","c":"eu","x":["slovakia","eslovaquia","republica eslovaca","eslovaquia"]},{"key":"705","a2":"si","pt":"Eslovênia","en":"Slovenia","c":"eu","x":["slovenia","eslovenia"]},{"key":"724","a2":"es","pt":"Espanha","en":"Spain","c":"eu","x":["spain","espanha","espana"]},{"key":"233","a2":"ee","pt":"Estônia","en":"Estonia","c":"eu","x":["estonia","estonia"]},{"key":"246","a2":"fi","pt":"Finlândia","en":"Finland","c":"eu","x":["finland","finlandia"]},{"key":"250","a2":"fr","pt":"França","en":"France","c":"eu","x":["france","franca"]},{"key":"300","a2":"gr","pt":"Grécia","en":"Greece","c":"eu","x":["greece","grecia","hellas"]},{"key":"348","a2":"hu","pt":"Hungria","en":"Hungary","c":"eu","x":["hungary","hungria"]},{"key":"372","a2":"ie","pt":"Irlanda","en":"Ireland","c":"eu","x":["ireland","irlanda","eire","republica da irlanda"]},{"key":"352","a2":"is","pt":"Islândia","en":"Iceland","c":"eu","x":["iceland","islandia"]},{"key":"380","a2":"it","pt":"Itália","en":"Italy","c":"eu","x":["italy","italia"]},{"key":"XK","a2":"xk","pt":"Kosovo","en":"Kosovo","c":"eu","x":["kosovo","cosovo","kosova","kosowo"]},{"key":"428","a2":"lv","pt":"Letônia","en":"Latvia","c":"eu","x":["latvia","letonia","letlandia"]},{"key":"438","a2":"li","pt":"Liechtenstein","en":"Liechtenstein","c":"eu","x":["liechtenstein","listenstain","lichtenstein"]},{"key":"440","a2":"lt","pt":"Lituânia","en":"Lithuania","c":"eu","x":["lithuania","lituania","lituania"]},{"key":"442","a2":"lu","pt":"Luxemburgo","en":"Luxembourg","c":"eu","x":["luxembourg","luxemburgo","luxemburg"]},{"key":"470","a2":"mt","pt":"Malta","en":"Malta","c":"eu","x":["malta"]},{"key":"498","a2":"md","pt":"Moldávia","en":"Moldova","c":"eu","x":["moldova","moldavia","republica da moldavia","moldavia"]},{"key":"492","a2":"mc","pt":"Mônaco","en":"Monaco","c":"eu","x":["monaco","mónaco"]},{"key":"499","a2":"me","pt":"Montenegro","en":"Montenegro","c":"eu","x":["montenegro"]},{"key":"528","a2":"nl","pt":"Países Baixos","en":"Netherlands","c":"eu","x":["netherlands","holanda","holland","paises baixos","nederland","the netherlands","holanda setentrional"]},{"key":"807","a2":"mk","pt":"Macedônia do Norte","en":"North Macedonia","c":"eu","x":["north macedonia","macedonia","macedonia do norte","macedonia","fyrom","republica da macedonia","macedonia do norte"]},{"key":"578","a2":"no","pt":"Noruega","en":"Norway","c":"eu","x":["norway","noruega"]},{"key":"616","a2":"pl","pt":"Polônia","en":"Poland","c":"eu","x":["poland","polonia"]},{"key":"620","a2":"pt","pt":"Portugal","en":"Portugal","c":"eu","x":["portugal"]},{"key":"642","a2":"ro","pt":"Romênia","en":"Romania","c":"eu","x":["romania","romenia"]},{"key":"643","a2":"ru","pt":"Rússia","en":"Russia","c":"eu","x":["russia","russia","federacao russa","russian federation","russia"]},{"key":"674","a2":"sm","pt":"San Marino","en":"San Marino","c":"eu","x":["sanmarino","serenissima"]},{"key":"688","a2":"rs","pt":"Sérvia","en":"Serbia","c":"eu","x":["serbia","servia"]},{"key":"752","a2":"se","pt":"Suécia","en":"Sweden","c":"eu","x":["sweden","suecia"]},{"key":"756","a2":"ch","pt":"Suíça","en":"Switzerland","c":"eu","x":["switzerland","suica","svizzera","schweiz","suisse"]},{"key":"804","a2":"ua","pt":"Ucrânia","en":"Ukraine","c":"eu","x":["ukraine","ucrania"]},{"key":"336","a2":"va","pt":"Vaticano","en":"Vatican City","c":"eu","x":["vatican","vaticano","vatican city","holy see","santa se","cidade do vaticano","estado da cidade do vaticano"]},{"key":"028","a2":"ag","pt":"Antígua e Barbuda","en":"Antigua and Barbuda","c":"ca","x":["antigua and barbuda","antigua e barbuda","antiguaebarbuda","antigua"]},{"key":"044","a2":"bs","pt":"Bahamas","en":"Bahamas","c":"ca","x":["bahamas","the bahamas","ilhas bahamas"]},{"key":"052","a2":"bb","pt":"Barbados","en":"Barbados","c":"ca","x":["barbados"]},{"key":"084","a2":"bz","pt":"Belize","en":"Belize","c":"ca","x":["belize","belise"]},{"key":"124","a2":"ca","pt":"Canadá","en":"Canada","c":"na","x":["canada"]},{"key":"188","a2":"cr","pt":"Costa Rica","en":"Costa Rica","c":"ca","x":["costarrica","costa rica"]},{"key":"192","a2":"cu","pt":"Cuba","en":"Cuba","c":"ca","x":["cuba"]},{"key":"212","a2":"dm","pt":"Dominica","en":"Dominica","c":"ca","x":["dominica","comunidade da dominica"]},{"key":"214","a2":"do","pt":"República Dominicana","en":"Dominican Republic","c":"ca","x":["dominican republic","republica dominicana","dominicana","republicadominicana"]},{"key":"222","a2":"sv","pt":"El Salvador","en":"El Salvador","c":"ca","x":["elsalvador","salvador"]},{"key":"840","a2":"us","pt":"Estados Unidos","en":"United States","c":"na","x":["usa","us","eua","united states","united states of america","estados unidos","estados unidos da america","eua","america","estado unidos"]},{"key":"308","a2":"gd","pt":"Granada","en":"Grenada","c":"ca","x":["grenada","granada"]},{"key":"320","a2":"gt","pt":"Guatemala","en":"Guatemala","c":"ca","x":["guatemala"]},{"key":"332","a2":"ht","pt":"Haiti","en":"Haiti","c":"ca","x":["haiti","haíti"]},{"key":"340","a2":"hn","pt":"Honduras","en":"Honduras","c":"ca","x":["honduras"]},{"key":"388","a2":"jm","pt":"Jamaica","en":"Jamaica","c":"ca","x":["jamaica"]},{"key":"484","a2":"mx","pt":"México","en":"Mexico","c":"ca","x":["mexico"]},{"key":"558","a2":"ni","pt":"Nicarágua","en":"Nicaragua","c":"ca","x":["nicaragua"]},{"key":"591","a2":"pa","pt":"Panamá","en":"Panama","c":"ca","x":["panama"]},{"key":"659","a2":"kn","pt":"São Cristóvão e Nevis","en":"Saint Kitts and Nevis","c":"ca","x":["saint kitts and nevis","saint kitts","st kitts and nevis","st kitts","stkitts","saocristovaoenevis","sao cristovao e nevis","sao cristovao e nevis","saint kitts e nevis","sao cristovao e neves"]},{"key":"662","a2":"lc","pt":"Santa Lúcia","en":"Saint Lucia","c":"ca","x":["saint lucia","st lucia","santalucia","santa lucia"]},{"key":"670","a2":"vc","pt":"São Vicente e Granadinas","en":"Saint Vincent and the Grenadines","c":"ca","x":["saint vincent and the grenadines","saint vincent","st vincent","saovicente","sao vicente e granadinas","saovicenteegranadinas","saint vincent e grenadines"]},{"key":"780","a2":"tt","pt":"Trinidad e Tobago","en":"Trinidad and Tobago","c":"ca","x":["trinidadandtobago","trinidad e tobago","trinidad tobago","trinidadandtobago"]},{"key":"032","a2":"ar","pt":"Argentina","en":"Argentina","c":"sa","x":["argentina"]},{"key":"068","a2":"bo","pt":"Bolívia","en":"Bolivia","c":"sa","x":["bolivia"]},{"key":"076","a2":"br","pt":"Brasil","en":"Brazil","c":"sa","x":["brazil","brasil"]},{"key":"152","a2":"cl","pt":"Chile","en":"Chile","c":"sa","x":["chile"]},{"key":"170","a2":"co","pt":"Colômbia","en":"Colombia","c":"sa","x":["colombia"]},{"key":"218","a2":"ec","pt":"Equador","en":"Ecuador","c":"sa","x":["ecuador","equador"]},{"key":"328","a2":"gy","pt":"Guiana","en":"Guyana","c":"sa","x":["guyana","guiana","guiana inglesa","british guiana"]},{"key":"600","a2":"py","pt":"Paraguai","en":"Paraguay","c":"sa","x":["paraguay","paraguai"]},{"key":"604","a2":"pe","pt":"Peru","en":"Peru","c":"sa","x":["peru"]},{"key":"740","a2":"sr","pt":"Suriname","en":"Suriname","c":"sa","x":["suriname","surinam"]},{"key":"858","a2":"uy","pt":"Uruguai","en":"Uruguay","c":"sa","x":["uruguay","uruguai"]},{"key":"862","a2":"ve","pt":"Venezuela","en":"Venezuela","c":"sa","x":["venezuela"]},{"key":"036","a2":"au","pt":"Austrália","en":"Australia","c":"oc","x":["australia"]},{"key":"242","a2":"fj","pt":"Fiji","en":"Fiji","c":"oc","x":["fiji","fidji","ilhas fiji"]},{"key":"296","a2":"ki","pt":"Kiribati","en":"Kiribati","c":"oc","x":["kiribati","quiribati"]},{"key":"584","a2":"mh","pt":"Ilhas Marshall","en":"Marshall Islands","c":"oc","x":["marshall islands","ilhas marshall","marshall","marshallislands","ilhasmarshall"]},{"key":"583","a2":"fm","pt":"Micronésia","en":"Micronesia","c":"oc","x":["micronesia","federated states of micronesia","estados federados da micronesia","micronésia"]},{"key":"520","a2":"nr","pt":"Nauru","en":"Nauru","c":"oc","x":["nauru"]},{"key":"554","a2":"nz","pt":"Nova Zelândia","en":"New Zealand","c":"oc","x":["new zealand","nova zelandia","novazelandia","aotearoa"]},{"key":"585","a2":"pw","pt":"Palau","en":"Palau","c":"oc","x":["palau","belau"]},{"key":"598","a2":"pg","pt":"Papua-Nova Guiné","en":"Papua New Guinea","c":"oc","x":["papua new guinea","papua nova guine","papuanovaguine","papuanewguinea","papua"]},{"key":"882","a2":"ws","pt":"Samoa","en":"Samoa","c":"oc","x":["samoa","samoa ocidental"]},{"key":"090","a2":"sb","pt":"Ilhas Salomão","en":"Solomon Islands","c":"oc","x":["solomon islands","ilhas salomao","salomao","ilhas salomão","salomon"]},{"key":"776","a2":"to","pt":"Tonga","en":"Tonga","c":"oc","x":["tonga"]},{"key":"798","a2":"tv","pt":"Tuvalu","en":"Tuvalu","c":"oc","x":["tuvalu","tuvalu"]},{"key":"548","a2":"vu","pt":"Vanuatu","en":"Vanuatu","c":"oc","x":["vanuatu","novas hebridas"]},{"key":"ENG","a2":"gb-eng","pt":"Inglaterra","en":"England","c":"eu","x":["england","inglaterra","angleterra","eng"]},{"key":"SCT","a2":"gb-sct","pt":"Escócia","en":"Scotland","c":"eu","x":["scotland","escocia","escossia","sco"]},{"key":"WLS","a2":"gb-wls","pt":"País de Gales","en":"Wales","c":"eu","x":["wales","pais de gales","paisdegales","gales","country of wales"]},{"key":"NIR","a2":"gb-nir","pt":"Irlanda do Norte","en":"Northern Ireland","c":"eu","x":["northern ireland","northernireland","irlanda do norte","irlandadonorte","ulster"]}];
const UK_RINGS = {"NIR":[[[-8.174,54.462],[-8.146,54.431],[-8.056,54.366],[-8.002,54.358],[-7.951,54.301],[-7.88,54.287],[-7.87,54.227],[-7.856,54.211],[-7.705,54.2],[-7.633,54.169],[-7.609,54.14],[-7.502,54.125],[-7.44,54.147],[-7.415,54.146],[-7.426,54.137],[-7.404,54.135],[-7.395,54.122],[-7.31,54.115],[-7.333,54.149],[-7.296,54.165],[-7.297,54.126],[-7.28,54.126],[-7.264,54.141],[-7.265,54.161],[-7.246,54.167],[-7.261,54.181],[-7.249,54.197],[-7.153,54.224],[-7.16,54.241],[-7.146,54.252],[-7.181,54.27],[-7.176,54.284],[-7.209,54.293],[-7.211,54.304],[-7.185,54.317],[-7.192,54.335],[-7.16,54.335],[-7.127,54.35],[-7.079,54.395],[-7.049,54.412],[-7.018,54.413],[-6.922,54.373],[-6.906,54.349],[-6.88,54.342],[-6.857,54.293],[-6.882,54.277],[-6.838,54.261],[-6.824,54.232],[-6.788,54.203],[-6.745,54.184],[-6.695,54.198],[-6.64,54.168],[-6.635,54.15],[-6.666,54.115],[-6.657,54.092],[-6.673,54.068],[-6.631,54.042],[-6.616,54.037],[-6.595,54.052],[-6.564,54.049],[-6.479,54.068],[-6.451,54.068],[-6.434,54.055],[-6.378,54.063],[-6.367,54.075],[-6.368,54.097],[-6.355,54.111],[-6.327,54.098],[-6.285,54.105],[-6.27,54.098],[-6.264,54.105],[-6.186,54.093],[-6.174,54.074],[-6.085,54.057],[-6.113,54.044],[-6.08,54.035],[-6.027,54.04],[-5.894,54.105],[-5.869,54.161],[-5.862,54.231],[-5.737,54.249],[-5.679,54.246],[-5.656,54.23],[-5.64,54.235],[-5.633,54.256],[-5.613,54.256],[-5.553,54.299],[-5.541,54.327],[-5.551,54.365],[-5.58,54.384],[-5.709,54.352],[-5.661,54.38],[-5.626,54.441],[-5.633,54.447],[-5.626,54.461],[-5.645,54.472],[-5.64,54.496],[-5.67,54.506],[-5.626,54.516],[-5.716,54.537],[-5.697,54.551],[-5.702,54.578],[-5.645,54.568],[-5.558,54.512],[-5.544,54.458],[-5.549,54.443],[-5.572,54.426],[-5.577,54.403],[-5.516,54.338],[-5.475,54.359],[-5.489,54.37],[-5.461,54.392],[-5.464,54.425],[-5.434,54.461],[-5.431,54.485],[-5.469,54.516],[-5.479,54.569],[-5.514,54.598],[-5.537,54.657],[-5.575,54.68],[-5.695,54.669],[-5.748,54.68],[-5.839,54.65],[-5.895,54.605],[-5.907,54.606],[-5.915,54.628],[-5.927,54.633],[-5.891,54.672],[-5.845,54.701],[-5.729,54.729],[-5.693,54.765],[-5.69,54.793],[-5.702,54.825],[-5.752,54.857],[-5.782,54.862],[-5.798,54.845],[-5.734,54.805],[-5.716,54.784],[-5.746,54.805],[-5.801,54.821],[-5.821,54.875],[-5.869,54.91],[-5.886,54.941],[-5.93,54.971],[-5.986,54.982],[-5.97,55.026],[-5.976,55.053],[-6.054,55.065],[-6.062,55.074],[-6.041,55.112],[-6.037,55.168],[-6.047,55.179],[-6.121,55.218],[-6.16,55.222],[-6.24,55.208],[-6.353,55.243],[-6.378,55.246],[-6.416,55.232],[-6.476,55.249],[-6.52,55.241],[-6.571,55.211],[-6.64,55.208],[-6.755,55.178],[-6.884,55.174],[-6.963,55.195],[-6.975,55.135],[-7.01,55.102],[-7.017,55.071],[-7.065,55.044],[-7.134,55.044],[-7.195,55.058],[-7.257,55.051],[-7.247,55.069],[-7.291,55.047],[-7.367,55.036],[-7.405,55.004],[-7.401,54.995],[-7.413,54.985],[-7.409,54.951],[-7.445,54.932],[-7.445,54.884],[-7.455,54.863],[-7.543,54.793],[-7.552,54.755],[-7.543,54.742],[-7.65,54.745],[-7.737,54.707],[-7.771,54.706],[-7.846,54.731],[-7.93,54.697],[-7.907,54.687],[-7.915,54.672],[-7.907,54.661],[-7.864,54.649],[-7.846,54.631],[-7.815,54.639],[-7.754,54.614],[-7.711,54.624],[-7.708,54.604],[-7.749,54.596],[-7.849,54.541],[-7.887,54.532],[-8.002,54.543],[-8.072,54.487],[-8.174,54.462]]],"WLS":[[[-5.311,51.864],[-5.222,51.878],[-5.126,51.856],[-5.113,51.829],[-5.11,51.779],[-5.177,51.76],[-5.214,51.736],[-5.25,51.734],[-5.181,51.706],[-5.183,51.689],[-5.157,51.698],[-5.167,51.714],[-5.149,51.718],[-5.01,51.706],[-4.911,51.718],[-4.892,51.739],[-4.906,51.747],[-4.901,51.762],[-4.905,51.771],[-4.934,51.775],[-4.824,51.796],[-4.824,51.788],[-4.863,51.782],[-4.879,51.762],[-4.873,51.738],[-4.845,51.714],[-4.868,51.717],[-4.988,51.686],[-5.043,51.693],[-5.037,51.678],[-5.113,51.685],[-5.12,51.678],[-5.1,51.665],[-5.051,51.657],[-5.037,51.637],[-5.046,51.627],[-4.941,51.597],[-4.864,51.644],[-4.759,51.645],[-4.735,51.659],[-4.712,51.65],[-4.692,51.69],[-4.68,51.693],[-4.678,51.717],[-4.645,51.732],[-4.574,51.741],[-4.461,51.736],[-4.427,51.747],[-4.449,51.766],[-4.446,51.773],[-4.427,51.775],[-4.399,51.762],[-4.365,51.789],[-4.358,51.773],[-4.372,51.755],[-4.363,51.743],[-4.31,51.734],[-4.32,51.725],[-4.379,51.727],[-4.366,51.708],[-4.315,51.677],[-4.294,51.672],[-4.201,51.686],[-4.146,51.667],[-4.107,51.664],[-4.071,51.676],[-4.07,51.662],[-4.091,51.64],[-4.221,51.624],[-4.235,51.631],[-4.229,51.637],[-4.235,51.645],[-4.256,51.624],[-4.29,51.617],[-4.278,51.578],[-4.297,51.569],[-4.29,51.556],[-4.201,51.539],[-4.197,51.549],[-4.166,51.543],[-4.122,51.566],[-4.07,51.556],[-4.046,51.568],[-4.027,51.554],[-4.016,51.563],[-3.975,51.563],[-4,51.591],[-3.999,51.6],[-3.977,51.612],[-3.842,51.622],[-3.77,51.563],[-3.738,51.491],[-3.695,51.472],[-3.663,51.476],[-3.539,51.399],[-3.289,51.384],[-3.219,51.403],[-3.185,51.398],[-3.167,51.41],[-3.16,51.432],[-3.173,51.453],[-3.145,51.46],[-3.106,51.497],[-3.016,51.532],[-2.975,51.563],[-2.943,51.543],[-2.859,51.546],[-2.76,51.58],[-2.713,51.587],[-2.665,51.617],[-2.684,51.662],[-2.662,51.672],[-2.684,51.722],[-2.671,51.744],[-2.681,51.772],[-2.647,51.822],[-2.659,51.818],[-2.703,51.839],[-2.735,51.84],[-2.776,51.875],[-2.874,51.929],[-2.935,51.909],[-2.961,51.911],[-3.051,51.983],[-3.08,52.017],[-3.088,52.052],[-3.123,52.073],[-3.101,52.112],[-3.125,52.129],[-3.078,52.147],[-3.078,52.156],[-3.099,52.158],[-3.108,52.173],[-3.051,52.233],[-3.012,52.255],[-2.956,52.264],[-2.993,52.28],[-2.999,52.296],[-2.957,52.328],[-2.957,52.341],[-3.071,52.347],[-3.199,52.413],[-3.215,52.442],[-3.195,52.467],[-3.118,52.491],[-3.024,52.5],[-2.975,52.542],[-3.015,52.568],[-3.087,52.529],[-3.115,52.529],[-3.108,52.545],[-3.124,52.567],[-3.123,52.581],[-3.081,52.601],[-3.063,52.638],[-3.036,52.649],[-3.028,52.687],[-3.013,52.708],[-2.974,52.716],[-2.96,52.731],[-3,52.757],[-3.058,52.766],[-3.078,52.782],[-3.14,52.796],[-3.152,52.83],[-3.122,52.855],[-3.127,52.885],[-3.08,52.918],[-2.993,52.953],[-2.963,52.952],[-2.926,52.934],[-2.853,52.939],[-2.779,52.901],[-2.722,52.918],[-2.717,52.946],[-2.727,52.966],[-2.813,52.987],[-2.851,53.017],[-2.897,53.102],[-2.957,53.144],[-2.911,53.175],[-2.922,53.193],[-2.956,53.216],[-3.02,53.247],[-3.085,53.259],[-3.088,53.235],[-3.122,53.262],[-3.33,53.352],[-3.372,53.351],[-3.602,53.289],[-3.716,53.287],[-3.769,53.319],[-3.81,53.317],[-3.841,53.333],[-3.878,53.338],[-3.831,53.289],[-3.865,53.289],[-3.975,53.262],[-4.067,53.229],[-4.122,53.233],[-4.178,53.218],[-4.235,53.164],[-4.304,53.125],[-4.321,53.102],[-4.328,53.115],[-4.341,53.113],[-4.346,53.059],[-4.358,53.028],[-4.424,53.003],[-4.443,52.982],[-4.524,52.944],[-4.596,52.928],[-4.735,52.83],[-4.763,52.789],[-4.747,52.783],[-4.704,52.803],[-4.649,52.8],[-4.595,52.817],[-4.516,52.789],[-4.489,52.803],[-4.501,52.814],[-4.501,52.827],[-4.475,52.844],[-4.482,52.851],[-4.407,52.893],[-4.337,52.892],[-4.229,52.919],[-4.144,52.915],[-4.119,52.927],[-4.1,52.914],[-4.078,52.927],[-4.064,52.919],[-4.13,52.889],[-4.132,52.868],[-4.117,52.831],[-4.149,52.812],[-4.125,52.778],[-4.049,52.722],[-3.988,52.734],[-4.057,52.701],[-4.064,52.683],[-4.106,52.654],[-4.122,52.629],[-4.125,52.604],[-4.053,52.542],[-3.974,52.557],[-3.947,52.557],[-3.947,52.549],[-4.016,52.522],[-4.057,52.529],[-4.064,52.509],[-4.057,52.488],[-4.079,52.453],[-4.11,52.365],[-4.197,52.279],[-4.316,52.216],[-4.386,52.203],[-4.435,52.17],[-4.484,52.156],[-4.502,52.138],[-4.638,52.138],[-4.676,52.127],[-4.673,52.097],[-4.72,52.113],[-4.778,52.065],[-4.838,52.049],[-4.832,52.019],[-4.841,52.015],[-4.921,52.029],[-4.914,52.015],[-4.962,52.008],[-5.027,52.027],[-5.07,52.026],[-5.081,52.021],[-5.071,52.002],[-5.085,52.002],[-5.088,51.976],[-5.12,51.959],[-5.191,51.947],[-5.234,51.923],[-5.298,51.911],[-5.291,51.892],[-5.303,51.885],[-5.297,51.87],[-5.311,51.864]],[[-4.694,53.303],[-4.67,53.283],[-4.633,53.283],[-4.582,53.242],[-4.564,53.242],[-4.558,53.253],[-4.59,53.298],[-4.626,53.321],[-4.667,53.324],[-4.694,53.303]],[[-4.571,53.275],[-4.5,53.211],[-4.495,53.18],[-4.448,53.159],[-4.396,53.187],[-4.385,53.182],[-4.412,53.156],[-4.413,53.132],[-4.392,53.138],[-4.354,53.13],[-4.222,53.182],[-4.218,53.204],[-4.172,53.231],[-4.098,53.25],[-4.043,53.303],[-4.122,53.317],[-4.142,53.303],[-4.203,53.298],[-4.215,53.324],[-4.235,53.34],[-4.235,53.358],[-4.267,53.369],[-4.277,53.401],[-4.325,53.42],[-4.425,53.427],[-4.571,53.393],[-4.559,53.363],[-4.571,53.275]]],"ENG":[[[-5.716,50.083],[-5.705,50.052],[-5.667,50.043],[-5.619,50.046],[-5.546,50.069],[-5.535,50.082],[-5.541,50.113],[-5.475,50.13],[-5.304,50.08],[-5.253,50.028],[-5.245,49.993],[-5.191,49.959],[-5.176,49.988],[-5.146,50.011],[-5.098,50.014],[-5.057,50.061],[-5.071,50.09],[-5.126,50.096],[-5.085,50.11],[-5.08,50.133],[-5.043,50.144],[-5.065,50.158],[-5.052,50.176],[-5.053,50.196],[-5.02,50.192],[-5.015,50.157],[-5.002,50.144],[-4.947,50.199],[-4.85,50.235],[-4.8,50.23],[-4.777,50.261],[-4.78,50.284],[-4.755,50.302],[-4.763,50.322],[-4.694,50.343],[-4.673,50.315],[-4.495,50.328],[-4.384,50.367],[-4.338,50.371],[-4.252,50.356],[-4.235,50.35],[-4.215,50.323],[-4.194,50.322],[-4.198,50.342],[-4.18,50.356],[-4.229,50.364],[-4.229,50.371],[-4.194,50.377],[-4.216,50.388],[-4.273,50.382],[-4.29,50.397],[-4.229,50.397],[-4.216,50.416],[-4.235,50.438],[-4.212,50.441],[-4.201,50.459],[-4.179,50.453],[-4.16,50.459],[-4.191,50.418],[-4.171,50.383],[-4.153,50.371],[-4.105,50.371],[-4.119,50.352],[-4.108,50.337],[-4.064,50.322],[-4.07,50.309],[-4.054,50.3],[-4.033,50.295],[-3.961,50.322],[-3.884,50.28],[-3.789,50.212],[-3.774,50.223],[-3.718,50.212],[-3.661,50.221],[-3.646,50.226],[-3.653,50.251],[-3.632,50.312],[-3.578,50.334],[-3.571,50.356],[-3.539,50.344],[-3.527,50.35],[-3.52,50.375],[-3.498,50.384],[-3.487,50.405],[-3.487,50.412],[-3.549,50.416],[-3.556,50.432],[-3.532,50.455],[-3.487,50.459],[-3.506,50.521],[-3.482,50.569],[-3.433,50.61],[-3.468,50.667],[-3.464,50.679],[-3.446,50.668],[-3.421,50.629],[-3.368,50.617],[-3.296,50.638],[-3.26,50.675],[-3.166,50.693],[-3.125,50.685],[-3.06,50.713],[-2.998,50.708],[-2.963,50.723],[-2.865,50.734],[-2.693,50.693],[-2.484,50.59],[-2.46,50.565],[-2.46,50.528],[-2.453,50.528],[-2.429,50.558],[-2.431,50.57],[-2.466,50.585],[-2.46,50.607],[-2.436,50.638],[-2.398,50.646],[-2.157,50.621],[-2.065,50.596],[-1.965,50.602],[-1.967,50.617],[-1.932,50.644],[-1.953,50.652],[-1.946,50.669],[-1.953,50.677],[-2.003,50.681],[-2.036,50.713],[-2.083,50.699],[-2.039,50.74],[-2.022,50.72],[-1.949,50.713],[-1.94,50.691],[-1.857,50.727],[-1.772,50.72],[-1.693,50.74],[-1.602,50.732],[-1.561,50.719],[-1.525,50.761],[-1.488,50.758],[-1.405,50.775],[-1.419,50.788],[-1.317,50.8],[-1.323,50.826],[-1.426,50.9],[-1.466,50.918],[-1.339,50.873],[-1.301,50.844],[-1.255,50.832],[-1.151,50.781],[-1.125,50.789],[-1.124,50.819],[-1.165,50.844],[-1.087,50.85],[-1.069,50.844],[-1.103,50.795],[-1.083,50.781],[-1.056,50.783],[-1.021,50.844],[-0.939,50.843],[-0.919,50.836],[-0.929,50.823],[-0.905,50.829],[-0.864,50.808],[-0.906,50.788],[-0.911,50.778],[-0.904,50.772],[-0.79,50.73],[-0.771,50.737],[-0.773,50.766],[-0.758,50.777],[-0.733,50.767],[-0.569,50.802],[-0.398,50.802],[-0.27,50.831],[-0.233,50.822],[-0.173,50.829],[0.035,50.781],[0.096,50.775],[0.122,50.761],[0.271,50.747],[0.365,50.819],[0.624,50.859],[0.664,50.87],[0.762,50.931],[0.802,50.939],[0.945,50.909],[0.98,50.918],[0.966,50.983],[1.028,51.042],[1.067,51.064],[1.107,51.076],[1.192,51.083],[1.218,51.101],[1.263,51.103],[1.357,51.131],[1.384,51.152],[1.405,51.184],[1.413,51.222],[1.378,51.326],[1.425,51.333],[1.448,51.383],[1.424,51.392],[1.101,51.373],[0.977,51.349],[0.764,51.364],[0.739,51.388],[0.726,51.419],[0.705,51.42],[0.7,51.41],[0.713,51.384],[0.586,51.391],[0.555,51.412],[0.609,51.425],[0.641,51.444],[0.692,51.44],[0.723,51.447],[0.709,51.471],[0.695,51.477],[0.535,51.492],[0.47,51.48],[0.448,51.46],[0.385,51.453],[0.428,51.467],[0.456,51.506],[0.553,51.518],[0.569,51.508],[0.651,51.536],[0.771,51.528],[0.873,51.559],[0.924,51.588],[0.952,51.617],[0.911,51.624],[0.935,51.636],[0.938,51.664],[0.952,51.678],[0.938,51.706],[0.946,51.734],[0.93,51.744],[0.853,51.719],[0.789,51.71],[0.761,51.693],[0.749,51.708],[0.699,51.72],[0.767,51.739],[0.836,51.734],[0.874,51.747],[0.887,51.782],[0.962,51.814],[0.977,51.825],[0.98,51.844],[1.037,51.782],[1.065,51.775],[1.168,51.79],[1.276,51.845],[1.288,51.861],[1.287,51.882],[1.264,51.864],[1.2,51.878],[1.278,51.928],[1.282,51.947],[1.262,51.939],[1.069,51.953],[1.165,51.967],[1.206,51.953],[1.274,51.961],[1.271,51.982],[1.214,51.991],[1.158,52.029],[1.264,51.994],[1.332,51.94],[1.425,52.002],[1.464,52.035],[1.472,52.056],[1.487,52.049],[1.582,52.081],[1.631,52.2],[1.631,52.27],[1.684,52.325],[1.771,52.486],[1.748,52.533],[1.741,52.604],[1.747,52.625],[1.697,52.731],[1.644,52.776],[1.396,52.891],[1.275,52.929],[0.966,52.974],[0.966,52.968],[1.014,52.96],[0.968,52.947],[0.836,52.974],[0.75,52.974],[0.685,52.986],[0.664,52.982],[0.672,52.974],[0.57,52.969],[0.52,52.955],[0.486,52.933],[0.457,52.892],[0.439,52.841],[0.379,52.791],[0.385,52.768],[0.326,52.803],[0.264,52.804],[0.247,52.796],[0.171,52.862],[0.106,52.889],[0.01,52.886],[0.009,52.899],[0.022,52.913],[0.082,52.939],[0.161,53.009],[0.282,53.075],[0.33,53.086],[0.357,53.146],[0.356,53.189],[0.342,53.226],[0.256,53.375],[0.212,53.413],[0.219,53.42],[0.176,53.438],[0.168,53.465],[0.152,53.476],[0.096,53.488],[0,53.535],[-0.047,53.57],[-0.096,53.577],[-0.144,53.607],[-0.189,53.62],[-0.279,53.707],[-0.307,53.714],[-0.486,53.694],[-0.53,53.678],[-0.62,53.712],[-0.677,53.703],[-0.692,53.687],[-0.726,53.701],[-0.637,53.732],[-0.579,53.728],[-0.544,53.709],[-0.431,53.714],[-0.305,53.74],[-0.26,53.735],[-0.225,53.72],[-0.13,53.646],[-0.092,53.631],[-0.045,53.626],[0.035,53.646],[0.12,53.618],[0.136,53.611],[0.11,53.563],[0.131,53.573],[0.149,53.61],[0.133,53.643],[-0.151,53.899],[-0.219,54.023],[-0.195,54.062],[-0.164,54.083],[-0.076,54.112],[-0.111,54.132],[-0.234,54.16],[-0.26,54.177],[-0.277,54.218],[-0.37,54.248],[-0.398,54.269],[-0.391,54.284],[-0.415,54.297],[-0.418,54.324],[-0.448,54.373],[-0.52,54.42],[-0.523,54.447],[-0.563,54.477],[-0.788,54.561],[-1.104,54.625],[-1.138,54.647],[-1.153,54.613],[-1.165,54.612],[-1.172,54.626],[-1.199,54.622],[-1.206,54.633],[-1.165,54.653],[-1.192,54.689],[-1.172,54.694],[-1.172,54.701],[-1.24,54.722],[-1.275,54.748],[-1.356,54.904],[-1.363,54.965],[-1.413,55],[-1.46,55.079],[-1.48,55.085],[-1.496,55.135],[-1.518,55.157],[-1.522,55.167],[-1.508,55.195],[-1.529,55.216],[-1.521,55.229],[-1.556,55.255],[-1.568,55.28],[-1.556,55.311],[-1.589,55.377],[-1.581,55.417],[-1.585,55.484],[-1.611,55.508],[-1.603,55.524],[-1.631,55.537],[-1.617,55.55],[-1.635,55.564],[-1.631,55.585],[-1.699,55.613],[-1.768,55.613],[-1.748,55.619],[-1.781,55.646],[-1.816,55.633],[-1.853,55.659],[-1.878,55.695],[-2.023,55.805],[-2.068,55.796],[-2.078,55.79],[-2.092,55.757],[-2.168,55.72],[-2.243,55.65],[-2.328,55.638],[-2.327,55.625],[-2.281,55.592],[-2.257,55.549],[-2.217,55.509],[-2.213,55.49],[-2.184,55.466],[-2.189,55.449],[-2.232,55.425],[-2.325,55.398],[-2.359,55.363],[-2.388,55.355],[-2.413,55.365],[-2.452,55.363],[-2.552,55.314],[-2.623,55.266],[-2.625,55.227],[-2.661,55.213],[-2.719,55.167],[-2.822,55.135],[-2.883,55.084],[-2.928,55.068],[-2.954,55.041],[-3.026,55.051],[-3.05,54.982],[-3.022,54.976],[-3.022,54.968],[-3.041,54.972],[-3.091,54.961],[-3.091,54.954],[-3.022,54.954],[-3.123,54.933],[-3.214,54.954],[-3.277,54.943],[-3.317,54.92],[-3.255,54.9],[-3.306,54.886],[-3.345,54.903],[-3.364,54.9],[-3.388,54.883],[-3.44,54.797],[-3.431,54.78],[-3.44,54.761],[-3.468,54.735],[-3.509,54.722],[-3.564,54.643],[-3.59,54.565],[-3.612,54.53],[-3.634,54.513],[-3.474,54.394],[-3.44,54.352],[-3.413,54.343],[-3.404,54.319],[-3.413,54.294],[-3.407,54.278],[-3.307,54.192],[-3.232,54.203],[-3.241,54.222],[-3.231,54.247],[-3.207,54.263],[-3.215,54.18],[-3.248,54.174],[-3.233,54.159],[-3.241,54.112],[-3.19,54.098],[-3.145,54.064],[-3.145,54.1],[-3.118,54.109],[-3.061,54.162],[-3.045,54.208],[-3.049,54.222],[-3.036,54.226],[-3.015,54.212],[-3.008,54.2],[-3.017,54.19],[-2.998,54.16],[-2.939,54.155],[-2.92,54.162],[-2.905,54.188],[-2.821,54.222],[-2.796,54.249],[-2.795,54.229],[-2.81,54.212],[-2.854,54.194],[-2.796,54.125],[-2.827,54.089],[-2.859,54.081],[-2.918,54.034],[-2.895,54.002],[-2.83,54.016],[-2.834,54],[-2.869,53.979],[-2.858,53.968],[-2.889,53.946],[-2.926,53.953],[-3.018,53.932],[-3.057,53.906],[-3.045,53.878],[-3.056,53.803],[-3.049,53.77],[-3.021,53.746],[-2.985,53.736],[-2.899,53.735],[-2.952,53.708],[-3.022,53.653],[-3.088,53.588],[-3.102,53.558],[-2.981,53.393],[-2.925,53.35],[-2.886,53.334],[-2.8,53.321],[-2.764,53.345],[-2.7,53.352],[-2.743,53.339],[-2.754,53.322],[-2.748,53.31],[-2.776,53.3],[-2.838,53.303],[-2.851,53.289],[-2.881,53.288],[-2.953,53.324],[-3.012,53.417],[-3.036,53.434],[-3.157,53.409],[-3.186,53.393],[-3.185,53.377],[-3.085,53.275],[-3.085,53.259],[-3.02,53.247],[-2.918,53.189],[-2.913,53.17],[-2.957,53.144],[-2.897,53.102],[-2.871,53.066],[-2.855,53.023],[-2.818,52.989],[-2.727,52.966],[-2.717,52.926],[-2.779,52.901],[-2.853,52.939],[-2.926,52.934],[-2.963,52.952],[-2.993,52.953],[-3.08,52.918],[-3.127,52.885],[-3.122,52.855],[-3.152,52.83],[-3.14,52.796],[-3.078,52.782],[-3.058,52.766],[-3,52.757],[-2.96,52.731],[-2.974,52.716],[-3.013,52.708],[-3.028,52.687],[-3.036,52.649],[-3.063,52.638],[-3.081,52.601],[-3.123,52.581],[-3.124,52.567],[-3.108,52.545],[-3.115,52.529],[-3.087,52.529],[-3.015,52.568],[-2.975,52.542],[-3.024,52.5],[-3.108,52.494],[-3.19,52.469],[-3.215,52.438],[-3.199,52.413],[-3.071,52.347],[-2.957,52.341],[-2.957,52.328],[-2.999,52.296],[-2.993,52.28],[-2.956,52.264],[-3.012,52.255],[-3.051,52.233],[-3.108,52.173],[-3.099,52.158],[-3.076,52.153],[-3.125,52.129],[-3.101,52.112],[-3.123,52.073],[-3.088,52.052],[-3.08,52.017],[-3.051,51.983],[-2.961,51.911],[-2.935,51.909],[-2.874,51.929],[-2.776,51.875],[-2.735,51.84],[-2.703,51.839],[-2.659,51.818],[-2.647,51.822],[-2.681,51.772],[-2.671,51.744],[-2.684,51.722],[-2.662,51.672],[-2.684,51.662],[-2.665,51.617],[-2.582,51.682],[-2.522,51.706],[-2.482,51.743],[-2.42,51.753],[-2.402,51.764],[-2.398,51.782],[-2.381,51.762],[-2.405,51.741],[-2.465,51.726],[-2.556,51.659],[-2.58,51.619],[-2.608,51.607],[-2.716,51.5],[-2.799,51.483],[-2.921,51.394],[-2.953,51.399],[-2.975,51.384],[-2.96,51.374],[-2.988,51.347],[-2.992,51.322],[-3.022,51.323],[-3.011,51.311],[-3,51.233],[-3.022,51.192],[-3.036,51.199],[-3.022,51.214],[-3.029,51.22],[-3.058,51.208],[-3.385,51.186],[-3.434,51.21],[-3.559,51.228],[-3.64,51.226],[-3.769,51.248],[-3.841,51.233],[-4.152,51.212],[-4.229,51.192],[-4.21,51.173],[-4.215,51.152],[-4.256,51.152],[-4.232,51.127],[-4.208,51.076],[-4.302,51.008],[-4.338,50.997],[-4.396,51.001],[-4.437,51.015],[-4.526,51.015],[-4.523,50.973],[-4.544,50.939],[-4.555,50.898],[-4.55,50.81],[-4.577,50.775],[-4.638,50.741],[-4.657,50.711],[-4.728,50.672],[-4.752,50.67],[-4.749,50.644],[-4.792,50.595],[-4.921,50.589],[-4.922,50.555],[-4.856,50.527],[-4.845,50.514],[-4.921,50.528],[-4.934,50.52],[-4.947,50.562],[-4.996,50.548],[-5.025,50.524],[-5.039,50.448],[-5.05,50.429],[-5.154,50.399],[-5.15,50.35],[-5.2,50.331],[-5.315,50.254],[-5.352,50.24],[-5.388,50.24],[-5.417,50.202],[-5.438,50.194],[-5.489,50.22],[-5.511,50.219],[-5.685,50.162],[-5.709,50.133],[-5.694,50.09],[-5.716,50.083]],[[-1.569,50.658],[-1.535,50.669],[-1.486,50.669],[-1.316,50.589],[-1.279,50.583],[-1.168,50.603],[-1.162,50.646],[-1.129,50.666],[-1.075,50.679],[-1.062,50.693],[-1.083,50.713],[-1.097,50.713],[-1.097,50.727],[-1.109,50.733],[-1.319,50.772],[-1.401,50.722],[-1.425,50.72],[-1.419,50.734],[-1.506,50.708],[-1.545,50.686],[-1.569,50.658]],[[0.734,51.412],[0.758,51.386],[0.795,51.371],[0.911,51.364],[0.936,51.371],[0.942,51.383],[0.901,51.418],[0.767,51.448],[0.747,51.44],[0.734,51.412]]],"SCT":[[[-7.557,56.953],[-7.461,56.943],[-7.445,56.947],[-7.437,56.954],[-7.442,56.963],[-7.411,56.98],[-7.374,56.983],[-7.394,57.01],[-7.435,57.024],[-7.414,57.045],[-7.449,57.059],[-7.457,57.032],[-7.524,57.01],[-7.514,57.003],[-7.517,56.981],[-7.545,56.972],[-7.557,56.953]],[[-7.545,57.593],[-7.471,57.567],[-7.442,57.579],[-7.318,57.552],[-7.346,57.545],[-7.315,57.515],[-7.236,57.504],[-7.158,57.511],[-7.134,57.538],[-7.144,57.549],[-7.181,57.554],[-7.24,57.545],[-7.312,57.545],[-7.312,57.552],[-7.257,57.572],[-7.236,57.552],[-7.15,57.562],[-7.126,57.571],[-7.106,57.593],[-7.154,57.587],[-7.164,57.61],[-7.202,57.613],[-7.197,57.631],[-7.216,57.634],[-7.216,57.641],[-7.171,57.641],[-7.099,57.607],[-7.065,57.634],[-7.093,57.652],[-7.189,57.655],[-7.165,57.67],[-7.182,57.689],[-7.277,57.662],[-7.257,57.648],[-7.333,57.662],[-7.312,57.689],[-7.397,57.635],[-7.414,57.648],[-7.387,57.655],[-7.387,57.662],[-7.455,57.655],[-7.477,57.662],[-7.545,57.593]],[[-7.455,57.237],[-7.414,57.216],[-7.417,57.182],[-7.391,57.129],[-7.353,57.1],[-7.322,57.11],[-7.239,57.101],[-7.216,57.114],[-7.277,57.148],[-7.346,57.148],[-7.346,57.155],[-7.308,57.156],[-7.271,57.148],[-7.258,57.18],[-7.271,57.216],[-7.353,57.243],[-7.276,57.232],[-7.257,57.237],[-7.233,57.274],[-7.2,57.291],[-7.195,57.306],[-7.37,57.355],[-7.394,57.381],[-7.371,57.388],[-7.332,57.361],[-7.25,57.332],[-7.223,57.34],[-7.223,57.347],[-7.298,57.367],[-7.298,57.374],[-7.264,57.374],[-7.353,57.408],[-7.428,57.388],[-7.39,57.312],[-7.455,57.237]],[[-7.408,57.446],[-7.396,57.434],[-7.292,57.405],[-7.205,57.419],[-7.212,57.432],[-7.25,57.435],[-7.264,57.449],[-7.202,57.463],[-7.236,57.476],[-7.263,57.472],[-7.271,57.476],[-7.264,57.483],[-7.298,57.49],[-7.322,57.483],[-7.37,57.489],[-7.389,57.48],[-7.408,57.446]],[[-7.126,58.124],[-7.108,58.112],[-7.113,58.1],[-7.076,58.062],[-7.024,58.08],[-7.052,58.059],[-7.024,58.059],[-7.024,58.052],[-7.046,58.053],[-7.058,58.039],[-6.935,58.052],[-7.058,58.025],[-7.052,58.011],[-7.072,58.012],[-7.113,57.99],[-7.066,57.971],[-7.045,57.977],[-7.036,57.961],[-7.01,57.955],[-6.952,57.957],[-6.897,57.936],[-6.839,57.936],[-6.839,57.929],[-6.866,57.921],[-6.832,57.902],[-6.882,57.914],[-6.963,57.895],[-6.914,57.868],[-6.985,57.865],[-7.079,57.813],[-7.097,57.838],[-7.125,57.837],[-7.113,57.816],[-6.973,57.733],[-6.873,57.778],[-6.888,57.785],[-6.839,57.813],[-6.86,57.826],[-6.853,57.833],[-6.784,57.813],[-6.791,57.826],[-6.742,57.831],[-6.737,57.839],[-6.764,57.868],[-6.806,57.88],[-6.787,57.899],[-6.661,57.88],[-6.668,57.908],[-6.696,57.921],[-6.674,57.929],[-6.73,57.963],[-6.764,58.004],[-6.693,58.041],[-6.688,58.059],[-6.592,58.059],[-6.592,58.052],[-6.666,58.045],[-6.695,58.03],[-6.709,58.004],[-6.7,57.976],[-6.666,57.934],[-6.619,57.915],[-6.613,57.921],[-6.63,57.94],[-6.63,57.957],[-6.594,57.925],[-6.56,57.915],[-6.537,57.921],[-6.551,57.943],[-6.508,57.936],[-6.455,57.97],[-6.47,57.987],[-6.551,58.01],[-6.545,58.018],[-6.424,58.004],[-6.401,58.007],[-6.352,58.039],[-6.4,58.045],[-6.366,58.059],[-6.38,58.066],[-6.384,58.092],[-6.407,58.107],[-6.581,58.079],[-6.619,58.08],[-6.619,58.086],[-6.551,58.093],[-6.524,58.107],[-6.49,58.1],[-6.441,58.127],[-6.373,58.141],[-6.378,58.154],[-6.366,58.162],[-6.4,58.21],[-6.234,58.184],[-6.16,58.217],[-6.167,58.23],[-6.151,58.258],[-6.195,58.251],[-6.271,58.216],[-6.348,58.221],[-6.366,58.237],[-6.318,58.245],[-6.318,58.268],[-6.246,58.298],[-6.25,58.313],[-6.234,58.323],[-6.167,58.347],[-6.167,58.354],[-6.215,58.368],[-6.192,58.409],[-6.167,58.42],[-6.17,58.43],[-6.223,58.499],[-6.267,58.512],[-6.346,58.463],[-6.523,58.391],[-6.557,58.369],[-6.621,58.351],[-6.716,58.34],[-6.819,58.285],[-6.801,58.283],[-6.791,58.271],[-6.812,58.265],[-6.784,58.23],[-6.757,58.23],[-6.743,58.203],[-6.709,58.189],[-6.737,58.168],[-6.749,58.183],[-6.798,58.202],[-6.869,58.189],[-6.888,58.168],[-6.86,58.135],[-6.86,58.107],[-6.888,58.136],[-6.897,58.172],[-6.937,58.211],[-6.907,58.21],[-6.907,58.217],[-7.031,58.245],[-7.056,58.226],[-7.058,58.213],[-7.054,58.201],[-7.017,58.189],[-7.113,58.182],[-7.093,58.168],[-7.113,58.155],[-7.126,58.124]],[[-6.99,56.504],[-6.965,56.46],[-6.882,56.444],[-6.888,56.462],[-6.869,56.48],[-6.806,56.497],[-6.804,56.514],[-6.743,56.518],[-6.729,56.53],[-6.742,56.548],[-6.767,56.549],[-6.99,56.504]],[[-6.784,57.456],[-6.773,57.434],[-6.732,57.417],[-6.715,57.377],[-6.672,57.356],[-6.581,57.339],[-6.564,57.347],[-6.572,57.388],[-6.539,57.402],[-6.531,57.415],[-6.518,57.399],[-6.524,57.381],[-6.476,57.401],[-6.479,57.382],[-6.463,57.374],[-6.476,57.367],[-6.449,57.36],[-6.463,57.347],[-6.406,57.352],[-6.324,57.311],[-6.311,57.298],[-6.416,57.335],[-6.482,57.312],[-6.455,57.278],[-6.408,57.243],[-6.346,57.243],[-6.38,57.223],[-6.346,57.188],[-6.277,57.202],[-6.318,57.161],[-6.177,57.181],[-6.16,57.188],[-6.174,57.196],[-6.164,57.201],[-6.14,57.188],[-6.126,57.195],[-6.113,57.188],[-6.101,57.135],[-6.089,57.127],[-6.044,57.161],[-6.051,57.168],[-6.024,57.196],[-6.044,57.23],[-5.996,57.196],[-5.986,57.175],[-5.901,57.176],[-5.845,57.188],[-5.845,57.181],[-5.942,57.155],[-5.987,57.118],[-6.003,57.1],[-6,57.084],[-6.027,57.062],[-6.03,57.045],[-6.007,57.028],[-5.935,57.041],[-5.852,57.103],[-5.8,57.124],[-5.782,57.166],[-5.742,57.168],[-5.691,57.19],[-5.663,57.213],[-5.664,57.24],[-5.647,57.265],[-5.722,57.265],[-5.739,57.277],[-5.768,57.277],[-5.824,57.256],[-5.866,57.257],[-5.886,57.242],[-5.901,57.243],[-5.923,57.267],[-5.977,57.27],[-6.008,57.287],[-6.078,57.278],[-6.041,57.3],[-6.045,57.308],[-6.154,57.306],[-6.099,57.332],[-6.135,57.357],[-6.14,57.374],[-6.118,57.398],[-6.127,57.408],[-6.159,57.407],[-6.188,57.394],[-6.147,57.425],[-6.133,57.476],[-6.154,57.59],[-6.311,57.703],[-6.338,57.699],[-6.36,57.668],[-6.416,57.646],[-6.396,57.613],[-6.4,57.6],[-6.36,57.593],[-6.39,57.552],[-6.325,57.497],[-6.311,57.463],[-6.4,57.521],[-6.412,57.501],[-6.443,57.488],[-6.421,57.518],[-6.465,57.513],[-6.501,57.536],[-6.555,57.552],[-6.572,57.583],[-6.62,57.607],[-6.64,57.607],[-6.629,57.591],[-6.631,57.577],[-6.655,57.552],[-6.599,57.538],[-6.574,57.522],[-6.564,57.504],[-6.611,57.512],[-6.631,57.502],[-6.631,57.494],[-6.599,57.469],[-6.613,57.463],[-6.607,57.444],[-6.638,57.453],[-6.716,57.514],[-6.747,57.488],[-6.722,57.456],[-6.784,57.456]],[[-6.702,56.586],[-6.678,56.558],[-6.669,56.578],[-6.616,56.575],[-6.527,56.627],[-6.497,56.634],[-6.453,56.688],[-6.506,56.685],[-6.559,56.665],[-6.591,56.652],[-6.648,56.603],[-6.702,56.586]],[[-6.504,55.723],[-6.49,55.715],[-6.504,55.681],[-6.491,55.672],[-6.463,55.674],[-6.419,55.71],[-6.387,55.722],[-6.349,55.773],[-6.3,55.786],[-6.25,55.777],[-6.321,55.733],[-6.325,55.715],[-6.277,55.704],[-6.243,55.66],[-6.319,55.628],[-6.325,55.606],[-6.311,55.583],[-6.287,55.578],[-6.227,55.602],[-6.215,55.627],[-6.132,55.632],[-6.024,55.682],[-6.03,55.729],[-6.058,55.743],[-6.05,55.766],[-6.099,55.801],[-6.12,55.929],[-6.14,55.941],[-6.297,55.867],[-6.318,55.845],[-6.311,55.818],[-6.331,55.828],[-6.338,55.846],[-6.318,55.887],[-6.331,55.89],[-6.445,55.849],[-6.461,55.803],[-6.482,55.79],[-6.449,55.777],[-6.504,55.723]],[[-6.455,57.004],[-6.376,56.971],[-6.36,56.947],[-6.342,56.942],[-6.276,56.953],[-6.257,56.974],[-6.243,57.01],[-6.27,57.01],[-6.251,57.027],[-6.325,57.059],[-6.364,57.056],[-6.455,57.004]],[[-6.366,56.322],[-6.36,56.304],[-6.328,56.277],[-6.267,56.263],[-6.24,56.284],[-6.147,56.284],[-6.102,56.298],[-6.066,56.289],[-6.037,56.305],[-5.915,56.336],[-5.897,56.353],[-5.873,56.358],[-5.852,56.353],[-5.854,56.344],[-5.88,56.326],[-5.848,56.314],[-5.809,56.319],[-5.703,56.365],[-5.696,56.375],[-5.712,56.38],[-5.784,56.366],[-5.739,56.401],[-5.742,56.414],[-5.722,56.412],[-5.717,56.397],[-5.67,56.394],[-5.658,56.4],[-5.688,56.435],[-5.654,56.428],[-5.648,56.448],[-5.681,56.452],[-5.71,56.485],[-5.757,56.49],[-5.794,56.517],[-5.829,56.511],[-5.852,56.524],[-5.963,56.526],[-6.009,56.599],[-6.034,56.619],[-6.064,56.62],[-6.058,56.64],[-6.119,56.654],[-6.191,56.645],[-6.22,56.632],[-6.23,56.609],[-6.256,56.62],[-6.325,56.606],[-6.29,56.572],[-6.338,56.552],[-6.288,56.532],[-6.174,56.517],[-6.127,56.474],[-6.017,56.504],[-6.003,56.489],[-6.01,56.47],[-6.082,56.448],[-6.127,56.448],[-6.157,56.407],[-6.189,56.398],[-6.203,56.38],[-6.179,56.36],[-6.154,56.359],[-6.047,56.384],[-6.021,56.382],[-6.085,56.353],[-6.154,56.345],[-6.187,56.331],[-6.25,56.332],[-6.229,56.326],[-6.247,56.312],[-6.29,56.345],[-6.31,56.347],[-6.357,56.336],[-6.366,56.322]],[[-6.27,56.038],[-6.222,56.031],[-6.174,56.044],[-6.177,56.061],[-6.133,56.113],[-6.138,56.125],[-6.182,56.119],[-6.174,56.106],[-6.206,56.103],[-6.233,56.082],[-6.254,56.045],[-6.27,56.038]],[[-6.236,56.719],[-6.223,56.695],[-6.162,56.678],[-6.099,56.697],[-6.025,56.686],[-5.956,56.689],[-5.897,56.675],[-5.75,56.715],[-5.637,56.689],[-5.544,56.695],[-5.647,56.681],[-5.76,56.701],[-5.866,56.661],[-5.866,56.651],[-5.832,56.634],[-5.839,56.627],[-5.867,56.642],[-5.934,56.655],[-5.984,56.653],[-6.008,56.642],[-6.003,56.619],[-5.854,56.55],[-5.794,56.543],[-5.749,56.572],[-5.77,56.538],[-5.695,56.514],[-5.674,56.497],[-5.6,56.529],[-5.483,56.613],[-5.449,56.625],[-5.434,56.643],[-5.388,56.655],[-5.31,56.706],[-5.268,56.713],[-5.242,56.736],[-5.233,56.761],[-5.202,56.769],[-5.12,56.818],[-5.155,56.782],[-5.228,56.736],[-5.238,56.717],[-5.161,56.696],[-4.996,56.716],[-5.153,56.681],[-5.219,56.689],[-5.248,56.674],[-5.287,56.675],[-5.318,56.661],[-5.298,56.646],[-5.361,56.606],[-5.414,56.545],[-5.372,56.53],[-5.242,56.565],[-5.357,56.52],[-5.404,56.525],[-5.428,56.538],[-5.469,56.476],[-5.455,56.47],[-5.411,56.504],[-5.394,56.465],[-5.378,56.459],[-5.35,56.473],[-5.201,56.462],[-5.126,56.51],[-5.087,56.558],[-5.065,56.565],[-5.119,56.508],[-5.209,56.447],[-5.242,56.442],[-5.323,56.455],[-5.457,56.441],[-5.482,56.421],[-5.478,56.413],[-5.51,56.401],[-5.538,56.36],[-5.448,56.366],[-5.448,56.36],[-5.498,56.348],[-5.544,56.353],[-5.573,56.328],[-5.596,56.27],[-5.592,56.25],[-5.513,56.271],[-5.493,56.26],[-5.559,56.23],[-5.551,56.216],[-5.586,56.181],[-5.606,56.14],[-5.54,56.183],[-5.51,56.188],[-5.559,56.131],[-5.532,56.086],[-5.577,56.097],[-5.696,55.982],[-5.708,55.943],[-5.691,55.938],[-5.674,55.956],[-5.675,55.978],[-5.632,56.006],[-5.626,56.024],[-5.584,56.041],[-5.571,56.038],[-5.587,56.012],[-5.696,55.916],[-5.688,55.893],[-5.672,55.887],[-5.571,55.935],[-5.619,55.903],[-5.674,55.846],[-5.66,55.797],[-5.606,55.777],[-5.613,55.764],[-5.599,55.764],[-5.552,55.784],[-5.455,55.846],[-5.505,55.789],[-5.581,55.758],[-5.627,55.701],[-5.681,55.674],[-5.669,55.661],[-5.673,55.641],[-5.722,55.565],[-5.708,55.543],[-5.722,55.514],[-5.716,55.448],[-5.791,55.399],[-5.795,55.356],[-5.783,55.314],[-5.755,55.297],[-5.681,55.311],[-5.616,55.307],[-5.574,55.322],[-5.525,55.359],[-5.515,55.374],[-5.544,55.407],[-5.585,55.427],[-5.562,55.436],[-5.523,55.483],[-5.511,55.484],[-5.51,55.517],[-5.482,55.55],[-5.489,55.569],[-5.461,55.579],[-5.455,55.592],[-5.484,55.61],[-5.49,55.645],[-5.469,55.654],[-5.461,55.688],[-5.433,55.721],[-5.388,55.75],[-5.325,55.769],[-5.318,55.783],[-5.327,55.809],[-5.352,55.832],[-5.407,55.866],[-5.393,55.874],[-5.407,55.88],[-5.4,55.893],[-5.413,55.9],[-5.431,55.948],[-5.455,55.956],[-5.444,56.028],[-5.437,56.03],[-5.434,56.01],[-5.369,56.009],[-5.346,56.051],[-5.311,56.058],[-5.228,56.129],[-5.109,56.175],[-5.065,56.229],[-4.975,56.248],[-4.921,56.278],[-4.94,56.251],[-5.043,56.216],[-5.105,56.152],[-5.204,56.119],[-5.338,55.997],[-5.324,55.959],[-5.338,55.931],[-5.338,55.904],[-5.313,55.885],[-5.297,55.853],[-5.201,55.831],[-5.242,55.893],[-5.213,55.917],[-5.181,55.969],[-5.172,55.936],[-5.087,55.901],[-5.078,55.911],[-5.086,55.932],[-5.14,56.003],[-5.124,56.01],[-5.111,55.989],[-5.071,55.959],[-5.042,55.885],[-5.026,55.874],[-4.983,55.871],[-4.959,55.89],[-4.947,55.921],[-4.917,55.947],[-4.914,55.962],[-4.955,55.997],[-4.893,55.99],[-4.904,56.054],[-4.889,56.065],[-4.886,56.08],[-4.921,56.168],[-4.894,56.174],[-4.879,56.151],[-4.881,56.12],[-4.852,56.113],[-4.78,56.191],[-4.756,56.207],[-4.755,56.188],[-4.826,56.124],[-4.865,56.067],[-4.862,56.002],[-4.852,55.988],[-4.804,55.982],[-4.779,55.992],[-4.838,56.051],[-4.844,56.073],[-4.839,56.081],[-4.824,56.079],[-4.811,56.044],[-4.783,56.018],[-4.725,55.998],[-4.673,55.962],[-4.63,55.946],[-4.482,55.928],[-4.506,55.919],[-4.673,55.934],[-4.799,55.958],[-4.872,55.937],[-4.893,55.893],[-4.883,55.821],[-4.865,55.79],[-4.861,55.757],[-4.876,55.735],[-4.921,55.709],[-4.869,55.676],[-4.811,55.654],[-4.818,55.637],[-4.722,55.619],[-4.693,55.605],[-4.671,55.584],[-4.666,55.562],[-4.687,55.544],[-4.651,55.537],[-4.627,55.52],[-4.618,55.496],[-4.626,55.468],[-4.651,55.448],[-4.749,55.414],[-4.773,55.369],[-4.838,55.325],[-4.838,55.284],[-4.867,55.222],[-4.947,55.168],[-5.008,55.141],[-5.019,55.102],[-5.048,55.056],[-5.05,55.027],[-4.988,54.928],[-5.013,54.91],[-5.061,54.931],[-5.069,54.986],[-5.115,55.032],[-5.125,55.017],[-5.171,55.009],[-5.181,54.954],[-5.176,54.915],[-5.128,54.849],[-5.033,54.782],[-5.003,54.771],[-4.988,54.735],[-4.955,54.729],[-4.959,54.714],[-4.947,54.701],[-4.959,54.692],[-4.96,54.676],[-4.944,54.653],[-4.859,54.633],[-4.872,54.649],[-4.867,54.69],[-4.896,54.705],[-4.948,54.777],[-4.955,54.805],[-4.926,54.837],[-4.859,54.866],[-4.8,54.861],[-4.781,54.833],[-4.597,54.775],[-4.497,54.701],[-4.461,54.701],[-4.382,54.68],[-4.348,54.702],[-4.357,54.742],[-4.344,54.756],[-4.358,54.771],[-4.344,54.795],[-4.36,54.817],[-4.403,54.825],[-4.417,54.846],[-4.427,54.869],[-4.403,54.907],[-4.387,54.905],[-4.357,54.866],[-4.271,54.839],[-4.24,54.843],[-4.201,54.866],[-4.209,54.826],[-4.174,54.792],[-4.123,54.773],[-4.084,54.777],[-4.093,54.793],[-4.09,54.81],[-4.064,54.832],[-4.048,54.813],[-4.056,54.783],[-4.043,54.769],[-4.012,54.768],[-3.964,54.772],[-3.824,54.825],[-3.858,54.845],[-3.837,54.852],[-3.844,54.866],[-3.817,54.886],[-3.81,54.873],[-3.82,54.879],[-3.831,54.866],[-3.812,54.855],[-3.803,54.859],[-3.81,54.866],[-3.739,54.86],[-3.718,54.881],[-3.582,54.884],[-3.569,54.916],[-3.584,54.968],[-3.571,54.995],[-3.526,54.977],[-3.501,54.992],[-3.454,54.982],[-3.135,54.968],[-3.05,54.982],[-3.026,55.051],[-2.954,55.041],[-2.928,55.068],[-2.883,55.084],[-2.822,55.135],[-2.719,55.167],[-2.661,55.213],[-2.625,55.227],[-2.623,55.266],[-2.552,55.314],[-2.452,55.363],[-2.413,55.365],[-2.388,55.355],[-2.359,55.363],[-2.325,55.398],[-2.232,55.425],[-2.189,55.449],[-2.184,55.466],[-2.213,55.49],[-2.217,55.509],[-2.257,55.549],[-2.281,55.592],[-2.329,55.633],[-2.319,55.643],[-2.243,55.65],[-2.168,55.72],[-2.092,55.757],[-2.078,55.79],[-2.023,55.805],[-2.08,55.869],[-2.129,55.89],[-2.138,55.915],[-2.308,55.935],[-2.508,56.01],[-2.529,55.997],[-2.584,56.003],[-2.569,56.024],[-2.635,56.058],[-2.823,56.06],[-2.871,56.031],[-2.858,56.01],[-2.883,56.008],[-2.94,55.969],[-3.016,55.951],[-3.078,55.947],[-3.122,55.969],[-3.303,55.978],[-3.331,55.994],[-3.405,55.99],[-3.577,56.017],[-3.668,56.013],[-3.687,56.031],[-3.721,56.031],[-3.761,56.072],[-3.837,56.113],[-3.803,56.107],[-3.745,56.072],[-3.671,56.051],[-3.583,56.052],[-3.421,56.025],[-3.343,56.027],[-3.248,56.056],[-3.164,56.064],[-3.128,56.123],[-3.091,56.132],[-2.964,56.206],[-2.892,56.209],[-2.806,56.188],[-2.648,56.229],[-2.577,56.284],[-2.677,56.328],[-2.769,56.332],[-2.803,56.345],[-2.813,56.366],[-2.838,56.366],[-2.808,56.391],[-2.803,56.428],[-2.815,56.44],[-2.85,56.442],[-2.885,56.458],[-2.931,56.448],[-2.95,56.432],[-3.231,56.356],[-3.294,56.353],[-3.323,56.366],[-3.28,56.358],[-3.238,56.368],[-3.134,56.427],[-3.061,56.452],[-2.765,56.476],[-2.728,56.47],[-2.7,56.504],[-2.641,56.522],[-2.624,56.543],[-2.515,56.591],[-2.481,56.627],[-2.487,56.654],[-2.452,56.691],[-2.441,56.735],[-2.426,56.751],[-2.32,56.802],[-2.269,56.846],[-2.22,56.873],[-2.21,56.896],[-2.186,56.915],[-2.2,56.949],[-2.187,56.985],[-2.049,57.119],[-2.071,57.136],[-2.069,57.175],[-2.045,57.227],[-1.98,57.319],[-1.954,57.341],[-1.85,57.394],[-1.83,57.426],[-1.759,57.474],[-1.781,57.48],[-1.782,57.489],[-1.761,57.497],[-1.8,57.526],[-1.796,57.545],[-1.811,57.56],[-1.829,57.613],[-1.932,57.682],[-1.974,57.676],[-1.998,57.703],[-2.108,57.705],[-2.21,57.676],[-2.296,57.696],[-2.329,57.674],[-2.361,57.682],[-2.398,57.668],[-2.498,57.682],[-2.526,57.669],[-2.542,57.682],[-2.659,57.697],[-2.731,57.689],[-2.758,57.703],[-2.916,57.703],[-3.035,57.669],[-3.21,57.694],[-3.285,57.72],[-3.409,57.723],[-3.461,57.71],[-3.492,57.713],[-3.505,57.679],[-3.536,57.662],[-3.612,57.668],[-3.591,57.641],[-3.646,57.641],[-3.625,57.662],[-3.685,57.654],[-3.837,57.593],[-4.084,57.586],[-4.035,57.557],[-4.083,57.544],[-4.116,57.522],[-4.149,57.518],[-4.195,57.492],[-4.249,57.497],[-4.208,57.538],[-4.263,57.545],[-4.263,57.552],[-4.185,57.548],[-4.178,57.55],[-4.187,57.559],[-4.171,57.571],[-4.105,57.579],[-4.119,57.593],[-4.025,57.655],[-4.005,57.676],[-4.009,57.689],[-4.097,57.658],[-4.202,57.675],[-4.329,57.626],[-4.38,57.589],[-4.428,57.578],[-4.403,57.61],[-4.309,57.655],[-4.295,57.68],[-4.169,57.689],[-4.043,57.737],[-4.016,57.723],[-4.029,57.708],[-4.024,57.698],[-3.988,57.696],[-3.79,57.831],[-3.779,57.856],[-3.798,57.867],[-3.878,57.817],[-3.915,57.808],[-3.947,57.813],[-3.934,57.826],[-3.951,57.838],[-3.984,57.842],[-4.04,57.818],[-4.139,57.847],[-4.133,57.83],[-4.15,57.83],[-4.208,57.859],[-4.269,57.847],[-4.308,57.851],[-4.392,57.908],[-4.299,57.863],[-4.218,57.874],[-4.105,57.854],[-4.07,57.874],[-4.009,57.868],[-4.009,57.89],[-3.988,57.908],[-4.016,57.932],[-4.078,57.943],[-4.084,57.964],[-4.016,57.949],[-4.023,57.943],[-4.002,57.936],[-3.991,57.96],[-3.852,58.004],[-3.828,58.042],[-3.809,58.052],[-3.735,58.072],[-3.515,58.168],[-3.473,58.193],[-3.438,58.236],[-3.385,58.265],[-3.221,58.306],[-3.13,58.369],[-3.086,58.414],[-3.077,58.45],[-3.053,58.466],[-3.064,58.483],[-3.098,58.477],[-3.119,58.484],[-3.129,58.513],[-3.118,58.532],[-3.049,58.587],[-3.019,58.64],[-3.053,58.648],[-3.152,58.641],[-3.204,58.661],[-3.341,58.648],[-3.358,58.675],[-3.375,58.677],[-3.413,58.656],[-3.386,58.632],[-3.351,58.621],[-3.364,58.601],[-3.447,58.614],[-3.532,58.602],[-3.556,58.614],[-3.543,58.621],[-3.598,58.627],[-3.698,58.611],[-3.81,58.573],[-3.896,58.566],[-4.004,58.571],[-4.029,58.595],[-4.081,58.562],[-4.149,58.566],[-4.177,58.546],[-4.221,58.552],[-4.249,58.532],[-4.235,58.525],[-4.307,58.546],[-4.344,58.539],[-4.434,58.496],[-4.434,58.484],[-4.461,58.462],[-4.495,58.45],[-4.45,58.51],[-4.427,58.525],[-4.427,58.546],[-4.517,58.576],[-4.585,58.574],[-4.612,58.525],[-4.667,58.503],[-4.673,58.487],[-4.742,58.45],[-4.761,58.448],[-4.714,58.506],[-4.667,58.532],[-4.66,58.556],[-4.728,58.577],[-4.777,58.607],[-4.772,58.59],[-4.786,58.577],[-4.792,58.542],[-4.818,58.525],[-4.804,58.559],[-4.818,58.593],[-4.836,58.605],[-4.988,58.628],[-5.005,58.618],[-5.023,58.559],[-5.016,58.559],[-5.028,58.544],[-5.096,58.519],[-5.106,58.506],[-5.106,58.487],[-4.996,58.437],[-5.05,58.454],[-5.106,58.437],[-5.085,58.429],[-5.098,58.415],[-5.057,58.422],[-5.053,58.407],[-5.016,58.388],[-5.058,58.387],[-5.143,58.415],[-5.163,58.374],[-5.153,58.354],[-5.173,58.354],[-5.16,58.327],[-5.136,58.306],[-5.096,58.277],[-5.05,58.26],[-5.01,58.271],[-4.927,58.265],[-4.982,58.251],[-4.934,58.223],[-5.002,58.251],[-5.068,58.251],[-5.129,58.271],[-5.173,58.251],[-5.216,58.261],[-5.294,58.241],[-5.376,58.264],[-5.392,58.261],[-5.393,58.245],[-5.347,58.207],[-5.324,58.203],[-5.331,58.182],[-5.305,58.173],[-5.297,58.168],[-5.305,58.162],[-5.291,58.156],[-5.242,58.155],[-5.242,58.148],[-5.297,58.135],[-5.277,58.127],[-5.277,58.121],[-5.291,58.121],[-5.277,58.086],[-5.301,58.07],[-5.344,58.076],[-5.366,58.066],[-5.39,58.092],[-5.428,58.098],[-5.447,58.084],[-5.414,58.052],[-5.428,58.031],[-5.367,58.029],[-5.352,58.018],[-5.359,58.011],[-5.334,58.009],[-5.293,57.981],[-5.204,57.96],[-5.194,57.936],[-5.222,57.929],[-5.222,57.921],[-5.097,57.871],[-5.071,57.833],[-5.12,57.868],[-5.199,57.898],[-5.256,57.915],[-5.297,57.908],[-5.366,57.943],[-5.372,57.931],[-5.393,57.936],[-5.393,57.918],[-5.321,57.899],[-5.222,57.847],[-5.294,57.862],[-5.369,57.898],[-5.415,57.908],[-5.437,57.898],[-5.461,57.861],[-5.455,57.854],[-5.487,57.856],[-5.528,57.868],[-5.556,57.888],[-5.551,57.915],[-5.587,57.915],[-5.613,57.929],[-5.654,57.895],[-5.64,57.888],[-5.65,57.878],[-5.585,57.831],[-5.591,57.804],[-5.585,57.785],[-5.626,57.792],[-5.606,57.77],[-5.637,57.774],[-5.66,57.792],[-5.675,57.827],[-5.674,57.861],[-5.699,57.869],[-5.777,57.868],[-5.8,57.854],[-5.811,57.833],[-5.801,57.8],[-5.804,57.744],[-5.721,57.733],[-5.674,57.71],[-5.692,57.691],[-5.734,57.708],[-5.791,57.696],[-5.785,57.68],[-5.805,57.667],[-5.806,57.643],[-5.763,57.634],[-5.714,57.583],[-5.681,57.579],[-5.694,57.566],[-5.66,57.545],[-5.633,57.558],[-5.588,57.561],[-5.513,57.541],[-5.517,57.535],[-5.654,57.532],[-5.64,57.511],[-5.804,57.581],[-5.839,57.579],[-5.832,57.559],[-5.847,57.559],[-5.852,57.524],[-5.873,57.494],[-5.859,57.453],[-5.811,57.442],[-5.825,57.429],[-5.811,57.401],[-5.825,57.394],[-5.808,57.355],[-5.785,57.349],[-5.707,57.36],[-5.62,57.417],[-5.607,57.389],[-5.64,57.374],[-5.563,57.363],[-5.465,57.424],[-5.448,57.422],[-5.457,57.394],[-5.501,57.371],[-5.613,57.342],[-5.637,57.34],[-5.654,57.354],[-5.702,57.332],[-5.729,57.298],[-5.721,57.284],[-5.657,57.291],[-5.578,57.278],[-5.506,57.298],[-5.465,57.325],[-5.441,57.319],[-5.441,57.312],[-5.465,57.307],[-5.502,57.278],[-5.458,57.247],[-5.407,57.237],[-5.407,57.23],[-5.446,57.223],[-5.544,57.271],[-5.578,57.267],[-5.644,57.233],[-5.626,57.216],[-5.674,57.175],[-5.681,57.158],[-5.668,57.148],[-5.585,57.134],[-5.541,57.106],[-5.42,57.121],[-5.4,57.114],[-5.4,57.106],[-5.558,57.1],[-5.646,57.129],[-5.674,57.119],[-5.716,57.12],[-5.791,57.059],[-5.742,57.038],[-5.702,57.045],[-5.68,57.036],[-5.686,57.01],[-5.629,56.992],[-5.523,57.004],[-5.523,56.997],[-5.626,56.977],[-5.659,56.979],[-5.688,56.99],[-5.729,57.024],[-5.755,57.027],[-5.832,56.997],[-5.863,56.934],[-5.88,56.922],[-5.852,56.9],[-5.921,56.894],[-5.875,56.887],[-5.781,56.899],[-5.736,56.894],[-5.784,56.86],[-5.744,56.854],[-5.724,56.854],[-5.692,56.875],[-5.66,56.873],[-5.734,56.845],[-5.851,56.829],[-5.851,56.818],[-5.832,56.805],[-5.757,56.785],[-5.802,56.792],[-5.839,56.777],[-5.886,56.785],[-5.886,56.777],[-5.858,56.768],[-5.852,56.747],[-5.965,56.785],[-6.027,56.764],[-6.181,56.755],[-6.215,56.73],[-6.234,56.729],[-6.236,56.719]],[[-6.087,55.883],[-6.078,55.835],[-6.062,55.809],[-6.027,55.796],[-5.988,55.795],[-5.962,55.805],[-5.945,55.859],[-5.897,55.889],[-5.886,55.887],[-5.864,55.927],[-5.74,56.076],[-5.689,56.112],[-5.694,56.147],[-5.716,56.153],[-5.746,56.142],[-5.874,56.07],[-5.924,56.056],[-5.983,56.009],[-5.996,55.986],[-5.981,55.97],[-5.886,55.976],[-5.919,55.96],[-5.997,55.952],[-6.075,55.916],[-6.087,55.883]],[[-6.077,57.372],[-6.075,57.355],[-6.064,57.347],[-6.072,57.332],[-6.055,57.326],[-5.989,57.347],[-6.017,57.388],[-6.018,57.418],[-5.983,57.497],[-5.993,57.507],[-6.01,57.511],[-5.996,57.49],[-6.016,57.497],[-6.037,57.49],[-6.017,57.463],[-6.062,57.453],[-6.077,57.372]],[[-5.398,55.614],[-5.389,55.59],[-5.346,55.55],[-5.359,55.537],[-5.346,55.483],[-5.305,55.462],[-5.217,55.438],[-5.164,55.435],[-5.078,55.455],[-5.093,55.5],[-5.071,55.509],[-5.12,55.524],[-5.125,55.537],[-5.092,55.544],[-5.094,55.567],[-5.137,55.592],[-5.126,55.606],[-5.146,55.655],[-5.198,55.704],[-5.263,55.723],[-5.297,55.723],[-5.291,55.709],[-5.324,55.705],[-5.379,55.668],[-5.398,55.614]],[[-5.201,55.895],[-5.174,55.855],[-5.14,55.842],[-5.116,55.784],[-5.05,55.749],[-5.029,55.723],[-5.009,55.729],[-5.03,55.749],[-5.011,55.774],[-5.022,55.806],[-5.05,55.846],[-5.075,55.857],[-5.081,55.88],[-5.167,55.921],[-5.2,55.911],[-5.201,55.895]],[[-3.433,58.885],[-3.43,58.875],[-3.379,58.874],[-3.379,58.854],[-3.328,58.818],[-3.299,58.779],[-3.156,58.787],[-3.132,58.806],[-3.248,58.792],[-3.237,58.806],[-3.173,58.826],[-3.207,58.84],[-3.193,58.854],[-3.246,58.896],[-3.337,58.929],[-3.393,58.92],[-3.416,58.908],[-3.433,58.885]],[[-3.367,59.016],[-3.353,58.983],[-3.323,58.957],[-3.289,58.95],[-3.257,58.978],[-3.276,59.011],[-3.241,59.011],[-3.246,59.031],[-3.228,59.039],[-3.207,59.005],[-3.235,58.973],[-3.239,58.951],[-3.228,58.929],[-3.203,58.916],[-3.118,58.916],[-3.101,58.93],[-3.07,58.929],[-3.085,58.943],[-3.024,58.94],[-2.981,58.96],[-2.927,58.905],[-2.824,58.882],[-2.785,58.911],[-2.707,58.932],[-2.708,58.959],[-2.728,58.971],[-2.796,58.957],[-2.775,58.929],[-2.826,58.937],[-2.838,58.95],[-2.782,58.974],[-2.775,58.984],[-2.79,58.992],[-2.885,58.977],[-2.878,58.998],[-2.895,58.991],[-2.933,59.011],[-2.974,58.999],[-3.012,59.017],[-3.06,58.991],[-3.117,58.998],[-3.132,59.005],[-3.091,59.019],[-3.063,59.049],[-2.994,59.06],[-3.008,59.067],[-2.994,59.073],[-3.07,59.101],[-3.049,59.108],[-3.085,59.128],[-3.122,59.124],[-3.183,59.147],[-3.279,59.144],[-3.324,59.127],[-3.35,59.098],[-3.344,59.053],[-3.367,59.016]],[[-3.12,59.177],[-3.115,59.158],[-3.092,59.143],[-3.005,59.128],[-2.975,59.134],[-2.977,59.163],[-2.952,59.178],[-2.968,59.187],[-3.036,59.183],[-3.049,59.197],[-3.074,59.197],[-3.12,59.177]],[[-3.077,59.334],[-3.073,59.325],[-3.04,59.312],[-3.008,59.271],[-2.99,59.267],[-2.975,59.279],[-2.96,59.271],[-2.975,59.293],[-2.947,59.291],[-2.871,59.258],[-2.885,59.23],[-2.85,59.252],[-2.83,59.252],[-2.839,59.265],[-2.871,59.271],[-2.895,59.303],[-2.988,59.32],[-2.988,59.327],[-2.96,59.327],[-2.964,59.34],[-2.946,59.35],[-2.965,59.361],[-3.008,59.334],[-3.077,59.334]],[[-3.036,58.82],[-2.967,58.82],[-2.979,58.808],[-3.016,58.813],[-2.974,58.772],[-2.988,58.757],[-2.94,58.731],[-2.911,58.749],[-2.926,58.779],[-2.914,58.785],[-2.919,58.806],[-2.885,58.82],[-2.884,58.832],[-2.953,58.84],[-3.036,58.826],[-3.036,58.82]],[[-2.83,59.176],[-2.802,59.168],[-2.781,59.141],[-2.734,59.148],[-2.759,59.164],[-2.761,59.193],[-2.728,59.224],[-2.744,59.238],[-2.769,59.238],[-2.761,59.252],[-2.777,59.253],[-2.792,59.237],[-2.786,59.197],[-2.83,59.197],[-2.83,59.176]],[[-2.693,59.204],[-2.688,59.19],[-2.679,59.21],[-2.662,59.207],[-2.604,59.245],[-2.569,59.245],[-2.577,59.224],[-2.533,59.251],[-2.516,59.252],[-2.515,59.23],[-2.459,59.279],[-2.392,59.285],[-2.411,59.319],[-2.446,59.293],[-2.492,59.289],[-2.563,59.265],[-2.577,59.271],[-2.522,59.299],[-2.522,59.307],[-2.612,59.293],[-2.591,59.279],[-2.596,59.265],[-2.625,59.258],[-2.681,59.223],[-2.693,59.204]],[[-2.686,59.089],[-2.671,59.082],[-2.649,59.086],[-2.652,59.101],[-2.614,59.107],[-2.599,59.096],[-2.597,59.073],[-2.515,59.094],[-2.548,59.109],[-2.535,59.128],[-2.584,59.121],[-2.595,59.13],[-2.593,59.139],[-2.569,59.142],[-2.618,59.148],[-2.612,59.161],[-2.626,59.162],[-2.666,59.155],[-2.624,59.134],[-2.622,59.116],[-2.666,59.108],[-2.686,59.089]],[[-1.69,60.285],[-1.67,60.24],[-1.633,60.23],[-1.625,60.217],[-1.548,60.23],[-1.537,60.211],[-1.525,60.212],[-1.504,60.243],[-1.466,60.217],[-1.51,60.21],[-1.527,60.193],[-1.455,60.156],[-1.438,60.163],[-1.431,60.185],[-1.419,60.191],[-1.414,60.177],[-1.405,60.18],[-1.398,60.211],[-1.357,60.197],[-1.35,60.211],[-1.411,60.259],[-1.358,60.244],[-1.329,60.204],[-1.287,60.246],[-1.268,60.245],[-1.312,60.181],[-1.269,60.185],[-1.289,60.156],[-1.268,60.142],[-1.263,60.115],[-1.288,60.076],[-1.303,60.028],[-1.329,59.996],[-1.323,59.978],[-1.35,59.978],[-1.323,59.951],[-1.356,59.945],[-1.364,59.937],[-1.358,59.922],[-1.376,59.909],[-1.348,59.892],[-1.316,59.896],[-1.301,59.889],[-1.311,59.866],[-1.295,59.875],[-1.275,59.854],[-1.261,59.866],[-1.275,59.882],[-1.263,59.907],[-1.275,59.93],[-1.268,59.923],[-1.245,59.956],[-1.247,59.998],[-1.201,59.986],[-1.193,59.998],[-1.219,60.04],[-1.185,60.038],[-1.165,60.06],[-1.193,60.07],[-1.202,60.083],[-1.185,60.094],[-1.213,60.107],[-1.19,60.113],[-1.185,60.122],[-1.199,60.129],[-1.161,60.141],[-1.144,60.135],[-1.152,60.15],[-1.124,60.15],[-1.158,60.17],[-1.144,60.188],[-1.155,60.193],[-1.193,60.176],[-1.158,60.225],[-1.199,60.204],[-1.179,60.232],[-1.219,60.232],[-1.219,60.238],[-1.185,60.245],[-1.198,60.261],[-1.193,60.273],[-1.148,60.249],[-1.09,60.273],[-1.134,60.276],[-1.138,60.291],[-1.075,60.321],[-1.172,60.348],[-1.07,60.36],[-1.062,60.385],[-1.068,60.396],[-1.094,60.392],[-1.118,60.374],[-1.125,60.384],[-1.034,60.451],[-1.073,60.445],[-1.097,60.416],[-1.103,60.431],[-1.124,60.402],[-1.152,60.389],[-1.154,60.408],[-1.165,60.412],[-1.199,60.402],[-1.185,60.416],[-1.224,60.411],[-1.186,60.432],[-1.152,60.431],[-1.165,60.437],[-1.158,60.444],[-1.17,60.463],[-1.193,60.471],[-1.186,60.482],[-1.218,60.498],[-1.26,60.465],[-1.262,60.482],[-1.272,60.484],[-1.295,60.471],[-1.234,60.444],[-1.297,60.438],[-1.324,60.428],[-1.323,60.41],[-1.37,60.402],[-1.328,60.453],[-1.309,60.457],[-1.312,60.471],[-1.295,60.492],[-1.301,60.498],[-1.336,60.485],[-1.316,60.519],[-1.336,60.526],[-1.316,60.533],[-1.336,60.533],[-1.301,60.565],[-1.309,60.588],[-1.292,60.6],[-1.301,60.643],[-1.324,60.621],[-1.326,60.611],[-1.309,60.601],[-1.316,60.594],[-1.367,60.612],[-1.419,60.608],[-1.414,60.6],[-1.425,60.588],[-1.411,60.58],[-1.453,60.567],[-1.48,60.539],[-1.436,60.519],[-1.384,60.512],[-1.417,60.502],[-1.455,60.509],[-1.488,60.526],[-1.514,60.558],[-1.527,60.557],[-1.548,60.539],[-1.556,60.512],[-1.586,60.512],[-1.609,60.483],[-1.572,60.477],[-1.548,60.492],[-1.532,60.483],[-1.48,60.485],[-1.499,60.469],[-1.48,60.457],[-1.446,60.492],[-1.439,60.431],[-1.384,60.423],[-1.399,60.4],[-1.395,60.39],[-1.373,60.381],[-1.343,60.396],[-1.338,60.374],[-1.26,60.355],[-1.328,60.353],[-1.316,60.341],[-1.343,60.348],[-1.364,60.321],[-1.336,60.307],[-1.364,60.286],[-1.374,60.308],[-1.423,60.326],[-1.446,60.321],[-1.439,60.307],[-1.46,60.307],[-1.446,60.286],[-1.466,60.279],[-1.468,60.309],[-1.481,60.316],[-1.528,60.313],[-1.521,60.3],[-1.556,60.307],[-1.548,60.293],[-1.565,60.293],[-1.603,60.313],[-1.639,60.311],[-1.69,60.285]],[[-1.18,60.625],[-1.168,60.53],[-1.154,60.508],[-1.097,60.492],[-1.108,60.505],[-1.101,60.515],[-1.08,60.505],[-1.024,60.503],[-1.022,60.527],[-1.042,60.553],[-1.023,60.556],[-1.011,60.578],[-1.028,60.588],[-1.021,60.594],[-1.052,60.598],[-1.069,60.615],[-1.041,60.608],[-1.014,60.615],[-1.062,60.663],[-1.043,60.662],[-0.993,60.636],[-0.986,60.646],[-0.98,60.657],[-0.998,60.686],[-0.987,60.698],[-1.001,60.704],[-0.993,60.731],[-1.058,60.73],[-1.069,60.718],[-1.08,60.736],[-1.092,60.735],[-1.12,60.697],[-1.111,60.681],[-1.124,60.66],[-1.103,60.615],[-1.13,60.619],[-1.141,60.631],[-1.138,60.649],[-1.171,60.646],[-1.18,60.625]],[[-1.136,60.168],[-1.119,60.156],[-1.122,60.123],[-1.074,60.108],[-1.051,60.17],[-1.07,60.164],[-1.079,60.188],[-1.098,60.176],[-1.135,60.179],[-1.136,60.168]],[[-0.966,60.69],[-0.846,60.676],[-0.822,60.685],[-0.85,60.718],[-0.802,60.745],[-0.802,60.752],[-0.821,60.759],[-0.802,60.759],[-0.808,60.779],[-0.761,60.8],[-0.788,60.807],[-0.761,60.813],[-0.764,60.825],[-0.822,60.848],[-0.853,60.804],[-0.888,60.79],[-0.856,60.824],[-0.86,60.838],[-0.881,60.845],[-0.904,60.814],[-0.939,60.8],[-0.926,60.77],[-0.936,60.756],[-0.952,60.752],[-0.943,60.726],[-0.949,60.718],[-0.966,60.725],[-0.96,60.709],[-0.966,60.69]],[[-0.939,60.621],[-0.884,60.571],[-0.856,60.567],[-0.87,60.588],[-0.785,60.576],[-0.755,60.599],[-0.769,60.613],[-0.809,60.608],[-0.812,60.626],[-0.822,60.629],[-0.939,60.629],[-0.939,60.621]]]};   // nações do Reino Unido (ver src/uk.json)

const CONTINENTS = {
  af:{name:'África', color:'#f59e0b'},
  as:{name:'Ásia', color:'#ef4444'},
  eu:{name:'Europa', color:'#3b82f6'},
  na:{name:'América do Norte', color:'#10b981'},
  ca:{name:'América Central', color:'#ec4899'},
  sa:{name:'América do Sul', color:'#9333ea'},
  oc:{name:'Oceania', color:'#0891b2'}
};
const CONTINENT_ORDER = ['af','as','eu','na','ca','sa','oc'];
/* Antártida: continente sem países — sempre desenhado, não pontua */
const ANTARCTICA_KEY = '010';
const ANTARCTICA_NAME = 'Antártida';
/* territórios/ilhas que cada país administra -> pintados junto com o país dono */
const TERRITORIES = {
  '016':'840', '316':'840', '580':'840', '630':'840', '850':'840',   // EUA
  '258':'250', '260':'250', '540':'250', '666':'250', '876':'250',   // França
  '531':'528', '533':'528', '534':'528',                            // Países Baixos
  '234':'208', '304':'208',                                          // Dinamarca
  '334':'036', '574':'036', 'n:Indian Ocean Ter.':'036',            // Austrália
  '184':'554', '570':'554',                                          // Nova Zelândia
  '344':'156', '446':'156',                                          // China
  '248':'246'                                                        // Finlândia
};
/* nomes que não valem como país único (o Estado é cobrado nação por nação) */
const SPLIT_STATES = new Set([
  'reinounido', 'unitedkingdom', 'uk', 'grabretanha', 'greatbritain', 'britain', 'bretanha',
  'reinounidodagrabretanha eirlandadonorte'.replace(/ /g, ''),
  'inglaterraegales', 'escociaeinglaterra'
]);
/* países sem polígono no dataset -> ponto (lon, lat) */
const POINT_ONLY = {'798':[179.19, -8.52]};
const TOTAL = COUNTRIES.length;
const TINY_PX = 12;   // abaixo disso (em px de tela) o país é mostrado como marcador
const DEG = Math.PI / 180;

const BY_KEY = new Map();
COUNTRIES.forEach(c => BY_KEY.set(c.key, c));

/* ---------------------------------------------------------------- utilidades */
function stripAccents(s){
  return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}
function norm(s){
  return stripAccents(s).toLowerCase().replace(/[^a-z0-9]+/g, '');
}
const STOP = new Set(['and','of','the','e','o','a','os','as','da','do','das','dos','de','y','la','le','los','las','el']);
function normLoose(s){
  return stripAccents(s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
    .split(' ').filter(t => t && !STOP.has(t)).join('');
}
function sortAlfa(arr){
  return arr.sort((a, b) => a.pt.localeCompare(b.pt, 'pt-BR', {sensitivity:'base'}));
}
function escapeHtml(s){
  return String(s).replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
}
const $ = id => document.getElementById(id);

/* ------------------------------------------------------- índice de respostas */
const ANSWER_INDEX = new Map();
(function buildIndex(){
  for(const c of COUNTRIES){
    for(const v of [c.pt, c.en, ...(c.x || [])]){
      const a = norm(v), b = normLoose(v);
      if(a && !ANSWER_INDEX.has(a)) ANSWER_INDEX.set(a, c.key);
      if(b && !ANSWER_INDEX.has(b)) ANSWER_INDEX.set(b, c.key);
    }
  }
})();
function lookup(raw){
  const a = norm(raw);
  if(!a) return null;
  const hit = ANSWER_INDEX.get(a);
  if(hit) return hit;
  const b = normLoose(raw);
  return b ? (ANSWER_INDEX.get(b) || null) : null;
}

/* ============================================================== TEMA */
const CANVAS_THEME = {
  light: {
    ocean:'#dceaf9', oceanEdge:'rgba(20,60,110,.35)',
    graticule:'rgba(25,70,125,.14)', graticuleStrong:'rgba(20,80,150,.34)',
    borders:'rgba(25,60,110,.38)', borderDot:'rgba(25,60,110,.55)',
    countryStroke:'rgba(255,255,255,.85)', landed:'rgba(255,255,255,.22)',
    tinyStroke:'rgba(255,255,255,.9)',
    ice:'#e7eef8', iceEdge:'rgba(70,105,150,.45)'
  },
  dark: {
    ocean:'#0b1626', oceanEdge:'rgba(125,170,225,.45)',
    graticule:'rgba(125,170,225,.14)', graticuleStrong:'rgba(140,190,240,.34)',
    borders:'rgba(125,170,225,.42)', borderDot:'rgba(125,170,225,.55)',
    countryStroke:'rgba(255,255,255,.55)', landed:'rgba(255,255,255,.10)',
    tinyStroke:'rgba(255,255,255,.85)',
    ice:'#16212f', iceEdge:'rgba(140,180,220,.40)'
  }
};
/* localStorage pode estar bloqueado (ex.: file:// com cookies restritos) */
function lsGet(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
function lsSet(k, v){ try{ localStorage.setItem(k, v); }catch(e){} }
let THEME = lsGet('geonome.theme') === 'dark' ? 'dark' : 'light';
function applyTheme(name){
  THEME = name === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = THEME;
  document.documentElement.dataset.bsTheme = THEME;
  lsSet('geonome.theme', THEME);
  $('themeBtn').textContent = THEME === 'dark' ? '☀️' : '🌙';
  $('themeBtn').title = THEME === 'dark' ? 'Mudar para tema claro' : 'Mudar para tema escuro';
  requestDraw();
}

/* ====================================================== PROJEÇÕES CARTOGRÁFICAS */
/* Todas devolvem [x, y] em "graus de arco" (1 unidade ≈ 1° no equador). */
const PROJ = {
  mercator: {
    label:'Mercator', globe:false,
    f(lon, lat){
      const la = Math.max(-85, Math.min(85, lat));
      return [lon, Math.log(Math.tan(Math.PI/4 + la * DEG / 2)) / DEG];
    }
  },
  equirect: {
    label:'Equiretangular', globe:false,
    f(lon, lat){ return [lon, Math.max(-89.9, Math.min(89.9, lat))]; }
  },
  mollweide: {
    label:'Mollweide', globe:false,
    f(lon, lat){
      const phi = Math.max(-90, Math.min(90, lat)) * DEG;
      let theta = phi;
      if(Math.abs(Math.abs(phi) - Math.PI/2) < 1e-9) theta = Math.sign(phi) * Math.PI/2;
      else{
        for(let i = 0; i < 12; i++){
          const fx = 2*theta + Math.sin(2*theta) - Math.PI*Math.sin(phi);
          const d = 2 + 2*Math.cos(2*theta);
          const dt = fx / d;
          theta -= dt;
          if(Math.abs(dt) < 1e-8) break;
        }
      }
      const x = (2*Math.SQRT2/Math.PI) * (lon * DEG) * Math.cos(theta);
      const y = Math.SQRT2 * Math.sin(theta);
      return [x / DEG, y / DEG];
    }
  },
  equalearth: {
    label:'Equal Earth', globe:false,
    f(lon, lat){
      const A1 = 1.340264, A2 = -0.081106, A3 = 0.000893, A4 = 0.003796;
      const phi = Math.max(-90, Math.min(90, lat)) * DEG;
      const theta = Math.asin(Math.min(1, Math.max(-1, Math.sqrt(3)/2 * Math.sin(phi))));
      const t2 = theta*theta, t6 = t2*t2*t2, t8 = t6*t2;
      const d = 9*A4*t8 + 7*A3*t6 + 3*A2*t2 + A1;
      const x = 2*Math.sqrt(3) * (lon * DEG) * Math.cos(theta) / (3*d);
      const y = theta * (A1 + A2*t2 + A3*t6 + A4*t8);
      return [x / DEG, y / DEG];
    }
  },
  globe: {
    label:'Globo (ortográfica)', globe:true,
    R: 180 / Math.PI,
    f(lon, lat){
      const R = 180 / Math.PI;
      const lam0 = MAP.rot.lon * DEG, phi0 = MAP.rot.lat * DEG;
      const l = (lon - MAP.rot.lon) * DEG, p = lat * DEG;
      return [
        R * Math.cos(p) * Math.sin(l),
        R * (Math.cos(phi0)*Math.sin(p) - Math.sin(phi0)*Math.cos(p)*Math.cos(l))
      ];
    },
    visible(lon, lat){
      const phi0 = MAP.rot.lat * DEG;
      const l = (lon - MAP.rot.lon) * DEG, p = lat * DEG;
      return Math.sin(phi0)*Math.sin(p) + Math.cos(phi0)*Math.cos(p)*Math.cos(l) >= 0;
    }
  }
};

/* ================================================== MAPA (canvas + geometria) */
const MAP = {
  canvas:null, ctx:null, dpr:1, W:0, H:0,
  ready:false, error:null,
  projName:'mercator',
  rot:{lon:0, lat:12},
  raw:new Map(),          // key -> [ [ [lon,lat], ... ], ... ]  (já "desdobrado")
  points:new Map(),       // key -> [lon,lat]  (países sem polígono)
  rawAntarctica:[],       // anéis da Antártida (sempre desenhada)
  feats:new Map(),        // key -> {path, rings, bbox, center, mainBBox, point:false}
  antarctica:null,        // {path, rings, bbox, mainBBox, center}
  bounds:{minX:-180, maxX:180, minY:-160, maxY:160},
  view:{scale:1, ox:0, oy:0},
  baseScale:1,
  minZoom:1, maxZoom:40,
  needsRebuild:true
};

/* ---------- 1) carga + decodificação do TopoJSON ---------- */
const GEO_URLS = [
  'https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-50m.json',
  'https://unpkg.com/world-atlas@2.0.2/countries-50m.json'
];
function decodeTopology(topo){
  const [sx, sy] = topo.transform.scale;
  const [tx, ty] = topo.transform.translate;
  const arcs = topo.arcs.map(arc => {
    let x = 0, y = 0;
    return arc.map(p => { x += p[0]; y += p[1]; return [x * sx + tx, y * sy + ty]; });
  });
  const NAME_KEY = {'Kosovo':'XK'};
  const out = [];
  for(const g of topo.objects.countries.geometries){
    const polys = g.type === 'Polygon' ? [g.arcs] : g.type === 'MultiPolygon' ? g.arcs : null;
    if(!polys) continue;
    const nm = (g.properties && g.properties.name) || '';
    const key = g.id != null && g.id !== '' ? String(g.id)
              : (NAME_KEY[nm] || ('n:' + nm));
    const rings = [];
    for(const poly of polys){
      for(const ringArcs of poly){
        const pts = [];
        for(const idx of ringArcs){
          const a = idx < 0 ? arcs[~idx].slice().reverse() : arcs[idx];
          for(let i = 0; i < a.length; i++){
            if(pts.length && i === 0) continue;   // junção repetida
            pts.push(a[i]);
          }
        }
        if(pts.length > 2) rings.push(pts);
      }
    }
    if(rings.length) out.push({key, rings});
  }
  return out;
}

/* longitude contínua: anéis que cruzam ±180° não voltam para -180 de repente */
function unwrapRing(ring){
  const out = [];
  let off = 0, prev = null;
  for(let i = 0; i < ring.length; i++){
    let x = ring[i][0] + off;
    if(prev !== null){
      if(x - prev > 180){ off -= 360; x -= 360; }
      else if(prev - x > 180){ off += 360; x += 360; }
    }
    prev = x;
    out.push([x, ring[i][1]]);
  }
  return out;
}

/* recorta um anel no intervalo de longitude [minX, maxX] (Sutherland–Hodgman) */
function clipHalf(ring, sign, c){
  const out = [];
  for(let i = 0; i < ring.length; i++){
    const cur = ring[i], prev = ring[(i + ring.length - 1) % ring.length];
    const dc = sign * cur[0] - c, dp = sign * prev[0] - c;
    const cin = dc <= 0, pin = dp <= 0;
    if(cin !== pin){
      const t = dp / (dp - dc);
      out.push([prev[0] + t * (cur[0] - prev[0]), prev[1] + t * (cur[1] - prev[1])]);
    }
    if(cin) out.push(cur);
  }
  return out;
}
function clipRingLon(ring, minX, maxX){
  let r = clipHalf(ring, 1, maxX);      // x <= maxX
  if(r.length) r = clipHalf(r, -1, -minX);  // x >= minX
  return r;
}

async function loadWorld(){
  let lastErr;
  for(const url of GEO_URLS){
    try{
      const res = await fetch(url, {cache:'force-cache'});
      if(!res.ok) throw new Error('HTTP ' + res.status);
      return decodeTopology(await res.json());
    }catch(err){ lastErr = err; }
  }
  throw lastErr || new Error('falha ao carregar o mapa');
}

function prepareRaw(rawFeatures){
  const push = (target, rings) => {
    const acc = MAP.raw.get(target);
    if(Array.isArray(acc)) acc.push(...rings);
    else MAP.raw.set(target, rings.slice());
  };
  for(const {key, rings} of rawFeatures){
    const unwrapped = rings.map(unwrapRing);
    if(key === ANTARCTICA_KEY){                 // continente: sempre desenhado
      MAP.rawAntarctica = (MAP.rawAntarctica || []).concat(unwrapped);
      continue;
    }
    // país do jogo, território de um país do jogo (ilhas/territórios administrados)
    const target = BY_KEY.has(key) ? key : (TERRITORIES[key] || null);
    if(!target) continue;
    // o mesmo id pode vir em mais de uma geometria (ex.: Austrália continental +
    // ilhas Ashmore/Cartier): soma os anéis em vez de sobrescrever
    push(target, unwrapped);
  }
  // nações constituintes do Reino Unido (geometria própria, ver src/uk.json)
  for(const [key, rings] of Object.entries(UK_RINGS)){
    if(BY_KEY.has(key)) push(key, rings.map(unwrapRing));
  }
  // países sem polígono no dataset (Tuvalu) -> desenhados como marcador
  for(const [key, ll] of Object.entries(POINT_ONLY)){
    if(BY_KEY.has(key) && !MAP.raw.has(key)) MAP.points.set(key, ll);
  }
}

/* ---------- 2) construção dos caminhos na projeção atual ---------- */
function horizonPoint(a, b, visible){
  // a e b: [lon,lat] de lados opostos do horizonte -> busca binária no cruzamento
  const va = visible(a[0], a[1]);
  let t0 = 0, t1 = 1;
  for(let i = 0; i < 18; i++){
    const tm = (t0 + t1) / 2;
    const lm = a[0] + (b[0] - a[0]) * tm, pm = a[1] + (b[1] - a[1]) * tm;
    if(visible(lm, pm) === va) t0 = tm; else t1 = tm;
  }
  const t = (t0 + t1) / 2;
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}
function projectRingGlobe(ring, P){
  const subs = [];
  const n = ring.length;
  if(!n) return subs;
  let cur = [];
  let fullyVisible = true;
  let prev = ring[n - 1], pv = P.visible(prev[0], prev[1]);
  if(!pv) fullyVisible = false;
  for(let i = 0; i < n; i++){
    const pt = ring[i], v = P.visible(pt[0], pt[1]);
    if(!v) fullyVisible = false;
    if(v && pv){
      cur.push(P.f(pt[0], pt[1]));
    } else if(v && !pv){
      const c = horizonPoint(prev, pt, P.visible);
      cur = [P.f(c[0], c[1]), P.f(pt[0], pt[1])];
    } else if(!v && pv){
      const c = horizonPoint(prev, pt, P.visible);
      cur.push(P.f(c[0], c[1]));
      if(cur.length > 2) subs.push(cur);
      cur = [];
    }
    prev = pt; pv = v;
  }
  if(cur.length > 2) subs.push(cur);
  if(fullyVisible || !subs.length) return subs;

  // fecha cada trecho visível acompanhando o limbo do globo (em vez de uma reta)
  const R = PROJ.globe.R;
  const out = [];
  for(const sub of subs){
    const last = sub[sub.length - 1], first = sub[0];
    const a0 = Math.atan2(last[1], last[0]);
    const a1 = Math.atan2(first[1], first[0]);
    let d = a1 - a0;
    while(d > Math.PI) d -= 2 * Math.PI;
    while(d < -Math.PI) d += 2 * Math.PI;
    const steps = Math.max(1, Math.ceil(Math.abs(d) / (4 * DEG)));
    const pts = sub.slice();
    for(let k = 1; k <= steps; k++){
      const ang = a0 + d * k / steps;
      pts.push([R * Math.cos(ang), R * Math.sin(ang)]);
    }
    out.push(pts);
  }
  return out;
}

function buildFeatures(){
  const P = PROJ[MAP.projName];
  MAP.feats = new Map();
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;

  const addPoly = (state, pts) => {
    if(pts.length < 3) return;
    state.path.moveTo(pts[0][0], -pts[0][1]);
    for(let i = 1; i < pts.length; i++) state.path.lineTo(pts[i][0], -pts[i][1]);
    state.path.closePath();
    const down = pts.map(p => [p[0], -p[1]]);
    state.rings.push(down);
    let rx0 = Infinity, ry0 = Infinity, rx1 = -Infinity, ry1 = -Infinity;
    for(const p of down){
      if(p[0] < rx0) rx0 = p[0]; if(p[0] > rx1) rx1 = p[0];
      if(p[1] < ry0) ry0 = p[1]; if(p[1] > ry1) ry1 = p[1];
    }
    if(rx0 < state.bx0) state.bx0 = rx0; if(rx1 > state.bx1) state.bx1 = rx1;
    if(ry0 < state.by0) state.by0 = ry0; if(ry1 > state.by1) state.by1 = ry1;
    const size = (rx1 - rx0) * (ry1 - ry0);
    if(size > state.bestSize){ state.bestSize = size; state.best = [rx0, ry0, rx1, ry1]; }
  };

  /** projeta um conjunto de anéis [lon,lat] e devolve o "feat" pronto para desenhar */
  const buildGeo = (rawRings, latMin) => {
    const state = {
      path:new Path2D(), rings:[], bx0:Infinity, by0:Infinity, bx1:-Infinity, by1:-Infinity,
      bestSize:-1, best:null
    };
    const clampLat = p => (latMin === undefined ? p[1] : Math.max(latMin, p[1]));
    for(const ring of rawRings){
      if(P.globe){
        for(const sub of projectRingGlobe(ring, P)) addPoly(state, sub);
      } else {
        const clipped = clipRingLon(ring, -180, 180);   // recorta o antimeridiano (sem duplicar)
        if(clipped.length >= 3) addPoly(state, clipped.map(p => P.f(p[0], clampLat(p))));
      }
    }
    if(!state.rings.length) return null;
    const cx = state.best ? (state.best[0] + state.best[2]) / 2 : (state.bx0 + state.bx1) / 2;
    const cy = state.best ? (state.best[1] + state.best[3]) / 2 : (state.by0 + state.by1) / 2;
    return {
      path: state.path, rings: state.rings, wrap:false,
      bbox: {x0:state.bx0, y0:state.by0, x1:state.bx1, y1:state.by1},
      // caixa do maior polígono: base para decidir se o país vira marcador
      mainBBox: state.best
        ? {x0:state.best[0], y0:state.best[1], x1:state.best[2], y1:state.best[3]}
        : {x0:state.bx0, y0:state.by0, x1:state.bx1, y1:state.by1},
      center: [cx, cy]
    };
  };

  // Antártida: sempre desenhada. No Mercator a latitude é limitada para não
  // inflar o polo sul e roubar espaço do resto do mundo (como nos mapas impressos).
  if(MAP.rawAntarctica && MAP.rawAntarctica.length){
    MAP.antarctica = buildGeo(MAP.rawAntarctica, MAP.projName === 'mercator' ? -72 : undefined);
  } else {
    MAP.antarctica = null;
  }
  if(MAP.antarctica){
    // entra no enquadramento (senão ficaria fora da tela nas projeções cilíndricas)
    minX = Math.min(minX, MAP.antarctica.bbox.x0);
    maxX = Math.max(maxX, MAP.antarctica.bbox.x1);
    minY = Math.min(minY, MAP.antarctica.bbox.y0);
    maxY = Math.max(maxY, MAP.antarctica.bbox.y1);
  }

  for(const c of COUNTRIES){
    const raw = MAP.raw.get(c.key);
    if(!raw) continue;                      // país sem polígono (tratado como ponto)
    const f = buildGeo(raw);
    if(!f) continue;
    MAP.feats.set(c.key, f);
    if(f.bbox.x0 < minX) minX = f.bbox.x0;
    if(f.bbox.x1 > maxX) maxX = f.bbox.x1;
    if(f.bbox.y0 < minY) minY = f.bbox.y0;
    if(f.bbox.y1 > maxY) maxY = f.bbox.y1;
  }

  // países sem polígono próprio (Tuvalu) -> desenhados como marcador
  for(const [key, ll] of MAP.points){
    if(!BY_KEY.has(key)) continue;
    if(P.globe && !P.visible(ll[0], ll[1])) continue;
    const [px, py] = P.f(ll[0], ll[1]);
    MAP.feats.set(key, {
      path:null, rings:[], wrap:false, point:true,
      bbox:{x0:px, y0:-py, x1:px, y1:-py},
      mainBBox:{x0:px, y0:-py, x1:px, y1:-py},
      center:[px, -py]
    });
    if(px < minX) minX = px;
    if(px > maxX) maxX = px;
    if(-py < minY) minY = -py;
    if(-py > maxY) maxY = -py;
  }

  if(P.globe){
    const R = PROJ.globe.R;
    MAP.bounds = {minX:-R, maxX:R, minY:-R, maxY:R};
  } else if(isFinite(minX)){
    MAP.bounds = {minX, maxX, minY, maxY};
  }
  MAP.needsRebuild = false;
}

/* ---------- 3) câmera / zoom / encaixe ---------- */
function setupCanvasSize(){
  const c = MAP.canvas;
  const rect = c.getBoundingClientRect();
  MAP.dpr = Math.min(window.devicePixelRatio || 1, 2.5);
  MAP.W = Math.max(1, Math.round(rect.width));
  MAP.H = Math.max(1, Math.round(rect.height));
  c.width = Math.round(MAP.W * MAP.dpr);
  c.height = Math.round(MAP.H * MAP.dpr);
  fitWorld();
}
function fitWorld(){
  const {minX, minY, maxX, maxY} = MAP.bounds;
  const pad = 10;
  const wW = Math.max(1e-6, maxX - minX), wH = Math.max(1e-6, maxY - minY);
  const scale = Math.min((MAP.W - pad * 2) / wW, (MAP.H - pad * 2) / wH);
  MAP.baseScale = scale;
  MAP.view.scale = scale;
  MAP.view.ox = MAP.W / 2 - ((minX + maxX) / 2) * scale;
  MAP.view.oy = MAP.H / 2 - ((minY + maxY) / 2) * scale;
}
function clampView(){
  if(PROJ[MAP.projName].globe) return;     // no globo o arrasto gira o planeta
  const {minX, minY, maxX, maxY} = MAP.bounds;
  const s = MAP.view.scale, slack = 70;
  const left = minX * s + MAP.view.ox, right = maxX * s + MAP.view.ox;
  const top = minY * s + MAP.view.oy, bottom = maxY * s + MAP.view.oy;
  if(right < slack) MAP.view.ox += slack - right;
  if(left > MAP.W - slack) MAP.view.ox -= left - (MAP.W - slack);
  if(bottom < slack) MAP.view.oy += slack - bottom;
  if(top > MAP.H - slack) MAP.view.oy -= top - (MAP.H - slack);
}
function zoomAt(px, py, factor){
  if(PROJ[MAP.projName].globe){
    // no globo não existe "arrastar para mover": o zoom é sempre em volta do centro
    px = MAP.view.ox; py = MAP.view.oy;
  }
  const s0 = MAP.view.scale;
  const s1 = Math.max(MAP.baseScale * MAP.minZoom, Math.min(MAP.baseScale * MAP.maxZoom, s0 * factor));
  const f = s1 / s0;
  MAP.view.scale = s1;
  MAP.view.ox = px - (px - MAP.view.ox) * f;
  MAP.view.oy = py - (py - MAP.view.oy) * f;
  clampView();
  requestDraw();
}
function screenToWorld(px, py){
  return [(px - MAP.view.ox) / MAP.view.scale, (py - MAP.view.oy) / MAP.view.scale];
}
function worldToScreen(x, y){
  return [x * MAP.view.scale + MAP.view.ox, y * MAP.view.scale + MAP.view.oy];
}
function pointInRings(rings, wx, wy){
  let inside = false;
  for(const ring of rings){
    for(let i = 0, j = ring.length - 1; i < ring.length; j = i++){
      const xi = ring[i][0], yi = ring[i][1], xj = ring[j][0], yj = ring[j][1];
      if(((yi > wy) !== (yj > wy)) && (wx < (xj - xi) * (wy - yi) / (yj - yi) + xi)) inside = !inside;
    }
  }
  return inside;
}

/* ---------- 4) troca de projeção (ao vivo) ---------- */
function setProjection(name, opts){
  if(!PROJ[name]) return;
  MAP.projName = name;
  if(PROJ[name].globe) MAP.rot = {lon:0, lat:12}; else MAP.rot = {lon:0, lat:12};
  buildFeatures();
  if(MAP.W > 1) fitWorld();
  $('cfgProj').value = name;
  $('projSelect').value = name;
  $('mapCanvas').classList.toggle('globe-mode', !!PROJ[name].globe);
  $('mapHint').textContent = PROJ[name].globe
    ? 'scroll = zoom · arraste = girar o globo'
    : 'scroll = zoom · arraste = mover';
  if(!opts || !opts.keepState) hideTip();
  requestDraw();
}

/* ---------- 5) desenho ---------- */
let drawQueued = false;
function requestDraw(){
  if(drawQueued) return;
  drawQueued = true;
  requestAnimationFrame(() => { drawQueued = false; draw(); });
}
const TROPIC_LAT = 23.4365;      // Trópico de Câncer / Capricórnio
const POLAR_LAT = 66.5635;       // Círculo Polar Ártico / Antártico
function drawGraticule(ctx, P, T, scale){
  const trace = (lonFix, latFix) => {           // lonFix: meridiano | latFix: paralelo
    ctx.beginPath();
    let pen = false;
    if(latFix !== null){
      for(let lon = -180; lon <= 180; lon += 2){
        if(P.globe && !P.visible(lon, latFix)){ pen = false; continue; }
        const p = P.f(lon, latFix);
        if(!pen){ ctx.moveTo(p[0], -p[1]); pen = true; } else ctx.lineTo(p[0], -p[1]);
      }
    } else {
      for(let lat = -85; lat <= 85; lat += 2){
        if(P.globe && !P.visible(lonFix, lat)){ pen = false; continue; }
        const p = P.f(lonFix, lat);
        if(!pen){ ctx.moveTo(p[0], -p[1]); pen = true; } else ctx.lineTo(p[0], -p[1]);
      }
    }
    ctx.stroke();
  };

  // grade padrão a cada 30°
  ctx.lineWidth = 0.7 / scale;
  ctx.strokeStyle = T.graticule;
  ctx.setLineDash([]);
  for(let lon = -150; lon < 180; lon += 30) trace(lon, null);
  for(let lat = -60; lat <= 60; lat += 30) if(lat !== 0) trace(null, lat);

  // linhas de referência: equador, Greenwich, trópicos e círculos polares
  ctx.lineWidth = 1.1 / scale;
  ctx.strokeStyle = T.graticuleStrong;
  trace(null, 0);                 // equador
  trace(0, null);                 // meridiano de Greenwich
  ctx.setLineDash([4 / scale, 4 / scale]);
  for(const lat of [TROPIC_LAT, -TROPIC_LAT, POLAR_LAT, -POLAR_LAT]) trace(null, lat);
  ctx.setLineDash([]);
}

function draw(){
  if(!MAP.ready || MAP.W < 2) return;
  if(MAP.needsRebuild) buildFeatures();

  const ctx = MAP.ctx, dpr = MAP.dpr, W = MAP.W, H = MAP.H;
  const P = PROJ[MAP.projName];
  const T = CANVAS_THEME[THEME];
  const {scale, ox, oy} = MAP.view;
  const cfg = GAME.cfg || {};
  const now = performance.now();

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  /** aplica a transformação mundo->tela e desenha (com recorte quando não é globo) */
  const inWorld = (fn, noClip) => {
    ctx.save();
    ctx.setTransform(dpr * scale, 0, 0, dpr * scale, dpr * ox, dpr * oy);
    if(!P.globe && !noClip){
      const b = MAP.bounds;
      ctx.beginPath();
      ctx.rect(b.minX - 0.01, b.minY - 0.01, (b.maxX - b.minX) + 0.02, (b.maxY - b.minY) + 0.02);
      ctx.clip();
    }
    fn(ctx);
    ctx.restore();
  };

  // fundo do globo (disco) e grade de meridianos/paralelos/trópicos
  if(P.globe){
    const R = PROJ.globe.R;
    inWorld(c => {
      c.beginPath();
      c.arc(0, 0, R, 0, Math.PI * 2);
      c.fillStyle = T.ocean;
      c.fill();
    });
  }
  inWorld(c => drawGraticule(c, P, T, scale));

  // Antártida: continente sem países, sempre desenhado como referência
  if(MAP.antarctica && MAP.antarctica.path){
    inWorld(c => {
      c.fillStyle = T.ice;
      c.fill(MAP.antarctica.path);
      c.lineWidth = 0.8 / scale;
      c.strokeStyle = T.iceEdge;
      c.stroke(MAP.antarctica.path);
    }, true);
  }

  // bordas dos países (ajuda opcional)
  if(cfg.borders){
    inWorld(c => {
      c.lineWidth = 0.8 / scale;
      c.strokeStyle = T.borders;
      for(const [key, f] of MAP.feats){
        if(GAME.guessed.has(key) || !f.path) continue;
        c.stroke(f.path);
      }
    });
  }

  // países acertados
  inWorld(c => {
    c.lineWidth = 0.85 / scale;
    c.strokeStyle = T.countryStroke;
    for(const key of GAME.guessed){
      const f = MAP.feats.get(key);
      if(!f || !f.path) continue;
      const cData = BY_KEY.get(key);
      const color = CONTINENTS[cData.c].color;
      const pulseStart = GAME.pulses.get(key);
      const pulse = pulseStart ? Math.max(0, 1 - (now - pulseStart) / 900) : 0;

      c.fillStyle = color;
      c.fill(f.path);
      c.globalAlpha = 0.55;
      c.fillStyle = T.landed;
      c.fill(f.path);
      c.globalAlpha = 1;
      c.stroke(f.path);
      if(pulse > 0){
        c.lineWidth = (3 + 8 * (1 - pulse)) / scale;
        c.strokeStyle = `rgba(255,255,255,${0.55 * pulse})`;
        c.stroke(f.path);
        c.lineWidth = 0.85 / scale;
        c.strokeStyle = T.countryStroke;
      }
    }
  });

  // microestados / pontos: desenhados em pixels de tela
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  if(cfg.borders){
    ctx.fillStyle = T.borderDot;
    for(const [key, f] of MAP.feats){
      if(GAME.guessed.has(key) || !f.point) continue;
      const [sx, sy] = worldToScreen(f.center[0], f.center[1]);
      if(P.globe && Math.hypot(sx - W / 2, sy - H / 2) > PROJ.globe.R * scale + 4) continue;
      ctx.beginPath(); ctx.arc(sx, sy, 2.2, 0, Math.PI * 2); ctx.fill();
    }
  }
  for(const key of GAME.guessed){
    const f = MAP.feats.get(key);
    if(!f) continue;
    const cData = BY_KEY.get(key);
    const mb = f.mainBBox || f.bbox;
    const bw = (mb.x1 - mb.x0) * scale;
    const bh = (mb.y1 - mb.y0) * scale;
    if(!(f.point || Math.max(bw, bh) < TINY_PX)) continue;
    const [sx, sy] = worldToScreen(f.center[0], f.center[1]);
    const pulseStart = GAME.pulses.get(key);
    const pulse = pulseStart ? Math.max(0, 1 - (now - pulseStart) / 900) : 0;
    if(pulse > 0){
      ctx.beginPath();
      ctx.arc(sx, sy, 6 + 14 * (1 - pulse), 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255,255,255,${0.5 * pulse})`;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(sx, sy, 3.8, 0, Math.PI * 2);
    ctx.fillStyle = CONTINENTS[cData.c].color;
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.strokeStyle = T.tinyStroke;
    ctx.stroke();
  }

  // contorno do globo
  if(P.globe){
    const [gx, gy] = worldToScreen(0, 0);
    ctx.beginPath();
    ctx.arc(gx, gy, PROJ.globe.R * scale, 0, Math.PI * 2);
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = T.oceanEdge;
    ctx.stroke();
  }

  // animação do destaque
  if(GAME.pulses.size){
    let active = false;
    for(const [key, ts] of [...GAME.pulses]){
      if(now - ts > 950) GAME.pulses.delete(key); else active = true;
    }
    if(active) requestDraw();
  }
}

/* --------------------------------------------------------- interação no mapa */
function bindMapControls(){
  const c = MAP.canvas;
  let dragging = false, lastX = 0, lastY = 0;

  c.addEventListener('wheel', e => {
    e.preventDefault();
    const rect = c.getBoundingClientRect();
    const factor = Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.0016));
    zoomAt(e.clientX - rect.left, e.clientY - rect.top, factor);
  }, {passive:false});

  c.addEventListener('pointerdown', e => {
    if(e.button !== undefined && e.button !== 0) return;
    dragging = true; lastX = e.clientX; lastY = e.clientY;
    c.classList.add('dragging');
    if(c.setPointerCapture) c.setPointerCapture(e.pointerId);
  });
  c.addEventListener('pointermove', e => {
    const rect = c.getBoundingClientRect();
    if(dragging){
      const dx = e.clientX - lastX, dy = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY;
      if(PROJ[MAP.projName].globe){
        // arrastar gira o planeta
        MAP.rot.lon -= dx / MAP.view.scale;
        MAP.rot.lat = Math.max(-88, Math.min(88, MAP.rot.lat + dy / MAP.view.scale));
        MAP.rot.lon = ((MAP.rot.lon + 180) % 360 + 360) % 360 - 180;
        MAP.needsRebuild = true;
      } else {
        MAP.view.ox += dx; MAP.view.oy += dy;
        clampView();
      }
      hideTip();
      requestDraw();
    } else {
      updateTip(e.clientX - rect.left, e.clientY - rect.top);
    }
  });
  const endDrag = e => {
    if(!dragging) return;
    dragging = false;
    c.classList.remove('dragging');
    if(c.hasPointerCapture && e.pointerId !== undefined && c.hasPointerCapture(e.pointerId)) c.releasePointerCapture(e.pointerId);
  };
  c.addEventListener('pointerup', endDrag);
  c.addEventListener('pointercancel', endDrag);
  c.addEventListener('pointerleave', hideTip);

  // pinça (toque)
  let pinch = null;
  c.addEventListener('touchstart', e => {
    if(e.touches.length === 2){
      const [a, b] = e.touches;
      pinch = {dist: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)};
    }
  }, {passive:true});
  c.addEventListener('touchmove', e => {
    if(e.touches.length === 2 && pinch){
      e.preventDefault();
      const [a, b] = e.touches;
      const dist = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
      const rect = c.getBoundingClientRect();
      if(pinch.dist > 0) zoomAt((a.clientX + b.clientX) / 2 - rect.left, (a.clientY + b.clientY) / 2 - rect.top, dist / pinch.dist);
      pinch.dist = dist;
    }
  }, {passive:false});
  c.addEventListener('touchend', e => { if(e.touches.length < 2) pinch = null; });

  $('zoomIn').addEventListener('click', () => zoomAt(MAP.W / 2, MAP.H / 2, 1.6));
  $('zoomOut').addEventListener('click', () => zoomAt(MAP.W / 2, MAP.H / 2, 1 / 1.6));
  $('zoomReset').addEventListener('click', () => {
    if(PROJ[MAP.projName].globe){ MAP.rot = {lon:0, lat:12}; MAP.needsRebuild = true; }
    fitWorld(); requestDraw(); hideTip();
  });

  window.addEventListener('resize', () => {
    if($('game').style.display !== 'block') return;
    const z = MAP.view.scale / MAP.baseScale;
    const cx = (MAP.W / 2 - MAP.view.ox) / MAP.view.scale;
    const cy = (MAP.H / 2 - MAP.view.oy) / MAP.view.scale;
    setupCanvasSize();
    const s = MAP.baseScale * z;
    MAP.view.scale = s;
    MAP.view.ox = MAP.W / 2 - cx * s;
    MAP.view.oy = MAP.H / 2 - cy * s;
    clampView();
    requestDraw();
  });
}

let tipRaf = 0;
function updateTip(px, py){
  if(tipRaf) return;
  tipRaf = requestAnimationFrame(() => {
    tipRaf = 0;
    const P = PROJ[MAP.projName];
    const [wx, wy] = screenToWorld(px, py);
    if(P.globe){
      const R = PROJ.globe.R;
      if(wx * wx + wy * wy > R * R) { hideTip(); return; }
    }
    const hit = (f) => {
      const b = f.bbox, pad = 6 / MAP.view.scale;
      if(wx < b.x0 - pad || wx > b.x1 + pad || wy < b.y0 - pad || wy > b.y1 + pad) return false;
      const mb = f.mainBBox || b;
      if(f.point || Math.max((mb.x1 - mb.x0) * MAP.view.scale, (mb.y1 - mb.y0) * MAP.view.scale) < TINY_PX){
        const [sx, sy] = worldToScreen(f.center[0], f.center[1]);
        return Math.hypot(sx - px, sy - py) <= 10;
      }
      return pointInRings(f.rings, wx, wy);
    };
    let found = null;
    for(const key of GAME.guessed){
      const f = MAP.feats.get(key);
      if(f && hit(f)){ found = key; break; }
    }
    // a Antártida está sempre no mapa e também tem nome no tooltip
    const isAntarctica = !found && MAP.antarctica && hit(MAP.antarctica);
    if(!found && !isAntarctica){ hideTip(); return; }
    const tip = $('tooltip');
    if(isAntarctica){
      tip.innerHTML = escapeHtml(ANTARCTICA_NAME);
    } else {
      const cData = BY_KEY.get(found);
      tip.innerHTML = (GAME.cfg && GAME.cfg.flags ? `<span class="fi fi-${cData.a2}" style="margin-right:.4rem"></span>` : '') + escapeHtml(cData.pt);
    }
    tip.style.left = px + 'px';
    tip.style.top = py + 'px';
    tip.style.opacity = '1';
  });
}
function hideTip(){
  const tip = $('tooltip');
  if(tip) tip.style.opacity = '0';
}

/* ================================================================= JOGO */
const GAME = {
  cfg:null,
  running:false,
  guessed:new Set(),
  list:[],
  errorsTotal:0,
  errorsAttempt:0,
  pulses:new Map(),
  startedAt:0,
  endsAt:0,
  timerId:null,
  lastAdded:null
};

/* ------------------------------------------------------------ configurações */
function readConfig(){
  const num = (id, def) => {
    const v = parseInt($(id).value, 10);
    return Number.isFinite(v) && v >= 0 ? v : def;
  };
  const h = Math.min(23, num('cfgHours', 0));
  const m = Math.min(59, num('cfgMinutes', 0));
  const s = Math.min(59, num('cfgSeconds', 0));
  return {
    totalErrors: num('cfgTotalErrors', 0),
    attemptErrors: num('cfgAttemptErrors', 0),
    borders: $('cfgBorders').checked,
    flags: $('cfgFlags').checked,
    groupList: $('cfgGroupList').checked,
    groupCounters: $('cfgGroupCounters').checked,
    timerOn: $('cfgTimer').checked,
    timerSeconds: h * 3600 + m * 60 + s,
    proj: $('cfgProj').value
  };
}
function validateConfig(cfg){
  if(!cfg.timerOn) return null;
  if(cfg.timerSeconds < 180) return 'O tempo total mínimo é de 3 minutos (00:03:00).';
  return null;
}
function fillConfig(cfg){
  $('cfgTotalErrors').value = cfg.totalErrors;
  $('cfgAttemptErrors').value = cfg.attemptErrors;
  $('cfgBorders').checked = cfg.borders;
  $('cfgFlags').checked = cfg.flags;
  $('cfgGroupList').checked = cfg.groupList;
  $('cfgGroupCounters').checked = cfg.groupCounters;
  $('cfgTimer').checked = cfg.timerOn;
  const t = cfg.timerSeconds;
  $('cfgHours').value = Math.floor(t / 3600);
  $('cfgMinutes').value = Math.floor((t % 3600) / 60);
  $('cfgSeconds').value = t % 60;
  if(cfg.proj) $('cfgProj').value = cfg.proj;
  updateTimerHint();
}
function updateTimerHint(){
  const on = $('cfgTimer').checked;
  ['cfgHours','cfgMinutes','cfgSeconds'].forEach(id => { $(id).disabled = !on; });
  const secs = (parseInt($('cfgHours').value,10)||0)*3600 + (parseInt($('cfgMinutes').value,10)||0)*60 + (parseInt($('cfgSeconds').value,10)||0);
  const wrap = $('timerHint');
  if(!on){ wrap.textContent = 'Desativado'; wrap.style.color = ''; return; }
  if(secs < 180){ wrap.textContent = 'Mínimo: 3 minutos'; wrap.style.color = 'var(--warn)'; }
  else { wrap.textContent = 'Tempo: ' + fmtTime(secs * 1000); wrap.style.color = 'var(--ok)'; }
}
function fmtTime(ms){
  const total = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(total / 3600), m = Math.floor((total % 3600) / 60), s = total % 60;
  const p = n => String(n).padStart(2, '0');
  return h > 0 ? `${h}:${p(m)}:${p(s)}` : `${p(m)}:${p(s)}`;
}

/* -------------------------------------------------------------- start / stop */
function startGame(cfg){
  GAME.cfg = cfg;
  GAME.running = true;
  GAME.guessed = new Set();
  GAME.list = [];
  GAME.errorsTotal = 0;
  GAME.errorsAttempt = 0;
  GAME.pulses = new Map();
  GAME.lastAdded = null;
  GAME.startedAt = Date.now();
  GAME.endsAt = cfg.timerOn ? GAME.startedAt + cfg.timerSeconds * 1000 : 0;
  if(GAME.timerId) clearInterval(GAME.timerId);
  GAME.timerId = null;

  $('setup').style.display = 'none';
  $('game').style.display = 'block';
  $('overlay').classList.remove('show');
  $('feedback').textContent = '';
  $('feedback').className = 'feedback mt-2 px-1';
  $('guessInput').value = '';
  $('guessInput').disabled = false;
  $('guessBtn').disabled = false;

  $('statErrAttemptWrap').classList.toggle('d-none', cfg.attemptErrors === 0);
  $('statTimeWrap').classList.toggle('d-none', !cfg.timerOn);

  if(cfg.proj && cfg.proj !== MAP.projName) setProjection(cfg.proj);
  if(MAP.ready){
    setupCanvasSize();
    requestDraw();
  }
  updateStats();
  renderList();
  updateTimerDisplay();
  if(cfg.timerOn) GAME.timerId = setInterval(tickTimer, 200);
  setTimeout(() => $('guessInput').focus(), 60);
}

function backToSetup(){
  GAME.running = false;
  if(GAME.timerId){ clearInterval(GAME.timerId); GAME.timerId = null; }
  $('overlay').classList.remove('show');
  $('game').style.display = 'none';
  $('setup').style.display = 'block';
  window.scrollTo({top:0, behavior:'smooth'});
}

function tickTimer(){
  if(!GAME.running) return;
  const rem = GAME.endsAt - Date.now();
  updateTimerDisplay(rem);
  if(rem <= 0) endGame('time');
}
function updateTimerDisplay(rem){
  if(!GAME.cfg || !GAME.cfg.timerOn) return;
  const left = rem === undefined ? GAME.endsAt - Date.now() : rem;
  $('statTime').textContent = fmtTime(left);
  $('statTimeWrap').classList.toggle('danger', left <= 30000);
  $('statTimeWrap').classList.toggle('warn', left > 30000 && left <= 60000);
}

/* ---------------------------------------------------------------- palpites */
function submitGuess(){
  if(!GAME.running) return;
  const input = $('guessInput');
  const raw = input.value.trim();
  if(!raw) return;
  const key = lookup(raw);
  if(!key){ registerError(raw, SPLIT_STATES.has(norm(raw)) || SPLIT_STATES.has(normLoose(raw)) ? 'split' : null); return; }
  if(GAME.guessed.has(key)){
    const c = BY_KEY.get(key);
    setFeedback('info', `“${c.pt}” já foi encontrado — tente outro país.`);
    input.value = '';
    return;
  }
  registerHit(key);
}

function registerHit(key){
  const c = BY_KEY.get(key);
  GAME.guessed.add(key);
  GAME.errorsAttempt = 0;
  GAME.pulses.set(key, performance.now());
  GAME.list.push({key, pt:c.pt, a2:c.a2, c:c.c, at:Date.now()});
  GAME.lastAdded = key;

  $('guessInput').value = '';
  $('guessInput').classList.remove('flash-bad');
  $('guessInput').classList.add('flash-ok');
  setTimeout(() => $('guessInput').classList.remove('flash-ok'), 420);
  setFeedback('ok', `✓ ${c.pt} — ${CONTINENTS[c.c].name}!`);
  updateStats();
  renderList();
  requestDraw();

  if(GAME.guessed.size === TOTAL) setTimeout(() => endGame('win'), 550);
}

function registerError(raw, why){
  GAME.errorsTotal++;
  GAME.errorsAttempt++;
  const cfg = GAME.cfg;
  const input = $('guessInput');

  input.classList.add('flash-bad');
  setTimeout(() => input.classList.remove('flash-bad'), 450);
  const grp = input.closest('.guess-row');
  grp.classList.remove('shake');
  void grp.offsetWidth;
  grp.classList.add('shake');

  const extra = [];
  if(cfg.totalErrors > 0) extra.push(`erros totais: ${GAME.errorsTotal}/${cfg.totalErrors}`);
  if(cfg.attemptErrors > 0) extra.push(`erros seguidos: ${GAME.errorsAttempt}/${cfg.attemptErrors}`);
  const suffix = extra.length ? ' · ' + extra.join(' · ') : '';
  if(why === 'split'){
    setFeedback('bad', `✗ “${raw}” não vale como país único: digite cada nação constituinte separadamente${suffix}.`);
  } else {
    setFeedback('bad', `✗ “${raw}” não é um país reconhecido${suffix}.`);
  }
  updateStats();

  const overTotal = cfg.totalErrors > 0 && GAME.errorsTotal >= cfg.totalErrors;
  const overAttempt = cfg.attemptErrors > 0 && GAME.errorsAttempt >= cfg.attemptErrors;
  if(overTotal || overAttempt) setTimeout(() => endGame(overTotal ? 'errors' : 'attempts'), 420);
}

function setFeedback(kind, msg){
  const el = $('feedback');
  el.className = 'feedback mt-2 px-1 ' + kind;
  el.textContent = msg;
}

function updateStats(){
  const found = GAME.guessed.size;
  $('statScore').textContent = found;
  $('statMissing').textContent = TOTAL - found;
  $('statErrTotal').textContent = GAME.errorsTotal;
  $('statErrAttempt').textContent = GAME.errorsAttempt;
  $('listCount').textContent = `(${found} de ${TOTAL})`;
  $('progressBar').style.width = (found / TOTAL * 100).toFixed(2) + '%';
  const cfg = GAME.cfg;
  if(cfg){
    $('statErrTotalWrap').classList.toggle('danger', cfg.totalErrors > 1 && GAME.errorsTotal >= cfg.totalErrors - 1);
  }
}

/* ------------------------------------------------------------- lista de acertos */
function renderList(){
  const cfg = GAME.cfg || {};
  const wrap = $('listWrap');
  const items = [...GAME.list];
  if(!items.length){
    wrap.innerHTML = '<p class="muted mb-0">Nenhum país encontrado ainda. Digite o primeiro nome acima!</p>';
    return;
  }
  const flag = c => cfg.flags ? `<span class="fi fi-${c.a2}"></span>` : '';
  const chip = c => `<span class="chip${c.key === GAME.lastAdded ? ' new' : ''}">${flag(c)}<span>${escapeHtml(c.pt)}</span></span>`;
  const grouped = cfg.groupList || cfg.groupCounters;

  if(!grouped){
    sortAlfa(items);
    wrap.innerHTML = `<div class="d-flex flex-wrap gap-2" id="flatList">${items.map(chip).join('')}</div>`;
    return;
  }

  let html = '<div id="groupedList">';
  for(const ck of CONTINENT_ORDER){
    const cont = CONTINENTS[ck];
    const totalCont = COUNTRIES.filter(c => c.c === ck).length;
    const gotCont = items.filter(c => c.c === ck);
    if(!gotCont.length && !cfg.groupCounters) continue;
    sortAlfa(gotCont);
    const missing = totalCont - gotCont.length;
    const pct = totalCont ? (gotCont.length / totalCont * 100) : 0;
    const counter = cfg.groupCounters
      ? `<span class="count">${gotCont.length} de ${totalCont} · ${missing === 0 ? 'completo! 🏆' : 'faltam ' + missing}</span>`
      : '';
    html += `<div class="continent-block" data-continent="${ck}">
        <div class="continent-head">
          <span class="swatch" style="background:${cont.color}"></span>
          <span style="color:${cont.color}">${cont.name}</span>
          ${counter}
        </div>
        ${cfg.groupCounters ? `<div class="progress mb-2" style="max-width:280px"><div class="progress-bar" style="width:${pct.toFixed(1)}%;background:${cont.color}"></div></div>` : ''}
        ${gotCont.length
          ? `<div class="d-flex flex-wrap gap-2">${gotCont.map(chip).join('')}</div>`
          : '<div class="muted">nenhum país ainda</div>'}
      </div>`;
  }
  html += '</div>';
  wrap.innerHTML = html;
}

/* ------------------------------------------------------------------- fim de jogo */
function endGame(reason){
  if(!GAME.running) return;
  GAME.running = false;
  if(GAME.timerId){ clearInterval(GAME.timerId); GAME.timerId = null; }
  $('guessInput').disabled = true;
  $('guessBtn').disabled = true;

  const found = GAME.guessed.size;
  const elapsed = Date.now() - GAME.startedAt;
  const cfg = GAME.cfg;

  const views = {
    win:      {icon:'🏆', title:'Parabéns! Você encontrou todos os países!', sub:`Você completou o mapa-múndi com ${TOTAL} países.`},
    time:     {icon:'⏱️', title:'Tempo esgotado!', sub:`Você encontrou ${found} de ${TOTAL} países antes do tempo acabar.`},
    errors:   {icon:'❌', title:'Limite de erros atingido!', sub:`Você chegou ao máximo de ${cfg.totalErrors} erro(s) no total.`},
    attempts: {icon:'❌', title:'Limite de erros seguidos atingido!', sub:`Você errou ${cfg.attemptErrors} vez(es) seguidas sem acertar um país.`}
  };
  const v = views[reason] || {icon:'🎮', title:'Fim de jogo', sub:''};
  $('ovIcon').textContent = v.icon;
  $('ovTitle').textContent = v.title;
  $('ovSub').textContent = v.sub;

  $('ovStats').innerHTML = `
    <div class="col-4"><div class="stat w-100"><span class="k">Pontos</span><span class="v">${found}/${TOTAL}</span></div></div>
    <div class="col-4"><div class="stat w-100"><span class="k">Erros</span><span class="v">${GAME.errorsTotal}</span></div></div>
    <div class="col-4"><div class="stat w-100"><span class="k">Tempo</span><span class="v">${fmtTime(elapsed)}</span></div></div>
  `;

  const missing = COUNTRIES.filter(c => !GAME.guessed.has(c.key));
  if(missing.length){
    sortAlfa(missing);
    $('ovMissingWrap').classList.remove('d-none');
    $('ovMissingTitle').textContent = `Países que faltaram (${missing.length}):`;
    $('ovMissing').innerHTML = missing.map(c =>
      `<span class="chip">${cfg.flags ? `<span class="fi fi-${c.a2}"></span>` : ''}<span>${escapeHtml(c.pt)}</span></span>`
    ).join('');
  } else {
    $('ovMissingWrap').classList.add('d-none');
  }

  $('ovAgain').textContent = reason === 'win' ? 'Jogar de novo' : 'Tentar novamente';
  $('overlay').classList.add('show');
}

/* ------------------------------------------------------------- inicialização */
function setLoadState(text, isError){
  const el = $('loadState');
  el.textContent = text;
  el.style.color = isError ? 'var(--bad)' : 'var(--ok)';
}
function showMapState(text){
  const el = $('mapState');
  if(!text){ el.style.display = 'none'; return; }
  el.style.display = 'flex';
  el.textContent = text;
}
function waitForMap(){
  return new Promise(resolve => {
    if(MAP.ready) return resolve(true);
    if(MAP.error) return resolve(false);
    const t = setInterval(() => {
      if(MAP.ready){ clearInterval(t); setLoadState(`Mapa carregado · ${TOTAL} países`); resolve(true); }
      else if(MAP.error){ clearInterval(t); resolve(false); }
    }, 120);
  });
}

async function init(){
  MAP.canvas = $('mapCanvas');
  MAP.ctx = MAP.canvas.getContext('2d');
  MAP.canvas.width = 10; MAP.canvas.height = 10;
  bindMapControls();
  applyTheme(THEME);

  $('themeBtn').addEventListener('click', () => applyTheme(THEME === 'dark' ? 'light' : 'dark'));

  $('startBtn').addEventListener('click', () => {
    const cfg = readConfig();
    const err = validateConfig(cfg);
    const alert = $('setupAlert');
    if(err){ alert.textContent = err; alert.classList.remove('d-none'); return; }
    if(!MAP.ready){
      if(MAP.error){
        alert.textContent = 'O mapa-múndi não pôde ser carregado (verifique sua conexão com a internet e recarregue a página).';
        alert.classList.remove('d-none');
        return;
      }
      alert.classList.add('d-none');
      $('startBtn').disabled = true;
      setLoadState('Aguardando o mapa…');
      waitForMap().then(ok => { $('startBtn').disabled = false; if(ok) startGame(cfg); });
      return;
    }
    alert.classList.add('d-none');
    startGame(cfg);
  });

  $('guessBtn').addEventListener('click', submitGuess);
  $('guessInput').addEventListener('keydown', e => {
    if(e.key === 'Enter'){ e.preventDefault(); submitGuess(); }
  });
  $('backBtn').addEventListener('click', backToSetup);
  $('ovAgain').addEventListener('click', () => {
    const cfg = GAME.cfg || readConfig();
    $('overlay').classList.remove('show');
    startGame(cfg);
  });
  $('ovConfig').addEventListener('click', () => {
    if(GAME.cfg) fillConfig(GAME.cfg);
    backToSetup();
  });

  ['cfgTimer','cfgHours','cfgMinutes','cfgSeconds'].forEach(id =>
    $(id).addEventListener('input', updateTimerHint));
  $('cfgTimer').addEventListener('change', updateTimerHint);
  updateTimerHint();

  // troca de projeção: na tela inicial (pré-visualização) e ao vivo no jogo
  const onProjChange = e => { setProjection(e.target.value); };
  $('cfgProj').addEventListener('change', onProjChange);
  $('projSelect').addEventListener('change', onProjChange);
  $('cfgProj').value = MAP.projName;
  $('projSelect').value = MAP.projName;

  $('poolInfo').textContent = `${TOTAL} países`;
  const howMany = document.getElementById('howMany');
  if(howMany) howMany.textContent = String(TOTAL);
  $('statMissing').textContent = TOTAL;
  $('listCount').textContent = `(0 de ${TOTAL})`;

  try{
    const raw = await loadWorld();
    prepareRaw(raw);
    MAP.ready = true;
    setProjection(MAP.projName);
    setLoadState(`Mapa carregado · ${TOTAL} países`);
    showMapState('');
  }catch(err){
    MAP.error = err;
    setLoadState('Não foi possível carregar o mapa. Verifique a conexão e recarregue a página.', true);
    console.error('GeoNome: falha ao carregar world-atlas', err);
  }
}

init();
