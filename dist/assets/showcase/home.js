(()=>{
'use strict';
const app={"id":"moorwatch","name":"Moorwatch","frames":["1.webp","2.webp","3.webp","4.webp","5.webp"],"platforms":["iPhone"],"studio":"https://sunimori.com/","appStore":"https://apps.apple.com/app/id6819732403","folder":"/assets/shots/","localized":true,"shots":["de","en","es","fr","it","ja","ko","pt-BR","ru","zh-Hans","zh-Hant"]};
const labels={"en":{"label":"English","short":"EN","language":"Language","skip":"Skip to content","appStore":"Download on the App Store","support":"Support","privacy":"Privacy","sitePrivacy":"Website privacy","top":"Back to top","scroll":"Scroll to explore","play":"Resume animation","pause":"Pause animation","close":"Close","words":{"Overview":"Overview","Features":"Features","Gameplay":"Gameplay","Watch trailer":"Watch trailer","App preview":"App preview","Screenshots":"Screenshots","Try the basics":"Try the basics","Free download":"Free download","Next image":"Next image","Previous image":"Previous image","Sunlight through leaves":"Sunlight through leaves","The surface of the water":"The surface of the water","Fresh green leaves":"Fresh green leaves","Explore":"Explore"}},"zh-Hans":{"label":"简体中文","short":"简中","language":"语言","skip":"跳至正文","appStore":"在 App Store 下载","support":"支持","privacy":"隐私","sitePrivacy":"网站隐私","top":"回到顶部","scroll":"向下滚动探索","play":"继续动画","pause":"暂停动画","close":"关闭","words":{"Overview":"Overview","Features":"Features","Gameplay":"Gameplay","Watch trailer":"Watch trailer","App preview":"App preview","Screenshots":"Screenshots","Try the basics":"Try the basics","Free download":"Free download","Next image":"Next image","Previous image":"Previous image","Sunlight through leaves":"Sunlight through leaves","The surface of the water":"The surface of the water","Fresh green leaves":"Fresh green leaves","Explore":"Explore"}},"zh-Hant":{"label":"繁體中文","short":"繁中","language":"語言","skip":"跳至正文","appStore":"在 App Store 下載","support":"支援","privacy":"隱私","sitePrivacy":"網站隱私權","top":"回到頂端","scroll":"向下捲動探索","play":"繼續動畫","pause":"暫停動畫","close":"關閉","words":{"Overview":"概覽","Features":"學習體驗","Gameplay":"遊戲玩法","Watch trailer":"實機短片","App preview":"介面預覽","Screenshots":"實機畫面","Try the basics":"可試用","Free download":"免費下載","Next image":"下一張","Previous image":"上一張","Sunlight through leaves":"從樹葉間灑下的陽光","The surface of the water":"水面","Fresh green leaves":"初夏的綠葉","Explore":"探索"}},"ja":{"label":"日本語","short":"JA","language":"言語","skip":"本文へ移動","appStore":"App Store でダウンロード","support":"サポート","privacy":"プライバシー","sitePrivacy":"ウェブサイトのプライバシー","top":"ページ上部へ","scroll":"スクロールして探索","play":"アニメーションを再開","pause":"アニメーションを一時停止","close":"閉じる","words":{"Overview":"概要","Features":"特長","Gameplay":"遊び方","Watch trailer":"動画を見る","App preview":"プレビュー","Screenshots":"画面を見る","Try the basics":"お試し","Free download":"無料ダウンロード","Next image":"次の画像","Previous image":"前の画像","Sunlight through leaves":"木の葉の間から差す光","The surface of the water":"水の表面","Fresh green leaves":"新緑の葉","Explore":"体験する"}},"ko":{"label":"한국어","short":"KO","language":"언어","skip":"본문으로 이동","appStore":"App Store에서 다운로드","support":"지원","privacy":"개인정보","sitePrivacy":"웹사이트 개인정보 처리방침","top":"맨 위로","scroll":"스크롤하여 둘러보기","play":"애니메이션 재개","pause":"애니메이션 일시 정지","close":"닫기","words":{"Overview":"개요","Features":"기능","Gameplay":"게임 방법","Watch trailer":"영상 보기","App preview":"앱 미리보기","Screenshots":"스크린샷","Try the basics":"체험하기","Free download":"무료 다운로드","Next image":"다음 이미지","Previous image":"이전 이미지","Sunlight through leaves":"나뭇잎 사이로 비치는 햇살","The surface of the water":"수면","Fresh green leaves":"푸른 잎","Explore":"체험하기"}},"es":{"label":"Español","short":"ES","language":"Idioma","skip":"Ir al contenido","appStore":"Descárgalo en el App Store","support":"Ayuda","privacy":"Privacidad","sitePrivacy":"Privacidad del sitio web","top":"Volver arriba","scroll":"Desplázate para explorar","play":"Reanudar animación","pause":"Pausar animación","close":"Cerrar","words":{"Overview":"Inicio","Features":"Funciones","Gameplay":"Cómo jugar","Watch trailer":"Ver vídeo","App preview":"Vista previa","Screenshots":"Capturas","Try the basics":"Pruébala","Free download":"Descarga gratuita","Next image":"Siguiente imagen","Previous image":"Imagen anterior","Sunlight through leaves":"Luz entre las hojas","The surface of the water":"Superficie del agua","Fresh green leaves":"Hojas verdes","Explore":"Explorar"}},"fr":{"label":"Français","short":"FR","language":"Langue","skip":"Aller au contenu","appStore":"Télécharger dans l’App Store","support":"Assistance","privacy":"Confidentialité","sitePrivacy":"Confidentialité du site","top":"Retour en haut","scroll":"Défilez pour explorer","play":"Reprendre l’animation","pause":"Mettre l’animation en pause","close":"Fermer","words":{"Overview":"Aperçu","Features":"Fonctions","Gameplay":"Comment jouer","Watch trailer":"Voir la vidéo","App preview":"Aperçu","Screenshots":"Captures","Try the basics":"Essai","Free download":"Gratuit","Next image":"Image suivante","Previous image":"Image précédente","Sunlight through leaves":"Soleil entre les feuilles","The surface of the water":"Surface de l’eau","Fresh green leaves":"Feuilles vertes","Explore":"Découvrir"}},"de":{"label":"Deutsch","short":"DE","language":"Sprache","skip":"Zum Inhalt","appStore":"Laden im App Store","support":"Hilfe","privacy":"Datenschutz","sitePrivacy":"Website-Datenschutz","top":"Nach oben","scroll":"Zum Erkunden scrollen","play":"Animation fortsetzen","pause":"Animation anhalten","close":"Schließen","words":{"Overview":"Übersicht","Features":"Funktionen","Gameplay":"Spielweise","Watch trailer":"Trailer ansehen","App preview":"Vorschau","Screenshots":"Screenshots","Try the basics":"Ausprobieren","Free download":"Kostenlos","Next image":"Nächstes Bild","Previous image":"Vorheriges Bild","Sunlight through leaves":"Licht zwischen Blättern","The surface of the water":"Wasseroberfläche","Fresh green leaves":"Frische Blätter","Explore":"Entdecken"}},"pt-BR":{"label":"Português (Brasil)","short":"PT","language":"Idioma","skip":"Ir para o conteúdo","appStore":"Baixar na App Store","support":"Suporte","privacy":"Privacidade","sitePrivacy":"Privacidade do site","top":"Voltar ao topo","scroll":"Role para explorar","play":"Retomar animação","pause":"Pausar animação","close":"Fechar","words":{"Overview":"Início","Features":"Recursos","Gameplay":"Como jogar","Watch trailer":"Ver vídeo","App preview":"Prévia","Screenshots":"Capturas","Try the basics":"Experimente","Free download":"Download grátis","Next image":"Próxima imagem","Previous image":"Imagem anterior","Sunlight through leaves":"Sol entre as folhas","The surface of the water":"Superfície da água","Fresh green leaves":"Folhas verdes","Explore":"Explorar"}},"it":{"label":"Italiano","short":"IT","language":"Lingua","skip":"Vai al contenuto","appStore":"Scarica su App Store","support":"Assistenza","privacy":"Privacy","sitePrivacy":"Privacy del sito","top":"Torna in alto","scroll":"Scorri per esplorare","play":"Riprendi l’animazione","pause":"Metti in pausa l’animazione","close":"Chiudi","words":{"Overview":"Panoramica","Features":"Funzioni","Gameplay":"Come si gioca","Watch trailer":"Guarda il video","App preview":"Anteprima","Screenshots":"Schermate","Try the basics":"Prova","Free download":"Download gratuito","Next image":"Immagine successiva","Previous image":"Immagine precedente","Sunlight through leaves":"Sole tra le foglie","The surface of the water":"Superficie dell’acqua","Fresh green leaves":"Foglie verdi","Explore":"Esplora"}},"ru":{"label":"Русский","short":"RU","language":"Язык","skip":"Перейти к содержимому","appStore":"Загрузите в App Store","support":"Поддержка","privacy":"Конфиденциальность","sitePrivacy":"Конфиденциальность сайта","top":"Наверх","scroll":"Прокрутите вниз","play":"Возобновить анимацию","pause":"Приостановить анимацию","close":"Закрыть","words":{"Overview":"Обзор","Features":"Возможности","Gameplay":"Как играть","Watch trailer":"Смотреть ролик","App preview":"Обзор","Screenshots":"Скриншоты","Try the basics":"Попробовать","Free download":"Бесплатно","Next image":"Следующее фото","Previous image":"Предыдущее фото","Sunlight through leaves":"Свет сквозь листву","The surface of the water":"Поверхность воды","Fresh green leaves":"Свежая листва","Explore":"Открыть"}},"ar":{"label":"العربية","short":"AR","language":"اللغة","skip":"الانتقال إلى المحتوى","appStore":"تنزيل من App Store","support":"الدعم","privacy":"الخصوصية","sitePrivacy":"خصوصية الموقع","top":"العودة إلى الأعلى","scroll":"مرّر للاستكشاف","play":"استئناف الحركة","pause":"إيقاف الحركة مؤقتًا","close":"إغلاق","words":{"Overview":"نظرة عامة","Features":"المزايا","Gameplay":"طريقة اللعب","Watch trailer":"شاهد الفيديو","App preview":"معاينة","Screenshots":"لقطات الشاشة","Try the basics":"جرّب الأساسيات","Free download":"تنزيل مجاني","Next image":"الصورة التالية","Previous image":"الصورة السابقة","Sunlight through leaves":"ضوء الشمس بين الأوراق","The surface of the water":"سطح الماء","Fresh green leaves":"أوراق خضراء","Explore":"استكشف"}}};
const stories={"en":["Roguelike tower defense","One last bell tower. Twelve nights to hold it.\nBuild at dawn and rally your ranks at dusk.","Ring the bell","The blood moon rises over the moor.","Between one bell and the next","Play the first six nights and the Stone Matron for free. One purchase unlocks nights 7–12. No ads or subscriptions.",[["Two banners, one company","Drag the red banner to move your front line. The rear ranks follow the teal one."],["Before the sun sets","Space around the keep is scarce. Will the next slab hold a fire pot or a barricade?"],["Read the forecast","Hold a gate to see which visitors will come through each of the five breaches tonight."],["A moment to think","Time slows as you aim a skill. Find the opening before it slips away."],["A visitor on night six","The Stone Matron arrives. Survive her visit and you are halfway home."]]],"zh-Hans":["守夜 · 策略塔防","荒原上，只剩最后一座钟楼。\n白昼筑防，入夜执旗，守过十二个长夜。","敲响夜钟","钟声响起，血月升上荒原。","从黎明，到下一次钟响","前六夜与首领石肤母巨怪可免费体验。一次购买解锁后六夜，无广告、无订阅。",[["两面令旗，一支队伍","红旗带领前阵，青旗调动后阵。拖动令旗，整队人马便会跟随。"],["在天黑之前","钟楼周围的石板有限。是添一座火罐塔，还是给城门再加一道木栅？"],["风从哪边来","长按城门，看看今晚有谁会从五道缺口走来。"],["让时间慢下来","瞄准技能时，战场会放慢。留一点时间，看清人群中的空隙。"],["第六夜的来客","石肤母巨怪抵达荒原。守过这一夜，才走完一半的路。"]]],"zh-Hant":["肉鴿塔防","築防、調旗、死守鐘樓","探索","肉鴿塔防","肉鴿塔防","前六夜連同石膚母巨怪免費暢玩，想打幾局都可以。一次購買（完整版）解鎖第七至十二夜與長夜之王，可恢復購買。沒有廣告，沒有訂閱，不賣任何改變數值的東西。",[["第五夜：大軍在鐘樓前死守","預報標出五道缺口各會來多少敵人，長按城門還能看清來的是誰。在鐘樓四周的石板上建造火罐塔、木柵壁壘、瞭望台等建築。"],["黎明時在石板上建火罐塔","盾衛、槍衛、輕騎跟著紅色的前陣令旗；弓手、投擲手和醫士跟著青色的後陣令旗。戰鬥中隨時拖動令旗，截住一波敵人，或躲開首領的紅圈。"],["長按城門，看清來的是誰","第六夜，石膚母巨怪登場。完整版中還有鴉群、掘墓者、骨標、濃霧、血月，以及第十二夜的長夜之王。"],["戰鬥放慢，瞄準技能","每過一夜，選一張改變本局的卡牌，或和路過的商人做買賣。五套起手配置、106 張卡牌；無論輸贏，每一局都會解鎖更多。"],["第六夜：石膚母巨怪來襲","在寒冷的荒原上守住鐘樓，撐過十二夜。看清今夜敵人從哪道缺口來，在鐘樓四周築防，再拖動兩面令旗迎擊。"]]],"ja":["ローグライク・タワーディフェンス","築き、旗を振り、鐘楼を守れ","体験する","ローグライク・タワーディフェンス","ローグライク・タワーディフェンス","第一〜六夜は石肌の巨母も含めて何度でも無料。一度の購入（完全版）で第七〜十二夜と長夜の王が解放され、復元もできます。広告もサブスクリプションもなく、数値を変えるものは一切販売しません。",[["第五夜：鐘楼の前で踏みとどまる軍勢","予報は五つの裂け目ごとに来る敵の数を示し、門を長押しすれば正体までわかる。鐘楼を囲む石板に火炎壺塔、木柵、物見塔などを建てよう。"],["夜明けに石板へ火炎壺塔を建てる","盾衛兵・槍兵・軽騎兵は赤い前陣の旗に、弓使い・投擲兵・治療兵は青緑の後陣の旗に従う。戦闘中でも旗をドラッグして敵の波を迎え撃ち、ボスの赤い輪から逃がそう。"],["門を長押しして敵の正体を確認","第六夜には石肌の巨母が現れる。完全版では、カラス、墓掘り、骨の標、霧、血月、そして第十二夜の長夜の王が待つ。"],["戦いがゆっくりになる中でスキルを狙う","夜を越えるたび、ゲームを変えるカードを選ぶか、商人と取引しよう。初期編成は五種、カードは106枚。勝っても負けても、遊ぶほど解放されていく。"],["第六夜：石肌の巨母が襲来","凍える荒野の鐘楼を、十二夜のあいだ守り抜こう。今夜の敵がどの裂け目から来るかを読み、鐘楼のまわりに築き、二本の指揮旗で迎え撃とう。"]]],"ko":["로그라이크 타워 디펜스","짓고, 모으고, 종탑을 지켜라","체험하기","로그라이크 타워 디펜스","로그라이크 타워 디펜스","첫 여섯 밤은 돌가죽 거대 어미를 포함해 몇 번이든 무료입니다. 한 번의 구매(정식판)로 일곱 번째부터 열두 번째 밤과 밤의 왕이 열리며, 복원할 수 있습니다. 광고도 구독도 없고, 수치를 바꾸는 것은 판매하지 않습니다.",[["다섯째 밤: 종탑 앞을 지키는 군대","예보는 다섯 틈마다 몇 명의 적이 오는지 보여 주고, 문을 길게 누르면 누가 오는지 알 수 있습니다. 종탑 둘레의 석판에 화염 항아리 탑, 목책, 망루 등을 지으세요."],["새벽에 석판 위에 화염 항아리 탑 건설","방패병, 창병, 경기병은 붉은 전열 깃발을, 궁수, 투척병, 치유병은 청록색 후열 깃발을 따릅니다. 전투 중에도 깃발을 끌어 적의 물결을 막고 보스의 붉은 원을 피하세요."],["문을 길게 눌러 오는 적 확인","여섯째 밤에는 돌가죽 거대 어미가 찾아옵니다. 정식판에서는 까마귀, 무덤 파는 자, 뼈 토템, 안개, 붉은 달, 그리고 열두 번째 밤의 밤의 왕이 기다립니다."],["느려진 전투 속에서 기술 조준","밤이 지나면 게임을 바꾸는 카드를 고르거나 상인과 거래하세요. 시작 편성 다섯 가지와 카드 106장. 이기든 지든 할수록 더 많이 열립니다."],["여섯째 밤: 돌가죽 거대 어미의 습격","얼어붙은 황야의 종탑을 열두 밤 동안 지켜 내세요. 오늘 밤 적이 어느 틈으로 올지 읽고, 종탑 둘레에 건물을 짓고, 두 지휘 깃발로 맞서세요."]]],"es":["Defensa de torres roguelike","Construye, reúne y resiste","Explorar","Defensa de torres roguelike","Defensa de torres roguelike","Las noches 1–6, con la Matriarca de piedra, se juegan gratis tantas veces como quieras. Una compra, el juego completo, desbloquea las noches 7–12 y el Rey Nocturno, y se puede restaurar. Sin anuncios ni suscripciones; no se vende nada que cambie una cifra.",[["Noche 5: el ejército resiste","El pronóstico indica cuántos enemigos entrarán por cada una de las cinco brechas; mantén pulsada una puerta para ver quiénes. Construye torres ígneas, empalizadas, una atalaya y más en las losas."],["Construye una torre ígnea al alba","Escuderos, piqueros y jinetes siguen la vanguardia roja; arqueros, lanzadores y sanadores, la retaguardia turquesa. Arrastra cualquiera en plena lucha para frenar una oleada o esquivar a un jefe."],["Pulsa una puerta para ver quién viene","La Matriarca de piedra llega la sexta noche. En el juego completo: cuervos, sepultureros, tótems óseos, niebla, una luna de sangre y el Rey Nocturno en la duodécima."],["Apunta una habilidad a cámara lenta","Tras cada noche, elige una carta que cambie la partida o comercia con un mercader. Cinco configuraciones iniciales y 106 cartas; cada partida desbloquea más."],["Noche 6: llega la Matriarca de piedra","Defiende el campanario de un páramo helado durante doce noches. Mira por qué brecha llegará la noche, construye junto al campanario y arrastra dos estandartes para frenarla."]]],"fr":["Tower defense roguelike","Bâtissez, ralliez, tenez bon","Découvrir","Tower defense roguelike","Tower defense roguelike","Les nuits 1 à 6, Matrone de pierre comprise, sont gratuites, autant de fois que vous le souhaitez. Un achat, la version complète, débloque les nuits 7 à 12 et le Roi de la nuit, et peut être restauré. Ni publicité ni abonnement ; rien de ce qui change un chiffre n’est vendu.",[["Nuit 5 : l’armée tient devant le beffroi","La prévision indique combien d’ennemis passent par chacune des cinq brèches ; un appui long sur une porte montre qui. Bâtissez pots de feu, palissades, tour de guet et plus sur les dalles."],["Placez un pot de feu à l’aube","Gardes-boucliers, piquiers et cavaliers suivent l’avant-garde rouge ; archers, lanceurs et soigneurs, l’arrière-garde turquoise. Faites glisser une bannière en plein combat pour arrêter une vague ou fuir un boss."],["Appui long sur une porte : qui arrive","La Matrone de pierre arrive la sixième nuit. Dans la version complète : corneilles, fossoyeurs, totems d’os, brouillard, lune de sang et le Roi de la nuit la douzième nuit."],["Visez une compétence au ralenti","Après une nuit, choisissez une carte qui change la partie ou commercez avec un marchand. Cinq compositions de départ et 106 cartes ; chaque partie en débloque davantage."],["Nuit 6 : la Matrone de pierre arrive","Défendez le beffroi d’une lande glacée pendant douze nuits. Repérez la brèche par où viendra la nuit, bâtissez autour du beffroi et déplacez deux bannières pour l’arrêter."]]],"de":["Roguelike-Tower-Defense","Bauen, führen, Turm halten","Entdecken","Roguelike-Tower-Defense","Roguelike-Tower-Defense","Die Nächte 1–6 samt Steinmatrone spielst du kostenlos, so oft du möchtest. Ein Kauf, die Vollversion, schaltet die Nächte 7–12 und den Nachtkönig frei und lässt sich wiederherstellen. Keine Werbung, keine Abos, und nichts, was einen Wert verändert, ist käuflich.",[["Nacht 5: Die Armee hält über dem Turm","Die Vorhersage zeigt, wie viele Feinde durch jede der fünf Breschen kommen; ein langer Druck auf ein Tor zeigt genau, wer. Baue Feuertöpfe, Palisaden, einen Wachturm und mehr auf den Steinplatten."],["Im Morgengrauen einen Feuertopf bauen","Schildwachen, Pikeniere und Reiter folgen der roten Vorhut, Bogenschützen, Werfer und Heiler der blaugrünen Nachhut. Zieh ein Banner mitten im Kampf, um eine Welle abzufangen oder einem Boss auszuweichen."],["Langer Druck aufs Tor zeigt, wer kommt","Die Steinmatrone kommt in der sechsten Nacht. In der Vollversion: Krähen, Totengräber, Knochentotems, Nebel, ein Blutmond und der Nachtkönig in der zwölften Nacht."],["Fertigkeit zielen, der Kampf verlangsamt","Wähle nach einer Nacht eine Karte, die den Lauf verändert, oder handle mit einem Händler. Fünf Startaufstellungen und 106 Karten; jeder Lauf schaltet weitere frei."],["Nacht 6: Die Steinmatrone greift an","Halte den Glockenturm im kalten Moor zwölf Nächte lang. Sieh, durch welche Bresche die Nacht kommt, baue rund um den Turm und zieh zwei Banner ihr entgegen."]]],"pt-BR":["Defesa de torres roguelike","Construa, reúna e resista","Explorar","Defesa de torres roguelike","Defesa de torres roguelike","As noites 1–6, com a Matriarca de pedra, são grátis quantas vezes quiser. Uma compra, o jogo completo, libera as noites 7–12 e o Rei da Noite, e pode ser restaurada. Sem anúncios nem assinaturas; nada que mude um número é vendido.",[["Noite 5: o exército resiste","A previsão mostra quantos inimigos virão por cada uma das cinco brechas; um toque longo em um portão mostra quem. Construa torres de fogo, paliçadas, uma torre de vigia e mais nas lajes."],["Construa uma torre de fogo ao amanhecer","Escudeiros, piqueiros e cavaleiros seguem a vanguarda vermelha; arqueiros, arremessadores e curandeiros, a retaguarda turquesa. Arraste qualquer um no meio da luta para conter uma onda ou fugir de um chefe."],["Toque longo no portão: quem vem aí","A Matriarca de pedra chega na sexta noite. No jogo completo: corvos, coveiros, totens de ossos, névoa, uma lua de sangue e o Rei da Noite na décima segunda noite."],["Mire uma habilidade em câmera lenta","Depois de uma noite, escolha uma carta que muda a partida ou negocie com um mercador. Cinco formações iniciais e 106 cartas; cada partida libera mais."],["Noite 6: chega a Matriarca de pedra","Defenda a torre do sino de uma charneca gelada por doze noites. Veja por qual brecha a noite virá, construa ao redor da torre e arraste dois estandartes para enfrentá-la."]]],"it":["Tower defense roguelike","Costruisci, raduna, resisti","Esplora","Tower defense roguelike","Tower defense roguelike","Le notti 1–6, Matriarca di pietra compresa, sono gratis quante volte vuoi. Un acquisto, la versione completa, sblocca le notti 7–12 e il Re della Notte, e si può ripristinare. Niente pubblicità né abbonamenti; non si vende nulla che cambi un numero.",[["Notte 5: l’esercito resiste","La previsione mostra quanti nemici arrivano da ognuna delle cinque brecce; una pressione prolungata su una porta mostra chi. Costruisci torri incendiarie, palizzate, una torre di guardia e altro sulle lastre."],["All’alba costruisci una torre incendiaria","Scudieri, picchieri e cavalieri seguono l’avanguardia rossa; arcieri, lanciatori e guaritori la retroguardia turchese. Trascina uno stendardo in piena battaglia per fermare un’ondata o sfuggire a un boss."],["Tieni premuta una porta: chi arriva","La Matriarca di pietra arriva la sesta notte. Nella versione completa: cornacchie, becchini, totem d’ossa, nebbia, una luna di sangue e il Re della Notte nella dodicesima."],["Mira un’abilità al rallentatore","Dopo una notte, scegli una carta che cambia la partita o commercia con un mercante. Cinque schieramenti iniziali e 106 carte; ogni partita ne sblocca altre."],["Notte 6: arriva la Matriarca di pietra","Difendi la torre campanaria di una brughiera gelida per dodici notti. Scopri da quale breccia arriverà la notte, costruisci attorno alla torre e trascina due stendardi per fermarla."]]],"ru":["Рогалик в жанре защиты башни","Стройте, ведите, держитесь","Открыть","Рогалик в жанре защиты башни","Рогалик в жанре защиты башни","Ночи 1–6 вместе с Каменной праматерью можно играть бесплатно сколько угодно. Одна покупка, полная версия, открывает ночи 7–12 и Короля ночи и может быть восстановлена. Без рекламы и подписок; ничего, что меняет цифры, не продаётся.",[["Ночь 5: войско держится у колокольни","Прогноз показывает, сколько врагов пройдёт через каждую из пяти брешей, а долгое нажатие на ворота — кто именно. Стройте огненные горшки, частоколы, дозорную башню и другое на каменных плитах."],["На рассвете ставим огненный горшок","Щитоносцы, пикинёры и всадники идут за красным авангардом; лучники, метатели и лекари — за бирюзовым арьергардом. Перетаскивайте знамя прямо в бою, чтобы встретить волну или уйти от удара босса."],["Долгое нажатие на ворота: кто идёт","Каменная праматерь приходит на шестую ночь. В полной версии: вороны, могильщики, костяные тотемы, туман, кровавая луна и Король ночи на двенадцатую ночь."],["Прицел умения в замедленном бою","После ночи выберите карту, которая меняет игру, или поторгуйте с торговцем. Пять стартовых составов и 106 карт; каждая игра открывает новые."],["Ночь 6: приходит Каменная праматерь","Удержите колокольню на холодной пустоши двенадцать ночей. Узнайте, через какую брешь придёт ночь, стройте у колокольни и ведите два знамени ей навстречу."]]],"ar":["دفاع عن الأبراج بأسلوب روغلايك","ابنِ، واحشد جنودك، واصمد في القلعة","استكشف","دفاع عن الأبراج بأسلوب الروغلايك","دفاع عن الأبراج بأسلوب الروغلايك","الليالي من 1 إلى 6، ومعها «الأم الحجرية»، مجانية ويمكنك لعبها كلما شئت. وعملية شراء واحدة، هي اللعبة الكاملة، تفتح الليالي من 7 إلى 12 و«ملك الليل»، ويمكن استعادتها. لا إعلانات ولا اشتراكات، ولا نبيع أي شيء يغيّر الأرقام في اللعبة.",[["الليلة الخامسة: الجيش يصمد فوق القلعة","تكشف التوقعات عدد الأعداء القادمين عبر كل ثغرة من الثغرات الخمس، ويُظهر الضغط المطوّل على أي بوابة من هم بالضبط. شيّد قدور النار والمتاريس الخشبية وبرج المراقبة وغيرها على الألواح الحجرية حول القلعة."],["ضع قدر نار على لوح حجري عند الفجر","يتبع حملة الدروع وحملة الرماح والفرسان راية الطليعة الحمراء، ويتبع الرماة والقاذفون والمعالجون راية المؤخرة الفيروزية. اسحب أيًّا منهما في خضم القتال لملاقاة موجة من الأعداء أو للخروج من دائرة الزعيم الحمراء."],["اضغط مطولًا على بوابة لترى من القادم","تأتي «الأم الحجرية» في الليلة السادسة. وفي اللعبة الكاملة: غربان وحفّارو قبور وطواطم عظمية وضباب وقمر دموي، ثم «ملك الليل» في الليلة الثانية عشرة."],["صوّب مهارة بينما تتباطأ المعركة","بعد كل ليلة، اختر بطاقة تغيّر مجرى الجولة أو تبادل البضائع مع تاجر عابر. خمس مجموعات بداية و106 بطاقات، وكل جولة، سواء فزت بها أم خسرت، تفتح المزيد."],["الليلة السادسة: وصول «الأم الحجرية»","اصمد في قلعة الجرس على أرض مقفرة باردة طوال اثنتي عشرة ليلة. اعرف من أي ثغرة سيهجم الليل، وابنِ على الألواح الحجرية حول القلعة، ثم اسحب رايتيك للتصدي له."]]]};
const sprite="<svg class=\"symbols\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n<symbol id=\"logo-lockup\" viewBox=\"0 1 247.5 40.5\"><g shape-rendering=\"geometricPrecision\"><path fill=\"currentColor\" fill-rule=\"evenodd\" stroke=\"none\" d=\"M18 20.5H0A18 18 0 0 1 18 2.5Z M19.5 22H37.5A18 18 0 0 1 19.5 40Z M0 31.75H18V40H0Z\"/><path class=\"sun-ink\" fill=\"#FFB938\" fill-rule=\"evenodd\" stroke=\"none\" d=\"M19.5 2.5H37.5V10.75H19.5Z\"/><g transform=\"translate(48 0)\"><path fill=\"currentColor\" fill-rule=\"evenodd\" stroke=\"none\" d=\"M16.7 16.15C14.88 14.78 12.35 14.04 9.38 14.04C4.1 14.04 0.33 16.98 0.33 21.55C0.33 25.89 3.19 28.1 8.62 29.59C12.19 30.57 13.09 31.46 13.09 32.95C13.09 34.63 11.55 35.67 9.14 35.67C7.5 35.67 6.03 35.08 4.8 34L1.9 38.35C3.72 39.72 6.25 40.46 9.22 40.46C14.5 40.46 18.27 37.52 18.27 32.95C18.27 28.61 15.41 26.4 9.98 24.91C6.41 23.93 5.51 23.04 5.51 21.55C5.51 19.87 7.05 18.83 9.46 18.83C11.1 18.83 12.57 19.42 13.8 20.5L16.7 16.15ZM24 14.5H29.2V29.55C29.2 33.28 31.23 35.56 34.63 35.56C38.34 35.56 40.8 32.83 40.8 28.96V14.5H46V40H40.95V37.02C39.27 39.2 36.7 40.46 33.52 40.46C27.7 40.46 24 36.58 24 30.12ZM52.5 40V14.5H57.55V17.48C59.23 15.3 61.8 14.04 64.98 14.04C70.8 14.04 74.5 17.92 74.5 24.38V40H69.3V24.95C69.3 21.22 67.27 18.94 63.87 18.94C60.16 18.94 57.7 21.67 57.7 25.54V40ZM81 14.5H86.2V40H81ZM93 40V14.5H98.2V15.47C99.57 14.73 101 14.4 102.6 14.4C105.48 14.4 107.93 15.54 109.6 17.43C111.27 15.54 113.72 14.4 116.6 14.4C121.9 14.4 126.2 18.7 126.2 24V40H121V24C121 21.57 119.03 19.6 116.6 19.6C114.17 19.6 112.2 21.57 112.2 24V40H107V24C107 21.57 105.03 19.6 102.6 19.6C100.17 19.6 98.2 21.57 98.2 24V40ZM163.5 40V14.5H168.7V15.75C170.37 14.68 172.39 14.1 174.5 14.1H176.4V19.3H174.5C171.3 19.3 168.7 21.9 168.7 25.1V40Z\"/><circle cx=\"144.8\" cy=\"27.25\" r=\"11.85\" stroke=\"currentColor\" stroke-width=\"2.8\" fill=\"none\"/><g transform=\"translate(144.8 27.25)\"><path fill=\"currentColor\" fill-rule=\"evenodd\" stroke=\"none\" d=\"M-11.43 -2.91C-10.9 -6.91 -7.7 -10.24 -3.63 -11.08L-2.12 -8.88L-4.59 -6.23L-4.23 -4.44L-6.88 -3.11L-7.79 -1.07L-5.77 0.83L-4.18 0.48L-1.62 3.31L-2.35 5.78L-4.19 6.97L-4.07 8.76Q-6.49 8.35 -6.17 5.16L-8.04 3.12L-7.79 1.6L-10.19 -0.39ZM3.98 -10.87Q9.64 -9.13 11.49 -3.29L11.69 0.98L8.72 0.38L7.82 2.99L6.47 4.17L5.94 6.41L3.65 8.49L2.56 7.12L2.42 3.09L0.13 1.65L-0.61 -0.8L0.9 -3.76L4 -3.65L5.58 -2.6L7.02 -3.65L5.39 -4.85L2.27 -5.04L1.57 -6.41L4.64 -8.48Z\"/></g><circle cx=\"83.6\" cy=\"6.25\" r=\"3.75\" stroke=\"none\" class=\"sun-ink\" fill=\"#FFB938\"/><path fill=\"currentColor\" fill-rule=\"evenodd\" stroke=\"none\" d=\"M185.3 40V23.6H190.5V40Z\"/><path class=\"sun-ink\" fill=\"#FFB938\" fill-rule=\"evenodd\" stroke=\"none\" d=\"M187.9 1.55L194.62 11.5H191.15L197.96 20.9H177.84L184.65 11.5H181.18Z\"/></g></g></symbol>\n<symbol id=\"logo-mark\" viewBox=\"8 8 48 48\"><path stroke=\"none\" fill=\"currentColor\" d=\"M31 31H8A23 23 0 0 1 31 8Z\"/><path stroke=\"none\" class=\"sun-ink\" fill=\"#FFB938\" d=\"M33 8H56V18.6H33Z\"/><path stroke=\"none\" fill=\"currentColor\" d=\"M33 33H56A23 23 0 0 1 33 56Z\"/><path stroke=\"none\" fill=\"currentColor\" d=\"M8 45.4H31V56H8Z\"/></symbol>\n\n  <symbol id=\"apple\" viewBox=\"0 0 24 24\"><path fill=\"currentColor\" stroke=\"none\" d=\"M17.4 12.8c0-2.1 1.7-3.5 2.5-4-1.4-2-3.5-2.4-4.2-2.4-1.8-.2-3.3 1-4.2 1-.8 0-2.2-.9-3.6-.9-2.4 0-4.7 1.6-5.5 4-1.6 4.8 2 12 4.8 12 1.3 0 2.1-1 4.1-1 2 0 2.6 1 4.2 1 2.4 0 4.4-4 5-5.5-1.4-.6-3.1-2-3.1-4.2ZM15.9 1c-2.4.2-4.8 2.7-4.5 5.1 2.6.2 4.8-2.3 4.5-5.1Z\"/></symbol>\n<symbol id=\"arrow\" viewBox=\"0 0 24 24\"><path d=\"M3 12h18m-7-7 7 7-7 7\"/></symbol>\n<symbol id=\"down\" viewBox=\"0 0 24 24\"><path d=\"M12 3v18m-7-7 7 7 7-7\"/></symbol>\n<symbol id=\"out\" viewBox=\"0 0 24 24\"><path d=\"M5 19 19 5M5 5h14v14\"/></symbol>\n<symbol id=\"close\" viewBox=\"0 0 24 24\"><path d=\"m5 5 14 14M5 19 19 5\"/></symbol>\n<symbol id=\"globe\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><ellipse cx=\"12\" cy=\"12\" rx=\"4.5\" ry=\"10\"/><path d=\"M2 12h20\"/></symbol>\n<symbol id=\"pause\" viewBox=\"0 0 24 24\"><path stroke-width=\"3.5\" d=\"M8 6v12M16 6v12\"/></symbol>\n<symbol id=\"play\" viewBox=\"0 0 24 24\"><path d=\"M7 4.5 19.5 12 7 19.5Z\" fill=\"currentColor\"/></symbol>\n<symbol id=\"grid\" viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.4\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.4\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.4\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.4\"/></symbol>\n<symbol id=\"media\" viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"3\"/><path d=\"m3 16 5.6-5.5 5.6 5.5 3-3 3.8 3.5\"/><circle cx=\"15.5\" cy=\"9\" r=\"1\"/></symbol>\n<symbol id=\"expand\" viewBox=\"0 0 24 24\"><path d=\"M9 4H4v5M4 15v5h5m6 0h5v-5m0-6V4h-5\"/></symbol>\n<symbol id=\"spark\" viewBox=\"0 0 24 24\"><path d=\"M10 4Q10.5 12 18 13Q11 14 10 22Q9 14 2 13Q9 12 10 4Z\" fill=\"currentColor\"/><path d=\"M19 2v6m-3-3h6\"/></symbol>\n</svg>";
const $=s=>document.querySelector(s);
const codes=Object.keys(labels);
const key=(app.id==='countdrop'?'sunimori':app.id)+'.language';
const normalize=value=>{
  const v=value?.toLowerCase().replace('_','-')||'';
  if(v.startsWith('zh'))return /hant|tw|hk|mo/.test(v)?'zh-Hant':'zh-Hans';
  if(v.startsWith('pt'))return 'pt-BR';
  return codes.find(k=>k===v.split('-')[0]);
};
const url=new URL(location.href);
let saved;
if(!app.localized)try{saved=localStorage.getItem(key)}catch{}
const locale=app.localized?document.documentElement.lang:normalize(url.searchParams.get('lang'))||normalize(saved)||'en';
const ui=labels[locale],copy=stories[locale];
const tr=(zh,en)=>locale==='zh-Hans'?zh:ui.words[en]||en;
const rootURL=()=>app.studio+'?lang='+locale;
const route=code=>code==='en'?'/':'/'+code+'/';
const other=path=>app.localized?route(locale)+path:'/'+path+'?lang='+locale;
const shotLink=i=>app.folder+(app.localized?(app.shots.includes(locale)?locale:'en')+'/':'')+app.frames[i];
const brand=()=>`<a class="brand" aria-label="Sunimori" href="${rootURL()}">${icon('logo-lockup')}</a>`;
const page=document.createElement('main'),dialog=document.createElement('dialog');
page.id='main';dialog.id='dialog';
let chapter=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,mode='',cycle=0,timer,turn;
function languageMenu(){
  return `<div class="picker" dir="ltr"><button class="lang" aria-label="${ui.language}" aria-expanded="false" aria-controls="locales">${icon('globe')}${ui.short} ▾</button>
  <div id="locales" hidden>${codes.map(code=>`<a lang="${code}" dir="auto" href="${app.localized?route(code):'?lang='+code}" aria-current="${code===locale}">${labels[code].label}</a>`).join('')}</div></div>`;
}
function bindMenu(){
  const trigger=$('.lang'),menu=$('#locales'),links=[...menu.children];
  function open(show,focus=false){
    menu.hidden=!show;trigger.setAttribute('aria-expanded',show);
    if(focus)(show?links[codes.indexOf(locale)]:trigger).focus();
  }
  trigger.onclick=()=>open(menu.hidden,true);
  document.addEventListener('click',e=>{if(!e.target.closest('.picker'))open(false)});
  document.addEventListener('focusin',e=>{if(!e.target.closest('.picker'))open(false)});
  menu.onkeydown=e=>{
    if(e.key==='Escape')return open(false,true);
    const index=links.indexOf(e.target);
    const target={ArrowDown:index+1,ArrowUp:index-1,ArrowLeft:index-6,ArrowRight:index+6,Home:0,End:11}[e.key];
    if(target!==undefined){e.preventDefault();links[(target+12)%12].focus()}
  };
  if(!app.localized)for(const item of links)item.onclick=()=>{try{localStorage.setItem(key,item.lang)}catch{}};
}

const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const icon=(name,cls='')=>`<svg class="${cls}" aria-hidden="true"><use href="#${name}"/></svg>`;
const num=n=>String(n).padStart(2,'0');
function link(href,content,cls=''){return `<a class="${cls}" target="_blank" rel="noopener" href="${href}">${content}</a>`}
function button(act,content,label,cls=''){
  return `<button type="button" data-act="${act}" class="${cls}" aria-label="${label}" title="${label}">${content}</button>`
}
function store(){
  return link(app.appStore,icon('apple')+'<span>'+ui.appStore+'</span>','download')
}
function scene(id){
  const lumi= `<div class="garden">
     <img class="egg" src="/assets/egg.webp" alt="">
     <img class="friend" src="/assets/pet-xingpao.webp" alt="">
     <img class="pet" src="/assets/pet-bobo.webp" alt="">
     <img class="berry one" src="/assets/tile-0.webp" alt="">
     <img class="berry two" src="/assets/tile-0.webp" alt="">
    </div>`;
  const gold=`<svg class="seams" viewBox="0 0 768 432" preserveAspectRatio="none"><g>
    <path pathLength="1" d="M455 153l6 17 2 12 12 20 13 19 10 9 3 8-1 15-3 5 1 8-7 8 4 15 6 6"/>
    <path pathLength="1" d="M501 237l13-8 3 2 11-4 7-5 9 3 14-11 8-2 6-7 10-3 7 2 6-10 12-1 5-3 11 2 16-14 8-18"/>
  </g></svg>`;
  return `<div class="scene">
    <div class="painting" aria-hidden="true"><img class="cover" src="/assets/showcase/cover.webp" fetchpriority="high" alt="">
      ${id==='lumipom'?lumi:id==='kintsugi'?gold:''}
      <div class="glow"></div><div class="wave"></div>
    </div><div class="shading"></div><canvas aria-hidden="true"></canvas>
    ${id==='kotobaia'?'<button data-act="effect" class="word"></button>':''}
    <div class="action">
      ${button('effect','<i></i><span>'+copy[2]+'</span>',copy[2],'trigger')}
      <div class="response" aria-live="polite"></div>
    </div>
  </div>`;
}
function render(id){

  const language=id==='kotobaia',movie=id==='countdrop';
  const inside=language?tr('学习体验','Features'):tr('游戏玩法','Gameplay');
  const title=tr('实机画面','Screenshots');
  const header=`<header class="wrap">
    ${brand()}
    <nav class="links">
      <a href="#intro" class="here">${tr('概览','Overview')}</a>
      <a href="#inside">${inside}</a>
      ${link(other('support/'),ui.support+icon('out'))}
    </nav>
    <div class="utilities">${languageMenu()}</div>
  </header>`;
  document.body.dataset.id=id;
  document.body.classList.toggle('light',language||id==='lumipom');

  page.innerHTML=`<section id="intro" class="hero" aria-label="${app.name}">
    ${scene(id)}${header}
    <div class="lead wrap"><div class="copy">
      <p class="kicker"><i></i>${copy[0]}</p>
      <h1>${app.name.replace('&','<em>&amp;</em>')}</h1>
      <p class="pitch">${copy[1]}</p>
      <div class="ctas">${store()}${button(movie?'movie':'gallery',icon(movie?'play':'media')+tr(movie?'实机短片':language?'界面预览':'实机画面',movie?'Watch trailer':language?'App preview':'Screenshots'),movie?tr('实机短片','Watch trailer'):title,'secondary')}</div>
      <div class="availability">${app.platforms.join(' &nbsp; · &nbsp; ')}<span></span>${language?tr('可试用','Try the basics'):tr('免费下载','Free download')}</div>
    </div></div>
    <div class="base wrap">
      <a class="scroll" href="#inside">${icon('down')}${ui.scroll}</a>

      <div class="tools">${button('pause','','','round motion')}</div>
    </div>
  </section>
  <section id="inside" class="inside wrap">
    <div class="features">
      <p class="kicker"><i></i>${inside}</p>
      <h2>${copy[4]}</h2>
      <div class="chapters">${copy[6].map(([label,info],i)=>`<div class="part">
        <button data-chapter="${i}" aria-controls="part-${i}"><small>${num(i+1)}</small>${label}${icon('arrow')}</button>
        <p id="part-${i}">${info}</p>
        </div>`).join('')}</div>
    </div>
    <div class="captures"><div class="device-area" data-swipe>
      <div class="orbit"></div>
      <button data-act="gallery" class="device" aria-label="${title}"><img alt="" loading="lazy"></button>
    </div>
    <div class="step-controls">${stepper()}<span class="step-num"></span>${stepper(true)}</div></div>
  </section>
  <section class="release"><div class="wrap">
    <img loading="lazy" src="/assets/showcase/icon.webp" alt="">
    <div><h2>${app.name}</h2><p>${copy[5]}</p></div>
    ${store()}
  </div></section>
  <footer class="wrap">${brand()}
   <div>${link(other('support/'),ui.support)}${link(other('privacy/'),ui.privacy)}
   ${language?link(other('terms/'),ui.terms)+link(other('website-privacy/'),ui.sitePrivacy):''}
   ${link(rootURL(),'Sunimori'+icon('out'))}</div>
   <a href="#intro">${ui.top}${icon('down','flip')}</a></footer>`;
  if(language)word();
  setChapter(0);
  effects();
  updateControls();
}
function updateControls(){
  const set=(s,name)=>{const b=$(s);b.title=name;b.setAttribute('aria-label',name)};
  document.body.classList.toggle('paused',paused);

  $('.motion').innerHTML=icon(paused?'play':'pause');
  set('.motion',paused?ui.play:ui.pause);
}
function stepper(right=false){
  return button(right?'forward':'back',icon('arrow',right?'':'flip'),right?tr('下一张','Next image'):tr('上一张','Previous image'),'round')
}
function setChapter(n){
  const len=app.frames.length;
  chapter=(n+len)%len;
  const [name,info]=copy[6][chapter];
  for(const [i,el] of [...document.querySelectorAll('.part')].entries()){
    el.querySelector('button').setAttribute('aria-expanded',i===chapter);
    el.querySelector('p').hidden=i!==chapter;
  }
  for(const el of document.querySelectorAll('.device img, .large-shot')){
    el.src=shotLink(chapter);el.alt=app.name+' · '+name;
    if(!paused)el.animate([{opacity:.25,transform:'scale(.975)'},{opacity:1,transform:'none'}],{duration:300});
  }
  for(const el of document.querySelectorAll('.step-num'))el.textContent=num(chapter+1)+'  /  '+num(len);
  if(mode==='gallery'){
    $('.caption h2').textContent=name;$('.caption p').textContent=info;
  }
}
function show(kind){
  mode=kind;
  const label=app.name;
  let content='';
  if(kind==='gallery'){
    content=`<div class="lightbox" data-swipe>
      <img class="large-shot" alt="">
      <div class="caption" aria-live="polite"><h2></h2><p></p>
      <div class="step-controls">${stepper()}<span class="step-num"></span>${stepper(true)}</div></div>
    </div>`;
  }else{
    content=`<video controls playsinline autoplay muted src="/assets/video/countdrop-preview.mp4"></video>`
  }
  dialog.className=kind;
  dialog.setAttribute('aria-label',label);
  dialog.innerHTML=`<div class="modal-inner"><div class="modal-top"><strong>${label}</strong>

     ${button('close',icon('close'),ui.close,'round')}</div>${content}</div>`;
  if(kind==='gallery')setChapter(chapter);
  dialog.showModal();
  dialog.querySelector('[data-act="close"]').focus({preventScroll:true});
}
function dismiss(){
  if(dialog.open)dialog.close();
  dialog.replaceChildren();mode='';
}
dialog.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
dialog.addEventListener('click',e=>{if(e.target===dialog)dismiss()});
const actions={
  close:dismiss,gallery:()=>show('gallery'),movie:()=>show('movie'),
  back:()=>setChapter(chapter-1),forward:()=>setChapter(chapter+1),
  pause(){paused=!paused;updateControls()},
  effect:activate
};
document.addEventListener('click',e=>{
  const target=e.target.closest('button');if(!target)return;
  const {act,chapter:n}=target.dataset;
  if(act)actions[act]();

  else if(n!==undefined)setChapter(Number(n));
});
document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||!['ArrowLeft','ArrowRight'].includes(e.key))return;
  if(mode!=='gallery'&&!e.target.closest('.inside'))return;
  e.preventDefault();
  const d=e.key==='ArrowLeft'?-1:1;
  setChapter(chapter+d);
});
let touch;
document.addEventListener('touchstart',e=>{
  const box=e.target.closest('[data-swipe]');
  touch=box&&e.touches.length===1?{box,x:e.touches[0].clientX,y:e.touches[0].clientY}:null;
},{passive:true});
document.addEventListener('touchend',e=>{
  if(!touch)return;
  const dx=e.changedTouches[0].clientX-touch.x,dy=e.changedTouches[0].clientY-touch.y;
  if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.6){
    const dir=dx<0?1:-1;
    setChapter(chapter+dir);
  }
  touch=null;
},{passive:true});
reduced.addEventListener('change',e=>{paused=e.matches;updateControls()});

function word(){
  const words=[['木漏れ日','こもれび','从树叶间洒下的阳光','Sunlight through leaves'],['水面','みなも','水面','The surface of the water'],['青葉','あおば','初夏的绿叶','Fresh green leaves']];
  const [jp,kana,zh,en]=words[cycle%words.length];
  $('.word').innerHTML='<span lang="ja">'+jp+'</span><small>'+kana+'</small><i></i>'+tr(zh,en);
  $('.word').title=copy[2];
}
function activate(){
  const hero=$('.hero'),id=app.id,notice=$('.response');
  clearTimeout(timer);hero.classList.remove('engaged');void hero.offsetWidth;
  ++cycle;
  if(id==='kotobaia')word();
  if(id==='lumipom'){
    const name=['bobo','bobo-evolved','mimi','chacha'][cycle%4];
    $('.pet').src='/assets/pet-'+name+'.webp';
  }
  notice.textContent=copy[3];
  if(id==='knellpack'){
    notice.innerHTML=Array.from({length:6},(_,i)=>'<b>'+(i+1)+'</b>').join('');
    notice.setAttribute('aria-label',copy[3]);
  }
  hero.classList.add('engaged');
  if(!paused)turn();
  timer=setTimeout(()=>hero.classList.remove('engaged'),id==='knellpack'?3400:4300);
}
// One frame loop per active scene. The text and the source illustration stay sharp.
function effects(){
  const hero=$('.hero'),canvas=$('canvas'),ctx=canvas.getContext('2d'),plane=$('.painting');
  const id=app.id,wind=id==='nightround';
  const ink=getComputedStyle(hero).getPropertyValue('--fleck').trim();
  let w,h,raf,active=true,prev=0,t=0,x=0,y=0,tx=0,ty=0;
  const dots=Array.from({length:wind?98:63},()=>[Math.random(),Math.random(),Math.random(),Math.random()*6.28]);
  const burst=[];
  function size(){
    const r=Math.min(devicePixelRatio||1,1.8);
    w=canvas.clientWidth;h=canvas.clientHeight;
    canvas.width=w*r;canvas.height=h*r;ctx.scale(r,r);
  }
  function pointer(e){
    if(e.pointerType!=='mouse'||paused)return;
    tx=e.clientX/hero.clientWidth-.5;ty=e.clientY/hero.clientHeight-.5;
  }
  function run(){
    if(active&&!paused&&!document.hidden&&!dialog.open&&!raf)raf=requestAnimationFrame(draw);
  }
  function draw(time){
    raf=null;
    if(!active||paused||document.hidden||dialog.open)return;
    const dt=Math.max(0,Math.min(.05,(time-prev)/1000));prev=time;t+=dt;
    const a=1-Math.exp(-dt*4);
    x+=(tx-x)*a;y+=(ty-y)*a;
    plane.style.transform='translate3d('+(-14*x)+'px,'+(-10*y)+'px,0)';
    const spotlight=id==='lamplatch'&&hero.classList.contains('engaged');
    if(spotlight){
      hero.style.setProperty('--lx',(x+.5)*100+'%');
      hero.style.setProperty('--ly',(y+.5)*100+'%');
    }
    ctx.clearRect(0,0,w,h);ctx.fillStyle=ink;
    for(const [u,v,r,p] of dots){
      const rx=(u+(wind ? .044 : .005)*t*(.4+r))%1;
      const rx2=(rx*w+Math.sin(t*.48+p)*14)-x*22*r;
      const ry=h*((v-t*.017*(r+.22))%1+1)%h+Math.sin(p+t*.68)*10;
      const q=(.36+.3*Math.sin(p+t*(.8+r)))*(.42+r*.58);
      ctx.globalAlpha=q*(rx<.4 ? .26 : 1);
      ctx.beginPath();ctx.ellipse(rx2,ry,(wind?3.5:1.5)*r+.45,r+.35,-.27,0,Math.PI*2);ctx.fill();
      if(r>.78){ctx.globalAlpha*=.12;ctx.beginPath();ctx.arc(rx2,ry,5*r,0,Math.PI*2);ctx.fill()}
    }
    for(let i=burst.length-1;i>=0;i--){
      const b=burst[i];b.life-=dt*.82;
      if(b.life<=0){burst.splice(i,1);continue}
      b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=110*dt;
      ctx.globalAlpha=b.life;ctx.fillStyle=b.color;
      ctx.beginPath();ctx.arc(b.x,b.y,b.sz*b.life,0,Math.PI*2);ctx.fill();
    }
    run();
  }
  turn=()=>{
    const node=$('.glow').getBoundingClientRect(),c=canvas.getBoundingClientRect();
    const origin=[node.x+node.width/2-c.x,node.y+node.height/2-c.y];
    for(let i=0;i<68;i++){
      const a=Math.random()*Math.PI*2,v=30+Math.random()*Math.min(w,h)*.42;
      burst.push({x:origin[0],y:origin[1],vx:v*Math.cos(a),vy:v*Math.sin(a)-60,life:.48+Math.random()*.62,sz:Math.random()*3+.6,color:id==='countdrop'?['#ffcf42','#ff65db','#83ffff'][i%3]:ink})
    }
  };
  const io=new IntersectionObserver(([entry])=>{active=entry.isIntersecting;run()});
  io.observe(hero);
  const resize=new ResizeObserver(()=>{size();run()});resize.observe(canvas);
  const observe=new MutationObserver(run);
  observe.observe(document.body,{attributeFilter:['class']});
  observe.observe(dialog,{attributeFilter:['open']});
  hero.addEventListener('pointermove',pointer);
  document.addEventListener('visibilitychange',run);
  size();run();
  return ()=>{active=false;cancelAnimationFrame(raf);io.disconnect();observe.disconnect();resize.disconnect();
    hero.removeEventListener('pointermove',pointer);document.removeEventListener('visibilitychange',run)};
}


const sheet=$('link[data-showcase]');
function mount(){
  if(!sheet.sheet)return;
  const oldStyles=[...document.querySelectorAll('link[rel=stylesheet]')].filter(el=>el!==sheet);
  const previous=document.body;
  const fresh=document.createElement('body');
  fresh.className='solo';
  fresh.innerHTML=sprite+'<a class="jump" href="#inside">'+ui.skip+'</a>';
  fresh.append(page,dialog);
  const root=document.documentElement;
  root.lang=locale;root.dir=locale==='ar'?'rtl':'ltr';
  try{
    sheet.media='all';
    oldStyles.forEach(el=>el.disabled=true);
    previous.replaceWith(fresh);
    render(app.id);
    bindMenu();
    const theme=$('meta[name=theme-color]');
    if(theme)theme.content=getComputedStyle(fresh).getPropertyValue('--base').trim();
    if(ui.title)document.title=ui.title;
    if(ui.description&&$('meta[name=description]'))$('meta[name=description]').content=ui.description;
    if(['#play','#worlds','#modes','#experience','#craft','#world','#game','#features','#screens','#inside'].includes(location.hash))$('#inside').scrollIntoView({behavior:'instant'});
  }catch(error){
    fresh.replaceWith(previous);
    sheet.media='not all';
    oldStyles.forEach(el=>el.disabled=false);
    throw error;
  }
}
if(sheet.sheet)mount();else sheet.addEventListener('load',mount,{once:true});

})();