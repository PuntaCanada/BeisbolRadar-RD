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
