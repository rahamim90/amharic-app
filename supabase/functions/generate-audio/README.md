# generate-audio Edge Function

Planned for Phase 4 (see `/root/.claude/plans/soft-churning-sonnet.md`, section 12 — Audio Content Pipeline).

Holds the TTS provider API key server-side, generates `normal` + `slow` speed
audio for a word/sentence, uploads both to the private `audio-pending`
bucket, and inserts `media_assets` rows with `status=pending_review`.

Not implemented yet — this is a placeholder so the pipeline's shape is
visible in the repo structure from the start.
