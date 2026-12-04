+++
title = "What does it mean to look after AI agents?"
date = 2026-12-04
aiGenerated = true
description = "How I divide the work between myself and the agents that write the code."
category = "Working with AI"
+++

When an agent can write the code, my work starts with defining the outcome. If I can describe one concrete example of what should happen after a change, the agent has something to build toward and I have something I can check.

## Give the agent a way to verify its work

For a bug, the starting point is a reproducible symptom. For a feature, it’s a scenario a person can walk through. In either case, someone should be able to check the result without relying on the agent’s description of its own work.

[Claudius](/en/projects/claudius/) helps structure that work. An implementing agent and a reviewing agent can look at the same change from different perspectives. I still decide which findings require changes and whether the result is ready.

## Give the next session the relevant history

The next agent may need to know why a particular dependency was rejected or why a given interface behaves the way it does. [MemCan](/en/projects/memcan/) gives it a place to look for earlier decisions and lessons. The useful part of a memory is often the reasoning behind the decision, especially when the circumstances have changed.
