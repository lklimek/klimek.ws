+++
title = "MemCan"
description = "Persistent memory for AI agents, with semantic search across decisions and lessons from earlier sessions."
category = "Agent memory"
stack = ["Rust", "MCP", "LanceDB"]
symbol = "M"
weight = 20
repository = "https://github.com/lklimek/memcan"
+++

An agent in a fresh session needs a way to recover past decisions and their rationale. MemCan stores decisions, lessons and preferences so an agent can retrieve them when they become relevant again.

MemCan is a Rust server that exposes memory via the Model Context Protocol (MCP). It stores data in LanceDB and uses fastembed for semantic search. By default, Ollama extracts facts and deduplicates entries.
