const data = {
  technologies : function() {
    return [{
    title : "Node js",
    typo : [{
        subtitle : "Api Rest",
        content : `Pour la création de nouvel application back end performant où l’on a besoin typiquement de Socket (application en temps réel), pas beaucoup de traitement coté serveur ou aussi connexion vers une base de données No SQL.`
    },
    {
        subtitle : "Maintenance d’applications",
        content : "Dans certains cas on met à jours certaines code d’applications code obsolète ou juste des bugs inattendus."
    },
    {
        subtitle : "Site Web FullStack",
        content : "Avec Node et JavaScript en général, on peut créer une application FullStack sans avoir besoin d’un autre langage supplémentaire. JavaScript Vanilla.js /JQuery pour le navigateur, rendu client et JavaScript sous Node JS pour le serveur. Souvent avec Mongoose comme base de données"
    }],
    ex : ["Api Caponmada.com","Backend d'une application de centre de formation de relation client"]
},
  {
    title : "Python",
    typo : [{
        subtitle : "Traitement de données",
        content : "J’utilise python principalement dans le traitement de certaines données venant d’une base de données SQL comme MySQL avec les bibliothèques comme pandas et PyMySQL."
    },{
        subtitle : "Application FullStack",
        content : "En python ou plus précisément avec Django, on peut créer une application FullStack avec certains avantages par rapport à certaines technologies proposant la conception d’application FullStack. Vous souhaitez une application robuste et sécurisé, Django est bien adapté à cette tâche. Avec une petite aide de JavaScript pour la gestion d’interactions dans le navigateur on peut créer une application sûre."
    },{
        subtitle : "Api Rest",
        content : "Avec la même technologie, on peut aussi créer une Api qui serait typiquement pour le serveur et qui va juste rendre des données en Json ou texte brute dans le navigateur et qui va être traiter à leur tour par une autre technologie, ces traitements serveurs ont les mêmes spécificités que l’application FullStack de Python."
    }],
    ex : ["Ce portfolio"]
  },
  {
    title : "Mongoose",
    typo : [{
        subtitle : "ORM",
        content : "C’est une ORM que j’utilise pour les interactions avec une base de données Mongo DB. C’est une base de données qui enregistre des données de façon comme les documents qui est très utile dans des cas où l’on a besoin de mettre un peu de liberté dans les données qui vont être enregistrer dans la base de données. Je l’utilise principalement avec Node JS."
    }]
  },
  {
    title : "Mysql",
    typo : [{
        subtitle : "Base de données",
        content : "Une base de données à part entière qui sauvegarde des données en forme de tableau qui plus strict par rapport à Mongoose et Mongo DB. Cette technologie permet l’utilisation de plusieurs fonctionnalités qui permet de sécuriser les données dans la base de données. Je l’utilise avec Django ou en Script."
    }]
  },{
    title : "Vue js",
    typo : [{
        subtitle : "Creation d'interface Web et Mobile",
        content : "Elle intègre des fonctionnalités qui permet de créer une interface interactif, fois évolutif, et surtout léger ce qui évite les lenteurs en cas de traitement."
    },
    {
        subtitle : "Maintenance ou amélioration d'intérface Web Vue.js",
        content : "Elle intègre des fonctionnalités qui permet de créer ou de maintenir une interface interactif, fois évolutif, et surtout léger ce qui évite les lenteurs en cas de traitement."
    }]
  },
  {
    title : "Bootstrap",
    typo : [{
        subtitle : "Style d'interface Web / alternative à CSS.",
        content : "Elle permet d'abréger les code CSS, evitant tout un tat de ligne de code, et une intégration rapide dans les class HTML"
    }]
  }  
]
  },
  mise_en_maj_ : function (element,result) {
    const capitalize = element.replace(element[0],element[0].toUpperCase())
    console.log(capitalize)
    const tester = this.technologies().filter((res) => res.title.split(" ")[0] == capitalize).length > 0 ? this.technologies().filter((res) => res.title.split(" ")[0] == capitalize)[0] : undefined
    return result(tester)
  },
  help : function () {
    return "Saisissez l'une des commandes suivantes pour savoir la spécificité et mes habitudes sur chaques technos : Python, Mysql, Node, Vue, Mongoose, Bootstrap"
  }
}
