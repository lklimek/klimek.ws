+++
title = "MemCan"
description = "Trwała pamięć dla agentów AI z semantycznym wyszukiwaniem decyzji i wniosków z poprzednich sesji."
category = "Pamięć agentów"
stack = ["Rust", "MCP", "LanceDB"]
symbol = "M"
weight = 20
repository = "https://github.com/lklimek/memcan"
+++

Agent w nowej sesji potrzebuje dostępu do wcześniejszych decyzji i ich uzasadnień. MemCan zapisuje decyzje, wnioski i preferencje, żeby agent mógł je odszukać wtedy, gdy są potrzebne.

MemCan to serwer w Rust, który udostępnia pamięć przez Model Context Protocol (MCP). Dane trafiają do LanceDB, a za embeddingi do wyszukiwania semantycznego odpowiada fastembed. MemCan domyślnie używa Ollamy do wydobywania faktów i usuwania duplikatów.
