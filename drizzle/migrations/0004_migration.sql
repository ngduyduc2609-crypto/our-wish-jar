DROP POLICY IF EXISTS members_select ON public.members;
CREATE POLICY members_select ON public.members FOR SELECT TO authenticated
USING (private.is_member() OR user_id IS NULL);