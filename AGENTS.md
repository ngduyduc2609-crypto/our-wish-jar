<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Rules
- Identity must come from a real Lovable Cloud auth session (Google or email/password) and members.user_id; never fake sign-in with localStorage — RLS rejects unauthenticated writes.
- Owner columns (proposed_by/added_by/created_by) are filled from the signed-in member on insert only; tables have no user_id column.
- Use shared PostInteractions and PostActionsMenu for all four content types; centralizing touch handling prevents duplicate writes and card-detail event conflicts.
- Keep reaction hold thresholds in the browser-safe reaction-gesture module with rule tests; a single idempotent completion path handles trigger and document touch release to avoid lost or duplicate selections.
- Format notification titles in the pure notification-text module using entity-specific trigger kinds; this keeps localized messages testable and distinguishes wishes, food, activities, and memories.
- Persist replies with nullable parent_id on each entity comment table, validate same-post parents in database triggers, and group through comment-threads; this preserves hierarchy after reload without changing author permissions.
- Keep comment sheet keyboard positioning in useCommentViewport with pure commentViewport calculations; disable Vaul input repositioning there to avoid competing offsets.
- Use a single pointer hold path on comment bubbles and an in-sheet action layer; this avoids drag conflicts, duplicate touch/mouse activation, and clipped menus.
- Suppress native selection/context events once in the root while leaving editable controls caret-capable; portalled content must receive the same protection.
- Resolve interaction and notification refresh keys through interaction-cache; invalidate only the changed entity data to avoid unrelated mobile refetches.
- Coalesce visual viewport events into one animation-frame update and skip unchanged dimensions; keyboard transitions must not trigger redundant renders.
- Keep shared private journal entries in a dedicated member-scoped table and route, separate from memories, so personal writing cannot be confused with saved moments.
