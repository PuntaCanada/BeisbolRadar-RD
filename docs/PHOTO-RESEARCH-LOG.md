# Player photo research log

2026-12-15 — baseline 155, after batch 160 mappings (commit b424ca7f1548b6f3282253f302a185c44d3c0af1).

Discovery index: https://commons.wikimedia.org/wiki/Category:Major_League_Baseball_players_from_the_Dominican_Republic (172 subcategories in retrieved revision 1069728895). Category membership alone is not a license or identity approval.

## Completed batch
| Lahman ID | Commons category | Selected file |
|---|---|---|
| arojo01 | Jonathan Aro | Jonathan Aro in 2012 (Cropped).jpg |
| aveliab01 | Abiatal Avelino | Abiatal Avelino.jpg |
| cabrace01 | César Cabral | César Cabral on August 22, 2015.jpg |
| brazoyh01 | Yhency Brazobán | Yhency Brazobán on September 28, 2011.jpg |
| aquinja01 | Jayson Aquino | Jayson Aquino (34168702616) (Cropped).jpg |

All five individual description pages were retrieved; name/category Wikidata identity and attribution/license metadata were matched to the register. 25 simulated-DOM checks passed. Actual binary retrieval and live deployment were not tested.

## Unresolved discovery
- Ronel Blanco: targeted web search for Commons file pages did not yield a relevant individual file in returned results. Not evidence of absence; use a different discovery route (team category or Wikidata) before repeating.
- Miguel Almonte: same targeted search yielded no relevant individual file in returned results. Use a different discovery route before repeating.

## Next batch
Continue the category index, skipping existing visibleMedia IDs. Check each individual file page for identity, author, license, modifications and any restrictions; record unsuccessful attempts with date, exact source/search and reason. Distinguish temporary retrieval failure from absence of a suitable image. Do not retry identical searches immediately. No automatic publication from category or name matches alone.

## Batch — 162 mappings (2026-12-15)

- alcanke01: [Kevin Alcántara 20250607.jpg](https://commons.wikimedia.org/wiki/File:Kevin_Alc%C3%A1ntara_20250607.jpg), Minda Haas Kuhlmann, crop Sloopyploop, CC BY 2.0; description revision 1200367712, Flickr review confirmed. 
- blancto01: [Tony blanco.jpg](https://commons.wikimedia.org/wiki/File:Tony_blanco.jpg), STB-1, CC BY-SA 4.0 selected from offered licenses; description revision 832703867. Caption and EXIF disagree on date, so no date asserted in profile.
- Both register IDs matched; 10 simulated DOM tests passed; integration commit e56eed6b3b3364687cc8f001142460734a45f760.
- Jonatan Clase: File:Jonatan Clase (55181124994) (cropped).jpg; direct description page retrieval failed.
- Ángel De Jesús: File:Angel De Jesus (Detroit Tiger 2022).jpg; direct description page retrieval failed.
- José Cuas: File:Jose Cuas (52003270456) (cropped).jpg; direct description page retrieval failed.
- Eude Brito, Wilkin Castillo, Rhiner Cruz: category discovery returned relevant category mentions but no individual licensed file verified. Next use actual player category links; no immediate repetition of the same search.
- No binary retrieval, visual verification or live deployment tested.

## Batch — 167 mappings (2026-12-15)

Individual Commons description pages retrieved and reviewed:
- albural01: [Al Alburquerque on August 12, 2011.jpg](https://commons.wikimedia.org/wiki/File:Al_Alburquerque_on_August_12,_2011.jpg), Keith Allison, CC BY-SA 2.0; revision 1133767711.
- alcanse01: [Sergio Alcantara (42201094221).jpg](https://commons.wikimedia.org/wiki/File:Sergio_Alcantara_(42201094221).jpg), Jeffrey Hyde, CC BY-SA 2.0; revision 1018983605; Wikidata Q72904091.
- ariasjo01: [Joaquín Arias on June 14, 2012.jpg](https://commons.wikimedia.org/wiki/File:Joaqu%C3%ADn_Arias_on_June_14,_2012.jpg), Aunti Juli, crop UCinternational, CC BY 2.0.
- astacpe01: [Pedro Astacio.jpg](https://commons.wikimedia.org/wiki/File:Pedro_Astacio.jpg), Rudi Riet (randomduck), CC BY-SA 2.0; revision 1143693427.
- cabreda01: [Daniel Cabrera on June 28, 2007 (1).jpg](https://commons.wikimedia.org/wiki/File:Daniel_Cabrera_on_June_28,_2007_(1).jpg), Keith Allison, CC BY-SA 2.0.
- Arismendy Alcantara and Antonio Alfonseca already had mappings; no changes made.
- Raul Alcantara, Victor Alcantara, Jose Arredondo and Orlando Calixte: targeted indexed Commons file searches did not yield an individually reviewed file in this batch. Orlando Calixte category mentions found; navigate category directly next time rather than repeating identical search.
- 25 simulated DOM tests passed; actual binary retrieval, visual verification and production deployment not tested. Integration commit 6432b4a7a6e1f2469bc4f6c24b738a7edfce2176 (commit message says seven, actual new mappings five).

## Batch — 170 mappings (2026-12-15)

- carrejo01: [Joel Carreno.jpg](https://commons.wikimedia.org/wiki/File:Joel_Carreno.jpg), Keith Allison, CC BY-SA 2.0; individual file metadata retrieved, Flickr review confirmed, Toronto Blue Jays and 1987 birth category consistent with register.
- constjo01: [Jose Constanza Braves at Rangers Sept 2014.jpg](https://commons.wikimedia.org/wiki/File:Jose_Constanza_Braves_at_Rangers_Sept_2014.jpg), EricEnfermero, CC BY-SA 4.0; revision 1201852500, Q3186253 file usage matches register.
- cordeji01: [Jimmy Cordero interview (cropped).png](https://commons.wikimedia.org/wiki/File:Jimmy_Cordero_interview_(cropped).png), YES Network, video still cropped by Denniscabrams, CC BY 3.0; revision 1262875086, YouTube license review 2024-12-29, Q29976805 file usage matches register.
- Maikel Cleto: individual page File:Maikel Cleto (9488411117) (cropped).jpg inaccessible via web reader; parent category lists file. Try original uncropped file or linked category entry on later pass.
- Simon Castro: File:Simon Castro Nashville 2017 no-hitter.jpg inaccessible via web reader; listed in Nashville Sounds category. Not approved.
- Alberto Arias: indexed file search returned unrelated Ecuadorian politician Alberto Arias Ramírez; rejected. Try baseball team categories or Wikidata Q2831856.
- Angel Castro, Fabio Castro, Daniel Corcino, Francisco Cruceta, Esmailin Caridad, Enerio Del Rosario: register checked, individual source research still pending; no claim of failed search or image absence.
- 15 simulated DOM rendering checks passed; no actual binary or production browser test. Integration commit 216361b35541ac3b2f273237eed412eaf603f1a0.

## Batch — 172 mappings (2026-12-15)

- crucefr01: [Francisco Cruceta (Rimini) 2012 cropped.jpg](https://commons.wikimedia.org/wiki/File:Francisco_Cruceta_(Rimini)_2012_cropped.jpg), Biello di Biella (original and crop), CC BY-SA 3.0, revision 1259950784; file usage Q390113 matches register.
- vasques01: [Esmerling Vásquez 2010.jpg](https://commons.wikimedia.org/wiki/File:Esmerling_V%C3%A1squez_2010.jpg), MrAnathema, CC BY-SA 2.0, revision 1209295493. Flickr review 2010-07-08 confirmed BY-SA rather than originally asserted BY. Named description, 1983 birth and Arizona team categories support identity.
- Daniel Corcino: [Daniel Corcino 2016 (18).jpg](https://commons.wikimedia.org/wiki/File:Daniel_Corcino_2016_(18).jpg), revision 884714269, Th3TruthPhotos; Flickr review confirms CC BY 2.0 on 2018-08-12 but EXIF asserts all rights reserved and no reproduction without permission. Withheld conservatively pending clarification of license history, not a finding that the CC license is invalid.
- Individual description page retrieval failed for Jandel Gustave on March 18, 2016.jpg; Mauricio Cabrera (16021036952).jpg; IMG 5905 Arnie Muñoz.jpg; IMG 7734 Bernie Castro.jpg; Humberto Sanchez (6218587752) (cropped).jpg; Jerry Gil August2010.jpg. Do not immediately repeat identical direct URLs; use category links or alternate versions later.
- Kelvin Gutiérrez: category retrieval failed; group image discovered, no individual portrait approved.
- Lorenzo Barceló: group photo Carlos Lozano de la Torre and Lorenzo Barcelo (26111270641).jpg discovered, individual crop not reviewed; license not established from retrieved group page excerpt.
- Fabio Castro, Esmailin Caridad, Enerio Del Rosario: targeted indexed searches did not provide individually verified files; Angel Castro still pending. Jesus Colome already mapped, skipped.
- Ten simulated DOM tests passed; actual image bytes, visual identity and live deployment not tested. Integration commit 61ffaa811773551d4a2a357daf6bd76bddb7e8cf.

## Batch — 175 mappings (2026-12-15)

- medinad01: [Adonis Medina (52277460331).jpg](https://commons.wikimedia.org/wiki/File:Adonis_Medina_(52277460331).jpg), slgckgc, CC BY 2.0, revision 950891249, Flickr review 2022-08-13; description identifies New York Mets pitcher Adonis Medina.
- dolsifr01: [Freddy Dolsi.jpg](https://commons.wikimedia.org/wiki/File:Freddy_Dolsi.jpg), leadfoot, CC BY 2.0, revision 1260524201, Flickr review 2008-11-09; file usage Q3087033 matches register.
- burgoam01: [Ambiorix Burgos.jpg](https://commons.wikimedia.org/wiki/File:Ambiorix_Burgos.jpg), Wknight94, CC BY-SA 3.0 selected from available licenses, revision 1282193706; Q4741496 matches register. EXIF date differs from description; no photo date asserted in profile.
- Direct individual-page retrieval failed for Gerson Bautista (cropped).jpg and Gerson Bautista.jpg; Alberto Cabrera on April 21, 2008.jpg; Anderson Garcia (98573321) (cropped).jpg and Anderson Garcia (98573321).jpg; Argenis Reyes.JPG; Hector Gomez (21331874152) (cropped).jpg; Henry Sosa on May 6, 2012.jpg. These filenames were discovered through indexed Commons categories. Do not retry identical direct URLs immediately; use category links or alternate independently reviewed files. No license approval inferred from category membership.
- Al Reyes, Jackson Quezada and Jeudy Valdez: no exact matching name in the register extraction; not researched for integration. Do not infer exclusion from the entire player dataset without checking aliases and IDs.
- Fifteen simulated DOM rendering checks passed; no actual image-byte or production-browser checks. Integration commit 223ddfbcf34ea5cb040ab85464b0ebc545e34beb.

## Batch — 177 mappings (2026-12-15)

- gabinar01: [Armando Gabino on August 20, 2008.jpg](https://commons.wikimedia.org/wiki/File:Armando_Gabino_on_August_20,_2008.jpg), Courtney Silvia, crop UCinternational, CC BY 2.0; revision 1016660764, Flickr review 2015-06-20, Q2862079 matches register.
- severat01: [Atahualpa Severino (8647738356).jpg](https://commons.wikimedia.org/wiki/File:Atahualpa_Severino_(8647738356).jpg), Minda Haas Kuhlmann, CC BY 2.0; revision 1032207864, Flickr review 2018-08-15; named description identifies Dominican pitcher with Omaha in 2013. Original used because cropped derivative page was inaccessible.
- Category:Baseball players from the Dominican Republic yielded the following exact filenames, but direct description-page retrieval failed: Ariel Hernandez 018 (25797412123) (crop).jpg; 091206 470 Sendy Rleal.jpg; 1980 Nashville Juan Espino.jpg; 1983 Nashville Víctor Mata.jpg; 1985 Nashville Víctor Cruz.jpg; 20130731-0760 José Cisnero.jpg; Arturo de Freites.jpg. No license approval inferred. Use category links or alternate independently reviewed versions rather than immediately repeating these URLs.
- Alberto Tirado: no exact matching register name; skipped pending identity crosswalk. Unrelated American football Victor Cruz and MMA Juan Espino search hits excluded.
- Ten simulated DOM checks passed; actual image bytes, visual identity and live deployment not tested. Integration commit f3927c3e725d7f6100bee9ae4e2dea972f9686f1.

## Batch — 184 mappings (2026-12-15)

- perdolu01 (1984, Q6700983): [Luis Perdomo 01.JPG](https://commons.wikimedia.org/wiki/File:Luis_Perdomo_01.JPG), Djh57, CC BY-SA 3.0 selected; caption year conflicts with description/EXIF, no photo date asserted. Wikidata usage matches register.
- perdolu02 (1993, Q23725840): [Luis Perdomo on June 21, 2016.jpg](https://commons.wikimedia.org/wiki/File:Luis_Perdomo_on_June_21,_2016.jpg), Keith Allison, crop UCinternational, CC BY-SA 2.0; Flickr review 2016-06-25; revision 1229084800. Separate from 1984 player.
- perezau01: [Audry Pérez on April 10, 2014.jpg](https://commons.wikimedia.org/wiki/File:Audry_P%C3%A9rez_on_April_10,_2014.jpg), Minda Haas, crop UCinternational, CC BY 2.0, Flickr review 2015-10-12, Q16220798, revision 908089322.
- delosen01: [Enyel De Los Santos (52065459427) (cropped).jpg](https://commons.wikimedia.org/wiki/File:Enyel_De_Los_Santos_(52065459427)_(cropped).jpg), Erik Drost, crop 唐貴台湾棒球好開示, CC BY 2.0, Q55583700. Alternative category-linked file succeeded after direct retrieval failure of 50116943103 crop.
- delosfa01: [Fautino de los Santos (6050947104) (cropped).jpg](https://commons.wikimedia.org/wiki/File:Fautino_de_los_Santos_(6050947104)_(cropped).jpg), Erica Hintergardt, crop Denniscabrams, CC BY 2.0, Flickr review 2018-11-23, Q3067187, revision 912231914. Category link succeeded after direct retrieval failure; cropped from group photograph.
- almoner01: [ErickAlmonte.JPG](https://commons.wikimedia.org/wiki/File:ErickAlmonte.JPG), Matthew Reichbach, CC BY 2.0, Flickr review 2010-12-21; Commons notes subsequent Flickr license change does not revoke earlier grant. Category Q762973 and birth date match register.
- bonilli01: [Lisalverto Bonilla (cropped).png](https://commons.wikimedia.org/wiki/File:Lisalverto_Bonilla_(cropped).png), PIO DEPORTES, video still cropped by Denniscabrams, Commons lists CC BY 3.0 and links originating YouTube video; Q17859743. No independent review of original video license performed in this batch.
- Carlos Contreras: File:Carlos Contreras on August 11, 2013.jpg found in Pensacola Blue Wahoos category, direct file page retrieval failed. Edwin Almonte, Miguel Asencio and Ezequiel Astacio: targeted Commons indexed searches yielded no individually verified file. José Leclerc: category references found, individual file review pending.
- 35 simulated DOM checks passed; actual image bytes, visual identity and live deployment not tested. Integration commit dd241dd0fa24c0d3f32c3d8ba08d5da73dae96b9.

## Batch — 190 mappings (2026-12-15)

- adonjo01: [Joan Adon (cropped).jpg](https://commons.wikimedia.org/wiki/File:Joan_Adon_(cropped).jpg), All-Pro Reels / Billy Sabatini, crop Pennsylvania2, CC BY-SA 2.0. Original Flickr review 2022-04-27; derivative revision 996521819; Q108800244 matches register.
- castrro01: [Rodolfo Castro (51506268454) (cropped).jpg](https://commons.wikimedia.org/wiki/File:Rodolfo_Castro_(51506268454)_(cropped).jpg), Minda Haas Kuhlmann, crop Denniscabrams, CC BY 2.0; Q106591489 matches register.
- contrro01: [Roansy Contreras (51506259594) (cropped).jpg](https://commons.wikimedia.org/wiki/File:Roansy_Contreras_(51506259594)_(cropped).jpg), Minda Haas Kuhlmann, crop Denniscabrams, CC BY 2.0; revision 1208272743; Q108750903 matches register.
- beltren01: [Engel Beltré with the Texas Rangers in 2014 spring training (Cropped).jpg](https://commons.wikimedia.org/wiki/File:Engel_Beltr%C3%A9_with_the_Texas_Rangers_in_2014_spring_training_(Cropped).jpg), Mike LaChance, cropped version uploaded by Yyang Sr. GakupoKaito, CC BY 2.0. Named caption, depicted person, category Q5377472 and birth date match register.
- castidi01: [Diego Castillo (37487236944).jpg](https://commons.wikimedia.org/wiki/File:Diego_Castillo_(37487236944).jpg), Jeffrey Hyde, CC BY-SA 2.0; Flickr review 2020-12-16; Q50816930 matches Dominican pitcher, not Venezuelan infielder.
- crookna01: [Narciso Crook (26357270206).jpg](https://commons.wikimedia.org/wiki/File:Narciso_Crook_(26357270206).jpg), Joel Dinda, CC BY 2.0; Flickr review 2022-07-02. Original retrieved after cropped file retrieval failed; title and description (surname typo Crooks) identify player with Dayton Dragons. No visual verification.
- Rafael Bautista: File:Rafael Bautista (26586294505) (cropped).jpg direct retrieval failed; original listed in Dominican baseball category, not reviewed yet.
- Yerry De Los Santos: File:Yerri de los Santos (kpZui8w66hg).png retrieved, Latinos En Pelota, Commons states CC BY 3.0; revision 1105917126. Withheld pending independent source-video license evidence. No assertion that Commons license is invalid.
- Félix Bautista: indexed Commons search returned unrelated politician and historical delegate; rejected. Domingo Acevedo and Denny Bautista: targeted indexed searches yielded no verified file. Eury De La Rosa: not independently researched in this batch. Pedro Ciriaco already mapped, skipped.
- 30 simulated DOM rendering checks passed; image bytes, visual identity and live deployment not tested. Integration commit 149f56fe98c3fe829695e30c1ab855e4e3692624.

## Batch — 195 mappings (2026-12-15)

- landera01: [Rafael Landestoy, 1977.jpg](https://commons.wikimedia.org/wiki/File:Rafael_Landestoy,_1977.jpg), Los Angeles Times / UCLA Library, crop Holly Cheng, CC BY 4.0, revision 981122867; Q5857893 matches register.
- dominjo01: [Jose Dominguez.jpg](https://commons.wikimedia.org/wiki/File:Jose_Dominguez.jpg), Dustin Nosler (Feelin' Kinda Blue), CC BY 2.0, Flickr review 2014-04-16; Q13956168 matches register.
- alvarda01: [Darío Álvarez on August 2, 2016.jpg](https://commons.wikimedia.org/wiki/File:Dar%C3%ADo_%C3%81lvarez_on_August_2,_2016.jpg), Keith Allison, crop UCinternational, CC BY-SA 2.0; Flickr review 2016-08-13; named baseball-player description and linked articles support identity; QID not shown on file page.
- torrera01: [Ramón Torres omaha (cropped).jpg](https://commons.wikimedia.org/wiki/File:Ram%C3%B3n_Torres_omaha_(cropped).jpg), Minda Haas Kuhlmann, crop Denniscabrams, CC BY 2.0, Flickr review 2018-08-08, revision 1110806328, Q30094108 matches register.
- araujpe01: [Pedro Araujo.jpg](https://commons.wikimedia.org/wiki/File:Pedro_Araujo.jpg), Keith Allison, crop Merson, CC BY-SA 2.0, Flickr review 2018-05-10, revision 1177161252; Q53036614 matches register. Original group-photo description mentions student Mekhi Johnson; caption, structured depicts, headline and Wikidata usage identify the crop as Pedro Araujo. Visual identity not independently checked.
- matospa01: [Pascual Matos (1230402621).jpg](https://commons.wikimedia.org/wiki/File:Pascual_Matos_(1230402621).jpg), Mark Mauno, CC BY-SA 2.0, Flickr review 2018-08-21, revision 1255196192, Q5390495 matches register. Withheld consistently with earlier Corcino decision because EXIF from 2007 says all rights reserved; later license review is positive evidence, not proof of invalidity. Reassess both cases together using original license history.
- Reymin Guduan original File:Reymin Guduan (44973359672).jpg and Ricardo Rodriguez File:Ricardo Rodriguez (132582703) (cropped).jpg listed in Dominican player category but direct description-page retrieval failed. Alternative versions remain candidates. Ricardo register is born 1978; generic same-name files not approved.
- Eury De La Rosa and Jose Capellan: targeted indexed Commons searches did not yield an individually verified file. Wilkin Castillo: main-category text search did not return a match; player-specific category review remains pending. No claim of image absence.
- 25 simulated DOM tests passed; actual image bytes and live deployment not tested. Integration commit 3071f94960a98b2fc64a20b13da5d1e87f0ac71b.

## Batch — 198 mappings (2026-12-15)
- cedajo01: [José Ceda on August 3, 2007.jpg](https://commons.wikimedia.org/wiki/File:Jos%C3%A9_Ceda_on_August_3,_2007.jpg), Joel Dinda, crop UCinternational, CC BY 2.0, Flickr review 2015-06-21, Q3186242 matches register, revision 909225771.
- baezsa01: [Sandy Baez (42286484562) (cropped).jpg](https://commons.wikimedia.org/wiki/File:Sandy_Baez_(42286484562)_(cropped).jpg), Michael Stokes, crop Denniscabrams, CC BY 2.0, Flickr review 2018-11-07, Q50824516 matches register; original also reviewed. Date discrepancy not asserted in profile.
- cabrege01: [Génesis Cabrera 2026.jpg](https://commons.wikimedia.org/wiki/File:G%C3%A9nesis_Cabrera_2026.jpg), Minda Haas Kuhlmann, crop HonkBase, CC BY 4.0, Flickr review 2026-06-25, named caption and depicts metadata, revision 1287644850.
- Napoleon Calzado (3838226671).jpg direct description-page retrieval failed; cropped alternative listed but not yet reviewed. Robinson Tejeda on July 29, 2009.jpg listed but exact register name search did not match; check alias before integration. Juan Abreu searches returned unrelated Spanish painter; Edwar Cabrera, Omar Beltre, Lendy Castillo searches did not yield verified individual files. Miguel Almonte and Rhiner Cruz previously recorded; not repeated. 
- 15 simulated DOM checks passed; image bytes, visual verification and production deployment not tested. Integration commit c2506b6e7891010e644ef2afca6354a5794daba8.

## Batch — 200 mappings (2026-12-15)
- herrero02: [Rosell Herrera (cropped).jpg](https://commons.wikimedia.org/wiki/File:Rosell_Herrera_(cropped).jpg), Minda Haas Kuhlmann, crop Denniscabrams, CC BY 2.0; Flickr review 2018-08-11; Q21622596 matches register; revision 1086400771.
- liriary01: [Rymer Liriano.jpg](https://commons.wikimedia.org/wiki/File:Rymer_Liriano.jpg), Dirk Hansen (Djh57), own work, structured license CC BY-SA 3.0, revision 1149754398; named caption, 1991 birth category and Padres farm system support identity.
- Direct description-page requests failed for Ruddylugo.jpg; Román Méndez on March 13, 2012.jpg; MG 6628 Abel De Los Santos.jpg; Napoleon Calzado (3838226671) (cropped).jpg; Sandy Martínez.jpg. All were listed in Commons Dominican baseball category; no approval inferred. Both Calzado versions now recorded as inaccessible through direct retrieval; do not repeat identical route.
- Luis Marte has two register IDs (1986 and 1993); indexed file searches yielded no verified individual file. Juan Nicasio already mapped. Luis Lebron, Luis Munoz and Kelvin De La Cruz had no matching exact name in register extraction; aliases not checked.
- 10 simulated DOM checks passed; image bytes, visual verification and production deployment not tested. Integration commit 41b27221c5b22360271836dff2366351147c1826.

## Batch — 201 mappings (2026-12-15)
- valdelu01: [Jairo Asencio on July 13, 2013 (cropped).jpg](https://commons.wikimedia.org/wiki/File:Jairo_Asencio_on_July_13,_2013_(cropped).jpg), Keith Allison, crop UCinternational, CC BY-SA 2.0, revision 1180202513. Category Q3160591 matches register and original file Wikidata usage. Original revision 882772031 confirms Flickr review by Leoboudv on 2013-07-26. Both pages retrieved through Category:Jairo Asencio links.
- Direct file requests inaccessible: Randor Bierd 2008.jpg; José Valdez on July 31, 2015.jpg; Jose Valdez (97425771) (cropped).jpg. Two José Valdez register identities (1983 and 1990); no assignment made. Avoid repeating identical direct requests; use team category links.
- Eight already mapped players skipped. Samuel Deduno exact name not returned in initial register extraction; resolve alias before assignment.
- Five simulated DOM tests passed; actual image bytes, visual identity and live deployment not tested. Integration commit 77911fea259a4d49cf9dbd496103f0621830c82d.

## Batch — 206 mappings (2026-12-15)
- delaceu01: [EulogioDeLaCruz.jpg](https://commons.wikimedia.org/wiki/File:EulogioDeLaCruz.jpg) — Rabbethan (English Wikipedia), CC BY-SA/3.0. Individual description and license inspected via category links.
- delarto01: [CD-De-La-Rosa-2.jpg](https://commons.wikimedia.org/wiki/File:CD-De-La-Rosa-2.jpg) — Cake6, CC BY-SA/3.0. Individual description and license inspected via category links.
- gomezma01: [Mauro Gómez on May 7, 2007.jpg](https://commons.wikimedia.org/wiki/File:Mauro%20G%C3%B3mez%20on%20May%207%2C%202007.jpg) — Joel Dinda (crop: UCinternational), CC BY/2.0. Individual description and license inspected via category links.
- hansoal01: [20170718 Dodgers-WhiteSox Alen Hanson (cropped).jpg](https://commons.wikimedia.org/wiki/File:20170718%20Dodgers-WhiteSox%20Alen%20Hanson%20(cropped).jpg) — TonyTheTiger (crop: Denniscabrams), CC BY-SA/4.0. Individual description and license inspected via category links.
- hernaan01: [8TH 6540 Anderson Hernández (cropped).jpg](https://commons.wikimedia.org/wiki/File:8TH%206540%20Anderson%20Hern%C3%A1ndez%20(cropped).jpg) — MissChatter (crop: UCinternational), CC BY/2.0. Individual description and license inspected via category links.
- Deduno category Q3471103; all three file descriptions retrieved. Existing mapping Samuel Deduno on June 27, 2013.jpg (Benjamin Reed, crop UCinternational, BY-SA 2.0) confirmed, Flickr review 2014-07-20. Alternatives DedunoMN.JPG (Kaskelcarson, BY-SA 3.0) and Samuel Deduno 2011.jpg (SD Dirk, BY 2.0, Flickr review 2011-04-29). No duplicate added.
- Bill Castro Royals.jpg withheld: US public domain only with explicit Germany copyright warning. Group photograph alternative pending.
- Randor Bierd 2008.jpg listed in Baltimore Orioles team category; no linked individual page exposed in retrieved text. José Valdez searches returned unrelated results; team-specific review pending for both IDs.
- Category A–H selected-name register comparison identified 20 unmapped IDs; five integrated. Remaining: alvarel01, barrelu01, canaral01, castial01, castrbi01, depaujo02, diazmi02, duranca01, duranez01, encarje01, flories01, garciro03, guzmajo03, hernael02, ogandcr01. This was a subset of category names, not exhaustive extraction.
- 25 simulated DOM checks passed; no actual image-byte or production browser check. Integration commit 00ecf2286349341f3ee134ad3aed7af96bd3395b.

## Batch — 209 mappings (2026-12-15)
- canaral01: Alexander Canario (52372277507) (cropped).jpg — Minda Haas Kuhlmann, crop Denniscabrams, CC BY 2.0; Commons revision 1275313630, named description, Iowa Cubs 2022, Wikidata usage Q110403054; register name matched, register QID absent.
- flories01: Estevan Florial on July 17, 2022.jpg — Jeffrey Hayes, crop UCinternational, CC BY 2.0; revision 1285652067, named description and player category.
- duranez01: Ezequiel Duran Texas Rangers at Oakland Athletics - May 12, 2023 (52910341611) (cropped).jpg — Adam Moss, crop 唐貴台湾棒球好開示, CC BY-SA 2.0; retrieved through Category:Ezequiel Duran (birth date 1999-05-22 matches register), named filename and category, not visually checked.
- Joel Guzman (1190261943).jpg rejected: accordion musician Q1477231, not baseball player Q6119973. Correct category has nine files; individual review pending.
- MLB official video pages identified: https://www.mlb.com/video/david-ortiz-hits-home-run-no-500 and https://www.mlb.com/video/pedro-martinez-s-17-k-game. Derived unified-player embed URL retrieval failed in web tool; not added as verified embeds. Other candidates pending, not claimed searched.
- 15 simulated DOM checks passed. No live image spot-check or deployment verification this batch.


## Batch — 210 mappings (2026-12-15)
- depaujo02: [José de Paula pitching for the New York Yankees in 2015 spring training (Cropped).jpg](https://commons.wikimedia.org/wiki/File:Jos%C3%A9_de_Paula_pitching_for_the_New_York_Yankees_in_2015_spring_training_(Cropped).jpg), apardavila, crop uploaded by Yyang Sr. GakupoKaito, CC BY-SA 2.0; revision 1302640365; Flickr review 2021-11-11; Q18817829 and 1988-03-04 match register.
- Ezequiel Duran already mapped at parent; individual file page reconfirmed, no duplicate.
- Official direct MLB links for Pedro Martinez (17 strikeouts) and David Ortiz (2004 ALCS walk-off homer) added using existing localized video label. Not represented as embeds. Sources: https://www.mlb.com/video/pedro-martinez-s-17-k-game ; https://www.mlb.com/video/ortiz-s-walk-off-homer-c7036581.
- Static media-map and URL checks passed for all five language keys. No DOM/browser, image-byte or deployment test executed in this batch.


## Batch — 215 mappings (2026-12-15)
- diazmi02: [Miguel Díaz pitching 6.19.21.jpg](https://commons.wikimedia.org/wiki/File:Miguel%20D%C3%ADaz%20pitching%206.19.21.jpg), Ryan Casey Aguinaldo, CC by-sa/4.0; individual Commons description and license inspected; named file and category/depicts matched register. Rony García Flickr review 2021-04-05, Q104834382 matches register. Elier and Luis category birth dates match register. Miguel and Jerar own-work declarations.
- hernael02: [Elier Hernandez (47550388132) (cropped).jpg](https://commons.wikimedia.org/wiki/File:Elier%20Hernandez%20(47550388132)%20(cropped).jpg), Minda Haas Kuhlmann (crop: Denniscabrams), CC by/2.0; individual Commons description and license inspected; named file and category/depicts matched register. Rony García Flickr review 2021-04-05, Q104834382 matches register. Elier and Luis category birth dates match register. Miguel and Jerar own-work declarations.
- barrelu01: [Luis Barrera (49594202712) (cropped).jpg](https://commons.wikimedia.org/wiki/File:Luis%20Barrera%20(49594202712)%20(cropped).jpg), Jeff Marquis (crop: 唐貴台湾棒球好開示), CC by/2.0; individual Commons description and license inspected; named file and category/depicts matched register. Rony García Flickr review 2021-04-05, Q104834382 matches register. Elier and Luis category birth dates match register. Miguel and Jerar own-work declarations.
- garciro03: [Rony García in 2019 Tampa Tarpons.jpg](https://commons.wikimedia.org/wiki/File:Rony%20Garc%C3%ADa%20in%202019%20Tampa%20Tarpons.jpg), Bryan Green (crop: 佾珜), CC by-sa/2.0; individual Commons description and license inspected; named file and category/depicts matched register. Rony García Flickr review 2021-04-05, Q104834382 matches register. Elier and Luis category birth dates match register. Miguel and Jerar own-work declarations.
- encarje01: [Jerar Encarnacion Standing on 2nd Base (2).jpg](https://commons.wikimedia.org/wiki/File:Jerar%20Encarnacion%20Standing%20on%202nd%20Base%20(2).jpg), HRVdriveblue4449, CC by/4.0; individual Commons description and license inspected; named file and category/depicts matched register. Rony García Flickr review 2021-04-05, Q104834382 matches register. Elier and Luis category birth dates match register. Miguel and Jerar own-work declarations.
- Official direct MLB link added for Adrián Beltré's 3000th hit, 2017-07-30: https://www.mlb.com/video/beltre-s-3-000th-hit-c1668205583. Not an embed.
- Remaining six IDs: alvarel01, castial01, castrbi01, duranca01, guzmajo03, ogandcr01. Category/file discovery for all except Bill Castro; individual license review pending. Unrelated Cuban Alberto Castillo file excluded.
- 25 simulated DOM media checks passed across five languages; no real browser, image-byte or deployment test executed.


## Batch — 217 mappings (2026-12-15)
- castial01: https://commons.wikimedia.org/wiki/File:Alberto_Castillo_(51009934682)_(cropped).jpg — Jeffrey Hayes, crop 唐貴台湾棒球好開示, CC BY 2.0; revision 910404694, depicts and catcher category, Kansas City 2004.
- guzmajo03: https://commons.wikimedia.org/wiki/File:CD-Joel-Guzman20110609.jpg — Cake6, own work, CC BY-SA 3.0 selected, revision 842424848, Q6119973 and named description. Alternative Cathy T photo individually reviewed, not added.
- Carlos Duran crop revision 1304118648 withheld because EXIF says all rights reserved despite CC BY 4.0 listing. Cristofer Ogando crop revision 994198073 withheld pending original video license evidence. Elvis Alvarado indexed search yielded unrelated names; Bill Castro not independently researched this batch, earlier Germany warning remains.
- Direct official MLB links added: https://www.mlb.com/video/juan-soto-s-250th-home-run ; https://www.mlb.com/video/fernando-tatis-jr-homers-1-on-a-fly-ball-to-left-field. Not verified embeds.
- Initial selected-name I–P category comparison (https://commons.wikimedia.org/wiki/Category:Baseball_players_from_the_Dominican_Republic): unmapped exact register matches: labouja01 Jairo Labourt; javieju01 Julian Javier; lakeju01 Junior Lake; lametdi01 Dinelson Lamet; laurera01 Ramon Laureano; lopezre01 Reynaldo Lopez; lugoju01 Julio Lugo; madriwa01 Warner Madrigal; marteje01 Jefry Marte; martevi01 Victor Marte; martife02 Fernando Martinez; martimi02 Michael Martinez; mateoma01 Marcos Mateo; mateojo01 Jorge Mateo; mazarno01 Nomar Mazara; mejiafr01 Francisco Mejia; mejiaje01 Jenrry Mejia; mesajo01 Jose Mesa; mesame01 Melky Mesa; motagu01 Guillermo Mota; munozya01 Yairo Munoz; norbejo01 Jordan Norberto; nunezed02 Eduardo Nunez; ogandal01 Alexi Ogando; ortizra01 Ramon Ortiz; pachecr01 Cristian Pache; paulife01 Felipe Paulino; pauliro01 Ronny Paulino. Not exhaustive; individual file review pending.
- 10 simulated DOM photo checks passed across five languages. No browser, image-byte or deployment test executed.


## Batch — 222 mappings (2026-12-15)
- laurera01: [RamonLaureano.jpg](https://commons.wikimedia.org/wiki/File:RamonLaureano.jpg), Reunion (cropped by author), CC by/4.0; individual Commons description and license inspected, named identity matched register.
- lugoju01: [Julio Lugo 2009.jpg](https://commons.wikimedia.org/wiki/File:Julio%20Lugo%202009.jpg), shgmom56 (uploaded by UCinternational), CC by-sa/2.0; individual Commons description and license inspected, named identity matched register.
- mazarno01: [Nomar Mazara (52056347186).jpg](https://commons.wikimedia.org/wiki/File:Nomar%20Mazara%20(52056347186).jpg), Jeffrey Hyde, CC by-sa/2.0; individual Commons description and license inspected, named identity matched register.
- nunezed02: [Eduardo Nunez (6093322319).jpg](https://commons.wikimedia.org/wiki/File:Eduardo%20Nunez%20(6093322319).jpg), Keith Allison, CC by-sa/2.0; individual Commons description and license inspected, named identity matched register.
- lametdi01: [Dinelson Lamet pitching for the San Diego Padres in 2017 (Cropped).jpg](https://commons.wikimedia.org/wiki/File:Dinelson%20Lamet%20pitching%20for%20the%20San%20Diego%20Padres%20in%202017%20(Cropped).jpg), MFOOZ1 (crop: 佾珜), CC by-sa/2.0; individual Commons description and license inspected, named identity matched register.
- License review dates: Lugo 2009-08-27; Mazara 2022-05-09; Nunez 2012-05-23; Lamet 2021-12-22. Laureano own work, revision 1175777216.
- Direct official MLB links added: https://www.mlb.com/video/ramon-laureano-s-two-stellar-catches ; https://www.mlb.com/video/statcast-mazara-s-505-ft-blast-x2982 ; https://www.mlb.com/video/dinelson-lamet-s-4-strikeouts. Not verified embeds.
- 25 simulated DOM photo checks passed across five languages. No browser, image-byte or deployment test executed. Remaining 23 I–P candidates not individually reviewed in this batch.


## Batch — 229 mappings (2026-12-15)
- lopezre01: [Reynaldo López on August 23, 2016.jpg](https://commons.wikimedia.org/wiki/File:Reynaldo%20L%C3%B3pez%20on%20August%2023%2C%202016.jpg), Keith Allison (crop: UCinternational), by-sa/2.0; individual Commons description and license inspected; register name Reynaldo Lopez.
- lakeju01: [Junior Lake on August 14, 2015.jpg](https://commons.wikimedia.org/wiki/File:Junior%20Lake%20on%20August%2014%2C%202015.jpg), Keith Allison (crop: UCinternational), by-sa/2.0; individual Commons description and license inspected; register name Junior Lake.
- mesajo01: [José Mesa (cropped).jpg](https://commons.wikimedia.org/wiki/File:Jos%C3%A9%20Mesa%20(cropped).jpg), Coberst (crop: CutOffTies), by-sa/3.0; individual Commons description and license inspected; register name Jose Mesa.
- pachecr01: [Cristian Pache from Nationals vs. Braves at Nationals Park, April 6th, 2021 (All-Pro Reels Photography) (51101531176) (cropped).png](https://commons.wikimedia.org/wiki/File:Cristian%20Pache%20from%20Nationals%20vs.%20Braves%20at%20Nationals%20Park%2C%20April%206th%2C%202021%20(All-Pro%20Reels%20Photography)%20(51101531176)%20(cropped).png), All-Pro Reels (crop: 唐貴台湾棒球好開示), by-sa/2.0; individual Commons description and license inspected; register name Cristian Pache.
- mejiafr01: [Francisco Mejia (26535690801) (cropped).jpg](https://commons.wikimedia.org/wiki/File:Francisco%20Mejia%20(26535690801)%20(cropped).jpg), Joel Dinda (crop: Denniscabrams), by/2.0; individual Commons description and license inspected; register name Francisco Mejia.
- mateojo01: [Jorge Mateo.jpg](https://commons.wikimedia.org/wiki/File:Jorge%20Mateo.jpg), Bryan Green (crop: Editorofthewiki), by-sa/2.0; individual Commons description and license inspected; register name Jorge Mateo.
- ogandal01: [Alexi Ogando Braves.jpg](https://commons.wikimedia.org/wiki/File:Alexi%20Ogando%20Braves.jpg), D. Benjamin Miller, zero/1.0; individual Commons description and license inspected; register name Alexi Ogando.
- Flickr license reviews: Lopez 2016-08-25, Lake 2015-12-06, Mateo 2020-05-17. Ogando own work CC0. Mesa selected CC BY-SA 3.0 from offered licenses. Pache and Mejia derivative file licenses inspected, original source review not independently repeated.
- Direct official MLB links added: https://www.mlb.com/video/jorge-mateo-s-smooth-spinning-play ; https://www.mlb.com/video/cristian-pache-makes-a-diving-catch-to-end-the-1st ; https://www.mlb.com/video/reynaldo-lopez-strikes-out-six-in-scoreless-start ; https://www.mlb.com/video/francisco-mejia-s-four-hit-game-x9080. Not verified embeds.
- 35 simulated DOM photo checks passed across five languages. No real browser, image-byte or deployment test executed. Remaining 16 I–P candidates not individually reviewed in this batch.


## Batch — 234 mappings (2026-12-15)
- paulife01: [201205025-0822a Felipe Paulino.jpg](https://commons.wikimedia.org/wiki/File:201205025-0822a%20Felipe%20Paulino.jpg), Keith Allison, by-sa/2.0; individual Commons description/license and register name Felipe Paulino checked.
- pauliro01: [Ronny Paulino on June 19, 2009.jpg](https://commons.wikimedia.org/wiki/File:Ronny%20Paulino%20on%20June%2019%2C%202009.jpg), humbertomoreno (crop: UCinternational), by/2.0; individual Commons description/license and register name Ronny Paulino checked.
- motagu01: [DSC 6766.NEF Guillermo Mota.jpg](https://commons.wikimedia.org/wiki/File:DSC%206766.NEF%20Guillermo%20Mota.jpg), david owen (crop: UCinternational), by/2.0; individual Commons description/license and register name Guillermo Mota checked.
- munozya01: [Yairo Munoz profile 2018.jpg](https://commons.wikimedia.org/wiki/File:Yairo%20Munoz%20profile%202018.jpg), Johnmaxmena2, by-sa/4.0; individual Commons description/license and register name Yairo Munoz checked.
- marteje01: [Jefry Marte (29244881140).jpg](https://commons.wikimedia.org/wiki/File:Jefry%20Marte%20(29244881140).jpg), vpking, by-sa/2.0; individual Commons description/license and register name Jefry Marte checked.
- Flickr license reviews: Felipe Paulino 2012-05-27, Ronny Paulino 2009-07-03, Mota 2008-12-21, Marte 2021-04-16; Munoz own work CC BY-SA 4.0.
- Direct official MLB link: https://www.mlb.com/video/munoz-s-solo-long-ball-c2132704483. Not verified embed.
- 25 simulated DOM photo checks passed across five languages. No real browser, image-byte or deployment test executed. Remaining eleven I–P candidates not individually reviewed in this batch.


## Batch — 240 mappings (2026-12-15)
- norbejo01: [Jordan Norberto on July 27, 2012.jpg](https://commons.wikimedia.org/wiki/File:Jordan%20Norberto%20on%20July%2027%2C%202012.jpg), Keith Allison (crop: UCinternational), by-sa/2.0; individual Commons description/license and register name checked.
- ortizra01: [Ramón Ortiz on April 17, 2013.jpg](https://commons.wikimedia.org/wiki/File:Ram%C3%B3n%20Ortiz%20on%20April%2017%2C%202013.jpg), james_in_to (crop: UCinternational), by/2.0; individual Commons description/license and register name checked.
- mesame01: [Melky Mesa 2012.jpg](https://commons.wikimedia.org/wiki/File:Melky%20Mesa%202012.jpg), Jared Weiner Photography, by/2.0; individual Commons description/license and register name checked.
- martimi02: [Michael Martínez Game 7 of 2016 World Series.jpg](https://commons.wikimedia.org/wiki/File:Michael%20Mart%C3%ADnez%20Game%207%20of%202016%20World%20Series.jpg), Arturo Pardavila III (crop: Beisbol), by/2.0; individual Commons description/license and register name checked.
- martife02: [Fernando Martínez on June 17, 2009.jpg](https://commons.wikimedia.org/wiki/File:Fernando%20Mart%C3%ADnez%20on%20June%2017%2C%202009.jpg), Keith Allison (crop: UCinternational), by-sa/2.0; individual Commons description/license and register name checked.
- mejiaje01: [Jenrry Mejía (51006220528) (cropped).jpg](https://commons.wikimedia.org/wiki/File:Jenrry%20Mej%C3%ADa%20(51006220528)%20(cropped).jpg), Jeffrey Hayes (crop: 唐貴台湾棒球好開示), by/2.0; individual Commons description/license and register name checked.
- Flickr license reviews: Norberto 2012-07-31; Ortiz 2013-04-19; Mesa 2012-10-22; Michael Martinez 2016-11-03; Fernando Martinez 2009-07-06; Mejia original 2022-10-01 (crop separately checked).
- Direct official MLB link: https://www.mlb.com/video/martinez-s-leaping-catch-c730401483 (2016-05-23). Not verified embed. Other video searches returned unrelated players or no suitable clip; no additions inferred.
- 30 simulated DOM photo checks passed across five languages. No real browser, image-byte or deployment test executed. Remaining five I–P candidates Labourt, Javier, Madrigal, Victor Marte, Marcos Mateo: indexed searches returned categories or no individual verified file; category review pending.


## Batch — 245 mappings (2026-12-15)
- labouja01: [Jairo Labourt (36907213955).jpg](https://commons.wikimedia.org/wiki/File:Jairo%20Labourt%20(36907213955).jpg), Jeffrey Hyde, by-sa/2.0; named description, category and register name Jairo Labourt checked.
- javieju01: [Julián Javier in 2017 - 1967 St.Louis Cardinals Reunion team (cropped).jpg](https://commons.wikimedia.org/wiki/File:Juli%C3%A1n%20Javier%20in%202017%20-%201967%20St.Louis%20Cardinals%20Reunion%20team%20(cropped).jpg), Johnmaxmena2 (crop: Beisbol), by-sa/4.0; named description, category and register name Julian Javier checked.
- madriwa01: [20130803 Warner Antonio Madrigal, pitcher of the Chunichi Dragons, at Yokohama Stadium.JPG](https://commons.wikimedia.org/wiki/File:20130803%20Warner%20Antonio%20Madrigal%2C%20pitcher%20of%20the%20Chunichi%20Dragons%2C%20at%20Yokohama%20Stadium.JPG), ぽこ太郎, by-sa/3.0; named description, category and register name Warner Madrigal checked.
- martevi01: [HC-Victor-Marte.jpg](https://commons.wikimedia.org/wiki/File:HC-Victor-Marte.jpg), 計記録 (Japanese Wikipedia), by-sa/3.0; named description, category and register name Victor Marte checked.
- mateoma01: [Marcos Mateo on March 12, 2012.jpg](https://commons.wikimedia.org/wiki/File:Marcos%20Mateo%20on%20March%2012%2C%202012.jpg), mjl816 (crop: UCinternational), by-sa/2.0; named description, category and register name Marcos Mateo checked.
- Individual Commons revisions: Labourt 1070776833 (Flickr review 2020-12-16); Javier 1179009234 (own work, extracted crop); Madrigal 1165997872 (own work; EXIF year conflicts with description, no date asserted); Marte migrated Japanese Wikipedia own work, CC BY-SA 3.0 via GFDL migration; Mateo 832693736 (Flickr review 2012-03-25). All five remaining selected I–P candidates mapped.
- Direct official MLB links added: https://www.mlb.com/video/30-para-la-historia-julian-javier ; https://www.mlb.com/video/vlad-guerrero-doing-impossible-things. Not verified embeds.
- Selected R–Z category comparison (https://commons.wikimedia.org/w/index.php?subcatfrom=Rosario%2C+Albert%0AAlberto+Rosario&title=Category%3ABaseball_players_from_the_Dominican_Republic): unmapped exact register matches: rosaral01 Alberto Rosario; salazda01 Danny Salazar; santara01 Rafael Santana; santade01 Dennis Santana; santada01 Danny Santana; sierrmo01 Moises Sierra; sosasa01 Sammy Sosa; tatisfe01 Fernando Tatis; taverwi01 Willy Taveras; tavarju01 Julian Tavarez; torresa01 Salomon Torres; troncra01 Ramon Troncoso; valdejo02 Jordany Valdespin; valdeph01 Phillips Valdez; vargacl01 Claudio Vargas; villaca01 Carlos Villanueva; violape01 Pedro Viola; vizcaar01 Arodys Vizcaino; yanes01 Esteban Yan; ynoara01 Rafael Ynoa. Not exhaustive; individual file review pending.
- 25 simulated DOM photo checks passed across five languages. No real browser, image-byte or deployment test executed.


## Batch — 249 mappings (2026-12-15)
- sosasa01: [Sammy Sosa (51009953001) (cropped).jpg](https://commons.wikimedia.org/wiki/File:Sammy%20Sosa%20(51009953001)%20(cropped).jpg), Jeffrey Hayes (crop: 唐貴台湾棒球好開示), by/2.0; individual Commons description/license and register name Sammy Sosa checked.
- tatisfe01: [Fernando Tatis 2009.jpg](https://commons.wikimedia.org/wiki/File:Fernando%20Tatis%202009.jpg), Keith Allison, by-sa/2.0; individual Commons description/license and register name Fernando Tatis checked.
- salazda01: [Danny Salazar (34950860151).jpg](https://commons.wikimedia.org/wiki/File:Danny%20Salazar%20(34950860151).jpg), Erik Drost, by/2.0; individual Commons description/license and register name Danny Salazar checked.
- villaca01: [Carlos Villanueva on July 27, 2012.jpg](https://commons.wikimedia.org/wiki/File:Carlos%20Villanueva%20on%20July%2027%2C%202012.jpg), James G (crop: UCinternational), by/2.0; individual Commons description/license and register name Carlos Villanueva checked.
- Sosa crop revision 832637539, parent revision 971331875; Tatis Flickr review 2011-07-12; Salazar Flickr review 2018-02-19; Villanueva Flickr review 2015-05-10. No visual identity or image-byte test.
- Direct official MLB links added: https://www.mlb.com/video/sosa-s-600th-homer-c20052387 ; https://www.mlb.com/video/fernando-tatis-hits-two-grand-slams-in-one-inning ; https://www.mlb.com/video/danny-salazar-called-strike-to-manny-machado ; https://www.mlb.com/video/villanueva-fools-werth-again-c967720583. Not verified embeds.
- 20 simulated DOM photo checks passed across five languages. No real browser or deployment test executed. Remaining 16 Q–Z candidates not individually reviewed in this batch.


## Batch — 253 mappings (2026-12-15)
- taverwi01: [Willy Taveras.jpg](https://commons.wikimedia.org/wiki/File:Willy%20Taveras.jpg), Andrew Malone, by/2.0; individual Commons description/license and register name Willy Taveras checked.
- santade01: [Dennis Santana 2024.png](https://commons.wikimedia.org/wiki/File:Dennis%20Santana%202024.png), Johnmaxmena2, by/4.0; individual Commons description/license and register name Dennis Santana checked.
- santada01: [Danny Santana with the Texas Rangers in 2019 (Cropped).jpg](https://commons.wikimedia.org/wiki/File:Danny%20Santana%20with%20the%20Texas%20Rangers%20in%202019%20(Cropped).jpg), Ian D'Andrea (crop uploaded by Yyang Sr. GakupoKaito), by-sa/2.0; individual Commons description/license and register name Danny Santana checked.
- vizcaar01: [Arodys Vizcaíno on July 27, 2015.jpg](https://commons.wikimedia.org/wiki/File:Arodys%20Vizca%C3%ADno%20on%20July%2027%2C%202015.jpg), Keith Allison (crop: UCinternational), by-sa/2.0; individual Commons description/license and register name Arodys Vizcaino checked.
- Taveras revision 966608776, Flickr review 2020-09-05; Dennis Santana revision 1201033588, own work; Danny Santana crop revision 978043171, original file separately reviewed with Flickr confirmation 2021-03-31; Vizcaino revision 916542339, Flickr review 2015-07-30, Q2863440. No image-byte or visual verification.
- Direct official MLB video pages: https://www.mlb.com/video/michael-busch-strikes-out-swinging-ougwod ; https://www.mlb.com/braves/video/vizcaino-earns-the-save. Not verified embeds. Danny Santana grand slam search returned other Santana players; not integrated. Jordany Valdespin filename discovered but individual file not opened. Remaining 12 Q–Z candidates not individually reviewed.
- 20 simulated DOM photo checks passed across five languages. No real browser or deployment test executed.


## Batch — 258 mappings (2026-12-15)
- sierrmo01: [Moisés Sierra on May 17, 2014.jpg](https://commons.wikimedia.org/wiki/File:Mois%C3%A9s%20Sierra%20on%20May%2017%2C%202014.jpg), Jill Carlson (crop: UCinternational), by/2.0; individual Commons description/license and register name Moises Sierra checked.
- valdejo02: [Jordany Valdespin on July 25, 2012.jpg](https://commons.wikimedia.org/wiki/File:Jordany%20Valdespin%20on%20July%2025%2C%202012.jpg), slgckgc (crop: UCinternational), by/2.0; individual Commons description/license and register name Jordany Valdespin checked.
- troncra01: [Ramon Troncoso in the set position in August 2008.jpg](https://commons.wikimedia.org/wiki/File:Ramon%20Troncoso%20in%20the%20set%20position%20in%20August%202008.jpg), shgmom56, by-sa/2.0; individual Commons description/license and register name Ramon Troncoso checked.
- tavarju01: [Julian Tavarez (51004151183) (cropped).jpg](https://commons.wikimedia.org/wiki/File:Julian%20Tavarez%20(51004151183)%20(cropped).jpg), Jeffrey Hayes (crop: 唐貴台湾棒球好開示), by/2.0; individual Commons description/license and register name Julian Tavarez checked.
- vargacl01: [Claudio Vargas on August 16, 2009.jpg](https://commons.wikimedia.org/wiki/File:Claudio%20Vargas%20on%20August%2016%2C%202009.jpg), Steve Paluch (crop: UCinternational), by/2.0; individual Commons description/license and register name Claudio Vargas checked.
- Flickr license reviews: Sierra 2015-06-02; Valdespin 2012-07-26; Troncoso 2008-08-12; Tavarez original 2022-09-07 (crop checked separately); Vargas 2009-08-18. Tavarez alternative uncategorized CC0 file not selected; Vargas individual page retrieved via team category after direct request failed.
- Direct official MLB interview: https://www.mlb.com/video/valdespin-recuerda-hazana (2020-02-04). Not verified embed.
- 25 simulated DOM photo checks passed across five languages. No real browser, image-byte or deployment test executed. Seven remaining Q–Z candidates not individually reviewed in this batch.


## Batch — 264 mappings (2026-12-15)
- torresa01: [Salomón Torres.jpg](https://commons.wikimedia.org/wiki/File:Salom%C3%B3n%20Torres.jpg), Wknight94, by-sa/3.0; individual Commons description/license and register name Salomon Torres checked.
- valdeph01: [Phillips Valdez (35427048213).jpg](https://commons.wikimedia.org/wiki/File:Phillips%20Valdez%20(35427048213).jpg), Jeffrey Hyde, by-sa/2.0; individual Commons description/license and register name Phillips Valdez checked.
- santara01: [Raphysantana.jpg](https://commons.wikimedia.org/wiki/File:Raphysantana.jpg), Johnmaxmena2, zero/1.0; individual Commons description/license and register name Rafael Santana checked.
- violape01: [Pedro Viola.jpg](https://commons.wikimedia.org/wiki/File:Pedro%20Viola.jpg), Chris J. Nelson (Chrisjnelson), by/3.0; individual Commons description/license and register name Pedro Viola checked.
- yanes01: [Esteban Yan.jpg](https://commons.wikimedia.org/wiki/File:Esteban%20Yan.jpg), HappyHarvick2962 (crop and shadow adjustment: WikiPedant), by-sa/3.0; individual Commons description/license and register name Esteban Yan checked.
- ynoara01: [Rafael Ynoa on July 4, 2014.jpg](https://commons.wikimedia.org/wiki/File:Rafael%20Ynoa%20on%20July%204%2C%202014.jpg), Minda Haas (crop: UCinternational), by/2.0; individual Commons description/license and register name Rafael Ynoa checked.
- Torres revision 1177163580; Valdez revision 1152911831, Flickr review 2020-12-17; Santana revision 1278457352 own-work CC0; Viola author requests full name Chris J. Nelson, EXIF differs from caption date, no date asserted; Yan crop and tonal adjustments by WikiPedant; Ynoa Flickr review 2015-10-15. Alberto Rosario category request inaccessible, no approved file.
- Direct official MLB video pages: https://www.mlb.com/video/phillips-valdez-s-impressive-play?t=mlb-pipeline ; https://www.mlb.com/video/yan-homers-in-first-mlb-at-bat-c281315083 ; https://www.mlb.com/cardinals/video/mets-turn-two-win-game-c2475670783. Not verified embeds. Additional Valdez Spanish clip https://www.mlb.com/es/video/phillips-valdez-poncha-a-tres-x6544 identified but current map supports one link per player.
- 30 simulated DOM photo checks passed across five languages. No real browser, image-byte or deployment test executed. Expanded category comparison not completed.


## Multi-video gallery (2026-12-15)
- Migrated all 26 direct links unchanged to arrays. Added 11 official MLB video pages with five localized titles; no new embed claims. Existing two click-to-load embeds and other profile source links unchanged. Gallery uses external links only, no automatic requests for video or thumbnails.
- pujolal01: Road to 700 home runs — https://www.mlb.com/video/albert-pujols-journey-to-no-700
- pujolal01: Home runs 699 and 700 — https://www.mlb.com/video/albert-pujols-historic-homers
- ortizda01: 500th home run — https://www.mlb.com/redsox/video/ortiz-s-500th-mlb-homer-c474221883
- ortizda01: Interview about home run 500 — https://www.mlb.com/video/papi-on-home-run-no-500-c474660883
- sosasa01: 66th home run of 1998 — https://www.mlb.com/video/sosa-s-66th-home-run-of-1998-c1872557683
- sosasa01: 60th home run of 1999 — https://www.mlb.com/video/sosa-hits-60th-home-run-of-1999-c28932317
- martipe02: Five strikeouts in the 1999 All-Star Game — https://www.mlb.com/video/pedro-dominates-national-league-c26547399
- martipe02: Nine perfect innings (1995) — https://www.mlb.com/video/pedro-loses-perfect-game-in-10th-978
- sotoju01: Three-run homer — field view — https://www.mlb.com/video/field-view-juan-soto-s-three-run-homer
- sotoju01: 428-foot home run — https://www.mlb.com/video/juan-soto-hammers-428-foot-home-run
- valdeph01: Three strikeouts against Licey — https://www.mlb.com/es/video/phillips-valdez-poncha-a-tres-x6544
- 140 simulated DOM gallery checks (all mapped players and missing register in five languages), legacy URL retention checked. No full browser or deployment test executed. Photo mapping unchanged (264). Alberto Rosario alternate indexed Commons search did not yield an individually licensed file; expanded category comparison pending.


## Gallery title localization (2026-12-15)
- Localized all 26 previously generic video titles in es/en/de/fr/it, using existing clip descriptions and URL slugs. Preserved all 37 existing gallery links. Added six previously researched MLB URLs (not re-fetched in this batch):
- ramirma02: https://www.mlb.com/video/manny-s-500th-home-run-c2811215 — 500th home run
- canoro01: https://www.mlb.com/video/cano-s-300th-career-home-run-c1844267683 — 300th home run
- colonba01: https://www.mlb.com/video/colon-s-first-career-home-run-c669453283 — First career home run
- cruzne02: https://www.mlb.com/video/nelson-cruz-homers-40-on-a-fly-ball-to-center-field — 400th home run
- cruzne02: https://www.mlb.com/video/nelson-cruz-s-first-career-hr — First career home run
- cruzne02: https://www.mlb.com/video/nelson-cruz-s-453-foot-home-run — 453-foot home run
- 155 simulated DOM gallery checks passed. No real browser or live playback test. Photo count unchanged; Elvis Alvarado crop https://commons.wikimedia.org/wiki/File:Elvis_Alvarado_(53120396506)_(cropped).jpg lists CC BY 2.0 but EXIF specifies BY-NC-SA; withheld pending original license clarification. Alberto Rosario and Jose Leclerc category requests failed. No new photo approval.


## Official video expansion (2026-12-15)
- Added 15 individually indexed official MLB pages with five localized titles each:
- bautijo02: https://www.mlb.com/video/jose-bautista-bat-flip — 2015 ALDS bat flip
- bautijo02: https://www.mlb.com/video/statcast-bautista-s-bat-flip-c523575883 — Statcast analysis of the bat flip
- bautijo02: https://www.mlb.com/video/bautista-on-career-retirement — Career retrospective
- tejadmi01: https://www.mlb.com/video/tejada-s-two-homers-in-win-c2518837483 — Two homers including a walk-off
- tejadmi01: https://www.mlb.com/video/tejada-s-300th-home-run-c12348293 — 300th home run
- tejadmi01: https://www.mlb.com/video/2004-home-run-derby — 2004 Home Run Derby victory
- tejadmi01: https://www.mlb.com/video/tejada-hits-a-slam-for-the-cycle-c1874392183 — Cycle with a grand slam
- soriaal01: https://www.mlb.com/video/must-c-classic-c30097599 — 400th home run
- soriaal01: https://www.mlb.com/video/alfonso-soriano-joins-40-40-club — Joining the 40/40 club
- maricju01: https://www.mlb.com/video/hof-bio-juan-marichal-c3979059 — Hall of Fame biography
- deverra01: https://www.mlb.com/video/rafael-devers-hits-two-home-runs — Two homers against Atlanta
- deverra01: https://www.mlb.com/video/field-view-rafael-devers-solo-home-run-x9427 — Solo homer from field view
- alcansa01: https://www.mlb.com/video/sandy-alcantara-s-complete-game — 2022 complete game
- alcansa01: https://www.mlb.com/video/alcantara-s-10-k-complete-game — Complete game with ten strikeouts
- rodriju01: https://www.mlb.com/video/julio-rodriguez-homers-20-on-a-fly-ball-to-right-center-field-cal-raleigh — 100th home run
- Vladimir Guerrero Jr. official clips found, but no matching Dominican register entry in inspected register (father has separate ID); no assignment made. Jose Cuas crop file page inaccessible; not approved. New Commons MLB-specific category identified: https://commons.wikimedia.org/wiki/Category:Major_League_Baseball_players_from_the_Dominican_Republic. Full comparison pending. Photo count unchanged.
- 190 simulated DOM gallery checks passed; no browser, live playback or deployment test executed.


## MLB-specific category and gallery expansion (2026-12-15)
- Commons category https://commons.wikimedia.org/wiki/Category:Major_League_Baseball_players_from_the_Dominican_Republic lists 188 subcategories. Initial A–F selected-name register comparison found 14 unmapped IDs: abreuwi01, alouje01, benitar01, britoeu01, caminju01, cedence01, clasejo01, cruzon01, cuasjo01, dejesan01, duncama01, espinsa01, ferrejo01, francwa01. Not exhaustive.
- abreuwi01: https://commons.wikimedia.org/wiki/File:Winston%20Abreu%202010%202.jpg — Wknight94, by-sa/3.0
- benitar01: https://commons.wikimedia.org/wiki/File:Benitez%20to%20Derrek%20Lee%20(246077363)%20(cropped).jpg — jimcchou (crop: 唐貴台湾棒球好開示), by/2.0
- britoeu01: https://commons.wikimedia.org/wiki/File:Eude%20Brito%20(3857365879).jpg — mark6mauno, by/2.0
- Winston Abreu own work, 2010 Tampa Bay Rays; Armando Benitez crop revision 1084464729, depicts matches, original page fetched; Eude Brito revision 1234397852, Flickr review 2021-03-29. Jesus Alou 1965 file withheld: US public domain only, explicit Germany warning. Remaining 10 selected candidates pending individual file review.
- New official MLB video URLs:
- ramirjo01: https://www.mlb.com/mets/video/jose-ramirez-homers-34-on-a-fly-ball-to-left-field-cwjbd9 — 250th home run
- ramirjo01: https://www.mlb.com/video/250-home-runs-250-stolen-bases — 250 home runs and 250 stolen bases
- marteke01: https://www.mlb.com/video/ketel-marte-hammers-452-foot-home-run — 452-foot home run
- marteke01: https://www.mlb.com/video/ketel-marte-s-game-tying-home-run-22 — Game-tying home run
- martest01: https://www.mlb.com/video/jacob-barnes-in-play-run-s-to-starling-marte — Walk-off single
- martest01: https://www.mlb.com/video/starling-marte-on-walk-off-hit-mets-fans — Walk-off hit interview
- encared01: https://www.mlb.com/yankees/video/recap-sea-9-laa-3-x1004 — Recap: 400th home run
- ramirha01: https://www.mlb.com/video/ramirez-s-first-and-last-homers — First and last career homers
- ramirha01: https://www.mlb.com/video/ramirez-s-mammoth-smash-c1852922183 — Home run over the Green Monster
- cuetojo01: https://www.mlb.com/video/cueto-finishes-complete-game-c1168558183 — Complete game
- jimenub01: https://www.mlb.com/rockies/video/jimenez-s-no-hitter-c7513757 — Rockies’ first no-hitter
- Vladimir Guerrero Jr. eligibility review: MLB ID 665489, born 1999-03-16 Montreal, raised Dominican Republic, named to DR 2026 WBC roster. Sources https://www.mlb.com/player/vladimir-guerrero-jr-665489 ; https://www.mlb.com/amp/news/vladimir-guerrero-jr-debut-faq.html ; https://www.mlb.com/bluejays/news/fernando-tatis-jr-joins-dominican-republic-world-baseball-classic-roster . Proposed separate heritage cohort with explicit birthplace and evidence; no change to birthplace cohort or stats, no player imported. Technical import validation pending.
- 225 simulated gallery and 15 simulated photo checks passed across five languages. No real browser, live playback, image bytes or deployment verification.


## Further MLB category media (2026-12-15)
- caminju01: https://commons.wikimedia.org/wiki/File:JuniorCaminero.jpg — Raysfanjake1984, zero/1.0; individual description/license page retrieved. Caminero revision 1301070592, Cruz 1193647612, Espinal 948014663. Crop source licenses not independently rechecked.
- cruzon01: https://commons.wikimedia.org/wiki/File:Oneil%20Cruz%20at%20bat%20(51509890653)%20(cropped).jpg — Minda Haas Kuhlmann (crop: Denniscabrams), by/2.0; individual description/license page retrieved. Caminero revision 1301070592, Cruz 1193647612, Espinal 948014663. Crop source licenses not independently rechecked.
- espinsa01: https://commons.wikimedia.org/wiki/File:Santiago%20Espinal%20(cropped).jpg — All-Pro Reels (crop: Denniscabrams), by-sa/2.0; individual description/license page retrieved. Caminero revision 1301070592, Cruz 1193647612, Espinal 948014663. Crop source licenses not independently rechecked.
- caminju01: https://www.mlb.com/video/junior-caminero-s-475-foot-home-run — official indexed video page.
- caminju01: https://www.mlb.com/video/junior-caminero-s-469-foot-home-run — official indexed video page.
- caminju01: https://www.mlb.com/video/junior-caminero-s-460-foot-home-run — official indexed video page.
- cruzon01: https://www.mlb.com/video/oneil-cruz-s-513-foot-home-run — official indexed video page.
- cruzon01: https://www.mlb.com/video/oneil-cruz-hits-a-442-foot-home-run — official indexed video page.
- Created separate review/heritage-candidates.json with sourced Guerrero Jr. career milestones and explicit exclusion from birthplace totals. No public import or full season totals. Existing statistics files untouched.
- 235 simulated gallery and 15 simulated photo checks passed across five languages. No real browser, media playback, deployment or full G–Z comparison. Other A–F candidates not individually reviewed in this batch.


## Separate heritage summary and photo (2026-12-15)
- francwa01: https://commons.wikimedia.org/wiki/File:Wander_Franco.jpg — Bryan Green, crop Editorofthewiki, CC BY-SA 2.0, previously reviewed Flickr license 2020-05-19. Integrated per prior approved source, not re-fetched this batch.
- Public heritage section appended only to players list view, five localized versions, Guerrero Jr. separate MLB career snapshot as accessed 2026-12-15. No mutation to d.players, historical data or season filters. Two prior candidate video URLs retained; source https://www.mlb.com/player/vladimir-guerrero-jr-665489. No full season-level import. Snapshot not refreshed this batch.
- Both JS files parsed successfully; 5 simulated heritage rendering and 5 simulated photo checks passed. No actual browser, image retrieval, video playback or deployment verified. No additional independently verified media added this batch.


## Guerrero Jr. separate detail profile (2026-12-15)
- Eight season rows 2019–2026 from https://baseballsavant.mlb.com/savant-player/vladimir-guerrero-jr-665489 (standard batting table); six counting totals reconciled to career snapshot (G, AB, H, HR, RBI, SB). Historical birthplace data unchanged.
- CC0 own-work photo https://commons.wikimedia.org/wiki/File:Vladimir_guerrero_jr.jpg by Hexagonsunshine, individual description, creator and depicted identity checked. Photo is separate from regular visibleMedia map.
- Three verified MLB Derby video pages: https://www.mlb.com/video/vlad-guerrero-jr-wins-2023-derby ; https://www.mlb.com/video/vlad-jr-s-longest-derby-homers ; https://www.mlb.com/video/guerreros-are-derby-champs. Existing two heritage links retained. Detail route ?heritage=665489, localized navigation and language links. 10 simulated DOM checks, syntax check, six sum checks passed. No actual browser, media playback, deployment or new regular Commons category comparison performed.


## Category G–Z register comparison and media (2026-12-15)
- Source category https://commons.wikimedia.org/wiki/Category:Major_League_Baseball_players_from_the_Dominican_Republic (revision 1069728895). Normalized exact-name matching: 110 register entries, 67 absent from regular visibleMedia map before batch. These are candidates, not unique confirmed identities or proof of absent media elsewhere. Unmatched labels: Jonathan Hernandez, Steven Moya, Rodolfo Duran, Esmerlyn Valdez, Winston Santos, Jefry Yan. Disambiguation pending.
- Unmapped candidate IDs before batch: fermijo01 fermijo02 garcilu01 garcilu03 germaes01 gonzaos01 griffal01 guerrlu01 jaimeju01 jerezwi01 leclejo01 lizra01 lunahe01 marinjh01 martean01 martefr01 marteyu01 martian02 martipe03 mateoru01 mauriro01 medinlu02 merceye01 minayju01 morelch01 moronre01 motaan01 navarya01 noeljh01 nunezab01 nunezab02 nunezde01 nunezle01 paredji01 parrajo01 pegueca01 penaje02 penawi01 perdoan01 perdoge01 perezlu01 perezti01 pujollu01 ramirca01 ramirjo02 reyesfr01 reyesjo02 romerfe01 rossora01 sanchcr01 sanchje01 santaju01 sierrma01 simonro01 sirijo01 sosajo01 sosajo02 tapiara01 taverle01 taveros01 terrelu01 urenajo01 uribeab01 valdewi01 vasqura02 ventuyo01 zabalan01.
- duncama01: https://commons.wikimedia.org/wiki/File:Mariano%20Duncan.jpg — Wknight94, by-sa/3.0; individual description/license retrieved. 
- clasejo01: https://commons.wikimedia.org/wiki/File:Jonatan%20Clase%20(55181124994).jpg — Minda Haas Kuhlmann, by/4.0; individual description/license retrieved. 
- germaes01: https://commons.wikimedia.org/wiki/File:Est%C3%A9ban%20Germ%C3%A1n%20Seibu.jpg — STB-1, by-sa/4.0; individual description/license retrieved. 
- ferrejo01: https://commons.wikimedia.org/wiki/File:Jos%C3%A9%20A.%20Ferrer.jpg — Keiteay, by/4.0; individual description/license retrieved. 
- Duncan own work 2007-03-05 revision 910823887; Clase original rather than inaccessible crop, Flickr review 2026-04-02 revision 1236994028; German own work 2013-07-31; Ferrer own work 2025-09-07 revision 1218271090. Category birth dates match register for all four.
- clasejo01: https://www.mlb.com/video/jonatan-clase-on-hitting-his-first-career-home-run — Interview about his first career homer
- clasejo01: https://www.mlb.com/video/jonatan-clase-s-three-run-homer-1 — Three-run homer in 2026
- clasejo01: https://www.mlb.com/video/jonatan-clase-homers-1-on-a-fly-ball-to-center-field — Game-tying homer in 2025
- 240 simulated gallery and 20 simulated photo checks passed, JS parsed. No actual browser, media playback or deployment verified. Heritage and historical data untouched. Other A–F candidates not individually resolved.


## G–Z individual media batch (2026-12-15)
- gonzaos01: https://commons.wikimedia.org/wiki/File:Oscar%20Gonzalez%20with%20Tohoku%20Rakuten.jpg — Hotta Akahane, by-sa/4.0; individual Commons page retrieved and register name matched.
- penaje02: https://commons.wikimedia.org/wiki/File:2025%20Astros-Cardinals%20Apr%2014%20Jeremy%20Pe%C3%B1a.png — Johnmaxmena2, by/4.0; individual Commons page retrieved and register name matched.
- morelch01: https://commons.wikimedia.org/wiki/File:Christopher%20Morel%20(Rays)%20on%20film%20(cropped).jpg — Captain Parmenter (crop: Denniscabrams), by/4.0; individual Commons page retrieved and register name matched.
- perdoge01: https://commons.wikimedia.org/wiki/File:GeraldoPerdomo.jpg — Reunion, by/4.0; individual Commons page retrieved and register name matched.
- Gonzalez revision 1097197136 (Rakuten outfielder, own work); Peña 1276981669 (Astros shortstop, own work); Morel 1271576308, crop by Denniscabrams, original page also retrieved and CC BY 4.0 confirmed; Perdomo 1271600430, own work, author also confirmed in EXIF. No image bytes downloaded. Identity based on captions/categories and register names, not facial comparison.
- penaje02: https://www.mlb.com/video/pena-s-memorable-postseason — 2022 postseason highlights; official MLB indexed result.
- penaje02: https://www.mlb.com/video/jeremy-pena-on-world-series-mvp — World Series MVP interview; official MLB indexed result.
- penaje02: https://www.mlb.com/video/field-view-jeremy-pena-s-solo-home-run-x7308 — Solo homer from field view; official MLB indexed result.
- perdoge01: https://www.mlb.com/video/measuring-the-stats-on-geraldo-perdomo-s-home-run-x7899 — Home run analysis; official MLB indexed result.
- perdoge01: https://www.mlb.com/video/an-animated-look-at-geraldo-perdomo-s-home-run — Animated home run; official MLB indexed result.
- perdoge01: https://www.mlb.com/video/geraldo-perdomo-s-home-run-through-bat-tracking-data-x6570 — Home run: bat tracking data; official MLB indexed result.
- 250 simulated gallery and 20 simulated photo checks passed; JS syntax parsed. No browser, live playback or deployment verified. Remaining eight requested names not individually resolved; no changes to heritage or historical data.


## Individual G–Z media review (2026-12-15)
- lunahe01: https://commons.wikimedia.org/wiki/File:Hector%20Luna%202012.jpg — Keith Allison, by-sa/2.0; individual Commons description and license inspected, name matched to register.
- marinjh01: https://commons.wikimedia.org/wiki/File:Jhan%20Mari%C3%B1ez%20pitching%2C%20November%2012%2C%202023%20-%201-00018.jpg — D. Benjamin Miller, zero/1.0; individual Commons description and license inspected, name matched to register.
- merceye01: https://commons.wikimedia.org/wiki/File:Yerm%C3%ADn%20Mercedes%20batting%20for%20the%20Washington%20Nationals%20organization%20in%202012%20Extended%20Spring%20Training.jpg — Bryan Green (crop: 佾珜), by-sa/2.0; individual Commons description and license inspected, name matched to register.
- noeljh01: https://commons.wikimedia.org/wiki/File:Jhonkensy%20Noel%20(52649986208).jpg — Erik Drost, by/2.0; individual Commons description and license inspected, name matched to register.
- Luna: current original replaces earlier upload, Flickr review 2012-07-16; Mariñez own work CC0, revision 1262843314; Mercedes Flickr review 2021-05-29, crop credit retained as listed; Noel Flickr review 2023-01-26. Luis Guerrero file https://commons.wikimedia.org/wiki/File:Luis_Guerrero_(6St7l7JAnRM).png lists CC BY 4.0, YouTube source license not independently confirmed; held. Andy Marté 2006 Navy photo is US public domain, held pending alternative license review; Indians (3870722019).jpg opened but license not yet resolved. Alfredo Griffin and Ronny Mauricio category URLs inaccessible. No image bytes downloaded.
- noeljh01: https://www.mlb.com/video/jhonkensy-noel-homers-1-on-a-fly-ball-to-center-field — Home run in first MLB at-bat; official MLB search result.
- noeljh01: https://www.mlb.com/guardians/video/jhonkensy-noel-on-homering-in-first-career-mlb-at-bat — Debut interview; official MLB search result.
- noeljh01: https://www.mlb.com/video/jhonkensy-noel-hits-a-450-foot-home-run — 450-foot home run; official MLB search result.
- noeljh01: https://www.mlb.com/video/jhonkensy-noel-on-his-game-tying-home-run — Game-tying homer interview; official MLB search result.
- mauriro01: https://www.mlb.com/video/ronny-mauricio-homers-1-on-a-fly-ball-to-right-center-field-nwuk1n/ — 456-foot home run; official MLB search result.
- mauriro01: https://www.mlb.com/video/a-deep-dive-into-ronny-mauricio-s-home-run-x5517 — Home run analysis; official MLB search result.
- mauriro01: https://www.mlb.com/video/jose-fermin-in-play-run-s-to-ronny-mauricio — Go-ahead home run; official MLB search result.
- 260 simulated gallery and 20 simulated photo checks passed; syntax parsed. No real browser, live playback or deployment verified. Heritage and historical data untouched.


## Additional individually reviewed media (2026-12-15)
- griffal01: https://commons.wikimedia.org/wiki/File:Alfredo%20Griffin%20first%20base%20coach.jpg — EricEnfermero, by-sa/3.0; individual Commons file description and license inspected; matched register name.
- jerezwi01: https://commons.wikimedia.org/wiki/File:Williams%20Jerez%20pitching%2C%20November%2012%2C%202023%20-%201-00021.jpg — D. Benjamin Miller, zero/1.0; individual Commons file description and license inspected; matched register name.
- lizra01: https://commons.wikimedia.org/wiki/File:Radhames%20Liz.jpg — Djh57, by-sa/3.0; individual Commons file description and license inspected; matched register name.
- paredji01: https://commons.wikimedia.org/wiki/File:Jimmy%20Paredes%20on%20May%2015%2C%202015.jpg — Keith Allison, by-sa/2.0; individual Commons file description and license inspected; matched register name.
- pegueca01: https://commons.wikimedia.org/wiki/File:Carlos%20Peguero%20on%20May%2010%2C%202011.jpg — Keith Allison, by-sa/2.0; individual Commons file description and license inspected; matched register name.
- Griffin alternative own-work coach photograph 2013-06-29; Jerez own work CC0, revision 1262843537; Liz own work 2010-03-11; Paredes Flickr license review 2015-05-19, revision 1227125879; Peguero file description credits Keith Allison and CC BY-SA 2.0. Andy Marté file request inaccessible; Mauricio alternative Ronny Mauricio (53179407803).jpg and Moronta crop individual requests inaccessible. No new Luis Guerrero original license evidence. Francis Martes, Yunior Marte, Juan Minaya, Wily Mo Peña not individually reviewed in this batch.
- martian02: https://www.mlb.com/video/a-j-minter-in-play-run-s-to-angel-martinez — Go-ahead two-run homer; official MLB indexed result.
- martian02: https://www.mlb.com/video/angel-martinez-hits-home-run-after-11-pitch-at-bat — Home run after an 11-pitch at-bat; official MLB indexed result.
- martian02: https://www.mlb.com/video/field-view-angel-martinez-two-run-home-run — Two-run homer from field view; official MLB indexed result.
- 265 simulated gallery and 25 simulated photo checks passed; syntax parsed. No real browser, image bytes, live playback or deployment verified. Heritage and historical data untouched.


## Individual media review (2026-12-15)
- penawi01: https://commons.wikimedia.org/wiki/File:Wily%20Modesto%20Pe%C3%B1a.jpg — Gaffky (extracted image), by-sa/3.0; individual Commons description and license inspected; register name matched.
- tapiara01: https://commons.wikimedia.org/wiki/File:Tapia%207.10.21.jpg — Ryan Casey Aguinaldo, by-sa/4.0; individual Commons description and license inspected; register name matched.
- ventuyo01: https://commons.wikimedia.org/wiki/File:Yordano%20Ventura%20(9080581867).jpg — Minda Haas Kuhlmann, by/2.0; individual Commons description and license inspected; register name matched.
- Peña revision 1268993958 identifies extracted image and copyright holder Gaffky; original not independently opened. Tapia revision 950217485 own work. Ventura Flickr review 2017-01-22. No image bytes downloaded.
- ventuyo01: https://www.mlb.com/video/ventura-goes-the-distance-c1175855883 — First complete game; official MLB indexed result.
- ventuyo01: https://www.mlb.com/video/ventura-ends-the-game-with-a-k-c1175840883 — Game-ending strikeout; official MLB indexed result.
- ventuyo01: https://www.mlb.com/video/remembering-yordano-ventura-c1220832583 — Remembering his career; official MLB indexed result.
- 270 simulated gallery and 15 simulated photo checks passed; syntax parsed. No browser, playback or deployment verified. Other requested candidates pending. Heritage and historical data untouched.


## Individual media review (2026-12-15)
- martian02: https://commons.wikimedia.org/wiki/File:%C3%81ngel%20Mart%C3%ADnez%202024.png — Johnmaxmena2, by/4.0; individual Commons file description and license inspected; matched register name.
- reyesfr01: https://commons.wikimedia.org/wiki/File:Franmil%20Federico%20Reyes%20Fighters%2020240504.jpg — Orixbaseballclub, by-sa/4.0; individual Commons file description and license inspected; matched register name.
- urenajo01: https://commons.wikimedia.org/wiki/File:Jos%C3%A9%20Ure%C3%B1a%20on%20April%208%2C%202016.jpg — Minda Haas Kuhlmann (crop: UCinternational), by/2.0; individual Commons file description and license inspected; matched register name.
- marteyu01: https://commons.wikimedia.org/wiki/File:Yunior%20Marte%20Phillies%202024%20(cropped).png — Zach McHoul (cropped by photographer), by-sa/4.0; individual Commons file description and license inspected; matched register name.
- Martinez revision 1165864242, own work and structured depicts; Reyes revision 1102585544, own work, Fighters 2024; Ureña Flickr review 2016-04-12 and crop credit; Yunior Marte revision 1102619547, own work cropped by uploader, original description page retrieved. Taveras 2026 PNG withheld: CC BY 4.0 page vs CC BY-SA 4.0 metadata and conflicting capture dates. Luis Perez search returned unrelated football quarterback; not approved. Francis Martes, Juan Minaya, Jose Siri categories discovered but individual file review pending; Timo Perez crop indexed but not opened. No image bytes downloaded.
- taverle01: https://www.mlb.com/video/gavin-williams-in-play-run-s-to-leody-taveras — First homer as an Oriole; official MLB indexed result.
- taverle01: https://www.mlb.com/video/leody-taveras-hammers-448-foot-home-run — 448-foot home run; official MLB indexed result.
- taverle01: https://www.mlb.com/video/slow-motion-of-taveras-home-run — 2023 ALCS homer in slow motion; official MLB indexed result.
- reyesfr01: https://www.mlb.com/video/franmil-reyes-457-foot-home-run — 457-foot home run; official MLB indexed result.
- reyesfr01: https://www.mlb.com/video/franmil-reyes-walk-off-home-run — Three-run walk-off homer; official MLB indexed result.
- reyesfr01: https://www.mlb.com/video/michael-wacha-foul-to-franmil-reyes-tgh5le — Birthday home run; official MLB indexed result.
- 280 simulated gallery and 20 simulated photo checks passed; syntax parsed. No browser, playback or deployment verified. Heritage and historical data untouched. Other documented candidates pending.


## Individual media review (2026-12-15)
- martefr01: https://commons.wikimedia.org/wiki/File:Francis%20Martes%20(51004944536)%20(cropped).jpg — Jeffrey Hayes (crop: 唐貴台湾棒球好開示), by/2.0; individual Commons file description and license inspected; matched register name.
- sirijo01: https://commons.wikimedia.org/wiki/File:Jose%20Siri%20(53625632237)%20(cropped).jpg — Ken Lund (crop: 唐貴台湾棒球好開示), by-sa/2.0; individual Commons file description and license inspected; matched register name.
- taverle01: https://commons.wikimedia.org/wiki/File:Leody%20Taveras%20Texas%20Rangers%20at%20Oakland%20Athletics%20-%20May%2012%2C%202023%20(52910340296)%20(cropped).jpg — Adam Moss (crop: 唐貴台湾棒球好開示), by-sa/2.0; individual Commons file description and license inspected; matched register name.
- Martes crop structured depicts Francis Martes, original page retrieved; Siri crop caption and depicts agree, original not independently reviewed; Taveras alternate crop revision 1114131623, original revision 1078095602 Flickr review 2024-09-22 confirms CC BY-SA 2.0. Original group photo has incomplete depicts fields; crop filename and category identify Taveras. No visual or image-byte verification. Minaya crop page retrieved but license details not inspected; pending. Luis Perez search returned unrelated football player; Timo Perez no verified file. Other candidates pending.
- sirijo01: https://www.mlb.com/video/gunnar-henderson-flies-out-sharply-to-center-fielder-jose-siri — Home run robbery; official MLB indexed result.
- sirijo01: https://www.mlb.com/video/jose-siri-makes-a-great-catch-walks-it-off-for-rays — Great catch and walk-off; official MLB indexed result.
- sirijo01: https://www.mlb.com/video/jose-siri-s-incredible-catch — Incredible catch; official MLB indexed result.
- sirijo01: https://www.mlb.com/video/jose-siri-hammers-106-0-mph-home-run — 106 mph home run; official MLB indexed result.
- sirijo01: https://www.mlb.com/video/jose-siri-homers-1-on-a-fly-ball-to-left-field-c46df8 — First homer of 2026; official MLB indexed result.
- 285 simulated gallery and 15 simulated photo checks passed; syntax parsed. No browser, playback or deployment verified. Heritage and historical data untouched.


## Media integration (2026-12-15)
- taveros01: https://commons.wikimedia.org/wiki/File:Oscar_Taveras_(15018070653).jpg — Keith Allison, CC BY-SA 2.0, Commons revision 1225198136; Flickr review 2014-10-27. Structured depicts includes Oscar Taveras and Caleb Joseph. Original composition retained; no visual verification.
- mauriro01: https://www.mlb.com/video/ronny-mauricio-s-first-homer-of-spring-training — First spring training homer 2026; official MLB indexed result.
- mauriro01: https://www.mlb.com/video/ronny-mauricio-hits-111-3-mph-421-foot-home-run — 111.3 mph home run; official MLB indexed result.
- mauriro01: https://www.mlb.com/video/ronny-mauricio-s-incredible-home-plate-performance — Three-homer game; official MLB indexed result.
- mauriro01: https://www.mlb.com/video/ronny-mauricio-s-go-ahead-home-run — Go-ahead homer for Licey; official MLB indexed result.
- mauriro01: https://www.mlb.com/video/ronny-mauricio-is-safe-at-first-after-a-review — Safe at first after review; official MLB indexed result.
- Existing Mauricio links retained, duplicates excluded. Five language title slots checked for all five new clips; register identity checked. No browser, image loading, playback or deployment verified. Mauricio photo exact filename unresolved; not added.


## Individual media review (2026-12-15)
- sanchcr01: https://commons.wikimedia.org/wiki/File:Cristopher_Sanchez_9_13_2023.jpg — Ryannwiki, CC BY-SA 4.0; revision 1224579523; own work, caption and register identity checked.
- sierrma01: https://commons.wikimedia.org/wiki/File:Magneuris_Sierra_(43829179235)_(cropped).jpg — Ian D'Andrea, crop by 唐貴台湾棒球好開示, CC BY-SA 2.0; revision 1207420910; description and structured depicts agree with register. Original file description also retrieved.
- sanchcr01: https://www.mlb.com/video/jorge-mateo-strikes-out-swinging-lhtip2 — Tenth strikeout of the day; official MLB search result with clip description.
- sanchcr01: https://www.mlb.com/video/cristopher-sanchez-s-six-strikeouts-x9452 — 6 strikeouts vs. Nationals (06.08.2026); official MLB search result with clip description.
- sanchcr01: https://www.mlb.com/video/cristopher-sanchez-records-six-strikeouts-vs-marlins — 6 strikeouts vs. Marlins (17.08.2026); official MLB search result with clip description.
- sanchcr01: https://www.mlb.com/video/cristopher-sanchez-s-seven-strikeouts-x5061 — 7 strikeouts vs. Cardinals (23.08.2026); official MLB search result with clip description.
- sanchcr01: https://www.mlb.com/video/cristopher-sanchez-k-s-six-against-mets — 6 strikeouts vs. Mets (20.09.2026); official MLB search result with clip description.
- sanchcr01: https://www.mlb.com/video/cristopher-sanchez-s-four-strikeouts — 4 strikeouts vs. Tigers (20.03.2026); official MLB search result with clip description.
- sanchcr01: https://www.mlb.com/video/cristopher-sanchez-s-six-strikeouts-vs-yankees — 6 strikeouts vs. Yankees (26.07.2026); official MLB search result with clip description.
- sanchcr01: https://www.mlb.com/video/cristopher-sanchez-s-seven-strikeouts-x8773 — 7 strikeouts vs. Nationals (01.04.2026); official MLB search result with clip description.
- sanchcr01: https://www.mlb.com/video/zach-neto-strikes-out-swinging-n0jrp1 — 200th strikeout of the season; official MLB search result with clip description.
- sanchcr01: https://www.mlb.com/phillies/video/cristopher-sanchez-s-10-strikeouts — Ten strikeouts vs. Rays; official MLB search result with clip description.
- 50 localized title slots validated; no browser, image bytes, playback or deployment verified. Wilson Valdez and Randy Vásquez individual file pages inaccessible; not added. No historical data changed.


## Worker 2.0 offline export review (2026-12-15)
Source: user-provided media-candidates.json, exported 2026-12-15T16:18:18+01:00; 532 results, 175 flagged candidates. No new upstream API requests. Conservative first tranche: matching MLB ID and birth date, filename and description both naming player, allowed CC license, nonempty attribution, no explicit restrictions; ambiguous same-name, shared/group images, unclear attribution, video-derived images and remaining candidates deferred. Decoded filenames from Commons source URL; HTML removed from author text while preserving crop credits where supplied. Metadata review only; individual image bytes, appearance, current license page and original-source license review not independently verified. Not an automatic approval of all candidates.
- alexama02: https://commons.wikimedia.org/wiki/File:Manny%20Alexander.jpg — Brent and MariLynn; CC by/2.0; Commons page ID 2892074; exported P18 + MLB ID + birth match + filename/description match.
- arredjo01: https://commons.wikimedia.org/wiki/File:Jos%C3%A9%20Arredondo%20on%20June%2026%2C%202011.jpg — Keith Allison on Flickr; CC by-sa/2.0; Commons page ID 15634675; exported P18 + MLB ID + birth match + filename/description match.
- batismi01: https://commons.wikimedia.org/wiki/File:Miguel%20Batista.jpg — MissChatter; CC by/2.0; Commons page ID 11235117; exported P18 + MLB ID + birth match + filename/description match.
- batisto01: https://commons.wikimedia.org/wiki/File:Tonybatista1.jpg — dbking; CC by/2.0; Commons page ID 2819895; exported P18 + MLB ID + birth match + filename/description match.
- bierdra01: https://commons.wikimedia.org/wiki/File:Randor%20Bierd%202008.jpg — User Keith Allison on Flickr; CC by-sa/2.0; Commons page ID 6355151; exported P18 + MLB ID + birth match + filename/description match.
- cabrema01: https://commons.wikimedia.org/wiki/File:Mauricio%20Cabrera%20(16021036952).jpg — Jeffrey Hyde; CC by-sa/2.0; Commons page ID 97662492; exported P18 + MLB ID + birth match + filename/description match.
- carmofa01: https://commons.wikimedia.org/wiki/File:Roberto%20Hern%C3%A1ndez%20on%20April%2016%2C%202013.jpg — Keith Allison on Flickr; CC by-sa/2.0; Commons page ID 25723603; exported P18 + MLB ID + birth match + filename/description match.
- castrbe01: https://commons.wikimedia.org/wiki/File:IMG%207734%20Bernie%20Castro.jpg — dbking on Flickr (Original version) UCinternational (Crop); CC by/2.0; Commons page ID 15421508; exported P18 + MLB ID + birth match + filename/description match.
- cisnejo01: https://commons.wikimedia.org/wiki/File:20130731-0760%20Jos%C3%A9%20Cisnero.jpg — Keith Allison on Flickr (Original version) UCinternational (Crop); CC by-sa/2.0; Commons page ID 27557254; exported P18 + MLB ID + birth match + filename/description match.
- colonro01: https://commons.wikimedia.org/wiki/File:Roman%20Colon%202012.jpg — Delaywaves; CC by/3.0; Commons page ID 19957352; exported P18 + MLB ID + birth match + filename/description match.
- contrca01: https://commons.wikimedia.org/wiki/File:Carlos%20Contreras%20on%20August%2011%2C%202013.jpg — thatlostdog-- on Flickr (Original version) UCinternational (Crop); CC by/2.0; Commons page ID 40242740; exported P18 + MLB ID + birth match + filename/description match.
- cordefr01: https://commons.wikimedia.org/wiki/File:72%20Francisco%20Cordero.jpg — User fujimatt on Flickr; CC by/2.0; Commons page ID 6443196; exported P18 + MLB ID + birth match + filename/description match.
- cruzrh01: https://commons.wikimedia.org/wiki/File:Rhiner%20Cruz%20on%20July%202%2C%202012.jpg — Sports Crazy on Flickr (Original version) UCinternational (Crop); CC by-sa/2.0; Commons page ID 27181499; exported P18 + MLB ID + birth match + filename/description match.
- delosab01: https://commons.wikimedia.org/wiki/File:MG%206628%20Abel%20De%20Los%20Santos.jpg — David on Flickr (Original version) UCinternational (Crop); CC by/2.0; Commons page ID 41840221; exported P18 + MLB ID + birth match + filename/description match.
- diazju03: https://commons.wikimedia.org/wiki/File:DSCN0099%20Jumbo%20D%C3%ADaz.jpg — John on Flickr (Original version) UCinternational (Crop); CC by-sa/2.0; Commons page ID 33945490; exported P18 + MLB ID + birth match + filename/description match.
- diazro01: https://commons.wikimedia.org/wiki/File:Robinzon%20D%C3%ADaz%202010.jpg — RMTip21 on Flickr (Original version) UCinternational (Crop); CC by-sa/2.0; Commons page ID 10025550; exported P18 + MLB ID + birth match + filename/description match.
- difowi01: https://commons.wikimedia.org/wiki/File:Wilmer%20Difo%20on%20July%2010%2C%202015.jpg — Keith Allison on Flickr (Original version) UCinternational (Crop); CC by-sa/2.0; Commons page ID 41580341; exported P18 + MLB ID + birth match + filename/description match.
- felizne01: https://commons.wikimedia.org/wiki/File:DSC%205285e%20Neftali%20Feliz.jpg — r w h on Flickr (Original version) UCinternational (Crop); CC by/2.0; Commons page ID 7723390; exported P18 + MLB ID + birth match + filename/description match.
- felizpe01: https://commons.wikimedia.org/wiki/File:Pedro%20Feliz.jpg — jessicafm (Original version) User UCinternational (Crop); CC by/2.0; Commons page ID 2765208; exported P18 + MLB ID + birth match + filename/description match.
- fernajo01: https://commons.wikimedia.org/wiki/File:Bs%20Jose%20Fernandez.JPG — Orixbaseballclub; CC by-sa/3.0; Commons page ID 27940823; exported P18 + MLB ID + birth match + filename/description match.
- figaral01: https://commons.wikimedia.org/wiki/File:Alfredo%20F%C3%ADgaro%20on%20April%201%2C%202013.jpg — Steve Paluch on Flickr (Original version) UCinternational (Crop); CC by/2.0; Commons page ID 25586503; exported P18 + MLB ID + birth match + filename/description match.
- garcide02: https://commons.wikimedia.org/wiki/File:Dermis%20Garcia%20(52835538886).jpg — Jeffrey Hyde; CC by-sa/2.0; Commons page ID 130988846; exported P18 + MLB ID + birth match + filename/description match.
- garcile02: https://commons.wikimedia.org/wiki/File:Leury%20Garc%C3%ADa%20on%20September%207%2C%202013.jpg — Keith Allison on Flickr; CC by-sa/2.0; Commons page ID 28585004; exported P18 + MLB ID + birth match + filename/description match.
- germego01: https://commons.wikimedia.org/wiki/File:Gonzalez%20Germen%20on%20September%2029%2C%202013.jpg — slgckgc on Flickr (Original version) UCinternational (Crop); CC by/2.0; Commons page ID 28799281; exported P18 + MLB ID + birth match + filename/description match.
- gilje01: https://commons.wikimedia.org/wiki/File:Jerry%20Gil%20August2010.jpg — Emjaymem; CC by-sa/3.0; Commons page ID 11395818; exported P18 + MLB ID + birth match + filename/description match.
- guilljo01: https://commons.wikimedia.org/wiki/File:JoseGuillenSwinging.jpg — MyName ( Cacophony ); CC by-sa/3.0; Commons page ID 1960241; exported P18 + MLB ID + birth match + filename/description match.
- gustaja01: https://commons.wikimedia.org/wiki/File:Jandel%20Gustave%20on%20March%2018%2C%202016.jpg — Arturo Pardavila III on Flickr; CC by/2.0; Commons page ID 50794314; exported P18 + MLB ID + birth match + filename/description match.
- guzmacr01: https://commons.wikimedia.org/wiki/File:Cristian%20Guzman.jpg — Chrisjnelson at the English language Wikipedia; CC by/3.0; Commons page ID 3953940; exported P18 + MLB ID + birth match + filename/description match.
- hernadi01: https://commons.wikimedia.org/wiki/File:Diory%20Hern%C3%A1ndez%20on%20August%203%2C%202009.jpg — SD Dirk on Flickr; CC by/2.0; Commons page ID 7501309; exported P18 + MLB ID + birth match + filename/description match.
- hernama02: https://commons.wikimedia.org/wiki/File:Marco%20Hern%C3%A1ndez%20on%20May%2030%2C%202016.jpg — Keith Allison on Flickr (Original version) UCinternational (Crop); CC by-sa/2.0; Commons page ID 49249758; exported P18 + MLB ID + birth match + filename/description match.
- jaimeju01: https://commons.wikimedia.org/wiki/File:Juan%20Jaime%20pitcher%202015%20Braves%20spring%20training.jpg — EricEnfermero; CC by-sa/4.0; Commons page ID 39135441; exported P18 + MLB ID + birth match + filename/description match.
- josefe01: https://commons.wikimedia.org/wiki/File:Felix%20Jose.JPG — Resolute; CC by-sa/3.0; Commons page ID 4223158; exported P18 + MLB ID + birth match + filename/description match.
- manonju01: https://commons.wikimedia.org/wiki/File:091206%20378%20Julio%20Ma%C3%B1%C3%B3n.jpg — Keith Allison on Flickr; CC by-sa/2.0; Commons page ID 10308935; exported P18 + MLB ID + birth match + filename/description match.
- marmojo01: https://commons.wikimedia.org/wiki/File:Jose%20Marmolejos%20Rakuten%20Eagles%2020220508.jpg — Orixbaseballclub; CC by-sa/4.0; Commons page ID 117893983; exported P18 + MLB ID + birth match + filename/description match.
- martean01: https://commons.wikimedia.org/wiki/File:00205146%20Andy%20Mart%C3%A9.jpg — Keith Allison on Flickr (Original version) User UCinternational (Crop); CC by-sa/2.0; Commons page ID 7674387; exported P18 + MLB ID + birth match + filename/description match.
- martisa01: https://commons.wikimedia.org/wiki/File:Sandy%20Mart%C3%ADnez.jpg — Wknight94; CC by-sa/3.0; Commons page ID 1766054; exported P18 + MLB ID + birth match + filename/description match.
- mejiaer01: https://commons.wikimedia.org/wiki/File:Erick%20Mejia%20002.jpg — Brandonrush; CC by-sa/4.0; Commons page ID 72316405; exported P18 + MLB ID + birth match + filename/description match.
- mendero01: https://commons.wikimedia.org/wiki/File:Rom%C3%A1n%20M%C3%A9ndez%20on%20March%2013%2C%202012.jpg — mjl816 on Flickr (Original version) UCinternational (Crop); CC by-sa/2.0; Commons page ID 18828217; exported P18 + MLB ID + birth match + filename/description match.
- merceme01: https://commons.wikimedia.org/wiki/File:IMG%201400%20Melvin%20Mercedes.jpg — Roger DeWitt on Flickr (Original version) UCinternational (Crop); CC by/2.0; Commons page ID 41146346; exported P18 + MLB ID + birth match + filename/description match.
- monteel01: https://commons.wikimedia.org/wiki/File:Elehuris%20Montero%20(52019296170).jpg — Jeffrey Hyde; CC by-sa/2.0; Commons page ID 117614886; exported P18 + MLB ID + birth match + filename/description match.
- munozar01: https://commons.wikimedia.org/wiki/File:IMG%205905%20Arnie%20Mu%C3%B1oz.jpg — dbking on Flickr; CC by/2.0; Commons page ID 4106603; exported P18 + MLB ID + birth match + filename/description match.
- navarya01: https://commons.wikimedia.org/wiki/File:Yamaico%20Navarro%20on%20July%2020%2C%202011.jpg — Keith Allison on Flickr; CC by-sa/2.0; Commons page ID 15866638; exported P18 + MLB ID + birth match + filename/description match.
- ozunapa01: https://commons.wikimedia.org/wiki/File:PABLO%20OZUNA%20BATTING.JPG — Davidm8985; CC by-sa/3.0; Commons page ID 4931502; exported P18 + MLB ID + birth match + filename/description match.
- pareded02: https://commons.wikimedia.org/wiki/File:Edward%20Paredes%20Texas%20League%20ASG%2004.jpg — Flickr user Th3TruthPhotos; CC by/2.0; Commons page ID 71542342; exported P18 + MLB ID + birth match + filename/description match.
- pegueli01: https://commons.wikimedia.org/wiki/File:Liover%20Peguero%20(52075243624).jpg — Jeffrey Hyde; CC by-sa/2.0; Commons page ID 119416480; exported P18 + MLB ID + birth match + filename/description match.
- penaca01: https://commons.wikimedia.org/wiki/File:CarlosPena2012.jpg — Keith Allison; CC by-sa/2.0; Commons page ID 19435459; exported P18 + MLB ID + birth match + filename/description match.
- penafr01: https://commons.wikimedia.org/wiki/File:Francisco%20Pe%C3%B1a%20on%20June%202%2C%202016.jpg — Keith Allison on Flickr; CC by-sa/2.0; Commons page ID 49231559; exported P18 + MLB ID + birth match + filename/description match.
- perdoan01: https://commons.wikimedia.org/wiki/File:Angel%20Perdomo%202016.jpg — Joel Dinda on Flickr (Original) Trut-h-urts_man (Crop); CC by/2.0; Commons page ID 49825056; exported P18 + MLB ID + birth match + filename/description match.
- perezlu01: https://commons.wikimedia.org/wiki/File:Luis%20P%C3%A9rez%20on%20September%201%2C%202011.jpg — Keith Allison on Flickr; CC by-sa/2.0; Commons page ID 16305283; exported P18 + MLB ID + birth match + filename/description match.
- perezti01: https://commons.wikimedia.org/wiki/File:Timo%20P%C3%A9rez.jpg — Wknight94; CC by-sa/3.0; Commons page ID 1815100; exported P18 + MLB ID + birth match + filename/description match.
- phippde01: https://commons.wikimedia.org/wiki/File:Denis%20Phipps%20on%20May%2012%2C%202008.jpg — Joel Dinda on Flickr (Original version) UCinternational (Crop); CC by/2.0; Commons page ID 40356544; exported P18 + MLB ID + birth match + filename/description match.
- piefe01: https://commons.wikimedia.org/wiki/File:00064123%20F%C3%A9lix%20Pie.jpg — Keith Allison on Flickr; CC by-sa/2.0; Commons page ID 6613487; exported P18 + MLB ID + birth match + filename/description match.
- pimenst01: https://commons.wikimedia.org/wiki/File:Stolmy%20Pimentel%20on%20April%2024%2C%202013.jpg — Eli Christman on Flickr (Original version) UCinternational (Crop); CC by/2.0; Commons page ID 33349513; exported P18 + MLB ID + birth match + filename/description match.
- puellce01: https://commons.wikimedia.org/wiki/File:C%C3%A9sar%20Puello%2C%20March%207%2C%202014.jpg — slgckgc; CC by/2.0; Commons page ID 31529114; exported P18 + MLB ID + birth match + filename/description match.
- ramirwi01: https://commons.wikimedia.org/wiki/File:Wilkin%20Ramirez%202013.jpg — Keith Allison from Owings Mills, USA; CC by-sa/2.0; Commons page ID 25490616; exported P18 + MLB ID + birth match + filename/description match.
- reyesar01: https://commons.wikimedia.org/wiki/File:Argenis%20Reyes.JPG — Seidenstud; CC by-sa/3.0; Commons page ID 4768809; exported P18 + MLB ID + birth match + filename/description match.
- rlealse01: https://commons.wikimedia.org/wiki/File:091206%20470%20Sendy%20Rleal.jpg — Keith Allison on Flickr; CC by-sa/2.0; Commons page ID 10308555; exported P18 + MLB ID + birth match + filename/description match.
- rosaca01: https://commons.wikimedia.org/wiki/File:Carlos%20rosa.jpg — User:STB-1; CC by-sa/3.0; Commons page ID 16039344; exported P18 + MLB ID + birth match + filename/description match.
- rosaral01: https://commons.wikimedia.org/wiki/File:Alberto%20Rosario%20Memphis%20Redbirds%20April%202017.jpg — EricEnfermero; CC by-sa/4.0; Commons page ID 58274187; exported P18 + MLB ID + birth match + filename/description match.
- rosarwi01: https://commons.wikimedia.org/wiki/File:Wilin%20Rosario%20on%20August%2016%2C%202013.jpg — Keith Allison on Flickr (Original version) UCinternational (Crop); CC by-sa/2.0; Commons page ID 27794475; exported P18 + MLB ID + birth match + filename/description match.
- saloman01: https://commons.wikimedia.org/wiki/File:%C3%81ngel%20Salom%C3%A9%20of%20the%20Nashville%20Sounds.jpg — zaui on Flickr; CC by-sa/2.0; Commons page ID 7534414; exported P18 + MLB ID + birth match + filename/description match.
- sosahe01: https://commons.wikimedia.org/wiki/File:Henry%20Sosa%20on%20May%206%2C%202012.jpg — Minda Haas on Flickr (Original version) UCinternational (Crop); CC by/2.0; Commons page ID 43699863; exported P18 + MLB ID + birth match + filename/description match.
- terrelu01: https://commons.wikimedia.org/wiki/File:20120320%20Luis%20Terrero%2Coutfielder%20of%20the%20Tohoku%20Rakuten%20Golden%20Eagles%2Cat%20Yokohama%20Stadium.JPG — ぽこ太郎; CC by-sa/3.0; Commons page ID 19245662; exported P18 + MLB ID + birth match + filename/description match.
- valdejo03: https://commons.wikimedia.org/wiki/File:Jos%C3%A9%20Valdez%20on%20July%2031%2C%202015.jpg — Keith Allison on Flickr (Original version) UCinternational (Crop); CC by-sa/2.0; Commons page ID 42104693; exported P18 + MLB ID + birth match + filename/description match.
- valdewi01: https://commons.wikimedia.org/wiki/File:Wilson%20Vald%C3%A9z%20on%20June%2016%2C%202009.jpg — Keith Allison on Flickr; CC by-sa/2.0; Commons page ID 7238606; exported P18 + MLB ID + birth match + filename/description match.
- velezeu01: https://commons.wikimedia.org/wiki/File:Eugenio%20V%C3%A9lez.jpg — mwlguide (Original version) StormXor (Crop); CC by/2.0; Commons page ID 3111578; exported P18 + MLB ID + birth match + filename/description match.
- zabalan01: https://commons.wikimedia.org/wiki/File:Aneurys%20Zabala%20Fighters%2020240816.jpg — Orixbaseballclub; CC by-sa/4.0; Commons page ID 151521212; exported P18 + MLB ID + birth match + filename/description match.
- Deferred from selected tranche: cabreal03, martelu01, nunezab01, penato03, ramirjo02. Shared file Fabio Castro/Francisco Rosario deliberately not integrated. 72 additional non-approved photo records remain pending license review. 335 actual renderVisibleMedia calls using mocked DOM across ES/EN/DE/FR/IT checked image URL, caption, Commons source and license link. No browser/live image loading or deployment tested. Historical data unchanged.


## Worker export second tranche (2026-12-15)
Source: original 532-record media-candidates.json, no additional upstream requests. Selected individually from remaining candidates with matching MLB ID and birth date and player-specific Commons descriptions, named authors and CC license metadata. Filenames decoded from source URLs. Existing entries retained; shared photo and ambiguous images deferred. Original image bytes, crop content and current source pages were not independently reviewed; exported metadata review only.
- almonmi01: https://commons.wikimedia.org/wiki/File:Almonte%20in%20the%20dugout.jpg — Minda Haas Kuhlmann; CC by/2.0; Commons page ID 71542668; exported ID and birth match and subject-specific description.
- bautige01: https://commons.wikimedia.org/wiki/File:Gerson%20Bautista%20(cropped).jpg — Minda Haas Kuhlmann; CC by/2.0; Commons page ID 71444039; exported ID and birth match and subject-specific description.
- bautira01: https://commons.wikimedia.org/wiki/File:Rafael%20Bautista%20(26586294505)%20(cropped).jpg — Jeffrey Hyde; CC by-sa/2.0; Commons page ID 97762924; exported ID and birth match and subject-specific description.
- castilu02: https://commons.wikimedia.org/wiki/File:Luis%20Castillo%20(48266220866)%20(cropped).jpg — Erik Drost; CC by/2.0; Commons page ID 80383070; exported ID and birth match and subject-specific description.
- corcida01: https://commons.wikimedia.org/wiki/File:Daniel%20Corcino%202016%20(18)%20(cropped).jpg — Flickr user Th3TruthPhotos; CC by/2.0; Commons page ID 71542838; exported ID and birth match and subject-specific description.
- cuasjo01: https://commons.wikimedia.org/wiki/File:Jose%20Cuas%20(55181036678)%20(cropped).jpg — Minda Haas Kuhlmann; CC by/4.0; Commons page ID 187895846; exported ID and birth match and subject-specific description.
- dejesan01: https://commons.wikimedia.org/wiki/File:Angel%20De%20Jesus%20(52042556682)%20(cropped).jpg — Minda Haas Kuhlmann; CC by/2.0; Commons page ID 117601477; exported ID and birth match and subject-specific description.
- delpomi01: https://commons.wikimedia.org/wiki/File:Miguel%20Del%20Pozo%20(52833091761)%20(cropped).jpg — Ian D'Andrea; CC by-sa/2.0; Commons page ID 130928367; exported ID and birth match and subject-specific description.
- fernajo04: https://commons.wikimedia.org/wiki/File:Jose%20Fernandez%20(29228094537)%20(cropped).jpg — Tricia Hall; CC by-sa/2.0; Commons page ID 72481103; exported ID and birth match and subject-specific description.
- fernaju01: https://commons.wikimedia.org/wiki/File:Junior%20Fern%C3%A1ndez%20(52348306760)%20(cropped).jpg — Minda Haas Kuhlmann; CC by/2.0; Commons page ID 122878672; exported ID and birth match and subject-specific description.
- garcian01: https://commons.wikimedia.org/wiki/File:Anderson%20Garcia%20(98573321)%20(cropped).jpg — Joel Dinda; CC by/2.0; Commons page ID 71971923; exported ID and birth match and subject-specific description.
- garcied01: https://commons.wikimedia.org/wiki/File:Edgar%20Garcia%20(48053077258)%20(cropped).jpg — Ian D'Andrea; CC by-sa/2.0; Commons page ID 79706996; exported ID and birth match and subject-specific description.
- garcija04: https://commons.wikimedia.org/wiki/File:Jarlin%20Garcia%20(43829179945)%20(cropped).jpg — Ian D'Andrea; CC by-sa/2.0; Commons page ID 73461754; exported ID and birth match and subject-specific description.
- garciwi01: https://commons.wikimedia.org/wiki/File:Willy%20Garcia%20(14518534259)%20(cropped).jpg — Jeffrey Hyde; CC by-sa/2.0; Commons page ID 97769976; exported ID and birth match and subject-specific description.
- gomezhe01: https://commons.wikimedia.org/wiki/File:Hector%20Gomez%20(21331874152)%20(cropped).jpg — Ken Lund; CC by-sa/2.0; Commons page ID 74475343; exported ID and birth match and subject-specific description.
- gomezmi01: https://commons.wikimedia.org/wiki/File:Miguel%20Gomez%20(51011945223)%20(cropped).jpg — Jeffrey Hayes; CC by/2.0; Commons page ID 117772290; exported ID and birth match and subject-specific description.
- grullde01: https://commons.wikimedia.org/wiki/File:Deivy%20Grullon%20(27782911295)%20(cropped).jpg — Jeffrey Hyde; CC by-sa/2.0; Commons page ID 97678813; exported ID and birth match and subject-specific description.
- guduare01: https://commons.wikimedia.org/wiki/File:Reymin%20Guduan%20(44973359672)%20(cropped).jpg — Keith Allison; CC by-sa/2.0; Commons page ID 73318662; exported ID and birth match and subject-specific description.
- gutieke01: https://commons.wikimedia.org/wiki/File:Kelvin%20Gutierrez%20(46687675565)%20(cropped).jpg — Minda Haas Kuhlmann; CC by/2.0; Commons page ID 78424492; exported ID and birth match and subject-specific description.
- guzmajo04: https://commons.wikimedia.org/wiki/File:Jorge%20Guzman%20(51276340530)%20(cropped).jpg — Jeffrey Hyde; CC by-sa/2.0; Commons page ID 107062364; exported ID and birth match and subject-specific description.
- hernaar01: https://commons.wikimedia.org/wiki/File:Ariel%20Hernandez%20018%20(25797412123)%20(crop).jpg — Joel Dinda; CC by/2.0; Commons page ID 71625484; exported ID and birth match and subject-specific description.
- leyerro01: https://commons.wikimedia.org/wiki/File:Robinson%20Leyer%20(51163504229)%20(cropped).jpg — Minda Haas Kuhlmann; CC by/2.0; Commons page ID 105000751; exported ID and birth match and subject-specific description.
- lugoda01: https://commons.wikimedia.org/wiki/File:Dawel%20Lugo%20(cropped).jpg — All-Pro Reels; CC by-sa/2.0; Commons page ID 93659326; exported ID and birth match and subject-specific description.
- mejiaad01: https://commons.wikimedia.org/wiki/File:Adalberto%20Mejia%20(32611515117)%20(cropped).jpg — Ian D'Andrea; CC by-sa/2.0; Commons page ID 77880967; exported ID and birth match and subject-specific description.
- minayju01: https://commons.wikimedia.org/wiki/File:Juan%20Minaya%20(51164600476)%20(cropped).jpg — Minda Haas Kuhlmann; CC by/2.0; Commons page ID 105086382; exported ID and birth match and subject-specific description.
- moronre01: https://commons.wikimedia.org/wiki/File:Reyes%20Moronta%20(48423950036)%20(cropped).jpg — Ian D'Andrea; CC by-sa/2.0; Commons page ID 81005137; exported ID and birth match and subject-specific description.
- ortizlu03: https://commons.wikimedia.org/wiki/File:Luis%20Ortiz%20(52343444472)%20(cropped).jpg — Minda Haas Kuhlmann; CC by/2.0; Commons page ID 122910044; exported ID and birth match and subject-specific description.
- pareden01: https://commons.wikimedia.org/wiki/File:Paredes%201%2061824%20(cropped).jpg — Sewageboy; CC by-sa/4.0; Commons page ID 149604341; exported ID and birth match and subject-specific description.
- payamjo01: https://commons.wikimedia.org/wiki/File:Joel%20Payamps%20(51375810800)%20(cropped).jpg — Minda Haas Kuhlmann; CC by/2.0; Commons page ID 108459967; exported ID and birth match and subject-specific description.
- reyespa01: https://commons.wikimedia.org/wiki/File:Pablo%20Reyes%20(47558181462)%20(cropped).jpg — David B. King; CC by/2.0; Commons page ID 78097712; exported ID and birth match and subject-specific description.
- rodriel02: https://commons.wikimedia.org/wiki/File:Elvin%20Rodriguez%20-%2052202612517%20(cropped).jpg — Minda Haas Kuhlmann; CC by/2.0; Commons page ID 120261929; exported ID and birth match and subject-specific description.
- rodrije01: https://commons.wikimedia.org/wiki/File:Jefry%20Rodriguez%20(49814506768)%20(cropped).jpg — David B. King; CC by/2.0; Commons page ID 89546547; exported ID and birth match and subject-specific description.
- sanchhu01: https://commons.wikimedia.org/wiki/File:Humberto%20Sanchez%20(6218587752)%20(cropped).jpg — Roger DeWitt on Flickr; CC by/2.0; Commons page ID 72023461; exported ID and birth match and subject-specific description.
- 165 mocked-DOM rendering assertions across five languages passed; no browser, live image load or deployment verification. Remaining rejected photos grouped by exported license: 63 Public domain, 6 CC0, 2 CC BY-SA 4.0, 1 CC BY 2.0. No automatic approval; exact public-domain basis and attribution require separate review. Shared Fabio Castro/Francisco Rosario image caption identifies left/right, but not suitable for unlabelled individual portraits; deferred.


## CC0 export review (2026-12-15)
Four records from the uploaded media-candidates.json reviewed: matching register MLB ID, Wikidata ID and birth date; Commons description identifies subject, license CC0 with /deed.en URL, empty restrictions. Filename recovered from percent-encoded source URL, original/crop credit preserved where supplied. Metadata review only, no independent image visual inspection or current file page verification.
- garcilu03: https://commons.wikimedia.org/wiki/File:Luis%20Garc%C3%ADa%20(pitcher%2C%20born%201987)%20stands%20on%20the%20mound%2C%20Oct%2007%202022%20(cropped).jpg — D. Benjamin Miller; CC0 1.0; Commons page 126029946.
- martica04: https://commons.wikimedia.org/wiki/File:Carlos%20Mart%C3%ADnez%20(pitcher%2C%20born%201991)%20Sept%2018%202018.jpg — Thomson200; CC0 1.0; Commons page 72879905.
- ortizjo02: https://commons.wikimedia.org/wiki/File:Jos%C3%A9%20Ortiz%202011.jpg — Gaffky (original); UCinternational (crop); CC0 1.0; Commons page 14951620.
- suerowa01: https://commons.wikimedia.org/wiki/File:Wander%20Suero%20during%20warmups%2C%20July%2013%2C%202018%20(cropped).jpg — D. Benjamin Miller; CC0 1.0; Commons page 70837199.
- José Rijo deferred (no Wikidata MLB ID); Pedro Severino deferred (multi-person caption). 20 mocked-DOM render assertions passed for image, author, source and CC0 link. No browser/deployment test.
