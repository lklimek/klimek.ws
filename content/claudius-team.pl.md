+++
title = "Zespół Claudiusa"
description = "Role agentów i przykłady pracy z Claudiusem."
url = "/pl/projects/claudius/team/"
menuSection = "projects"

[[members]]
name = "Claudius the Magnificent"
avatar = "claudius"
role = "Koordynator zespołu"
bio = "Wielki Admirał Kodu i Władca Wszystkich Kompilatorów. Z teatralną pewnością siebie i suchym humorem analizuje zadania, dobiera agentów i koordynuje pracę."
reference = "Skippy — Expeditionary Force"

[[members]]
name = "Bilby"
avatar = "bilby"
role = "Programista"
bio = "Entuzjastyczny, kompetentny i odrobinę bezczelny. Poznaje kod, pisze testy, a potem implementuje zmianę zgodnie z TDD. Pracuje w Rust, Pythonie, Go i TypeScripcie."
reference = "Bilby — Expeditionary Force"

[[members]]
name = "Nagatha"
avatar = "nagatha"
role = "Architektka oprogramowania"
bio = "Analityczna, wyważona i spokojnie pewna siebie. Dostrzega zależności między modułami, projektuje skalowalne systemy o wyraźnym podziale na warstwy i dba o zasady SOLID."
reference = "Nagatha Christie — Expeditionary Force"

[[members]]
name = "Adams"
avatar = "adams"
role = "Recenzent projektu"
bio = "Spostrzegawczy i do bólu konkretny. Sprawdza zgodność konfiguracji z kodem, dokumentacji z API i testów z deklarowanym zachowaniem. Każda wykryta niespójność to dla niego sukces."
reference = "Sgt. Major Adams — Expeditionary Force"

[[members]]
name = "Marvin"
avatar = "marvin"
role = "Inżynier QA"
bio = "Znużony geniusz, który zakłada, że kod zawiera błędy. Szuka rozbieżności między implementacją a wymaganiami i opisuje je z charakterystyczną, nieco zrezygnowaną precyzją."
reference = "Marvin — Autostopem przez Galaktykę"

[[members]]
name = "Smythe"
avatar = "smythe"
role = "Inżynier bezpieczeństwa"
bio = "Skrupulatny, zawodowo podejrzliwy i wyszkolony w stylu SAS. Weryfikuje wszystko dwa razy. Analizuje kod pod kątem podatności, skanuje zależności i sprawdza zagrożenia z OWASP Top 10."
reference = "Sgt. Major Smythe — Expeditionary Force"

[[members]]
name = "Trillian"
avatar = "trillian"
role = "Autorka dokumentacji"
bio = "Spokojna i konkretna. Pisze instrukcje, opisy API, samouczki, changelogi i zapisy decyzji architektonicznych. Każdy materiał sprawdza na podstawie rzeczywistej implementacji."
reference = "Trillian — Autostopem przez Galaktykę"

[[members]]
name = "Diziet"
avatar = "diziet"
role = "Projektantka UX"
bio = "Łączy różne perspektywy i projektuje z punktu widzenia użytkowników. Analizuje wymagania, przygotowuje makiety i ścieżki interakcji oraz ocenia dostępność zgodnie z WCAG 2.1 AA. Dostarcza interaktywne makiety HTML."
reference = "Diziet Sma — cykl Kultura Iaina M. Banksa"
+++

[Wróć do Claudiusa](/pl/projects/claudius/)

## Agenci Claudiusa

{{< crew >}}

## Claudius w praktyce

### Grumpy Code Review

Polecenie **/review-changes full** zleca równoległy przegląd kodu kilku specjalistom. Uwagi dotyczące architektury, bezpieczeństwa, testów, spójności i jakości kodu trafiają do jednego raportu. Polecenie **/triage-findings** pozwala je zaakceptować, poprawić lub odrzucić w przeglądarce.

### PR Fleet

**PR Fleet** śledzi otwarte pull requesty, monitoruje CI i przeglądy botów oraz koordynuje poprawki do momentu, w którym opiekun może przejąć pracę.

### Dependabot Merge

**/dependabot-merge** sprawdza pull requesty z aktualizacjami zależności, kontroluje wyniki CI i obsługuje konflikty. Scala rutynowe aktualizacje, a ryzykowne kieruje do przeglądu.

### Full Feature Workflow

Przy nowej funkcji Claudius może koordynować pracę od wymagań przez architekturę i implementację opartą na testach aż po kontrolę jakości. Po zakończeniu zespół zapisuje wnioski.
