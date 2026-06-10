// Dati completi per le 48 squadre e le partite dei Mondiali 2026 (Nomi puliti e codici nazione ISO)
const WORLD_CUP_DATA = {
  "groups": [
    {
      "id": "A",
      "name": "Gruppo A",
      "teams": [
        {
          "name": "Messico",
          "flag": "mx",
          "analysis": "Il Messico resta la squadra più da comando del gruppo. Con Aguirre tende a tenere il pallone alto, a spingere i terzini e a creare superiorità sugli esterni. La chiave è la qualità nel far viaggiare la palla senza perdere aggressività: Edson Álvarez dà equilibrio, mentre Jiménez o Giménez devono trasformare il possesso in presenza concreta dentro l’area. Quando il Messico è lucido, la squadra non si limita a controllare: soffoca l’avversario, lo sposta lateralmente e lo costringe a correre all’indietro.",
          "strength": "Dominio territoriale e ampiezza.",
          "weakness": "Può diventare troppo prevedibile contro blocchi bassi e ben organizzati.",
          "betting": "Il Messico resta favorito quando può imporre il ritmo e tenere il possesso alto."
        },
        {
          "name": "Sudafrica",
          "flag": "za",
          "analysis": "Il Sudafrica vive meglio quando il match si apre. Ha gambe, transizione e giocatori che possono ferire se ricevono campo, ma quando deve difendere sotto pressione il piano si fa più fragile. La squadra può reggere a tratti contro chi palleggia, però se l’avversario alza il ritmo sulle fasce e costringe i terzini ad allargarsi, la struttura si assottiglia. Il punto è semplice: il Sudafrica deve evitare di trasformarsi in una squadra sempre dentro la propria area.",
          "strength": "Ripartenza e dinamismo.",
          "weakness": "Soffre il controllo posizionale e la pressione costante.",
          "betting": "È una sfavorita da prendere con prudenza, soprattutto contro squadre che alzano molto il ritmo."
        },
        {
          "name": "Corea del Sud",
          "flag": "kr",
          "analysis": "La Corea porta un’identità più moderna e aggressiva: può alzare l’intensità, recuperare palla e ribaltare l’azione in pochi secondi. È una squadra che cresce quando il ritmo sale e quando gli esterni possono attaccare spazio. Se la partita diventa fisica e spezzata perde un po’ di qualità nell’ultimo passaggio, ma resta pericolosa perché ha giocatori capaci di inventare dalla seconda linea.",
          "strength": "Transizione, intensità e capacità di alzare il ritmo.",
          "weakness": "Quando la gara si sporca troppo, l’ultimo passaggio può calare.",
          "betting": "È una squadra interessante quando la partita diventa veloce e si apre."
        },
        {
          "name": "Repubblica Ceca",
          "flag": "cz",
          "analysis": "La Czechia è la squadra più dura del girone: struttura, fisicità, disciplina nei duelli e capacità di rendere la gara meno pulita. Può risultare fastidiosa per chi ama imporre il palleggio, ma ha meno continuità offensiva rispetto a Messico e Corea. In termini di matching, è una squadra che prova a toglierti ritmo più che a batterti in velocità pura.",
          "strength": "Duelli aerei e partita sporca.",
          "weakness": "Se deve rincorrere per troppo tempo perde volume offensivo.",
          "betting": "Rende meglio nelle partite bloccate, con pochi spazi e pochi gol."
        }
      ],
      "matches": [
        {
          "title": "Messico vs Sudafrica",
          "analysis": "Il Messico parte con un vantaggio chiaro: casa, controllo del ritmo, più qualità nella costruzione e migliore capacità di tenere il Sudafrica schiacciato. La partita, se si incanala bene, diventa un assedio ragionato: il Messico muove la palla, alza i terzini e cerca di isolare i lati deboli della linea sudafricana. Il Sudafrica può creare qualcosa solo se riesce a ribaltare l’azione rapidamente e a non farsi consumare dal possesso avversario. Il fattore decisivo è la fascia: se il Messico vince l’ampiezza, il Sudafrica viene allungato e fatica a salire. In quel caso il vantaggio non è solo teorico, è un vantaggio da risultato.",
          "lineups": {
            "team1": "PROBABILE FORMAZIONE MESSICO (4-3-3): Rangel; Sanchez, Montes, Vasquez, Gallardo; Lira, Alvarez, Fidalgo; Vega, Jimenez, Quinones. Allenatore: Aguirre.",
            "team2": "PROBABILE FORMAZIONE SUDAFRICA (4-3-2-1): Williams; Mudau, Mbokazi, Sibisi, Modiba; Mokoena, Sithole, Adams; Appollis, Mofokeng; Foster. Allenatore: Broos."
          },
          "comparison": "Jimenez/Giménez come riferimento centrale contro una difesa che può soffrire se resta bassa troppo a lungo; Vega e Quiñones possono attaccare il lato debole e i mezzi spazi. Per il Sudafrica, Foster è la minaccia più immediata se trova campo, mentre Mofokeng può punire un eventuale abbassamento della linea messicana.",
          "weather": "A Città del Messico il caldo e l’altitudine favoriscono chi sa gestire il possesso e il ritmo; il Messico è più pronto ad adattarsi, il Sudafrica può pagare nella seconda parte di gara.",
          "betting": "Messico vincente; Messico over 1.5 gol squadra."
        },
        {
          "title": "Corea del Sud vs Repubblica Ceca",
          "analysis": "Qui si gioca molto sul tipo di partita. La Corea può far male se riesce a tenere alte intensità e tempi di pressione, perché la Czechia soffre quando deve muoversi lateralmente a lungo. Ma se la Czechia riesce a portare la gara sul piano dei contatti, delle palle alte e delle seconde giocate, allora il match si incarta e si allontana dalla qualità pura della Corea. La Corea ha più armi per cambiare velocità, mentre la Czechia ha più strumenti per spegnere la brillantezza altrui. Il dettaglio sarà se i coreani riescono a far girare il blocco avversario e se i cechi perdono la protezione del centro.",
          "lineups": {
            "team1": "PROBABILE FORMAZIONE COREA DEL SUD (4-2-3-1): Hyeon-woo; Moon-hwan, Kim Min-jae, Han-beom, Tae-seok Lee; Hwang In-beom, Lee Jae-sung; Hwang Hee-chan, Lee Kang-in, Son Heung-min; Cho Gue-sung. Allenatore: Hong Myung-bo.",
            "team2": "PROBABILE FORMAZIONE CZECHIA (3-4-2-1): Stanek; Holes, Brabec, Krejci; Coufal, Soucek, Dvorak, Zeleny; Provod, Cerny; Schick. Allenatore: Hasek."
          },
          "comparison": "Son e Lee Kang-in sono i due che possono spaccare il match se la Corea trova spazio tra le linee. Per la Czechia, Schick è the terminale che può far male contro una linea non perfetta e Soucek è il perno nei duelli.",
          "weather": "Se la gara è in una sede calda e umida, la Corea tende ad adattarsi leggermente meglio per intensità e ritmo, mentre la Czechia può soffrire se il match diventa troppo rapido.",
          "betting": "Corea del Sud DNB; Corea del Sud non perde."
        },
        {
          "title": "Messico vs Corea del Sud",
          "analysis": "Questo è il match più delicato per il Messico perché la Corea è molto più brava del Sudafrica a far male quando recupera palla e ha spazio. Però il Messico resta favorito nel controllo complessivo, soprattutto se riesce a non concedere transizioni pulite. La gara si decide sulla capacità di El Tri di tenere il pallone alto senza farsi infilare alle spalle. Qui i giocatori chiave non sono solo i nomi più noti: conta anche chi riesce a mettere ordine nei ritmi. Edson Álvarez può diventare decisivo per spegnere le ripartenze coreane; Son Heung-min, al contrario, è il giocatore che può ribaltare il rapporto di forze in una singola giocata.",
          "lineups": {
            "team1": "PROBABILE FORMAZIONE MESSICO (4-3-3): Rangel; Sanchez, Montes, Vasquez, Gallardo; Lira, Alvarez, Pineda; Alvarado, Jimenez, Quinones. Allenatore: Aguirre.",
            "team2": "PROBABILE FORMAZIONE COREA DEL SUD (4-2-3-1): Hyeon-woo; Moon-hwan, Kim Min-jae, Han-beom, Tae-seok Lee; Hwang In-beom, Lee Jae-sung; Hwang Hee-chan, Lee Kang-in, Son Heung-min; Cho Gue-sung. Allenatore: Hong Myung-bo."
          },
          "comparison": "Jimenez/Giménez devono fare da riferimento e attrarre la linea coreana, mentre Son può tagliare alle spalle se il Messico si allunga. Vega o Quiñones possono essere cruciali per vincere l’1 contro 1 laterale.",
          "weather": "In una sede calda e umida, il Messico ha più familiarità ambientale, mentre la Corea può reggere bene grazie a intensità e organizzazione, ma la seconda parte di gara diventa decisiva.",
          "betting": "Messico non perde; under 3.5."
        },
        {
          "title": "Sudafrica vs Repubblica Ceca",
          "analysis": "Qui la Czechia ha il tipo di partita che le piace di più: contatti, duelli, palla lunga e pressione sui riferimenti centrali. Il Sudafrica ha bisogno di più campo e di più pulizia nelle uscite, altrimenti si ritrova a difendere troppo vicino alla propria area. La sfida si può leggere come uno scontro tra una squadra che vuole sporcare la gara e una che vorrebbe correre in campo aperto. Il vantaggio ceco cresce se la partita non si apre nei primi minuti. Più il match resta chiuso, più il Sudafrica perde fiducia nel proprio piano di transizione.",
          "lineups": {
            "team1": "PROBABILE FORMAZIONE SUDAFRICA (4-3-2-1): Williams; Mudau, Mbokazi, Sibisi, Modiba; Mokoena, Sithole, Adams; Appollis, Mofokeng; Foster. Allenatore: Broos.",
            "team2": "PROBABILE FORMAZIONE CZECHIA (3-4-2-1): Stanek; Holes, Brabec, Krejci; Coufal, Soucek, Dvorak, Zeleny; Provod, Cerny; Schick. Allenatore: Hasek."
          },
          "comparison": "Schick è il riferimento che può punire una difesa costretta a cedere metri, Soucek è essenziale nei duelli e nelle seconde palle. Per il Sudafrica, Foster deve attaccare bene la profondità e Mofokeng deve trovare linee pulite tra le linee.",
          "weather": "La Czechia è più a rischio nelle sedi molto calde e umide perché la sua partita fisica richiede continuità di duelli; il Sudafrica può avere un po’ più di comfort se il ritmo si abbassa e la gara diventa di nervi.",
          "betting": "Czechia o Czechia coperta; under 3.5."
        },
        {
          "title": "Messico vs Repubblica Ceca",
          "analysis": "È la gara più insidiosa per il Messico dopo la Corea, perché la Czechia può toglierti ritmo e portarti in un confronto molto fisico. Ma proprio per questo il Messico deve essere bravo a non cedere al gioco directo: se allarga il campo, muove i cechi e li costringe a difendere lateralmente, può trasformare il match in un vantaggio progressivo. Qui il dettaglio vero è la qualità degli esterni messicani contro la struttura dei quinti e dei centrali cechi. Se i cechi vincono i duelli aerei e trascinano il match verso la seconda palla, il Messico fatica. Se invece il Messico fa girare il pallone con pazienza, il vantaggio tecnico si sente.",
          "lineups": {
            "team1": "PROBABILE FORMAZIONE MESSICO (4-3-3): Rangel; Sanchez, Montes, Vasquez, Gallardo; Lira, Alvarez, Fidalgo; Vega, Jimenez, Quinones. Allenatore: Aguirre.",
            "team2": "PROBABILE FORMAZIONE CZECHIA (3-4-2-1): Stanek; Holes, Brabec, Krejci; Coufal, Soucek, Dvorak, Zeleny; Provod, Cerny; Schick. Allenatore: Hasek."
          },
          "comparison": "Vega e Quiñones possono rompere il lato forte della Czechia; Jimenez/Giménez è importante per tenere impegnati i centrali. La Czechia risponde con Schick e con il suo peso aereo, che può trasformare un match bloccato in una partita sporca favorevole a lei.",
          "weather": "Il caldo premia la squadra che sa gestire la palla e far correre l’avversario; il Messico è più abituato al contesto, la Czechia rischia di faticare di più se la partita resta ad alta intensità.",
          "betting": "Messico vincente; Messico over 1.5 gol squadra."
        },
        {
          "title": "Sudafrica vs Corea del Sud",
          "analysis": "È la partita più aperta per il Sudafrica, perché la Corea porta ritmo e pressione, ma lascia anche possibilità di attaccare in transizione. Il Sudafrica deve leggere bene i tempi: se si abbassa troppo perde il suo game plan; se resta troppo alto rischia di aprire spazi che la Corea può punire. La gara ha più volatilità rispetto a Sudafrica-Czechia. La Corea ha superiorità tecnica e atletica complessiva, però il Sudafrica può diventare scomodo se trova un paio di uscite pulite nei primi minuti e costringe i coreani a non esporsi troppo. Qui il fattore chiave è la qualità delle prime due transizioni dopo recupero.",
          "lineups": {
            "team1": "PROBABILE FORMAZIONE SUDAFRICA (4-3-2-1): Williams; Mudau, Mbokazi, Sibisi, Modiba; Mokoena, Sithole, Adams; Appollis, Mofokeng; Foster. Allenatore: Broos.",
            "team2": "PROBABILE FORMAZIONE COREA DEL SUD (4-2-3-1): Hyeon-woo; Moon-hwan, Kim Min-jae, Han-beom, Tae-seok Lee; Hwang In-beom, Lee Jae-sung; Hwang Hee-chan, Lee Kang-in, Son Heung-min; Cho Gue-sung. Allenatore: Hong Myung-bo."
          },
          "comparison": "Son e Lee Kang-in possono decidere con una giocata, ma il Sudafrica può colpire se Foster attacca bene la profondità e Appollis porta fuori posizione i laterali coreani.",
          "weather": "In condizioni calde e umide la Corea può reggere bene per intensità e struttura, ma il Sudafrica ha il vantaggio di poter abbassare il ritmo e vivere meglio di una squadra che vuole fare pressione continua. Se la sede è molto calda, però, la qualità della Corea resta superiore.",
          "betting": "Corea del Sud vincente; Corea del Sud DNB."
        }
      ]
    },
    {
      "id": "B",
      "name": "Gruppo B",
      "teams": [
        {
          "name": "Canada",
          "flag": "ca",
          "analysis": "Il Canada è una squadra con un’identità molto chiara: ritmo, verticalità e strappi forti sulle corsie. Davies e Buchanan danno profondità, mentre il centrocampo prova a sostenere il possesso senza perdere la possibilità di attaccare in pochi passaggi. Quando il Canada riesce a correre in avanti con tempi giusti, diventa una squadra davvero scomoda perché sa trasformare pochi metri in una situazione pericolosa. Il rischio, però, è che in fasi lunghe di gestione difensiva la squadra si apra troppo.",
          "strength": "Transizione offensiva e corsie laterali.",
          "weakness": "Soffre se deve tenere il blocco basso per lunghi tratti.",
          "betting": "Il Canada rende meglio quando può alzare subito il ritmo e attaccare in verticale."
        },
        {
          "name": "Svizzera",
          "flag": "ch",
          "analysis": "La Svizzera è probabilmente la squadra più completa del gruppo B: struttura, ordine, qualità nei duelli e una base tecnica molto solida. Xhaka e Freuler danno controllo, mentre Embolo e Ndoye portano fisicità e minaccia in profondità. È una squadra che sa adattarsi bene alla partita, non solo a imporla, ed è uno dei motivi per cui appare molto competitiva nel girone. In ottica betting è la classica squadra che raramente concede caos gratuito.",
          "strength": "Equilibrio e gestione dei momenti della partita.",
          "weakness": "A volte può essere meno brillante delle squadre più esplosive.",
          "betting": "Squadra molto solida nelle linee di copertura e nei match controllati."
        },
        {
          "name": "Qatar",
          "flag": "qa",
          "analysis": "Il Qatar cerca compattezza e ordine, con un calcio che vuole evitare di correre dietro alla partita. Se riesce a tenere il ritmo basso e a far valere il blocco centrale, può diventare una squadra fastidiosa. Il problema è quando l’avversario alza intensità e allarga il campo: lì la squadra tende a perdere protezione e rischia di concedere troppo. È una nazionale che richiede contesto favorevole per rendere bene.",
          "strength": "Disciplina tattica.",
          "weakness": "Soffre le squadre fisiche e quelle che attaccano con ampiezza.",
          "betting": "Meglio quando la partita resta bloccata e il ritmo non si alza troppo."
        },
        {
          "name": "Bosnia-Erzegovina",
          "flag": "ba",
          "analysis": "La Bosnia-Erzegovina aggiunge al gruppo B un profilo fisico ma anche tecnico, con attaccanti capaci di reggere il confronto in area e un centrocampo che può mettere ordine. È una squadra che sa stare dentro partite dure senza perdere identità, e proprio per questo va considerata un avversario molto serio per Canada e Qatar. In un gruppo così equilibrato, la sua solidità può valere molto.",
          "strength": "Struttura, fisicità e presenza offensiva.",
          "weakness": "Se la partita si allarga troppo può soffrire la velocità pura.",
          "betting": "Avversario molto scomodo da affrontare nei match a bassa dispersione."
        }
      ],
      "matches": [
        {
          "title": "Canada vs Svizzera",
          "analysis": "Partita molto interessante perché si affrontano due idee diverse: il Canada vuole correre e colpire nello spazio, la Svizzera preferisce controllare, proteggere il centro e scegliere i tempi dell’uscita offensiva. Se il Canada non riesce a strappare, rischia di restare impiccato in una partita di possesso ragionato che favorisce la Svizzera. In mezzo ci sono molti duelli laterali e il lavoro dei mediani sarà decisivo per evitare che una delle due squadre prenda il comando totale.",
          "lineups": {
            "team1": "PROBABILE FORMAZIONE CANADA (4-4-2 / 4-2-3-1): St. Clair; Johnston, Bombito, Cornelius, Davies; Buchanan, Eustaquio, Kone, Ahmed; Larin, David. Allenatore: Marsch.",
            "team2": "PROBABILE FORMAZIONE SVIZZERA (4-3-3): Kobel; Widmer, Elvedi, Akanji, Rodriguez; Freuler, Xhaka, Sow; Ndoye, Embolo, Vargas. Allenatore: Yakin."
          },
          "comparison": "Davies e Buchanan possono mettere in crisi la fascia svizzera se hanno campo; Xhaka e Freuler però possono spegnere il ritmo e far salire la qualità del possesso. Embolo è il giocatore che può fare male se il Canada perde ordine centrale.",
          "weather": "Vancouver tende a essere più gestibile rispetto ai grandi calori del torneo; entrambe le squadre possono reggere bene, ma la Svizzera è leggermente più affidabile nella gestione dei ritmi lunghi.",
          "betting": "Svizzera DNB; under 3.5."
        },
        {
          "title": "Canada vs Qatar",
          "analysis": "Qui il Canada ha la possibilità di imporre ritmo e aggressività, soprattutto se riesce a spingere gli esterni e ad attaccare presto la profondità. Il Qatar può provare a tenere il centro e rallentare il match, ma se va sotto pressione costante rischia di cedere metri in modo progressivo. La partita può diventare molto favorevole al Canada se il primo gol arriva presto.",
          "lineups": {
            "team1": "PROBABILE FORMAZIONE CANADA (4-4-2 / 4-2-3-1): St. Clair; Johnston, Bombito, Cornelius, Davies; Buchanan, Eustaquio, Kone, Ahmed; Larin, David. Allenatore: Marsch.",
            "team2": "PROBABILE FORMAZIONE QATAR (4-2-3-1): Barsham; Miguel, Hatem, Salman, Ahmed; Boudiaf, Alhaydos; Muntari, Afif, Almoez; Ali. Allenatore: Sanchez."
          },
          "comparison": "Davies contro la catena laterale qatarina è un duello che può spostare la partita; al centro, Eustaquio deve impedire al Qatar di respirare. Afif è il nome da attenzionare per le ripartenze e i piazzati.",
          "weather": "A Vancouver il vantaggio ambientale è più neutro che in altre sedi del torneo, quindi la differenza la fanno soprattutto intensità e qualità del Canada.",
          "betting": "Canada vincente; Canada over 1.5 gol squadra."
        }
      ]
    },
    {
      "id": "C",
      "name": "Gruppo C",
      "teams": [
        {
          "name": "Brasile",
          "flag": "br",
          "analysis": "Il Brasile resta la squadra con più talento puro del girone C. Anche quando non è perfetto, ha soluzioni individuali per spaccare la partita: corsa, dribbling, rifinitura e capacità di alzare il livello nel terzo finale. La vera differenza la fanno i suoi interpreti offensivi e il fatto che può attaccare in molti modi diversi. Se il Brasile mette in moto i suoi esterni e la mezzala giusta, diventa molto difficile da fermare.",
          "strength": "Talento offensivo e profondità della rosa.",
          "weakness": "Se perde equilibrio può concedere transizioni.",
          "betting": "Resta una delle squadre più forti da leggere in ottica vittoria e gol squadra."
        },
        {
          "name": "Marocco",
          "flag": "ma",
          "analysis": "Il Marocco è una delle squadre più organizzate e più robuste del torneo. Ha struttura dietro, ampiezza con Hakimi e soluzioni tecniche davanti che possono punire i momenti di disordine altrui. Non è una squadra che vive di casualità: quando il piano funziona, è molto difficile da aprire. Nel girone può essere la principale antagonista del Brasile.",
          "strength": "Equilibrio tra fase difensiva e qualità sulle corsie.",
          "weakness": "Se deve inseguire partite ad alto punteggio, la gestione diventa più complicata.",
          "betting": "Squadra molto interessante nei match di controllo e nelle partite sporche."
        },
        {
          "name": "Haiti",
          "flag": "ht",
          "analysis": "Haiti arriva come squadra meno strutturata del gruppo C e deve provare a vivere di intensità e momenti. Ha bisogno di una partita sporca, aperta o favorevole nelle transizioni per restare dentro il confronto. Se viene schiacciata per lunghi tratti, fatica a uscire e a tenere il pallone. Per questo la lettura va fatta soprattutto sul contesto che le viene imposto.",
          "strength": "Energia e imprevedibilità.",
          "weakness": "Difficoltà nel contenere squadre di livello superiore per 90 minuti.",
          "betting": "Più da outsider che deve vivere di episodi."
        },
        {
          "name": "Scozia",
          "flag": "gb-sct",
          "analysis": "La Scozia è una squadra di ritmo, intensità e coraggio nei duelli. Può essere molto fastidiosa se riesce a mantenere la partita dentro binari aggressivi, ma contro squadre tecnicamente migliori rischia di soffrire quando deve difendere il proprio lato debole. In un girone molto competitivo, la sua capacità di tenere la gara viva sarà decisiva.",
          "strength": "Intensità e aggressività competitiva.",
          "weakness": "Soffre quando la qualità tecnica dell’avversario sale troppo.",
          "betting": "Utile nelle partite dove riesce a sporcare il ritmo e tenere il punteggio basso."
        }
      ],
      "matches": [
        {
          "title": "Brasile vs Marocco",
          "analysis": "È la partita più pesante del gruppo C e anche la più tattica. Il Brasile ha più talento offensivo, ma il Marocco è la squadra che ha più struttura per provarci davvero contro una big. Se il Brasile riesce a trovare uno contro uno negli esterni e a portare il Marocco fuori posizione, può creare tanto; se invece il Marocco controlla bene la profondità e forza il Brasile ad attaccare in modo prevedibile, il match diventa molto più complicato.",
          "lineups": {
            "team1": "PROBABILE FORMAZIONE BRASILE (4-2-3-1): Bento; Danilo, Marquinhos, Léo Pereira, Douglas Santos; Casemiro, Bruno Guimarães; Vinícius Jr, Paquetá, Rodrygo; João Pedro. Allenatore: Ancelotti.",
            "team2": "PROBABILE FORMAZIONE MAROCCO (4-2-3-1): Bounou; Hakimi, Aguerd, Mazraoui, Masina; Amrabat, El Aynaoui; Saibari, Díaz, Ezzalzouli; El Kaabi. Allenatore: Regragui."
          },
          "comparison": "Vinícius Jr e Rodrygo possono rompere qualunque equilibrio, ma Hakimi e la coppia centrale del Marocco sono il vero banco di prova. Il Marocco può rispondere con la qualità di Hakimi e con le ricezioni tra le linee di Brahim Díaz.",
          "weather": "Una sede calda e con alta intensità può aiutare il Marocco a mantenere il match su binari ordinati e più fisici; il Brasile resta però più profondo e più abituato a gestire partite di alto livello.",
          "betting": "Brasile vincente; Brasile over 1.5 gol squadra."
        },
        {
          "title": "Brasile vs Haiti",
          "analysis": "Qui il Brasile deve essere molto concreto, perché un avversario più debole può chiudersi e provare a tenere il punteggio basso. Se il Brasile segna presto, la partita può andare in discesa e diventare una questione di volume offensivo. Il rischio è solo la gestione della pazienza: troppo possesso sterile può tenere in vita l’Haiti più del necessario.",
          "lineups": {
            "team1": "PROBABILE FORMAZIONE BRASILE (4-2-3-1): Bento; Danilo, Marquinhos, Léo Pereira, Douglas Santos; Casemiro, Bruno Guimarães; Vinícius Jr, Paquetá, Rodrygo; João Pedro. Allenatore: Ancelotti.",
            "team2": "PROBABILE FORMAZIONE HAITI (4-4-2): Placide; Arcus, Ade, Metusala, Pierre; Pierre-Richard, Pierrot, Delatour, Fito; Mervil, Beauvoir. Allenatore: Non definito."
          },
          "comparison": "Il divario qualitativo è netto e il Brasile può colpire con tanti uomini diversi. Haiti ha bisogno di tenere la struttura stretta e vivere di episodi, ma se il Brasile alza davvero la pressione diventa difficile reggere.",
          "weather": "Se la sede è molto calda, può rallentare leggermente il ritmo del Brasile ma non gli toglie il vantaggio tecnico e di profondità.",
          "betting": "Brasile vincente; Brasile over 1.5 gol squadra."
        },
        {
          "title": "Brasile vs Scozia",
          "analysis": "La Scozia può essere fastidiosa grazie a intensità e duelli, ma il Brasile ha più qualità nel colpire quando il match si apre. Se la Scozia riesce a mantenere il ritmo alto e a sporcare la costruzione brasiliana, può restare in partita più a lungo del previsto. Però sul lungo periodo il Brasile ha troppi giocatori capaci di decidere con un’azione isolata.",
          "lineups": {
            "team1": "PROBABILE FORMAZIONE BRASILE (4-2-3-1): Bento; Danilo, Marquinhos, Léo Pereira, Douglas Santos; Casemiro, Bruno Guimarães; Vinícius Jr, Paquetá, Rodrygo; João Pedro. Allenatore: Ancelotti.",
            "team2": "PROBABILE FORMAZIONE SCOZIA (3-4-2-1): Gunn; Hendry, Porteous, Tierney; Robertson, McGregor, Gilmour, Hickey; McGinn, Christie; Adams. Allenatore: Clarke."
          },
          "comparison": "Vinícius Jr contro la linea a tre scozzese è un matchup molto sbilanciato se il Brasile trova campo. Per la Scozia, McGinn e Adams sono quelli che possono tenerla viva, ma dovranno fare tantissimo lavoro senza palla.",
          "weather": "Una partita intensa in una sede calda può aiutare la Scozia a sporcare il ritmo per un po’, ma il Brasile resta molto più capace di assorbire e poi accelerare nei momenti chiave.",
          "betting": "Brasile vincente; Brasile over 1.5 gol squadra."
        }
      ]
    },
    {
      "id": "D",
      "name": "Gruppo D",
      "teams": [
        {
          "name": "Stati Uniti",
          "flag": "us",
          "analysis": "Gli Stati Uniti hanno una squadra molto atletica, verticale e ad alta intensità. L’obiettivo è correre, schiacciare gli avversari e usare la fisicità dei propri esterni e mediani per mantenere ritmo e pressione. Quando riescono a tenere la partita su binari intensi, diventano molto difficili da contenere; se invece il match si abbassa di ritmo, perdono parte del loro vantaggio. È una squadra che vive molto di energia e di transizioni.",
          "strength": "Atletismo e pressione alta.",
          "weakness": "Può perdere lucidità contro squadre molto ordinate.",
          "betting": "Squadra forte quando riesce a imporre ritmo e campo aperto."
        },
        {
          "name": "Paraguay",
          "flag": "py",
          "analysis": "Il Paraguay è una squadra molto pragmatica, che punta a chiudere gli spazi e a rendere la partita ruvida. Ha meno brillantezza offensiva rispetto alle squadre più tecniche, ma può risultare molto fastidiosa se riesce a restare compatta. La sua forza è il controllo degli episodi e la capacità di portare il match in una zona poco pulita. Va letto molto in base al ritmo del confronto.",
          "strength": "Organizzazione difensiva e densità centrale.",
          "weakness": "Soffre se è costretto a rincorrere.",
          "betting": "Utile nelle partite bloccate e con punteggio basso."
        },
        {
          "name": "Australia",
          "flag": "au",
          "analysis": "L’Australia è una squadra robusta, con buon lavoro senza palla e capacità di stare dentro i duelli. Non ha il talento più brillante del gruppo, ma spesso compensa con organizzazione e spirito competitivo. Se la partita diventa intensa e fisica può crescere molto; se deve inseguire il palleggio di avversari più tecnici, fatica a creare separazioni. È una nazionale che tende a rendere meglio in gara sporca.",
          "strength": "Duello, intensità e compattezza.",
          "weakness": "Meno qualità nel gioco tra le linee.",
          "betting": "Interessante nelle gare da under e con pochi spazi."
        },
        {
          "name": "Turchia",
          "flag": "tr",
          "analysis": "La Türkiye è la squadra che completa il Gruppo D con un profilo tecnico e molto interessante. Ha talento tra le linee, qualità nella rifinitura e giocatori capaci di cambiare la partita in pochi tocchi. Arda Güler e Kenan Yıldız sono i riferimenti più creativi, mentre Hakan Çalhanoğlu dà ordine e peso nella gestione. Se trova ritmo e fiducia, può diventare una squadra davvero scomoda per USA, Paraguay e Australia.",
          "strength": "Qualità tecnica tra le linee e creatività offensiva.",
          "weakness": "Può soffrire se la partita diventa troppo fisica e frammentata.",
          "betting": "Molto interessante nelle gare in cui riesce a controllare il centro e giocare con ritmo pulito."
        }
      ],
      "matches": [
        {
          "title": "Stati Uniti vs Paraguay",
          "analysis": "Gli Stati Uniti vogliono alzare il ritmo, mentre il Paraguay proverà a spezzare il match e a portarlo in una zona più fisica che tecnica. Se gli USA riescono a gestire bene le seconde palle e a spingere gli esterni, possono creare una pressione costante. Il Paraguay, però, è abbastanza esperto da rendere la partita scomoda se il primo tempo resta equilibrato.",
          "lineups": {
            "team1": "PROBABILE FORMAZIONE STATI UNITI (4-3-3): Turner; Dest, Richards, Ream, Robinson; Adams, McKennie, Musah; Pulisic, Balogun, Weah. Allenatore: Pochettino.",
            "team2": "PROBABILE FORMAZIONE PARAGUAY (4-4-2): Fernández; Cáceres, Gustavo Gómez, Balbuena, Alonso; Almirón, Romero, Villasanti, Sosa; Enciso, Sanabria. Allenatore: Alfaro."
          },
          "comparison": "Pulisic e Weah possono vincere l’ampiezza; Enciso e Almirón sono gli uomini che possono cambiare il volto del Paraguay se trovano spazio tra le linee.",
          "weather": "Se la gara si gioca in una sede calda, gli USA possono beneficiare del ritmo e della profondità atletica, mentre il Paraguay tende a soffrire di più se deve inseguire per 90 minuti.",
          "betting": "Stati Uniti vincente; Stati Uniti over 1.5 gol squadra."
        }
      ]
    },
    {
      "id": "E",
      "name": "Gruppo E",
      "teams": [
        {
          "name": "Germania",
          "flag": "de",
          "analysis": "La Germania porta struttura, tecnica e una qualità superiore nella gestione dei tempi di gara. Ha giocatori che possono comandare il possesso, ma anche accelerare con pochi tocchi quando serve. Il suo vantaggio è la capacità di mantenere ordine senza rinunciare a potenza offensiva. Se entra in ritmo, diventa una delle squadre più scomode del lotto.",
          "strength": "Qualità, gestione e pressione coordinata.",
          "weakness": "Può essere vulnerabile se perde equilibrio tra reparti.",
          "betting": "Squadra molto forte per controllo e produzione offensiva."
        },
        {
          "name": "Curaçao",
          "flag": "cw",
          "analysis": "Curaçao è la squadra più outsider del gruppo E e dovrà vivere di organizzazione, entusiasmo e episodi. La qualità complessiva è inferiore alle big del girone, quindi la gestione del blocco basso e la capacità di non crollare mentalmente saranno decisive. Se riesce a rimanere dentro il punteggio, può sporcare la partita e rendere il match meno lineare. Va però letta come squadra da sorpresa episodica, non da dominio.",
          "strength": "Imprevedibilità e spirito competitivo.",
          "weakness": "Differenza di qualità contro squadre top.",
          "betting": "Più utile come sfavorita in match molto bloccati."
        },
        {
          "name": "Costa d’Avorio",
          "flag": "ci",
          "analysis": "La Costa d’Avorio ha fisicità, presenza e una struttura atletica importante. È una squadra che può fare male nei duelli e che sa reggere bene le partite intense, soprattutto se riesce a portare il confronto sul piano del contatto. L’aspetto decisivo sarà la continuità: se resta compatta, può mettere davvero in difficoltà avversari più tecnici. Nel girone è una squadra che può creare più problemi di quanto sembri.",
          "strength": "Fisicità e duelli.",
          "weakness": "Può mancare di pulizia nell’ultimo passaggio.",
          "betting": "Pericolosa nei match di energia e seconde palle."
        },
        {
          "name": "Ecuador",
          "flag": "ec",
          "analysis": "L’Ecuador è una squadra intensa, moderna e molto pronta a correre in verticale. Ha mezzi atletici importanti e un’identità che le consente di stare alta senza perdere completamente equilibrio. Se la partita si apre, può diventare molto scomoda; se invece deve affrontare blocchi bassi e organizzati, fatica di più a creare. È una squadra che vive bene in transizione e in ritmo alto.",
          "strength": "Intensità e transizioni.",
          "weakness": "Può soffrire contro squadre che controllano il centro.",
          "betting": "Molto interessante quando la gara diventa dinamica e verticale."
        }
      ],
      "matches": [
        {
          "title": "Germania vs Curaçao",
          "analysis": "La Germania ha qui una partita da gestire con grande attenzione alla concretezza. Curaçao proverà a restare bassa e a non concedere spazi, quindi il primo gol diventa il nodo del match. Se la Germania rompe presto il blocco, la gara si apre; se tarda a segnare, Curaçao può tenere in vita qualche tensione.",
          "lineups": {
            "team1": "PROBABILE FORMAZIONE GERMANIA (4-2-3-1): ter Stegen; Kimmich, Tah, Rüdiger, Raum; Kroos, Goretzka; Wirtz, Musiala, Sané; Havertz. Allenatore: Nagelsmann.",
            "team2": "PROBABILE FORMAZIONE CURAÇAO (4-4-2): Room; Martina, Leandrinho, Dos Santos, Marcurius; Felida, Oost, Nascimento, Bacuna; Hooi, dos Santos. Allenatore: da definire."
          },
          "comparison": "Musiala e Wirtz possono disordinare la struttura avversaria; Curaçao ha bisogno di una prova difensiva perfetta e di ripartenze quasi sempre pulite per restare in piedi.",
          "weather": "Il caldo tende a favorire la squadra che gestisce il possesso con qualità; la Germania in questo senso è più attrezzata e può controllare bene i tempi della partita.",
          "betting": "Germania vincente; Germania over 1.5 gol squadra."
        }
      ]
    },
    {
      "id": "F",
      "name": "Gruppo F",
      "teams": [
        {
          "name": "Svezia",
          "flag": "se",
          "analysis": "La Svezia è una squadra che combina struttura, fisicità e una buona capacità di stare dentro le partite con ordine. Ha attaccanti che possono reggere bene il confronto in area e un centrocampo in grado di dare equilibrio e gestione dei tempi. Se riesce a imporre il proprio piano, diventa una squadra molto scomoda da affrontare. Il suo punto forte è la solidità, non la confusione.",
          "strength": "Struttura e presenza offensiva.",
          "weakness": "Può soffrire la velocità pura degli avversari più rapidi.",
          "betting": "Avversario molto scomodo nei match a bassa dispersione."
        },
        {
          "name": "Giappone",
          "flag": "jp",
          "analysis": "Il Giappone porta ritmo, disciplina e una capacità notevole di alzare l’intensità senza perdere ordine. È una squadra molto pulita nel pressing e nelle combinazioni corte, e può rendere difficile la vita a chi vuole costruire da dietro. Se la partita si apre, ha anche abbastanza qualità per colpire; se invece viene costretta a una gara sporca, deve stare molto attenta a non perdere il controllo dei duelli.",
          "strength": "Intensità e organizzazione.",
          "weakness": "Può soffrire in gare molto fisiche e dirette.",
          "betting": "Molto interessante nei match ad alta intensità e ritmo."
        },
        {
          "name": "Tunisia",
          "flag": "tn",
          "analysis": "La Tunisia è una squadra che prova a rendere il confronto stretto, ordinato e molto tattico. Ha buona disciplina difensiva e sa sporcarsi la partita per toglierla agli avversari più tecnici. Il problema è quando è costretta a inseguire: lì emerge con più forza il limite nella creatività offensiva. È una nazionale che spesso dipende molto dal contesto.",
          "strength": "Compattezza e disciplina.",
          "weakness": "Poca continuità offensiva contro squadre forti.",
          "betting": "Utile soprattutto in gare con punteggio basso."
        },
        {
          "name": "Belgio",
          "flag": "be",
          "analysis": "Il Belgio resta una squadra con grande talento individuale e buone soluzioni nella metà campo offensiva. Quando i suoi interpreti trovano connessioni corrette, può attaccare in modo molto pericoloso sia centralmente sia sulle corsie. Il rischio è la gestione dei momenti difensivi, soprattutto se la squadra si allunga troppo. È una delle selezioni più interessanti da leggere in chiave qualità pura.",
          "strength": "Talento e rifinitura.",
          "weakness": "Equilibrio non sempre perfetto.",
          "betting": "Forte quando riesce a mantenere il controllo del ritmo."
        }
      ],
      "matches": [
        {
          "title": "Giappone vs Belgio",
          "analysis": "Questo è un confronto avvincente tra il ritmo collettivo del Giappone e le doti tecniche individuali del Belgio. Il Giappone cercherà di soffocare la costruzione del Belgio con una pressione coordinata, mentre i Diavoli Rossi proveranno a usare la fisicità a centrocampo per servire gli attaccanti negli spazi intermedi. La tenuta della difesa belga contro la mobilità degli esterni giapponesi sarà determinante per l'esito.",
          "lineups": {
            "team1": "PROBABILE FORMAZIONE GIAPPONE (4-2-3-1): Suzuki; Sugawara, Itakura, Machida, Ito; Endo, Morita; Doan, Kubo, Mitoma; Ueda. Allenatore: Moriyasu.",
            "team2": "PROBABILE FORMAZIONE BELGIO (4-3-3): Casteels; Castagne, Faes, Debast, Theate; Onana, Mangala, De Bruyne; Doku, Lukaku, Trossard. Allenatore: Tedesco."
          },
          "comparison": "Mitoma e Doku offrono accelerazioni esplosive sulle fasce; De Bruyne detiene la chiave per disinnescare la pressione del Giappone, mentre Endo dovrà fare schermo.",
          "weather": "In climi umidi, la resistenza e la profondità di ricambi del Giappone possono rivelarsi un fattore importante nella mezz'ora finale.",
          "betting": "Over 2.5; Entrambe le squadre segnano."
        }
      ]
    },
    {
      "id": "G",
      "name": "Gruppo G",
      "teams": [
        {
          "name": "Egitto",
          "flag": "eg",
          "analysis": "L’Egitto è una squadra che può vivere molto della qualità dei suoi uomini offensivi e della capacità di leggere gli episodi. È meno esplosiva di altre big, ma ha esperienza e può essere molto scomoda si trova ordine difensivo e ripartenze ben connesse. Il suo valore cresce quando il match resta equilibrato e non troppo veloce.",
          "strength": "Esperienza e lettura dei momenti.",
          "weakness": "Soffre quando la partita si apre troppo.",
          "betting": "Interessante nei match equilibrati e tattici."
        },
        {
          "name": "Iran",
          "flag": "ir",
          "analysis": "L’Iran è una squadra compatta, disciplinata e con buona capacità di stare dentro partite complesse. Sa difendere con attenzione e può punire le disattenzioni altrui se trova campo per ripartire. La sua tenuta mentale e la struttura difensiva sono i punti principali, ma contro avversari più ricchi di talento deve reggere molti minuti di pressione.",
          "strength": "Ordine e resilienza.",
          "weakness": "Creatività offensiva limitata contro squadre superiori.",
          "betting": "Rende bene nelle gare chiuse e con pochi gol."
        },
        {
          "name": "Nuova Zelanda",
          "flag": "nz",
          "analysis": "La Nuova Zelanda porta fisicità, spirito competitivo e un approccio molto diretto alla partita. Non ha la stessa qualità tecnica delle squadre di fascia alta, ma può rendere scomoda la gara se riesce a vincere i duelli e a tenere la linea corta. Il suo obiettivo è spesso quello di rallentare il più possibile il confronto.",
          "strength": "Fisicità e compattezza.",
          "weakness": "Fatica contro avversari tecnicamente superiori.",
          "betting": "Più utile nelle gare da under e punteggio basso."
        },
        {
          "name": "Italia",
          "flag": "it",
          "analysis": "L'Italia si presenta con una struttura tattica flessibile e un forte focus sulla densità a centrocampo per controllare le transizioni. Cerca scambi rapidi tra le linee e l'ampiezza offerta dai quinti. La solidità del pacchetto arretrato e la rapidità nel recupero palla sono i pilastri del gioco, anche se la concretezza sotto porta rimane il dettaglio da registrare.",
          "strength": "Organizzazione difensiva e possesso flessibile.",
          "weakness": "Può faticare a scardinare difese molto chiuse.",
          "betting": "Favorita in partite dove può addormentare il ritmo e colpire con inserimenti."
        }
      ],
      "matches": [
        {
          "title": "Egitto vs Iran",
          "analysis": "Un match molto tattico e ruvido. Entrambe le squadre preferiscono non rischiare e agire di rimessa. L'Egitto cercherà di innescare la velocità delle sue ali, mentre l'Iran risponderà con un blocco basso molto stretto. Chi fa il primo errore concede l'intera partita.",
          "lineups": {
            "team1": "PROBABILE FORMAZIONE EGITTO (4-3-3): El Shenawy; Hany, Abdelmonem, Hegazi, Hamdi; Elneny, Fathy, Ashour; Salah, Mostafa Mohamed, Trezeguet. Allenatore: Vitoria.",
            "team2": "PROBABILE FORMAZIONE IRAN (4-4-2): Beiranvand; Mohammadi, Kanani, Hosseini, Hajsafi; Gholizadeh, Ezatolahi, Nourollahi, Ghoddos; Taremi, Azmoun. Allenatore: Ghalenoei."
          },
          "comparison": "Taremi e Azmoun formano una coppia fisica insidiosa per i centrali egiziani. Salah rimane l'individualità in grado di creare l'episodio decisivo dal nulla.",
          "weather": "Il clima caldo e secco potrebbe favorire un ritmo complessivamente più compassato, ideale per la gestione iraniana.",
          "betting": "Under 2.5; Doppia chance Egitto/Pareggio."
        }
      ]
    },
    {
      "id": "H",
      "name": "Gruppo H",
      "teams": [
        {
          "name": "Spagna",
          "flag": "es",
          "analysis": "La Spagna è la squadra con più controllo del gruppo H. Ha qualità nel palleggio, ottima occupazione degli spazi e una capacità molto alta di far muovere l’avversario fino a trovare il varco giusto. Quando la partita resta ordinata, la Spagna tende a comandare con pazienza e continuità. Il rischio è solo quello di forzare troppo il possesso senza verticalizzare nel momento corretto.",
          "strength": "Possesso, controllo e pulizia tecnica.",
          "weakness": "Può diventare prevedibile se non trova spazi tra le linee.",
          "betting": "Favorita quando riesce a imporre il ritmo e a tenere il baricentro alto."
        },
        {
          "name": "Capo Verde",
          "flag": "cv",
          "analysis": "Capo Verde è una squadra che può sorprendere se riesce a trasformare il match in una partita di energia e compattezza. Non ha la stessa profondità tecnica della Spagna, ma può diventare fastidiosa quando difende bene il centro e prova a uscire in transizione. Il suo valore cresce se il ritmo si spezza e se l’avversario entra in frustrazione.",
          "strength": "Intensità, spirito competitivo e organizzazione.",
          "weakness": "Soffre se deve difendere troppo a lungo vicino alla propria area.",
          "betting": "Più utile nelle gare chiuse e con punteggi contenuti."
        },
        {
          "name": "Arabia Saudita",
          "flag": "sa",
          "analysis": "L’Arabia Saudita prova a mantenere ordine e disciplina, evitando di allungarsi troppo. Se riesce a tenere il blocco compatto e a non concedere profondità, può restare dentro la partita più a lungo del previsto. Però contro squadre tecniche e ben strutturate rischia di soffrire la qualità negli ultimi metri.",
          "strength": "Disciplina tattica e densità centrale.",
          "weakness": "Fatica quando l’avversario alza il livello nel terzo offensivo.",
          "betting": "Interessante solo se la partita resta molto bloccata."
        },
        {
          "name": "Uruguay",
          "flag": "uy",
          "analysis": "L’Uruguay è la squadra più completa e più intensa del gruppo H. Ha qualità, aggressività e una mentalità che gli permette di restare competitivo anche nelle partite più tese. Sa pressare, sa colpire in verticale e ha giocatori capaci di fare la differenza quando il match si sporca.",
          "strength": "Intensità, transizione e mentalità da grande partita.",
          "weakness": "Se viene trascinato in una gara troppo lenta può perdere brillantezza.",
          "betting": "Molto forte quando può giocare su ritmi alti e attaccare con continuità."
        }
      ],
      "matches": [
        {
          "title": "Spagna vs Capo Verde",
          "analysis": "La Spagna parte nettamente favorita perché può controllare il possesso e schiacciare Capo Verde nella propria metà campo. Capo Verde deve provare a resistere con ordine, ma se il palleggio spagnolo prende ritmo la partita rischia di diventare un assedio. Il primo gol avrebbe un peso enorme perché aprirebbe ancora di più il campo a favore della Spagna.",
          "lineups": {
            "team1": "PROBABILE FORMAZIONE SPAGNA (4-3-3): Unai Simón; Carvajal, Le Normand, Laporte, Cucurella; Rodri, Pedri, Fabián Ruiz; Lamine Yamal, Morata, Nico Williams. Allenatore: De la Fuente.",
            "team2": "PROBABILE FORMAZIONE CAPO VERDE (4-3-3): Vozinha; Stopira, Rocha, Semedo, Diney; Tavares, Andrade, Pina; Mendes, Lopes, Ryan Mendes. Allenatore: Bubista."
          },
          "comparison": "Rodri e Pedri possono dominare il centro, mentre Lamine Yamal e Nico Williams possono aprire il campo in modo continuo. Capo Verde deve sperare in una partita molto chiusa e in qualche ripartenza pulita.",
          "weather": "Una sede calda può rallentare il ritmo, ma la Spagna ha più qualità tecnica per adattarsi.",
          "betting": "Spagna vincente; Spagna over 1.5 gol squadra."
        },
        {
          "title": "Arabia Saudita vs Uruguay",
          "analysis": "L’Uruguay ha più intensità e più qualità nei duelli offensivi, ma l’Arabia Saudita può provare a tenere la partita bassa e stretta. Se il match resta sul piano dell’ordine, può diventare meno semplice di quanto sembri; se invece l’Uruguay riesce ad alzare il ritmo, il vantaggio tecnico e fisico diventa evidente.",
          "lineups": {
            "team1": "PROBABILE FORMAZIONE ARABIA SAUDITA (4-2-3-1): Al-Owais; Abdulhamid, Al-Bulaihi, Tamari, Al-Shahrani; Al-Malki, Al-Hassan; Al-Dawsari, Al-Obud, Asiri; Al-Shehri. Allenatore: Renard.",
            "team2": "PROBABILE FORMAZIONE URUGUAY (4-3-3): Rochet; Nández, Giménez, Ugarte, Olivera; Bentancur, Valverde, De Arrascaeta; Pellistri, Núñez, Darwin Núñez. Allenatore: Bielsa."
          },
          "comparison": "Valverde può spaccare il match con la sua corsa, mentre Darwin Núñez è il riferimento più pericoloso in area. L’Arabia Saudita deve limitare gli spazi tra le linee.",
          "weather": "Caldo e ritmo basso favoriscono leggermente l’Arabia Saudita, ma l’Uruguay ha più risorse per adattarsi alla pressione.",
          "betting": "Uruguay DNB; under 3.5."
        },
        {
          "title": "Spagna vs Arabia Saudita",
          "analysis": "La Spagna dovrebbe controllare la partita con possesso e ampiezza, mentre l’Arabia Saudita proverà a restare compatta e a non concedere profondità. Se la Roja riesce a muovere il blocco avversario con pazienza, il vantaggio tecnico dovrebbe emergere con chiarezza. L’Arabia Saudita ha bisogno di una gara molto disciplinata per restare viva fino alla fine.",
          "lineups": {
            "team1": "PROBABILE FORMAZIONE SPAGNA (4-3-3): Unai Simón; Carvajal, Le Normand, Laporte, Cucurella; Rodri, Pedri, Fabián Ruiz; Lamine Yamal, Morata, Nico Williams. Allenatore: De la Fuente.",
            "team2": "PROBABILE FORMAZIONE ARABIA SAUDITA (4-2-3-1): Al-Owais; Abdulhamid, Al-Bulaihi, Tamari, Al-Shahrani; Al-Malki, Al-Hassan; Al-Dawsari, Al-Obud, Asiri; Al-Shehri. Allenatore: Renard."
          },
          "comparison": "Pedri e Rodri possono monopolizzare il centro, mentre Nico Williams può creare superiorità sulla corsia. L’Arabia Saudita dipende da una prova collettiva perfetta.",
          "weather": "Una partita controllata della Spagna è meno influenzata dal contesto climatico rispetto all’avversario.",
          "betting": "Spagna vincente; Spagna over 1.5 gol squadra."
        },
        {
          "title": "Uruguay vs Capo Verde",
          "analysis": "L’Uruguay è favorito per struttura, fisicità e capacità di alzare il livello nei momenti decisivi. Capo Verde deve difendere con molta compattezza e cercare di spezzare il ritmo, ma se l’Uruguay entra bene nel match può creare pressione costante. Il vantaggio dei sudamericani cresce se riescono a vincere i duelli sulle seconde palle.",
          "lineups": {
            "team1": "PROBABILE FORMAZIONE URUGUAY (4-3-3): Rochet; Nández, Giménez, Ugarte, Olivera; Bentancur, Valverde, De Arrascaeta; Pellistri, Núñez, Darwin Núñez. Allenatore: Bielsa.",
            "team2": "PROBABILE FORMAZIONE CAPO VERDE (4-3-3): Vozinha; Stopira, Rocha, Semedo, Diney; Tavares, Andrade, Pina; Mendes, Lopes, Ryan Mendes. Allenatore: Bubista."
          },
          "comparison": "Valverde e Darwin Núñez sono i più pericolosi nel rompere l’equilibrio. Capo Verde ha bisogno di una partita quasi perfetta senza errori individuali.",
          "weather": "Caldo e partita spezzata aiutano Capo Verde, ma l’Uruguay ha più potenza complessiva.",
          "betting": "Uruguay vincente; under 3.5."
        },
        {
          "title": "Capo Verde vs Arabia Saudita",
          "analysis": "Qui il match è più bilanciato e più tattico. Capo Verde può provare a tenere energia e pressione, mentre l’Arabia Saudita cerca ordine e blocco compatto. La gara può restare bloccata a lungo e dipende molto da chi segna per primo.",
          "lineups": {
            "team1": "PROBABILE FORMAZIONE CAPO VERDE (4-3-3): Vozinha; Stopira, Rocha, Semedo, Diney; Tavares, Andrade, Pina; Mendes, Lopes, Ryan Mendes. Allenatore: Bubista.",
            "team2": "PROBABILE FORMAZIONE ARABIA SAUDITA (4-2-3-1): Al-Owais; Abdulhamid, Al-Bulaihi, Tamari, Al-Shahrani; Al-Malki, Al-Hassan; Al-Dawsari, Al-Obud, Asiri; Al-Shehri. Allenatore: Renard."
          },
          "comparison": "la qualità individuale non è altissima da entrambe le parti, quindi contano molto le seconde palle e l’ordine difensivo.",
          "weather": "caldo e ritmo ridotto favoriscono una gara da pochi gol.",
          "betting": "under 2.5; pareggio o Arabia Saudita coperta."
        },
        {
          "title": "Uruguay vs Spagna",
          "analysis": "È il grande match del gruppo H. La Spagna avrà più possesso e controllo, ma l’Uruguay ha più intensità e una capacità superiore di trasformare la gara in una battaglia ad alta tensione. Se la Roja riesce a tenere il pallone alto e a evitare transizioni pulite, può comandare; se invece l’Uruguay alza il pressing e vince le seconde palle, la partita cambia volto. È una sfida che può decidere il primo posto.",
          "lineups": {
            "team1": "PROBABILE FORMAZIONE URUGUAY (4-3-3): Rochet; Nández, Giménez, Ugarte, Olivera; Bentancur, Valverde, De Arrascaeta; Pellistri, Núñez, Darwin Núñez. Allenatore: Bielsa.",
            "team2": "PROBABILE FORMAZIONE SPAGNA (4-3-3): Unai Simón; Carvajal, Le Normand, Laporte, Cucurella; Rodri, Pedri, Fabián Ruiz; Lamine Yamal, Morata, Nico Williams. Allenatore: De la Fuente."
          },
          "comparison": "Valverde contro Rodri è un duello centrale di enorme peso; Darwin Núñez contro la linea spagnola può essere decisivo nei minuti di rottura.",
          "weather": "se il match resta ad alta intensità, l’Uruguay è avvantaggiato; se si gioca di pazienza, la Spagna cresce.",
          "betting": "under 3.5; Spagna o pareggio."
        }
      ]
    },
    {
      "id": "I",
      "name": "Gruppo I",
      "teams": [
        {
          "name": "Francia",
          "flag": "fr",
          "analysis": "La Francia è la squadra più completa del gruppo I. Ha talento, profondità e capacità di reggere sia partite di controllo sia partite più fisiche. Con la qualità dei suoi interpreti può alzare il livello nel momento che decide lei. La sua grande forza è la varietà di soluzioni offensive.",
          "strength": "Qualità totale e profondità della rosa.",
          "weakness": "Se perde equilibrio può concedere transizioni.",
          "betting": "Favorita nelle gare di controllo e nelle partite da ritmo alto."
        },
        {
          "name": "Senegal",
          "flag": "sn",
          "analysis": "Il Senegal è una squadra molto fisica, intensa e difficile da affrontare quando riesce a rendere la partita sporca. Ha qualità atletica e giocatori capaci di accendersi in verticale. È una squadra che può mettere sotto pressione anche avversari più tecnici se trova ritmo e compattezza.",
          "strength": "Intensità, duelli e transizione.",
          "weakness": "Può perdere fluidità contro squadre molto ordinate.",
          "betting": "Interessante nei match bloccati o combattuti."
        },
        {
          "name": "Iraq",
          "flag": "iq",
          "analysis": "L’Iraq deve vivere di ordine, attenzione e capacità di ridurre il margine d’errore. Ha meno qualità delle prime due favorite del girone, quindi deve restare dentro le partite con una struttura compatta. Se il match si apre troppo, soffre. Se resta basso di punteggio, può diventare fastidioso.",
          "strength": "Disciplina e compattezza.",
          "weakness": "Soffre molto se deve rincorrere.",
          "betting": "Più adatto a gare da under e da equilibrio basso."
        },
        {
          "name": "Norvegia",
          "flag": "no",
          "analysis": "La Norvegia è una squadra molto pericolosa perché unisce fisicità e un attacco di altissimo profilo. Ha capacità di colpire con pochi palloni buoni e può far male in area in diversi modi. È una nazionale che cresce parecchio quando riesce ad alzare il ritmo e ad attaccare con convinzione.",
          "strength": "Potenza offensiva e presenza in area.",
          "weakness": "Può alternare grandi momenti e fasi meno continue.",
          "betting": "Forte nei match dove può attaccare con più uomini."
        }
      ],
      "matches": [
        {
          "title": "Francia vs Senegal",
          "analysis": "La Francia parte favorita, ma il Senegal è probabilmente la squadra che può renderle la vita più dura nel gruppo I. Se il Senegal riesce a tenere intensità e a non concedere campo, la partita si sporca e il vantaggio francese si riduce. La Francia però ha più qualità nelle zone decisive.",
          "lineups": {
            "team1": "PROBABILE FORMAZIONE FRANCIA (4-3-3): Maignan; Koundé, Saliba, Upamecano, Hernandez; Tchouaméni, Camavinga, Rabiot; Dembélé, Mbappé, Thuram. Allenatore: Deschamps.",
            "team2": "PROBABILE FORMAZIONE SENEGAL (4-3-3): Mendy; Sabaly, Koulibaly, Niakhaté, Diatta; Pape Matar Sarr, Gana Gueye, Lamine Camara; Ismaila Sarr, Jackson, Sadio Mané. Allenatore: Cissé."
          },
          "comparison": "Mbappé è la minaccia numero uno; Koulibaly può dare struttura dietro. Il centrocampo francese sembra più completo.",
          "weather": "se la partita viene spezzata, il Senegal cresce.",
          "betting": "Francia vincente; under 3.5."
        }
      ]
    },
    {
      "id": "J",
      "name": "Gruppo J",
      "teams": [
        {
          "name": "Argentina",
          "flag": "ar",
          "analysis": "L’Argentina è la squadra più forte del gruppo J. Unisce talento, esperienza e grande capacità di leggere i momenti delle partite. Ha la mentalità per controllare anche le gare più tese.",
          "strength": "Esperienza e gestione.",
          "weakness": "Se si abbassa troppo può concedere campo.",
          "betting": "Favorita nel girone."
        },
        {
          "name": "Algeria",
          "flag": "dz",
          "analysis": "L’Algeria è una squadra tecnica e combattiva, capace di rendere le gare molto fastidiose se resta ordinata. Può essere pericolosa se il match non si apre troppo presto.",
          "strength": "Tecnica e intensità.",
          "weakness": "Soffre quando deve inseguire.",
          "betting": "Interessante nei match chiusi."
        },
        {
          "name": "Austria",
          "flag": "at",
          "analysis": "L’Austria è molto organizzata, aggressiva e difficile da affrontare nei duelli. Può rendere la vita dura a chi vuole palleggiare con calma.",
          "strength": "Organizzazione e pressione.",
          "weakness": "Meno talento puro delle favorite.",
          "betting": "Utile nei match da under."
        },
        {
          "name": "Giordania",
          "flag": "jo",
          "analysis": "La Giordania deve vivere di ordine e compattezza. Ha bisogno di partite strette e molto disciplinate per restare dentro il girone.",
          "strength": "Compattezza.",
          "weakness": "Soffre quando la partita si apre.",
          "betting": "Indicata per gare molto chiuse."
        }
      ],
      "matches": [
        {
          "title": "Argentina vs Algeria",
          "analysis": "L’Argentina parte avanti, ma l’Algeria può provare a sporcare il match. Se gli spazi restano stretti, la gara può durare più a lungo. Però la qualità argentina è superiore nei momenti chiave.",
          "lineups": {
            "team1": "PROBABILE FORMAZIONE ARGENTINA (4-3-3): Emiliano Martínez; Molina, Romero, Otamendi, Tagliafico; De Paul, Enzo Fernández, Mac Allister; Messi, Lautaro Martínez, Di María. Allenatore: Scaloni.",
            "team2": "PROBABILE FORMAZIONE ALGERIA (4-2-3-1): M’Bolhi; Atal, Bensebaini, Tougai, Mandrea; Zerrouki, Bennacer; Amoura, Bouanani, Mahrez; Bounedjah. Allenatore: Petkovic."
          },
          "comparison": "Messi e Mahrez sono i due simboli tecnici, ma il centrocampo argentino è più completo.",
          "weather": "partita lenta può favorire l’Algeria a tenere il punteggio basso.",
          "betting": "Argentina vincente; under 3.5."
        }
      ]
    },
    {
      "id": "K",
      "name": "Gruppo K",
      "teams": [
        {
          "name": "Portogallo",
          "flag": "pt",
          "analysis": "Il Portogallo è la squadra più forte del gruppo K. Ha talento, profondità e una varietà di soluzioni offensive molto elevata.",
          "strength": "Talento e profondità.",
          "weakness": "Se perde ordine può concedere transizioni.",
          "betting": "Favoritissimo nel girone."
        },
        {
          "name": "DR Congo",
          "flag": "cd",
          "analysis": "La DR Congo è fisica, intensa e scomoda da affrontare quando la partita diventa sporca.",
          "strength": "Fisicità e seconde palle.",
          "weakness": "Soffre le squadre più pulite nella costruzione.",
          "betting": "Utile nei match da under."
        },
        {
          "name": "Uzbekistan",
          "flag": "uz",
          "analysis": "L’Uzbekistan è ordinato e disciplinato, con buona capacità di stare dentro gare controllate.",
          "strength": "Ordine e compattezza.",
          "weakness": "Fatica ad alzare il livello offensivo.",
          "betting": "Interessante nelle gare chiuse."
        },
        {
          "name": "Colombia",
          "flag": "co",
          "analysis": "La Colombia è completa, tecnica e capace di cambiare velocità con grande facilità.",
          "strength": "Qualità e accelerazioni.",
          "weakness": "Può soffrire se perde equilibrio.",
          "betting": "Molto forte nei match aperti."
        }
      ],
      "matches": [
        {
          "title": "Portogallo vs DR Congo",
          "analysis": "Il Portogallo ha più qualità complessiva, ma la DR Congo può rendere il match fisico e complicato.",
          "lineups": {
            "team1": "PROBABILE FORMAZIONE PORTOGALLO (4-3-3): Diogo Costa; Cancelo, Rúben Dias, António Silva, Nuno Mendes; Palhinha, Bruno Fernandes, Vitinha; Bernardo Silva, Cristiano Ronaldo, Rafael Leão. Allenatore: Martínez.",
            "team2": "PROBABILE FORMAZIONE DR CONGO (4-3-3): Mpasi; Kakuta, Mbemba, Inonga, Masuaku; Moutoussamy, Bakambu, Banza; Elia, Cikalleshi, Mayele. Allenatore: da definire."
          },
          "comparison": "Bruno Fernandes e Bernardo Silva possono controllare il ritmo.",
          "weather": "se the match si sporca, la DR Congo può restare più a lungo dentro.",
          "betting": "Portogallo vincente; over 1.5 gol squadra Portogallo."
        }
      ]
    },
    {
      "id": "L",
      "name": "Gruppo L",
      "teams": [
        {
          "name": "Inghilterra",
          "flag": "gb-eng",
          "analysis": "L’Inghilterra è la squadra più forte del gruppo L sul piano complessivo. Ha talento, profondità e qualità in quasi tutte le zone del campo.",
          "strength": "Completezza e qualità.",
          "weakness": "Può rallentare troppo se la partita non si apre.",
          "betting": "Favorita nel girone."
        },
        {
          "name": "Croazia",
          "flag": "hr",
          "analysis": "La Croazia è ordinata, intelligente e molto esperta nella gestione delle partite.",
          "strength": "Lettura tattica ed esperienza.",
          "weakness": "Meno esplosiva delle favorite.",
          "betting": "Forte nei match chiusi."
        },
        {
          "name": "Ghana",
          "flag": "gh",
          "analysis": "Il Ghana porta energia, atletismo e ritmo. Può diventare molto fastidioso se riesce a rendere la partita fisica.",
          "strength": "Intensità e transizione.",
          "weakness": "Se perde equilibrio soffre.",
          "betting": "Interessante nelle gare aperte."
        },
        {
          "name": "Panama",
          "flag": "pa",
          "analysis": "Panama deve giocare corto e con massima disciplina per restare in partita.",
          "strength": "Compattezza e spirito collettivo.",
          "weakness": "Soffre quando deve inseguire.",
          "betting": "Più adatto alle gare da under."
        }
      ],
      "matches": [
        {
          "title": "Inghilterra vs Croazia",
          "analysis": "L’Inghilterra parte favorita, ma la Croazia può renderla molto dura con esperienza e ordine.",
          "lineups": {
            "team1": "PROBABILE FORMAZIONE INGHILTERRA (4-2-3-1): Pickford; Walker, Stones, Guehi, Chilwell; Rice, Bellingham; Saka, Foden, Gordon; Kane. Allenatore: Southgate.",
            "team2": "PROBABILE FORMAZIONE CROAZIA (4-3-3): Livaković; Juranović, Šutalo, Gvardiol, Sosa; Modrić, Brozović, Kovačić; Kramarić, Petković, Perišić. Allenatore: Dalic."
          },
          "comparison": "Bellingham e Kane contro Modrić e Kovačić è il tema centrale.",
          "weather": "partita tattica e molto legata ai dettagli.",
          "betting": "Inghilterra DNB; under 3.5."
        }
      ]
    }
  ]
};
