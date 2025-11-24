<script lang="ts">
    import Input from "$lib/Input.svelte";
</script>

<div class="container">
    <h1>Login</h1>
    <Input name="Login" type="text" placeholder="i.nazwisko" />
    <Input name="Hasło" type="password" placeholder="takie samo jak do komputera" />
</div>

<style>
    .container {
        display: flex;
        /* background-color: var(--c-medium); */
        justify-content: center;
        align-items: center;
        flex-direction: column;
        gap: 2em;
        padding: 2em;
        border: 1px var(--c-dark) solid;
        /* box-shadow: 0 0 1.5em 0px var(--c-dark); */

    }
</style>
