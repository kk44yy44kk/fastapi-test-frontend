<script lang="ts">
    type Args = {
        name: string
        type: "text" | "password"
        placeholder?: string
    };
    const args: Args = $props();
</script>

<div>
    <label for={args.name}>
        {args.name}:
    </label>
    <input type={args.type} name={args.name} placeholder={args.placeholder} />
</div>

<style>
    div {
        display: flex;
        padding: 1em 2em;
        gap: 2em;
        flex-direction: row;
        border: 1px black solid;
        background-color: azure;
        /* width: 20em; */
        align-items: center;
        justify-content: space-between;
        width: 100%;
    }
</style>
