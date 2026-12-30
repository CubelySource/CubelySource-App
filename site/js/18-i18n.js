/* CubelySource interface translations. Non-English coverage is currently beta and incomplete. */
'use strict';

(() => {
// Interface languages. Hindi is listed first as the first Indian-language option;
// Simplified Chinese and Spanish are also prioritised for broad non-English reach.
const APP_LANGUAGE_OPTIONS = [
  { value: 'en', label: 'English' },
  { value: 'hi', label: 'हिन्दी (India)', beta: true },
  { value: 'zh', label: '简体中文', beta: true },
  { value: 'es', label: 'Español', beta: true },
  { value: 'fr', label: 'Français', beta: true },
  { value: 'de', label: 'Deutsch', beta: true }
];

// Selected interface copy is translated locally. Non-English coverage is incomplete and marked Beta.
// Algorithm notation, case names, custom event names and user-created notes stay unchanged.
const APP_TRANSLATION_ROWS = [
  ['Timer','Temporizador','Chronomètre','Timer','टाइमर','计时器'],
  ['Stats','Estadísticas','Statistiques','Statistiken','आँकड़े','统计'],
  ['Practice','Práctica','Entraînement','Übung','अभ्यास','练习'],
  ['Train','Entrenar','S’entraîner','Trainieren','प्रशिक्षण','训练'],
  ['History','Historial','Historique','Verlauf','इतिहास','历史'],
  ['Learn','Aprender','Apprendre','Lernen','सीखें','学习'],
  ['Learning','Aprendizaje','Apprentissage','Lernen','सीखना','学习'],
  ['Algorithms','Algoritmos','Algorithmes','Algorithmen','एल्गोरिदम','算法'],
  ['Updates','Novedades','Nouveautés','Neuigkeiten','अपडेट','更新'],
  ['Settings','Ajustes','Paramètres','Einstellungen','सेटिंग्स','设置'],
  ['General','General','Général','Allgemein','सामान्य','通用'],
  ['Appearance','Apariencia','Apparence','Darstellung','रूप-रंग','外观'],
  ['Data','Datos','Données','Daten','डेटा','数据'],
  ['Account','Cuenta','Compte','Konto','खाता','账户'],
  ['Backup','Copia de seguridad','Sauvegarde','Sicherung','बैकअप','备份'],
  ['Import','Importar','Importer','Importieren','आयात','导入'],
  ['Export','Exportar','Exporter','Exportieren','निर्यात','导出'],
  ['Sign in','Iniciar sesión','Se connecter','Anmelden','साइन इन','登录'],
  ['Introduction','Introducción','Introduction','Einführung','परिचय','介绍'],
  ['PLUS MEMBER','MIEMBRO PLUS','MEMBRE PLUS','PLUS-MITGLIED','प्लस सदस्य','PLUS 会员'],
  ['Explore Plus','Explorar Plus','Découvrir Plus','Plus entdecken','Plus देखें','了解 Plus'],
  ['Beta translations are incomplete and some parts of CubelySource may remain in English. English is the fully supported language.','Las traducciones beta están incompletas y algunas partes de CubelySource pueden seguir en inglés. El inglés es el idioma totalmente compatible.','Les traductions bêta sont incomplètes et certaines parties de CubelySource peuvent rester en anglais. L’anglais est la seule langue entièrement prise en charge.','Die Beta-Übersetzungen sind unvollständig und einige Teile von CubelySource können weiterhin auf Englisch erscheinen. Englisch ist die vollständig unterstützte Sprache.','बीटा अनुवाद अधूरे हैं और CubelySource के कुछ हिस्से अंग्रेज़ी में रह सकते हैं। अंग्रेज़ी पूरी तरह समर्थित भाषा है।','测试版翻译尚不完整，CubelySource 的部分内容可能仍显示为英文。英文是目前完整支持的语言。'],
  ['Open','Abrir','Ouvrir','Öffnen','खोलें','打开'],
  ['Close','Cerrar','Fermer','Schließen','बंद करें','关闭'],
  ['Done','Listo','Terminé','Fertig','हो गया','完成'],
  ['Back','Atrás','Retour','Zurück','वापस','返回'],
  ['Next','Siguiente','Suivant','Weiter','आगे','下一步'],
  ['Start','Iniciar','Démarrer','Starten','शुरू करें','开始'],
  ['Pause','Pausar','Pause','Pausieren','रोकें','暂停'],
  ['Resume','Reanudar','Reprendre','Fortsetzen','फिर शुरू करें','继续'],
  ['Reset','Restablecer','Réinitialiser','Zurücksetzen','रीसेट','重置'],
  ['Save','Guardar','Enregistrer','Speichern','सहेजें','保存'],
  ['Save progress','Guardar progreso','Enregistrer la progression','Fortschritt speichern','प्रगति सहेजें','保存进度'],
  ['Search','Buscar','Rechercher','Suchen','खोजें','搜索'],
  ['Random','Aleatorio','Aléatoire','Zufällig','रैंडम','随机'],
  ['All','Todos','Tout','Alle','सभी','全部'],
  ['Open library','Abrir biblioteca','Ouvrir la bibliothèque','Bibliothek öffnen','लाइब्रेरी खोलें','打开库'],
  ['Beginner','Principiante','Débutant','Anfänger','शुरुआती','初级'],
  ['Intermediate','Intermedio','Intermédiaire','Fortgeschritten','मध्यम','中级'],
  ['Advanced','Avanzado','Avancé','Fortgeschritten','उन्नत','高级'],
  ['Recommended focus','Enfoque recomendado','Focus recommandé','Empfohlener Schwerpunkt','अनुशंसित अभ्यास','推荐重点'],
  ['For you','Para ti','Pour vous','Für dich','आपके लिए','为你推荐'],
  ['Your training','Tu entrenamiento','Votre entraînement','Dein Training','आपका प्रशिक्षण','你的训练'],
  ['Last 7 days','Últimos 7 días','7 derniers jours','Letzte 7 Tage','पिछले 7 दिन','最近 7 天'],
  ['Training history','Historial de entrenamiento','Historique d’entraînement','Trainingsverlauf','प्रशिक्षण इतिहास','训练记录'],
  ['Exercise library','Biblioteca de ejercicios','Bibliothèque d’exercices','Übungsbibliothek','अभ्यास लाइब्रेरी','练习库'],
  ['Build a smart session','Crear una sesión inteligente','Créer une séance intelligente','Intelligente Einheit erstellen','स्मार्ट सत्र बनाएँ','创建智能训练'],
  ['My sessions','Mis sesiones','Mes séances','Meine Einheiten','मेरे सत्र','我的训练'],
  ['Algorithm trainer','Entrenador de algoritmos','Entraînement aux algorithmes','Algorithmus-Trainer','एल्गोरिदम ट्रेनर','公式训练'],
  ['Focus timer','Temporizador de enfoque','Minuteur de concentration','Fokus-Timer','फोकस टाइमर','专注计时器'],
  ['Spaced recall','Repaso espaciado','Répétition espacée','Verteiltes Wiederholen','अंतराल दोहराव','间隔复习'],
  ['Metronome','Metrónomo','Métronome','Metronom','मेट्रोनोम','节拍器'],
  ['Search exercises…','Buscar ejercicios…','Rechercher des exercices…','Übungen suchen…','अभ्यास खोजें…','搜索练习…'],
  ['No matching exercises.','No hay ejercicios coincidentes.','Aucun exercice correspondant.','Keine passenden Übungen.','कोई मेल खाता अभ्यास नहीं।','没有匹配的练习。'],
  ['No training logged yet.','Aún no hay entrenamientos registrados.','Aucun entraînement enregistré.','Noch kein Training gespeichert.','अभी तक कोई प्रशिक्षण दर्ज नहीं।','尚无训练记录。'],
  ['Last','Último','Dernier','Letzter','पिछला','最近一次'],
  ['Personal best','Récord personal','Record personnel','Persönliche Bestzeit','व्यक्तिगत सर्वश्रेष्ठ','个人最佳'],
  ['Best single','Mejor tiempo individual','Meilleur temps individuel','Beste Einzelzeit','सबसे अच्छा एकल समय','单次最佳'],
  ['Current Ao5','Ao5 actual','Ao5 actuel','Aktueller Ao5','वर्तमान Ao5','当前 Ao5'],
  ['Current Ao12','Ao12 actual','Ao12 actuel','Aktueller Ao12','वर्तमान Ao12','当前 Ao12'],
  ['Best Ao5','Mejor Ao5','Meilleur Ao5','Bester Ao5','सर्वश्रेष्ठ Ao5','最佳 Ao5'],
  ['Best Ao12','Mejor Ao12','Meilleur Ao12','Bester Ao12','सर्वश्रेष्ठ Ao12','最佳 Ao12'],
  ['Scramble','Mezcla','Mélange','Mischung','स्क्रैम्बल','打乱'],
  ['Current scramble','Mezcla actual','Mélange actuel','Aktuelle Mischung','वर्तमान स्क्रैम्बल','当前打乱'],
  ['WCA event scrambles','Scrambles de eventos WCA','Scrambles des épreuves WCA','WCA-Event-Scrambles','WCA इवेंट स्क्रैम्बल','WCA 项目打乱'],
  ['WCA scrambles','Scrambles WCA','Scrambles WCA','WCA-Scrambles','WCA स्क्रैम्बल','WCA 打乱'],
  ['Manual import','Importación manual','Importation manuelle','Manueller Import','मैन्युअल आयात','手动导入'],
  ['Manage events','Gestionar eventos','Gérer les épreuves','Events verwalten','इवेंट प्रबंधित करें','管理项目'],
  ['Automatically save solves','Guardar solves automáticamente','Enregistrer automatiquement les résolutions','Lösungen automatisch speichern','सॉल्व अपने आप सहेजें','自动保存还原记录'],
  ['Language','Idioma','Langue','Sprache','भाषा','语言'],
  ['Choose the language used throughout CubelySource.','Elige el idioma de CubelySource.','Choisissez la langue de CubelySource.','Wähle die Sprache für CubelySource.','CubelySource के लिए भाषा चुनें।','选择 CubelySource 的界面语言。'],
  ['Behaviour','Comportamiento','Comportement','Verhalten','व्यवहार','行为'],
  ['Make CubelySource work your way','Adapta CubelySource a tu gusto','Personnalisez CubelySource','Passe CubelySource an dich an','CubelySource को अपने अनुसार बनाएँ','按你的方式使用 CubelySource'],
  ['Keyboard shortcuts','Atajos de teclado','Raccourcis clavier','Tastenkürzel','कीबोर्ड शॉर्टकट','键盘快捷键'],
  ['Touch feedback','Respuesta táctil','Retour haptique','Haptisches Feedback','टच फ़ीडबैक','触觉反馈'],
  ['Hide timer while solving','Ocultar el cronómetro al resolver','Masquer le chrono pendant la résolution','Timer beim Lösen ausblenden','सॉल्व करते समय टाइमर छिपाएँ','还原时隐藏计时器'],
  ['Where is my data saved?','¿Dónde se guardan mis datos?','Où mes données sont-elles enregistrées ?','Wo werden meine Daten gespeichert?','मेरा डेटा कहाँ सहेजा जाता है?','我的数据保存在哪里？'],
  ['Replay introduction','Repetir introducción','Revoir l’introduction','Einführung wiederholen','परिचय फिर से देखें','重新播放介绍'],
  ['Time precision','Precisión del tiempo','Précision du temps','Zeitgenauigkeit','समय की सटीकता','计时精度'],
  ['WCA inspection','Inspección WCA','Inspection WCA','WCA-Inspektion','WCA निरीक्षण','WCA 检查'],
  ['Corner radius','Radio de esquina','Arrondi des coins','Eckenradius','कोने की गोलाई','圆角半径'],
  ['Accent colour','Color de acento','Couleur d’accentuation','Akzentfarbe','एक्सेंट रंग','强调色'],
  ['General font size','Tamaño general de fuente','Taille générale du texte','Allgemeine Schriftgröße','सामान्य फ़ॉन्ट आकार','全局字体大小'],
  ['Timer font size','Tamaño de fuente del cronómetro','Taille du texte du chrono','Timer-Schriftgröße','टाइमर फ़ॉन्ट आकार','计时器字体大小'],
  ['Scramble font size','Tamaño de fuente de la mezcla','Taille du texte du mélange','Scramble-Schriftgröße','स्क्रैम्बल फ़ॉन्ट आकार','打乱字体大小'],
  ['Christmas theme','Tema navideño','Thème de Noël','Weihnachtsthema','क्रिसमस थीम','圣诞主题'],
  ['Enable Christmas theme','Activar tema navideño','Activer le thème de Noël','Weihnachtsthema aktivieren','क्रिसमस थीम चालू करें','启用圣诞主题'],
  ['Plus','Plus','Plus','Plus','प्लस','Plus'],
  ['Changes are saved automatically','Los cambios se guardan automáticamente','Les modifications sont enregistrées automatiquement','Änderungen werden automatisch gespeichert','बदलाव अपने आप सहेजे जाते हैं','更改会自动保存'],
  ['Show more','Mostrar más','Afficher plus','Mehr anzeigen','और दिखाएँ','显示更多'],
  ['Show less','Mostrar menos','Afficher moins','Weniger anzeigen','कम दिखाएँ','收起'],
  ['No solves yet.','Todavía no hay solves.','Aucune résolution pour le moment.','Noch keine Lösungen.','अभी तक कोई सॉल्व नहीं।','还没有还原记录。'],
  ['Recently deleted','Eliminados recientemente','Récemment supprimés','Kürzlich gelöscht','हाल ही में हटाए गए','最近删除'],
  ['Restore','Restaurar','Restaurer','Wiederherstellen','पुनर्स्थापित करें','恢复'],
  ['Delete','Eliminar','Supprimer','Löschen','हटाएँ','删除'],
  ['Edit','Editar','Modifier','Bearbeiten','संपादित करें','编辑'],
  ['Export CSV','Exportar CSV','Exporter CSV','CSV exportieren','CSV निर्यात करें','导出 CSV'],
  ['Import solves','Importar solves','Importer les résolutions','Lösungen importieren','सॉल्व आयात करें','导入还原记录'],
  ['Clear history','Borrar historial','Effacer l’historique','Verlauf löschen','इतिहास साफ़ करें','清空历史'],
  ['All saved','Todo lo guardado','Tout enregistré','Alle gespeicherten','सभी सहेजे गए','全部已保存'],
  ['Settings saved.','Ajustes guardados.','Paramètres enregistrés.','Einstellungen gespeichert.','सेटिंग्स सहेजी गईं।','设置已保存।'],
  ['Event','Evento','Épreuve','Event','इवेंट','项目'],
  ['WCA events','Eventos WCA','Épreuves WCA','WCA-Events','WCA इवेंट','WCA 项目'],
  ['Your events','Tus eventos','Vos épreuves','Deine Events','आपके इवेंट','你的项目'],
  ['Normal','Normal','Normal','Normal','सामान्य','普通'],
  ['Split','Parciales','Étapes','Splits','स्प्लिट','分段'],
  ['Splits','Tiempos parciales','Temps intermédiaires','Zwischenzeiten','स्प्लिट समय','分段时间'],
  ['Your stats','Tus estadísticas','Vos statistiques','Deine Statistiken','आपके आँकड़े','你的统计'],
  ['Next scramble','Siguiente mezcla','Mélange suivant','Nächster Scramble','अगला स्क्रैम्बल','下一个打乱'],
  ['Hold timer to get ready','Mantén pulsado el cronómetro para prepararte','Maintenez le chrono pour vous préparer','Timer gedrückt halten, um bereit zu sein','तैयार होने के लिए टाइमर दबाए रखें','按住计时器做好准备'],
  ['Tap timer to stop','Toca el cronómetro para detenerlo','Touchez le chrono pour arrêter','Timer antippen, um zu stoppen','रोकने के लिए टाइमर टैप करें','点击计时器停止'],
  ['Tap timer to record','Toca el cronómetro para registrar el parcial','Touchez le chrono pour enregistrer le temps intermédiaire','Timer antippen, um eine Zwischenzeit zu speichern','स्प्लिट दर्ज करने के लिए टाइमर टैप करें','点击计时器记录分段'],
  ['Ready','Listo','Prêt','Bereit','तैयार','准备就绪'],
  ['Loading…','Cargando…','Chargement…','Wird geladen…','लोड हो रहा है…','加载中…'],
  ['Balanced training','Entrenamiento equilibrado','Entraînement équilibré','Ausgewogenes Training','संतुलित प्रशिक्षण','均衡训练'],
  ['Inspection routine','Rutina de inspección','Routine d’inspection','Inspektionsroutine','इंस्पेक्शन अभ्यास','观察流程'],
  ['Continuous slow solves','Resoluciones lentas continuas','Résolutions lentes continues','Kontinuierliche langsame Solves','लगातार धीमे सॉल्व','连续慢速还原'],
  ['Slow F2L','F2L lento','F2L lent','Langsames F2L','धीमा F2L','慢速 F2L'],
  ['Your algorithm notebook','Tu cuaderno de algoritmos','Votre carnet d’algorithmes','Dein Algorithmus-Notizbuch','आपकी एल्गोरिदम नोटबुक','你的公式笔记本'],
  ['Expanded library installed','Biblioteca ampliada instalada','Bibliothèque étendue installée','Erweiterte Bibliothek installiert','विस्तारित लाइब्रेरी इंस्टॉल है','扩展库已安装'],
  ['Check / update library','Comprobar / actualizar biblioteca','Vérifier / mettre à jour la bibliothèque','Bibliothek prüfen / aktualisieren','लाइब्रेरी जाँचें / अपडेट करें','检查 / 更新公式库'],
  ['Import 312 extra cases','Importar 312 casos adicionales','Importer 312 cas supplémentaires','312 zusätzliche Fälle importieren','312 अतिरिक्त केस आयात करें','导入 312 个额外案例'],
  ['Data source:','Fuente de datos:','Source des données :','Datenquelle:','डेटा स्रोत:','数据来源：'],
  ['You’re all set','Todo listo','Tout est prêt','Alles ist bereit','सब तैयार है','一切就绪'],
  ["Let's make your next solve count.",'Hagamos que tu próxima resolución cuente.','Faisons compter ta prochaine résolution.','Lass deinen nächsten Solve zählen.','आइए आपकी अगली सॉल्व को खास बनाएँ।','让下一次还原更有意义。'],
  ['Your workspace is ready whenever you are.','Tu espacio de trabajo está listo cuando tú lo estés.','Votre espace est prêt quand vous l’êtes.','Dein Arbeitsbereich ist bereit, wenn du es bist.','आपका कार्यक्षेत्र तैयार है।','你的工作区已准备就绪。'],
  ['Start cubing','Empezar a resolver','Commencer à résoudre','Mit dem Cuben beginnen','क्यूबिंग शुरू करें','开始练习'],
  ['Explore on my own','Explorar por mi cuenta','Explorer par moi-même','Selbst erkunden','खुद देखें','自行探索'],
  ['Take the tour','Hacer el recorrido','Suivre la visite','Tour starten','टूर देखें','开始导览'],
  ['Get started','Comenzar','Commencer','Loslegen','शुरू करें','开始使用'],
  ['Skip introduction','Omitir introducción','Ignorer l’introduction','Einführung überspringen','परिचय छोड़ें','跳过介绍'],
  ['Your solves. Your progress. Your personal coach.','Tus resoluciones. Tu progreso. Tu entrenador personal.','Vos résolutions. Votre progrès. Votre coach personnel.','Deine Solves. Dein Fortschritt. Dein persönlicher Coach.','आपके सॉल्व। आपकी प्रगति। आपका निजी कोच।','你的还原、你的进步、你的私人教练。'],
  ['Understand','Comprender','Comprendre','Verstehen','समझें','了解'],
  ['Improve','Mejorar','Progresser','Verbessern','सुधारें','提升'],
  ['Practise','Practicar','S’entraîner','Üben','अभ्यास करें','练习'],
  ['Build a better routine.','Crea una mejor rutina.','Construisez une meilleure routine.','Entwickle eine bessere Routine.','बेहतर अभ्यास दिनचर्या बनाएँ।','建立更好的训练习惯。'],
  ['Finish tour','Terminar recorrido','Terminer la visite','Tour beenden','टूर समाप्त करें','结束导览'],
  ['All cases','Todos los casos','Tous les cas','Alle Fälle','सभी केस','所有案例'],
  ['Matching cases','Casos coincidentes','Cas correspondants','Passende Fälle','मेल खाते केस','匹配案例'],
  ['Search case or moves…','Buscar caso o movimientos…','Rechercher un cas ou des mouvements…','Fall oder Züge suchen…','केस या मूव खोजें…','搜索案例或步法…'],
  ['No matching cases found.','No se encontraron casos.','Aucun cas correspondant trouvé.','Keine passenden Fälle gefunden.','कोई मेल खाता केस नहीं मिला।','没有找到匹配案例。'],
  ['Check at least one step before saving progress.','Marca al menos un paso antes de guardar el progreso.','Cochez au moins une étape avant d’enregistrer la progression.','Markiere mindestens einen Schritt, bevor du den Fortschritt speicherst.','प्रगति सहेजने से पहले कम से कम एक चरण चुनें।','保存进度前请至少勾选一个步骤。'],
  ['Your language is saved on this device.','Tu idioma se guarda en este dispositivo.','Votre langue est enregistrée sur cet appareil.','Deine Sprache wird auf diesem Gerät gespeichert.','आपकी भाषा इस डिवाइस पर सहेजी जाती है।','语言设置保存在此设备上。'],
  ['App language','Idioma de la aplicación','Langue de l’application','App-Sprache','ऐप की भाषा','应用语言'],
  ['Common interface text is translated. Some detailed coaching notes may remain in English; algorithm notation and custom names stay unchanged.','Los textos habituales de la interfaz están traducidos. Algunas explicaciones detalladas de entrenamiento pueden seguir en inglés; la notación de algoritmos y los nombres personalizados no cambian.','Les textes courants de l’interface sont traduits. Certaines explications détaillées d’entraînement peuvent rester en anglais ; la notation des algorithmes et les noms personnalisés restent inchangés.','Die wichtigsten Oberflächentexte sind übersetzt. Einige ausführliche Trainingshinweise können weiterhin auf Englisch sein; Algorithmusnotation und eigene Namen bleiben unverändert.','इंटरफ़ेस के सामान्य पाठ अनुवादित हैं। कुछ विस्तृत प्रशिक्षण निर्देश अंग्रेज़ी में रह सकते हैं; एल्गोरिदम नोटेशन और कस्टम नाम नहीं बदलेंगे।','常用界面文字已翻译。部分详细训练说明可能仍为英文；公式记法和自定义名称保持不变。'],
  ['Saved on this device; applies immediately.','Se guarda en este dispositivo y se aplica al instante.','Enregistré sur cet appareil et appliqué immédiatement.','Wird auf diesem Gerät gespeichert und sofort angewendet.','इस डिवाइस पर सहेजा जाता है और तुरंत लागू होता है।','保存在此设备上并立即生效。'],
  ['What’s new','Novedades','Nouveautés','Neuigkeiten','नया क्या है','更新内容'],
  ['Back to timer','Volver al temporizador','Retour au chronomètre','Zurück zum Timer','टाइमर पर लौटें','返回计时器'],
  ['Latest version','Última versión','Dernière version','Neueste Version','नवीनतम संस्करण','最新版本']
];
const APP_TRANSLATIONS = Object.fromEntries(['es','fr','de','hi','zh'].map((language, index) => {
  const column = index + 1;
  return [language, Object.fromEntries(APP_TRANSLATION_ROWS.map(row => [row[0], row[column]]))];
}));
const APP_LANGUAGE_LOCALES = { en: 'en', es: 'es-ES', fr: 'fr-FR', de: 'de-DE', hi: 'hi-IN', zh: 'zh-CN' };

function createCubelyI18n() {
  let activeLanguage = 'en';
  let observer = null;
  const originalText = new WeakMap();
  const lastTranslatedText = new WeakMap();
  const originalAttributes = new WeakMap();
  const lastTranslatedAttributes = new WeakMap();
  const dynamicTranslate = (source, language) => {
    const direct = APP_TRANSLATIONS[language]?.[source];
    if (direct) return direct;
    let match;
    if ((match = /^(\d+) exercises$/.exec(source))) return ({es:`${match[1]} ejercicios`,fr:`${match[1]} exercices`,de:`${match[1]} Übungen`,hi:`${match[1]} अभ्यास`,zh:`${match[1]} 个练习`})[language] || source;
    if ((match = /^(\d+) cases$/.exec(source))) return ({es:`${match[1]} casos`,fr:`${match[1]} cas`,de:`${match[1]} Fälle`,hi:`${match[1]} केस`,zh:`${match[1]} 个案例`})[language] || source;
    if ((match = /^(\d+) min$/.exec(source))) return ({es:`${match[1]} min`,fr:`${match[1]} min`,de:`${match[1]} Min.`,hi:`${match[1]} मिनट`,zh:`${match[1]} 分钟`})[language] || source;
    if ((match = /^(\d+) minutes$/.exec(source))) return ({es:`${match[1]} minutos`,fr:`${match[1]} minutes`,de:`${match[1]} Minuten`,hi:`${match[1]} मिनट`,zh:`${match[1]} 分钟`})[language] || source;
    if ((match = /^(\d+) solves$/.exec(source))) return ({es:`${match[1]} solves`,fr:`${match[1]} résolutions`,de:`${match[1]} Lösungen`,hi:`${match[1]} सॉल्व`,zh:`${match[1]} 次还原`})[language] || source;
    return source;
  };
  function translated(source) { return dynamicTranslate(source, activeLanguage); }
  function translateNode(node) {
    if (node.nodeType !== Node.TEXT_NODE) return;
    const parent = node.parentElement;
    if (!parent || parent.closest('script,style,code,pre,textarea,[contenteditable="true"],[data-no-translate],[data-user-content],.user-generated-text,.custom-event-chip,.custom-event-row,.custom-task-list,.alg-code,.scramble-text,.scramble-display')) return;
    if (!originalText.has(node)) originalText.set(node, node.nodeValue);
    else {
      const lastApplied = lastTranslatedText.get(node);
      // If the app itself changed a text node (e.g. timer state or a toast),
      // treat that new value as the source instead of reusing stale text.
      if (lastApplied !== undefined && node.nodeValue !== lastApplied) originalText.set(node, node.nodeValue);
    }
    const source = originalText.get(node) || '';
    const clean = source.trim().replace(/\s+/g, ' ');
    if (!clean) { lastTranslatedText.set(node, source); return; }
    const value = translated(clean);
    const leading = source.match(/^\s*/)?.[0] || '';
    const trailing = source.match(/\s*$/)?.[0] || '';
    const next = leading + value + trailing;
    lastTranslatedText.set(node, next);
    if (node.nodeValue !== next) node.nodeValue = next;
  }
  function translateAttributes(element) {
    if (!(element instanceof Element)) return;
    const attributes = ['aria-label','aria-description','title','placeholder'];
    let originals = originalAttributes.get(element);
    let lastApplied = lastTranslatedAttributes.get(element);
    if (!originals) { originals = new Map(); originalAttributes.set(element, originals); }
    if (!lastApplied) { lastApplied = new Map(); lastTranslatedAttributes.set(element, lastApplied); }
    for (const name of attributes) {
      if (!element.hasAttribute(name)) continue;
      const current = element.getAttribute(name);
      if (!originals.has(name)) originals.set(name, current);
      else if (lastApplied.has(name) && current !== lastApplied.get(name)) originals.set(name, current);
      const source = originals.get(name);
      const value = translated(String(source || '').trim());
      lastApplied.set(name, value);
      if (current !== value) element.setAttribute(name, value);
    }
  }
  function apply(root = document.body) {
    if (!root) return;
    if (root.nodeType === Node.TEXT_NODE) { translateNode(root); return; }
    if (root instanceof Element) translateAttributes(root);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) translateNode(walker.currentNode);
    if (root.querySelectorAll) root.querySelectorAll('*').forEach(translateAttributes);
  }
  function setLanguage(language) {
    const next = Object.prototype.hasOwnProperty.call(APP_LANGUAGE_LOCALES, language) ? language : 'en';
    const changed = activeLanguage !== next;
    activeLanguage = next;
    document.documentElement.lang = APP_LANGUAGE_LOCALES[next];
    document.documentElement.dir = 'ltr';
    document.body?.setAttribute('data-language', next);
    apply(document.body);
    if (!observer && document.body) {
      observer = new MutationObserver(records => {
        for (const record of records) {
          if (record.type === 'characterData') translateNode(record.target);
          else {
            record.addedNodes?.forEach(node => apply(node));
            if (record.type === 'attributes') translateAttributes(record.target);
          }
        }
      });
      observer.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['aria-label','aria-description','title','placeholder'] });
    }
    return changed;
  }
  return { setLanguage, apply, translate: translated, getLanguage: () => activeLanguage };
}
const cubelyI18n = window.CubelyI18n || createCubelyI18n();
  cubelyI18n.languages = APP_LANGUAGE_OPTIONS;
  window.CubelyI18n = cubelyI18n;
  let savedLanguage = 'en';
  try {
    const saved = JSON.parse(localStorage.getItem('cubecoach_v1_data') || 'null');
    const candidate = saved?.settings?.language;
    if (['en', 'hi', 'zh', 'es', 'fr', 'de'].includes(candidate)) savedLanguage = candidate;
  } catch (_) { /* Storage may be unavailable; default to English. */ }
  cubelyI18n.setLanguage(savedLanguage);

})();
