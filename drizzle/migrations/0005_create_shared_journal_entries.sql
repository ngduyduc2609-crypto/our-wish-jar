CREATE TABLE public.journal_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  content text NOT NULL CHECK (length(trim(content)) > 0),
  created_by uuid NOT NULL REFERENCES public.members(id),
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.journal_entries TO authenticated;
GRANT ALL ON public.journal_entries TO service_role;
ALTER TABLE public.journal_entries ENABLE ROW LEVEL SECURITY;
CREATE POLICY journal_entries_member_read
ON public.journal_entries
FOR SELECT
TO authenticated
USING (private.is_member());
CREATE POLICY journal_entries_owner_insert
ON public.journal_entries
FOR INSERT
TO authenticated
WITH CHECK (
  private.is_member()
  AND EXISTS (
    SELECT 1 FROM public.members AS member
    WHERE member.id = journal_entries.created_by
      AND member.user_id = auth.uid()
  )
);
CREATE POLICY journal_entries_owner_update
ON public.journal_entries
FOR UPDATE
TO authenticated
USING (
  private.is_member()
  AND EXISTS (
    SELECT 1 FROM public.members AS member
    WHERE member.id = journal_entries.created_by
      AND member.user_id = auth.uid()
  )
)
WITH CHECK (
  private.is_member()
  AND EXISTS (
    SELECT 1 FROM public.members AS member
    WHERE member.id = journal_entries.created_by
      AND member.user_id = auth.uid()
  )
);
CREATE POLICY journal_entries_owner_delete
ON public.journal_entries
FOR DELETE
TO authenticated
USING (
  private.is_member()
  AND EXISTS (
    SELECT 1 FROM public.members AS member
    WHERE member.id = journal_entries.created_by
      AND member.user_id = auth.uid()
  )
);