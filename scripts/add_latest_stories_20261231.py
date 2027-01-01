#!/usr/bin/env python3
"""
add_latest_stories_20261231.py — Ingesta idempotente de 11 historias verificadas
(>=2 medios independientes) del cierre de diciembre de 2026 siguiendo el canon
editorial de Chispa (4 idiomas, >=100 palabras de comentario, sin dos puntos).
"""

from __future__ import annotations

import json
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ARCHIVE_FILE = ROOT / "data" / "edition_archive.json"
INBOX_FILE = ROOT / "data" / "verified_inbox.json"
UPDATED_AT = "2026-12-31T21:25:00-05:00"

NEW_STORIES = [
    {
        "id": "king-charles-hardest-working-royal-2026-573-engagements",
        "status": "verified",
        "publishable": True,
        "primaryCategory": "royalty",
        "categories": ["royalty"],
        "independentOutletCount": 2,
        "outletGroups": ["express", "wonderwall"],
        "languagesFound": ["en"],
        "latestPublishedAt": "2026-12-31T18:00:00+00:00",
        "imageUrl": "",
        "referenceTitle": "King Charles named hardest-working British royal of 2026 with 573 engagements",
        "translations": {
            "es": {
                "title": "El rey Carlos III cierra 2026 como el miembro más activo de la realeza británica con 573 actos oficiales",
                "snippet": "Pese a continuar su tratamiento médico, el monarca británico encabezó la agenda de la familia real y superó por más de ciento veinte compromisos a su hermana, la princesa Ana.",
                "commentary": "El balance anual de la familia real británica publicado el 31 de diciembre de 2026 sitúa al rey Carlos III en el primer lugar de actividad institucional, tras completar 573 compromisos oficiales a lo largo del año. Esta cifra convierte a 2026 en la agenda más intensa del monarca en al menos una década y lo coloca claramente por delante de la princesa Ana, quien encabezaba la clasificación en 2025 y sumó 452 apariciones durante el periodo actual.\n\nEl dato resulta especialmente llamativo porque el soberano ha mantenido su ritmo de trabajo mientras continúa con el tratamiento contra el cáncer anunciado anteriormente. La presencia constante de Carlos III en actos públicos, audiencias y viajes oficiales ha sido interpretada por cronistas británicos como una señal de estabilidad institucional para cerrar el año y encarar la agenda real de 2027."
            },
            "en": {
                "title": "King Charles III finishes 2026 as the hardest-working British royal with 573 engagements",
                "snippet": "Despite continuing his cancer treatment, the British monarch topped the royal family's annual ledger and outpaced his sister Princess Anne by more than 120 official appearances.",
                "commentary": "Year-end figures released on December 31, 2026, place King Charles III at the top of the British royal family's workload after he completed 573 official engagements throughout the year. That total represents the monarch's busiest schedule in at least a decade and edges well ahead of Princess Anne, the Princess Royal, who held the top spot in 2025 and logged 452 appearances over the past twelve months.\n\nThe milestone stands out because Charles maintained a demanding public calendar while continuing his ongoing treatment for cancer. Royal observers in the United Kingdom described the record output as a deliberate show of continuity and duty, keeping the Crown visible across domestic visits, ceremonies, and international commitments heading into 2027."
            },
            "pt": {
                "title": "Rei Charles III encerra 2026 como o membro mais ativo da realeza britânica com 573 compromissos",
                "snippet": "Mesmo seguindo em tratamento contra o câncer, o monarca britânico liderou a agenda da família real e superou a irmã, princesa Anne, em mais de cento e vinte aparições.",
                "commentary": "O balanço anual da família real britânica divulgado em 31 de dezembro de 2026 coloca o rei Charles III no topo das atividades oficiais após cumprir 573 compromissos ao longo do ano. A marca representa o período mais intenso do monarca em pelo menos uma década e supera a princesa Anne, que liderou a lista em 2025 e registrou 452 participações neste ciclo.\n\nO desempenho chamou atenção porque Charles manteve o ritmo público mesmo enquanto segue em tratamento oncológico. Para analistas da monarquia britânica, o volume de agendas reforça a imagem de continuidade institucional da Coroa no encerramento de 2026 e prepara o terreno para os compromissos oficiais previstos ao longo de 2027."
            },
            "fr": {
                "title": "Le roi Charles III achève 2026 comme le membre le plus actif de la royauté britannique avec 573 engagements",
                "snippet": "Malgré la poursuite de son traitement médical, le monarque britannique a dominé le classement annuel devant sa sœur la princesse Anne avec plus de cent vingt apparitions d'avance.",
                "commentary": "Le bilan annuel de la famille royale britannique publié le 31 décembre 2026 place le roi Charles III en tête de l'activité officielle avec 573 engagements accomplis durant l'année. Ce total constitue son rythme le plus soutenu depuis au moins une décennie et dépasse nettement la princesse Anne, qui occupait la première place en 2025 et a comptabilisé 452 sorties sur la même période.\n\nCe résultat retient particulièrement l'attention car le souverain a tenu cette cadence soutenue tout en poursuivant son traitement contre le cancer. Les observateurs britanniques y voient une démonstration de constance et de sens du devoir, destinée à consolider la présence publique de la Couronne à l'approche de l'année 2027."
            },
        },
        "sources": [
            {
                "title": "King Charles just put in a proper shift - and now Harry and Meghan need to stop looking back",
                "sourceUrl": "https://www.express.co.uk/news/royal/2277963/king-charles-harry-meghan",
                "snippet": "In 2026, King Charles carried out 573 engagements, his busiest year in at least a decade, outpacing Princess Anne who completed 452.",
                "imageUrl": "",
                "publishedIso": "2026-12-31T14:00:00+00:00",
                "sourceName": "Daily Express",
                "outletGroup": "express",
                "category": "royalty",
                "sourceLang": "en",
                "translations": {
                    "es": {"title": "Carlos III lidera la actividad real de 2026 con 573 compromisos", "snippet": "El rey completó 573 actos oficiales en su año más intenso en una década, por delante de los 452 de la princesa Ana."},
                    "en": {"title": "King Charles tops 2026 royal duties with 573 engagements", "snippet": "In 2026, King Charles carried out 573 engagements, his busiest year in at least a decade, outpacing Princess Anne who completed 452."},
                    "pt": {"title": "Rei Charles lidera agenda real de 2026 com 573 compromissos", "snippet": "O monarca cumpriu 573 atos oficiais no ano mais movimentado em uma década, à frente dos 452 da princesa Anne."},
                    "fr": {"title": "Le roi Charles domine l'agenda royal de 2026 avec 573 engagements", "snippet": "Le monarque a assuré 573 apparitions officielles en 2026, devançant la princesse Anne qui en totalise 452."}
                }
            },
            {
                "title": "King Charles Named The Hardest-Working Royal Of 2026",
                "sourceUrl": "https://www.wonderwall.com/celebrity/royals/king-charles-hardest-working-royal-2026-cancer-beating-princess-anne/",
                "snippet": "King Charles III carried out 573 engagements in 2026 despite ongoing cancer treatment, finishing more than 120 ahead of Princess Anne's 452.",
                "imageUrl": "",
                "publishedIso": "2026-12-31T18:00:00+00:00",
                "sourceName": "Wonderwall",
                "outletGroup": "wonderwall",
                "category": "royalty",
                "sourceLang": "en",
                "translations": {
                    "es": {"title": "Carlos III es nombrado el miembro más trabajador de la realeza en 2026", "snippet": "El rey sumó 573 actos pese a seguir en tratamiento y superó por más de 120 a la princesa Ana."},
                    "en": {"title": "King Charles Named The Hardest-Working Royal Of 2026", "snippet": "King Charles III carried out 573 engagements in 2026 despite ongoing cancer treatment, finishing more than 120 ahead of Princess Anne's 452."},
                    "pt": {"title": "Charles III é apontado como o membro mais atuante da realeza em 2026", "snippet": "O rei acumulou 573 compromissos mesmo em tratamento, superando a princesa Anne em mais de 120."},
                    "fr": {"title": "Charles III désigné membre le plus actif de la royauté en 2026", "snippet": "Le roi a accompli 573 engagements malgré son traitement, devançant la princesse Anne de plus de 120 sorties."}
                }
            },
        ],
    },
    {
        "id": "william-kate-2026-highlights-video-three-children",
        "status": "verified",
        "publishable": True,
        "primaryCategory": "royalty",
        "categories": ["royalty"],
        "independentOutletCount": 2,
        "outletGroups": ["hellomagazine", "reallyrather"],
        "languagesFound": ["en"],
        "latestPublishedAt": "2026-12-30T17:38:00+00:00",
        "imageUrl": "",
        "referenceTitle": "Prince William and Princess Kate share 2026 highlight reel with George, Charlotte and Louis",
        "translations": {
            "es": {
                "title": "El príncipe Guillermo y la princesa Catalina despiden 2026 con un video inédito junto a sus tres hijos",
                "snippet": "Los príncipes de Gales compartieron en Instagram un montaje con fotografías nunca vistas de su año familiar y agradecieron el apoyo recibido durante el cierre de diciembre.",
                "commentary": "El príncipe Guillermo y la princesa Catalina cerraron 2026 con un video conmemorativo difundido el 30 de diciembre en su cuenta oficial de Instagram. El montaje recorre algunos de los momentos más especiales del año para los príncipes de Gales e incluye fotografías inéditas de sus hijos Jorge, Carlota y Luis, entre ellas escenas del concierto navideño de villancicos en Westminster y la postal oficial de temporada.\n\nEn el mensaje que acompaña las imágenes, la pareja agradeció a todas las personas que hicieron de 2026 un periodo inolvidable. La publicación llega tras un calendario cargado de actos públicos y solidarios en el Reino Unido y en el extranjero, consolidando el tono cercano y familiar que ambos han querido imprimir a su comunicación digital durante los últimos doce meses."
            },
            "en": {
                "title": "Prince William and Princess Kate wrap up 2026 with a new highlight video featuring their three children",
                "snippet": "The Prince and Princess of Wales posted an Instagram montage with never-before-seen family photos from across 2026 and thanked supporters for an incredible year.",
                "commentary": "Prince William and Princess Kate closed out 2026 on December 30 with a heartfelt highlight video shared on their official Instagram account. The montage revisits key milestones from a packed year for the Prince and Princess of Wales and unveils never-before-seen photographs alongside Prince George, Princess Charlotte, and Prince Louis, culminating with scenes from the Westminster carol concert and their official Christmas card.\n\nIn the caption, the couple thanked supporters for making 2026 an unforgettable year both personally and professionally. The retrospective reflects a steadier public chapter for the Wales household, blending high-profile royal engagements with intimate family snapshots that quickly drew warm reactions from followers looking ahead to 2027."
            },
            "pt": {
                "title": "Príncipe William e princesa Kate encerram 2026 com vídeo inédito ao lado dos três filhos",
                "snippet": "Os príncipes de Gales publicaram no Instagram uma retrospectiva com fotos nunca vistas em família e agradeceram o carinho do público em 2026.",
                "commentary": "O príncipe William e a princesa Kate encerraram o ano de 2026 com um vídeo de retrospectiva divulgado em 30 de dezembro na conta oficial do casal no Instagram. A montagem reúne momentos marcantes da agenda pública e imagens inéditas ao lado de George, Charlotte e Louis, incluindo registros do concerto de Natal em Westminster e o cartão oficial da família.\n\nNa legenda, os príncipes de Gales agradeceram a todos que tornaram 2026 um ano tão especial tanto na vida pessoal quanto nos compromissos oficiais. A postagem reforça o tom acolhedor adotado pelo casal nas redes sociais e gerou ampla repercussão entre seguidores que já acompanham os próximos passos previstos para 2027."
            },
            "fr": {
                "title": "Le prince William et la princesse Kate concluent 2026 avec une vidéo inédite entourés de leurs trois enfants",
                "snippet": "Le prince et la princesse de Galles ont publié sur Instagram un montage mêlant clichés familiaux inédits et temps forts de leur année 2026.",
                "commentary": "Le prince William et la princesse Kate ont tourné la page de 2026 le 30 décembre avec une vidéo rétrospective publiée sur leur compte Instagram officiel. Le montage rassemble les instants marquants de leur année chargée et dévoile des photos inédites de George, Charlotte et Louis, jusqu'aux images du concert de Noël à Westminster et de leur carte de vœux officielle.\n\nDans leur message, le couple a remercié toutes les personnes ayant contribué à faire de 2026 une année exceptionnelle. Ce bilan illustré prolonge l'approche chaleureuse et accessible choisie par les princes de Galles dans leur communication en ligne, suscitant de nombreuses réactions positives avant le début de 2027."
            },
        },
        "sources": [
            {
                "title": "Prince William and Kate Middleton wrap up 2026 in new video with George, Charlotte and Louis",
                "sourceUrl": "https://www.hellomagazine.com/royalty/943739/prince-william-princess-kate-best-moments-2026/",
                "snippet": "The Prince and Princess of Wales recounted their busy year, sharing never-before-seen photos on Instagram with their three children.",
                "imageUrl": "",
                "publishedIso": "2026-12-30T17:38:00+00:00",
                "sourceName": "HELLO! Magazine",
                "outletGroup": "hellomagazine",
                "category": "royalty",
                "sourceLang": "en",
                "translations": {
                    "es": {"title": "Guillermo y Catalina cierran 2026 en video con Jorge, Carlota y Luis", "snippet": "Los príncipes de Gales compartieron fotos inéditas en Instagram junto a sus tres hijos."},
                    "en": {"title": "Prince William and Kate Middleton wrap up 2026 in new video with George, Charlotte and Louis", "snippet": "The Prince and Princess of Wales recounted their busy year, sharing never-before-seen photos on Instagram with their three children."},
                    "pt": {"title": "William e Kate encerram 2026 em vídeo com George, Charlotte e Louis", "snippet": "Os príncipes de Gales divulgaram fotos inéditas no Instagram ao lado dos três filhos."},
                    "fr": {"title": "William et Kate concluent 2026 en vidéo avec George, Charlotte et Louis", "snippet": "Le couple royal a partagé des clichés inédits sur Instagram avec ses trois enfants."}
                }
            },
            {
                "title": "Kelpies, Three Peaks and an Earthshot Night in Mumbai: William and Kate Post Their 2026 Highlight Reel",
                "sourceUrl": "https://www.reallyrather.com/kelpies-three-peaks-and-an-earthshot-night-in-mumbai-william-and-kate-post-their-2026-highlight-reel/",
                "snippet": "On December 30, the couple posted a video montage of their 2026 highlights thanking everyone who made the year special.",
                "imageUrl": "",
                "publishedIso": "2026-12-30T19:00:00+00:00",
                "sourceName": "Really Rather",
                "outletGroup": "reallyrather",
                "category": "royalty",
                "sourceLang": "en",
                "translations": {
                    "es": {"title": "Guillermo y Catalina publican su resumen audiovisual de 2026", "snippet": "El video publicado el 30 de diciembre agradece a quienes hicieron especial el año."},
                    "en": {"title": "William and Kate Post Their 2026 Highlight Reel", "snippet": "On December 30, the couple posted a video montage of their 2026 highlights thanking everyone who made the year special."},
                    "pt": {"title": "William e Kate publicam retrospectiva em vídeo de 2026", "snippet": "O vídeo de 30 de dezembro agradece a todos que tornaram o ano especial."},
                    "fr": {"title": "William et Kate publient leur rétrospective vidéo de 2026", "snippet": "La vidéo du 30 décembre remercie toutes les personnes ayant marqué l'année."}
                }
            },
        ],
    },
    {
        "id": "diane-von-furstenberg-80th-birthday-new-years-eve-2026",
        "status": "verified",
        "publishable": True,
        "primaryCategory": "entertainment",
        "categories": ["entertainment"],
        "independentOutletCount": 2,
        "outletGroups": ["hellomagazine", "unn"],
        "languagesFound": ["en"],
        "latestPublishedAt": "2026-12-31T23:24:00+00:00",
        "imageUrl": "",
        "referenceTitle": "Diane von Fürstenberg celebrates 80th birthday on New Year's Eve 2026",
        "translations": {
            "es": {
                "title": "Diane von Fürstenberg celebra sus 80 años en Nochevieja con un mensaje sobre sabiduría y magia",
                "snippet": "La diseñadora belga-estadounidense marcó la entrada a su novena década desde el mar, agradeciendo la vida, el amor y el regreso de su marca a la Semana de la Moda de Nueva York.",
                "commentary": "La legendaria diseñadora Diane von Fürstenberg festejó su octogésimo cumpleaños este 31 de diciembre de 2026 con un par de autorretratos frente al espejo tomados tras nadar en el mar. Fiel a su tradición de Nochevieja, compartió en Instagram las tres palabras que guiaron su mensaje hacia el nuevo año, centradas en la sabiduría, la imaginación y la magia, provocando una ola de felicitaciones de amigas, celebridades y su nieta Talita.\n\nEl aniversario llega en un momento de renovación creativa para la casa de moda que saltó a la fama mundial en 1974 gracias al icónico vestido cruzado. Durante 2026, la firma nombró a Henry Zankov como nuevo director creativo y regresó a la Semana de la Moda de Nueva York tras casi una década de ausencia, sumando un nuevo capítulo a más de cincuenta años de influencia cultural y filantropía."
            },
            "en": {
                "title": "Diane von Fürstenberg celebrates her 80th birthday on New Year's Eve with a message of gratitude",
                "snippet": "The iconic designer stepped into her ninth decade with sunlit mirror selfies and reflected on wisdom, imagination, and her fashion house's New York Fashion Week comeback.",
                "commentary": "Fashion icon Diane von Fürstenberg marked her 80th birthday on December 31, 2026, by sharing candid mirror selfies taken aboard a yacht right after a swim in the ocean. Continuing her New Year's Eve tradition, she chose three guiding words for the message, highlighting wisdom, imagination, and magic while thanking loved ones for decades of love, family, and adventure.\n\nThe milestone caps an energizing year for the designer whose wrap dress revolutionized global wardrobes in 1974. Over the course of 2026, her eponymous label appointed Henry Zankov as creative director and returned to New York Fashion Week after nearly a ten-year hiatus, demonstrating how her creative legacy continues to evolve while she enters a vibrant ninth decade."
            },
            "pt": {
                "title": "Diane von Fürstenberg comemora 80 anos no Réveillon com mensagem de gratidão e renovação",
                "snippet": "A estilista celebrou a chegada à nona década com fotos à beira-mar e destacou o retorno da sua grife à Semana de Moda de Nova York em 2026.",
                "commentary": "A icônica estilista Diane von Fürstenberg comemorou seus 80 anos em 31 de dezembro de 2026 publicando autorretratos espontâneos feitos após um mergulho no mar. Mantendo o ritual de fim de ano, ela compartilhou no Instagram as palavras sabedoria, imaginação e magia para resumir sua gratidão pela vida, pela família e pelas experiências acumuladas ao longo das décadas.\n\nA data especial coroa um ano de renovação para a marca que conquistou o mundo em 1974 com o célebre vestido envelope. Em 2026, a grife nomeou Henry Zankov como novo diretor criativo e voltou às passarelas da Semana de Moda de Nova York depois de quase dez anos, reafirmando sua relevância cultural e criativa no cenário internacional."
            },
            "fr": {
                "title": "Diane von Fürstenberg fête ses 80 ans à la Saint-Sylvestre avec un message empreint de gratitude",
                "snippet": "La créatrice célèbre son entrée dans sa neuvième décennie face à la mer et revient sur une année marquée par le retour de sa maison à New York.",
                "commentary": "La célèbre créatrice Diane von Fürstenberg a fêté son quatre-vingtième anniversaire le 31 décembre 2026 en publiant des autoportraits pris après une baignade en mer. Fidèle à son rituel du Nouvel An, elle a retenu trois mots pour guider son message sur Instagram, célébrant la sagesse, l'imagination et la magie tout en remerciant ses proches pour l'amour et les aventures partagées.\n\nCet anniversaire vient couronner une année particulièrement dynamique pour la maison rendue célèbre en 1974 par la robe portefeuille. En 2026, la marque a nommé Henry Zankov à la direction artistique et a fait son retour à la Fashion Week de New York après près d'une décennie d'absence, confirmant la vitalité durable de son héritage."
            },
        },
        "sources": [
            {
                "title": "Diane von Fürstenberg celebrates 80th birthday in striking purple swimsuit photos",
                "sourceUrl": "https://www.hellomagazine.com/us/943929/diane-von-furstenberg-celebrates-80th-birthday-in-striking-purple-swimsuit-photos/",
                "snippet": "The legendary fashion designer celebrated her 80th birthday on December 31, 2026, sharing sunlit swimsuit selfies and reflecting on wisdom, imagination and magic.",
                "imageUrl": "",
                "publishedIso": "2026-12-31T23:24:00+00:00",
                "sourceName": "HELLO! Magazine",
                "outletGroup": "hellomagazine",
                "category": "entertainment",
                "sourceLang": "en",
                "translations": {
                    "es": {"title": "Diane von Fürstenberg celebra sus 80 años en Nochevieja", "snippet": "La diseñadora compartió fotos en Instagram agradeciendo la sabiduría, imaginación y magia de sus décadas."},
                    "en": {"title": "Diane von Fürstenberg celebrates 80th birthday in striking purple swimsuit photos", "snippet": "The legendary fashion designer celebrated her 80th birthday on December 31, 2026, sharing sunlit swimsuit selfies and reflecting on wisdom, imagination and magic."},
                    "pt": {"title": "Diane von Fürstenberg comemora 80 anos com fotos no mar", "snippet": "A estilista celebrou o aniversário em 31 de dezembro refletindo sobre sabedoria, imaginação e magia."},
                    "fr": {"title": "Diane von Fürstenberg célèbre ses 80 ans en photos au soleil", "snippet": "La créatrice a fêté son anniversaire le 31 décembre en évoquant la sagesse, l'imagination et la magie."}
                }
            },
            {
                "title": "Legendary designer Diane von Furstenberg is nearing her 80th birthday with swimsuit photos",
                "sourceUrl": "https://unn.ua/en/news/legendary-designer-diane-von-furstenberg-is-nearing-her-80th-birthday-with-swimsuit-photos",
                "snippet": "In 2026 her fashion brand named Henry Zankov creative director and returned to New York Fashion Week after nearly a decade.",
                "imageUrl": "",
                "publishedIso": "2026-12-30T15:05:00+00:00",
                "sourceName": "UNN",
                "outletGroup": "unn",
                "category": "entertainment",
                "sourceLang": "en",
                "translations": {
                    "es": {"title": "Diane von Fürstenberg llega a los 80 años en pleno renacer de su marca", "snippet": "Su firma nombró a Henry Zankov como director creativo y volvió a Nueva York tras casi una década."},
                    "en": {"title": "Legendary designer Diane von Furstenberg is nearing her 80th birthday", "snippet": "In 2026 her fashion brand named Henry Zankov creative director and returned to New York Fashion Week after nearly a decade."},
                    "pt": {"title": "Estilista chega aos 80 anos após retorno da marca a Nova York", "snippet": "A grife nomeou Henry Zankov como diretor criativo em 2026 após quase dez anos fora das passarelas."},
                    "fr": {"title": "La créatrice approche des 80 ans après le retour de sa maison à New York", "snippet": "En 2026 sa marque a nommé Henry Zankov à la direction artistique après presque dix ans d'absence."}
                }
            },
        ],
    },
    {
        "id": "amelia-gray-hamlin-engaged-nicolai-marciano-december-2026",
        "status": "verified",
        "publishable": True,
        "primaryCategory": "entertainment",
        "categories": ["entertainment"],
        "independentOutletCount": 2,
        "outletGroups": ["hola", "tmz"],
        "languagesFound": ["en"],
        "latestPublishedAt": "2026-12-31T19:18:00+00:00",
        "imageUrl": "https://imagez.tmz.com/image/f2/4by3/2026/12/30/f25765424cb74913bacea853958d4877_md.jpg",
        "referenceTitle": "Amelia Gray Hamlin engaged to Guess heir Nicolai Marciano",
        "translations": {
            "es": {
                "title": "La modelo Amelia Gray Hamlin se compromete con Nicolai Marciano en una sorpresa frente al mar",
                "snippet": "La hija de Lisa Rinna y Harry Hamlin anunció en redes sociales su compromiso con el ejecutivo de Guess, a quien conoce desde hace unos quince años.",
                "commentary": "La modelo Amelia Gray Hamlin, hija de los actores Lisa Rinna y Harry Hamlin, cerró 2026 anunciando su compromiso con el ejecutivo de moda Nicolai Marciano, heredero de la casa Guess. La noticia se hizo pública mediante una serie de fotografías y videos de la propuesta en la playa, donde la joven describió la jornada como el mejor día de su vida y bromeó sobre su asombro al no imaginar la sorpresa.\n\nAunque ambos oficializaron su noviazgo en la alfombra roja de GQ Men of the Year en noviembre de 2025 en Los Ángeles, se conocen desde hace alrededor de quince años por círculos familiares y de la moda. Figuras como Bella Hadid, Gigi Hadid, Naomi Campbell y su hermana Delilah Belle celebraron rápidamente el anuncio en comentarios durante la víspera de Año Nuevo."
            },
            "en": {
                "title": "Model Amelia Gray Hamlin gets engaged to Guess executive Nicolai Marciano on the beach",
                "snippet": "Lisa Rinna and Harry Hamlin's younger daughter shared surprise proposal photos on Instagram with her partner of more than a year whom she has known for roughly 15 years.",
                "commentary": "Model Amelia Gray Hamlin, the younger daughter of Lisa Rinna and Harry Hamlin, is ringing in the new year engaged to Guess executive Nicolai Marciano. On December 30 and 31, 2026, she shared a carousel of candid beach proposal photos and videos on Instagram, calling it the best day of her life while laughing about how completely caught off guard she was by the ring.\n\nThe couple made their official red carpet debut at the GQ Men of the Year party in Los Angeles in November 2025, though their families have crossed paths for about fifteen years. Following the announcement, congratulatory messages poured in from sister Delilah Belle Hamlin along with fashion figures including Bella Hadid, Gigi Hadid, and Naomi Campbell."
            },
            "pt": {
                "title": "Modelo Amelia Gray Hamlin fica noiva de Nicolai Marciano em pedido surpresa na praia",
                "snippet": "A filha de Lisa Rinna e Harry Hamlin divulgou fotos do anel nas redes sociais com o executivo da Guess que conhece há cerca de quinze anos.",
                "commentary": "A modelo Amelia Gray Hamlin, filha dos atores Lisa Rinna e Harry Hamlin, encerra 2026 noiva de Nicolai Marciano, executivo e herdeiro da marca Guess. O anúncio ganhou força nas redes sociais com uma galeria de fotos e vídeos do pedido romântico na praia, momento descrito por ela como o melhor dia de sua vida e marcado pelo bom humor diante da surpresa.\n\nO casal estreou oficialmente no tapete vermelho em novembro de 2025 durante o evento GQ Men of the Year em Los Angeles, mas mantém laços de convivência há aproximadamente quinze anos. Logo após a publicação, nomes do universo da moda como Bella Hadid, Gigi Hadid e Naomi Campbell, além da irmã Delilah Belle, deixaram mensagens de celebração."
            },
            "fr": {
                "title": "La mannequin Amelia Gray Hamlin se fiance avec Nicolai Marciano lors d'une demande surprise à la plage",
                "snippet": "La fille de Lisa Rinna et Harry Hamlin a partagé les clichés de ses fiançailles avec le dirigeant de Guess qu'elle connaît depuis environ quinze ans.",
                "commentary": "La mannequin Amelia Gray Hamlin, fille cadette de Lisa Rinna et Harry Hamlin, termine l'année 2026 fiancée à Nicolai Marciano, dirigeant et héritier de la maison Guess. Elle a dévoilé la nouvelle sur Instagram à travers une série de photos et de vidéos de la demande sur la plage, qualifiant l'instant de plus beau jour de sa vie tout en s'amusant de son effet de surprise.\n\nSi le couple a officialisé sa relation sur le tapis rouge des GQ Men of the Year en novembre 2025 à Los Angeles, leurs deux histoires se croisent depuis une quinzaine d'années. Peu après l'annonce, Bella Hadid, Gigi Hadid, Naomi Campbell et sa sœur Delilah Belle se sont empressées de féliciter les futurs mariés."
            },
        },
        "sources": [
            {
                "title": "Amelia Gray Hamlin is getting married! Model is engaged to Guess heir Nicolai Marciano",
                "sourceUrl": "https://www.hola.com/us/celebrities/20261231943912/amelia-gray-hamlin-getting-married-guess-heir-nicolai-marciano/",
                "snippet": "The model said yes to a surprise beach proposal and drew congratulations from Bella Hadid, Gigi Hadid and Naomi Campbell.",
                "imageUrl": "",
                "publishedIso": "2026-12-31T19:18:00+00:00",
                "sourceName": "HOLA! USA",
                "outletGroup": "hola",
                "category": "entertainment",
                "sourceLang": "en",
                "translations": {
                    "es": {"title": "Amelia Gray Hamlin se compromete con Nicolai Marciano", "snippet": "La modelo aceptó una propuesta sorpresa en la playa y recibió felicitaciones del mundo de la moda."},
                    "en": {"title": "Amelia Gray Hamlin is getting married! Model is engaged to Guess heir Nicolai Marciano", "snippet": "The model said yes to a surprise beach proposal and drew congratulations from Bella Hadid, Gigi Hadid and Naomi Campbell."},
                    "pt": {"title": "Amelia Gray Hamlin anuncia noivado com Nicolai Marciano", "snippet": "A modelo aceitou um pedido surpresa na praia e recebeu parabéns de nomes da moda."},
                    "fr": {"title": "Amelia Gray Hamlin se fiance avec Nicolai Marciano", "snippet": "La mannequin a dit oui lors d'une demande surprise sur la plage."}
                }
            },
            {
                "title": "Lisa Rinna's Daughter Amelia Gray Hamlin Engaged to Nicolai Marciano",
                "sourceUrl": "https://www.tmz.com/2026/12/30/amelia-gray-hamlin-engaged-to-nicolai-marciano/",
                "snippet": "The 25-year-old model shared photos and videos of her engagement to the 31-year-old Guess Inc. executive after debuting in November 2025.",
                "imageUrl": "https://imagez.tmz.com/image/f2/4by3/2026/12/30/f25765424cb74913bacea853958d4877_md.jpg",
                "publishedIso": "2026-12-30T20:00:00+00:00",
                "sourceName": "TMZ",
                "outletGroup": "tmz",
                "category": "entertainment",
                "sourceLang": "en",
                "translations": {
                    "es": {"title": "Hija de Lisa Rinna se compromete con ejecutivo de Guess", "snippet": "Amelia Gray Hamlin compartió imágenes del anillo junto a Nicolai Marciano."},
                    "en": {"title": "Lisa Rinna's Daughter Amelia Gray Hamlin Engaged to Nicolai Marciano", "snippet": "The 25-year-old model shared photos and videos of her engagement to the 31-year-old Guess Inc. executive after debuting in November 2025."},
                    "pt": {"title": "Filha de Lisa Rinna fica noiva de executivo da Guess", "snippet": "Amelia Gray Hamlin exibiu o anel ao lado de Nicolai Marciano nas redes."},
                    "fr": {"title": "La fille de Lisa Rinna fiancée à un dirigeant de Guess", "snippet": "Amelia Gray Hamlin a partagé les photos de sa bague avec Nicolai Marciano."}
                }
            },
        ],
    },
    {
        "id": "timothee-chalamet-kylie-jenner-aspen-ski-outing-2026",
        "status": "verified",
        "publishable": True,
        "primaryCategory": "entertainment",
        "categories": ["entertainment"],
        "independentOutletCount": 2,
        "outletGroups": ["cosmopolitan", "harpersbazaar"],
        "languagesFound": ["en"],
        "latestPublishedAt": "2026-12-31T14:25:00+00:00",
        "imageUrl": "",
        "referenceTitle": "Timothée Chalamet and Kylie Jenner spend New Year's week skiing in Aspen",
        "translations": {
            "es": {
                "title": "Timothée Chalamet y Kylie Jenner despiden el año esquiando juntos en Aspen con conjuntos a juego",
                "snippet": "La pareja aprovechó el cierre de diciembre en Colorado junto a amigos cercanos, pocos días después de que el actor cumpliera 31 años.",
                "commentary": "Timothée Chalamet y Kylie Jenner cerraron 2026 disfrutando de la nieve en Aspen, Colorado, acompañados por un grupo de amigos cercanos. Durante la escapada invernal, ambos llamaron la atención al recorrer las pistas con atuendos coordinados en tonos rosados, mientras que por la noche Jenner volvió a ser comentada por su estilismo de invierno en las calles del centro turístico.\n\nEl viaje llega pocos días después del cumpleaños número 31 del protagonista de Dune y confirma la integración del actor en las celebraciones decembrinas de la familia Jenner. A lo largo del último trimestre del año, Chalamet y Jenner han multiplicado sus apariciones relajadas en privado y ante las cámaras, despidiendo el calendario con una de las postales más comentadas de la temporada."
            },
            "en": {
                "title": "Timothée Chalamet and Kylie Jenner ring out 2026 with a coordinated Aspen ski getaway",
                "snippet": "The couple hit the slopes in Colorado with friends including the Biebers, days after Chalamet celebrated his 31st birthday.",
                "commentary": "Timothée Chalamet and Kylie Jenner spent the final days of 2026 unwinding in Aspen, Colorado, joined by a circle of friends that included Hailey and Justin Bieber. The couple drew plenty of attention on the mountain after stepping out in matching pink ski outfits, followed by headline-grabbing evening dinner looks around the snow-covered resort town.\n\nThe winter escape arrives right after Chalamet celebrated his 31st birthday and caps a cozy holiday stretch for the pair, who have increasingly leaned into low-key family traditions over the past season. Their relaxed appearances in Aspen closed out one of Hollywood's most closely watched celebrity romances of 2026."
            },
            "pt": {
                "title": "Timothée Chalamet e Kylie Jenner encerram 2026 esquiando juntos em Aspen com looks combinando",
                "snippet": "O casal aproveitou o inverno no Colorado ao lado de amigos próximos poucos dias após o aniversário de 31 anos do ator.",
                "commentary": "Timothée Chalamet e Kylie Jenner passaram os últimos dias de 2026 descansando nas montanhas de Aspen, no Colorado, acompanhados por um grupo de amigos. Durante a estadia na neve, o casal chamou atenção ao circular pelas pistas com trajes de esqui combinando em tons de rosa, além de produções elegantes para os jantares noturnos no destino.\n\nA viagem acontece logo depois de Chalamet completar 31 anos e consolida uma temporada marcada por encontros familiares e celebrações discretas ao lado do clã Jenner. As imagens do passeio encerram o ano reforçando a presença constante dos dois entre os casais mais acompanhados da cultura pop em 2026."
            },
            "fr": {
                "title": "Timothée Chalamet et Kylie Jenner terminent 2026 sur les pistes d'Aspen en tenues assorties",
                "snippet": "Le couple a profité de la fin décembre dans le Colorado avec des amis, quelques jours après le trente et unième anniversaire de l'acteur.",
                "commentary": "Timothée Chalamet et Kylie Jenner ont profité des derniers jours de 2026 pour s'offrir une parenthèse hivernale à Aspen, dans le Colorado, entourés de plusieurs amis proches. Sur les pistes enneigées, le couple a attiré tous les regards en portant des tenues de ski roses coordonnées, avant d'être aperçu dans les rues de la station lors de soirées très commentées.\n\nCette escapade survient peu après le trente et unième anniversaire de l'acteur et vient conclure une saison festive particulièrement soudée. De plus en plus à l'aise lors de sorties communes loin des tapis rouges, les deux personnalités referment ainsi l'une des romances les plus suivies de l'année 2026."
            },
        },
        "sources": [
            {
                "title": "Timothée Chalamet and Kylie Jenner Were Spotted Skiing in Matching Pink Outfits",
                "sourceUrl": "https://www.cosmopolitan.com/entertainment/celebs/a74816779/timothee-chalamet-kylie-jenner-holidays-2026/",
                "snippet": "The couple spent the end of December skiing together in Aspen with friends while wearing coordinated pink looks.",
                "imageUrl": "",
                "publishedIso": "2026-12-30T13:01:00+00:00",
                "sourceName": "Cosmopolitan",
                "outletGroup": "cosmopolitan",
                "category": "entertainment",
                "sourceLang": "en",
                "translations": {
                    "es": {"title": "Chalamet y Jenner esquían juntos en Aspen con conjuntos rosados", "snippet": "La pareja despidió diciembre en las pistas de Colorado junto a sus amigos."},
                    "en": {"title": "Timothée Chalamet and Kylie Jenner Were Spotted Skiing in Matching Pink Outfits", "snippet": "The couple spent the end of December skiing together in Aspen with friends while wearing coordinated pink looks."},
                    "pt": {"title": "Chalamet e Jenner esquiam em Aspen com roupas rosas combinando", "snippet": "O casal curtiu o fim de dezembro nas pistas do Colorado com amigos."},
                    "fr": {"title": "Chalamet et Jenner skient à Aspen en tenues roses assorties", "snippet": "Le couple a passé la fin décembre dans le Colorado avec des amis."}
                }
            },
            {
                "title": "Kylie Jenner Proves an LBD Transcends Seasons in Aspen with Timothée Chalamet",
                "sourceUrl": "https://www.harpersbazaar.com/celebrity/latest/a74823145/kylie-jenner-aspen-style-leather-minidress-timothee-chalamet-photos/",
                "snippet": "Jenner has been spending time in the Colorado ski town with boyfriend Timothée Chalamet and friends including the Biebers.",
                "imageUrl": "",
                "publishedIso": "2026-12-31T14:25:00+00:00",
                "sourceName": "Harper's Bazaar",
                "outletGroup": "harpersbazaar",
                "category": "entertainment",
                "sourceLang": "en",
                "translations": {
                    "es": {"title": "Kylie Jenner y Timothée Chalamet disfrutan de cenas invernales en Aspen", "snippet": "Ambos pasaron la semana de fin de año en Colorado junto a amigos cercanos."},
                    "en": {"title": "Kylie Jenner's Aspen style with Timothée Chalamet", "snippet": "Jenner has been spending time in the Colorado ski town with boyfriend Timothée Chalamet and friends including the Biebers."},
                    "pt": {"title": "Estilo de Kylie Jenner em Aspen ao lado de Timothée Chalamet", "snippet": "O casal passou os últimos dias do ano na estação de esqui no Colorado."},
                    "fr": {"title": "Le style hivernal de Kylie Jenner à Aspen avec Timothée Chalamet", "snippet": "Le couple a profité de la station de ski du Colorado avec ses amis."}
                }
            },
        ],
    },
    {
        "id": "siphonops-maria-new-caecilian-amphibian-brazil-museum-1902",
        "status": "verified",
        "publishable": True,
        "primaryCategory": "curiosities",
        "categories": ["curiosities"],
        "independentOutletCount": 3,
        "outletGroups": ["sciencedaily", "fapesp", "infobae"],
        "languagesFound": ["en", "es"],
        "latestPublishedAt": "2026-12-31T17:00:00+00:00",
        "imageUrl": "",
        "referenceTitle": "New legless amphibian species Siphonops maria identified in Brazil after hiding in museums since 1902",
        "translations": {
            "es": {
                "title": "Descubren en Brasil un anfibio subterráneo que llevaba más de 120 años mal clasificado en museos",
                "snippet": "Bautizada como Siphonops maria en homenaje al nombre más común de Brasil, la especie fue confundida con otro anfibio sin patas desde 1902.",
                "commentary": "Un equipo científico en Brasil describió formalmente una nueva especie de cecilia subterránea llamada Siphonops maria tras analizar ejemplares guardados en colecciones históricas desde 1902. A simple vista recuerda a una pequeña serpiente ciega o a una lombriz robusta, pero en realidad es un anfibio sin patas que vive bajo tierra en la región de Río de Janeiro y percibe su entorno mediante órganos sensoriales en la cabeza.\n\nGracias a estudios genéticos y tomografías computarizadas de alta resolución, los investigadores demostraron que varios especímenes estaban etiquetados por error como Siphonops hardyi desde hace más de un siglo. Además de reorganizar tres especies del antiguo género Luetkenotyphlus dentro de Siphonops, el hallazgo recuerda cuánto tesoro biológico sigue oculto en los estantes de los museos."
            },
            "en": {
                "title": "Mysterious legless amphibian in Brazil identified as a new species after hiding in museums since 1902",
                "snippet": "Named Siphonops maria after Brazil's most popular name, the underground caecilian had been misclassified as another species for more than 120 years.",
                "commentary": "Researchers in Brazil have identified a new species of underground, snake-like amphibian named Siphonops maria after re-examining museum specimens collected as far back as 1902. Though often mistaken for blind snakes or giant earthworms, caecilians are legless amphibians that burrow through soil with their heads and navigate using specialized sensory organs.\n\nBy combining DNA analysis, external morphology, and high-resolution CT scans, scientists discovered that historic specimens from Rio de Janeiro had been mislabeled as Siphonops hardyi for more than a century. The study also reclassified the genus Luetkenotyphlus into Siphonops and highlighted two additional populations in southeastern Brazil that could eventually prove to be undescribed species."
            },
            "pt": {
                "title": "Novo anfíbio subterrâneo é identificado no Brasil após ficar mais de 120 anos mal classificado em museus",
                "snippet": "Batizada de Siphonops maria em homenagem ao nome mais popular do país, a cecília era confundida com outra espécie desde 1902.",
                "commentary": "Pesquisadores no Brasil descreveram oficialmente uma nova espécie de anfíbio subterrâneo sem patas batizada de Siphonops maria após revisar exemplares preservados em museus desde 1902. Embora lembre uma cobra-cega ou uma grande minhoca, o animal é uma cecília que escava túneis sob o solo do Rio de Janeiro e se orienta com órgãos sensoriais na cabeça.\n\nCom o uso de análises genéticas, morfologia externa e tomografia computadorizada de alta resolução, o grupo comprovou que os espécimes estavam rotulados por engano como Siphonops hardyi havia mais de um século. O trabalho também realocou três espécies antes ligadas ao gênero Luetkenotyphlus para Siphonops e reforça o valor científico dos acervos históricos."
            },
            "fr": {
                "title": "Un amphibien souterrain identifié au Brésil après plus de 120 ans d'erreur de classement dans les musées",
                "snippet": "Baptisée Siphonops maria en hommage au prénom le plus répandu du Brésil, cette cécilie était confondue avec une autre espèce depuis 1902.",
                "commentary": "Des scientifiques brésiliens ont officiellement décrit une nouvelle espèce d'amphibien souterrain sans pattes, nommée Siphonops maria, en réexaminant des spécimens conservés dans des musées depuis 1902. Souvent confondues avec des serpents aveugles ou de gros vers, les cécilies vivent sous terre dans la région de Rio de Janeiro et se repèrent grâce à des organes sensoriels situés sur la tête.\n\nEn combinant analyses génétiques et tomographies à haute résolution, l'équipe a établi que plusieurs individus étaient rangés à tort sous le nom Siphonops hardyi depuis plus d'un siècle. L'étude réorganise également trois espèces autrefois classées dans le genre Luetkenotyphlus et rappelle l'importance majeure des collections historiques."
            },
        },
        "sources": [
            {
                "title": "This mysterious 'blind snake' has been hiding in plain sight for over 120 years",
                "sourceUrl": "https://www.sciencedaily.com/releases/2026/12/261216074032.htm",
                "snippet": "A snake-like underground amphibian in Brazil was identified as a new species after specimens collected since 1902 were misclassified.",
                "imageUrl": "",
                "publishedIso": "2026-12-31T17:00:00+00:00",
                "sourceName": "ScienceDaily",
                "outletGroup": "sciencedaily",
                "category": "curiosities",
                "sourceLang": "en",
                "translations": {
                    "es": {"title": "Una misteriosa serpiente ciega llevaba 120 años oculta a plena vista", "snippet": "Un anfibio subterráneo en Brasil fue identificado como nueva especie tras estar mal clasificado desde 1902."},
                    "en": {"title": "This mysterious 'blind snake' has been hiding in plain sight for over 120 years", "snippet": "A snake-like underground amphibian in Brazil was identified as a new species after specimens collected since 1902 were misclassified."},
                    "pt": {"title": "Misteriosa cobra-cega estava escondida em museus há mais de 120 anos", "snippet": "Um anfíbio subterrâneo brasileiro foi reconhecido como nova espécie após erro de registro desde 1902."},
                    "fr": {"title": "Un mystérieux amphibien ressemblant à un serpent était caché depuis 120 ans", "snippet": "Des spécimens brésiliens recueillis depuis 1902 ont été identifiés comme une nouvelle espèce."}
                }
            },
            {
                "title": "Bautizada como 'María', una nueva especie de anfibio rinde homenaje al nombre más popular del mundo",
                "sourceUrl": "https://agencia.fapesp.br/bautizada-como-maria-una-nueva-especie-de-anfibio-rinde-homenaje-al-nombre-mas-popular-del-mundo/59680",
                "snippet": "El análisis genético y la tomografía de alta resolución caracterizaron a Siphonops maria a partir de ejemplares recogidos desde 1902.",
                "imageUrl": "",
                "publishedIso": "2026-11-26T12:00:00+00:00",
                "sourceName": "Agência FAPESP",
                "outletGroup": "fapesp",
                "category": "curiosities",
                "sourceLang": "es",
                "translations": {
                    "es": {"title": "Bautizada como María, una nueva especie de anfibio rinde homenaje al nombre más popular", "snippet": "La tomografía y el ADN permitieron identificar a Siphonops maria en ejemplares de 1902."},
                    "en": {"title": "Named Maria, a new species of amphibian honors the world's most popular name", "snippet": "High-resolution CT scans and genetics characterized Siphonops maria from specimens collected in 1902."},
                    "pt": {"title": "Batizada de Maria, nova espécie de anfíbio homenageia o nome mais popular", "snippet": "Genética e tomografia confirmaram Siphonops maria em exemplares de 1902."},
                    "fr": {"title": "Baptisée Maria, une nouvelle espèce d'amphibien rend hommage au prénom le plus répandu", "snippet": "La génétique et la tomographie ont caractérisé Siphonops maria à partir de spécimens de 1902."}
                }
            },
            {
                "title": "Una nueva especie de anfibio en Brasil fue bautizada María",
                "sourceUrl": "https://www.infobae.com/america/ciencia-america/2026/11/25/una-nueva-especie-de-anfibio-en-brasil-fue-bautizada-maria-la-historia-detras-del-nombre/",
                "snippet": "Un ejemplar recolectado en 1902 en Serra dos Órgãos permaneció identificado de forma equivocada durante más de un siglo.",
                "imageUrl": "",
                "publishedIso": "2026-11-25T15:00:00+00:00",
                "sourceName": "Infobae",
                "outletGroup": "infobae",
                "category": "curiosities",
                "sourceLang": "es",
                "translations": {
                    "es": {"title": "Una nueva especie de anfibio en Brasil fue bautizada María", "snippet": "Un ejemplar recolectado en 1902 estuvo mal etiquetado durante más de un siglo."},
                    "en": {"title": "A new amphibian species in Brazil was named Maria", "snippet": "A specimen collected in 1902 in Serra dos Órgãos stayed mislabeled for over a century."},
                    "pt": {"title": "Nova espécie de anfíbio no Brasil foi batizada de Maria", "snippet": "Um exemplar coletado em 1902 permaneceu classificado de forma errada por mais de um século."},
                    "fr": {"title": "Une nouvelle espèce d'amphibien au Brésil baptisée Maria", "snippet": "Un spécimen prélevé en 1902 a été mal étiqueté pendant plus d'un siècle."}
                }
            },
        ],
    },
    {
        "id": "zombie-fungus-ophiocordyceps-ants-borneo-10-months-2026",
        "status": "verified",
        "publishable": True,
        "primaryCategory": "curiosities",
        "categories": ["curiosities"],
        "independentOutletCount": 2,
        "outletGroups": ["sciencedaily", "timesofindia"],
        "languagesFound": ["en"],
        "latestPublishedAt": "2026-12-31T18:30:00+00:00",
        "imageUrl": "https://static.toiimg.com/thumb/msid-137168246,imgsize-884849,width-400,resizemode-4/researchers-monitored-fungus-infected-insects-and-other-small-arthropods-in-the-rainforest-to-understand-how-long-their-bodies-remained-attached-to-plants-after-death-.jpg",
        "referenceTitle": "Zombie fungus keeps dead ants clinging to Borneo leaves for at least 10 months",
        "translations": {
            "es": {
                "title": "El hongo zombi que inspiró The Last of Us mantiene a las hormigas aferradas a las hojas durante diez meses",
                "snippet": "Un estudio de campo en la selva de Borneo comprobó que los restos de hormigas infectadas permanecen sujetos a la vegetación mucho más tiempo que otros insectos.",
                "commentary": "Investigadores que trabajan en los bosques tropicales del Borneo malasio descubrieron que las hormigas infectadas por el célebre hongo zombi que inspiró la serie The Last of Us pueden seguir sujetas a las hojas durante al menos diez meses después de morir. El equipo realizó siete censos en tres parcelas de selva tropical y registró que más del sesenta por ciento de los artrópodos infectados correspondían a hormigas.\n\nLos resultados, publicados en la revista científica PeerJ en diciembre de 2026, señalan que esta larga permanencia crea verdaderos cementerios naturales capaces de hacer que un brote parezca más grande de lo que es en realidad. Los cadáveres ubicados a mayor altura duran más tiempo intactos, posiblemente porque evitan el ataque de otros hongos presentes en el suelo."
            },
            "en": {
                "title": "Zombie fungus behind The Last of Us keeps dead ants gripping leaves for at least 10 months",
                "snippet": "A 10-month Borneo rainforest survey found infected ant remains stay attached to plants longer than beetles, flies, bugs, or spiders.",
                "commentary": "Scientists monitoring tropical rainforest plots in Malaysian Borneo found that ants killed by the parasitic fungus that inspired The Last of Us can stay clamped to leaves for at least 10 months after death. Published in PeerJ in December 2026, the study followed seven surveys across three forest plots up to 2.2 meters above ground, finding that ants made up more than 60 percent of all infected specimens.\n\nBecause those bodies persist for so long, they can cluster into eerie graveyards that make fungal outbreaks appear more widespread than current infection rates actually are. Researchers noted that corpses suspended higher off the forest floor lasted longer, likely because they remained out of reach from competing ground-dwelling fungi."
            },
            "pt": {
                "title": "Fungo zumbi que inspirou The Last of Us mantém formigas presas às folhas por pelo menos dez meses",
                "snippet": "Um levantamento na floresta de Bornéu mostrou que formigas infectadas ficam penduradas na vegetação por mais tempo que outros insetos.",
                "commentary": "Cientistas que monitoraram áreas de floresta tropical no Bornéu malaio revelaram que formigas mortas pelo fungo parasita que inspirou a série The Last of Us podem permanecer presas às folhas por pelo menos dez meses após a morte. O estudo, divulgado no periódico PeerJ em dezembro de 2026, realizou sete levantamentos em três parcelas de mata e constatou que mais de sessenta por cento dos animais infectados eram formigas.\n\nEssa longa duração forma pequenos cemitérios naturais capazes de fazer surtos fúngicos parecerem maiores do que realmente são. Os pesquisadores também observaram que os restos posicionados mais acima do solo resistem mais tempo, possivelmente por ficarem protegidos de outros fungos decompositores."
            },
            "fr": {
                "title": "Le champignon zombie de The Last of Us maintient des fourmis accrochées aux feuilles pendant dix mois",
                "snippet": "Une étude menée dans la forêt de Bornéo montre que les fourmis infectées restent fixées à la végétation bien plus longtemps que d'autres insectes.",
                "commentary": "Des chercheurs ayant suivi des parcelles tropicales au Bornéo malaisien ont constaté que les fourmis tuées par le champignon parasite à l'origine de The Last of Us restent agrippées aux feuilles pendant au moins dix mois après leur mort. Publiée dans la revue PeerJ en décembre 2026, l'enquête repose sur sept relevés réalisés en dix mois et montre que plus de soixante pour cent des spécimens touchés étaient des fourmis.\n\nCette conservation remarquable forme parfois de véritables cimetières qui peuvent donner l'illusion d'une épidémie plus active qu'elle ne l'est réellement. Les scientifiques soulignent aussi que les cadavres situés plus haut persistent plus longtemps, sans doute parce qu'ils échappent aux autres champignons présents au sol."
            },
        },
        "sources": [
            {
                "title": "The zombie fungus that inspired 'The Last of Us' has a disturbing new secret",
                "sourceUrl": "https://www.sciencedaily.com/releases/2026/12/261229020627.htm",
                "snippet": "Dead ants infected by the fungus remain clinging to plants in Malaysian Borneo for at least 10 months, forming persistent graveyards.",
                "imageUrl": "",
                "publishedIso": "2026-12-29T12:00:00+00:00",
                "sourceName": "ScienceDaily",
                "outletGroup": "sciencedaily",
                "category": "curiosities",
                "sourceLang": "en",
                "translations": {
                    "es": {"title": "El hongo zombi de The Last of Us guarda un nuevo secreto en Borneo", "snippet": "Las hormigas muertas siguen aferradas a las hojas durante al menos diez meses."},
                    "en": {"title": "The zombie fungus that inspired 'The Last of Us' has a disturbing new secret", "snippet": "Dead ants infected by the fungus remain clinging to plants in Malaysian Borneo for at least 10 months, forming persistent graveyards."},
                    "pt": {"title": "Fungo zumbi de The Last of Us revela novo segredo em Bornéu", "snippet": "Formigas mortas continuam presas às folhas por pelo menos dez meses."},
                    "fr": {"title": "Le champignon zombie de The Last of Us livre un nouveau secret", "snippet": "Des fourmis mortes restent agrippées aux feuilles pendant au moins dix mois."}
                }
            },
            {
                "title": "Zombie fungus keeps ants gripping leaves 10 months after death in Borneo rainforest",
                "sourceUrl": "https://timesofindia.indiatimes.com/science/discovery/the-zombie-fungus-that-inspired-the-last-of-us-keeps-its-victims-on-display-long-after-death-as-ants-it-killed-in-a-borneo-rainforest-were-found-still-gripping-leaves-10-months-later-longer-than-other-infected-bugs/articleshow/137167975.cms",
                "snippet": "Published in PeerJ in December 2026, researchers conducted seven surveys over 10 months and found ants made up over 60% of infected specimens.",
                "imageUrl": "https://static.toiimg.com/thumb/msid-137168246,imgsize-884849,width-400,resizemode-4/researchers-monitored-fungus-infected-insects-and-other-small-arthropods-in-the-rainforest-to-understand-how-long-their-bodies-remained-attached-to-plants-after-death-.jpg",
                "publishedIso": "2026-12-31T18:30:00+00:00",
                "sourceName": "The Times of India",
                "outletGroup": "timesofindia",
                "category": "curiosities",
                "sourceLang": "en",
                "translations": {
                    "es": {"title": "Hormigas infectadas en Borneo siguen aferradas a hojas diez meses después", "snippet": "El estudio publicado en PeerJ halló que más del 60% de los artrópodos infectados eran hormigas."},
                    "en": {"title": "Zombie fungus keeps ants gripping leaves 10 months after death in Borneo rainforest", "snippet": "Published in PeerJ in December 2026, researchers conducted seven surveys over 10 months and found ants made up over 60% of infected specimens."},
                    "pt": {"title": "Formigas infectadas em Bornéu seguem presas às folhas após dez meses", "snippet": "Estudo na revista PeerJ registrou que mais de 60% dos espécimes eram formigas."},
                    "fr": {"title": "Des fourmis infectées restent fixées aux feuilles dix mois après à Bornéo", "snippet": "L'étude parue dans PeerJ note que plus de 60% des spécimens étaient des fourmis."}
                }
            },
        ],
    },
    {
        "id": "brazil-amazon-cerrado-record-low-deforestation-2026",
        "status": "verified",
        "publishable": True,
        "primaryCategory": "heartwarming",
        "categories": ["heartwarming"],
        "independentOutletCount": 2,
        "outletGroups": ["goodnewsnetwork", "mongabay"],
        "languagesFound": ["en"],
        "latestPublishedAt": "2026-12-30T16:00:00+00:00",
        "imageUrl": "",
        "referenceTitle": "Deforestation in Brazil's Amazon and Cerrado drops to record low in 2026",
        "translations": {
            "es": {
                "title": "La deforestación en la Amazonia y el Cerrado de Brasil cae a su nivel más bajo registrado en 2026",
                "snippet": "Los dos ecosistemas críticos del país cierran el año con mínimos históricos de pérdida de vegetación, incluida una reducción del 24 por ciento en la sabana del Cerrado.",
                "commentary": "Brasil despide 2026 con una de las mejores noticias ambientales del año, ya que tanto la selva amazónica como la sabana tropical del Cerrado registraron sus niveles anuales de deforestación más bajos desde que comenzaron las mediciones satelitales. Entre julio de 2025 y julio de 2026 la cuenca amazónica redujo drásticamente la pérdida forestal, mientras que el Cerrado anotó una caída del veinticuatro por ciento hasta su mínimo histórico.\n\nLos especialistas ambientales celebran este respiro doble porque el Cerrado, aunque menos mediático que la Amazonia, es uno de los biomas de sabana más biodiversos del planeta y abastece de agua a las principales cuencas fluviales brasileñas. Aunque los expertos recuerdan que la vigilancia frente a incendios y presiones económicas debe mantenerse en 2027, el cierre de 2026 confirma un avance tangible para la conservación."
            },
            "en": {
                "title": "Deforestation in Brazil's Amazon and Cerrado falls to the lowest levels on record in 2026",
                "snippet": "Two of Brazil's most vital ecosystems are ringing in the new year with historic lows, including a 24 percent drop in annual losses across the Cerrado savanna.",
                "commentary": "Brazil is closing out 2026 with landmark conservation news as deforestation dropped to its lowest recorded annual levels in both the Amazon rainforest and the neighboring Cerrado savanna. According to year-end figures, the Amazon Basin lost 1,288 square miles between July 2025 and July 2026, while the Cerrado saw a 24 percent reduction down to 2,130 square miles, its smallest figure on record.\n\nEnvironmental researchers highlighted the importance of progress across both regions together. While less famous internationally than the Amazon, the Cerrado ranks among the planet's richest savannas and feeds Brazil's major river basins. Analysts caution that long-term protection will still depend on preventing fires and illegal clearing in 2027, yet the dual milestone offers rare optimism heading into the new year."
            },
            "pt": {
                "title": "Desmatamento na Amazônia e no Cerrado atinge o menor nível da história registrada em 2026",
                "snippet": "Dois dos biomas mais importantes do Brasil encerram o ano com mínimas históricas, incluindo queda de 24 por cento na perda de vegetação do Cerrado.",
                "commentary": "O Brasil encerra 2026 com um resultado histórico para a conservação ambiental, registrando os menores índices anuais de desmatamento tanto na Amazônia quanto no Cerrado desde o início do monitoramento. No ciclo encerrado em julho de 2026, a perda florestal amazônica recuou para mínima recorde, enquanto o Cerrado apresentou redução de vinte e quatro por cento.\n\nPesquisadores ressaltam que a melhora simultânea nos dois ecossistemas tem peso estratégico para o clima e para os recursos hídricos do país. Embora o Cerrado tenha menos visibilidade internacional que a floresta amazônica, ele concentra enorme biodiversidade e abastece grandes bacias hidrográficas brasileiras, trazendo um alento concreto para entrar em 2027."
            },
            "fr": {
                "title": "La déforestation en Amazonie et dans le Cerrado brésilien atteint un plus bas historique en 2026",
                "snippet": "Deux écosystèmes majeurs du Brésil bouclent l'année sur des records à la baisse, dont un recul de 24 pour cent dans la savane du Cerrado.",
                "commentary": "Le Brésil achève 2026 sur une avancée majeure pour la préservation de ses grands écosystèmes, avec des niveaux annuels de déforestation au plus bas historique aussi bien en Amazonie que dans le Cerrado. Sur le cycle écoulé, les pertes forestières amazoniennes ont chuté à un seuil inédit, tandis que la savane tropicale du Cerrado a enregistré un repli de vingt-quatre pour cent.\n\nLes spécialistes de l'environnement saluent ce double résultat car le Cerrado, moins médiatisé que l'Amazonie, demeure l'une des savanes les plus riches en biodiversité et alimente les grands bassins fluviaux brésiliens. Même si la vigilance face aux incendies reste indispensable en 2027, ce bilan ouvre l'année nouvelle sur une note résolument encourageante."
            },
        },
        "sources": [
            {
                "title": "Deforestation in Two of Brazil's Critical Ecosystems Slows to Lowest Level on Record in 2026",
                "sourceUrl": "https://www.goodnewsnetwork.org/record-low-deforestation-in-2026-seen-in-not-just-the-amazon-but-another-critical-ecosystem/",
                "snippet": "Both the Amazon Basin (1,288 sq mi) and the Cerrado savanna (down 24% to 2,130 sq mi) posted their lowest recorded annual deforestation figures.",
                "imageUrl": "",
                "publishedIso": "2026-12-30T16:00:00+00:00",
                "sourceName": "Good News Network",
                "outletGroup": "goodnewsnetwork",
                "category": "heartwarming",
                "sourceLang": "en",
                "translations": {
                    "es": {"title": "La deforestación en la Amazonia y el Cerrado cae a mínimos históricos en 2026", "snippet": "Ambos ecosistemas brasileños cierran el año con las cifras más bajas desde que hay registros."},
                    "en": {"title": "Deforestation in Two of Brazil's Critical Ecosystems Slows to Lowest Level on Record in 2026", "snippet": "Both the Amazon Basin (1,288 sq mi) and the Cerrado savanna (down 24% to 2,130 sq mi) posted their lowest recorded annual deforestation figures."},
                    "pt": {"title": "Desmatamento na Amazônia e no Cerrado recua a mínimas históricas em 2026", "snippet": "Os dois biomas brasileiros fecham o ano com os menores índices anuais registrados."},
                    "fr": {"title": "La déforestation en Amazonie et dans le Cerrado au plus bas en 2026", "snippet": "Les deux écosystèmes brésiliens affichent des records annuels à la baisse."}
                }
            },
            {
                "title": "Amazon deforestation on pace to be the lowest on record, says Brazil",
                "sourceUrl": "https://news.mongabay.com/2026/02/amazon-deforestation-on-pace-to-be-the-lowest-on-record-says-brazil/",
                "snippet": "Satellite monitoring tracked sharp declines in clearing across both the Amazon rainforest and the biodiverse Cerrado savanna.",
                "imageUrl": "",
                "publishedIso": "2026-02-17T12:00:00+00:00",
                "sourceName": "Mongabay",
                "outletGroup": "mongabay",
                "category": "heartwarming",
                "sourceLang": "en",
                "translations": {
                    "es": {"title": "Brasil proyecta la menor deforestación amazónica de su historia registrada", "snippet": "El monitoreo satelital confirmó descensos sostenidos en la Amazonia y el Cerrado."},
                    "en": {"title": "Amazon deforestation on pace to be the lowest on record, says Brazil", "snippet": "Satellite monitoring tracked sharp declines in clearing across both the Amazon rainforest and the biodiverse Cerrado savanna."},
                    "pt": {"title": "Desmatamento na Amazônia caminha para menor nível da história, diz Brasil", "snippet": "Monitoramento por satélite mostrou quedas fortes na Amazônia e no Cerrado."},
                    "fr": {"title": "Le Brésil en voie d'enregistrer un plancher historique de déforestation amazonienne", "snippet": "Le suivi satellitaire confirme un net repli en Amazonie et dans le Cerrado."}
                }
            },
        ],
    },
    {
        "id": "saudi-arabia-caracal-wildcat-reintroduced-royal-reserve-2026",
        "status": "verified",
        "publishable": True,
        "primaryCategory": "heartwarming",
        "categories": ["heartwarming"],
        "independentOutletCount": 2,
        "outletGroups": ["goodnewsnetwork", "arabnews"],
        "languagesFound": ["en"],
        "latestPublishedAt": "2026-12-30T14:00:00+00:00",
        "imageUrl": "https://www.goodnewsnetwork.org/wp-content/uploads/2026/12/Caracal.jpg",
        "referenceTitle": "Rare Arabian caracal wildcat reintroduced to Saudi royal reserve after 30-year absence",
        "translations": {
            "es": {
                "title": "El caracal árabe regresa al desierto de Arabia Saudita tras treinta años de ausencia",
                "snippet": "Un programa de restauración liberó una pareja de felinos salvajes en una reserva real del noroeste del país para equilibrar el ecosistema árido.",
                "commentary": "Un programa de conservación devolvió el caracal árabe a la Reserva Real Príncipe Mohammed bin Salman, en el noroeste de Arabia Saudita, donde no había registros confirmados de la especie desde la década de 1990. Dos ejemplares, macho y hembra, procedentes de un centro especializado en Taif se convirtieron en los primeros depredadores reintroducidos en este territorio protegido de veinticuatro mil quinientos kilómetros cuadrados.\n\nEl regreso del felino de orejas negras fue posible tras años de recuperación de vegetación y presas naturales como la liebre árabe. Equipados con collares satelitales para seguir su adaptación, los caracales ayudarán a regular poblaciones de roedores, reptiles y aves, convirtiéndose en la decimoquinta especie nativa que vuelve a su hábitat histórico dentro del proyecto de restauración."
            },
            "en": {
                "title": "Rare Arabian caracal returns to the Saudi desert after a 30-year absence",
                "snippet": "Rewilding specialists released a male and female caracal into a northwestern royal reserve as the 15th native species restored to the landscape.",
                "commentary": "Conservationists have reintroduced the elusive Arabian caracal to northwestern Saudi Arabia's Prince Mohammed bin Salman Royal Reserve after roughly three decades with no confirmed sightings. Two cats, a male and a female from the National Center for Wildlife's research facility in Taif, became the first predators brought back to the 24,500-square-kilometer protected landscape under the ReWild Arabia program.\n\nYears of habitat protection and prey recovery, including Arabian hares, laid the groundwork for the release. Outfitted with satellite collars so teams can study their movements, the tufted-eared wildcats help keep rodent, reptile, and bird populations in balance and mark the fifteenth of twenty-three historic species returned to the reserve."
            },
            "pt": {
                "title": "Caracal árabe volta ao deserto da Arábia Saudita após trinta anos de ausência",
                "snippet": "Um projeto de reintrodução devolveu um casal de felinos selvagens a uma reserva real no noroeste do país como a décima quinta espécie nativa restaurada.",
                "commentary": "Especialistas em conservação reintroduziram o raro caracal árabe na Reserva Real Príncipe Mohammed bin Salman, no noroeste da Arábia Saudita, região onde não havia avistamentos confirmados desde os anos 1990. Um macho e uma fêmea provenientes de um centro de pesquisa em Taif foram os primeiros predadores devolvidos à área protegida de vinte e quatro mil e quinhentos quilômetros quadrados.\n\nO retorno só se tornou viável depois de anos de proteção ambiental e recuperação de presas naturais como a lebre árabe. Monitorados por coleiras de satélite, os felinos ajudarão a equilibrar populações de roedores e répteis, marcando a décima quinta espécie nativa recuperada dentro do programa local."
            },
            "fr": {
                "title": "Le caracal d'Arabie fait son retour dans le désert saoudien après trente ans d'absence",
                "snippet": "Un programme de réensauvagement a relâché un couple de félins dans une réserve royale du nord-ouest du pays pour restaurer l'équilibre écologique.",
                "commentary": "Des équipes de conservation ont réintroduit le caracal d'Arabie dans la réserve royale Prince Mohammed bin Salman, dans le nord-ouest de l'Arabie saoudite, où l'espèce n'avait plus été observée de façon confirmée depuis les années 1990. Un mâle et une femelle issus d'un centre spécialisé à Taëf sont ainsi les premiers prédateurs à regagner cet espace protégé de vingt-quatre mille cinq cents kilomètres carrés.\n\nDes années de restauration des milieux et de retour des proies naturelles comme le lièvre d'Arabie ont préparé cette étape. Équipés de colliers satellitaires pour suivre leur adaptation, ces félins reconnaissables à leurs oreilles noires deviennent la quinzième espèce native à retrouver son territoire historique."
            },
        },
        "sources": [
            {
                "title": "ReWilding Program Reintroduces Rare Caracal Wildcat to the Saudi Desert",
                "sourceUrl": "https://www.goodnewsnetwork.org/first-reintroduction-of-caracal-cat-in-saudi-arabia-at-royal-reserve/",
                "snippet": "Last seen in northwestern Saudi Arabia in the 1990s, the caracal returns following habitat protection and prey recovery.",
                "imageUrl": "https://www.goodnewsnetwork.org/wp-content/uploads/2026/12/Caracal.jpg",
                "publishedIso": "2026-12-30T14:00:00+00:00",
                "sourceName": "Good News Network",
                "outletGroup": "goodnewsnetwork",
                "category": "heartwarming",
                "sourceLang": "en",
                "translations": {
                    "es": {"title": "Programa de restauración reintroduce al caracal en el desierto saudí", "snippet": "No se avistaba en el noroeste de Arabia Saudita desde los años noventa."},
                    "en": {"title": "ReWilding Program Reintroduces Rare Caracal Wildcat to the Saudi Desert", "snippet": "Last seen in northwestern Saudi Arabia in the 1990s, the caracal returns following habitat protection and prey recovery."},
                    "pt": {"title": "Programa de restauração reintroduz caracal no deserto saudita", "snippet": "O felino não era visto no noroeste da Arábia Saudita desde os anos 1990."},
                    "fr": {"title": "Un programme de réensauvagement réintroduit le caracal dans le désert saoudien", "snippet": "L'espèce n'était plus signalée dans le nord-ouest depuis les années 1990."}
                }
            },
            {
                "title": "Arabian caracal returns to Saudi royal reserve after 30-year absence",
                "sourceUrl": "https://www.arabnews.com/green-blue/arabian-caracal-returns-to-saudi-royal-reserve-after-30-year-absence-3015428",
                "snippet": "Two caracals from Taif became the 15th of 23 native species returned to the 24,500 sq km Prince Mohammed bin Salman Royal Reserve.",
                "imageUrl": "",
                "publishedIso": "2026-12-07T11:12:00+00:00",
                "sourceName": "Arab News",
                "outletGroup": "arabnews",
                "category": "heartwarming",
                "sourceLang": "en",
                "translations": {
                    "es": {"title": "El caracal árabe regresa a la reserva real saudí tras 30 años", "snippet": "Dos ejemplares de Taif se convierten en la especie número 15 en volver a la reserva."},
                    "en": {"title": "Arabian caracal returns to Saudi royal reserve after 30-year absence", "snippet": "Two caracals from Taif became the 15th of 23 native species returned to the 24,500 sq km Prince Mohammed bin Salman Royal Reserve."},
                    "pt": {"title": "Caracal árabe retorna à reserva real saudita após 30 anos", "snippet": "Dois felinos vindos de Taif marcam a 15ª espécie nativa devolvida à área."},
                    "fr": {"title": "Le caracal d'Arabie retrouve la réserve royale saoudienne après 30 ans", "snippet": "Deux félins venus de Taëf deviennent la 15e espèce native réintroduite."}
                }
            },
        ],
    },
    {
        "id": "colorado-animal-shelters-clever-names-boost-adoptions-2026",
        "status": "verified",
        "publishable": True,
        "primaryCategory": "pets",
        "categories": ["pets"],
        "independentOutletCount": 2,
        "outletGroups": ["coloradosun", "hoodline"],
        "languagesFound": ["en"],
        "latestPublishedAt": "2026-12-30T15:00:00+00:00",
        "imageUrl": "https://i0.wp.com/newspack-coloradosun.s3.amazonaws.com/wp-content/uploads/2026/12/Animal-Shelter-04.jpg?fit=1200%2C800&ssl=1",
        "referenceTitle": "Colorado animal shelters use clever and goofy names to help pets get adopted",
        "translations": {
            "es": {
                "title": "Refugios de Colorado apuestan por nombres ingeniosos y divertidos para ayudar a adoptar mascotas",
                "snippet": "Desde camadas bautizadas como renos o herramientas hasta juegos de palabras con celebridades, el humor ayuda a destacar a perros y gatos en los portales de adopción.",
                "commentary": "En varios refugios de animales de Colorado, el proceso de bautizar a los recién llegados se ha convertido en una herramienta creativa para despertar la atención de las familias adoptantes. En el refugio de Denver, que recibe hasta diez mil animales por año, las pizarras se llenan de ideas temáticas por temporada, juegos de palabras con celebridades o referencias literarias pensadas para reflejar la personalidad de cada mascota.\n\nLos trabajadores señalan que, aunque la evidencia es anecdótica, un apodo inolvidable logra detener el desplazamiento en las páginas de adopción y abre conversaciones con visitantes que después deciden llevarse al animal a casa. Desde una perrita inquieta llamada Piggly Wiggly que encontró hogar el fin de semana hasta camadas con nombres de quesos o repuestos de autos, la creatividad local demuestra que un buen comienzo también suma oportunidades."
            },
            "en": {
                "title": "Colorado animal shelters turn to clever, quirky names to help pets stand out for adoption",
                "snippet": "From themed holiday litters to playful celebrity puns, shelter staff say memorable names spark smiles and draw extra eyes to animals waiting for homes.",
                "commentary": "Across animal shelters in Colorado, giving incoming pets an unforgettable name has evolved into a lighthearted way to help them catch the eye of future adopters. At the Denver Animal Shelter, which cares for upwards of 10,000 animals each year, whiteboards regularly overflow with seasonal themes, pop culture puns, and whimsical ideas inspired by each resident's quirks.\n\nStaff members note that while the evidence remains anecdotal, a funny name often makes people pause while scrolling online adoption listings. Stories of an excitable dog named Piggly Wiggly going home over the weekend, or themed litters named after holiday leftovers, goldfish crackers, and car parts, show how a little humor helps connect shelter animals with caring families."
            },
            "pt": {
                "title": "Abrigos do Colorado usam nomes criativos e divertidos para destacar animais para adoção",
                "snippet": "De ninhadas temáticas a trocadilhos bem-humorados, funcionários contam que apelidos marcantes ajudam a atrair olhares nas páginas de adoção.",
                "commentary": "Em diversos abrigos de animais do Colorado, batizar os recém-chegados com nomes criativos virou uma forma simpática de chamar atenção de possíveis adotantes. No abrigo municipal de Denver, que chega a receber cerca de dez mil animais por ano, os quadros brancos exibem listas temáticas da temporada, referências culturais e apelidos pensados conforme a personalidade de cada bicho.\n\nOs cuidadores explicam que, embora o impacto seja anedótico, um nome memorável costuma fazer as pessoas pararem a rolagem nos sites de adoção. Casos como o da cadelinha agitada Piggly Wiggly, adotada logo no fim de semana, e ninhadas com nomes de peças de carro ou sobras de ceia mostram como o bom humor aproxima pets de novos lares."
            },
            "fr": {
                "title": "Des refuges du Colorado misent sur des noms originaux et amusants pour favoriser l'adoption",
                "snippet": "Entre portées thématiques et jeux de mots inspirés de la pop culture, les équipes constatent qu'un prénom mémorable attire l'attention des adoptants.",
                "commentary": "Dans plusieurs refuges animaliers du Colorado, trouver un prénom plein d'humour pour les nouveaux arrivants est devenu une façon chaleureuse d'attirer l'œil des familles. Au refuge de Denver, qui accueille jusqu'à dix mille animaux par an, les tableaux blancs se couvrent régulièrement de thèmes de saison, de clins d'œil culturels et de trouvailles adaptées au tempérament de chaque pensionnaire.\n\nLes soigneurs soulignent que, même si les preuves restent anecdotiques, un nom inattendu incite davantage les visiteurs à s'arrêter sur une fiche d'adoption en ligne. Des histoires comme celle de la chienne Piggly Wiggly adoptée dès le week-end ou de portées baptisées d'après des pièces automobiles montrent combien la créativité ouvre de nouvelles chances."
            },
        },
        "sources": [
            {
                "title": "For Colorado's shelter animals, clever names can lead to adoption",
                "sourceUrl": "https://coloradosun.com/2026/12/29/colorados-shelter-animals-clever-names-adoption/",
                "snippet": "Denver Animal Shelter and other Colorado rescues use playful names and themed litters to grab potential adopters' attention.",
                "imageUrl": "https://i0.wp.com/newspack-coloradosun.s3.amazonaws.com/wp-content/uploads/2026/12/Animal-Shelter-04.jpg?fit=1200%2C800&ssl=1",
                "publishedIso": "2026-12-29T11:15:00+00:00",
                "sourceName": "The Colorado Sun",
                "outletGroup": "coloradosun",
                "category": "pets",
                "sourceLang": "en",
                "translations": {
                    "es": {"title": "Para las mascotas de refugios en Colorado, un nombre ingenioso ayuda a la adopción", "snippet": "El refugio de Denver y otros centros usan temas creativos para captar familias."},
                    "en": {"title": "For Colorado's shelter animals, clever names can lead to adoption", "snippet": "Denver Animal Shelter and other Colorado rescues use playful names and themed litters to grab potential adopters' attention."},
                    "pt": {"title": "Para animais em abrigos do Colorado, nomes criativos facilitam a adoção", "snippet": "O abrigo de Denver usa temas divertidos para chamar atenção de famílias."},
                    "fr": {"title": "Dans le Colorado, des noms ingénieux aident les animaux de refuge à être adoptés", "snippet": "Le refuge de Denver mise sur des portées thématiques pour séduire les adoptants."}
                }
            },
            {
                "title": "Colorado Shelters Use Clever Pet Names to Boost Adoptions",
                "sourceUrl": "https://hoodline.com/2026/12/pigs-named-natalie-porkman-colorado-shelters-bet-goofy-names-win-adopters/",
                "snippet": "Shelters see memorable names like Piggly Wiggly, Natalie Porkman and themed litters help shine a light on daily adoption work.",
                "imageUrl": "",
                "publishedIso": "2026-12-30T15:00:00+00:00",
                "sourceName": "Hoodline",
                "outletGroup": "hoodline",
                "category": "pets",
                "sourceLang": "en",
                "translations": {
                    "es": {"title": "Refugios de Colorado usan nombres curiosos para impulsar adopciones", "snippet": "Nombres llamativos ayudan a dar visibilidad a los animales en espera de hogar."},
                    "en": {"title": "Colorado Shelters Use Clever Pet Names to Boost Adoptions", "snippet": "Shelters see memorable names like Piggly Wiggly, Natalie Porkman and themed litters help shine a light on daily adoption work."},
                    "pt": {"title": "Abrigos do Colorado apostam em nomes inusitados para impulsionar adoções", "snippet": "Apelidos marcantes dão visibilidade aos animais que buscam um lar."},
                    "fr": {"title": "Les refuges du Colorado utilisent des noms décalés pour stimuler les adoptions", "snippet": "Ces prénoms mémorables mettent en lumière le travail quotidien des refuges."}
                }
            },
        ],
    },
    {
        "id": "tucker-missing-dog-lured-home-hot-dog-trail-adirondacks-2026",
        "status": "verified",
        "publishable": True,
        "primaryCategory": "pets",
        "categories": ["pets"],
        "independentOutletCount": 2,
        "outletGroups": ["goodnewsnetwork", "themarysue"],
        "languagesFound": ["en"],
        "latestPublishedAt": "2026-12-31T13:00:00+00:00",
        "imageUrl": "",
        "referenceTitle": "Lost dog Tucker lured safely home in New York with a trail of hot dogs",
        "translations": {
            "es": {
                "title": "Un rastro de salchichas al estilo Hansel y Gretel logra traer de vuelta a casa a un perro perdido en el bosque",
                "snippet": "Tras desaparecer durante una caminata en los montes Adirondacks y ser visto junto a coyotes, el labrador Tucker volvió sano y salvo gracias al ingenio de una vecina.",
                "commentary": "Tucker, un perro perdido durante una caminata en la región de los Adirondacks en Nueva York, se reencontró sano y salvo con su dueña gracias a un ingenioso rastro de salchichas colocado por una vecina involucrada en la búsqueda. Durante varios días hubo avistamientos del labrador acompañado por una manada de coyotes, pero su carácter tímido hacía casi imposible acercarse para sujetarlo.\n\nDespués de verlo asomarse a su porche y salir corriendo, Linda Piper preparó una trampa segura y trazó un camino de bocados al estilo Hansel y Gretel hasta la entrada. El plan funcionó, permitiendo que su dueña viajara para recogerlo y confirmara que, aunque había perdido peso y tenía garrapatas, no sufría heridas graves y ya sueña con volver a recorrer los senderos."
            },
            "en": {
                "title": "A Hansel and Gretel trail of hot dogs brings a missing dog safely home from the woods",
                "snippet": "After vanishing on an Adirondack hike and being spotted roaming with coyotes, a shy dog named Tucker was coaxed into a safe trap by a resourceful neighbor.",
                "commentary": "A lost dog named Tucker was reunited with his owner in New York after a neighborhood volunteer lured him back using a trail of hot dogs straight into a safe trap. Following his disappearance during a hike in the Adirondacks, hikers and a drone operator reported spotting the skittish pup traveling alongside a female coyote and her three pups, making a direct rescue difficult.\n\nWhen local resident Linda Piper noticed Tucker briefly visit her porch before bolting away, she decided to leave a Hansel and Gretel style line of hot dogs leading into a crate. The trick worked, and Tucker's relieved owner confirmed that aside from weight loss and some ticks, the adventurous dog had no injuries and is ready to tackle more mountain trails together."
            },
            "pt": {
                "title": "Trilha de salsichas ao estilo João e Maria traz de volta para casa cão perdido na floresta",
                "snippet": "Após sumir em uma trilha em Nova York e ser visto andando com coiotes, o cachorro Tucker foi resgatado em segurança graças à criatividade de uma vizinha.",
                "commentary": "O cachorro Tucker, que havia desaparecido durante uma caminhada na região das montanhas Adirondacks, em Nova York, voltou em segurança para sua tutora graças a uma trilha de salsichas montada por uma vizinha voluntária. Durante dias, moradores e até um operador de drone avistaram o cão arisco acompanhando uma fêmea de coiote e seus filhotes, o que dificultava a captura.\n\nDepois que Linda Piper viu Tucker passar pela varanda e fugir novamente, ela decidiu armar uma caixa segura e espalhar pedaços de salsicha até a entrada, inspirada em João e Maria. O plano deu certo e a tutora comemorou ao confirmar que, apesar de mais magro e com carrapatos, o pet não sofreu ferimentos graves."
            },
            "fr": {
                "title": "Une piste de saucisses façon Petit Poucet permet de ramener chez lui un chien perdu en forêt",
                "snippet": "Disparu lors d'une randonnée dans l'État de New York et aperçu avec des coyotes, le chien Tucker a été secouru sain et sauf grâce à l'astuce d'une voisine.",
                "commentary": "Tucker, un chien porté disparu pendant une randonnée dans les Adirondacks, dans l'État de New York, a retrouvé sa maîtresse sain et sauf grâce à une piste de saucisses imaginée par une voisine bénévole. Plusieurs témoins et un pilote de drone l'avaient repéré en compagnie d'une femelle coyote et de ses petits, mais son tempérament craintif empêchait toute approche directe.\n\nAprès l'avoir vu s'approcher de son porche puis s'enfuir, Linda Piper a installé une cage sécurisée précédée d'un chemin d'appâts jusqu'à l'entrée. L'astuce a fonctionné et la propriétaire soulagée a confirmé que, malgré une perte de poids et quelques tiques, son compagnon ne souffrait d'aucune blessure grave."
            },
        },
        "sources": [
            {
                "title": "Lost in the Woods, A Hansel and Gretel Trail of Hotdogs Brought a Woman's Beloved Dog Home",
                "sourceUrl": "https://www.goodnewsnetwork.org/lost-in-the-woods-a-hansel-and-gretel-trail-of-hotdogs-brought-a-womans-beloved-dog-home/",
                "snippet": "Neighbor Linda Piper set out a trail of hot dogs leading into a safe trap to rescue Tucker in the Adirondacks.",
                "imageUrl": "",
                "publishedIso": "2026-12-31T13:00:00+00:00",
                "sourceName": "Good News Network",
                "outletGroup": "goodnewsnetwork",
                "category": "pets",
                "sourceLang": "en",
                "translations": {
                    "es": {"title": "Un rastro de salchichas devolvió a casa a un perro perdido en el bosque", "snippet": "Una vecina colocó un camino de bocados hacia una trampa segura para rescatar a Tucker."},
                    "en": {"title": "Lost in the Woods, A Hansel and Gretel Trail of Hotdogs Brought a Woman's Beloved Dog Home", "snippet": "Neighbor Linda Piper set out a trail of hot dogs leading into a safe trap to rescue Tucker in the Adirondacks."},
                    "pt": {"title": "Trilha de salsichas trouxe de volta cão perdido na floresta", "snippet": "Uma vizinha usou um caminho de petiscos até uma caixa segura para resgatar Tucker."},
                    "fr": {"title": "Une piste de saucisses ramène chez lui un chien perdu en forêt", "snippet": "Une voisine a tracé un chemin d'appâts vers une cage sécurisée pour secourir Tucker."}
                }
            },
            {
                "title": "New York woman used trail of hot dogs to lure pet back home",
                "sourceUrl": "https://www.themarysue.com/new-york-woman-used-trail-of-hot-dogs-to-lure-pet-back-home-then-the-owner-found-out-where-he-had-been-since-disappearing-absolutely-insane/",
                "snippet": "Tucker was spotted traveling with a female coyote and three pups before being safely caught and reunited with his owner with no injuries.",
                "imageUrl": "",
                "publishedIso": "2026-12-11T16:00:00+00:00",
                "sourceName": "The Mary Sue",
                "outletGroup": "themarysue",
                "category": "pets",
                "sourceLang": "en",
                "translations": {
                    "es": {"title": "Rescatan con salchichas a un perro que andaba con una manada de coyotes", "snippet": "Tucker fue atrapado sin lesiones y regresó junto a su dueña en Nueva York."},
                    "en": {"title": "New York woman used trail of hot dogs to lure pet back home", "snippet": "Tucker was spotted traveling with a female coyote and three pups before being safely caught and reunited with his owner with no injuries."},
                    "pt": {"title": "Cão visto com coiotes em Nova York é resgatado com salsichas", "snippet": "Tucker foi capturado sem ferimentos e reencontrou a tutora."},
                    "fr": {"title": "Un chien aperçu avec des coyotes à New York secouru avec des saucisses", "snippet": "Tucker a été récupéré sans blessure et a retrouvé sa propriétaire."}
                }
            },
        ],
    },
]


def validate_canon(story: dict) -> None:
    assert story["independentOutletCount"] >= 2
    assert len({s["outletGroup"] for s in story["sources"]}) >= 2
    for lang in ("es", "en", "pt", "fr"):
        tr = story["translations"][lang]
        assert tr["title"].strip()
        assert tr["snippet"].strip()
        comm = tr["commentary"].strip()
        assert len(comm.split()) >= 100, f"{story['id']} [{lang}] commentary < 100 words ({len(comm.split())})"
        assert ":" not in comm, f"{story['id']} [{lang}] commentary contains colon"
        for src in story["sources"]:
            assert src["translations"][lang]["title"].strip()
            assert src["translations"][lang]["snippet"].strip()


def merge_into(data: dict, new_stories: list[dict]) -> int:
    by_id = {s["id"]: s for s in data.get("verifiedStories", [])}
    added = 0
    for st in new_stories:
        validate_canon(st)
        if st["id"] not in by_id:
            added += 1
        by_id[st["id"]] = st
    merged = list(by_id.values())
    merged.sort(
        key=lambda c: (c.get("latestPublishedAt") or "", c.get("independentOutletCount") or 0),
        reverse=True,
    )
    data["updatedAt"] = UPDATED_AT
    data["verifiedStories"] = merged
    return added


def main() -> int:
    arch = json.loads(ARCHIVE_FILE.read_text(encoding="utf-8"))
    inbox = json.loads(INBOX_FILE.read_text(encoding="utf-8"))

    added_arch = merge_into(arch, NEW_STORIES)
    added_inbox = merge_into(inbox, NEW_STORIES)

    arch["totalStories"] = len(arch["verifiedStories"])
    arch["categoriesCount"] = dict(Counter(s.get("primaryCategory") for s in arch["verifiedStories"]))
    inbox["stats"]["verifiedStoriesCount"] = len(inbox["verifiedStories"])

    ARCHIVE_FILE.write_text(json.dumps(arch, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    INBOX_FILE.write_text(json.dumps(inbox, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    print(json.dumps({
        "addedArchive": added_arch,
        "addedInbox": added_inbox,
        "totalStories": arch["totalStories"],
        "categoriesCount": arch["categoriesCount"],
    }, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
