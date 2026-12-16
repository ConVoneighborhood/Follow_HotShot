revoke execute on function public.is_staff() from anon, public;
revoke execute on function public.current_tier() from anon, public;
grant execute on function public.is_staff() to authenticated;
grant execute on function public.current_tier() to authenticated;
