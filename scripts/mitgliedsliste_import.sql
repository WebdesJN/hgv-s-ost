-- Mitgliedsliste.xlsx, 29.12.2026. Nur leere Felder ergaenzen.
-- Gemeinsame Adresse: Winkler 229, Gesunde Kost Rein 383.
-- Hackstr. 3 entspricht Hackszt. 3 bei Mitglied 379.
begin;
create temporary table hgv_import (
  id text primary key, nr text unique, firma text, branche text,
  kategorie text, webseite text, telefon text
) on commit drop;

insert into hgv_import values
('da1a2445-16a6-4e2d-978e-5fe0629d24eb', '14', 'Optik Bareis GmBH', 'Optiker', 'Gesundheit & Pflege', 'https://www.optik-bareis.de/', NULL),
('250bb1a0-1859-402a-8eba-6f10a3533e36', '1', 'BW-Bank', 'Bank', 'Banken & Institutuionen', 'https://www.bw-bank.de/', NULL),
('96afab8a-80d4-44a4-b14d-c5ca20b20f7e', '17', 'Roßberg-Apotheke', 'Apotheke', 'Gesundheit & Pflege', 'https://www.rossberg-apotheke-stuttgart.de/', NULL),
('c20b798b-ea07-4fe0-af49-3c7feddaad50', '19', 'Krummel Wasser & Wärme GmBH & Co KG', 'Sanitär-Fachbetrieb', 'Handwerk & Bau', 'https://krummel-wasser-waerme.de/', NULL),
('2ad58895-c8ff-478e-a1df-113fbff75edc', '20', 'Friseur Hoffmann', 'Friseur', 'Dienstleistungen', 'http://www.friseurhofmann.de/', NULL),
('4373bf22-d618-48e5-88a1-5ce6379da95e', '24', 'Schu-Koch GmbH & CO KG', 'Einzelhandel Geschäft', 'Einkaufen', 'https://www.schuhladen-stuttgart.de/', NULL),
('ada26d58-67a1-4632-a545-6f81c14bed15', '26', 'ElKoop Hammer GmbH', 'Handwerk', 'Handwerk & Bau', 'https://www.elkoop-hammer.de/#', NULL),
('f5f0d0c0-be9f-4531-987f-77f8c60d6d1c', '44', 'Stöcklmayer Orthopädische Schuhtechnik', 'Handwerk', 'Handwerk & Bau', 'https://stoecklmayer.com/', NULL),
('fb8dc0c0-048e-4d50-989d-fc3d22fb961b', '59', 'Pelzhaus Enssle', 'Einzelhandel Geschäft', 'Einkaufen', 'https://www.enssle-pelze.de/', NULL),
('4028d454-c589-4ad6-9bbe-5ce8843bf899', '61', 'Stuttgarter Volksbank Zweigstelle Ostheim', 'Bank', 'Banken & Institutuionen', 'https://www.volksbank-stuttgart.de/meine-bank/filialen/filialen-uebersicht/filiale-ostendplatz.html', NULL),
('8be4f469-9fb9-4bef-af4e-d9557b3f3cd5', '96', 'Steinmetz Heinz Blaschke', 'Handwerk', 'Handwerk & Bau', 'https://www.blaschke-steinmetz.de/', NULL),
('9ec70abf-b090-40f3-a8d0-e4fd531fcd53', '116', 'Wörner-Fensterbau GmbH', 'Handwerk', 'Handwerk & Bau', 'https://www.woerner-fensterbau.de/', NULL),
('fb59e708-cf5b-4730-9781-02938d5b1fa5', '126', 'Autohaus von der Weppen GmbH & CO KG', 'Einzelhandel Geschäft', 'Einkaufen', 'https://von-der-weppen.de/standorte/stuttgart', NULL),
('5b829842-d574-4e68-b8f0-3bebea094436', '161', 'digital copy studio Hausmann', 'Einzelhandel Geschäft', 'Dienstleistungen', NULL, NULL),
('8018cc51-02cb-4f3d-94e9-b081c59779bd', '164', 'Restaurant Bellevue', 'Restaurant', 'Essen & Trinken', 'https://bellevue-stuttgart.de/', NULL),
('c53fa36a-26c9-413e-8c35-1d723b16f5f2', '183', 'Stuttgarter Sportbund Stefan Molser', 'Verein', 'Dienstleistungen', 'https://djk-sportbund-stuttgart.de/', NULL),
('337deb94-180b-457f-abab-6c30048d5a43', '185', 'Ostendbuchhandlung', 'Einzelhandel Geschäft', 'Einkaufen', 'https://ostendbuch.de/', NULL),
('8eba3e6b-b00e-4868-a54b-ddec8cbb89d1', '206', 'Biebrach & Dörr', 'Einzelhandel Geschäft', 'Dienstleistungen', 'https://www.biebrach-doerr.org/', NULL),
('df923fc8-d969-42d5-833d-1dad8b2386d7', '208', 'Schaller-Markt e.K.', 'Einzelhandel Geschäft', 'Einkaufen', 'https://schallermarkt.de/', NULL),
('9fa21c14-e45b-4fe4-96aa-039d733fe2e8', '229', 'Fahrschule Winkler', NULL, 'Dienstleistungen', 'https://fswinkler.de/', NULL),
('8b656cc7-0cf5-40fe-9941-66f76d243cd9', '234', 'Büromöbel Grünemay & Abt', 'Einzelhandel Geschäft', 'Einkaufen', 'https://www.gruenemay-abt.de/', NULL),
('a10b85b2-c04f-4071-a584-1fca9beed6b0', '239', 'Physiovital', NULL, 'Dienstleistungen', 'https://physiovital-stuttgart.de/', NULL),
('c47ddff5-6575-49ef-87ff-b9ce6639b41f', '242', 'Biomarkt Hässner', 'Einzelhandel Geschäft', 'Einkaufen', 'http://erdi.de/', NULL),
('a95384f1-8a16-409d-9938-208c1cb75609', '243', 'Friseur 2000 GbR', 'Friseur', 'Dienstleistungen', 'https://www.friseur2000.com/', NULL),
('c2a5d4b3-a39b-4c2c-a116-4b6049ceb286', '247', 'Teppichpflege Braun GmbH & Co KG', NULL, 'Dienstleistungen', 'https://www.teppichpflege.de/', NULL),
('447c4073-07dd-4223-856b-efd9e557e334', '257', 'Schreibwaren Christoph Wenzel', 'Einzelhandel Geschäft', 'Einkaufen', 'https://www.schreibwaren-wenzel.de/', NULL),
('18790a12-ecca-453a-b45b-fd36bb2ecab6', '262', 'Therapiezentrum Goblirsch', 'Gesundheit', 'Dienstleistungen', 'https://therapiezentrum-landhausstrasse.de/', NULL),
('f56dbc40-cf2f-471c-9c8d-30d98d733f85', '263', 'Physiotherapie-Gemeinschaftspraxis Schmidt Kleinert/R. Fuhrer GbR', 'Gesundheit', 'Dienstleistungen', 'https://www.ostendphysio.de/', NULL),
('0e281102-e150-4ab3-9c8e-a77d06b51f9a', '270', 'Kotz Haustechnik GmbH', 'Handwerk', 'Dienstleistungen', 'https://www.kotz-haustechnik.de/', NULL),
('9cbb8182-6b0c-444b-ae97-e4a27d537ad1', '273', 'Bäcker-Konditorei Voß GmbH', 'Handwerk', 'Essen & Trinken', 'https://voss-baeckerei.de/', NULL),
('e37ea899-bc01-4aca-b9c8-a14e8eb4d668', '274', 'STR Service-Team Rudolph', 'Gebäudereinigung', 'Dienstleistungen', 'https://serviceteam-rudolph.de/', NULL),
('1275630e-70fc-4c03-be0a-4c3a9aaec0a5', '277', 'Heizung & Sanitär Rühle & Wenger GmbH', 'Handwerk', 'Dienstleistungen', 'https://www.ruehle-wenger.de/', NULL),
('c15e23b3-e827-47ed-939f-2fe1399a1a8f', '279', 'DRK-Bereitschaft Stuttgart Ost', NULL, 'Gesundheit & Pflege', 'https://www.drk-stuttgart-ost.de/', NULL),
('11bbd0ef-6579-4ad0-9c7c-d5fe3ed467ef', '287', 'Move Factory Landhausstr. GmbH', NULL, 'Dienstleistungen', 'https://www.move-factory.de/', NULL),
('df271859-8cc7-4aae-acd3-8639b3e8129f', '290', 'Tangoloft', NULL, 'Dienstleistungen', 'https://www.tangostuttgart.de/', NULL),
('9afda72d-84cf-4df0-8d35-e4e887b9d21c', '298', 'Schuhmacher Ralf Jaekl', 'Handwerk', 'Dienstleistungen', 'https://www.meister-jaekel.de/', NULL),
('d9a738f1-e7a5-4720-9385-e636d31454fe', '302', 'Kickers Sportpark Frank & Gustav Rörich', 'Restaurant', 'Essen & Trinken', 'https://kickers-clubrestaurant.de/', NULL),
('9bc5d1cb-a63d-4c58-a79d-b2a958f95e18', '304', 'Hend`l & Gretel', 'Restaurant', 'Essen & Trinken', 'https://stuttgart.hendlundgretel.de/', NULL),
('d6bf6d69-4592-4930-aa74-60b1b4625ad7', '308', 'Wilhelmer Gastronomie GmbH Schlachthof', 'Restaurant', 'Essen & Trinken', 'https://www.wilhelmer-gastronomie.de/', NULL),
('05b574d9-88c9-4ce1-b58e-3a4fe897385d', '311', 'PRO-MOTO Praxis Oliver Götz', NULL, 'Dienstleistungen', 'https://www.pro-moto.de/', NULL),
('e621703d-d3b4-44c1-8cba-bb3ecd0bce27', '322', 'Facharzt für Orthopädische - & Unfallchirurgie Dr. Michael Schneider', 'Gesundheit', 'Dienstleistungen', 'https://stuttgart-orthopaedie.com/', NULL),
('47f69137-f887-43b9-b69a-85dc7cf8d9d0', '324', 'Südwest Media Network GmbH', 'Verlag', 'Pressehaus', 'https://swm-network.de/', NULL),
('9943d52c-7b95-4ea8-ba65-27817bb90019', '331', 'Z+M Kunz Bestattungshaus GmbH', NULL, 'Dienstleistungen', 'https://bestattungshaus-kunz.de/', NULL),
('bb7a10a0-908c-48d5-9b2b-ec46e1fe2b64', '338', 'Sprachschmiede Mehwald', NULL, 'Dienstleistungen', 'https://sprach-schmiede.de/', NULL),
('19762483-69e1-4c95-9069-0f6a102beba2', '343', 'Buschpilot Kaffee-Bar Restaurant', 'Restaurant', 'Essen & Trinken', 'https://buschpilot-stuttgart.de/', NULL),
('ad4dc5b9-6a15-4524-8304-2cb6c30be683', '344', 'FON INSTITUT Logopädie', NULL, 'Dienstleistungen', 'https://www.fon-institut.de/', NULL),
('eb3989db-8d55-487a-9b9c-259a41eca4c4', '345', 'Kindervilla GmbH', NULL, 'Dienstleistungen', 'https://kindervilla.de/', NULL),
('910e2d84-432c-413b-950d-0b8e09ef15ac', '349', 'Passagen-Apotheke Ulrike Reichert', NULL, 'Gesundheit & Pflege', 'https://www.passagen-apotheke-stuttgart.de/', NULL),
('f022179b-5b5c-419b-a8c2-3f22ea1835ec', '350', 'Bau- & Wohnungsverein', 'Verein', NULL, 'https://www.bwv-stuttgart.de/', NULL),
('41b763f3-dd40-498f-9382-24d8091b97f6', '351', 'Anna-Haag-Mobil gGmbH', NULL, 'Dienstleistungen', 'https://www.anna-haag-mobil.de/', NULL),
('b11b6b74-6015-4ab3-8726-b022637efba2', '355', 'DER GÄRTNER Rainer Locher', NULL, 'Dienstleistungen', 'https://www.locher-gaertnerei.de/', NULL),
('83672565-99fd-48a5-b32c-6171ed9aada3', '356', 'Gastronomie Akobia Lali', 'Restaurant', 'Essen & Trinken', 'https://chito-und-gvrito.de/', NULL),
('5dd2ecbd-781c-45c5-b592-3875a6fd8bb0', '361', 'Friedhofsgärtnerei Kuhrt', NULL, 'Dienstleistungen', 'https://www.blumen-kuhrt.de/', NULL),
('fb7b27ae-98de-4139-9281-aaeb14db8f9f', '363', 'SC Sanitätshaus Carstens GmbH', NULL, 'Gesundheit & Pflege', 'https://www.xcarstens.de/', NULL),
('e1629433-7d50-4b0b-9963-5a4feb876f28', '369', 'Braun Elektrotechnik GmbH', 'Handwerk', 'Handwerk & Bau', 'https://braunelektrotechnik.de/', NULL),
('2b82c5ab-09d7-4287-acc0-cf9919a87d2d', '370', 'flowers and friends', 'Einzelhandel Geschäft', 'Einkaufen', 'https://flowersandfriends.de/', NULL),
('bc92c9fb-649a-45d8-acc3-fb8fa35e40a8', '371', 'Bistro Astoria', 'Restaurant', 'Essen & Trinken', 'https://bistro-astoria-stuttgart.de/', NULL),
('a91ba6bd-4c2c-4c4b-b1eb-22ec911fa19c', '373', 'Werbeagentur Salzer', 'Einzelhandel Geschäft', 'Dienstleistungen', 'https://www.salzer-werbeagentur.de/', NULL),
('162bbb3b-75c6-4e69-9e64-06d87a40a3c7', '378', 'Ostend-Apotheke', NULL, 'Gesundheit & Pflege', 'https://www.ostend-apotheke-stuttgart.de/', NULL),
('82939702-bc09-4fb8-b4f5-3b8b4fd6d792', '379', 'Jack the Ripper Ug', 'Barbershop', 'Dienstleistungen', NULL, '017645944439'),
('821c2955-dbc3-4ed9-8c09-dc28162df18f', '381', 'Restaurant Theater Friedenau', 'Restaurant', 'Essen & Trinken', NULL, NULL),
('915247c3-214d-4cfe-a56d-6b3132fa4516', '382', 'Bonnie & Clyde', 'Restaurant', 'Essen & Trinken', NULL, NULL),
('291ba235-6175-4a2e-a525-459020b7f8b7', '383', 'Gesunde Kost Rein e.K.', 'Einzelhandel Geschäft', 'Einkaufen', 'https://deli-kost.de/', NULL),
('12f43c68-38fb-4e16-b920-352719895773', '384', 'Stuttgarter Sportclub Sportgaststätte', 'Restaurant', 'Essen & Trinken', 'https://www.stuttgartersc.de/', NULL),
('bd4599d9-9678-45f8-9da7-bc81edc4d029', '385', 'Pro Stuck GmbH', NULL, 'Handwerk & Bau', 'https://www.prostuck.de/', NULL),
('b8fb711c-2374-4c48-86f1-8956757a05e4', '387', 'EDEKA Krombholz', NULL, 'Einkaufen', 'https://edeka-krombholz.de/', NULL);

do $$
begin
  if (select count(*) from public.members m join hgv_import x
      on m.id::text = x.id and m.mitgliedsnummer::text = x.nr) <> 66 then
    raise exception 'Zuordnung der 66 Mitglieder bitte pruefen';
  end if;
end $$;

with geaendert as (
  update public.members m set
    firma = case when nullif(trim(m.firma), '') is null and x.firma is not null then x.firma else m.firma end,
    branche = case when nullif(trim(m.branche), '') is null and x.branche is not null then x.branche else m.branche end,
    kategorie = case when nullif(trim(m.kategorie), '') is null and x.kategorie is not null then x.kategorie else m.kategorie end,
    webseite = case when nullif(trim(m.webseite), '') is null and x.webseite is not null then x.webseite else m.webseite end,
    telefon = case when nullif(trim(m.telefon), '') is null and x.telefon is not null then x.telefon else m.telefon end,
    updated_at = now()
  from hgv_import x
  where m.id::text = x.id and m.mitgliedsnummer::text = x.nr
    and (
(nullif(trim(m.firma), '') is null and x.firma is not null)
      or (nullif(trim(m.branche), '') is null and x.branche is not null)
      or (nullif(trim(m.kategorie), '') is null and x.kategorie is not null)
      or (nullif(trim(m.webseite), '') is null and x.webseite is not null)
      or (nullif(trim(m.telefon), '') is null and x.telefon is not null)
    )
  returning m.id
)
select count(*) as aktualisierte_mitglieder from geaendert;
commit;
