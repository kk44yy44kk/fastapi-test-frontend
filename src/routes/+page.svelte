<script lang="ts">
    import { api_login, api_request, is_error } from "$lib/api";
    import { onMount } from "svelte";
    onMount(async () => {
        try {
            const x = await api_login("admin", "123");
            console.log(x, is_error(x));
            if (!is_error(x)) {
            }
        } catch {}
    });
</script>

<h1>Welcome to SvelteKit</h1>
<p>
    Visit <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the
    documentation
</p>
