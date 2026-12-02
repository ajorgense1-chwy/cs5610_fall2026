<script>
    let { form } = $props();
</script>
<h1>Register</h1>
<form method="POST">
    <label>
        Username
        <input type="text" name="username" placeholder="Username" />
    </label>

    <label>
        Password
        <input type="password" name="password" placeholder="Password" />
    </label>

    <button type="submit">Create account</button>

    {#if form?.message}
        <p role="alert">{form.message}</p>
    {/if}
</form>
