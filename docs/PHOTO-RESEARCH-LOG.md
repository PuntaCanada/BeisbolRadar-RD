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
