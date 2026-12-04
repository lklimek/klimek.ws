+++
title = "Na czym polega opieka nad agentami AI?"
date = 2026-12-04
aiGenerated = true
description = "Jak dzielę pracę między siebie a agentów, którzy piszą kod."
category = "Praca z AI"
+++

Kiedy agent może napisać kod, moja praca zaczyna się od określenia oczekiwanego wyniku. Jeśli potrafię podać konkretny przykład tego, co ma się wydarzyć po zmianie, agent wie, do czego dąży, a ja mam co sprawdzić.

## Daj agentowi sposób na sprawdzenie wyniku

Przy błędzie punktem wyjścia jest objaw, który da się odtworzyć. Przy nowej funkcji przydaje się scenariusz, który ktoś może przejść samodzielnie. W obu przypadkach wynik powinno dać się sprawdzić niezależnie od tego, co agent napisał o swojej pracy.

[Claudius](/pl/projects/claudius/) pomaga uporządkować ten proces. Agent wdrażający i agent robiący przegląd mogą spojrzeć na tę samą zmianę pod różnymi kątami. Do mnie należy decyzja, które uwagi wymagają poprawek i czy wynik jest gotowy.

## Zostaw następnej sesji kontekst

Kolejny agent może potrzebować informacji, dlaczego odrzuciliśmy daną zależność albo czemu interfejs zachowuje się w określony sposób. [MemCan](/pl/projects/memcan/) daje mu miejsce do szukania wcześniejszych decyzji i wniosków. Najcenniejsza bywa odpowiedź na pytanie „dlaczego?”, zwłaszcza gdy okoliczności się zmieniły.
