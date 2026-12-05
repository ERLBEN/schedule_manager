-- Create a PRIVATE bucket named schedule-uploads in Supabase Storage first.
-- These policies restrict each authenticated user to objects in a folder named with their user UUID.
create policy "Users can upload to their own folder"
on storage.objects for insert to authenticated
with check (bucket_id = 'schedule-uploads' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "Users can read their own uploaded files"
on storage.objects for select to authenticated
using (bucket_id = 'schedule-uploads' and (storage.foldername(name))[1] = auth.uid()::text);
