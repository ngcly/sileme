# Cloud hall scene and timed memorial visits

## Problem

Relatives visit at different times. A single counter cannot reconstruct a particular incense stick's age, attribute a bouquet or keep private interactions separate. The timeline must survive a reload without keeping a simulation running.

## Decision

The theater uses an event log per memorial with actor, timestamps, optional expiry, flower type and dedication. An append-only clearing event withdraws offerings without erasing history. The hall repository supplies a clock, snapshot subscription and writes. Its mock adapter persists on this device, with a memory fallback. The view projects bounded representatives across active ages, always including the latest gift. A read-only preview offsets the view clock alone. The shared selected memorial belongs to the Soul context. Panels, camera, ritual playback and any simulated conversation stay local to each visit.

The new scene supersedes the stage and feedback described in 2026-12-29-living-25d-memorial-portrait. A tablet represents a missing photo. Still portraits use the authorized photo service and an independent remembrance view hosts the simulated portrait interaction. Photographic layers, discrete posed animation and procedural smoke share normalized coordinates. Other memorial pages retain their own controls.

## Alternatives considered

- A count is compact, but resetting a whole group on each gift loses independent expiry and history.
- A full 3D room gives continuous camera control but adds model, lighting and GPU costs for mobile visitors. Layered photography preserves the approved frontal composition at the cost of limited camera angles.
- Broadcasting each visitor's entire screen helps synchronize a ceremony but would interrupt a relative reading a letter. Only domain events belong on the shared boundary.

## Consequences

Testing elapsed time, crowd limits and memory isolation is deterministic. Device storage has finite capacity. This adapter supplies neither identity verification nor remote access control or conflict resolution. A network adapter requires authoritative actor, permissions, ordering and time. Preview photos and conversations provide no live avatar inference.
