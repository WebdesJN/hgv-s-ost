update public.members
set firma = replace(firma, ' und ', ' & '),
    kategorie = case kategorie
      when 'Dienstleistung' then 'Dienstleistungen'
      else replace(kategorie, ' und ', ' & ')
    end,
    updated_at = now()
where kategorie = 'Dienstleistung'
   or kategorie like '% und %'
   or firma like '% und %'
returning mitgliedsnummer, firma, kategorie;
